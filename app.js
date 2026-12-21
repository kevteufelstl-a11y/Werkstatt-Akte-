{
/* ---------- Helfer ---------- */
const $=(s,r=document)=>r.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const n=s=>String(s??'').toLowerCase().replace(/\s+/g,' ').trim();
const nk=s=>n(s).replace(/[\s\-_.\/]/g,'');
const pk=p=>String(p||'').toUpperCase().replace(/Ä/g,'AE').replace(/Ö/g,'OE').replace(/Ü/g,'UE').replace(/[^A-Z0-9]/g,'');
const today=()=>{const d=new Date();d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,10)};
const now=()=>new Date().toISOString();
const fd=d=>{if(!d)return '–';const x=new Date(d);return isNaN(x)?esc(d):x.toLocaleDateString('de-DE')};
const fkm=k=>(k||k===0)&&k!==''?Number(k).toLocaleString('de-DE')+' km':'–';
const addMonths=(d,m)=>{const x=new Date(d);x.setMonth(x.getMonth()+Number(m));return x.toISOString().slice(0,10)};
const lines=s=>String(s||'').split('\n').map(x=>x.trim()).filter(Boolean);

const P={glass:'<path d="M6 5h12l3.5 12.5c-6-1.6-13-1.6-19 0z"/><path d="M9 15l3-6M13.5 14.5l2-4"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8"/>',cam:'<path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="4"/>',users:'<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6M16 4a4 4 0 0 1 0 8M22 21c0-3-1.5-5-4-5.6"/>',hist:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',back:'<path d="M15 5l-7 7 7 7"/>',pause:'<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>',play:'<path d="M7 5l12 7-12 7z"/>',warn:'<path d="M12 3 2 21h20z"/><path d="M12 10v5M12 18v.5"/>',db:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',check:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="m8 9 2 2 4-4M8 16h8"/>',doc:'<path d="M5 3h10l4 4v14H5z"/><path d="M9 12h6M9 16h6M9 8h3"/>',bell:'<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21a2 2 0 0 0 4 0"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',home:'<path d="M3 11 12 4l9 7v9H3z"/><path d="M9 20v-6h6v6"/>',ai:'<path d="M12 3l1.8 4.7 4.7 1.8-4.7 1.8L12 16l-1.8-4.7-4.7-1.8 4.7-1.8z"/><path d="M18 15l.8 2.2 2.2.8-2.2.8L18 21l-.8-2.2-2.2-.8 2.2-.8z"/>',plus:'<path d="M12 5v14M5 12h14"/>',edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',gauge:'<path d="M4 16a8 8 0 1 1 16 0"/><path d="M12 16l4-5"/><circle cx="12" cy="16" r="1.5"/>',phone:'<path d="M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/>'};
Object.assign(P,{rim:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M12 3v6.5M12 14.5V21M3.4 9.2l6.2 2M14.4 12.8l6.2 2M6.7 19.3l3.8-5.3M13.5 10l3.8-5.3M17.3 19.3L13.5 14M10.5 10L6.7 4.7"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21V5M8 7h7M8 11h7"/>',zap:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',folder:'<path d="M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M7 12h10M7 16h6"/>'});
const ic=k=>`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[k]||''}</svg>`;
const CAR=`<svg class="carfig" viewBox="0 0 240 92" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M30 66H14c-3 0-4-2-4-5v-9c0-8 6-13 14-14l32-6 20-17c4-4 9-6 15-6h42c5 0 10 1 14 4l30 20 31 5c6 1 9 4 9 10v8c0 6-3 10-8 10h-17"/><path d="M166 66H62"/><path d="M84 32l13-13h38l25 13z" opacity=".55"/><path d="M118 19v13" opacity=".55"/><circle cx="46" cy="66" r="15"/><circle cx="46" cy="66" r="5"/><circle cx="182" cy="66" r="15"/><circle cx="182" cy="66" r="5"/><path d="M8 86h224" opacity=".22"/><g stroke-width="5" transform="skewX(-24)"><path d="M126 50h22" stroke="#81c4ff"/><path d="M151 50h22" stroke="#1f5aa6"/><path d="M176 50h22" stroke="#e4202e"/></g></svg>`;

/* Design: 'm' = M Motorsport, 'klassisch' = bisherige Optik (unverändert) */
const isM=()=>document.documentElement.dataset.design==='m';
const MCAR=`<svg class="mcar" viewBox="0 0 320 106" aria-hidden="true"><defs><linearGradient id="mcb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#e3e7ec"/><stop offset="1" stop-color="#8d96a2"/></linearGradient><clipPath id="mcc"><path d="M14 75L12 56Q13 47 26 44L68 39C88 24 108 14 138 13L158 13C184 14 204 25 224 40L276 46Q302 50 308 66L309 82L271 85A25.500 25.500 0 0 0 220 85L100 85A25.500 25.500 0 0 0 49 85L20 84Z"/></clipPath></defs><ellipse cx="160" cy="101" rx="148" ry="4" fill="#000" opacity=".7"/><path d="M29 45L24 25M42 43L37 26" stroke="#8d96a2" stroke-width="3"/><path d="M6 18L52 23L52 27.500L6 25Z" fill="#e3e7ec" stroke="#0a0b0d"/><path d="M4 14L10 14L10 29L4 29Z" fill="#f01f2e"/><path d="M14 75L12 56Q13 47 26 44L68 39C88 24 108 14 138 13L158 13C184 14 204 25 224 40L276 46Q302 50 308 66L309 82L271 85A25.500 25.500 0 0 0 220 85L100 85A25.500 25.500 0 0 0 49 85L20 84Z" fill="url(#mcb)" stroke="#0a0b0d" stroke-width="1.500"/><g clip-path="url(#mcc)"><path d="M128 100L162 40L178 40L144 100Z" fill="#35b6f2"/><path d="M147 100L181 40L197 40L163 100Z" fill="#2a45b8"/><path d="M166 100L200 40L216 40L182 100Z" fill="#f01f2e"/><path d="M10 79H310V90H10Z" fill="#14171c"/></g><path d="M86 41C101 29 117 20 139 19L147 19L147 40Z M153 19L158 19C177 20 193 28 208 40L153 40Z" fill="#12161d" stroke="#0a0b0d"/><path d="M150 41L146 78M208 42L214 60" stroke="#0a0b0d" stroke-width="1" opacity=".6" fill="none"/><path d="M134 49h11" stroke="#0a0b0d" stroke-width="2.200"/><path d="M279 51Q295 53 302 61L283 59Z" fill="#dff4ff" stroke="#0a0b0d"/><path d="M13 55L31 52L30 58L13 61Z" fill="#f01f2e" stroke="#0a0b0d"/><path d="M268 88H316L310 83H272Z" fill="#14171c"/><path d="M268 88.500H316" stroke="#f01f2e" stroke-width="2"/><path d="M102 88H218" stroke="#f01f2e" stroke-width="2"/><circle cx="74" cy="80" r="21" fill="#08090b" stroke="#3a3f47"/><circle cx="74" cy="80" r="15.5" fill="#1b1e24"/><path d="M80 68a13.5 13.5 0 0 1 6 18l-5-2.500a8 8 0 0 0-4-11z" fill="#1c69d4"/><g stroke="#d9dee5" stroke-width="1.700" fill="none"><path d="M74.0 75.5L72.1 65.6M74.0 75.5L75.9 65.6"/><path d="M77.5 77.2L84.1 69.6M77.5 77.2L86.4 72.5"/><path d="M78.4 81.0L88.4 81.4M78.4 81.0L87.6 85.0"/><path d="M76.0 84.1L81.9 92.1M76.0 84.1L78.5 93.8"/><path d="M72.0 84.1L69.5 93.8M72.0 84.1L66.1 92.1"/><path d="M69.6 81.0L60.4 85.0M69.6 81.0L59.6 81.4"/><path d="M70.5 77.2L61.6 72.5M70.5 77.2L63.9 69.6"/><circle cx="74" cy="80" r="15.500"/></g><circle cx="74" cy="80" r="4" fill="#d9dee5"/><circle cx="245" cy="80" r="21" fill="#08090b" stroke="#3a3f47"/><circle cx="245" cy="80" r="15.5" fill="#1b1e24"/><path d="M251 68a13.5 13.5 0 0 1 6 18l-5-2.500a8 8 0 0 0-4-11z" fill="#1c69d4"/><g stroke="#d9dee5" stroke-width="1.700" fill="none"><path d="M245.0 75.5L243.1 65.6M245.0 75.5L246.9 65.6"/><path d="M248.5 77.2L255.1 69.6M248.5 77.2L257.4 72.5"/><path d="M249.4 81.0L259.4 81.4M249.4 81.0L258.6 85.0"/><path d="M247.0 84.1L252.9 92.1M247.0 84.1L249.5 93.8"/><path d="M243.0 84.1L240.5 93.8M243.0 84.1L237.1 92.1"/><path d="M240.6 81.0L231.4 85.0M240.6 81.0L230.6 81.4"/><path d="M241.5 77.2L232.6 72.5M241.5 77.2L234.9 69.6"/><circle cx="245" cy="80" r="15.500"/></g><circle cx="245" cy="80" r="4" fill="#d9dee5"/></svg>`;
/* Garage: je Marke ein eigenes, selbst gezeichnetes Sportauto (keine echten Modelle, keine Logos). BMW = eigenes Foto. */
// b = Umriss oben (hinten unten → vorne unten), g = Scheiben, l = Fugen, w = [Radmitte hinten, vorne], r = Radgröße, y = Schwellerhöhe
const KAR={
 hatch:{w:[72,246],r:20,y:90,b:'M27 90L23 68Q23 57 30 50L43 27Q47 20 60 18C98 13 138 13 160 19C180 25 196 36 210 46L262 53Q288 57 295 72L297 90',g:'M55 45L65 27Q85 22 106 21L106 45Z M112 21Q142 20 156 25Q177 33 193 46L112 45Z',l:'M109 47L106 88M198 48L206 66',h:'M266 57Q284 60 291 69L270 66Z',t:'M24 58L40 54L43 64L24 67Z',x:'<path class="dk" d="M32 24L62 16L64 20L42 29Z"/>',d:[120,54]},
 gt:{w:[68,250],r:21,y:90,b:'M20 90Q12 72 20 60Q29 50 50 45C70 29 90 20 116 20C138 20 154 30 170 43L246 47Q288 51 303 73L305 90',g:'M72 44C88 30 102 26 117 26L119 44Z M124 26C139 28 150 35 159 44L124 44Z',l:'M122 46L116 88M166 46L172 88M190 45L262 50',h:'M272 57Q290 61 299 71L278 66Z',t:'M18 62L44 57L43 61L18 67Z',x:'',d:[128,53]},
 avant:{w:[72,248],r:21,y:90,b:'M24 90L20 64Q21 53 28 46L44 25Q48 19 60 18L140 17Q160 18 178 30L202 45L264 52Q292 56 300 72L302 90',g:'M46 43L57 25L78 24L78 44Z M83 24L124 23L124 44L83 44Z M129 23L140 23Q157 24 171 33L187 45L129 44Z',l:'M81 46L84 64M126 46L124 88M192 47L200 66',h:'M268 56Q288 59 296 68L272 64Z',t:'M21 56L46 51L48 59L21 65Z',x:'<path d="M56 16L142 14" stroke="#0a0b0d" stroke-width="2.4"/><path class="dk" d="M32 22L58 16L58 20L42 28Z"/>',d:[134,53]},
 pickup:{w:[70,250],r:25,y:78,b:'M14 78L13 46L108 45L113 18Q115 13 122 13L174 13Q183 13 189 19L209 42L280 46Q299 48 302 60L303 78',g:'M119 41L123 20L148 19L148 41Z M153 19L172 19Q180 19 185 25L198 41L153 41Z',l:'M108 46L110 77M150 43L150 77M204 44L204 60',h:'M282 50L300 53L300 61L286 59Z',t:'M13 49L21 49L21 63L13 63Z',x:'<path class="dk" d="M108 78H206V83H108Z M284 68L308 67L307 80L286 80Z M8 66L18 66L18 76L8 76Z"/><path d="M66 45L88 23L108 23M88 23L94 45" stroke="#14171c" stroke-width="4" fill="none"/><rect x="124" y="8" width="44" height="5" rx="2" fill="#14171c"/><path class="lon" d="M128 10.500H164" stroke="#fff3c4" stroke-width="2.600" stroke-dasharray="6 4"/>',d:[156,48],up:1},
 coupe:{w:[72,248],r:21,y:90,b:'M20 90L16 64Q17 52 34 48L72 43C92 26 112 18 138 18C164 18 188 30 206 44L264 50Q294 54 301 71L303 90',g:'M88 42C102 29 118 24 138 24L140 43Z M146 24C166 25 182 33 194 44L146 43Z',l:'M143 45L138 88M198 46L206 66M36 50L70 47',h:'M268 55Q288 58 297 68L274 64Z',t:'M17 57L42 53L40 61L17 66Z',x:'',d:[150,53]},
 wedge:{w:[70,246],r:21,y:90,b:'M20 90L17 58Q20 48 42 44L92 34C112 23 132 20 150 21C178 25 202 38 228 50L288 66Q304 73 305 90',g:'M110 37Q130 26 150 26C172 30 188 39 202 49L132 47Z',l:'M128 49L122 86M204 51L198 84M48 45L92 37M54 49L96 41',h:'M256 60L284 68L288 73L262 66Z',t:'M18 60L48 56L48 60L18 66Z',x:'<path class="dk" d="M92 58L120 50L114 74L98 76Z"/><path class="dk" d="M286 84L312 86L312 90L284 90Z"/>',d:[134,56]},
 roadster:{w:[72,246],r:20,y:90,b:'M22 90L18 66Q20 54 44 50L98 46Q106 54 114 54L170 52L180 46L250 51Q288 55 299 72L301 90',g:'M171 50L152 27L157 26L183 47Z',l:'M112 56L108 88M178 52L184 86M196 48L258 53',h:'M266 56Q286 59 295 69L272 65Z',t:'M19 59L42 55L40 63L19 68Z',x:'',u:'<path d="M102 52Q100 34 108 34Q116 34 116 52Z M122 53Q120 36 128 36Q135 36 136 53Z" fill="#23272f" stroke="#0a0b0d"/><path d="M98 48Q108 22 118 48" stroke="#c9d0d8" stroke-width="3" fill="none"/><path d="M150 50L158 42" stroke="#14171c" stroke-width="3"/>',d:[120,61]},
 city:{w:[98,222],r:19,y:91,b:'M55 91L51 62Q51 52 57 45L67 22Q70 16 82 15L148 15Q160 16 168 27L183 46L228 50Q250 53 255 69L256 91',g:'M71 44L79 22L112 21L112 44Z M118 21L146 21Q155 22 161 30L171 45L118 44Z',l:'M115 46L113 89M174 47L182 64',h:'M236 55A7 7 0 1 1 235.900 55Z',t:'M52 55L60 55L60 69L52 69Z',x:'<path class="dk" d="M58 20L80 13L82 17L66 24Z"/>',d:[126,53]},
 cross:{w:[74,246],r:24,y:80,b:'M24 80L21 58Q22 47 34 40L60 20Q70 13 90 12L140 12Q162 13 182 28L202 42L266 47Q293 51 299 64L301 80',g:'M54 38L72 22Q80 18 96 18L96 39Z M101 18L132 18L132 39L101 39Z M137 18Q158 18 174 30L187 41L137 39Z',l:'M98 41L100 60M134 41L132 78M192 43L200 60',h:'M270 51Q288 54 296 61L276 59Z',t:'M22 50L42 46L42 54L22 60Z',x:'<path class="dk" d="M108 78H212V84H108Z M276 72L305 71L304 82L280 82Z M18 70L38 70L36 82L20 82Z"/><path d="M80 8H146M88 8V12M138 8V12" stroke="#14171c" stroke-width="2.600"/>',d:[140,47],up:1},
 sedan:{w:[70,250],r:21,y:90,b:'M18 90L14 66Q15 54 36 49C64 31 98 17 138 17C172 18 198 31 220 45L270 51Q297 56 303 73L305 90',g:'M64 43C82 32 100 25 124 23L126 43Z M131 23L138 23C164 24 186 32 204 44L131 43Z',l:'M128 45L126 88M208 46L214 66M72 46L80 62',h:'M276 57Q291 61 299 70L281 65Z',t:'M15 59L44 54L43 58L15 64Z',x:'',d:[138,53]}
};
// Marke → [Erkennung, Karosserie, Lack, Akzent, Auftritt, Extras: s=Streifen, f=Flügel, b=schwarzes Dach, z=Zweifarbig, Speichenzahl]
const MARKEN={
 vw:[/^(vw|volkswagen)/,'hatch','#1f6fd6','#fff','drift','s5'],mercedes:[/^(mercedes|daimler|amg)/,'gt','#c3cad3','#f01f2e','licht','10'],
 audi:[/^audi/,'avant','#d11f2a','#14171c','drift','b7'],ford:[/^ford/,'pickup','#17857f','#ff8a1f','sprung','s6'],
 opel:[/^(opel|vauxhall)/,'coupe','#f5c518','#14171c','burnout','s5'],skoda:[/^skoda/,'avant','#3fae49','#fff','fahrt','s5'],
 cupra:[/^cupra/,'wedge','#3b4450','#c98a5a','licht','s8'],seat:[/^seat/,'hatch','#ee5a24','#14171c','tief','b7'],
 renault:[/^renault/,'city','#ffd21f','#14171c','drift','s5'],peugeot:[/^peugeot/,'coupe','#1d4fa8','#cfe6ff','fahrt','b7'],
 citroen:[/^(citroen|ds)\b/,'cross','#c9222c','#fff','sprung','s6'],toyota:[/^(toyota|lexus)/,'coupe','#f1f3f6','#e02030','drift','fs6'],
 hyundai:[/^(hyundai|genesis)/,'hatch','#7cc3ee','#e02030','burnout','fs10'],kia:[/^kia/,'sedan','#8f1d2c','#fff','licht','b10'],
 fiat:[/^(fiat|abarth)/,'city','#eef0f3','#d3202c','burnout','s7'],alfa:[/^alfa/,'sedan','#a3121f','#14171c','drift','5'],
 mazda:[/^mazda/,'roadster','#b3202e','#e9e2d0','drift','6'],volvo:[/^volvo/,'avant','#5d7f97','#f5c518','fahrt','s10'],
 porsche:[/^porsche/,'wedge','#f2a900','#14171c','burnout','f5'],mini:[/^mini\b/,'city','#12a39a','#fff','tief','bs8'],
 nissan:[/^(nissan|infiniti)/,'coupe','#6b4bc4','#d7ff3f','drift','f5'],honda:[/^honda/,'hatch','#f4f5f7','#e02030','fahrt','f7'],
 dacia:[/^dacia/,'cross','#7a8450','#ff8a1f','sprung','6'],tesla:[/^tesla/,'sedan','#e6e9ee','#35b6f2','licht','b5'],
 suzuki:[/^suzuki/,'cross','#2c7be5','#ffd21f','sprung','s5'],mitsubishi:[/^mitsubishi/,'sedan','#d7262f','#fff','drift','fs6'],
 smart:[/^smart/,'city','#ff6f3c','#14171c','tief','b5']};
function markeOf(m){const s=String(m||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().trim();if(/^(bmw|bayer)/.test(s))return 'bmw';return Object.keys(MARKEN).find(k=>MARKEN[k][0].test(s))||''}
function karRad(x,y,r,n,c){const q=r*.73;let sp='';for(let i=0;i<n;i++){const a=i*2*Math.PI/n,p=(k,d)=>`${(x+k*Math.sin(a+d)).toFixed(1)} ${(y-k*Math.cos(a+d)).toFixed(1)}`,d=n>7?.06:.14;sp+=`M${p(r*.14,-.5)}L${p(q,-d)}L${p(q,d)}L${p(r*.14,.5)}Z`}
 return `<circle cx="${x}" cy="${y}" r="${r}" fill="#08090b" stroke="#3a3f47"/><circle cx="${x}" cy="${y}" r="${q}" fill="#1b1e24"/><circle cx="${x}" cy="${y}" r="${r*.52}" fill="#59616c"/><path d="M${x+r*.3} ${y-r*.5}a${r*.6} ${r*.6} 0 0 1 ${r*.26} ${r*.74}l${-r*.2} ${-r*.08}a${r*.4} ${r*.4} 0 0 0 ${-r*.2} ${-r*.5}z" fill="${c}"/><g class="rad" style="transform-origin:${x}px ${y}px"><path d="${sp}" fill="#dfe4ea" stroke="#0a0b0d" stroke-width=".5"/><circle cx="${x}" cy="${y}" r="${q}" fill="none" stroke="#dfe4ea" stroke-width="1.7"/><circle cx="${x}" cy="${y}" r="${r*.15}" fill="#14171c"/></g>`}
const QG='<radialGradient id="kgq"><stop offset="0" stop-color="#dfe4ea" stop-opacity=".85"/><stop offset=".5" stop-color="#cfd5dc" stop-opacity=".4"/><stop offset="1" stop-color="#cfd5dc" stop-opacity="0"/></radialGradient>';
const qualm=(x,y,s)=>`<g class="qualm">${[0,1,2,3,4,5,6,7,8].map(i=>`<circle cx="${x+s*i*5}" cy="${y-(i%3)*4}" r="${12+i%3*4}" fill="url(#kgq)" style="--i:${i};--dx:${s*(22+i*9)}px"/>`).join('')}</g>`;
function markenSvg(k){const [,kt,c,ac,,ex]=MARKEN[k],b=KAR[kt],[a,f]=b.w,r=b.r,cy=104-r,R=r+3.5,n=+ex.replace(/\D/g,'')||5,has=q=>ex.includes(q),i='kg-'+k;
 const dx=Math.sqrt(Math.max(0,R*R-(b.y-cy)*(b.y-cy))),big=b.y<cy?1:0,arch=x=>`L${(x+dx).toFixed(1)} ${b.y}A${R} ${R} 0 ${big?0:1} 0 ${(x-dx).toFixed(1)} ${b.y}`,body=b.b+arch(f)+arch(a)+'Z';
 const top=+(b.b.match(/ 1[2-9](?=[A-Z ]|$)/)||[' 18'])[0],dach=has('b')&&kt!=='roadster';
 const wing=has('f')?(kt==='hatch'?`<path class="dk fl" d="M18 18L58 12L60 16L22 23Z M40 18L48 17L54 25L44 27Z"/><path d="M18 14L22 14L24 27L19 27Z" fill="${ac}"/>`:`<path d="M36 50L30 27M50 48L44 27" stroke="#7b848f" stroke-width="3"/><path class="dk fl" d="M12 20L60 25L60 30L12 27Z"/><path d="M9 15L15 15L16 32L10 32Z" fill="${ac}"/>`):'';
 const mid=(a+f)/2,lack=(has('s')?`<path d="M${mid-28} 100L${mid+12} 47H${mid+24}L${mid-16} 100Z M${mid-10} 100L${mid+30} 47H${mid+35}L${mid-5} 100Z" fill="${ac}"/>`:`<path d="M${a+r+6} ${b.y-9}L${f-r-6} ${b.y-11}V${b.y-7.500}L${a+r+6} ${b.y-6}Z" fill="${ac}"/>`);
 const [hx,hy]=b.h.match(/[\d.]+ [\d.]+/)[0].split(' ').map(Number),lx=kt==='city'?243:hx+24,ly=kt==='city'?62:hy+9;
 return `<defs><linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".38" stop-color="#fff" stop-opacity=".08"/><stop offset=".46" stop-color="#fff" stop-opacity=".3"/><stop offset=".56" stop-color="#000" stop-opacity=".04"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient><linearGradient id="${i}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5d7286"/><stop offset=".45" stop-color="#1a212b"/><stop offset="1" stop-color="#0c0f14"/></linearGradient><linearGradient id="${i}l"><stop offset="0" stop-color="#eaf7ff" stop-opacity=".75"/><stop offset="1" stop-color="#eaf7ff" stop-opacity="0"/></linearGradient><radialGradient id="${i}h"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".3" stop-color="#dff2ff" stop-opacity=".45"/><stop offset="1" stop-color="#bfe4ff" stop-opacity="0"/></radialGradient>${QG}<clipPath id="${i}c"><path d="${body}"/></clipPath></defs>
<g class="fahr"><ellipse cx="${mid}" cy="104" rx="${(f-a)/2+58}" ry="4" fill="#000" opacity=".65"/><path class="lon kegel" d="M${lx-6} ${ly-3}L372 ${ly-18}V104L${lx-6} ${ly+4}Z" fill="url(#${i}l)"/>
<path class="flamme" d="M${kt==='city'?54:20} 88l-20-4 8 4-13 3 25 2z" fill="#ff9d1f"/><g class="wagen"><g class="kipp">${b.u||''}<path d="M${a} ${b.y-22}H${f}V${b.y}H${a}Z" fill="#08090b"/><circle cx="${a}" cy="${cy}" r="${R}" fill="#08090b"/><circle cx="${f}" cy="${cy}" r="${R}" fill="#08090b"/>${wing}
<path d="${body}" fill="${c}"/><g clip-path="url(#${i}c)">${lack}${dach?`<path d="M0 0H330V${top+5}H0Z" fill="#14171c"/>`:''}<path d="M0 ${b.y-4}H330V110H0Z" fill="#14171c"/>${b.up?`<circle cx="${a}" cy="${cy}" r="${R+5}" fill="#14171c"/><circle cx="${f}" cy="${cy}" r="${R+5}" fill="#14171c"/>`:''}<path d="M0 0H330V110H0Z" fill="url(#${i})"/></g><path d="${body}" fill="none" stroke="#0a0b0d" stroke-width="1.5"/>
<path d="${b.g}" fill="url(#${i}g)" stroke="#0a0b0d"/><path d="${b.l}" fill="none" stroke="#0a0b0d" stroke-width="1" opacity=".55"/><path d="M${b.d[0]} ${b.d[1]}h10" stroke="#0a0b0d" stroke-width="2.200"/>${b.x}<path d="${b.t}" fill="#8e101b" stroke="#0a0b0d"/><path class="brems" d="${b.t}" fill="#ff3040"/><path d="${b.h}" fill="#9fb0bd" stroke="#0a0b0d"/><path class="lon" d="${b.h}" fill="#fff"/><circle class="lon" cx="${lx-4}" cy="${ly}" r="17" fill="url(#${i}h)"/></g>
${karRad(a,cy,r,n,ac==='#14171c'?'#f01f2e':ac)}${karRad(f,cy,r,n,ac==='#14171c'?'#f01f2e':ac)}</g></g>${qualm(a-4,98,-1)}`}
/* Eigene Fotos je Marke: liegen als Datei „marke-<marke>-<l|r>-<Licht x%>-<Licht y%>“ im Fotospeicher (dadurch auch in der Datensicherung) */
const MFOTO={};const MNAME={vw:'VW',bmw:'BMW',mercedes:'Mercedes',skoda:'Škoda',citroen:'Citroën',alfa:'Alfa Romeo'};const mName=k=>MNAME[k]||k[0].toUpperCase()+k.slice(1);
const imgOf=u=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>rej(new Error('Das Bild lässt sich nicht öffnen.'));i.src=u});
async function garageLoad(){if(!IDB)return;try{for(const key of await idbKeys('files')){const m=/^marke-([a-z]+)-([lr])-(\d+)-(\d+)$/.exec(String(key));if(!m||MFOTO[m[1]]?.key===key)continue;const u=URL.createObjectURL(await idbGet('files',key));try{const i=await imgOf(u);MFOTO[m[1]]={key,url:u,w:i.naturalWidth,h:i.naturalHeight,r:m[2]==='r',x:+m[3],y:+m[4]}}catch(e){URL.revokeObjectURL(u)}}}catch(e){console.error(e)}}
function fotoSvg(k,f,A){const s=Math.min(340/f.w,230/f.h),W=f.w*s,H=f.h*s,x=(360-W)/2,lx=x+W*f.x/100,ly=6+H*f.y/100;
 return `<svg class="mcar garage a-foto${f.r?' rechts':''}" data-marke="${k}" viewBox="0 0 360 ${Math.round(H+14)}" ${A}><defs><radialGradient id="kgf"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="#dff2ff" stop-opacity=".75"/><stop offset="1" stop-color="#bfe4ff" stop-opacity="0"/></radialGradient>${QG}</defs><g class="fahr"><g class="kipp"><image href="${f.url}" x="${x}" y="6" width="${W}" height="${H}"/>${f.x?`<circle class="lon" cx="${lx}" cy="${ly}" r="26" fill="url(#kgf)"/>`:''}</g></g>${f.r?qualm(x+W*.2,H*.85,-1):qualm(x+W*.8,H*.85,1)}</svg>`}
// Einfarbigen Hintergrund vom Rand her entfernen; gibt den entfernten Anteil zurück
function freistellen(px,w,h){const d=px.data,R=[],at=(x,y)=>(y*w+x)*4;for(let x=0;x<w;x+=4)R.push(at(x,0),at(x,h-1));for(let y=0;y<h;y+=4)R.push(at(0,y),at(w-1,y));
 const med=c=>R.map(i=>d[i+c]).sort((a,b)=>a-b)[R.length>>1],m=[med(0),med(1),med(2)],seen=new Uint8Array(w*h),st=[];const t=p=>{if(seen[p])return;const i=p*4;if(Math.abs(d[i]-m[0])+Math.abs(d[i+1]-m[1])+Math.abs(d[i+2]-m[2])<54){seen[p]=1;st.push(p)}};
 for(const i of R)t(i/4);let n=0;while(st.length){const p=st.pop(),x=p%w;n++;d[p*4+3]=0;if(x)t(p-1);if(x<w-1)t(p+1);if(p>=w)t(p-w);if(p<w*(h-1))t(p+w)}return n/(w*h)}
function mfCanvas(){const m=S.m,i=m.img,k=Math.min(1,1200/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(i.naturalWidth*k);c.height=Math.round(i.naturalHeight*k);const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0,c.width,c.height);
 const px=g.getImageData(0,0,c.width,c.height),d=px.data;let leer=0;for(let p=3;p<d.length;p+=4)if(d[p]<128)leer++;m.frei=leer/(c.width*c.height)>.03;
 if(!m.frei&&m.weg!==false){const a=freistellen(px,c.width,c.height);m.kann=a>.12&&a<.92;if(m.kann)g.putImageData(px,0,0)}
 let x0=c.width,y0=c.height,x1=0,y1=0;const e=g.getImageData(0,0,c.width,c.height).data;for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(e[(y*c.width+x)*4+3]>40){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
 if(x1<=x0||y1<=y0)return c;const o=document.createElement('canvas');o.width=x1-x0+1;o.height=y1-y0+1;o.getContext('2d').drawImage(c,-x0,-y0);return o}
function mfDraw(){const m=S.m,k=m.k;let h=`<p class="small">Das Foto erscheint bei <b>jedem ${esc(mName(k))}</b> in der Akte. Am besten von der Seite.</p>`;
 if(m.out){h+=`<div class="mfprev" data-act="mflicht"><img src="${m.out}" alt="Vorschau">${m.lx?`<i style="left:${m.lx}%;top:${m.ly}%"></i>`:''}</div><p class="mute small">Tippe im Bild auf den Scheinwerfer, dann geht dort das Licht an.</p><h3>Wohin zeigt die Front?</h3><div class="row"><button class="btn${m.r?'':' pri'}" data-act="mfdir" data-k="l">◀ Links</button><button class="btn${m.r?' pri':''}" data-act="mfdir" data-k="r">Rechts ▶</button></div>${m.frei?'':m.kann?`<button class="btn" data-act="mfweg">${m.weg===false?'Hintergrund entfernen':'Hintergrund behalten'}</button>`:'<p class="mute small">Der Hintergrund bleibt drauf. Sauberer wird es, wenn du das Auto vorher in der Samsung-Galerie ausschneidest: Auto lange drücken und als Bild speichern.</p>'}<button class="btn pri" data-act="mfsave">Speichern</button>`}
 else if(MFOTO[k])h+=`<div class="mfprev"><img src="${MFOTO[k].url}" alt="${esc(mName(k))}"></div><button class="btn ghost" data-act="mfdel">Foto entfernen</button>`;
 else h+='<p class="mute small">Tipp: In der Samsung-Galerie das Auto lange drücken und als Bild speichern. Dann ist der Hintergrund schon weg.</p>';
 modal('Auto für '+mName(k),`<div class="stack-v">${h}<button class="btn${m.out||MFOTO[k]?'':' pri'}" data-act="mfpick">${ic('cam')}${m.out||MFOTO[k]?'Anderes Foto wählen':'Foto wählen'}</button></div>`)}
async function mfTake(f){const u=URL.createObjectURL(f);S.m.img=await imgOf(u);Object.assign(S.m,{weg:undefined,kann:false,lx:0,ly:0});await mfRun()}
async function mfRun(){const m=S.m,c=mfCanvas();m.blob=await new Promise((a,b)=>c.toBlob(x=>x?a(x):b(new Error('Bild konnte nicht gespeichert werden.')),'image/webp',.85));if(m.out)URL.revokeObjectURL(m.out);m.out=URL.createObjectURL(m.blob);if(S.m===m)mfDraw()}
const garageCard=()=>isM()?`<div class="card stack-v"><h2>Garage</h2><p>Hinterlege je Marke ein echtes Foto. Es fährt dann in jeder Akte dieser Marke vor. Ohne Foto kommt das gezeichnete Auto.</p><div class="row">${['bmw',...Object.keys(MARKEN)].map(k=>`<button class="btn sm${MFOTO[k]?' pri':''}" data-act="mfopen" data-k="${k}">${MFOTO[k]?'✓ ':''}${esc(mName(k))}</button>`).join('')}</div><p class="mute small">Die Fotos bleiben nur auf diesem Gerät und sind in der Datensicherung dabei.</p></div>`:'';
const mfBtn=v=>{const k=markeOf(v.make);return k?`<button class="mfbtn" data-act="mfopen" data-k="${k}">${MFOTO[k]?'Foto ändern':'Echtes Foto für '+esc(mName(k))}</button>`:''};
// Auto in der Akte. Auftritt nur beim Öffnen (oder Antippen), nicht bei jedem Neuzeichnen
function autoHtml(v,t=0){const k=markeOf(v.make),A=`data-act="autoplay" style="--t:-${t.toFixed(2)}s" aria-hidden="true"`;
 if(MFOTO[k])return fotoSvg(k,MFOTO[k],A);
 if(k==='bmw')return `<svg class="mcar garage a-foto" data-marke="bmw" viewBox="0 0 360 200" ${A}><defs><radialGradient id="kgf"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="#dff2ff" stop-opacity=".75"/><stop offset="1" stop-color="#bfe4ff" stop-opacity="0"/></radialGradient>${QG}</defs><g class="fahr"><g class="kipp"><image href="img/mein-auto.webp" x="10" y="6" width="340" height="185"/><circle class="lon" cx="139" cy="109" r="30" fill="url(#kgf)"/><circle class="lon" cx="32" cy="89" r="22" fill="url(#kgf)"/></g></g>${qualm(312,132,1)}</svg>`;
 if(!k)return MCAR.replace('class="mcar"',`class="mcar garage a-ganz" ${A.replace(' aria-hidden="true"','')}`);
 return `<svg class="mcar garage a-${MARKEN[k][4]}" data-marke="${k}" viewBox="0 0 360 110" ${A}>${markenSvg(k)}</svg>`}
function autoBild(v){const n=Date.now();if(S.autoId!==v.id){S.autoId=v.id;S.autoT=n}return autoHtml(v,Math.min(9,(n-S.autoT)/1000))}
/* Lauflicht: alle 0,5 s geht der nächste Balken an (0,5 s), der vorige dimmt doppelt so lang aus (1 s). Nach der Uhrzeit versetzt, damit es beim Neuzeichnen nicht springt. */
const leds=()=>{const t=(Date.now()/1000)%5;return '<div class="leds" aria-hidden="true">'+Array.from({length:10},(_,i)=>`<i style="animation-delay:${(i*.5-t-5).toFixed(2)}s"></i>`).join('')+'</div>'};
const MENU=[['aufnehmen','Fahrzeug aufnehmen','cam'],['fahrzeuge','Kunden & Fahrzeuge','users'],['historie','Fahrzeughistorie','hist'],['schwachstellen','Schwachstellen','warn'],['technik','Technische Datenbank','db'],['checklisten','Werkstatt-Checklisten','check'],['arbeit','Arbeiten dokumentieren','doc'],['wartung','Wartung & Erinnerungen','bell'],['statistik','Statistik','gauge'],['suche','Suche','search'],['einstellungen','Einstellungen','gear']];

const VF=[['plate','Kennzeichen *','text','z. B. BOR-AB 123 oder 12-ABC-3'],['land','Land des Kennzeichens','select',['automatisch','D','NL','PL']],['fzart','Fahrzeugart','select',['PKW','Anhänger','Transporter','Wohnmobil','Motorrad','LKW']],['make','Hersteller','text','z. B. BMW'],['model','Modell','text','z. B. 320d'],['series','Baureihe','text','z. B. F30'],['typ','Typ/Variante (D.2)','text'],['hsn','Schlüsselnr. HSN (2.1)','text','z. B. 0005'],['tsn','Schlüsselnr. TSN (2.2)','text','z. B. BLH'],['year','Baujahr','number','z. B. 2015'],['ez','Erstzulassung','date'],['engine','Motorisierung','text','z. B. 2.0 Diesel 184 PS'],['engineCode','Motorcode','text','z. B. N47D20C'],['motorNr','Motornummer','text'],['fuel','Kraftstoffart','select',['','Benzin','Diesel','Hybrid (Benzin)','Hybrid (Diesel)','Plug-in-Hybrid','Elektro','Erdgas (CNG)','Autogas (LPG)']],['power','Leistung (kW)','number'],['displacement','Hubraum (cm³)','number'],['gearbox','Getriebe','text','z. B. 8-Gang Automatik'],['drive','Antrieb','select',['','Frontantrieb','Heckantrieb','Allrad']],['brakes','Bremsanlage','text','z. B. VA 330 mm belüftet'],['km','Kilometerstand','number'],['vin','Fahrgestellnummer (FIN)','text'],['tire','Reifengröße','text','z. B. 225/45 R17 91W'],['pressVA','Luftdruck vorne Soll (bar)','text','z. B. 2,3'],['pressHA','Luftdruck hinten Soll (bar)','text','z. B. 2,5']];
const NUM=['year','power','displacement','km'];
const L=Object.fromEntries(VF.map(f=>[f[0],f[1].replace(' *','')]));

/* Kategorien technischer Daten + welche Fahrzeugmerkmale zusätzlich exakt passen müssen */
const CATS={'Radschrauben-Drehmoment':[],'Motoröl-Füllmenge':[],'Ölspezifikation / Freigabe':[],'Getriebeöl':['gearbox','drive'],'Kühlmittel':[],'Bremsflüssigkeit':['brakes'],'Bremsanlage':['brakes'],'Reifendruck':['tire'],'Reifengrößen (zulässig)':[],'Zündkerzen-Drehmoment':[],'Anzugsdrehmoment Bauteil':[],'Wartungsintervall':[],'Batterie':[],'Sicherungsbelegung':[],'Verschleißgrenze':['brakes'],'Fahrwerk':['drive'],'Flüssigkeitsmenge (sonstige)':[],'Technische Besonderheit':[]};
const STAT={geprueft:['geprüft','b-ok'],ungeprueft:['ungeprüft','b-warn'],uebernommen:['übernommen – bitte prüfen','b-info']};
const WCATS=['Motor','Steuertrieb','Turbolader','Getriebe','Fahrwerk','Bremsanlage','Elektronik','Kühlsystem','Ölundichtigkeit','Rost','Sensorik','Rückruf','Sonstiges'];
const REL={hoch:'b-red',mittel:'b-warn',gering:'b-info'};
const REMP=['Ölwechsel','Inspektion','Bremsflüssigkeitswechsel','Reifenwechsel','HU/AU','Zahnriemenwechsel','Zündkerzen','Luftfilter','Innenraumfilter'];

/* ---------- Zustand ---------- */
const COLS=['vehicles','customers','visits','tech','weak','checklists','reminders','notes','stempel','wissen','extra','hints'];
const S={wname:'',online:navigator.onLine,assets:true,sample:null,imgOK:false,kiReady:false,canWrite:true,dbState:'laden',dbErr:'',
  data:Object.fromEntries(COLS.map(c=>[c,[]])),loaded:new Set(),cur:null,tab:'uebersicht',q:'',ftab:'v',cap:null,m:null,weakAI:{},chat:[],raf:0,dirty:false};
const D=S.data;
const veh=id=>D.vehicles.find(v=>v.id===id);
const custOf=v=>v&&D.customers.find(c=>c.id===v.customerId);
const visitsOf=id=>D.visits.filter(x=>x.vehicleId===id).sort((a,b)=>String(b.date||'').localeCompare(String(a.date||''))||String(b.createdAt||'').localeCompare(String(a.createdAt||'')));
const techOf=id=>D.tech.filter(t=>t.vehicleId===id);
const remOf=id=>D.reminders.filter(r=>r.vehicleId===id);
const vname=v=>v?([v.make,v.model,v.engine].filter(Boolean).join(' ')||'Fahrzeug ohne Angaben'):'';
/* Niederländische Kennzeichen (Sidecodes) erkennen – gelbes Schild mit NL */
const NLPAT=['LL9999','9999LL','99LL99','LL99LL','LLLL99','99LLLL','99LLL9','9LLL99','LL999L','L999LL','LLL99L','L99LLL','9LL999','999LL9'];
function isNL(p){const s=String(p||'').toUpperCase().trim();const c=s.replace(/[^A-Z0-9]/g,'');if(c.length!==6)return false;const pat=c.replace(/[A-Z]/g,'L').replace(/[0-9]/g,'9');if(!NLPAT.includes(pat))return false;
  if(/^[A-Z0-9]{1,3}-[A-Z0-9]{1,3}-[A-Z0-9]{1,3}$/.test(s))return true;if(/^[0-9]/.test(c))return true;
  /* endet mit Buchstaben (z. B. GBN-12-X, GB-123-N) → kann kein deutsches Kennzeichen sein */return !/^[A-Z]{2,5}[0-9]{1,4}[EH]?$/.test(c)}
function isPL(p){const c=String(p||'').toUpperCase().replace(/[^A-Z0-9]/g,'');if(isNL(p))return false;return /^[A-Z]{2,3}[0-9][A-Z0-9]{3,4}$/.test(c)&&c.length>=7&&!/^[A-Z]{1,5}[0-9]{1,4}[EH]?$/.test(c)}
function plFmt(p){const c=String(p||'').toUpperCase().replace(/[^A-Z0-9]/g,'');const m=c.match(/^([A-Z]{2,3})([0-9].*)$/);return m?m[1]+' '+m[2]:p}
function plLand(p){const v=typeof veh==='function'?veh(pk(p)):null;return v&&['NL','D','PL'].includes(v.land)?v.land:(isNL(p)?'NL':isPL(p)?'PL':'D')}
function nlFmt(c){const pat=c.replace(/[A-Z]/g,'L').replace(/[0-9]/g,'9');const g=[];let cur=c[0];for(let i=1;i<c.length;i++){const same=(/[0-9]/.test(c[i])===/[0-9]/.test(c[i-1]));if(same)cur+=c[i];else{g.push(cur);cur=c[i]}}g.push(cur);
  if(g.length===2){const big=g[0].length>=g[1].length?0:1;const t=g[big];const a=t.slice(0,2),b=t.slice(2);return big===0?`${a}-${b}-${g[1]}`:`${g[0]}-${a}-${b}`}return g.join('-')}
const FZA=['PKW','Anhänger','Transporter','Wohnmobil','Motorrad','LKW'];const FZI={'Anhänger':'🛞','Transporter':'🚐','Wohnmobil':'🚌','Motorrad':'🏍️','LKW':'🚛'};
const fzTag=a=>a&&a!=='PKW'?`<span class="badge b-info" style="white-space:nowrap">${FZI[a]||''} ${esc(a)}</span>`:'';
function landChips(p){const v=veh(pk(p||''));const sel=v&&['D','NL','PL'].includes(v.land)?v.land:'';const det=isNL(p)?'NL':isPL(p)?'PL':'D';
  return `<div class="stack-v" style="gap:6px"><b class="small">Land des Kennzeichens</b><div class="row" id="landRow" style="gap:6px">${[['','Automatisch'],['D','🇩🇪 D'],['NL','🇳🇱 NL'],['PL','🇵🇱 PL']].map(([k,l])=>`<label class="chip${k===sel?' on':''}"><input type="radio" name="land" value="${k}" data-chg="landpick" style="display:none"${k===sel?' checked':''}>${k?l:`<span id="landAuto">${l} (${det})</span>`}</label>`).join('')}</div></div>`}
function fzChips(sel){sel=sel||'PKW';return `<div class="stack-v" style="gap:6px"><b class="small">Fahrzeugart</b><div class="row" id="fzRow" style="gap:6px">${FZA.map(a=>`<label class="chip${a===sel?' on':''}" style="display:inline-flex;align-items:center;gap:4px"><input type="radio" name="fzart" value="${a}" data-chg="fzpick" style="display:none"${a===sel?' checked':''}>${FZI[a]||'🚗'} ${a}</label>`).join('')}</div></div>`}
const plate=(p,sm)=>{const L=plLand(p);return `<span class="plate${sm?' sm':''}${L==='NL'?' nl':''}${L==='PL'?' pl':''}"><span class="eu"><i class="stars">★</i>${L}</span><b>${esc(L==='PL'?plFmt(p):(p||'—'))}</b></span>`};
const empty=t=>`<div class="empty">${esc(t)}</div>`;
const vsorted=()=>[...D.vehicles].sort((a,b)=>String(a.plate).localeCompare(String(b.plate)));
const setting=()=>({name:S.wname});

/* ---------- Datenbank ---------- */
const BUILD=window.WA_BUILD||{code:0,name:'Entwicklerversion'};const APPV=BUILD.name;const REPO='kevteufelstl-a11y/Werkstatt-Akte-';
const LS={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const clean=o=>JSON.parse(JSON.stringify(o));
/* ---------- Profil: Name, Services (Vollversion / Reifendienst / individuell) ---------- */
const MODS=[['werkstatt','Werkstatt','Arbeiten dokumentieren, Checklisten, Wartung & Erinnerungen'],['details','Technische Fahrzeugdaten','Motor, Getriebe, Schlüsselnummern, FIN, Leistung …'],['technik','Technische Datenbank','Sollwerte, Füllmengen, Drehmomente; Übernahme von baugleichen Fahrzeugen'],['schwach','Fahrzeug-Schwachstellen','bekannte Schwachstellen je Fahrzeug'],['ki','KI','Werkstattassistent und genaueres Auslesen (eigener Schlüssel nötig)']];
const FULL=Object.fromEntries(MODS.map(m=>[m[0],true])),TIRE=Object.fromEntries(MODS.map(m=>[m[0],false]));
const me=()=>LS.get('wa-user',null);const meName=()=>{const u=me();return u?[u.first,u.last].filter(Boolean).join(' '):''};
const has=k=>{const u=me();return !u||!u.mods||u.mods[k]!==false};
const BASIC=['plate','land','fzart','make','model','year','tire','pressVA','pressHA','km'];const VFX=()=>has('details')?VF:VF.filter(f=>BASIC.includes(f[0]));
const MODOF={schwachstellen:'schwach',technik:'technik',checklisten:'werkstatt',arbeit:'werkstatt',wartung:'werkstatt'};
const menu=()=>MENU.filter(m=>!MODOF[m[0]]||has(MODOF[m[0]]));

const newId=()=>(crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2)).replace(/-/g,'');

/* ---------- Lokaler Speicher (IndexedDB, nur auf diesem Gerät) ---------- */
let IDB=null;
const idbReq=r=>new Promise((res,rej)=>{r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
function idbOpen(){return new Promise((res,rej)=>{const r=indexedDB.open('werkstatt-akte',1);r.onupgradeneeded=()=>{const d=r.result;if(!d.objectStoreNames.contains('docs'))d.createObjectStore('docs',{keyPath:['col','id']});if(!d.objectStoreNames.contains('files'))d.createObjectStore('files')};r.onsuccess=()=>{IDB=r.result;res(IDB)};r.onerror=()=>rej(r.error);r.onblocked=()=>rej(new Error('Speicher ist blockiert'))})}
function idbWrite(store,fn){return new Promise((res,rej)=>{let t;try{t=IDB.transaction(store,'readwrite')}catch(e){return rej(e)}t.oncomplete=()=>res();t.onerror=t.onabort=()=>rej(t.error||new Error('Speichern fehlgeschlagen'));fn(t.objectStore(store))})}
const idbAll=st=>idbReq(IDB.transaction(st).objectStore(st).getAll());
const idbGet=(st,k)=>idbReq(IDB.transaction(st).objectStore(st).get(k));
const idbKeys=st=>idbReq(IDB.transaction(st).objectStore(st).getAllKeys());
const memErr=e=>new Error(/quota/i.test(String(e?.name)+String(e?.message))?'Der Speicher des Geräts ist voll – bitte Platz schaffen oder alte Fotos löschen.':'Speichern fehlgeschlagen: '+(e?.message||e));
function need(){if(!IDB)throw new Error('Der Speicher der App ist nicht bereit.')}
function applyLocal(col,id,data){const arr=D[col];if(!arr)return;const i=arr.findIndex(x=>x.id===id);if(data===null){if(i>=0)arr.splice(i,1)}else{const d={...data,id};if(i>=0)arr[i]=d;else arr.push(d)}}
const put=async(c,id,d)=>{need();const data=clean(d);delete data.id;const nm=meName();if(nm){if(!data.createdBy)data.createdBy=nm;data.updatedBy=nm}data.ts=now();try{await idbWrite('docs',st=>st.put({col:c,id,data}))}catch(e){throw memErr(e)}applyLocal(c,id,data);schedule()};
const upd=async(c,id,d)=>{const cur=D[c].find(x=>x.id===id);if(!cur)throw new Error('Eintrag nicht gefunden.');await put(c,id,{...cur,...d})};
const del=async(c,id)=>{need();await idbWrite('docs',st=>st.delete([c,id]));applyLocal(c,id,null);schedule()};
async function upload(blob){need();blob=await shrink(blob,1280,.6);const id=newId()+'.jpg';try{await idbWrite('files',st=>st.put(blob,id))}catch(e){throw memErr(e)}return id}
const URLC=new Map();
async function removeFiles(ids){ids=ids.filter(Boolean);if(!ids.length)return;try{await idbWrite('files',st=>ids.forEach(id=>st.delete(id)))}catch(e){}for(const id of ids){const u=URLC.get(id);if(u){URL.revokeObjectURL(u);URLC.delete(id)}}}
async function hydrate(){if(!IDB)return;for(const e of document.querySelectorAll('[data-ph]')){const id=e.dataset.ph;let u=URLC.get(id);if(!u){const b=await idbGet('files',id).catch(()=>null);if(!b)continue;u=URL.createObjectURL(b);URLC.set(id,u)}if(e.getAttribute('src')!==u)e.src=u}}

/* ---------- Kamera (Fotos nur in der App, nie in der Galerie) ---------- */
const CAP=()=>window.Capacitor;const native=()=>!!CAP()?.isNativePlatform?.();const PLUG={};
const plug=nm=>{const c=CAP();if(!c||!native())return null;if(PLUG[nm])return PLUG[nm];if(c.Plugins?.[nm])return PLUG[nm]=c.Plugins[nm];if(typeof c.registerPlugin==='function'){try{return PLUG[nm]=c.registerPlugin(nm)}catch(e){}}return null};
const isCancel=e=>/cancel|abgebrochen|no image|no photo/i.test(String(e?.message||e));
async function fromUri(uri,webPath){const r=await fetch(webPath||CAP().convertFileSrc(uri));const blob=await r.blob();return {blob:await shrink(blob,2000),uri}}
async function takePhoto(){if(plug('Camera')){try{const r=await plug('Camera').takePhoto({quality:85,targetWidth:2000,targetHeight:2000,correctOrientation:true,saveToGallery:false});return await fromUri(r.uri,r.webPath)}catch(e){if(isCancel(e))return null;throw new Error('Kamera: '+(e?.message||e))}}
  return (await pickWeb(true,false))[0]||null}
async function choosePhotos(multi=true){if(plug('Camera')){try{const r=await plug('Camera').chooseFromGallery({mediaType:0,allowMultipleSelection:multi,limit:multi?10:1});const out=[];for(const x of r.results||[])out.push(await fromUri(x.uri,x.webPath));return out}catch(e){if(isCancel(e))return [];throw new Error('Galerie: '+(e?.message||e))}}
  return pickWeb(false,multi)}
function pickWeb(camera,multi){return new Promise(res=>{const i=document.createElement('input');i.type='file';i.accept='image/*';if(camera)i.capture='environment';if(multi)i.multiple=true;i.onchange=async()=>{const out=[];for(const f of [...(i.files||[])])out.push({blob:await shrink(f,2000),uri:null});res(out)};i.click()})}
/* Texterkennung direkt auf dem Gerät (Google ML Kit, offline) */
async function blobB64(b){const u=new Uint8Array(await b.arrayBuffer());let s='';for(let i=0;i<u.length;i+=0x8000)s+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(s)}
/* Das Foto wird kurz als Datei im App-Cache abgelegt (klappt für Kamera und Galerie gleich), gelesen und sofort wieder gelöscht. */
async function ocrFile(shot){const FS=plug('Filesystem');if(!FS||!shot?.blob)throw new Error('kein Dateizugriff');const p='ocr-'+Date.now()+'.jpg';
  await FS.writeFile({path:p,data:await blobB64(shot.blob),directory:'CACHE'});const r=await FS.getUri({path:p,directory:'CACHE'});return {path:r.uri,clean:()=>FS.deleteFile({path:p,directory:'CACHE'}).catch(()=>{})}}
async function ocrText(shot){S.ocrErr='';S.ocrRes=null;const TR=plug('TextRecognition');if(!TR){S.ocrErr='Texterkennungs-Baustein nicht geladen';return null}
  const paths=[];let f=null;try{f=await ocrFile(shot);paths.push(f.path)}catch(e){S.ocrErr=e?.message||String(e)}if(shot?.uri&&!paths.includes(shot.uri))paths.push(shot.uri);
  if(!paths.length){S.ocrErr=S.ocrErr||'kein Bild';return null}
  try{for(const p of paths){try{const r=await TR.processImage({path:p});S.ocrRes=r;return r?.text||''}catch(e){console.warn(e);S.ocrErr=e?.message||String(e)}}return null}finally{f?.clean()}}
const ocrNA=()=>'Texterkennung hat nicht geklappt'+(S.ocrErr?' (Fehler: '+esc(S.ocrErr)+')':'')
async function saveFile(name,blob){if(plug('Filesystem')){const data=await new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result).split(',')[1]);r.onerror=rej;r.readAsDataURL(blob)});
    const w=await plug('Filesystem').writeFile({path:name,data,directory:'CACHE'});if(plug('Share'))await plug('Share').share({title:name,url:w.uri,dialogTitle:'Backup speichern (z. B. Google Drive oder Dateien)'});return}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove()}

/* ---------- Oberfläche ---------- */
function toast(t,err){const d=document.createElement('div');d.className='t'+(err?' err':'');d.textContent=t;$('#toast').append(d);setTimeout(()=>d.remove(),err?6500:3200)}
async function busy(btn,label,fn){if(btn?.disabled)return;const old=btn?btn.innerHTML:'';if(btn){btn.disabled=true;btn.innerHTML=`<span class="spin"></span> ${esc(label)}`}
  try{return await fn()}catch(e){console.error(e);toast(e?.message||String(e),true)}finally{if(btn&&btn.isConnected){btn.disabled=false;btn.innerHTML=old}}}
function modal(title,html){$('#mt').textContent=title;$('#mb').innerHTML=html;$('#modal').hidden=false;$('#mb').scrollTop=0;hydrate()}
function closeM(){if(S.vOn)voiceStop();$('#modal').hidden=true;$('#mb').innerHTML='';S.m=null}
function ask(text,yes,fn){S.m={type:'ask',fn};modal('Bitte bestätigen',`<p>${esc(text)}</p><div class="row" style="margin-top:16px"><button class="btn danger" data-act="yes">${esc(yes)}</button><button class="btn" data-act="close">Abbrechen</button></div>`)}
const route=()=>{const h=decodeURIComponent(location.hash.slice(1))||'start';const i=h.indexOf('-');return i<0?{r:h,arg:''}:{r:h.slice(0,i),arg:h.slice(i+1)}};
function schedule(){if(S.raf)return;S.raf=requestAnimationFrame(()=>{S.raf=0;const a=document.activeElement;if(a&&$('#view').contains(a)&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)){S.dirty=true;return}render()})}
function render(){S.dirty=false;const {r,arg}=route();if(r!=='akte')S.autoId=null;if(r==='akte'&&arg&&S.cur!==arg){S.cur=arg}
  const nm=setting().name;
  $('#side').innerHTML=`<div class="brand">${esc(nm||'Kleinwerk')}<i></i></div><a class="navi${r==='start'?' on':''}" href="#start">${ic('home')}Start</a>`+menu().map(m=>`<a class="navi${r===m[0]?' on':''}" href="#${m[0]}">${ic(m[2])}${m[1]}</a>`).join('');
  const B=[['start','Start','home'],['fahrzeuge','Fahrzeuge','users'],['aufnehmen','Aufnehmen','cam'],['suche','Suche','search'],['einstellungen','Mehr','gear']];
  $('#bottom').innerHTML=B.filter(b=>!isM()||b[0]!=='aufnehmen').map(b=>b[0]==='aufnehmen'?`<a class="cam" href="#aufnehmen" aria-label="Fahrzeug aufnehmen"><span class="c">${ic('cam')}</span></a>`:`<a class="${r===b[0]?'on':''}" href="#${b[0]}">${ic(b[2])}${b[1]}</a>`).join('');
  if(!me()?.done){$('#side').innerHTML='';$('#bottom').innerHTML='';$('#view').innerHTML=onboard();return}
  const f=(MODOF[r]&&!has(MODOF[r]))?V.start:(V[r]||V.start);
  try{$('#view').innerHTML=(r!=='start'?`<button class="backbtn" data-act="goback">${ic('back')}Zurück</button>`:'')+status()+geoBar()+runBar(r==='start')+helpBar()+f(arg);geoSync()}catch(e){console.error(e);$('#view').innerHTML=`<div class="banner err">Anzeige-Fehler: ${esc(e.message)}</div>`}
  hydrate();if(r==='einstellungen'){storageInfo();if(!S.nanoSt)nanoCheck()}
  if(r==='suche'){const q=$('#sq');if(q&&!q.dataset.f){q.dataset.f=1;q.focus();q.setSelectionRange(q.value.length,q.value.length)}}
}
function status(){if(S.dbState==='fehler')return `<div class="banner err">Der Speicher der App konnte nicht geöffnet werden: ${esc(S.dbErr)}</div>`;
  const lb=LS.get('wa-lastbackup',0);const days=lb?Math.floor((Date.now()-lb)/864e5):null;
  if(D.vehicles.length&&(days===null||days>=14))return `<div class="banner"><span class="grow">${days===null?'Noch keine Datensicherung.':'Letzte Datensicherung vor '+days+' Tagen.'} Alle Daten liegen nur auf diesem Gerät.</span><button class="btn sm" data-act="backup">Jetzt sichern</button></div>`;
  return ''}
const picker=(act='pickveh')=>`<label class="f">Fahrzeug<select data-chg="${act}"><option value="">– Fahrzeug wählen –</option>${vsorted().map(v=>`<option value="${esc(v.id)}"${v.id===S.cur?' selected':''}>${esc(v.plate)} · ${esc(vname(v))}</option>`).join('')}</select></label>`;
function vRow(v,extra=''){const c=custOf(v);const lv=visitsOf(v.id)[0];return `<a class="li" href="#akte-${esc(v.id)}" data-gotab="uebersicht">${plate(v.plate,1)}<div class="grow"><b>${esc(vname(v))}</b> ${fzTag(v.fzart)}<div class="mute small">${esc(c?.name||'kein Kunde')} · ${lv?'zuletzt '+fd(lv.date):'noch kein Besuch'}${extra}</div></div></a>`}

/* ---------- Konfigurationsabgleich (Datenübernahme) ---------- */
function cfgMatch(a,b,cat){const miss=[],diff=[];const eq=(x,y)=>nk(x)===nk(y);
  for(const f of ['make','series']){if(!a[f]||!b[f])miss.push(L[f]);else if(!eq(a[f],b[f]))diff.push(L[f])}
  if(a.engineCode&&b.engineCode){if(!eq(a.engineCode,b.engineCode))diff.push('Motorcode')}
  else if(a.engine&&b.engine){if(!eq(a.engine,b.engine))diff.push('Motorisierung')}
  else miss.push('Motorisierung/Motorcode');
  for(const f of ['fuel','power','displacement'])if(a[f]&&b[f]&&!eq(a[f],b[f]))diff.push(L[f]);
  if(a.hsn&&b.hsn&&a.tsn&&b.tsn&&!(eq(a.hsn,b.hsn)&&eq(a.tsn,b.tsn)))diff.push('Schlüsselnummer');
  if(!a.year||!b.year)miss.push('Baujahr');else if(Math.abs(Number(a.year)-Number(b.year))>1)diff.push('Baujahr');
  for(const f of (CATS[cat]||[])){if(!a[f]||!b[f])miss.push(L[f]);else if(!eq(a[f],b[f]))diff.push(L[f])}
  return {ok:!miss.length&&!diff.length,miss,diff}}
function candidates(v){const have=new Set(techOf(v.id).map(t=>nk(t.cat)+'|'+nk(t.name)));const ok=[],blocked=[],seen=new Set();
  for(const e of D.tech){if(e.vehicleId===v.id||e.status!=='geprueft')continue;const w=veh(e.vehicleId);if(!w)continue;const key=nk(e.cat)+'|'+nk(e.name);if(have.has(key)||seen.has(key))continue;
    const m=cfgMatch(v,w,e.cat);if(m.ok){ok.push({e,w});seen.add(key)}else if(!m.diff.some(d=>['Hersteller','Baureihe'].includes(d))&&nk(v.make)===nk(w.make))blocked.push({e,w,m})}
  return {ok,blocked}}
async function takeOver(v,list){for(const {e,w} of list){const id=newId('tech');await put('tech',id,{vehicleId:v.id,cat:e.cat,name:e.name,value:e.value,unit:e.unit||'',note:e.note||'',source:`Übernommen von ${w.plate} (${vname(w)}) – dort geprüft${e.checkedAt?' am '+fd(e.checkedAt):''}. Originalquelle: ${e.source||'–'}`,status:'uebernommen',from:w.id,fromEntry:e.id,createdAt:now()})}return list.length}

/* ---------- Schwachstellen-Abgleich ---------- */
function weakFor(v){if(!v)return[];return D.weak.filter(w=>{if(!w.make||nk(w.make)!==nk(v.make))return false;
  if(w.series&&!(nk(w.series)===nk(v.series)))return false;
  if(!w.series&&w.model&&nk(w.model)!==nk(v.model))return false;
  if(w.engineCode&&v.engineCode&&nk(w.engineCode)!==nk(v.engineCode))return false;
  if(v.year&&((w.yearFrom&&Number(v.year)<Number(w.yearFrom))||(w.yearTo&&Number(v.year)>Number(w.yearTo))))return false;return true})
  .sort((a,b)=>['hoch','mittel','gering'].indexOf(a.relevance)-['hoch','mittel','gering'].indexOf(b.relevance))}

/* ---------- Erinnerungen ---------- */
function kmRate(v){const l=[...(v?.kmLog||[])].filter(x=>x.date&&x.km!=='').sort((a,b)=>a.date.localeCompare(b.date));if(l.length<2)return 0;const a=l[0],b=l[l.length-1];const days=(new Date(b.date)-new Date(a.date))/864e5;return days>=30?(b.km-a.km)/days:0}
function due(r){const v=veh(r.vehicleId);let dDate=null,dKm=null;
  if(r.dueDate)dDate=new Date(r.dueDate);else if(r.lastDate&&r.everyMonths)dDate=new Date(addMonths(r.lastDate,r.everyMonths));
  if(r.lastKm!==''&&r.lastKm!=null&&r.everyKm)dKm=Number(r.lastKm)+Number(r.everyKm);
  const km=Number(v?.km)||0;const daysLeft=dDate?Math.ceil((dDate-new Date(today()))/864e5):null;const kmLeft=dKm!=null&&km?dKm-km:null;
  const rate=kmRate(v);const projDate=kmLeft!=null&&kmLeft>0&&rate>0?new Date(Date.now()+kmLeft/rate*864e5):null;
  let st='ok';if(dDate==null&&dKm==null)st='none';else if((daysLeft!=null&&daysLeft<0)||(kmLeft!=null&&kmLeft<0))st='over';else if((daysLeft!=null&&daysLeft<=30)||(kmLeft!=null&&kmLeft<=1000))st='soon';
  return {dDate,dKm,daysLeft,kmLeft,projDate,st}}
const DST={over:['Überfällig','b-red'],soon:['Bald fällig','b-warn'],ok:['In Ordnung','b-ok'],none:['Kein Intervall','b-mute']};
function dueText(d){const p=[];if(d.dDate)p.push(`fällig ${fd(d.dDate)} (${d.daysLeft<0?'seit '+(-d.daysLeft)+' Tagen':'in '+d.daysLeft+' Tagen'})`);
  if(d.dKm!=null)p.push(`bei ${fkm(d.dKm)} (${d.kmLeft==null?'Km-Stand unbekannt':d.kmLeft<0?fkm(-d.kmLeft)+' drüber':'noch '+fkm(d.kmLeft)})`);
  if(d.projDate&&(!d.dDate||d.projDate<d.dDate))p.push(`nach Fahrleistung ca. ${fd(d.projDate)}`);return p.join(' · ')||'Kein Intervall hinterlegt – bitte Herstellervorgabe eintragen'}
const allDue=()=>D.reminders.map(r=>({r,v:veh(r.vehicleId),d:due(r)})).filter(x=>x.v).sort((a,b)=>{const o={over:0,soon:1,ok:2,none:3};return o[a.d.st]-o[b.d.st]||(a.d.daysLeft??9e9)-(b.d.daysLeft??9e9)});
const remRow=x=>`<a class="li" href="#akte-${esc(x.v.id)}" data-gotab="wartung">${plate(x.v.plate,1)}<div class="grow"><b>${esc(x.r.title)}</b><div class="mute small">${esc(dueText(x.d))}</div></div><span class="badge ${DST[x.d.st][1]}">${DST[x.d.st][0]}</span></a>`;

/* ---------- KI ---------- */
function aiErr(e){const c=e?.code;if(c==='not_granted')return new Error('KI ist nicht eingerichtet (Einstellungen → KI).');if(c==='bad_key')return new Error('Der KI-Schlüssel ist ungültig – bitte in den Einstellungen prüfen.');if(c==='offline')return new Error(e.message||'Keine Internetverbindung.');if(c==='rate_limited')return new Error('KI ist gerade ausgelastet – bitte in einer Minute erneut versuchen.');return new Error('KI-Fehler: '+(e?.message||'unbekannt'))}
const b64=blob=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res({type:blob.type||'image/jpeg',data:String(r.result).split(',')[1]});r.onerror=rej;r.readAsDataURL(blob)});
const kiKey=()=>LS.get('wa-ki-key','');
async function kiCall(messages,images){const key=kiKey();if(!key)throw {code:'not_granted'};if(!navigator.onLine)throw {code:'offline',message:'Keine Internetverbindung – KI braucht Internet.'};
  const msgs=messages.map(m=>({role:m.role==='assistant'?'assistant':'user',content:String(m.content||'')}));
  if(images?.length){const last=msgs[msgs.length-1];const parts=[];for(const b of images){const x=await b64(b);parts.push({type:'image',source:{type:'base64',media_type:/png|webp/.test(x.type)?x.type:'image/jpeg',data:x.data}})}last.content=[...parts,{type:'text',text:last.content}]}
  let r;try{r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'x-api-key':key,'anthropic-version':'2023-06-01','content-type':'application/json','anthropic-dangerous-direct-browser-access':'true'},body:JSON.stringify({model:LS.get('wa-ki-model','')||'claude-sonnet-5-5',max_tokens:2500,messages:msgs})})}catch(e){throw {code:'offline',message:'KI nicht erreichbar.'}}
  const d=await r.json().catch(()=>({}));if(!r.ok)throw {code:r.status===401?'bad_key':r.status===429?'rate_limited':'error',message:d?.error?.message||('Fehler '+r.status)};
  return {text:(d.content||[]).filter(c=>c.type==='text').map(c=>c.text).join('')}}
function makeSample(){const f=async(input,opts={})=>{const messages=typeof input==='string'?[{role:'user',content:input}]:input;const r=await kiCall(messages,opts.images);opts.onText?.({text:r.text,delta:r.text});return r};f.limits=async()=>({images:true});return f}
function kiCheck(){S.kiReady=!!kiKey()&&has('ki');S.sample=S.kiReady?makeSample():null;S.imgOK=S.kiReady}
function pickPlate(text){const t=String(text||'').toUpperCase().replace(/[|\[\]{}()]/g,' ');const cands=[];
  const re=/(?<![A-ZÄÖÜ])([A-ZÄÖÜ]{1,3})[\s\-.:·•]+([A-Z]{1,2})[\s\-.:]*([0-9]{1,4})(\s?[EH])?(?![0-9])/g;let m;
  while((m=re.exec(t))){const len=m[1].length+m[2].length+m[3].length;if(len<=8)cands.push({p:`${m[1]}-${m[2]} ${m[3]}${(m[4]||'').trim()}`,s:len})}
  {const r2=/(?<![A-Z0-9])([A-Z0-9]{1,3})[\s\-.]([A-Z0-9]{1,3})[\s\-.]([A-Z0-9]{1,3})(?![A-Z0-9])/g;while((m=r2.exec(t))){const c=m[1]+m[2]+m[3];if(isNL(m[1]+'-'+m[2]+'-'+m[3]))cands.push({p:m[1]+'-'+m[2]+'-'+m[3],s:/-.*-/.test(m[0])?9:4})}}
  cands.sort((a,b)=>b.s-a.s);return cands[0]?.p||null}
/* Fahrzeugschein (Zulassungsbescheinigung Teil I) */
const FUEL=s=>{s=n(s);if(!s)return '';if(s.includes('plug'))return 'Plug-in-Hybrid';if(s.includes('hybr'))return s.includes('diesel')?'Hybrid (Diesel)':'Hybrid (Benzin)';if(s.includes('diesel'))return 'Diesel';if(s.includes('elektr'))return 'Elektro';if(s.includes('lpg')||s.includes('flüssig'))return 'Autogas (LPG)';if(s.includes('cng')||s.includes('erdgas'))return 'Erdgas (CNG)';if(s.includes('benzin')||s.includes('super')||s.includes('otto'))return 'Benzin';return ''};
const BRANDS=['ALFA ROMEO','AUDI','BMW','CITROEN','CUPRA','DACIA','DS','FIAT','FORD','HONDA','HYUNDAI','JAGUAR','JEEP','KIA','LAND ROVER','LEXUS','MAZDA','MERCEDES-BENZ','MINI','MITSUBISHI','NISSAN','OPEL','PEUGEOT','PORSCHE','RENAULT','SEAT','SKODA','SMART','SUBARU','SUZUKI','TESLA','TOYOTA','VOLKSWAGEN','VOLVO','VW'];
function parseSchein(text){const T=String(text||'').toUpperCase();const one=T.replace(/\s+/g,' ');const o={};let m;
  m=one.match(/\b(?=[A-HJ-NPR-Z0-9]*\d)(?=[A-HJ-NPR-Z0-9]*[A-Z])[A-HJ-NPR-Z0-9]{17}\b/);if(m)o.vin=m[0];
  const ds=[...one.matchAll(/\b(\d{2})\.(\d{2})\.(\d{4})\b/g)].map(x=>`${x[3]}-${x[2]}-${x[1]}`).filter(d=>d>='1950'&&d<=today()).sort();if(ds.length){o.ez=ds[0];o.year=Number(ds[0].slice(0,4))}
  m=one.match(/\b2\.1\s*[:.]?\s*(\d{4})\b/);if(m)o.hsn=m[1];
  m=one.match(/\b2\.2\s*[:.]?\s*([A-Z0-9]{3})/);if(m)o.tsn=m[1];
  m=one.match(/\bP\.?\s?1\s*[:.]?\s*(\d{3,4})\b/);if(m)o.displacement=Number(m[1]);
  m=one.match(/\b(\d{2,3})\s*\/\s*\d{4}\b/);if(m)o.power=Number(m[1]);
  const f=FUEL(one);if(f)o.fuel=f;
  m=one.match(/\b(\d{3})\s*\/\s*(\d{2})\s*Z?R\s*(\d{2})(?:\s*(\d{2,3}\s?[A-Z]))?/);if(m)o.tire=`${m[1]}/${m[2]} R${m[3]}${m[4]?' '+m[4].replace(/\s/g,''):''}`;
  const b=BRANDS.find(x=>new RegExp('(^|[^A-Z])'+x.replace('-','\\-')+'([^A-Z]|$)').test(one));if(b)o.make=b==='VW'?'VOLKSWAGEN':b;
  m=T.match(/D\.3\s*[:.]?\s*([^\n]{2,30})/);if(m)o.model=m[1].trim();
  m=T.match(/D\.2\s*[:.]?\s*([^\n]{2,40})/);if(m)o.typ=m[1].trim();
  const p=pickPlate(one);if(p)o.plate=p;return o}
function engineLabel(o){if(!o.displacement&&!o.power)return '';return [o.displacement?(Number(o.displacement)/1000).toFixed(1).replace('.',',')+' l':'',o.fuel||'',o.power?`${o.power} kW (${Math.round(o.power*1.35962)} PS)`:''].filter(Boolean).join(' ')}
async function readSchein(shots){let o;shots=Array.isArray(shots)?shots:[shots];
  if(S.sample&&S.imgOK){const r=await askJSON(`Die Fotos zeigen eine deutsche Zulassungsbescheinigung Teil I (Fahrzeugschein), ggf. in mehreren Teilen (linke, mittlere, rechte Seite). Lies nur die folgenden Felder. Lies KEINE Halterdaten (Name/Anschrift). Wenn ein Feld nicht eindeutig lesbar ist: null – niemals raten.
Antworte ausschließlich mit JSON: {"kennzeichen": Feld A, "erstzulassung": Feld B als "JJJJ-MM-TT", "hsn": Feld 2.1 (4 Ziffern), "tsn": Feld 2.2 (nur die ersten 3 Zeichen), "hersteller": Feld D.1 als Markenname, "typ": Feld D.2 (Typ/Variante/Version), "handelsbezeichnung": Feld D.3, "fin": Feld E, "hubraum": Feld P.1 als Zahl, "leistung_kw": Feld P.2 als Zahl (nur erste Zahl), "kraftstoff": Feld P.3, "reifen": Feld 15.1}`,{images:shots.map(x=>x.blob)});
    o={plate:r.kennzeichen,ez:r.erstzulassung,year:r.erstzulassung?Number(String(r.erstzulassung).slice(0,4)):null,hsn:r.hsn,tsn:r.tsn,make:r.hersteller,typ:r.typ,model:r.handelsbezeichnung,vin:r.fin,displacement:r.hubraum,power:r.leistung_kw,fuel:FUEL(r.kraftstoff),tire:r.reifen};o.src='KI'}
  else{const ts=[];for(const x of shots){const t=await ocrText(x);if(t!=null)ts.push(t)}if(!ts.length)throw new Error(ocrNA().replace(/&[a-z]+;/g,'')+' – bitte Daten eintippen.');o=parseSchein(ts.join('\n'));o.src='Texterkennung'}
  for(const k of Object.keys(o))if(o[k]==null||o[k]==='')delete o[k];if(o.plate)o.plate=String(o.plate).toUpperCase();const e=engineLabel(o);if(e)o.engine=e;return o}
/* Messwerte per Foto */
const MEAS={km:{label:'Kilometerstand',unit:'km',ki:'Das Foto zeigt den Kilometerzähler eines Autos. Lies den Gesamtkilometerstand (nicht den Tageskilometerzähler).',parse:t=>{const ns=[...String(t).replace(/(\d)[.\s](\d{3})\b/g,'$1$2').matchAll(/\b\d{3,7}\b/g)].map(x=>Number(x[0])).filter(x=>x>=100);return ns.length?Math.max(...ns):null}},
  druck:{label:'Reifendruck',unit:'bar',ki:'Das Foto zeigt ein Reifendruck-Messgerät oder die Reifendruckanzeige im Auto. Lies den Druck in bar (bei psi oder kPa in bar umrechnen, auf 0,1 runden).',parse:t=>{const ns=[...String(t).replace(/,/g,'.').matchAll(/(?<![\d.])(\d(?:\.\d{1,2})?)(?![\d.])/g)].map(x=>Number(x[1])).filter(x=>x>=0.8&&x<=5);return ns.length?ns[0]:null}},
  profil:{label:'Profiltiefe',unit:'mm',ki:'Das Foto zeigt einen Profiltiefenmesser am Reifen. Lies die Profiltiefe in mm.',parse:t=>{const ns=[...String(t).replace(/,/g,'.').matchAll(/(?<![\d.])(\d{1,2}(?:\.\d{1,2})?)(?![\d.])/g)].map(x=>Number(x[1])).filter(x=>x>=0&&x<=15);return ns.length?ns[0]:null}}};
async function readValue(kind,shot){const M=MEAS[kind];
  if(S.sample&&S.imgOK){const r=await askJSON(`${M.ki} Antworte nur als JSON: {"wert": Zahl oder null}. Ist der Wert nicht eindeutig lesbar: null. Nichts raten.`,{images:[shot.blob],modelTier:'quick'});return {v:r.wert==null||r.wert===''?null:Number(r.wert),src:'KI'}}
  const t=await ocrText(shot);if(t==null)return {v:null,src:'none'};return {v:M.parse(t),src:'Texterkennung'}}
async function askJSON(prompt,opts={}){if(!S.sample)throw new Error('KI ist in dieser Ansicht nicht verfügbar.');
  let r;try{r=await S.sample(prompt,{modelTier:'default',...opts})}catch(e){throw aiErr(e)}
  const t=r?.text||'';const m=t.match(/[\[{][\s\S]*[\]}]/);if(!m)throw new Error('Die KI-Antwort war nicht lesbar.');try{return JSON.parse(m[0])}catch(e){throw new Error('Die KI-Antwort war nicht lesbar.')}}
async function shrink(file,max=1600,q=.85){try{const img=await createImageBitmap(file);const k=Math.min(1,max/Math.max(img.width,img.height));const c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);return await new Promise(r=>c.toBlob(b=>r(b||file),'image/jpeg',q))}catch(e){return file}}
function vctx(v){if(!v)return '{}';const f={};for(const [k] of VF)if(k!=='plate'&&v[k]!==''&&v[k]!=null)f[L[k]]=v[k];
  return JSON.stringify({fahrzeug:f,hinweis_naechster_besuch:v.nextHint||'',letzte_besuche:visitsOf(v.id).slice(0,12).map(x=>({datum:x.date,km:x.km,arbeiten:x.work,teile:x.parts,maengel:x.defects,notizen:x.notes,checkliste_nicht_io:x.checklist?x.checklist.items.filter(i=>i.res==='bad').map(i=>i.t+(i.v?' ('+i.v+')':'')):undefined})),
    technische_daten:techOf(v.id).map(t=>({kategorie:t.cat,bezeichnung:t.name,wert:`${t.value} ${t.unit||''}`.trim(),status:STAT[t.status]?.[0],quelle:t.source})),
    schwachstellen_datenbank:weakFor(v).map(w=>({titel:w.title,status:w.status==='bestaetigt'?'bestätigt':'unbestätigt',relevanz:w.relevance,symptome:w.symptoms,pruefung:w.checks,quelle:w.source})),
    wartung:remOf(v.id).map(r=>({titel:r.title,stand:dueText(due(r))}))})}
const AIRULES=`Du bist der Werkstattassistent eines Kfz-Mechatronikers. Regeln:
1. Antworte auf Deutsch, knapp und praxisnah. Keine Markdown-Formatierung außer Listen mit "- " oder "1.".
2. Stütze dich zuerst auf die WERKSTATTDATEN. Kennzeichne Aussagen mit ihrer Herkunft: [Akte], [DB geprüft], [DB ungeprüft] oder [Allgemeinwissen – nicht verifiziert].
3. Nenne NIE konkrete technische Sollwerte (Drehmomente, Füllmengen, Drücke, Ölfreigaben, Intervalle, Verschleißgrenzen), die nicht in den Werkstattdaten stehen. Schreibe stattdessen: "Kein verlässlicher Wert hinterlegt – bitte in den Herstellerunterlagen prüfen."
4. Erfinde keine Schwachstellen, Rückrufe, Teilenummern oder Quellen. Wenn du unsicher bist, sag es deutlich.`;

/* ---------- Begrüßung & erster Start ---------- */
function greet(){if(S.greet)return S.greet;const f=me()?.first||'';if(!f)return 'Kleinwerk';const h=new Date().getHours();const tod=h<5?'Moin':h<11?'Guten Morgen':h<14?'Mahlzeit':h<18?'Moin':'Guten Abend';
  const L=[`Mahlzeit ${f}!`,`${tod} ${f}!`,`Moin ${f} – Drehmo griffbereit?`,`${f} im Haus – Reifen zittern.`,`Servus ${f}, Vollgas heute!`,`Na ${f}, schon Gummi gerochen?`,`${f}, die Bühne wartet.`,`Hallo ${f} – 0 auf Feierabend in 8 Stunden.`,`Moin ${f}! Kaffee rein, Räder drauf.`,`${f}, heute wird nichts überdreht.`,`Drift-König ${f} ist da!`,`Läuft bei dir, ${f}.`,`${f} – Boxenstopp beginnt jetzt.`,`Mahlzeit ${f}, Schlagschrauber ist geladen.`];return S.greet=L[Math.floor(Math.random()*L.length)]}
function modChecks(sel,chg){return MODS.map(([k,t,dsc])=>`<label class="row" style="align-items:flex-start"><input type="checkbox" name="mod" value="${k}"${chg?` data-chg="${chg}"`:''}${sel[k]!==false?' checked':''}> <span><b>${t}</b><br><span class="mute small">${dsc}</span></span></label>`).join('')}
const modeOf=m=>MODS.every(x=>m[x[0]]!==false)?'full':MODS.every(x=>m[x[0]]===false)?'tire':'custom';
const CORE='Immer dabei: Fahrzeuge & Kunden, Aufnehmen, Arbeitsaufträge mit Zeiterfassung, Statistik, Reifen & km, Reifenaufkleber, Soll-Luftdruck, Bemerkungen, Fotos, Suche, Abgleich und Sicherung.';
function onboard(){const u=me()||{};
  if((S.ob||1)===1)return `<div class="stack-v" style="max-width:560px;margin:5vh auto 0"><section class="card stack-v"><h1>Willkommen bei Kleinwerk</h1>
  <p class="mute">Wie heißt du? Dein Name steht unter jedem Auftrag und jeder Arbeit, die du einträgst – auch nach einem Abgleich mit Kollegen.</p>
  <div class="fgrid"><label class="f">Vorname *<input id="obFirst" value="${esc(u.first||'')}" autocomplete="given-name"></label><label class="f">Nachname<input id="obLast" value="${esc(u.last||'')}" autocomplete="family-name"></label></div>
  <div class="row"><button class="btn pri" data-act="ob1">Weiter</button></div></section></div>`;
  const sel=S.obMods||{...FULL};const md=modeOf(sel);const big=(m,icn,t,sub)=>`<button class="bigcam" data-act="obmode" data-m="${m}" style="${md===m?'':'opacity:.5'}">${ic(icn)}<span>${t}<br><small style="font:500 14px/1.3 Barlow,sans-serif">${sub}</small></span></button>`;
  return `<div class="stack-v" style="max-width:720px;margin:3vh auto 0"><section class="card stack-v"><h1>Hallo ${esc(u.first||'')}! Was brauchst du?</h1>
  <p class="mute">Die App zeigt nur, was du auswählst. Ändern kannst du das jederzeit unter Mehr → Profil.</p>
  <div class="grid g2">${big('full','gear','Vollversion','Alles für Werkstatt und Reifendienst')}${big('tire','gauge','Nur Reifendienst','Fahrzeug, Kunde, Aufträge, Reifen, Luftdruck, Bemerkungen')}</div>
  <div class="c2 stack-v"><b>Oder einzeln auswählen${md==='custom'?' (individuell)':''}</b><div class="chks">${modChecks(sel,'obmod')}</div><p class="mute small">${CORE}</p></div>
  <div class="row"><button class="btn ghost" data-act="obback">Zurück</button><button class="btn pri" data-act="obdone">Los geht's</button></div></section></div>`}
/* ---------- Abgleich mit Kollegen (Datei, ohne Cloud) ---------- */
const tsOf=d=>String(d?.ts||d?.updatedAt||d?.createdAt||'');const isEmpty=v=>v==null||v===''||(Array.isArray(v)&&!v.length);
function fillMerge(l,r){const out={...l};let ch=false;const newer=tsOf(r)>tsOf(l);
  for(const [k,rv] of Object.entries(r)){if(['id','ts','createdAt','createdBy','updatedBy','updatedAt'].includes(k))continue;const lv=l[k];
    if(Array.isArray(rv)&&Array.isArray(lv)){const key=x=>x&&typeof x==='object'?(x.id||JSON.stringify(x)):String(x);const seen=new Set(lv.map(key));const add=rv.filter(x=>!seen.has(key(x)));if(add.length){out[k]=[...lv,...add];ch=true}continue}
    if(isEmpty(rv))continue;if(isEmpty(lv)){out[k]=rv;ch=true;continue}
    if(k==='km'){if(Number(rv)>Number(lv)){out[k]=rv;ch=true}continue}
    if(newer&&JSON.stringify(lv)!==JSON.stringify(rv)){out[k]=rv;ch=true}}
  if(!ch)return null;if(r.createdAt&&(!l.createdAt||r.createdAt<l.createdAt)){out.createdAt=r.createdAt;if(r.createdBy)out.createdBy=r.createdBy}if(!out.createdBy&&r.createdBy)out.createdBy=r.createdBy;
  if(newer){if(r.updatedBy)out.updatedBy=r.updatedBy;if(r.updatedAt)out.updatedAt=r.updatedAt}out.ts=[tsOf(l),tsOf(r)].sort().pop();return out}
const sameCust=(a,b)=>{const pa=nk(a.phone),pb=nk(b.phone);if(pa&&pb)return pa===pb;return !!n(a.name)&&n(a.name)===n(b.name)};
async function mergeIn(R,zip){const st={vehNew:0,vehUpd:0,custNew:0,custUpd:0,docs:0,fotos:0};const cmap={};const strip=d=>{const x={...d};delete x.id;return x};
  const write=async(c,id,data)=>{await idbWrite('docs',s=>s.put({col:c,id,data}));applyLocal(c,id,data)};
  for(const rc of R.customers||[]){if(!rc?.id)continue;const lc=D.customers.find(c=>c.id===rc.id)||D.customers.find(c=>sameCust(c,rc));
    if(!lc){await write('customers',rc.id,strip(rc));cmap[rc.id]=rc.id;st.custNew++;continue}cmap[rc.id]=lc.id;const m=fillMerge(lc,rc);if(m){await write('customers',lc.id,strip(m));st.custUpd++}}
  for(const rv of R.vehicles||[]){if(!rv?.id)continue;const r2={...rv,customerId:rv.customerId?(cmap[rv.customerId]||rv.customerId):''};const lv=D.vehicles.find(v=>v.id===rv.id);
    if(!lv){await write('vehicles',rv.id,strip(r2));st.vehNew++;continue}const m=fillMerge(lv,r2);if(m){await write('vehicles',lv.id,strip(m));st.vehUpd++}}
  for(const c of ['visits','notes','reminders','tech','weak','checklists','extra','hints'])for(const rd of R[c]||[]){if(!rd?.id)continue;let ld=D[c].find(x=>x.id===rd.id);if(!ld&&c==='checklists')ld=D[c].find(x=>n(x.name)===n(rd.name));
    if(!ld){await write(c,rd.id,strip(rd));st.docs++;continue}if(tsOf(rd)>tsOf(ld)&&JSON.stringify(strip(rd))!==JSON.stringify(strip({...ld})))
      {const m={...strip(rd)};if(c==='visits'||c==='notes'||c==='extra'){for(const k of ['photos','before','after']){if(Array.isArray(ld[k])&&Array.isArray(rd[k])){const ids=new Set(rd[k].map(p=>p.id));m[k]=[...rd[k],...ld[k].filter(p=>!ids.has(p.id))]}}}await write(c,ld.id,m);st.docs++}}
  if(zip)for(const p of Object.keys(zip.files).filter(p=>p.startsWith('fotos/')&&!zip.files[p].dir)){const id=p.slice(6);if(await idbGet('files',id).catch(()=>null))continue;const bl=await zip.file(p).async('blob');await idbWrite('files',s=>s.put(new Blob([bl],{type:'image/jpeg'}),id));st.fotos++}
  return st}
async function makeZip(extra){if(!window.JSZip)throw new Error('Sicherungs-Baustein fehlt.');const zip=new JSZip();zip.file('daten.json',JSON.stringify({app:'Werkstatt-Akte',version:APPV,erstellt:now(),werkstatt:S.wname,...extra,daten:D}));
  const keys=await idbKeys('files');const ff=zip.folder('fotos');for(const k of keys){const bl=await idbGet('files',k);if(bl&&bl.arrayBuffer)ff.file(String(k),Uint8Array.from(new Uint8Array(await bl.arrayBuffer())))}
  return {blob:await zip.generateAsync({type:'blob',compression:'STORE'}),fotos:keys.length}}
const slug=s=>n(s).replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'kollege';
async function syncSend(){const u=me()||{};const r=await makeZip({typ:'abgleich',von:meName(),dev:u.dev||''});const name=`abgleich-${slug(meName())}-${today()}.zip`;
  try{await saveFile(name,r.blob)}catch(e){if(!isCancel(e))throw new Error('Abgleich-Datei konnte nicht erstellt werden: '+(e?.message||e))}toast('Abgleich-Datei erstellt – an den Kollegen schicken.')}
async function syncGo(){const m=S.m;if(m?.type!=='sync')return;const j=m.j,von=j.von||'Sicherung';
  if(j.von&&n(j.von)!==n(meName())){const t=team();const i=t.findIndex(x=>n(x.name)===n(j.von));if(i<0)t.push({name:j.von,color:m.color});else t[i]={...t[i],color:m.color};setTeam(t)}
  const st=await mergeIn(j.daten,m.zip);const pe=LS.get('wa-peers',{});if(j.von){pe[j.von]=now();LS.set('wa-peers',pe)}schedule();
  modal('Abgleich fertig',`<p>Von <b>${esc(von)}</b> übernommen:</p><ul><li>${st.vehNew} neue Fahrzeuge, ${st.vehUpd} Fahrzeuge ergänzt</li><li>${st.custNew} neue Kunden, ${st.custUpd} Kunden ergänzt</li><li>${st.docs} neue oder geänderte Einträge</li><li>${st.fotos} Fotos</li></ul>
    ${j.von?`<p>Damit ${esc(j.von)} auch deine Daten bekommt, schick ihm jetzt deine Abgleich-Datei zurück.</p>`:''}<div class="row"><button class="btn pri" data-act="syncsend">Meine Abgleich-Datei senden</button><button class="btn" data-act="close">Fertig</button></div>`)}
async function syncIn(el){const f=el.files?.[0];el.value='';if(!f)return;try{if(!window.JSZip)throw new Error('Sicherungs-Baustein fehlt.');const zip=await JSZip.loadAsync(f);const dj=zip.file('daten.json');
    const j=dj?JSON.parse(await dj.async('string')):null;if(!j||j.app!=='Werkstatt-Akte'||!j.daten)throw new Error('Das ist keine Kleinwerk-Datei.');
    if(j.dev&&j.dev===me()?.dev)throw new Error('Das ist deine eigene Abgleich-Datei. Spiel die Datei deines Kollegen ein.');const von=j.von||'Sicherung';
    const known=j.von&&(team().some(t=>n(t.name)===n(j.von)));S.m={type:'sync',j,zip,color:known?colorOf(j.von):freeColor()};
    modal('Abgleich',`<p>Abgleich mit <b>${esc(von)}</b> vom ${fd(j.erstellt)} einspielen?</p><p class="small">Neue Fahrzeuge, Kunden und Aufträge kommen dazu, fehlende Angaben werden ergänzt. Deine Einträge bleiben erhalten.</p>
      ${j.von?`<div><b>Farbe für ${esc(von)}</b><p class="mute small">Seine Aufträge werden in diesem Ton hinterlegt.</p><div class="row" style="gap:10px">${PAL.filter(c=>c!==colorOf(meName())).map(c=>`<button type="button" class="swatch${c===S.m.color?' on':''}" data-act="synccol" data-c="${c}" style="background:${c}" aria-label="Farbe"></button>`).join('')}</div></div>`:''}
      <div class="row" style="margin-top:14px"><button class="btn pri" data-act="syncgo">Abgleichen</button><button class="btn" data-act="close">Abbrechen</button></div>`)}
  catch(e){toast(e.message||'Datei nicht lesbar.',true)}}

/* ---------- Ansichten ---------- */
const V={};
/* ---------- Team, Farben, Tageshelfer ---------- */
const PAL=['#81c4ff','#ff8a90','#7be0a0','#ffd166','#c39bff','#ff9f5a','#5ee0e0','#e8e8e8'];
const team=()=>LS.get('wa-team',[]);const setTeam=t=>LS.set('wa-team',t);
function colorOf(nm){if(!nm)return '';if(n(nm)===n(meName()))return LS.get('wa-mycolor',PAL[0]);const t=team().find(x=>n(x.name)===n(nm));return t?t.color:'#9aa3ad'}
const freeColor=()=>{const used=[LS.get('wa-mycolor',PAL[0]),...team().map(t=>t.color)];return PAL.find(c=>!used.includes(c))||PAL[team().length%PAL.length]};
const others=()=>team().map(x=>x.name).filter(x=>n(x)!==n(meName()));
const dayHelpers=()=>{const d=LS.get('wa-day',null);return d&&d.date===today()?d.helpers:null};
const tint=nm=>{const c=colorOf(nm);return c?`border-left:4px solid ${c};background:linear-gradient(90deg,${c}24,transparent 70%)`:''};
const whoTxt=x=>[x.createdBy,...(x.helpers||[])].filter(Boolean).join(' und ').replace(/ und (?=.* und )/g,', ');
const dot=nm=>`<span style="color:${colorOf(nm)}">●</span>`;
/* ---------- Zeiterfassung pro Auftrag ---------- */
const openSeg=x=>(x?.times||[]).find(t=>!t.e);const running=()=>D.visits.filter(x=>openSeg(x));
const segMs=(ts,k)=>(ts||[]).filter(t=>!k||t.k===k).reduce((a,t)=>a+Math.max(0,(t.e?Date.parse(t.e):Date.now())-Date.parse(t.s)),0);
const fdur=ms=>{const m=Math.round(ms/60000);return m<60?m+' min':Math.floor(m/60)+' h '+String(m%60).padStart(2,'0')+' min'};
const fclock=ms=>{const s=Math.max(0,Math.floor(ms/1000));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),ss=s%60;return (h?h+':'+String(m).padStart(2,'0'):m)+':'+String(ss).padStart(2,'0')};
const hm=iso=>new Date(iso).toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'});
function tick(x){const closed=(x.times||[]).filter(t=>t.e).reduce((a,t)=>a+Date.parse(t.e)-Date.parse(t.s),0);const o=openSeg(x);return `<b class="tick" data-base="${closed}" data-open="${o?o.s:''}">${fclock(closed+(o?Date.now()-Date.parse(o.s):0))}</b>`}
setInterval(()=>document.querySelectorAll('.tick').forEach(e=>{if(e.dataset.open){let el=Date.now()-Date.parse(e.dataset.open);if(e.dataset.cap)el=Math.min(el,Number(e.dataset.cap));e.textContent=fclock(Number(e.dataset.base)+el)}}),1000);
const closeSegs=x=>(x.times||[]).map(t=>t.e?t:{...t,e:now()});
function dwTimerUpd(){const t=$('#dwTimer');if(t&&(S.m?.type==='done'||S.m?.type==='repdone')){const x=D.visits.find(y=>y.id===S.m.id);if(x){t.innerHTML=timerCtl(x,true);const b=$('#dwTimes');if(b)b.innerHTML=timesSec(x)}}}
/* Arbeitsbeginn = eingetragene Uhrzeit des Auftrags. Zeiten, in denen schon etwas anderes lief (anderer Auftrag, Geholfen, Pause, nicht eingestempelt), zählen nicht doppelt. */
const mineV=x=>!x.createdBy||n(x.createdBy)===n(meName());const atIso=(d,t)=>new Date(d+'T'+t).toISOString();
function freeSegs(from,to,notId){const B=[],add=(s,e)=>{if(s&&e&&e>s)B.push([Date.parse(s),Date.parse(e)])};const d=dayOfIso(from);
  for(const x of D.visits)if(x.id!==notId&&mineV(x))for(const t of x.times||[])add(t.s,t.e||to);
  for(const x of xMine())if(x.run)add(x.run,to);else if(x.date===d&&x.from&&x.to)add(atIso(d,x.from),atIso(d,x.to));
  const doc=clockDoc(d);if(doc?.events?.length){const c=clockCalc(doc);if(c.begin)add(from,c.begin);for(const p of c.pauses)add(p.s,p.e||to);if(c.end)add(c.end,to)}
  let L=[[Date.parse(from),Date.parse(to)]];for(const [a,b] of B)L=L.flatMap(([s,e])=>b<=s||a>=e?[[s,e]]:[[s,a],[b,e]].filter(([u,v])=>v>u));
  return L.filter(([s,e])=>e-s>=3e4).sort((a,b)=>a[0]-b[0]).map(([s,e])=>({k:'arbeit',s:new Date(s).toISOString(),e:new Date(e).toISOString()}))}
/* Segmente vor „jetzt“ plus laufende Uhr */
function runFrom(from,id){const t=now();const L=from&&from<t?freeSegs(from,t,id):[];const l=L[L.length-1];if(l&&l.e===t)l.e=null;else L.push({k:'arbeit',s:t,e:null});return L}
const planIso=x=>x.date===today()&&/^\d\d:\d\d/.test(x.order?.time||'')?atIso(x.date,x.order.time):null;
/* Neuer Auftrag von heute: Uhr läuft gleich ab der eingetragenen Uhrzeit (ohne Uhrzeit: ab dem Anlegen), außer es läuft schon etwas oder der Termin kommt erst noch */
async function autoStart(id,opened){const x=D.visits.find(y=>y.id===id);if(!x||x.status!=='offen'||x.date!==today()||(x.times||[]).length||running().some(mineV)||helpRuns().length)return;const st=clockCalc(clockDoc()).st;if(st==='pause'||st==='fertig')return;
  const from=x.order?.time?planIso(x):opened;if(!from||from>now())return;await upd('visits',id,{times:runFrom(from,id)});toast('Uhr läuft ab '+hm(D.visits.find(y=>y.id===id).times[0].s))}
/* Arbeitsbeginn nachträglich ändern */
async function setBegin(id,iso){const x=D.visits.find(y=>y.id===id);const T=[...(x.times||[])].sort((a,b)=>a.s.localeCompare(b.s));if(!T.length)throw new Error('Der Auftrag wurde noch nicht gestartet.');if(iso>now())throw new Error('Der Beginn liegt in der Zukunft. Bitte Uhrzeit prüfen.');let out;
  if(iso<T[0].s){const L=freeSegs(iso,T[0].s,id);if(!L.length)throw new Error('In dieser Zeit lief schon etwas anderes (Auftrag, Geholfen oder Pause).');const l=L[L.length-1];if(T[0].k==='arbeit'&&l.e===T[0].s){T[0]={...T[0],s:l.s};L.pop()}out=[...L,...T]}
  else{out=T.filter(t=>!t.e||t.e>iso).map(t=>t.s<iso?{...t,s:iso}:t);if(!out.length)throw new Error('So früh war der Auftrag schon fertig. Bitte Uhrzeit prüfen.')}
  await upd('visits',id,{times:out});timesRedraw(id);toast('Arbeitsbeginn '+hm(out[0].s)+' – Zeit '+fdur(segMs(out)))}
/* Vergessen zu beenden: Ende nachträglich eintragen. Alles nach dem Ende fällt weg, Auftrag ist erledigt. */
async function setEnd(id,iso){const x=D.visits.find(y=>y.id===id);const T=[...(x.times||[])].sort((a,b)=>a.s.localeCompare(b.s));if(!T.length)throw new Error('Der Auftrag wurde noch nicht gestartet.');
  if(iso>now())throw new Error('Das Ende liegt in der Zukunft. Bitte Uhrzeit prüfen.');if(iso<=T[0].s)throw new Error('Das Ende liegt vor dem Arbeitsbeginn ('+hm(T[0].s)+' Uhr). Bitte Datum und Uhrzeit prüfen.');
  const out=T.filter(t=>t.s<iso).map(t=>!t.e||t.e>iso?{...t,e:iso}:t);await upd('visits',id,{times:out,status:'erledigt',doneAt:dayOfIso(iso)});
  toast('Auftrag beendet um '+hm(iso)+' Uhr – Zeit '+fdur(segMs(out)))}
const endCtl=x=>{const T=x.times||[];if(!T.length)return '';const d=dayOfIso(T[0].s);return `<div class="fend stack-v" hidden style="gap:10px;margin-top:10px"><div class="fnt2"><label class="f">Datum<input type="date" data-f="d" value="${esc(d)}" min="${esc(d)}" max="${today()}"></label><label class="f">Fertig um<input type="time" data-f="t"></label></div><button type="button" class="btn pri" data-act="endset" data-id="${esc(x.id)}">Auftrag beenden</button></div>`};
async function tStart(id,plan){await helpStopAll();for(const r of running())if(r.id!==id)await upd('visits',r.id,{times:closeSegs(r)});const x=D.visits.find(y=>y.id===id);if(!x||openSeg(x))return;
  await upd('visits',id,{times:(x.times||[]).length?[...x.times,{k:'arbeit',s:now(),e:null}]:runFrom(plan?planIso(x):null,id),status:'offen'})}
async function tDrive(id){const x=D.visits.find(y=>y.id===id);const o=openSeg(x);const ts=closeSegs(x);ts.push({k:o?.k==='fahrt'?'arbeit':'fahrt',s:now(),e:null});await upd('visits',id,{times:ts})}
async function tDone(id){const x=D.visits.find(y=>y.id===id);const ts=closeSegs(x);await upd('visits',id,{times:ts,status:'erledigt',doneAt:today()});toast('Auftrag erledigt'+(ts.length?' – Zeit '+fdur(segMs(ts)):''))}
const reopenBtn=x=>`<button type="button" class="btn sm" data-act="reopen" data-id="${esc(x.id)}">▶ Auftrag weitermachen</button>`;
/* Aus Versehen beendet: Auftrag wieder öffnen, bisherige Zeiten bleiben, Uhr läuft ab jetzt weiter. Offene Eingaben im Formular vorher sichern. */
async function reopen(id){const inForm=['done','repdone'].includes(S.m?.type)&&S.m.id===id;if(inForm)await ($('#rd')?repDoneSave(false):doneSave(false));
  await upd('visits',id,{status:'offen',doneAt:''});await tStart(id);if(inForm)doneForm(id);toast('Auftrag läuft weiter')}
function timerCtl(x,inDone){const o=openSeg(x);const tl=(x.times||[]).length;if(x.status==='erledigt')return reopenBtn(x)+(tl?`<span class="mute small">Zeit gesamt ${fdur(segMs(x.times))}</span>`:'');
  if(o)return `${o.k==='fahrt'?'<span class="badge b-warn">'+(isRep(x.order)?'Probefahrt':'Einstellfahrt')+'</span>':'<span class="badge b-info">Werkstatt</span>'}${tick(x)}<button class="btn sm" data-act="tdrive" data-id="${esc(x.id)}">${o.k==='fahrt'?'Fahrt beenden':(isRep(x.order)?'Probefahrt':'Einstellfahrt')}</button><button class="btn sm ghost" data-act="tpause" data-id="${esc(x.id)}">Pause</button>${inDone?'':`<button class="btn sm pri" data-act="dwopen" data-id="${esc(x.id)}">Fertig</button>`}`;
  return `<button class="btn sm pri" data-act="tstart" data-id="${esc(x.id)}">▶ ${tl?'Weiter':'Auftrag starten'}</button>${tl?`<span class="mute small">bisher ${fdur(segMs(x.times))}</span>`:''}`}
/* Zeiten im Auftrag lesen: Werkstatt, Einstell-/Probefahrten einzeln mit Uhrzeit, gesamt */
const fahrtName=x=>isRep(x.order)?'Probefahrt':'Einstellfahrt';const fahrten=x=>(x.times||[]).filter(t=>t.k==='fahrt');const segTxt=t=>hm(t.s)+' – '+(t.e?hm(t.e):'läuft');
function beginCtl(x){const T=x.times||[];if(!T.length)return '';const d=dayOfIso(T[0].s),o=x.order?.time;const early=o&&x.date===d&&/^\d\d:\d\d/.test(o)&&o.slice(0,5)<hm(T[0].s);
  return `<div class="row" style="gap:8px;margin-top:10px">${early?`<button type="button" class="btn sm pri" data-act="begset" data-id="${esc(x.id)}" data-t="${esc(o.slice(0,5))}">Ab ${esc(o.slice(0,5))} Uhr rechnen</button>`:''}<button type="button" class="btn sm" data-act="begnew">${ic('edit')}Beginn ändern</button>${x.status!=='erledigt'?`<button type="button" class="btn sm" data-act="endnew">${ic('edit')}Ende eintragen</button>`:''}</div>${x.status!=='erledigt'?endCtl(x):''}<div class="fbeg row" hidden style="gap:10px;margin-top:10px;align-items:flex-end"><label class="f" style="flex:1">Arbeitsbeginn am ${fd(d)}<input type="time" data-f="t" value="${hm(T[0].s)}"></label><button type="button" class="btn pri" data-act="begset" data-id="${esc(x.id)}">Übernehmen</button></div>`}
function timesBox(x){const T=x.times||[],F=fahrten(x),L=fahrtName(x);
  return (T.length?`<div class="cgs"><div><small>Werkstatt</small><b>${fdur(segMs(T,'arbeit'))}</b></div><div><small>${L}${F.length>1?'en':''}</small><b>${F.length?fdur(segMs(T,'fahrt')):'–'}</b></div><div><small>Gesamt</small><b>${fdur(segMs(T))}</b></div></div><div style="margin-top:10px">${T.map((t,i)=>`<div class="cseg ${t.k==='fahrt'?'fahrt':''}"><span>${segTxt(t)}</span><b>${t.k==='fahrt'?L:'Werkstatt'}${t.man?' <small class="mute">nachgetragen</small>':t.auto?' <small class="mute">automatisch</small>':''}</b><b class="cdt">${fdur(segMs([t]))}</b>${t.k==='fahrt'&&t.e?`<button type="button" class="icb segx" data-act="fdel" data-id="${esc(x.id)}" data-s="${esc(t.s)}" aria-label="${L} löschen">✕</button>`:''}</div>`).join('')}</div>`:'<p class="mute small" style="margin:0">Noch keine Zeiten erfasst.</p>')+beginCtl(x)+
  `<button type="button" class="btn sm" data-act="fnew" style="margin-top:10px">${ic('plus')}${L} nachtragen</button><div class="fnt stack-v" hidden style="margin-top:10px;gap:10px"><label class="f">Datum<input type="date" data-f="d" value="${esc(T.length?dayOfIso(T[T.length-1].s):x.date||today())}" max="${today()}"></label><div class="fnt2"><label class="f">Losgefahren<input type="time" data-f="a"></label><label class="f">Zurück<input type="time" data-f="b"></label><label class="f">oder Minuten<input type="number" inputmode="numeric" min="1" data-f="m" placeholder="z. B. 12"></label></div><button type="button" class="btn pri" data-act="fadd" data-id="${esc(x.id)}">${L} eintragen</button></div>`}
const dayOfIso=iso=>{const d=new Date(iso);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const timesSec=x=>`<details class="c2 psec"${fahrten(x).length?' open':''}><summary><b>Zeiten & Fahrten</b></summary>${timesBox(x)}</details>`;
/* Nachgetragene Fahrt: liegt sie in erfasster Werkstattzeit, wird die dort herausgenommen, damit nichts doppelt zählt */
function insFahrt(ts,s,e){const S0=Date.parse(s),E0=Date.parse(e),out=[];for(const t of ts||[]){const a=Date.parse(t.s),b=t.e?Date.parse(t.e):Infinity;
    if(b<=S0||a>=E0){out.push(t);continue}if(t.k==='fahrt')throw new Error('In dieser Zeit ist schon eine Fahrt eingetragen ('+segTxt(t)+').');
    if(a<S0)out.push({...t,e:s});if(b>E0)out.push({...t,s:e})}
  out.push({k:'fahrt',s,e,man:true});return out.sort((x,y)=>x.s.localeCompare(y.s))}
/* Fahrt löschen: zwischen Werkstattzeiten wird sie wieder Werkstattzeit, sonst verschwindet sie */
function delFahrt(ts,s){const L=[...(ts||[])].sort((x,y)=>x.s.localeCompare(y.s));const i=L.findIndex(t=>t.k==='fahrt'&&t.s===s);if(i<0)return L;const p=L[i-1],q=L[i+1],t=L[i];const pj=p&&p.k==='arbeit'&&p.e===t.s,qj=q&&q.k==='arbeit'&&q.s===t.e;
  if(pj&&qj)L.splice(i-1,3,{...p,e:q.e});else if(pj&&!t.man)L.splice(i-1,2,{...p,e:t.e});else if(qj&&!t.man)L.splice(i,2,{...q,s:t.s});else L.splice(i,1);return L}
function timesRedraw(id){if(S.m?.type==='info'&&S.m.id===id){const y=$('#mb')?.scrollTop;infoForm(id);if($('#mb'))$('#mb').scrollTop=y||0}else dwTimerUpd()}
async function fahrtAdd(b){const x=D.visits.find(y=>y.id===b.dataset.id),f=b.closest('.fnt');const g=k=>f.querySelector(`[data-f=${k}]`).value.trim();const L=fahrtName(x);
  if(!g('d')||!g('a'))throw new Error('Bitte eintragen, wann du losgefahren bist.');const s=new Date(g('d')+'T'+g('a'));let e;if(g('b'))e=new Date(g('d')+'T'+g('b'));else if(Number(g('m'))>0)e=new Date(s.getTime()+Number(g('m'))*6e4);else throw new Error('Bitte „Zurück“ oder die Minuten eintragen.');
  if(!(e>s))throw new Error('„Zurück“ muss später sein als „Losgefahren“.');if(e.getTime()>Date.now())throw new Error('Die Fahrt liegt in der Zukunft. Bitte Uhrzeit prüfen.');
  await upd('visits',x.id,{times:insFahrt(x.times,s.toISOString(),e.toISOString())});timesRedraw(x.id);toast(L+' eingetragen – '+fdur(e-s))}
const fahrtLine=x=>fahrten(x).map(t=>`<div class="small"><span class="badge b-warn">${fahrtName(x)}</span> ${segTxt(t)} · <b>${fdur(segMs([t]))}</b></div>`).join('');
function timesHTML(x){if(!(x.times||[]).length)return '';const f=segMs(x.times,'fahrt');
  return `<div class="small"><b>Zeit gesamt ${fdur(segMs(x.times))}</b>${f?` <span class="mute">(Werkstatt ${fdur(segMs(x.times,'arbeit'))}, ${isRep(x.order)?'Probefahrt':'Einstellfahrt'} ${fdur(f)})</span>`:''}<details><summary class="mute">Zeiten anzeigen</summary>${x.times.map(t=>`<div>${hm(t.s)}–${t.e?hm(t.e):'läuft'} · ${t.k==='fahrt'?(isRep(x.order)?'Probefahrt':'Einstellfahrt'):'Werkstatt'} · ${fdur(segMs([t]))}</div>`).join('')}</details></div>`}
/* ---------- Probefahrten automatisch erkennen (Standort bleibt auf dem Gerät, keine Strecke gespeichert) ---------- */
const GEO=()=>LS.get('wa-geo',null);/* {on,lat,lon,acc} */
const geoDist=(a,b,c,d)=>{const R=Math.PI/180,x=Math.sin((c-a)*R/2)**2+Math.cos(a*R)*Math.cos(c*R)*Math.sin((d-b)*R/2)**2;return 12742e3*Math.asin(Math.sqrt(x))};
/* Ein Messpunkt weiter. Losgefahren: über 150 m weg und mindestens 15 km/h, zweimal hintereinander. Zurück: zweimal im Umkreis von 110 m. */
function geoStep(g,p,home){if(p.acc==null||p.acc>70)return null;const d=geoDist(home.lat,home.lon,p.lat,p.lon);let v=p.spd;if(v==null&&g.last&&p.t>g.last.t)v=geoDist(g.last.lat,g.last.lon,p.lat,p.lon)/((p.t-g.last.t)/1000);g.last={t:p.t,lat:p.lat,lon:p.lon};
  if(!g.out){if(d<=110){g.near=p.t;g.n=0;return null}if(d-p.acc>110&&d>150&&v>=4){g.n=(g.n||0)+1;if(g.n===1)g.first=Math.max(g.near||0,p.t-Math.min(d/6,180)*1000);if(g.n>=2){g.out=true;g.n=0;return {ev:'los',t:g.first}}}else if(v<2)g.n=0;return null}
  if(d<=110){g.n=(g.n||0)+1;if(g.n===1)g.first=p.t;if(g.n>=2){g.out=false;g.n=0;g.near=p.t;return {ev:'zurueck',t:g.first}}}else g.n=0;return null}
const geoOrder=()=>running().find(mineV);
function geoNeed(){const g=GEO();if(!g?.on||g.lat==null||!plug('BackgroundGeolocation'))return false;if(!geoOrder())return false;const st=clockCalc(clockDoc()).st;return st!=='pause'&&st!=='fertig'}
async function geoLos(t){const x=geoOrder();if(!x)return;const o=openSeg(x);if(!o||o.k==='fahrt')return;const s=new Date(Math.max(t,Date.parse(o.s))).toISOString();
  const ts=x.times.flatMap(q=>q!==o?[q]:q.s<s?[{...q,e:s}]:[]);ts.push({k:'fahrt',s,e:null,auto:'?'});await upd('visits',x.id,{times:ts});dwTimerUpd()}
async function geoZurueck(t){const x=geoOrder();if(!x)return;const o=openSeg(x);if(!o||o.k!=='fahrt')return;const e=new Date(Math.max(t,Date.parse(o.s)+1000)).toISOString();let ts=[...x.times.map(q=>q===o?{...q,e}:q),{k:'arbeit',s:e,e:null}];
  if(o.auto&&Date.parse(e)-Date.parse(o.s)<6e4)ts=delFahrt(ts,o.s);await upd('visits',x.id,{times:ts});dwTimerUpd()}
/* Ortung nur, solange ein eigener Auftrag läuft */
const GS={id:null,busy:false,st:{},q:Promise.resolve()};
function geoPoint(l){const p={t:l.time||Date.now(),lat:l.latitude,lon:l.longitude,acc:l.accuracy,spd:l.speed};const r=geoStep(GS.st,p,GEO()||{});if(r)GS.q=GS.q.then(()=>r.ev==='los'?geoLos(r.t):geoZurueck(r.t)).catch(e=>console.error(e))}
async function geoSync(){if(GS.busy||GS.err)return;const need=geoNeed();if(need===!!GS.id)return;GS.busy=true;const B=plug('BackgroundGeolocation');
  try{if(need){const o=openSeg(geoOrder());GS.st={out:!!(o&&o.k==='fahrt'&&o.auto)};GS.id=await B.addWatcher({backgroundTitle:'Kleinwerk – Auftrag läuft',backgroundMessage:'Probefahrten werden automatisch erkannt.',requestPermissions:false,stale:false,distanceFilter:0},(l,e)=>{if(e){geoErr(e);return}if(l&&GEO()?.on)geoPoint(l)})}
    else{const id=GS.id;GS.id=null;await B.removeWatcher({id})}}catch(e){geoErr(e)}finally{GS.busy=false;if(location.hash==='#einstellungen')schedule()}}
function geoErr(e){GS.id=null;if(/not running/i.test(String(e?.message||''))&&(GS.tries=(GS.tries||0)+1)<6){setTimeout(geoSync,2000);return}GS.err=e?.code==='NOT_AUTHORIZED'?'Der Standort ist nicht freigegeben oder am Handy ausgeschaltet.':'Standort: '+(e?.message||e);toast('Probefahrt-Erkennung aus: '+GS.err,true);schedule()}
/* Werkstatt-Standort: 12 Sekunden messen, genauester Wert zählt */
async function geoHome(){const B=plug('BackgroundGeolocation');if(!B)throw new Error('Das geht nur in der installierten App auf dem Handy.');try{await plug('Hinweise')?.requestPermissions?.()}catch(e){}
  let best=null,err=null,id=null;const ms=window.__geoMs||12000;
  id=await B.addWatcher({requestPermissions:true,stale:false,distanceFilter:0},(l,e)=>{if(e){err=e;return}if(l&&(!best||(l.accuracy??999)<(best.accuracy??999)))best=l});
  const t0=Date.now();while(Date.now()-t0<(best?ms:ms*3)&&!err)await new Promise(r=>setTimeout(r,Math.min(300,ms)));try{await B.removeWatcher({id})}catch(e){}
  if(err)throw new Error('Kein Zugriff auf den Standort. Bitte am Handy Standort einschalten und für Kleinwerk „Bei Nutzung der App“ mit „Genauer Standort“ erlauben.');
  if(!best)throw new Error('Kein GPS-Signal. Bitte vor die Halle gehen und nochmal versuchen.');if(best.accuracy>50)throw new Error('GPS zu ungenau (± '+Math.round(best.accuracy)+' m). Bitte vor die Halle gehen und nochmal versuchen.');
  LS.set('wa-geo',{on:true,lat:best.latitude,lon:best.longitude,acc:Math.round(best.accuracy),at:now()});GS.err=null;GS.tries=0;toast('Werkstatt gespeichert – Erkennung ist an');render()}
function geoCard(){const g=GEO(),has=g?.lat!=null;const st=!plug('BackgroundGeolocation')?['b-mute','nur in der App auf dem Handy']:!has?['b-mute','noch nicht eingerichtet']:!g.on?['b-mute','aus']:GS.err?['b-red','Fehler']:GS.id?['b-ok','läuft gerade']:['b-info','bereit – startet mit dem nächsten Auftrag'];
  return `<div class="card stack-v" id="geoCard"><div class="row between"><h2>Probefahrten erkennen</h2><span class="badge ${st[0]}">${st[1]}</span></div><p>Solange ein Auftrag läuft, merkt die App, wenn du von der Werkstatt wegfährst und zurückkommst. Danach fragt sie, ob es eine Probefahrt war.</p>
  ${GS.err?`<div class="banner err small">${esc(GS.err)}</div><button class="btn sm" data-act="geoset">Standort-Freigabe öffnen</button>`:''}
  ${has?`<p class="small">Werkstatt-Standort gespeichert am ${fd(g.at)} (± ${g.acc} m).</p>`:'<p class="small"><b>Einrichten:</b> Stell dich in der Firma vor die Halle und tippe auf den Knopf. Erlaube den Standort „Bei Nutzung der App“ und „Genau“.</p>'}
  <div class="row"><button class="btn${has?'':' pri'}" data-act="geohome">${has?'Standort neu speichern':'Hier ist meine Werkstatt'}</button>${has?`<button class="btn${g.on?'':' pri'}" data-act="geotoggle">${g.on?'Ausschalten':'Einschalten'}</button>`:''}</div>
  <p class="mute small">Der Standort bleibt auf dem Handy. Gespeichert werden nur Beginn und Ende der Fahrt, keine Strecke. Während ein Auftrag läuft, zeigt Android dafür eine Benachrichtigung an.</p></div>`}
/* Nachfrage nach der Fahrt */
function geoBar(){const L=D.visits.filter(mineV).flatMap(x=>(x.times||[]).filter(t=>t.auto==='?'&&t.e).map(t=>[x,t]));return L.map(([x,t])=>`<div class="card stack-v geoask" style="padding:12px 14px;gap:8px;margin-bottom:12px;border-color:var(--amber)"><div><b>${fahrtName(x)} erkannt</b> <span class="mute small">${esc(veh(x.vehicleId)?.plate||'')}</span></div><div>${segTxt(t)} · <b>${fdur(segMs([t]))}</b> – stimmt das?</div><div class="row" style="gap:8px"><button class="btn sm pri" data-act="geoyes" data-id="${esc(x.id)}" data-s="${esc(t.s)}">Ja, stimmt</button><button class="btn sm" data-act="geono" data-id="${esc(x.id)}" data-s="${esc(t.s)}">Nein, keine ${fahrtName(x)}</button></div></div>`).join('')}
function runBar(home){const r=running();if(!r.length)return '';return r.map(x=>{const v=veh(x.vehicleId);return `<div class="card stack-v" style="${tint(x.createdBy)};padding:12px 14px;gap:8px"><a href="#akte-${esc(x.vehicleId)}" data-gotab="uebersicht" style="color:inherit;text-decoration:none"><b>${esc(v?.plate||'')}</b> <span class="mute small">${esc(x.order?.kind||String(x.work||'').split('\n')[1]||'')} · ${esc(whoTxt(x))}</span></a><div class="row" style="gap:6px">${timerCtl(x)}</div>${home?hintBox(x,isGlas(x.order)):''}</div>`}).join('')}
/* ---------- Stempeluhr (eigene Arbeitszeit, nur auf diesem Gerät + in der Sicherung, nicht im Abgleich) ---------- */
function clockDoc(d){return D.stempel.find(x=>x.id===(d||today()))}
function clockCalc(doc){const ev=[...(doc?.events||[])].sort((a,b)=>a.at.localeCompare(b.at));let st='aus',since=null,work=0,pause=0;const pauses=[];const begin=ev.find(e=>e.k==='start')?.at||null;let end=null;
  for(const e of ev){const t=Date.parse(e.at);if(st==='pause'&&pauses.length&&e.k!=='pause')pauses[pauses.length-1].e=e.at;if(st==='arbeit')work+=t-since;if(st==='pause')pause+=t-since;
    if(e.k==='start'||e.k==='weiter'){st='arbeit';end=null}else if(e.k==='pause'){st='pause';pauses.push({s:e.at,e:null})}else if(e.k==='ende'){st='fertig';end=e.at}since=t}
  const paid=Math.min(pause,FREE_PAUSE);return {st,since:since?new Date(since).toISOString():null,work,pause,paid,total:work+paid,pauses,begin,end,ev}}
const pauseList=c=>c.pauses.length?`<div class="mute small" style="width:100%">Pausen: ${c.pauses.map(p=>hm(p.s)+'–'+(p.e?hm(p.e):'…')+(p.e?' ('+Math.round((Date.parse(p.e)-Date.parse(p.s))/6e4)+' min)':'')).join(' · ')}</div>`:'';
/* Frühstückspause: die ersten 15 Minuten Pause am Tag werden bezahlt (zählen zur Arbeitszeit) */
const FREE_PAUSE=15*6e4;
const liveTotal=c=>{const el=c.since?Date.now()-Date.parse(c.since):0;return c.total+(c.st==='arbeit'?el:c.st==='pause'?Math.min(el,Math.max(0,FREE_PAUSE-c.pause)):0)};
const totalTick=c=>c.st==='arbeit'?clockTick(c.total,c.since):c.st==='pause'&&c.pause<FREE_PAUSE?clockTick(c.total,c.since,FREE_PAUSE-c.pause):'<b class="tick">'+fclock(liveTotal(c))+'</b>';
function pauseHint(c){const w=c.work+(c.st==='arbeit'?Date.now()-Date.parse(c.since):0),p=c.pause+(c.st==='pause'?Date.now()-Date.parse(c.since):0);const need=w>9*36e5?45:w>6*36e5?30:0;
  return need&&p<need*6e4?`<div class="banner err small">Gesetzliche Pause: bei über ${need===45?'9':'6'} Stunden Arbeit mindestens ${need} Minuten – bisher ${Math.round(p/6e4)} min.</div>`:''}
async function clockEvent(k){const id=today();const doc=clockDoc(id)||{date:id,events:[]};const c=clockCalc(doc);
  if(k==='start'&&c.st!=='aus')return;if(k==='pause'&&c.st!=='arbeit')return;if(k==='weiter'&&c.st!=='pause'&&c.st!=='fertig')return;if(k==='ende'&&c.st!=='arbeit'&&c.st!=='pause')return;
  await put('stempel',id,{...doc,events:[...doc.events,{k,at:now()}]});
  toast({start:'Arbeitsbeginn gestempelt',pause:'Pause gestartet',weiter:'Weiter geht’s',ende:'Feierabend! Arbeitszeit heute: '+fdur(clockCalc(clockDoc(id)).total)}[k])}
const clockTick=(base,openAt,cap)=>{let el=openAt?Date.now()-Date.parse(openAt):0;if(cap!=null)el=Math.min(el,cap);return `<b class="tick" data-base="${base}" data-open="${openAt||''}"${cap!=null?` data-cap="${cap}"`:''}>${fclock(base+el)}</b>`};
const ECAN='<svg class="ecan" viewBox="0 0 20 32" aria-hidden="true"><rect x="3" y="3" width="14" height="27" rx="3" fill="#111"/><rect x="4" y="1" width="12" height="3" rx="1.2" fill="#b9bec6"/><rect x="4" y="28.5" width="12" height="2.5" rx="1.2" fill="#8c929b"/><path d="M11.5 7 6.5 17h4l-2 9 6-12h-4l2-7z" fill="#7cff3a"/><rect x="5" y="5" width="1.6" height="22" rx=".8" fill="#fff" opacity=".18"/></svg>';
function clockLine(){const c=clockCalc(clockDoc());if(c.st==='aus')return '';return `<div class="row small" style="gap:6px;margin-top:8px"><span class="badge ${c.st==='arbeit'?'b-ok':c.st==='pause'?'b-warn':'b-mute'}">${c.st==='arbeit'?'eingestempelt':c.st==='pause'?'Pause':'Feierabend'}</span>seit ${hm(c.st==='fertig'?c.end:c.begin)} · Arbeitszeit ${totalTick(c)}</div>${c.st==='pause'?`<div class="hcpause small" style="margin-top:6px">${ECAN} Pause läuft seit <b>${hm(c.pauses[c.pauses.length-1].s)}</b> · ${clockTick(0,c.pauses[c.pauses.length-1].s)}</div>`:''}`}
function homeClock(){const c=clockCalc(clockDoc());const B=(a,l,cls,i)=>`<button class="btn${cls?' '+cls:''}" data-act="${a}">${ic(i)}${l}</button>`;
  const btns=c.st==='aus'?B('clkstart','Einstempeln','pri','play'):c.st==='arbeit'?B('clkpause','Pause','','pause')+B('clkende','Feierabend','ghost','check'):c.st==='pause'?B('clkweiter','Pause beenden','pri','play')+B('clkende','Feierabend','ghost','check'):B('clkweiter','Weiterarbeiten','ghost','play');
  const cur=c.st==='pause'?c.pauses[c.pauses.length-1]:null;
  return `<section class="card hclock ${c.st}"><div class="row between" style="gap:10px;align-items:flex-start"><div><div class="mute small">Stempeluhr · ${c.st==='aus'?'nicht eingestempelt':c.st==='arbeit'?'eingestempelt seit '+hm(c.begin):c.st==='pause'?'in der Pause':'Feierabend um '+hm(c.end)}</div><div class="hcbig">${totalTick(c)}</div><div class="mute small">Arbeitszeit heute</div></div>
  <div style="text-align:right"><div class="mute small">Pause heute</div><div class="hcmid">${c.st==='pause'?clockTick(c.pause,c.since):'<b class="tick">'+fclock(c.pause)+'</b>'}</div></div></div>
  ${cur?`<div class="hcpause">${ECAN} Pause läuft seit <b>${hm(cur.s)}</b> · ${clockTick(0,cur.s)}${c.pause<FREE_PAUSE?` <span class="small">(noch ${Math.max(0,Math.ceil((FREE_PAUSE-c.pause-(Date.now()-Date.parse(c.since)))/60000))} min Frühstück bezahlt)</span>`:''}</div>`:''}
  <div class="row" style="gap:8px;margin-top:10px">${btns}</div></section>`}
const wdName=(id,w)=>new Date(id+'T12:00').toLocaleDateString('de-DE',{weekday:w}).replace('.','');
/* Woche = Montag bis Freitag, normal sind 8 h am Tag */
const SOLL_D=8,SOLL_W=40;
const monOf=id=>{const d=new Date(id+'T12:00');d.setDate(d.getDate()-((d.getDay()+6)%7));return dayOfIso(d)};
const plusD=(id,k)=>{const d=new Date(id+'T12:00');d.setDate(d.getDate()+k);return dayOfIso(d)};
const kwOf=id=>{const d=new Date(id+'T12:00');d.setDate(d.getDate()+3-((d.getDay()+6)%7));const j=new Date(d.getFullYear(),0,4,12);return 1+Math.round(((d-j)/864e5-3+((j.getDay()+6)%7))/7)};
const dayMs=x=>{const c=clockCalc(x);return x.id===today()?liveTotal(c):c.total};
function weekData(mo){const L=D.stempel.filter(x=>(x.events||[]).length&&x.id>=mo&&x.id<=plusD(mo,6)).sort((a,b)=>b.id.localeCompare(a.id));const fr=plusD(mo,4);const wd=L.filter(x=>x.id<=fr),we=L.filter(x=>x.id>fr);const sum=a=>a.reduce((t,x)=>t+dayMs(x),0);return {mo,fr,days:L,n:wd.length,ms:sum(wd),weMs:sum(we)}}
function weekFull(mo){const t=today(),fr=plusD(mo,4);return t>fr||(t===fr&&clockCalc(clockDoc()).st==='fertig')}
/* Tacho: Nadel und Anzeige, ab der normalen Zeit roter Drehzahlbereich. mini = kleine Anzeige auf der Startseite */
function tacho({h,max,red,step,label,mid,mini}){const H=Math.min(max,Math.max(0,h)),over=h>red+1/120;const A=v=>(150+v/max*240)*Math.PI/180,X=(q,v)=>130+q*Math.cos(A(v)),Y=(q,v)=>130+q*Math.sin(A(v)),P=(q,v)=>X(q,v).toFixed(1)+' '+Y(q,v).toFixed(1);const arc=(q,a,b)=>`M${P(q,a)}A${q} ${q} 0 ${(b-a)/max*240>180?1:0} 1 ${P(q,b)}`;const w=mini?20:12;
  let t='';for(let v=0;v<=max+1e-6;v+=step/2){const m=Math.abs(v/step-Math.round(v/step))<1e-6,R=v>=red;t+=`<path d="M${P(mini?106:110,v)}L${P(m?(mini?86:94):102,v)}" stroke="${R?'#ff3b47':'#e9edf2'}" stroke-width="${m?(mini?7:4):2}"/>`;if(m&&!mini)t+=`<text x="${X(76,v).toFixed(1)}" y="${(Y(76,v)+7).toFixed(1)}" fill="${R?'#ff5a66':'#e9edf2'}">${v}</text>`}
  return `<div class="tacho${over?' over':''}${mini?' mini':''}" role="img" aria-label="${label}: ${fdur(h*36e5)}${over?', Überstunden':''}"><svg viewBox="0 0 260 214" aria-hidden="true"><path d="${arc(118,0,red)}" stroke="#2a2f38" stroke-width="${w}" fill="none"/><path d="${arc(118,red,max)}" stroke="#ff2f3d" stroke-width="${w}" fill="none" opacity="${over?1:.5}"/>${H>max/400?`<path class="ta" d="${arc(118,0,Math.min(H,red))}" stroke="${over?'#ff2f3d':'var(--m1)'}" stroke-width="${w}" fill="none"/>`:''}${t}<path class="tn" d="M${P(mini?98:92,H)}L${P(mini?0:58,H)}" stroke="#ff2f3d" stroke-width="${mini?10:7}" stroke-linecap="round"/>${mini?'<circle cx="130" cy="130" r="15" fill="#d9dee5"/>':''}</svg>${mini?`<small>${label}</small>`:`<div class="tmid">${mid}</div><div class="tsub"><small>${label}</small><b>${over?'+ '+fdur((h-red)*36e5):Math.round((red-h)*60)<=0?'geschafft':'noch '+fdur((red-h)*36e5)}</b></div>`}</div>`}
const hmid=ms=>{const m=Math.round(ms/6e4);return `<b>${Math.floor(m/60)}:${String(m%60).padStart(2,'0')}</b>`};
function tachos(mini){const c=clockCalc(clockDoc()),w=weekData(monOf(today()));return tacho({h:liveTotal(c)/36e5,max:12,red:SOLL_D,step:2,label:mini?'Tag':'Heute',mid:hmid(liveTotal(c)),mini})+tacho({h:w.ms/36e5,max:60,red:SOLL_W,step:10,label:'Woche',mid:hmid(w.ms),mini})}
setInterval(()=>{const c=clockCalc(clockDoc());if(c.st!=='arbeit'&&c.st!=='pause')return;const a=$('#tachos'),b=$('#tminis');if(a)a.innerHTML=tachos();if(b)b.innerHTML=tachos(true)},30000);
function clockGauge(c){return `<div id="tachos" class="tachos">${tachos()}</div>
  <div class="cgs"><div><small>Beginn</small><b>${c.begin?hm(c.begin):'–'}</b></div><div><small>Pause</small>${c.st==='pause'?clockTick(c.pause,c.since):'<b class="tick">'+fclock(c.pause)+'</b>'}</div><div><small>Feierabend</small><b>${c.end?hm(c.end):'–'}</b></div></div>`}
/* Listen: Plus grün, Minus rot, genau 8 h weiß. Ein noch laufender Tag bleibt weiß. */
const pmCls=(ms,soll)=>{const m=Math.round(ms/6e4)-soll*60;return m>0?' plus':m<0?' minus':''};
const dayCls=x=>x.id>plusD(monOf(x.id),4)||(x.id===today()&&clockCalc(x).st!=='fertig')?'':pmCls(dayMs(x),SOLL_D);
const dayRow=x=>{const k=clockCalc(x),t=x.id===today(),ms=dayMs(x);return `<button class="cday" data-act="clkday" data-id="${esc(x.id)}"><small>${esc(wdName(x.id,'short'))}</small><b>${fd(x.id)}</b>${!t&&k.st!=='fertig'&&k.st!=='aus'?'<span class="badge b-warn">Feierabend fehlt</span>':''}<b class="cdt${dayCls(x)}">${fdur(ms)}</b><i class="cgo">›</i></button>`};
/* Mehr/weniger als 8 h je gestempeltem Tag */
const otTxt=w=>{const m=Math.round(w.ms/6e4)-w.n*SOLL_D*60;return !w.n||!m?'':m>0?`<span class="plus">+ ${fdur(m*6e4)}</span>`:`<span class="minus">– ${fdur(-m*6e4)}</span>`};
const ddmm=id=>id.slice(8)+'.'+id.slice(5,7)+'.';
function weekRow(w){const on=(S.wkO||[]).includes(w.mo);return `<div class="cweek${on?' on':''}"><button class="cday" data-act="clkweek" data-id="${w.mo}" aria-expanded="${on}"><span class="cwk"><b>KW ${kwOf(w.mo)}</b><small>${ddmm(w.mo)} – ${ddmm(w.fr)}</small></span><span class="cws"><b class="cdt${w.n?pmCls(w.ms,w.n*SOLL_D):''}">${fdur(w.ms)}</b><small>${otTxt(w)}</small></span><i class="cgo">›</i></button>${on?`<div class="cwd">${w.days.map(dayRow).join('')}${w.weMs?`<p class="mute small">Wochenende ${fdur(w.weMs)} – zählt nicht zur Woche.</p>`:''}</div>`:''}</div>`}
function weeksHTML(){const cur=monOf(today());const ks=[...new Set(D.stempel.filter(x=>(x.events||[]).length).map(x=>monOf(x.id)))].sort().reverse();if(!ks.length)return `<div class="card"><h2>Wochen</h2>${empty('Noch keine Stempelzeiten.')}</div>`;
  const open=ks.filter(k=>!weekFull(k)),full=ks.filter(k=>weekFull(k));return open.map(k=>{const w=weekData(k);return `<div class="card"><h2>${k===cur?'Diese Woche':'KW '+kwOf(k)}</h2><p class="small">KW ${kwOf(k)} · <b>${fdur(w.ms)}</b> von ${SOLL_W} h</p>${w.days.map(dayRow).join('')}</div>`}).join('')+(full.length?`<div class="card"${open.length?' style="margin-top:16px"':''}><h2>Wochen</h2><p class="mute small">Montag bis Freitag · antippen zeigt die Tage</p>${full.map(k=>weekRow(weekData(k))).join('')}</div>`:'')}
/* Ein Tag ganz genau */
function clockDay(id){const c=clockCalc(clockDoc(id)),t=id===today();S.m={type:'clkday',id};const G=[];let st='';c.ev.forEach((e,i)=>{st=e.k==='start'||e.k==='weiter'?'arbeit':e.k==='pause'?'pause':'';if(!st)return;const nx=c.ev[i+1];const en=nx?nx.at:t?now():null;const l=G[G.length-1];if(l&&l.k===st&&l.e===e.at){l.e=en;l.run=!nx}else G.push({k:st,s:e.at,e:en,run:!nx})});
  const ms=g=>g.e?Math.max(0,Date.parse(g.e)-Date.parse(g.s)):0;const ps=G.filter(g=>g.k==='pause').reduce((a,g)=>a+ms(g),0);const paid=Math.min(ps,FREE_PAUSE);
  modal(wdName(id,'long')+', '+fd(id),`<div id="cd" class="stack-v"><div class="cdbig"><small>Arbeitszeit</small><b class="${clockDoc(id)?dayCls(clockDoc(id)):''}">${fdur(t?liveTotal(c):c.total)}</b></div>
  <div class="cgs"><div><small>Beginn</small><b>${c.begin?hm(c.begin):'–'}</b></div><div><small>Feierabend</small><b>${c.end?hm(c.end):t?'läuft':'fehlt'}</b></div><div><small>Pause</small><b>${fdur(ps)}</b></div></div>
  ${G.some(ms)?`<div class="cbar" aria-hidden="true">${G.filter(ms).map(g=>`<i class="${g.k}" style="flex:${Math.max(1,Math.round(ms(g)/6e4))}"></i>`).join('')}</div>`:''}
  <div>${G.map(g=>`<div class="cseg ${g.k}"><span>${hm(g.s)} – ${g.run?(t?'läuft':'?'):hm(g.e)}</span><b>${g.k==='arbeit'?'Arbeit':'Pause'}</b><b class="cdt">${g.e?fdur(ms(g)):'–'}</b></div>`).join('')||'<p class="mute">Keine Zeiten.</p>'}</div>
  <p class="mute small">Von der Pause zählen ${Math.round(paid/6e4)} min als bezahlte Frühstückspause zur Arbeitszeit.</p>
  <div class="row"><button class="btn pri" data-act="clkedit" data-id="${esc(id)}">${ic('edit')}Zeiten korrigieren</button><button class="btn" data-act="close">Schließen</button></div></div>`)}
function clockView(){const c=clockCalc(clockDoc());const big=(act,label,cls,icn)=>`<button class="bigcam${cls?' '+cls:''}" data-act="${act}">${ic(icn)}<span>${label}</span></button>`;
  const btns=c.st==='aus'?big('clkstart','Arbeitsbeginn','','play'):c.st==='arbeit'?big('clkpause','Pause','alt','pause')+big('clkende','Feierabend','alt','check'):c.st==='pause'?big('clkweiter','Pause beenden','','play')+big('clkende','Feierabend','alt','check'):`<button class="btn ghost" data-act="clkweiter">Doch weiterarbeiten</button>`;
  return `<div class="card stack-v"><h2>Stempeluhr</h2>
  ${isM()?clockGauge(c):`<div class="grid g2" style="gap:10px"><div class="c2"><div class="mute small">Arbeitszeit heute</div><div style="font-size:30px">${totalTick(c)}</div></div>
    <div class="c2"><div class="mute small">Pause heute</div><div style="font-size:30px">${c.st==='pause'?clockTick(c.pause,c.since):'<b class="tick">'+fclock(c.pause)+'</b>'}</div><div class="mute small">davon 15 min Frühstück bezahlt</div></div></div>
  <div class="small">${c.begin?`Arbeitsbeginn <b>${hm(c.begin)}</b>`:'Noch nicht eingestempelt.'}${c.end?` · Feierabend <b>${hm(c.end)}</b>`:''}${c.st==='pause'?` · Pause seit <b>${hm(c.since)}</b>`:''}</div>${pauseList(c)}`}
  ${pauseHint(c)}<div class="stack-v" style="gap:10px">${btns}</div>
  ${c.ev.length?`<button class="btn sm ghost" data-act="clkedit" data-id="${today()}">Zeiten von heute korrigieren</button>`:''}</div>
  ${weeksHTML()}`}
const CLK={start:'Arbeitsbeginn',pause:'Pause',weiter:'Pause beendet',ende:'Feierabend'};
function clockEdit(id){const doc=clockDoc(id)||{date:id,events:[]};S.m={type:'clock',id};const ev=[...doc.events].sort((a,b)=>a.at.localeCompare(b.at));
  modal('Zeiten korrigieren – '+fd(id),`<form id="ckf" class="stack-v" onsubmit="return false">${ev.map((e,i)=>`<div class="row" style="flex-wrap:nowrap"><select name="k${i}" style="flex:1">${Object.entries(CLK).map(([k,l])=>`<option value="${k}"${e.k===k?' selected':''}>${l}</option>`).join('')}<option value="x">– löschen –</option></select><input type="time" name="t${i}" value="${hm(e.at)}" style="width:120px"></div>`).join('')}
  <div class="row" style="flex-wrap:nowrap"><select name="kn" style="flex:1"><option value="">+ Zeit hinzufügen …</option>${Object.entries(CLK).map(([k,l])=>`<option value="${k}">${l}</option>`).join('')}</select><input type="time" name="tn" style="width:120px"></div>
  <div class="row"><button class="btn pri" data-act="clksave">Speichern</button><button class="btn" data-act="close">Abbrechen</button></div></form>`)}
async function clockSave(){const f=new FormData($('#ckf'));const id=S.m.id;const doc=clockDoc(id)||{date:id,events:[]};const ev=[...doc.events].sort((a,b)=>a.at.localeCompare(b.at));const out=[];
  const at=t=>{const [h,m]=t.split(':').map(Number);const d=new Date(id+'T00:00:00');d.setHours(h,m,0,0);return d.toISOString()};
  ev.forEach((e,i)=>{const k=f.get('k'+i),t=f.get('t'+i);if(k!=='x'&&t)out.push({k,at:at(t)})});if(f.get('kn')&&f.get('tn'))out.push({k:f.get('kn'),at:at(f.get('tn'))});
  out.sort((a,b)=>a.at.localeCompare(b.at));if(out.length&&out[0].k!=='start')throw new Error('Der erste Eintrag muss der Arbeitsbeginn sein.');
  await put('stempel',id,{...doc,events:out});closeM();toast('Zeiten gespeichert');schedule()}
/* ---------- Team-Vorgabe ---------- */
const DEF_TEAM=['Kilian','Basti','Jonas','Mikel','Karoll','Gays','Paula','Würger'];
function ensureTeam(){if(LS.get('wa-team-seed',0)>=1)return;const t=team();for(const nm of DEF_TEAM)if(!t.some(x=>n(x.name)===n(nm))){t.push({name:nm,color:PAL[(t.length+1)%PAL.length]})}setTeam(t);LS.set('wa-team-seed',1)}
function helperChips(){const dh=dayHelpers();const cur=dh?(dh[0]||''):null;
  return `<div class="row" style="gap:8px">${[['','allein'],...others().map(h=>[h,h])].map(([v,l])=>`<button class="chip${cur===v?' on':''}" data-act="dayset" data-n="${esc(v)}">${v?dot(v)+' ':''}${esc(l)}</button>`).join('')}</div>`}

/* ---------- Gelernt: eigene Anleitungen Schritt für Schritt mit Fotos ---------- */
const LCATS=['Reifen','Bremsen','Motor','Getriebe','Fahrwerk','Elektrik','Diagnose','Klima','Karosserie','Sonstiges'];
const wThumb=(id,w,back)=>`<button type="button" data-act="wphoto" data-id="${esc(id)}" data-back="${esc(back||'')}" style="all:unset;cursor:pointer"><img data-ph="${esc(id)}" alt="" style="width:${w}px;height:${Math.round(w*.75)}px;object-fit:cover;border-radius:6px"></button>`;
function wissenView(){const q=n(S.wq||'');const L=[...D.wissen].filter(x=>!q||n([x.title,x.cat,x.forCar,...(x.steps||[]).map(s=>s.text)].join(' ')).includes(q)).sort((a,b)=>String(b.updatedAt||'').localeCompare(String(a.updatedAt||'')));
  return `<div class="stack-v"><div class="row" style="flex-wrap:nowrap"><input id="wq" placeholder="Gelerntes durchsuchen …" value="${esc(S.wq||'')}" data-inp="wq" style="flex:1"><button class="btn pri" data-act="wnew">${ic('plus')}Neu</button></div>
  ${L.length?L.map(x=>{const ph=(x.steps||[]).flatMap(s=>s.photos||[]);return `<button class="card row" data-act="wopen" data-id="${esc(x.id)}" style="text-align:left;width:100%;gap:12px;flex-wrap:nowrap;cursor:pointer">${ph[0]?`<img data-ph="${esc(ph[0])}" alt="" style="width:72px;height:54px;object-fit:cover;border-radius:6px;flex:none">`:`<span style="flex:none;width:72px;text-align:center">${ic('doc')}</span>`}<span style="min-width:0"><b>${esc(x.title)}</b><div class="mute small">${esc([x.cat,x.forCar].filter(Boolean).join(' · '))}${x.cat||x.forCar?' · ':''}${(x.steps||[]).length} ${(x.steps||[]).length===1?'Schritt':'Schritte'}${ph.length?' · '+ph.length+(ph.length===1?' Foto':' Fotos'):''}</div></span></button>`}).join('')
   :empty(q?'Nichts gefunden.':'Hier trägst du ein, was dir beigebracht wird – Schritt für Schritt, mit Fotos. So vergisst du es beim nächsten Mal nicht.')}</div>`}
function wissenOpen(id){const x=D.wissen.find(y=>y.id===id);if(!x)return;S.m={type:'wview',id};
  modal(x.title,`<div class="stack-v">${x.cat||x.forCar?`<div class="mute small">${esc([x.cat,x.forCar&&'gilt für '+x.forCar].filter(Boolean).join(' · '))}</div>`:''}
  ${(x.steps||[]).map((s,i)=>`<div class="c2 stack-v" style="gap:8px"><div class="row" style="flex-wrap:nowrap;align-items:flex-start;gap:10px"><b class="ordt" style="min-width:34px">${i+1}</b><div style="white-space:pre-wrap;flex:1">${esc(s.text||'')}</div></div>${(s.photos||[]).length?`<div class="row" style="gap:8px">${s.photos.map(p=>wThumb(p,140,x.id)).join('')}</div>`:''}</div>`).join('')||empty('Noch keine Schritte.')}
  ${x.note?`<div class="small" style="white-space:pre-wrap"><b>Merke:</b> ${esc(x.note)}</div>`:''}
  <div class="mute small">${x.createdBy?'von '+esc(x.createdBy)+' · ':''}zuletzt ${fd(x.updatedAt||x.createdAt)}</div>
  <div class="row"><button class="btn pri" data-act="wedit" data-id="${esc(x.id)}">${ic('edit')}Bearbeiten</button><button class="btn" data-act="close">Schließen</button><button class="btn danger" data-act="wdel" data-id="${esc(x.id)}">Löschen</button></div></div>`);hydrate()}
function wissenForm(id){const x=id?D.wissen.find(y=>y.id===id):null;S.m={type:'wedit',id,steps:x?clean(x.steps||[]):[{text:'',photos:[]}],added:[]};
  modal(x?'Bearbeiten':'Neues gelernt',`<form id="wf" class="stack-v" onsubmit="return false">
  <label class="f">Was hast du gelernt? *<input name="title" value="${esc(x?.title||'')}" placeholder="z. B. RDKS-Sensor anlernen (VW)"></label>
  <div class="fgrid"><label class="f">Bereich<input name="cat" list="wcatList" value="${esc(x?.cat||'')}" placeholder="z. B. Reifen"></label><datalist id="wcatList">${LCATS.map(c=>`<option value="${c}">`).join('')}</datalist>
    <label class="f">Gilt für (optional)<input name="forCar" value="${esc(x?.forCar||'')}" placeholder="z. B. VW Golf 7, alle BMW"></label></div>
  <h3>Schritte</h3><div id="wSteps"></div><button type="button" class="btn" data-act="wstepadd">${ic('plus')}Schritt hinzufügen</button>
  <label class="f">Merke / Tipps (optional)<textarea name="note" placeholder="z. B. Drehmoment 120 Nm, Spezialwerkzeug im Schrank links">${esc(x?.note||'')}</textarea></label>
  <div class="row"><button type="button" class="btn pri" data-act="wsave">Speichern</button><button type="button" class="btn" data-act="wcancel">Abbrechen</button></div></form>`);wStepsRender()}
function wStepsSync(){const m=S.m;if(m?.type!=='wedit')return;document.querySelectorAll('#wSteps textarea[data-i]').forEach(t=>{const s=m.steps[Number(t.dataset.i)];if(s)s.text=t.value})}
function wStepsRender(){const m=S.m;const el=$('#wSteps');if(!el||m?.type!=='wedit')return;
  el.innerHTML=m.steps.map((s,i)=>`<div class="c2 stack-v" style="gap:8px;margin-bottom:10px"><div class="row between"><b>Schritt ${i+1}</b><span class="row" style="gap:4px">${i?`<button type="button" class="icb" data-act="wstepup" data-i="${i}" aria-label="Nach oben">▲</button>`:''}<button type="button" class="icb" data-act="wstepdel" data-i="${i}" aria-label="Schritt löschen">✕</button></span></div>
    <textarea data-i="${i}" placeholder="Was machst du in diesem Schritt?">${esc(s.text||'')}</textarea>
    ${(s.photos||[]).length?`<div class="row" style="gap:8px">${s.photos.map((p,k)=>`<span style="position:relative">${`<img data-ph="${esc(p)}" alt="" style="width:96px;height:72px;object-fit:cover;border-radius:6px">`}<button type="button" class="icb" data-act="wphdel" data-i="${i}" data-k="${k}" aria-label="Foto entfernen" style="position:absolute;top:-6px;right:-6px;background:#000a">✕</button></span>`).join('')}</div>`:''}
    <div class="row" style="gap:6px"><button type="button" class="btn sm" data-act="wphoto2" data-i="${i}">${ic('cam')}Foto</button><button type="button" class="btn sm ghost" data-act="wgal" data-i="${i}">Galerie</button></div></div>`).join('');hydrate()}
async function wAddPhotos(i,gal){wStepsSync();const shots=gal?await choosePhotos(true):[await takePhoto()].filter(Boolean);if(!shots?.length)return;const m=S.m;
  for(const sh of shots){const id=await upload(sh.blob);m.added.push(id);m.steps[i].photos=[...(m.steps[i].photos||[]),id]}wStepsRender()}
async function wissenSave(){wStepsSync();const f=new FormData($('#wf'));const g=k=>String(f.get(k)||'').trim();const m=S.m;if(!g('title'))throw new Error('Bitte eintragen, was du gelernt hast.');
  const steps=m.steps.map(s=>({text:String(s.text||'').trim(),photos:s.photos||[]})).filter(s=>s.text||s.photos.length);const old=m.id?D.wissen.find(y=>y.id===m.id):null;
  const kept=new Set(steps.flatMap(s=>s.photos));const gone=[...(old?(old.steps||[]).flatMap(s=>s.photos||[]):[]),...m.added].filter(p=>!kept.has(p));if(gone.length)await removeFiles(gone);
  const id=m.id||newId('wissen');await put('wissen',id,{...(old?clean(old):{}),title:g('title'),cat:g('cat'),forCar:g('forCar'),note:g('note'),steps,createdAt:old?.createdAt||now(),updatedAt:now()});
  toast('Gespeichert');schedule();wissenOpen(id)}

/* ---------- Andere Arbeiten (ohne Fahrzeug): Schulung, Montage, Aufräumen … ---------- */
const XKINDS=['Schulung / Einweisung','Montage / Umbau','Werkstatt aufräumen / putzen','Lager / Ware','Fahrt / Botengang','Sonstiges'];
const tmin=t=>{const m=String(t||'').match(/^(\d{1,2}):(\d{2})/);return m?Number(m[1])*60+Number(m[2]):null};
const xMin=x=>{if(x.run)return Math.max(0,Math.round((Date.now()-Date.parse(x.run))/6e4));const a=tmin(x.from),b=tmin(x.to);if(a!=null&&b!=null&&b>a)return b-a;return Number(x.mins)||0};
const xMine=()=>D.extra.filter(x=>!x.createdBy||n(x.createdBy)===n(meName()));
const xOf=d=>xMine().filter(x=>x.date===d).sort((a,b)=>String(a.from||'99').localeCompare(String(b.from||'99'))||String(a.createdAt||'').localeCompare(String(b.createdAt||'')));
/* ---------- Kollegen geholfen: ohne eigenen Auftrag, mit Uhr oder nachträglich ---------- */
const HELP='Geholfen';const HWAS=['Räder / Reifen','Reparatur','Bremsen','Achsvermessung','Diagnose','Probefahrt','Festhalten / Heben'];
const helpRuns=()=>xMine().filter(x=>x.run);
const helpTitle=x=>((x.helpers||[]).join(' und ')||'Kollegen')+' geholfen';
function helpEnd(x){const s=x.run,e=now();const a=hm(s),b=hm(e);const ok=tmin(b)>tmin(a);return {run:'',from:a,to:ok?b:'',mins:ok?'':Math.max(1,Math.round((Date.parse(e)-Date.parse(s))/6e4))}}
async function helpStopAll(but){for(const x of helpRuns())if(x.id!==but)await upd('extra',x.id,helpEnd(x))}
function helpForm(id,pre){const x=id?D.extra.find(y=>y.id===id):null;const H=x?.helpers||[];const known=others();const fr=H.filter(h=>!known.some(k=>n(k)===n(h))).join(', ');S.m={type:'help',id};
  modal(x?helpTitle(x):'Kollegen geholfen',`<form id="hf" class="stack-v" onsubmit="return false">
  <div><h3>Wem hast du geholfen?</h3><div class="row" style="gap:8px;margin-top:8px">${known.map(k=>{const on=H.some(h=>n(h)===n(k));return `<label class="chip${on?' on':''}"><input type="checkbox" name="xh" value="${esc(k)}" data-chg="zuspick" style="display:none"${on?' checked':''}>${dot(k)} ${esc(k)}</label>`}).join('')}</div>
  <label class="f" style="margin-top:8px">${known.length?'Jemand anderes':'Name'}<input name="who" value="${esc(fr)}" placeholder="Name eintragen"></label></div>
  <div><h3>Wobei? <span class="mute small" style="font-weight:400">(optional)</span></h3><div class="row" style="gap:8px;margin-top:8px">${HWAS.map(k=>{const on=(x?.was||pre||[]).includes(k);return `<label class="chip${on?' on':''}"><input type="checkbox" name="was" value="${esc(k)}" data-chg="zuspick" style="display:none"${on?' checked':''}>${esc(k)}</label>`}).join('')}</div></div>
  <label class="f">Genauer<textarea name="details" style="min-height:60px" placeholder="z. B. Getriebe mit rausgehoben">${esc(x?.details||'')}</textarea></label>
  <label class="f">Kennzeichen (falls bekannt)<input name="plate" value="${esc(x?.plate||'')}" autocapitalize="characters" autocomplete="off" placeholder="z. B. BOR-AB 123"></label>
  ${x?.run?`<div class="c2"><span class="mute small">Läuft seit ${hm(x.run)}</span><div style="font-size:30px">${clockTick(0,x.run)}</div></div><button type="button" class="bigcam alt" data-act="helpfin">${ic('check')}<span>Fertig geholfen</span></button><div class="row"><button type="button" class="btn" data-act="helpsave">Nur speichern, läuft weiter</button>`
  :`${x?'':`<button type="button" class="bigcam" data-act="helpgo">${ic('play')}<span>Jetzt starten</span></button><h3>Schon fertig? Zeit nachtragen</h3>`}
  <div class="fgrid"><label class="f">Datum<input type="date" name="date" value="${esc(x?.date||today())}"></label><label class="f">Von<input type="time" name="from" value="${esc(x?.from||'')}"></label><label class="f">Bis<input type="time" name="to" value="${esc(x?.to||'')}"></label><label class="f">oder Dauer (Min.)<input type="number" inputmode="numeric" name="mins" min="0" value="${esc(x?.mins??'')}" placeholder="z. B. 20"></label></div>
  <div class="row"><button type="button" class="btn${x?' pri':''}" data-act="helpsave">${x?'Speichern':'Nachtragen'}</button>`}
  <button type="button" class="btn ghost" data-act="close">Abbrechen</button>${x?`<button type="button" class="btn danger" data-act="xdel" data-id="${esc(x.id)}">Löschen</button>`:''}</div></form>`)}
async function helpSave(mode){const f=new FormData($('#hf'));const g=k=>String(f.get(k)||'').trim();const id=S.m.id;const old=id?D.extra.find(y=>y.id===id):null;
  const who=[...new Set([...f.getAll('xh').map(String),...g('who').split(/,| und /).map(t=>t.trim()).filter(Boolean)])];if(!who.length)throw new Error('Bitte eintragen, wem du geholfen hast.');
  const was=f.getAll('was').map(String);const base={...(old?clean(old):{}),kind:HELP,helpers:who,was,details:g('details'),plate:g('plate').toUpperCase().replace(/\s+/g,' '),photos:old?.photos||[],createdAt:old?.createdAt||now(),updatedAt:now()};base.title=helpTitle(base);
  if(mode==='go'){for(const r of running())if(n(r.createdBy)===n(meName()))await upd('visits',r.id,{times:closeSegs(r)});await helpStopAll();await put('extra',newId(),{...base,date:today(),from:'',to:'',mins:'',run:now()});closeM();toast('Uhr läuft – '+base.title);return schedule()}
  if(old?.run){Object.assign(base,mode==='fin'?helpEnd(old):{})}
  else{if(!g('date'))throw new Error('Bitte ein Datum angeben.');if(g('from')&&g('to')&&tmin(g('to'))<=tmin(g('from')))throw new Error('„Bis“ muss später sein als „Von“.');if(!(g('from')&&g('to'))&&!(Number(g('mins'))>0))throw new Error('Bitte „Von“ und „Bis“ oder die Dauer eintragen.');
    Object.assign(base,{date:g('date'),from:g('from'),to:g('to'),mins:g('mins')===''?'':Number(g('mins')),run:''})}
  await put('extra',id||newId(),base);closeM();const m=xMin(base);toast(base.title+(base.run?' gespeichert':m?' – '+fdur(m*6e4):''));schedule()}
function helpBar(){return helpRuns().map(x=>`<div class="card stack-v" style="padding:12px 14px;gap:8px;margin-bottom:12px"><div><b>${esc(helpTitle(x))}</b> <span class="mute small">${esc([(x.was||[]).join(', '),x.plate].filter(Boolean).join(' · '))}</span></div><div class="row" style="gap:8px"><span class="badge b-info">Geholfen</span>${clockTick(0,x.run)}<button class="btn sm" data-act="xedit" data-id="${esc(x.id)}">Bearbeiten</button><button class="btn sm pri" data-act="helpstop" data-id="${esc(x.id)}">Fertig</button></div></div>`).join('')}
function xRow(x){const m=xMin(x);const isH=x.kind===HELP;const ph=x.photos||[];const t=x.from?(x.from+(x.to?'–'+x.to:'')+' Uhr'):'';
  return `<div class="li${isH?' wt wt-help':''}"${isH?'':` style="${tint(x.createdBy)}"`}>${ph[0]?`<img data-ph="${esc(ph[0])}" alt="" style="width:56px;height:42px;object-fit:cover;border-radius:6px;flex:none">`:`<span style="flex:none;width:56px;text-align:center;color:${isH?'var(--c-help)':'var(--m1)'}">${ic(isH?'users':'doc')}</span>`}
  <button class="grow" data-act="xedit" data-id="${esc(x.id)}" style="all:unset;flex:1;cursor:pointer;min-width:0"><b>${esc(x.title)}</b><div class="mute small">${isH&&x.run?'<span class="badge b-ok">läuft</span> ':''}${esc([isH?(x.was||[]).join(', '):x.kind,isH?x.plate:'',t,m?fdur(m*60000):'',!isH&&(x.helpers||[]).length?'mit '+x.helpers.join(', '):'',ph.length>1?ph.length+' Fotos':''].filter(Boolean).join(' · '))}</div>${x.details?`<div class="small" style="white-space:pre-wrap;margin-top:2px">${esc(x.details)}</div>`:''}</button></div>`}
function xForm(id,date){const x=id?D.extra.find(y=>y.id===id):null;const dh=x?(x.helpers||[]):(dayHelpers()||[]);S.m={type:'xedit',id,photos:x?[...(x.photos||[])]:[],added:[]};
  modal(x?'Arbeit bearbeiten':'Andere Arbeit eintragen',`<form id="xf" class="stack-v" onsubmit="return false">
  <p class="mute small" style="margin:0">Für alles ohne Kundenfahrzeug – z. B. Schulung vom Chef, Montage in der Werkstatt, Aufräumen.</p>
  <div class="row" style="gap:8px">${XKINDS.map(k=>`<button type="button" class="chip${(x?.kind||'')===k?' on':''}" data-act="xkind" data-k="${esc(k)}">${esc(k)}</button>`).join('')}</div><input type="hidden" name="kind" value="${esc(x?.kind||'')}">
  <label class="f">Was hast du gemacht? *<input name="title" value="${esc(x?.title||'')}" placeholder="z. B. Halter für neuen Achsmessstand an die Bühne montiert"></label>
  <label class="f">Einzelne Arbeitsschritte (optional)<textarea name="details" placeholder="z. B. Ausrichten, Bohren, Gewinde schneiden, Verschrauben">${esc(x?.details||'')}</textarea></label>
  <div class="fgrid"><label class="f">Datum<input type="date" name="date" value="${esc(x?.date||date||today())}"></label><label class="f">Von<input type="time" name="from" value="${esc(x?.from||'')}"></label><label class="f">Bis<input type="time" name="to" value="${esc(x?.to||'')}"></label><label class="f">oder Dauer (Min.)<input type="number" inputmode="numeric" name="mins" min="0" value="${esc(x?.mins??'')}" placeholder="z. B. 45"></label></div>
  ${others().length?`<div><b>Mit wem?</b><div class="chks" style="margin-top:6px">${others().map(h=>`<label class="row"><input type="checkbox" name="xh" value="${esc(h)}"${dh.some(d=>n(d)===n(h))?' checked':''}> ${dot(h)} ${esc(h)}</label>`).join('')}</div></div>`:''}
  <div><b>Fotos (optional)</b><div id="xPh" class="row" style="gap:8px;margin:6px 0"></div><div class="row" style="gap:6px"><button type="button" class="btn sm" data-act="xphoto">${ic('cam')}Foto</button><button type="button" class="btn sm ghost" data-act="xgal">Galerie</button></div></div>
  <div class="row"><button type="button" class="btn pri" data-act="xsave">Speichern</button><button type="button" class="btn" data-act="xcancel">Abbrechen</button>${x?`<button type="button" class="btn danger" data-act="xdel" data-id="${esc(x.id)}">Löschen</button>`:''}</div></form>`);xPhRender()}
function xPhRender(){const el=$('#xPh');if(!el||S.m?.type!=='xedit')return;el.innerHTML=S.m.photos.map((p,k)=>`<span style="position:relative"><img data-ph="${esc(p)}" alt="" style="width:96px;height:72px;object-fit:cover;border-radius:6px"><button type="button" class="icb" data-act="xphdel" data-k="${k}" aria-label="Foto entfernen" style="position:absolute;top:-6px;right:-6px;background:#000a">✕</button></span>`).join('');hydrate()}
async function xAddPhotos(gal){const shots=gal?await choosePhotos(true):[await takePhoto()].filter(Boolean);if(!shots?.length)return;const m=S.m;if(m?.type!=='xedit')return;
  for(const sh of shots){const id=await upload(sh.blob);m.added.push(id);m.photos.push(id)}xPhRender()}
async function xSave(){const f=new FormData($('#xf'));const g=k=>String(f.get(k)||'').trim();const m=S.m;
  if(!g('title'))throw new Error('Bitte eintragen, was du gemacht hast.');if(!g('date'))throw new Error('Bitte ein Datum angeben.');
  if(g('from')&&g('to')&&tmin(g('to'))<=tmin(g('from')))throw new Error('„Bis“ muss später sein als „Von“.');
  const old=m.id?D.extra.find(y=>y.id===m.id):null;const gone=[...(old?.photos||[]),...m.added].filter(p=>!m.photos.includes(p));if(gone.length)await removeFiles(gone);
  await put('extra',m.id||newId(),{...(old?clean(old):{}),date:g('date'),kind:g('kind'),title:g('title'),details:g('details'),from:g('from'),to:g('to'),mins:g('mins')===''?'':Number(g('mins')),helpers:f.getAll('xh').map(String),photos:[...m.photos],createdAt:old?.createdAt||now(),updatedAt:now()});
  closeM();toast(g('date')===today()?'Bei „Heute“ eingetragen':'Arbeit gespeichert');schedule()}


/* ---------- Arbeitsbericht (Akte) + Drucken ---------- */
function repLines(x){const o=x.order?normOrder(x.order):null;const L=[];
  if(o&&isRep(x.order)){for(const c of (o.cats||[]))L.push(c);if(o.task)L.push('Auftrag: '+o.task);if(o.befund)L.push('Befund: '+o.befund);if(o.done)L.push('Gemacht: '+o.done);if((o.zus||[]).some(isAV))L.push(avTxt(o));for(const [k,l] of REPCHK)if(o.rchk?.[k])L.push(l)}
  else if(o){for(const t of jobTxt(o))L.push(t);for(const [k,l] of ARB)if(o.arb?.[k])L.push(l+(k==='rdks'&&o.kalib?` (${o.kalib} min Kalibrierungsfahrt)`:''));
    if((o.druckVA??'')!==''||(o.druckHA??'')!=='')L.push(`Reifendruck VA ${(o.druckVA??'')===''?'–':String(o.druckVA).replace('.',',')} / HA ${(o.druckHA??'')===''?'–':String(o.druckHA).replace('.',',')} bar`)}
  else L.push(...lines(x.work));
  return L}
const repBy=x=>x.createdBy||meName();
function repCard(x,v){const ph=[...(x.before||[]).map(p=>({...p,label:'vorher'})),...(x.after||[]).map(p=>({...p,label:'nachher'})),...(x.photos||[])];const o=x.order||{};const ms=segMs(x.times||[]);
  return `<div class="repc${S.hlO===x.id?' hl':''}${wtCls(x)}" id="rep-${esc(x.id)}"><div class="row between" style="gap:8px"><b class="rept">${fd(x.date)}${o.time?' · '+esc(o.time)+' Uhr':''}</b><span class="badge ${x.status==='offen'?'b-warn':'b-ok'}">${x.status==='offen'?'offen':'erledigt'}</span></div>
  <div class="small">${dot(repBy(x))} Bearbeitet von: <b>${esc(repBy(x))}</b>${(x.helpers||[]).length?' · mit '+esc(x.helpers.join(', ')):''}${ms?' · '+fdur(ms):''}${x.km!==''&&x.km!=null?' · '+fkm(x.km):''}</div>
  ${fahrtLine(x)}<ul class="repl">${repLines(x).map(t=>`<li>${esc(t)}</li>`).join('')}</ul>
  ${lines(x.parts).length?`<div class="small"><span class="mute">Teile:</span> ${esc(lines(x.parts).join(', '))}</div>`:''}${x.defects?`<div class="small"><span class="badge b-red">Mängel</span> ${esc(x.defects)}</div>`:''}${x.custNote?`<div class="small"><span class="mute">Bemerkung:</span> ${esc(x.custNote)}</div>`:''}${x.notes?`<div class="small"><span class="mute">Notiz:</span> ${esc(x.notes)}</div>`:''}
  ${ph.length?`<div class="thumbs" style="margin-top:8px">${ph.map(p=>`<button data-act="photo" data-id="${esc(p.id)}"><img data-ph="${esc(p.id)}" alt="Foto"><small>${esc(p.label||'Foto')}</small></button>`).join('')}</div>`:''}
  <div class="row" style="margin-top:8px;gap:6px"><button class="btn sm" data-act="repprint" data-id="${esc(v.id)}" data-o="${esc(x.id)}">🖨 Drucken</button>${x.type==='auftrag'?`<button class="btn sm ghost" data-act="dwopen" data-id="${esc(x.id)}">Öffnen</button>${x.status==='erledigt'?reopenBtn(x):''}`:''}</div></div>`}
function reportPanel(v){const vs=visitsOf(v.id).filter(x=>x.type==='auftrag'||x.work);
  return `<div class="card"><div class="row between"><h2>Gemachte Arbeiten (${vs.length})</h2>${vs.length?`<button class="btn sm pri" data-act="repprint" data-id="${esc(v.id)}">🖨 Alles drucken</button>`:''}</div>${vs.length?vs.map(x=>repCard(x,v)).join(''):empty('Hier stehen später alle Arbeiten an diesem Fahrzeug.')}</div>`}
function reportHTML(v,list){const c=custOf(v);const firm=setting().name||'Kleinwerk';const by=[...new Set(list.map(repBy))].join(', ');
  const rows=list.map(x=>{const L=repLines(x);const o=x.order||{};const extra=[lines(x.parts).length?'Teile: '+lines(x.parts).join(', '):'',x.defects?'Hinweis / Mängel: '+x.defects:'',x.km!==''&&x.km!=null?'Kilometerstand: '+fkm(x.km):''].filter(Boolean);
    return `<tr class="day"><td colspan="3">${fd(x.date)}${o.time?' · '+esc(o.time)+' Uhr':''}${x.status==='offen'?' (offen)':''}</td></tr>`+L.map((t,i)=>`<tr><td class="n">${i+1}</td><td>${esc(t)}</td><td class="c">✓</td></tr>`).join('')+extra.map(t=>`<tr><td></td><td class="x" colspan="2">${esc(t)}</td></tr>`).join('')}).join('');
  return `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><title>Arbeitsbericht ${esc(v.plate)}</title><style>
@page{size:A4;margin:16mm}*{box-sizing:border-box}body{font:11pt/1.45 Arial,Helvetica,sans-serif;color:#000;background:#fff;margin:0}
.hd{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #000;padding-bottom:8px;margin-bottom:14px}.hd h1{font-size:20pt;margin:0;letter-spacing:.02em}.firm{font-size:13pt;font-weight:bold;text-align:right}
.by{border:1.5px solid #000;padding:8px 10px;margin:0 0 14px;font-size:12pt}
.meta{display:grid;grid-template-columns:1fr 1fr;gap:2px 20px;margin-bottom:16px}.meta div span{display:inline-block;min-width:95px;color:#444}
table{width:100%;border-collapse:collapse}th{text-align:left;border-bottom:1.5px solid #000;padding:5px 4px;font-size:10pt}td{padding:5px 4px;border-bottom:1px solid #bbb;vertical-align:top}
td.n{width:28px;color:#444}td.c{width:30px;text-align:center}td.x{font-size:10pt;color:#222;font-style:italic}tr.day td{font-weight:bold;background:#eee;border-bottom:1px solid #000;padding-top:8px}
.ft{margin-top:26px;font-size:9pt;color:#444;border-top:1px solid #000;padding-top:6px;display:flex;justify-content:space-between}
</style></head><body><div class="hd"><h1>Arbeitsbericht</h1><div class="firm">${esc(firm)}</div></div>
<div class="by">Ihr Auftrag wurde bearbeitet von: <b>${esc(by)}</b></div>
<div class="meta"><div><span>Kennzeichen:</span> <b>${esc(v.plate)}</b></div><div><span>Datum:</span> ${list.length===1?fd(list[0].date):fd(list[list.length-1].date)+' – '+fd(list[0].date)}</div>
<div><span>Fahrzeug:</span> ${esc([v.fzart&&v.fzart!=='PKW'?v.fzart:'',[v.make,v.model,v.engine].filter(Boolean).join(' ')].filter(Boolean).join(' · ')||'–')}</div>${(c?.name||list.find(x=>x.order?.name)?.order?.name)?`<div><span>Kunde:</span> ${esc(c?.name||list.find(x=>x.order?.name)?.order?.name)}</div>`:''}</div>
<table><thead><tr><th>Pos.</th><th>Ausgeführte Arbeit</th><th>Erl.</th></tr></thead><tbody>${rows}</tbody></table>
<div class="ft"><span>Erstellt am ${fd(today())}</span><span>${esc(firm)}</span></div></body></html>`}
async function printReport(vid,oid){const v=veh(vid);if(!v)return;let list=visitsOf(v.id).filter(x=>x.type==='auftrag'||x.work);if(oid)list=list.filter(x=>x.id===oid);if(!list.length)throw new Error('Nichts zum Drucken.');
  const html=reportHTML(v,list);const name='Arbeitsbericht '+v.plate;const pr=plug('Printer');
  if(pr){try{await pr.print({html,name});return}catch(e){console.warn('Drucken',e)}}
  const f=document.createElement('iframe');f.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0';document.body.appendChild(f);f.srcdoc=html;window.__lastPrint=html;
  f.onload=()=>{try{f.contentWindow.focus();f.contentWindow.print()}catch(e){}setTimeout(()=>f.remove(),60000)}}

/* ---------- Statistik ---------- */
const KINDS=['Reifen neu (4)','Reifen neu (2)','Räderwechsel','Vorbereitung (montieren)','Nur umschrauben','Räder umstecken','Reifen umziehen','Reifenreparatur','Felgenreparatur','Ventilreparatur','Achsvermessung','Inspektion','Ölwechsel','Bremsen','Diagnose','Sonstiges'];
function deriveKind(o){if(isRep(o))return o.kind||(o.cats||[])[0]||'Reparatur';o=normOrder(o);const J=o.jobs;if(avOn(o)&&!Object.values(J).some(Boolean))return AV;if(J.neu||J.vorb)return J.vorb&&!J.neu?'Vorbereitung (montieren)':`Reifen neu (${o.qty||4})`;if(J.felge&&!J.neu&&!J.wechsel)return 'Felgenreparatur';if(J.ventil&&!J.neu&&!J.wechsel)return 'Ventilreparatur';if(J.wechsel)return 'Räderwechsel';if(J.umschr)return 'Nur umschrauben';if(J.rep)return 'Reifenreparatur';if(BROUGHT.includes(o.art))return o.felge?'Räder umstecken':'Reifen umziehen';const a=o.arb||{};if(a.rep||o.raeder==='Reifenreparatur')return 'Reifenreparatur';if(a.aufab)return 'Reifen umziehen';if(a.umschr||['eingelagert','im Auto','lose','nur umschrauben'].includes(o.raeder))return 'Räder umstecken';return 'Sonstiges'}
const kindOf=x=>x.order?.kind||deriveKind(x.order);
V.statistik=()=>{const me1=meName();const mine=D.visits.filter(x=>x.type==='auftrag'&&n(x.createdBy)===n(me1));const done=mine.filter(x=>x.status==='erledigt');const dayOf=x=>x.doneAt||x.date;
  const row=x=>{const v=veh(x.vehicleId);return `<div class="li" style="${tint(x.createdBy)}"><b class="grow">${esc(v?.plate||'')} <span class="mute small">${esc(kindOf(x))}${(x.helpers||[]).length?' · mit '+esc(x.helpers.join(', ')):''}</span></b><span class="small">${x.times?.length?fdur(segMs(x.times)):'–'}</span></div>`};
  const td=done.filter(x=>dayOf(x)===today());const days={};for(const x of done)(days[dayOf(x)]=days[dayOf(x)]||[]).push(x);const xd={};for(const x of xMine())(xd[x.date]=xd[x.date]||[]).push(x);
  const dk=[...new Set([...Object.keys(days),...Object.keys(xd)])].sort().reverse().slice(0,30);const xs=k=>(xd[k]||[]).sort((a,b)=>String(a.from||'99').localeCompare(String(b.from||'99')));const xms=l=>l.reduce((s,x)=>s+xMin(x)*60000,0);
  const dayTxt=k=>{const a=(days[k]||[]).length,b=(xd[k]||[]).length;return [a?a+' Aufträge':'',b?b+(b===1?' andere Arbeit':' andere Arbeiten'):''].filter(Boolean).join(' · ')+' · '+fdur((days[k]||[]).reduce((s,x)=>s+segMs(x.times),0)+xms(xd[k]||[]))};
  const g={};for(const x of done){const ms=segMs(x.times);if(!ms)continue;const h=(x.helpers||[]).slice().sort().join(' + ')||'allein';const k=kindOf(x);((g[k]=g[k]||{})[h]=g[k][h]||[]).push(ms)}
  const avg=a=>a.reduce((s,x)=>s+x,0)/a.length;
  return `<div class="stack-v"><h1>Statistik</h1><p class="mute small">Deine Aufträge (${esc(me1)}). Die Zeit wird erfasst, wenn du einen Auftrag mit ▶ startest.</p>
  <div class="card"><div class="row between"><h2>Heute</h2><button class="btn sm" data-act="xnew">${ic('plus')}Andere Arbeit</button></div><p><b>${td.length}</b> Aufträge erledigt${xOf(today()).length?` · <b>${xOf(today()).length}</b> andere ${xOf(today()).length===1?'Arbeit':'Arbeiten'}`:''} · <b>${fdur(td.reduce((s,x)=>s+segMs(x.times),0)+xms(xOf(today())))}</b> erfasste Zeit</p>${td.map(row).join('')}${xOf(today()).map(xRow).join('')}</div>
  <div class="card"><h2>Mit wem bist du am schnellsten?</h2>${Object.keys(g).length?Object.keys(g).sort().map(k=>{const rs=Object.entries(g[k]).map(([h,a])=>({h,a:avg(a),c:a.length})).sort((x,y)=>x.a-y.a);
    return `<h3 style="margin-top:12px">${esc(k)}</h3>${rs.map((r,i)=>`<div class="li"><span class="grow">${r.h==='allein'?'allein':r.h.split(' + ').map(h=>dot(h)+' '+esc(h)).join(' + ')}${i===0&&rs.length>1?' <span class="badge b-ok">am schnellsten</span>':''}</span><b>Ø ${fdur(r.a)}</b><span class="mute small">${r.c}×</span></div>`).join('')}`}).join(''):empty('Noch keine Aufträge mit erfasster Zeit.')}</div>
  <div class="card"><h2>Aufträge pro Tag</h2>${dk.length?dk.map(k=>`<details><summary><b>${fd(k)}</b> · ${dayTxt(k)}</summary>${(days[k]||[]).map(row).join('')}${xs(k).map(xRow).join('')}</details>`).join(''):empty('Noch keine erledigten Aufträge.')}</div></div>`};

const HOME=[['reifen','reifen','Reifen','rim'],['reparatur','reparatur','Reparatur','wrench'],['schnell','schnellservice','Schnellservice','zap'],['scheibe','scheiben','Windschutz\u00adscheibe','glass'],['helfen','start','Geholfen','users'],['stempel','stempeluhr','Stempeluhr','clock'],['wissen','gelernt','Gelernt','book'],['auftraege','auftraege','Auftrags\u00adhistorie','folder']];
/* M-Design: Stempeluhr breit oben. Klassisch behält die alte Reihenfolge. */
const HOMEM=['stempel','reifen','scheibe','reparatur','schnell','helfen','wissen','auftraege'];const homeList=()=>isM()?HOMEM.map(k=>HOME.find(h=>h[0]===k)):HOME;
function homeSub(k){const oo=openOrders();if(k==='reifen'){const c=oo.filter(x=>!isRep(x.order)).length;return c?c+' offen':'Neuer Auftrag'}if(k==='scheibe'){const c=oo.filter(x=>isGlas(x.order)).length;return c?c+' offen':'Neuer Auftrag'}if(k==='reparatur'){const c=oo.filter(x=>isRep(x.order)&&!isQuick(x.order)&&!isGlas(x.order)).length;return c?c+' offen':'Neuer Auftrag'}if(k==='schnell'){const c=oo.filter(x=>isQuick(x.order)).length;return c?c+' offen':'Licht, Wischer & Co.'}
  if(k==='helfen'){const h=helpRuns()[0];return h?'Läuft: '+(h.helpers||[]).join(', '):'Ohne eigenen Auftrag'}
  if(k==='stempel'){const c=clockCalc(clockDoc());return c.st==='aus'?'Nicht eingestempelt':c.st==='pause'?'In der Pause':c.st==='fertig'?'Feierabend':'Eingestempelt'}if(k==='wissen'){const c=D.wissen.length;return c+(c===1?' Anleitung':' Anleitungen')}
  const c=D.visits.filter(x=>x.type==='auftrag').length;return c+' Aufträge'}
V.start=()=>`<div class="stack-v home"><section class="hero2"><span class="bolt tl"></span><span class="bolt tr"></span><span class="bolt bl"></span><span class="bolt br"></span><div class="mstr"></div>${isM()?leds():''}<h1 class="greet">${esc(greet())}</h1><p class="hdate">${new Date().toLocaleDateString('de-DE',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</p>${clockLine()}${isM()?'<img class="mcar mein" src="img/mein-auto.webp" width="1100" height="599" alt="Mein BMW">':''}</section>
  <div class="hgrid">${homeList().map(([k,r,l,i],j)=>`<button class="htile t-${k}${(isM()?j===0||(j===HOME.length-1&&HOME.length%2===0):j===HOME.length-1&&HOME.length%2)?' wide':''}" data-act="hometab" data-t="${k}">${isM()&&k==='stempel'?'':`<span class="hic">${ic(i)}</span>`}<span class="hl"><b>${l}</b><small>${esc(homeSub(k))}</small></span>${isM()&&k==='stempel'?`<span id="tminis" class="tminis">${tachos(true)}</span>`:''}<span class="chev">›</span></button>`).join('')}</div>${(()=>{const t=D.visits.filter(x=>x.type==='auftrag'&&(x.date===today()||x.doneAt===today())).sort((a,b)=>String(b.order?.time||'').localeCompare(String(a.order?.time||'')));const xt=xOf(today());
    return `<div class="card"><div class="row between"><h2>Heute gemacht${t.length+xt.length?' ('+(t.length+xt.length)+')':''}</h2><button class="btn sm" data-act="xnew">${ic('plus')}Andere Arbeit</button></div>${t.map(histRow).join('')}${xt.length?`${t.length?'<h3 style="margin-top:14px">Andere Arbeiten</h3>':''}${xt.map(xRow).join('')}`:''}${t.length+xt.length?'':empty('Heute noch nichts eingetragen. Aufträge erscheinen hier von selbst – Schulung, Montage & Co. trägst du über „Andere Arbeit“ ein.')}</div>`})()}</div>`;
V.reifen=()=>`<div class="stack-v"><h1>Reifen</h1><div class="stack-v" style="gap:10px"><button class="bigcam" data-act="auftragnew">${ic('plus')}<span>Neuer Reifenauftrag</span></button><button class="bigcam alt" data-act="voiceopen">${ic('mic')}<span>Auftrag ansagen</span></button><button class="bigcam alt" data-act="auftragcam">${ic('doc')}<span>Arbeitsauftrag fotografieren</span></button><div class="row"><button class="btn ghost sm" data-act="auftraggal">Auftrag aus der Galerie</button><a class="btn ghost sm" href="#aufnehmen">Fahrzeug aufnehmen</a><a class="btn ghost sm" href="#hinweise">${ic('warn')}Fahrzeug-Hinweise</a><button class="btn ghost sm" data-act="helpnew" data-w="Räder / Reifen">${ic('users')}Kollegen geholfen</button></div></div>
  ${(()=>{if(!others().length)return '';const dh=dayHelpers();return `<div class="card stack-v"${dh?'':' style="border-color:var(--m1)"'}><h2>${dh?'Heute hilft dir':'Wer hilft dir heute?'}</h2>${helperChips()}<p class="mute small">${dh?'Bleibt für heute bei jedem neuen Auftrag drin, bis du jemand anderen antippst.':'Einmal antippen – gilt dann für jeden neuen Auftrag heute.'}</p></div>`})()}${(()=>{const oo=openOrders().filter(x=>!isRep(x.order));const nq=oo.reduce((a,x)=>a+openQs(x.order).length,0);return `<div class="card"><div class="row between"><h2>Offene Aufträge (${oo.length})</h2>${nq?`<button class="btn sm" data-act="oqall" style="border-color:var(--amber);color:var(--amber)">Nachfragen (${nq})</button>`:''}</div>${oo.length?oo.map(x=>orderRow(x)).join(''):empty('Gerade nichts offen.')}</div>`})()}</div>`;
V.reparatur=()=>`<div class="stack-v"><h1>Reparatur</h1><div class="stack-v" style="gap:10px"><button class="bigcam" data-act="repnew">${ic('plus')}<span>Neuer Reparaturauftrag</span></button><button class="bigcam alt" data-act="kartecam">${ic('doc')}<span>Arbeitskarte fotografieren</span></button><div class="row"><button class="btn ghost sm" data-act="kartegal">Arbeitskarte aus der Galerie</button><a class="btn ghost sm" href="#aufnehmen">${ic('cam')}Fahrzeug aufnehmen</a><button class="btn ghost sm" data-act="helpnew" data-w="Reparatur">${ic('users')}Kollegen geholfen</button></div></div>
  ${(()=>{if(!others().length)return '';const dh=dayHelpers();return `<div class="card stack-v"${dh?'':' style="border-color:var(--m1)"'}><h2>${dh?'Heute hilft dir':'Wer hilft dir heute?'}</h2>${helperChips()}<p class="mute small">${dh?'Bleibt für heute bei jedem neuen Auftrag drin, bis du jemand anderen antippst.':'Einmal antippen – gilt dann für jeden neuen Auftrag heute.'}</p></div>`})()}${(()=>{const oo=openOrders().filter(x=>isRep(x.order)&&!isQuick(x.order)&&!isGlas(x.order));const nq=oo.reduce((a,x)=>a+openQs(x.order).length,0);return `<div class="card"><div class="row between"><h2>Offene Aufträge (${oo.length})</h2>${nq?`<button class="btn sm" data-act="oqall" style="border-color:var(--amber);color:var(--amber)">Nachfragen (${nq})</button>`:''}</div>${oo.length?oo.map(x=>orderRow(x)).join(''):empty('Gerade nichts offen.')}</div>`})()}</div>`;
V.schnellservice=()=>`<div class="stack-v"><h1>Schnellservice</h1><button class="bigcam" data-act="quicknew">${ic('zap')}<span>Neuer Schnellservice<small style="display:block;font-size:15px;margin-top:4px;opacity:.8">Licht, Wischer, Kühlwasser, Öl … – antippen, fertig</small></span></button>${(()=>{const t=D.visits.filter(x=>x.type==='auftrag'&&isQuick(x.order)&&x.date===today());const oo=t.filter(x=>x.status==='offen');const dn=t.filter(x=>x.status==='erledigt');
  return (oo.length?`<div class="card"><h2>Offen (${oo.length})</h2>${oo.map(x=>orderRow(x)).join('')}</div>`:'')+`<div class="card"><h2>Heute erledigt (${dn.length})</h2>${dn.length?dn.map(histRow).join(''):empty('Heute noch kein Schnellservice.')}</div>`})()}</div>`;
V.scheiben=()=>{const oo=openOrders().filter(x=>isGlas(x.order));const dn=D.visits.filter(x=>x.type==='auftrag'&&isGlas(x.order)&&x.status==='erledigt'&&(x.doneAt||x.date)===today());
  return `<div class="stack-v"><h1>Windschutzscheiben</h1><div class="stack-v" style="gap:10px"><button class="bigcam" data-act="glasnew">${ic('plus')}<span>Neuer Scheibenauftrag</span></button><button class="bigcam alt" data-act="kartecam" data-g="1">${ic('doc')}<span>Arbeitskarte fotografieren</span></button><div class="row"><button class="btn ghost sm" data-act="kartegal" data-g="1">Arbeitskarte aus der Galerie</button></div></div>
  <div class="card"><h2>Offene Aufträge (${oo.length})</h2>${oo.length?oo.map(x=>orderRow(x)).join(''):empty('Gerade nichts offen.')}</div>${dn.length?`<div class="card"><h2>Heute erledigt (${dn.length})</h2>${dn.map(histRow).join('')}</div>`:''}${hintCard('glas')}</div>`};
V.hinweise=()=>`<div class="stack-v"><h1>Fahrzeug-Hinweise</h1>${hintCard()}</div>`;
V.stempeluhr=()=>`<div class="stack-v">${clockLine()}${clockView()}</div>`;
V.gelernt=()=>`<div class="stack-v"><h1>Gelernt</h1>${wissenView()}</div>`;
const JSHORT={neu:'Neue Reifen',wechsel:'Räderwechsel',vorb:'Vorbereitung',umschr:'Umschrauben',rep:'Reifenreparatur',felgeneu:'Neue Felge',felge:'Felgenreparatur',ventil:'Ventilreparatur'};
function jobTitle(x){const o=x.order;if(!o)return String(x.work||'').split('\n')[0].slice(0,40)||'Arbeit';if(isRep(o))return (o.cats||[]).join(', ')||repName(o);const J=normOrder(o).jobs||{};return Object.keys(JSHORT).filter(k=>J[k]).map(k=>JSHORT[k]).join(', ')||extraWork(o).join(', ')||kindOf(x)}
/* Farbe nach Art der Arbeit: Reifen blau, Reparatur rot, beides = beide Farben */
const RQ=['Reifendruck prüfen','Ventilkappen'];
function workTypes(x){const o=x.order;if(!o)return x.type==='messung'?[]:['rep'];if(isQuick(o))return ['quick'];if(isGlas(o))return ['glas'];if(isRep(o))return ['rep'];const T=[],E=extraWork(o);if(hasJobs(o)||!E.length)T.push('tire');if(E.some(k=>!k.startsWith(QS)))T.push('rep');if(E.some(k=>k.startsWith(QS)))T.push('quick');return T}
const hasJobs=o=>Object.values(normOrder(o).jobs||{}).some(Boolean);
const extraWork=o=>{const z=o.zus||[],q=z.filter(isQK);return zusLines(q.length&&q.every(k=>RQ.includes(k))?{...o,zus:z.filter(k=>k!==QS&&!isQK(k))}:o,false)};
const wtCls=x=>{const t=workTypes(x);return t.length?' wt wt-'+t.join('-'):''};
const byDot=x=>x.createdBy&&n(x.createdBy)!==n(meName())?`<span class="mute small">${dot(x.createdBy)} ${esc(x.createdBy)}</span>`:'';
const WTLEG=`<div class="wtleg small" aria-label="Farben">${[['tire','Reifen'],['rep','Reparatur'],['glas','Scheibe'],['quick','Schnellservice'],['help','Geholfen'],['tire-rep','Beides']].map(([k,l])=>`<span><i class="wt-${k}"></i>${l}</span>`).join('')}</div>`;
function histRow(x){const v=veh(x.vehicleId);const o=normOrder(x.order||{});const fa=v?.fzart||x.order?.fzart;const car=fa&&fa!=='PKW'?(FZI[fa]||'')+' '+fa:[v?.make,v?.model].filter(Boolean).join(' ');const ic2=x.order&&isRep(x.order)?(isQuick(x.order)?'⚡ ':isGlas(x.order)?'🪟 ':'🔧 '):'';
  return `<button class="li hrow${wtCls(x)}" data-act="dwopen" data-id="${esc(x.id)}"><b class="ordt">${esc(o.time||'––:––')}</b>${plate(v?.plate||o.plate||'',1)}<span class="hmid"><b>${ic2}${esc(jobTitle(x))}</b>${x.order&&!isRep(x.order)&&hasJobs(x.order)&&extraWork(x.order).length?`<span class="small">+ ${esc(extraWork(x.order).join(', '))}</span>`:''}${car?`<span class="mute small">${esc(car)}</span>`:''}${byDot(x)}</span><span class="hst ${x.status==='erledigt'?'ok':'op'}" title="${x.status}">${x.status==='erledigt'?'✓':'•'}</span></button>`}
V.auftraege=()=>{const all=D.visits.filter(x=>x.type==='auftrag').sort((a,b)=>String(b.date).localeCompare(String(a.date))||String(b.order?.time||'').localeCompare(String(a.order?.time||'')));
  const g={};for(const x of all)(g[x.date]=g[x.date]||[]).push(x);const xd={};for(const x of xMine())(xd[x.date]=xd[x.date]||[]).push(x);
  let keys=[...new Set([...Object.keys(g),...Object.keys(xd),today()])].sort().reverse();if(S.hd)keys=[S.hd];
  const day=k=>{const L=g[k]||[],X=(xd[k]||[]).sort((a,b)=>String(a.from||'99').localeCompare(String(b.from||'99')));const isT=k===today();
    return `<section class="card hday"><div class="row between"><h2>${isT?'Heute · ':''}${new Date(k+'T12:00').toLocaleDateString('de-DE',{weekday:'short',day:'2-digit',month:'2-digit',year:'numeric'})}</h2><span class="mute small">${L.length} ${L.length===1?'Auftrag':'Aufträge'}${X.length?' · '+X.length+' andere':''}</span></div>${L.map(histRow).join('')}${X.length?`<h3 style="margin-top:12px">Andere Arbeiten</h3>${X.map(xRow).join('')}`:''}${L.length+X.length?'':empty(isT?'Heute noch nichts eingetragen.':'An diesem Tag gibt es keine Aufträge.')}${isT?`<div class="row" style="margin-top:10px"><button class="btn sm" data-act="xnew">${ic('plus')}Andere Arbeit</button></div>`:''}</section>`};
  return `<div class="stack-v"><h1>Auftragshistorie</h1><section class="card row" style="gap:10px;align-items:flex-end"><label style="flex:1;min-width:170px">Datum suchen<input type="date" id="hd" value="${esc(S.hd||'')}" data-chg="hdset"></label>${S.hd?`<button class="btn ghost" data-act="hdall">Alle anzeigen</button>`:''}</section>
  <p class="mute small">${all.length} Aufträge insgesamt · neueste oben</p>${WTLEG}${keys.map(day).join('')}</div>`};

V.aufnehmen=()=>{const c=S.cap;const ki=S.sample&&S.imgOK;
  return `<div class="stack-v"><h1>Fahrzeug aufnehmen</h1><section class="card stack-v">
  <div class="grid g2"><button class="bigcam" data-act="capcam">${ic('cam')}<span>Kennzeichen fotografieren</span></button><button class="bigcam alt" data-act="capschein">${ic('doc')}<span>Fahrzeugschein fotografieren</span></button></div>
  <div class="row"><button class="btn pri" data-act="auftragcam">${ic('doc')}Arbeitsauftrag vom Büro fotografieren</button><button class="btn ghost sm" data-act="auftraggal">aus Galerie</button></div>
  <div class="row"><button class="btn ghost sm" data-act="capgal">Kennzeichen aus Galerie</button><span class="mute small">${ki?'Erkennung per KI.':'Erkennung direkt auf dem Handy, auch ohne Internet.'} Fotos landen nie in der Galerie und werden nur gespeichert, wenn du „Foto speichern“ tippst.</span></div>
  ${c?.url?`<img src="${c.url}" alt="Aufnahme" style="width:100%;max-height:340px;object-fit:contain;border-radius:12px;background:#0c0e0f">`:''}
  ${c?.blob&&c.state!=='lesen'?`<div class="row"><button class="btn sm${c.saved||c.keep?'':' pri'}" data-act="capsave"${c.saved?' disabled':''}>${c.saved?'✓ In der Akte gespeichert':c.keep?'✓ Wird mit der neuen Akte gespeichert (nochmal tippen = nicht speichern)':ic('cam')+'Foto speichern'}</button><span class="mute small">Ohne diesen Knopf wird das Foto nur zum Auslesen benutzt und danach verworfen.</span></div>`:''}
  ${c?.state==='wizard'&&S.sw?`<div id="swBox">${swHTML()}</div>`:''}
  ${c?.state==='lesen'?`<div class="banner"><span class="spin"></span>${c.kind==='schein'?'Fahrzeugschein wird gelesen …':'Kennzeichen wird erkannt …'}</div>`:''}
  ${c?.state==='fehler'?`<div class="banner err">${esc(c.err)}</div>`:''}
  ${c?.state==='fertig'?`<div class="banner">Erkannt (${esc(c.conf||'?')}) – bitte kontrollieren.${c.make?` Fahrzeug: ${esc([c.make,c.model].filter(Boolean).join(' '))}.`:''}</div>`:''}
  <label class="f">Kennzeichen<input id="plIn" value="${esc(c?.plate||'')}" placeholder="z. B. BOR-AB 123" data-inp="plate" autocapitalize="characters" autocomplete="off" class="platein"></label>
  <div id="plMatch">${matchHTML()}</div></section>
  <p class="mute small">Datenschutz: Alle Daten und Fotos bleiben auf diesem Gerät. Es findet keine Halterabfrage in externen Datenbanken statt.${ki?' Ist die KI eingeschaltet, wird das Foto nur zum Auslesen an Claude (Anthropic) geschickt und dort nicht in deiner App gespeichert.':''}</p></div>`};
function matchHTML(){const key=pk(S.cap?.plate);if(!key)return '';const v=veh(key);
  if(v){const c=custOf(v);return `<div class="c2 row between"><div><span class="badge b-ok">Bekanntes Fahrzeug</span><div style="margin-top:6px"><b>${esc(vname(v))}</b></div><div class="mute small">${esc(c?.name||'kein Kunde')} · ${visitsOf(v.id).length} Besuche</div></div><div class="row"><a class="btn pri" href="#akte-${esc(v.id)}" data-gotab="uebersicht">Akte öffnen</a>${S.cap?.schein?`<button class="btn" data-act="scheinmerge" data-id="${esc(v.id)}">Daten aus Schein ergänzen</button>`:''}</div></div>`}
  return `<div class="c2 row between"><div><span class="badge b-info">Neues Fahrzeug</span><div class="mute small" style="margin-top:6px">Für dieses Kennzeichen gibt es noch keine Akte.</div></div><button class="btn pri" data-act="newveh">${ic('plus')}Neue Fahrzeugakte</button></div>`}

V.fahrzeuge=()=>`<div class="stack-v"><div class="row between"><h1>Kunden & Fahrzeuge</h1><button class="btn pri" data-act="vehnew">${ic('plus')}Fahrzeug</button></div>
  <div class="tabs"><button class="${S.ftab==='v'?'on':''}" data-act="ftab" data-t="v">Fahrzeuge (${D.vehicles.length})</button><button class="${S.ftab==='k'?'on':''}" data-act="ftab" data-t="k">Kunden (${D.customers.length})</button></div>
  <input type="search" placeholder="Filtern …" data-inp="flt" id="flt" value="${esc(S.flt||'')}"><div class="card" id="flist">${flist()}</div></div>`;
function flist(){const q=n(S.flt);if(S.ftab==='v'){const l=vsorted().filter(v=>!q||n([v.plate,vname(v),custOf(v)?.name,v.series].join(' ')).includes(q));return l.length?l.map(v=>vRow(v)).join(''):empty(D.vehicles.length?'Keine Treffer.':'Noch keine Fahrzeuge angelegt.')}
  const l=[...D.customers].sort((a,b)=>String(a.name).localeCompare(String(b.name))).filter(c=>!q||n([c.name,c.phone,c.email].join(' ')).includes(q));
  return l.length?l.map(c=>{const vs=D.vehicles.filter(v=>v.customerId===c.id);return `<div class="li"><div class="grow"><b>${esc(c.name||'Ohne Namen')}</b><div class="mute small">${esc(c.phone||'')} ${c.email?'· '+esc(c.email):''}</div><div class="row" style="margin-top:6px">${vs.map(v=>`<a href="#akte-${esc(v.id)}" data-gotab="uebersicht">${plate(v.plate,1)}</a>`).join('')||'<span class="mute small">kein Fahrzeug</span>'}</div></div><button class="icb" data-act="custedit" data-id="${esc(c.id)}" aria-label="Kunde bearbeiten">${ic('edit')}</button></div>`}).join(''):empty('Keine Kunden gefunden.')}

V.akte=arg=>{const v=veh(arg);if(!v)return S.dbState==='ok'?empty('Diese Fahrzeugakte wurde nicht gefunden.'):'';const c=custOf(v);const lv=visitsOf(v.id)[0];
  const T=[['uebersicht','Übersicht'],['historie','Historie'],['technik','Technik'],['schwachstellen','Schwachstellen'],['wartung','Wartung'],['fotos','Fotos']];
  const TT=T.filter(t=>!MODOF[t[0]]||has(MODOF[t[0]]));if(!TT.some(t=>t[0]===S.tab))S.tab='uebersicht';
  const panel={uebersicht:overview,historie:timeline,technik:techPanel,schwachstellen:weakPanel,wartung:remPanel,fotos:photoPanel}[S.tab]||overview;
  return `<div class="stack-v">${(()=>{const oo=openOrders(v.id);return oo.length?`<div class="card hint"><b>Offene Aufträge</b>${oo.map(x=>orderRow(x,false)).join('')}</div>`:''})()}<section class="card akh"><div class="stack-v" style="gap:12px">${plate(v.plate)}<div><h1>${esc(vname(v))}</h1>
  <p class="mute">${[v.series&&'Baureihe '+esc(v.series),v.year&&'Bj. '+esc(v.year),v.engineCode&&esc(v.engineCode),v.km!==''&&v.km!=null&&fkm(v.km)].filter(Boolean).join(' · ')}</p>
  ${c?`<p><b>${esc(c.name)}</b>${c.phone?` · <a href="tel:${esc(c.phone)}">${esc(c.phone)}</a>`:''}${c.email?` · <span class="mute">${esc(c.email)}</span>`:''}</p>`:''}</div>
  <div class="row">${has('werkstatt')?`<button class="btn" data-act="visitnew" data-id="${esc(v.id)}">${ic('doc')}Arbeit</button>`:''}<button class="btn pri" data-act="auftragnew" data-id="${esc(v.id)}">${ic('doc')}Auftrag</button><button class="btn" data-act="meas" data-id="${esc(v.id)}">${ic('gauge')}Reifen & km</button><button class="btn" data-act="tirelabel" data-id="${esc(v.id)}">${ic('cam')}Reifenaufkleber</button><button class="btn" data-act="notenew" data-id="${esc(v.id)}">${ic('cam')}Bemerkung</button>${S.sample?`<button class="btn" data-act="ai" data-id="${esc(v.id)}">${ic('ai')}KI fragen</button>`:''}<button class="btn ghost" data-act="vehedit" data-id="${esc(v.id)}">${ic('edit')}Bearbeiten</button></div></div>${isM()?`<div class="mfbox">${autoBild(v)}${mfBtn(v)}</div>`:CAR}</section>
  ${notesCard(v)}
  ${v.nextHint?`<div class="card hint"><b>Hinweis für diesen Besuch</b><p style="white-space:pre-wrap">${esc(v.nextHint)}</p></div>`:''}
  ${reportPanel(v)}
  <div class="tabs" role="tablist">${TT.map(t=>`<button class="${S.tab===t[0]?'on':''}" data-act="tab" data-t="${t[0]}">${t[1]}</button>`).join('')}</div>
  <section class="card">${panel(v)}</section></div>`};
function notesOf(id){return D.notes.filter(x=>x.vehicleId===id).sort((a,b)=>String(b.date||'').localeCompare(String(a.date||''))||String(b.createdAt||'').localeCompare(String(a.createdAt||'')))}
function noteItem(x){return `<div class="li" style="align-items:flex-start"><div class="grow"><div class="mute small">${fd(x.date)}${x.createdBy?' · '+esc(x.createdBy):''}</div><p style="white-space:pre-wrap;margin:.2em 0">${esc(x.text||'(Foto)')}</p>${(x.photos||[]).length?`<div class="thumbs">${x.photos.map(p=>`<button data-act="photo" data-id="${esc(p.id)}"><img data-ph="${esc(p.id)}" alt="Foto zur Bemerkung"></button>`).join('')}</div>`:''}</div><div class="row" style="flex:none">${x.done?'':`<button class="btn sm" data-act="notedone" data-id="${esc(x.id)}">Erledigt</button>`}<button class="icb" data-act="noteedit" data-id="${esc(x.id)}" aria-label="Bearbeiten">${ic('edit')}</button></div></div>`}
function notesCard(v){const l=notesOf(v.id);const open=l.filter(x=>!x.done),done=l.filter(x=>x.done);if(!l.length)return '';
  return `<div class="card hint"><div class="row between"><h3>Bemerkungen</h3><button class="btn sm" data-act="notenew" data-id="${esc(v.id)}">${ic('plus')}Neu</button></div>${open.map(noteItem).join('')||'<p class="mute small">Keine offenen Bemerkungen.</p>'}${done.length?`<details><summary>Erledigt (${done.length})</summary>${done.map(noteItem).join('')}</details>`:''}</div>`}
const WHEELS=[['VL','vorne links'],['VR','vorne rechts'],['HL','hinten links'],['HR','hinten rechts']];
function lastMeasure(v){return visitsOf(v.id).find(x=>x.measures&&(Object.values(x.measures.druck||{}).some(y=>y!=='')||Object.values(x.measures.profil||{}).some(y=>y!=='')))}
function measGrid(ms){if(!ms)return '';const cell=(k,w)=>{const val=ms[k]?.[w];if(val===''||val==null)return '–';const num=Number(val);const cls=k==='profil'?(num<1.6?'b-red':num<3?'b-warn':''):'';return `<b class="${cls?'tc '+cls:''}">${esc(String(val).replace('.',','))}</b>`};
  return `<table class="mt"><thead><tr><th></th>${WHEELS.map(w=>`<th>${w[0]}</th>`).join('')}</tr></thead><tbody>${ms.druck&&Object.values(ms.druck).some(y=>y!=='')?`<tr><td class="mute">Druck bar</td>${WHEELS.map(w=>`<td>${cell('druck',w[0])}</td>`).join('')}</tr>`:''}${ms.profil&&Object.values(ms.profil).some(y=>y!=='')?`<tr><td class="mute">Profil mm</td>${WHEELS.map(w=>`<td>${cell('profil',w[0])}</td>`).join('')}</tr>`:''}</tbody></table>${ms.season?`<p class="small mute">${esc(ms.season)}${ms.spare?' · Reserve '+esc(String(ms.spare).replace('.',','))+' bar':''}</p>`:''}`}
function overview(v){const d=remOf(v.id).map(r=>({r,v,d:due(r)})).filter(x=>x.d.st==='over'||x.d.st==='soon');const wk=weakFor(v).filter(w=>w.relevance==='hoch').slice(0,3);const cand=candidates(v).ok.length;
  const log=[...(v.kmLog||[])].sort((a,b)=>String(b.date).localeCompare(String(a.date))).slice(0,6);
  const lm=lastMeasure(v);
  return `<div class="stack-v">${tireCard(v)}${lm?`<div class="c2"><div class="row between"><b>Reifen (${fd(lm.date)})</b><button class="btn sm ghost" data-act="meas" data-id="${esc(v.id)}">Neu messen</button></div>${measGrid(lm.measures)}</div>`:''}<div class="kv">${VFX().slice(1).filter(f=>f[0]!=='land').map(([k])=>`<div><span>${L[k]}</span><b>${k==='km'?fkm(v[k]):k==='ez'?fd(v[k]):k==='power'&&v.power?esc(v.power)+' kW / '+Math.round(v.power*1.35962)+' PS':esc(v[k]||'–')}</b></div>`).join('')}</div>
  ${cand&&has('technik')?`<div class="c2 row between"><span>${cand} geprüfte Werte von baugleichen Fahrzeugen verfügbar.</span><button class="btn sm" data-act="tab" data-t="technik">Ansehen</button></div>`:''}
  ${d.length&&has('werkstatt')?`<div><h3>Fällig</h3>${d.map(remRow).join('')}</div>`:''}
  ${wk.length&&has('schwach')?`<div><h3>Wichtige Schwachstellen</h3>${wk.map(w=>`<div class="li"><span class="badge ${w.status==='bestaetigt'?'b-ok':'b-warn'}">${w.status==='bestaetigt'?'bestätigt':'unbestätigt'}</span><b class="grow">${esc(w.title)}</b></div>`).join('')}</div>`:''}
  <div><h3>Kilometerstände</h3>${log.length?`<table><tbody>${log.map(l=>`<tr><td>${fd(l.date)}</td><td class="v" style="text-align:right">${fkm(l.km)}</td></tr>`).join('')}</tbody></table>`:empty('Noch keine Kilometerstände erfasst.')}</div></div>`}
function timeline(v){const vs=visitsOf(v.id);
  return `<div class="row between"><h2>Fahrzeughistorie</h2>${has('werkstatt')?`<button class="btn sm pri" data-act="visitnew" data-id="${esc(v.id)}">${ic('plus')}Eintrag</button>`:`<button class="btn sm pri" data-act="auftragnew" data-id="${esc(v.id)}">${ic('plus')}Auftrag</button>`}</div>
  ${vs.length?`<div style="margin-top:12px">${WTLEG}</div><div class="tl" style="margin-top:16px">${vs.map((x,i)=>{const cl=x.checklist;const ok=cl?cl.items.filter(t=>t.res==='ok').length:0,bad=cl?cl.items.filter(t=>t.res==='bad'):[];const ph=[...(x.before||[]).map(p=>({...p,l:'vorher'})),...(x.after||[]).map(p=>({...p,l:'nachher'})),...(x.photos||[]).map(p=>({...p,l:p.label||'Foto'}))];
    return `<div class="tli c2${i?'':' first'}${wtCls(x)}"><div class="row between"><b>${fd(x.date)} · ${fkm(x.km)}${x.type==='auftrag'?` <span class="badge ${x.status==='offen'?'b-warn':'b-ok'}">${x.status==='offen'?'Auftrag offen':'Auftrag erledigt'}</span>`:''}</b><div class="row"><button class="icb" data-act="visitedit" data-id="${esc(x.id)}" aria-label="Bearbeiten">${ic('edit')}</button></div></div>
    ${x.createdBy?`<div class="mute small">${dot(x.createdBy)} von ${esc(whoTxt(x))}${x.updatedBy&&x.updatedBy!==x.createdBy?' · bearbeitet von '+esc(x.updatedBy):''}</div>`:''}<p style="white-space:pre-wrap">${esc(x.work)}</p>${timesHTML(x)}${x.type==='auftrag'?`<div class="row" style="gap:6px">${x.status==='erledigt'?reopenBtn(x):timerCtl(x)}</div>`:''}${x.measures?measGrid(x.measures):''}
    ${lines(x.parts).length?`<div class="small mute">Ersatzteile</div><ul>${lines(x.parts).map(p=>`<li>${esc(p)}</li>`).join('')}</ul>`:''}
    ${cl?`<p class="small"><span class="badge b-info">${esc(cl.name)}</span> ${ok} i.O.${bad.length?` · <span style="color:var(--red)">${bad.length} n.i.O.: ${esc(bad.map(b=>b.t+(b.v?' ('+b.v+')':'')).join(', '))}</span>`:''}</p>`:''}
    ${x.defects?`<p class="small"><span class="badge b-red">Mängel</span> ${esc(x.defects)}</p>`:''}
    ${x.custNote?`<p class="small" style="white-space:pre-wrap"><span class="mute">${x.type==='auftrag'?'Bemerkung':'Kunde'}:</span> ${esc(x.custNote)}</p>`:''}${x.notes?`<p class="small"><span class="mute">Notiz:</span> ${esc(x.notes)}</p>`:''}
    ${ph.length?`<div class="thumbs">${ph.map(p=>`<button data-act="photo" data-id="${esc(p.id)}"><img data-ph="${esc(p.id)}" alt="Foto ${p.l}"><small>${p.l}</small></button>`).join('')}</div>`:''}</div>`}).join('')}
    <div class="tli"><span class="mute small">${fd(v.createdAt)} · Akte angelegt${v.createdBy?' von '+esc(v.createdBy):''}</span></div></div>`:`<div style="margin-top:12px">${empty('Noch keine Einträge. Tippe auf „Eintrag“, um die erste Arbeit zu dokumentieren.')}</div>`}`}
function techPanel(v){const t=techOf(v.id);const {ok,blocked}=candidates(v);const g={};t.forEach(e=>(g[e.cat]=g[e.cat]||[]).push(e));
  return `<div class="row between"><h2>Technische Daten</h2><button class="btn sm pri" data-act="techadd" data-id="${esc(v.id)}">${ic('plus')}Wert</button></div>
  ${t.length?Object.keys(g).sort().map(c=>`<h3 style="margin-top:18px">${esc(c)}</h3><table class="stack"><thead><tr><th>Bezeichnung</th><th>Wert</th><th>Status</th><th>Quelle</th><th></th></tr></thead><tbody>${g[c].map(e=>`<tr><td>${esc(e.name)}${e.note?`<div class="mute small">${esc(e.note)}</div>`:''}</td><td class="v">${esc(e.value)} ${esc(e.unit||'')}</td><td><span class="badge ${STAT[e.status]?.[1]||'b-mute'}">${STAT[e.status]?.[0]||'?'}</span></td><td class="small mute">${esc(e.source||'keine Quelle')}</td><td><div class="row">${e.status!=='geprueft'?`<button class="btn sm" data-act="techok" data-id="${esc(e.id)}">Geprüft</button>`:''}<button class="icb" data-act="techedit" data-id="${esc(e.id)}" aria-label="Bearbeiten">${ic('edit')}</button></div></td></tr>`).join('')}</tbody></table>`).join('')
  :`<div style="margin-top:12px">${empty('Für dieses Fahrzeug sind noch keine verlässlichen technischen Daten hinterlegt. Trage Werte aus den Herstellerunterlagen ein und markiere sie als geprüft – dann stehen sie bei baugleichen Fahrzeugen automatisch bereit.')}</div>`}
  ${ok.length?`<div class="c2" style="margin-top:18px"><div class="row between"><h3>Von baugleichen Fahrzeugen (${ok.length})</h3><button class="btn sm pri" data-act="techtakeall" data-id="${esc(v.id)}">Alle übernehmen</button></div><p class="mute small">Hersteller, Baureihe, Motor, Baujahr (±1) und für den jeweiligen Wert relevante Merkmale stimmen überein. Nur dort geprüfte Werte.</p>${ok.map((x,i)=>`<div class="li"><div class="grow"><b>${esc(x.e.cat)}: ${esc(x.e.name)}</b> <span class="v" style="color:var(--m1);font-weight:700">${esc(x.e.value)} ${esc(x.e.unit||'')}</span><div class="mute small">von ${esc(x.w.plate)} · ${esc(vname(x.w))}</div></div><button class="btn sm" data-act="techtake" data-id="${esc(v.id)}" data-i="${i}">Übernehmen</button></div>`).join('')}</div>`:''}
  ${blocked.length?`<details style="margin-top:12px"><summary>${blocked.length} Werte ähnlicher Fahrzeuge wurden bewusst nicht übernommen</summary>${blocked.slice(0,30).map(x=>`<div class="li small"><div class="grow">${esc(x.e.cat)}: ${esc(x.e.name)} von ${esc(x.w.plate)}<div class="mute">${x.m.diff.length?'Abweichend: '+esc(x.m.diff.join(', ')):''}${x.m.diff.length&&x.m.miss.length?' · ':''}${x.m.miss.length?'Fehlt zum Abgleich: '+esc(x.m.miss.join(', ')):''}</div></div></div>`).join('')}</details>`:''}`}
function weakCard(w,actions=true){const st=w.status==='bestaetigt';return `<div class="c2 wk ${esc(w.relevance||'')}" style="margin-top:12px"><div class="row between"><h3>${esc(w.title)}</h3><div class="row"><span class="badge ${REL[w.relevance]||'b-mute'}">Relevanz ${esc(w.relevance||'?')}</span><span class="badge ${st?'b-ok':'b-warn'}">${st?'bestätigt':'unbestätigt'}</span>${w.origin==='ki'?'<span class="badge b-info">KI-Vorschlag</span>':''}</div></div>
  <p class="mute small">${esc([w.cat,w.make,w.series||w.model,w.engineCode,(w.yearFrom||w.yearTo)?`Bj. ${w.yearFrom||'?'}–${w.yearTo||'?'}`:''].filter(Boolean).join(' · '))}</p>
  <p style="white-space:pre-wrap">${esc(w.desc)}</p>
  <details><summary>Details, Prüfung & Reparatur</summary><dl>${[['Typische Symptome',w.symptoms],['Betroffene Motorisierungen',w.engines],['Bekannte Ursachen',w.causes],['Prüfmöglichkeiten',w.checks],['Mögliche Reparatur',w.repairs],['Quelle',w.source||'keine Quelle angegeben']].map(([a,b])=>`<dt>${a}</dt><dd>${esc(b||'–')}</dd>`).join('')}</dl></details>
  ${actions?`<div class="row" style="margin-top:8px">${st?'':`<button class="btn sm" data-act="weakok" data-id="${esc(w.id)}">Als bestätigt markieren</button>`}<button class="btn sm ghost" data-act="weakedit" data-id="${esc(w.id)}">${ic('edit')}Bearbeiten</button></div>`:''}</div>`}
function weakPanel(v){const l=weakFor(v);const ai=S.weakAI[v.id];
  return `<div class="row between"><h2>Fahrzeug-Schwachstellen</h2><div class="row"><button class="btn sm pri" data-act="weakadd" data-id="${esc(v.id)}">${ic('plus')}Eigene</button>${S.sample?`<button class="btn sm" data-act="weakai" data-id="${esc(v.id)}">${ic('ai')}KI-Recherche</button>`:''}</div></div>
  <p class="mute small">Automatisch geladen nach Hersteller, Baureihe/Modell, Motorcode und Baujahr. KI-Vorschläge bleiben „unbestätigt“, bis du sie selbst geprüft hast.</p>
  ${l.length?l.map(w=>weakCard(w)).join(''):`<div style="margin-top:12px">${empty('Für diese Konfiguration sind noch keine Schwachstellen in deiner Datenbank. Trage eigene Erfahrungen ein oder starte eine KI-Recherche.')}</div>`}
  ${ai?`<div class="c2" style="margin-top:18px;border-color:var(--blue)"><div class="row between"><h3>KI-Vorschläge – nicht verifiziert</h3><div class="row">${ai.length?`<button class="btn sm" data-act="weaksaveall" data-id="${esc(v.id)}">Alle als unbestätigt speichern</button>`:''}<button class="btn sm ghost" data-act="weakdrop" data-id="${esc(v.id)}">Verwerfen</button></div></div>
    ${ai.length?ai.map((w,i)=>weakCard(w,false)+`<div class="row" style="margin-top:6px"><button class="btn sm" data-act="weaksave" data-id="${esc(v.id)}" data-i="${i}">Speichern (unbestätigt)</button></div>`).join(''):'<p>Die KI hat keine gesicherten Schwachstellen für diese Konfiguration genannt.</p>'}</div>`:''}`}
function remPanel(v){const l=remOf(v.id).map(r=>({r,v,d:due(r)})).sort((a,b)=>({over:0,soon:1,ok:2,none:3})[a.d.st]-({over:0,soon:1,ok:2,none:3})[b.d.st]);
  return `<div class="row between"><h2>Wartung & Erinnerungen</h2><button class="btn sm pri" data-act="remadd" data-id="${esc(v.id)}">${ic('plus')}Erinnerung</button></div>
  <p class="mute small">Fällig nach Datum und/oder Kilometerstand. Intervalle bitte laut Herstellervorgabe eintragen.</p>
  ${l.length?l.map(x=>`<div class="li"><div class="grow"><b>${esc(x.r.title)}</b> <span class="badge ${DST[x.d.st][1]}">${DST[x.d.st][0]}</span><div class="mute small">${esc(dueText(x.d))}</div>${x.r.note?`<div class="small">${esc(x.r.note)}</div>`:''}</div><div class="row"><button class="btn sm" data-act="remdone" data-id="${esc(x.r.id)}">Erledigt</button><button class="icb" data-act="remedit" data-id="${esc(x.r.id)}" aria-label="Bearbeiten">${ic('edit')}</button></div></div>`).join('')
  :`<div class="chips" style="margin-top:12px">${REMP.map(p=>`<button class="btn sm ghost" data-act="remadd" data-id="${esc(v.id)}" data-p="${esc(p)}">${ic('plus')}${esc(p)}</button>`).join('')}</div>`}`}
function photoPanel(v){const all=[...(v.photos||[]).map(p=>({...p})),...notesOf(v.id).flatMap(x=>(x.photos||[]).map(p=>({...p,label:'Bemerkung',date:x.date}))),...visitsOf(v.id).flatMap(x=>[...(x.before||[]).map(p=>({...p,label:'vorher',date:x.date})),...(x.after||[]).map(p=>({...p,label:'nachher',date:x.date})),...(x.photos||[]).map(p=>({...p,label:p.label||'Messung',date:x.date}))])];
  return `<div class="row between"><h2>Fotos</h2><div class="row"><button class="btn sm pri" data-act="pcam" data-id="${esc(v.id)}">${ic('cam')}Kamera</button><button class="btn sm" data-act="pgal" data-id="${esc(v.id)}">Galerie</button></div></div>
  ${all.length?`<div class="thumbs" style="margin-top:12px">${all.map(p=>`<button data-act="photo" data-id="${esc(p.id)}"><img data-ph="${esc(p.id)}" alt="${esc(p.label||'Foto')}"><small>${esc(p.label||'')} ${fd(p.date)}</small></button>`).join('')}</div>`:`<div style="margin-top:12px">${empty('Noch keine Fotos.')}</div>`}`}
const vehView=(title,fn)=>()=>{const v=veh(S.cur);return `<div class="stack-v"><h1>${title}</h1><div class="card">${picker()}</div>${v?`<a href="#akte-${esc(v.id)}" data-gotab="uebersicht" class="row" style="text-decoration:none">${plate(v.plate,1)}<span>${esc(vname(v))} – Akte öffnen</span></a>`:''}${fn(v)}</div>`};
V.historie=vehView('Fahrzeughistorie',v=>{if(v)return `<section class="card">${timeline(v)}</section>`;const r=[...D.visits].sort((a,b)=>String(b.date).localeCompare(String(a.date))).slice(0,25);
  return `<section class="card"><h2>Letzte Werkstattbesuche</h2>${WTLEG}${r.length?r.map(x=>{const w=veh(x.vehicleId);return w?`<a class="li${wtCls(x)}" href="#akte-${esc(w.id)}" data-gotab="historie">${plate(w.plate,1)}<div class="grow"><b>${fd(x.date)} · ${fkm(x.km)}</b><div class="mute small">${esc(String(x.work||'').slice(0,120))}</div></div></a>`:''}).join(''):empty('Noch keine Besuche dokumentiert.')}</section>`});
V.schwachstellen=vehView('Fahrzeug-Schwachstellen',v=>v?`<section class="card">${weakPanel(v)}</section>`:`<section class="card"><h2>Alle Einträge (${D.weak.length})</h2>${D.weak.length?[...D.weak].sort((a,b)=>String(a.make+a.series).localeCompare(String(b.make+b.series))).map(w=>weakCard(w)).join(''):empty('Die Schwachstellen-Datenbank ist noch leer. Wähle ein Fahrzeug, um Einträge anzulegen.')}</section>`);
V.technik=vehView('Technische Datenbank',v=>v?`<section class="card">${techPanel(v)}</section>`:`<section class="card"><div class="fgrid"><label class="f">Kategorie<select data-chg="tcat"><option value="">Alle</option>${Object.keys(CATS).map(c=>`<option${S.tcat===c?' selected':''}>${esc(c)}</option>`).join('')}</select></label><label class="f">Fahrzeug / Wert filtern<input type="search" data-inp="tflt" value="${esc(S.tflt||'')}" placeholder="z. B. F30, N47, Reifendruck"></label></div><div id="tlist" style="margin-top:14px">${tlist()}</div></section>`);
function tlist(){const q=n(S.tflt);const l=D.tech.filter(e=>(!S.tcat||e.cat===S.tcat)).map(e=>({e,w:veh(e.vehicleId)})).filter(x=>x.w&&(!q||n([x.w.make,x.w.model,x.w.series,x.w.engineCode,x.w.engine,x.e.cat,x.e.name].join(' ')).includes(q)));
  if(!l.length)return empty(D.tech.length?'Keine passenden Werte.':'Noch keine technischen Werte gespeichert. Wähle oben ein Fahrzeug und trage geprüfte Werte ein.');
  const g={};l.forEach(x=>{const k=[x.w.make,x.w.series,x.w.engineCode||x.w.engine].filter(Boolean).join(' · ')||'ohne Konfiguration';(g[k]=g[k]||[]).push(x)});
  return Object.keys(g).sort().map(k=>`<h3 style="margin-top:14px">${esc(k)}</h3><table class="stack"><thead><tr><th>Kategorie</th><th>Bezeichnung</th><th>Wert</th><th>Status</th><th>Fahrzeug</th></tr></thead><tbody>${g[k].map(x=>`<tr><td>${esc(x.e.cat)}</td><td>${esc(x.e.name)}</td><td class="v">${esc(x.e.value)} ${esc(x.e.unit||'')}</td><td><span class="badge ${STAT[x.e.status]?.[1]}">${STAT[x.e.status]?.[0]}</span></td><td><a href="#akte-${esc(x.w.id)}" data-gotab="technik">${esc(x.w.plate)}</a> <span class="mute small">Bj. ${esc(x.w.year||'?')}</span></td></tr>`).join('')}</tbody></table>`).join('')}
V.checklisten=()=>{const l=[...D.checklists].sort((a,b)=>(a.order??99)-(b.order??99)||String(a.name).localeCompare(String(b.name)));
  return `<div class="stack-v"><div class="row between"><h1>Werkstatt-Checklisten</h1><button class="btn pri" data-act="clnew">${ic('plus')}Neue Checkliste</button></div>
  ${l.length?`<div class="grid g2">${l.map(c=>`<div class="card stack-v" style="gap:10px"><div class="row between"><h2>${esc(c.name)}</h2><span class="mute small">${(c.items||[]).length} Punkte</span></div><p class="mute small">${esc((c.items||[]).slice(0,4).map(i=>i.t).join(' · '))}${(c.items||[]).length>4?' …':''}</p><div class="row"><button class="btn pri" data-act="clrun" data-id="${esc(c.id)}">Durchführen</button><button class="btn ghost" data-act="cledit" data-id="${esc(c.id)}">${ic('edit')}Bearbeiten</button></div></div>`).join('')}</div>`
  :`<div class="card">${empty('Noch keine Checklisten vorhanden.')}<button class="btn" style="margin-top:12px" data-act="cldefaults">Standard-Checklisten anlegen</button></div>`}</div>`};
V.arbeit=()=>{const v=veh(S.cur);const rec=[...D.vehicles].sort((a,b)=>String(b.updatedAt||'').localeCompare(String(a.updatedAt||''))).slice(0,8);
  return `<div class="stack-v"><h1>Arbeiten dokumentieren</h1><div class="card stack-v">${picker()}${v?`<button class="bigcam" data-act="visitnew" data-id="${esc(v.id)}">${ic('doc')}<span>Neuer Eintrag für ${esc(v.plate)}</span></button>`:'<p class="mute">Wähle ein Fahrzeug oder tippe unten auf ein zuletzt bearbeitetes.</p>'}</div>
  <div class="card"><h2>Zuletzt bearbeitet</h2>${rec.length?rec.map(w=>`<div class="li">${plate(w.plate,1)}<div class="grow">${esc(vname(w))}</div><button class="btn sm pri" data-act="visitnew" data-id="${esc(w.id)}">Eintrag</button></div>`).join(''):empty('Noch keine Fahrzeuge.')}</div></div>`};
V.wartung=()=>{const all=allDue();const f=S.wf||'faellig';const l=f==='faellig'?all.filter(x=>x.d.st==='over'||x.d.st==='soon'):all;
  return `<div class="stack-v"><h1>Wartung & Erinnerungen</h1><div class="tabs"><button class="${f==='faellig'?'on':''}" data-act="wf" data-t="faellig">Fällig (${all.filter(x=>x.d.st==='over'||x.d.st==='soon').length})</button><button class="${f==='alle'?'on':''}" data-act="wf" data-t="alle">Alle (${all.length})</button></div>
  <div class="card">${l.length?l.map(remRow).join(''):empty(f==='faellig'?'Nichts fällig.':'Noch keine Erinnerungen. Lege sie in der Fahrzeugakte unter „Wartung“ an.')}</div>
  <div class="card stack-v">${picker()}${veh(S.cur)?`<button class="btn pri" data-act="remadd" data-id="${esc(S.cur)}">${ic('plus')}Erinnerung für ${esc(veh(S.cur).plate)}</button>`:''}</div></div>`};
V.suche=()=>`<div class="stack-v"><h1>Suche</h1><input type="search" id="sq" data-inp="sq" value="${esc(S.q)}" placeholder="Kennzeichen, Kunde, Hersteller, Modell, Motor, Baureihe, FIN" style="font-size:20px;min-height:56px"><div class="card" id="sres">${sres()}</div></div>`;
function sres(){const q=n(S.q);if(!q)return `<p class="mute">Tippe los – Ergebnisse erscheinen sofort.</p>`;const qk=nk(S.q);const F=[['plate','Kennzeichen'],['make','Hersteller'],['model','Modell'],['engine','Motorisierung'],['engineCode','Motorcode'],['series','Baureihe'],['vin','FIN']];
  const hits=[];for(const v of D.vehicles){const c=custOf(v);const why=[];for(const [k,l] of F)if(v[k]&&(n(v[k]).includes(q)||nk(v[k]).includes(qk)))why.push(l);if(c&&(n(c.name).includes(q)||nk(c.phone).includes(qk)))why.push('Kunde');if(why.length)hits.push({v,why,s:why.includes('Kennzeichen')?0:1})}
  hits.sort((a,b)=>a.s-b.s);const cs=D.customers.filter(c=>n(c.name).includes(q)&&!D.vehicles.some(v=>v.customerId===c.id));
  return (hits.length?hits.slice(0,50).map(h=>vRow(h.v,' · Treffer: '+esc(h.why.join(', ')))).join(''):'')+cs.map(c=>`<div class="li"><b class="grow">${esc(c.name)}</b><span class="mute small">Kunde ohne Fahrzeug</span></div>`).join('')||empty('Keine Treffer.')}
V.einstellungen=()=>{const key=kiKey();
  const u=me()||{};const pe=Object.entries(LS.get('wa-peers',{})).sort((a,b)=>b[1].localeCompare(a[1]));
  return `<div class="stack-v"><h1>Einstellungen</h1>
  ${geoCard()}
  <div class="card stack-v"><h2>Design</h2><div class="dsel">${[['m','M Motorsport','pvm'],['klassisch','Klassisch','pvk']].map(([k,l,c])=>`<button data-act="design" data-k="${k}" class="${isM()===(k==='m')?'on':''}" aria-pressed="${isM()===(k==='m')}"><span class="pv ${c}"></span><span>${l}</span><small>${isM()===(k==='m')?'✓ aktiv':'antippen'}</small></button>`).join('')}</div><p class="mute small">Ändert nur das Aussehen. Deine Daten bleiben gleich, du kannst jederzeit wechseln.</p></div>
  ${garageCard()}
  <div class="card stack-v"><h2>Profil</h2><div class="fgrid"><label class="f">Vorname<input id="pFirst" value="${esc(u.first||'')}"></label><label class="f">Nachname<input id="pLast" value="${esc(u.last||'')}"></label></div>
  <p class="mute small">Dein Name steht unter allen Einträgen, die du anlegst oder bearbeitest.</p>
  <h3>Services</h3><div class="row"><button class="btn sm" data-act="pmode" data-m="full">Vollversion</button><button class="btn sm" data-act="pmode" data-m="tire">Nur Reifendienst</button></div>
  <div class="chks" id="pMods">${modChecks(u.mods||FULL)}</div><p class="mute small">${CORE} Ausgeblendete Bereiche werden nicht gelöscht – sie sind nur nicht zu sehen.</p>
  <div><button class="btn pri" data-act="psave">Profil speichern</button></div></div>
  <div class="card stack-v"><h2>Team & Farben</h2><p class="mute small">Kollegen und Lehrlinge, die du bei Aufträgen ankreuzen kannst. Die Farbe zeigt, wer einen Auftrag angelegt hat. Punkt antippen = Farbe wechseln.</p>
  <div>${[{name:meName(),me:1},...team().filter(t=>n(t.name)!==n(meName()))].map(t=>`<div class="li"><button class="icb" data-act="tcol" data-n="${t.me?'':esc(t.name)}" style="color:${colorOf(t.name)};font-size:26px" aria-label="Farbe wechseln">●</button><b class="grow">${esc(t.name)}${t.me?' <span class="mute small">(du)</span>':''}</b>${t.me?'':`<button class="icb" data-act="tdel" data-n="${esc(t.name)}" aria-label="Entfernen">✕</button>`}</div>`).join('')}</div>
  <div class="row" style="flex-wrap:nowrap"><input id="tName" placeholder="Name, z. B. Basti" data-enter="tadd" style="flex:1"><button class="btn" data-act="tadd">${ic('plus')}Hinzufügen</button></div></div>
  <div class="card stack-v"><h2>Abgleich mit Kollegen</h2><p>Arbeitet ein Kollege auch mit Kleinwerk, gleicht ihr eure Daten ohne Cloud ab: Abgleich-Datei senden (z. B. per WhatsApp oder Quick Share), der Kollege spielt sie ein und schickt dir seine zurück. Neue Fahrzeuge, Kunden und Aufträge kommen dazu, fehlende Angaben werden ergänzt. Jeder Eintrag behält den Namen dessen, der ihn gemacht hat.</p>
  ${pe.length?`<p class="mute small">Zuletzt abgeglichen: ${pe.map(([k,t])=>esc(k)+' ('+fd(t)+')').join(', ')}</p>`:''}
  <div class="row"><button class="btn pri" data-act="syncsend">Abgleich-Datei senden</button><label class="btn" for="syIn">Abgleich-Datei einspielen</label><input type="file" id="syIn" accept=".zip,application/zip" hidden data-chg="syncin"></div>
  <p class="mute small">Gelöschte Einträge werden nicht mit abgeglichen. Die Datei enthält Kundendaten – nur an Kollegen schicken.</p></div>
  <div class="card stack-v"><h2>Werkstatt</h2><label class="f">Name der Werkstatt<input id="setName" value="${esc(S.wname||'')}" placeholder="z. B. Kfz-Technik Muster"></label><div><button class="btn pri" data-act="setsave">Speichern</button></div></div>
  <div class="card stack-v"><h2>Datensicherung</h2><p>Alle Daten und Fotos liegen <b>nur auf diesem Gerät</b>. Wird die App gelöscht oder geht das Handy kaputt, sind sie ohne Sicherung weg. Erstelle regelmäßig eine Sicherung und lege sie z. B. in Google Drive oder auf einen USB-Stick. Mit derselben Datei überträgst du die Daten auch aufs Tablet.</p>
  <p class="mute small">Letzte Sicherung: ${LS.get('wa-lastbackup',0)?new Date(LS.get('wa-lastbackup',0)).toLocaleString('de-DE'):'noch nie'} · <span id="stUse">Speicher wird ermittelt …</span></p>
  <div class="row"><button class="btn pri" data-act="backup">Sicherung erstellen</button><label class="btn" for="rsIn">Sicherung einspielen</label><input type="file" id="rsIn" accept=".zip,application/zip" hidden data-chg="restore"></div></div>
  <div class="card stack-v"><h2>Handy-KI</h2><p>Dein Handy hat eine kleine KI von Google eingebaut (Gemini Nano). Sie läuft nur auf dem Gerät – <b>kostenlos, ohne Internet, keine Daten verlassen das Handy</b>. Die App nutzt sie als Zusatz: Sie ergänzt beim „Auftrag ansagen“, was die normale Erkennung nicht verstanden hat, und versucht, den Auftragszettel auf dem Foto zu lesen. Sie ist klein und kann sich verlesen – darum immer kurz prüfen.</p>
  <div class="row"><span class="badge ${({ok:'b-ok',loading:'b-warn'})[S.nanoSt]||'b-mute'}">${({ok:'bereit',loading:'wird vom Handy geladen …',dl:'wird geladen …',no:NANO()?'auf diesem Gerät nicht verfügbar':'aus'})[S.nanoSt]||'wird geprüft …'}</span><label class="row small" style="gap:8px"><input type="checkbox" data-chg="nanotog"${LS.get('wa-nano',true)?' checked':''}> benutzen</label><button class="btn sm" data-act="nanotest">Prüfen</button></div></div>
  ${has('ki')?'':'<template>'}<div class="card stack-v"><h2>KI (optional)</h2><p>Ohne KI liest die App Kennzeichen, Fahrzeugschein und Messwerte direkt auf dem Handy aus – kostenlos und ohne Internet. Mit KI wird das Auslesen deutlich genauer (auch Zeigerinstrumente), und es gibt den Werkstattassistenten und die Schwachstellen-Recherche. Dafür brauchst du einen eigenen API-Schlüssel von Anthropic (console.anthropic.com, kostenpflichtig pro Anfrage). Beim Auslesen werden nur die Fotos bzw. Fahrzeugdaten geschickt, nie Kundenname, Telefon oder E-Mail.</p>
  <label class="f">Anthropic-API-Schlüssel<input type="password" id="kiKey" value="${esc(key)}" placeholder="sk-ant-…" autocomplete="off"></label>
  <div class="row"><button class="btn pri" data-act="kisave">Speichern</button>${key?'<button class="btn" data-act="kitest">Testen</button><button class="btn danger" data-act="kidel">Entfernen</button>':''}<span class="badge ${S.kiReady?'b-ok':'b-mute'}">${S.kiReady?'KI an':'KI aus'}</span></div></div>${has('ki')?'':'</template>'}
  <div class="card"><h2>Datenschutz (DSGVO)</h2><ul><li>Kundendaten, Fahrzeugakten und Fotos werden ausschließlich lokal in der App auf diesem Gerät gespeichert – ohne Cloud und ohne Server.</li><li>Der Standort wird nur genutzt, wenn du „Probefahrten erkennen“ einschaltest, und nur während ein Auftrag läuft. Er verlässt das Gerät nicht.</li><li>Fotos aus der App landen nicht in der Galerie des Handys.</li><li>Kennzeichen werden nicht in externen Halter-Datenbanken abgefragt.</li><li>Die Sicherungsdatei enthält alle Kundendaten: sicher aufbewahren und nicht weitergeben.</li><li>Auskunft: Sicherung erstellen. Löschung: in der Fahrzeugakte unter „Bearbeiten“ bzw. beim Kunden.</li></ul></div>
  <div class="card row between"><div><h2>App-Version</h2><p class="mute small">${esc(APPV)} · ${D.vehicles.length} Fahrzeuge · ${D.customers.length} Kunden · ${D.visits.length} Einträge · ${D.notes.length} Bemerkungen</p></div><button class="btn" data-act="updcheck">Nach Updates suchen</button></div></div>`};

/* ---------- Formulare ---------- */
function vehForm(id,pre={},marks=[],note=''){const v=id?veh(id):pre;const c=id?custOf(v)||{}:{};S.m={type:'veh',id};
  const fld=([k,l,t,o])=>{const val=v?.[k]??'';if(t==='select')return `<label class="f">${l}<select name="${k}">${o.map(x=>`<option${x===val?' selected':''}>${esc(x)}</option>`).join('')}</select></label>`;
    return `<label class="f">${l}<input name="${k}" type="${t}" value="${esc(val)}" ${o?`placeholder="${esc(o)}"`:''}${k==='plate'?' autocapitalize="characters"':''}${t==='number'?' inputmode="numeric"':''}${marks.includes(k)?' class="ai"':''}></label>`};
  modal(id?'Fahrzeug bearbeiten':'Neue Fahrzeugakte',`<form id="vf" class="stack-v" onsubmit="return false">
  <div class="c2 stack-v" style="gap:10px"><span class="small">Fahrzeugschein fotografieren – Hersteller, Modell, Typ, Schlüsselnummern, FIN, Erstzulassung, Leistung, Hubraum, Kraftstoff und Reifen werden eingetragen.</span><button type="button" class="btn sm pri" data-act="scan">${ic('cam')}Fahrzeugschein scannen</button></div><div id="scanMsg">${note?`<div class="banner">${esc(note)}</div>`:''}</div>
  <h3>Fahrzeug</h3><div class="fgrid">${VFX().map(fld).join('')}</div>
  ${id?'<p class="mute small">Kennzeichen falsch? Einfach korrigieren – alle Aufträge ziehen mit um.</p>':''}
  <h3>Kunde</h3><div class="fgrid"><label class="f">Kundenname<input name="cname" value="${esc(c.name||'')}" list="custList" autocomplete="off"></label><label class="f">Telefon<input name="cphone" type="tel" value="${esc(c.phone||'')}"></label><label class="f">E-Mail<input name="cemail" type="email" value="${esc(c.email||'')}"></label></div>
  <datalist id="custList">${D.customers.map(x=>`<option value="${esc(x.name)}">`).join('')}</datalist>
  <label class="f">Hinweise für den nächsten Besuch<textarea name="nextHint">${esc(v?.nextHint||'')}</textarea></label>
  <div class="row"><button type="button" class="btn pri" data-act="vehsave">Speichern</button><button type="button" class="btn" data-act="close">Abbrechen</button>${id?`<button type="button" class="btn danger" data-act="vehdel" data-id="${esc(id)}">Akte löschen</button>`:''}</div></form>`)}
async function rekeyVeh(oldK,newK,v){const tgt=veh(newK);let merged=false;let nv={...v};
  if(tgt){merged=true;const t=clean(tgt);delete t.id;nv={...t};for(const [k,val] of Object.entries(v)){if(k==='photos'||k==='kmLog')continue;if((nv[k]==null||nv[k]==='')&&val!=null&&val!=='')nv[k]=val}nv.plate=v.plate;nv.photos=[...(t.photos||[]),...(v.photos||[])];nv.kmLog=[...(t.kmLog||[]),...(v.kmLog||[])];nv.updatedAt=now()}
  await put('vehicles',newK,nv);
  for(const c of COLS){if(c==='vehicles'||c==='customers')continue;for(const d of [...(D[c]||[])].filter(x=>x.vehicleId===oldK)){const ch={vehicleId:newK};if(d.order&&d.order.plate!=null)ch.order={...d.order,plate:v.plate};await upd(c,d.id,ch)}}
  await del('vehicles',oldK);return merged}
async function vehSave(){const fd=Object.fromEntries(new FormData($('#vf')));const plateV=String(fd.plate||'').trim().toUpperCase().replace(/\s+/g,' ');const isNew=!S.m.id;const key=isNew?pk(plateV):S.m.id;
  if(!key)throw new Error('Bitte ein Kennzeichen eingeben.');if(isNew&&veh(key))throw new Error('Für dieses Kennzeichen gibt es bereits eine Akte.');
  if(fd.year&&(fd.year<1900||fd.year>2100))throw new Error('Bitte ein gültiges Baujahr eingeben.');
  const old=isNew?{}:clean(veh(key));delete old.id;
  let cid=old.customerId||'';const cn=String(fd.cname||'').trim(),cp=String(fd.cphone||'').trim(),ce=String(fd.cemail||'').trim();
  if(cn||cp||ce){if(!cid){const ex=D.customers.find(c=>n(c.name)===n(cn)&&cn&&(!cp||!c.phone||nk(c.phone)===nk(cp)));cid=ex?.id||newId('customers')}
    const prev=D.customers.find(c=>c.id===cid)||{};const nd={name:cn||prev.name||'',phone:cp||prev.phone||'',email:ce||prev.email||''};
    if(nd.name!==prev.name||nd.phone!==prev.phone||nd.email!==prev.email)await put('customers',cid,{...nd,createdAt:prev.createdAt||now(),updatedAt:now()})}
  const v={...old};for(const [k] of VF){if(!(k in fd)){if(v[k]==null)v[k]='';continue}const raw=String(fd[k]??'').trim();v[k]=NUM.includes(k)?(raw===''?'':Number(raw)):raw}
  v.plate=plateV;v.customerId=cid;v.nextHint=String(fd.nextHint||'').trim();v.kmLog=[...(old.kmLog||[])];if(v.km!==''&&v.km!==old.km)v.kmLog.push({date:today(),km:v.km});
  if(!v.year&&v.ez)v.year=Number(v.ez.slice(0,4));v.photos=old.photos||[];v.createdAt=old.createdAt||now();v.updatedAt=now();
  if(isNew&&S.cap?.keep&&S.cap.blob){try{v.photos=[...v.photos,{id:await upload(S.cap.blob),kind:'foto',label:S.cap.kind==='schein'?'Fahrzeugschein':'Fahrzeugaufnahme',date:today()}]}catch(e){toast(e.message,true)}}
  if(S.m?.keepScan&&S.m.scanBlob){try{v.photos=[...v.photos,{id:await upload(S.m.scanBlob),kind:'foto',label:'Fahrzeugschein',date:today()}]}catch(e){toast(e.message,true)}}
  const nk2=pk(plateV);if(!isNew&&nk2&&nk2!==key){const r=await rekeyVeh(key,nk2,v);closeM();S.cur=nk2;S.tab='uebersicht';location.hash='akte-'+nk2;toast(r?'Kennzeichen geändert – mit der vorhandenen Akte '+plateV+' zusammengeführt':'Kennzeichen geändert');schedule();return}
  await put('vehicles',key,v);
  if(isNew){S.cap=null;const cand=!has('technik')?[]:candidates({...v,id:key}).ok;if(cand.length){const k=await takeOver({...v,id:key},cand);toast(`${k} technische Werte von baugleichen Fahrzeugen übernommen – bitte prüfen.`)}}
  closeM();S.cur=key;S.tab='uebersicht';location.hash='akte-'+key;toast('Fahrzeugakte gespeichert');schedule()}
function scan(btn){S.sw={shots:[null,null,null],urls:[],target:'veh'};swRender()}
async function scanApply(shots,blob){S.m.scanBlob=blob;S.m.keepScan=false;const msg=$('#scanMsg');msg.innerHTML=`<div class="banner"><span class="spin"></span>Fahrzeugschein wird gelesen …</div>`;
  try{const o=await readSchein(shots);const f=$('#vf');if(!f)return;let set=0;const diff=[];
    for(const [k,val] of Object.entries(o)){if(k==='src')continue;const el=f.elements[k];if(!el||el.readOnly)continue;
      if(!el.value){if(el.tagName==='SELECT'&&![...el.options].some(x=>x.value===String(val)))continue;el.value=String(val);el.classList.add('ai');set++}else if(nk(el.value)!==nk(val))diff.push(`${L[k]}: Schein „${val}“`)}
    msg.innerHTML=`<div class="banner">${set?`${set} Felder per ${esc(o.src)} eingetragen (gelb markiert) – bitte prüfen.`:'Keine neuen Felder erkannt – Foto gerade, scharf und ohne Spiegelung aufnehmen.'} Der Motorcode steht nicht im Fahrzeugschein.${diff.length?' Abweichungen zu deinen Eingaben: '+esc(diff.join('; ')):''}</div><div class="row" style="margin-top:8px"><button type="button" class="btn sm" data-act="scansave">Foto speichern</button><span class="mute small">Sonst wird das Foto nur zum Auslesen benutzt.</span></div>`}
  catch(e){msg.innerHTML=`<div class="banner err">${esc(e.message)}</div>`}}

function visitForm(vid,xid){const x=xid?D.visits.find(y=>y.id===xid):null;const v=veh(x?x.vehicleId:vid);if(!v)return toast('Bitte zuerst ein Fahrzeug wählen.',true);
  S.m={type:'visit',vid:v.id,xid,files:{before:[],after:[]}};const rems=remOf(v.id).filter(r=>r.everyMonths||r.everyKm);
  const ta=(k,l,ph='')=>`<label class="f full">${l}<textarea name="${k}" placeholder="${esc(ph)}">${esc(x?.[k]||'')}</textarea></label>`;
  modal(xid?'Eintrag bearbeiten':'Arbeit dokumentieren – '+v.plate,`<form id="wf" class="stack-v" onsubmit="return false"><div class="fgrid"><label class="f">Datum<input type="date" name="date" value="${esc(x?.date||today())}"></label><label class="f">Kilometerstand<input type="number" inputmode="numeric" name="km" value="${esc(x?.km??v.km??'')}"></label>
  ${ta('work','Durchgeführte Arbeiten *','z. B. Inspektion, Öl + Filter gewechselt')}${ta('parts','Verwendete Ersatzteile (eine Zeile pro Teil)','z. B. Ölfilter Mann HU 816 x')}${ta('defects','Festgestellte Mängel')}${ta('custNote','Kundenhinweise')}${ta('notes','Eigene Notizen')}
  <label class="f full">Hinweis für den nächsten Besuch<textarea name="nextHint">${esc(v.nextHint||'')}</textarea></label></div>
  <div class="grid g2">${['before','after'].map(k=>`<div class="c2"><div class="row between"><b>Fotos ${k==='before'?'vorher':'nachher'}</b><div class="row"><button type="button" class="btn sm" data-act="fcam" data-k="${k}">${ic('cam')}Foto</button><button type="button" class="btn sm ghost" data-act="fgal" data-k="${k}">Galerie</button></div></div><div class="thumbs" id="pv-${k}" style="margin-top:8px">${(x?.[k]||[]).map(p=>`<img data-ph="${esc(p.id)}" alt="">`).join('')}</div></div>`).join('')}</div>
  ${rems.length&&!xid?`<div class="c2"><b>Bei diesem Besuch erledigt</b>${rems.map(r=>`<label class="row" style="margin-top:8px"><input type="checkbox" name="rem" value="${esc(r.id)}"> ${esc(r.title)}</label>`).join('')}</div>`:''}
  <div class="row"><button type="button" class="btn pri" data-act="visitsave">Speichern</button><button type="button" class="btn" data-act="close">Abbrechen</button>${xid?`<button type="button" class="btn danger" data-act="visitdel" data-id="${esc(xid)}">Eintrag löschen</button>`:''}</div></form>`)}
async function visitSave(btn){const f=$('#wf');const fd=new FormData(f);const g=k=>String(fd.get(k)||'').trim();const m=S.m;const v=veh(m.vid);
  if(!g('work'))throw new Error('Bitte die durchgeführten Arbeiten eintragen.');if(!g('date'))throw new Error('Bitte ein Datum angeben.');
  const old=m.xid?clean(D.visits.find(y=>y.id===m.xid)):{};const km=g('km')===''?'':Number(g('km'));
  const ups={before:[...(old.before||[])],after:[...(old.after||[])]};let i=0;const tot=m.files.before.length+m.files.after.length;
  for(const k of ['before','after'])for(const blob of m.files[k]){i++;btn.innerHTML=`<span class="spin"></span> Foto ${i}/${tot}`;ups[k].push({id:await upload(blob),kind:'foto',date:g('date')})}
  const id=m.xid||newId('visits');const doc={...old,vehicleId:v.id,date:g('date'),km,work:g('work'),parts:g('parts'),defects:g('defects'),custNote:g('custNote'),notes:g('notes'),before:ups.before,after:ups.after,createdAt:old.createdAt||now(),updatedAt:now()};delete doc.id;
  await put('visits',id,doc);await vehAfterVisit(v,g('date'),km,g('nextHint'));
  for(const rid of fd.getAll('rem')){const r=D.reminders.find(x=>x.id===rid);if(r)await markDone(r,g('date'),km)}
  closeM();toast('Eintrag in der Fahrzeughistorie gespeichert');schedule()}
async function vehAfterVisit(v,date,km,hint){const nv=clean(v);delete nv.id;nv.updatedAt=now();if(hint!==undefined)nv.nextHint=hint;
  if(km!==''&&km!=null){nv.kmLog=[...(nv.kmLog||[])];if(!nv.kmLog.some(l=>l.date===date&&l.km===km))nv.kmLog.push({date,km});if(!nv.km||km>=Number(nv.km))nv.km=km}
  await put('vehicles',v.id,nv)}
async function markDone(r,date,km){const v=veh(r.vehicleId);const d={lastDate:date,lastKm:km!==''&&km!=null?km:(v?.km??'')};if(r.dueDate&&r.everyMonths)d.dueDate=addMonths(date,r.everyMonths);await upd('reminders',r.id,d)}

function measForm(vid){const v=veh(vid);if(!v)return;const lm=lastMeasure(v);const soll=techOf(v.id).filter(t=>t.cat==='Reifendruck');
  S.m={type:'meas',vid:v.id,tmp:{}};const cam=k=>`<button type="button" class="icb" data-act="mcam" data-k="${k}" aria-label="Wert per Foto">${ic('cam')}</button>`;
  const fld=(k,label,ph,val='')=>`<label class="f">${label}<span class="row" style="flex-wrap:nowrap;gap:6px"><input name="${k}" inputmode="decimal" placeholder="${esc(ph)}" value="${esc(val)}">${cam(k)}</span><span id="ps-${k}"></span></label>`;
  modal('Reifen & Kilometer – '+v.plate,`<form id="mf" class="stack-v" onsubmit="return false">
  <p class="mute small">Kamera-Symbol antippen und Tacho, Druckanzeige oder Profiltiefenmesser fotografieren – der Wert wird eingetragen. Digitale Anzeigen klappen am besten${S.sample?'':', Zeigerinstrumente ohne KI meist nicht'}. Das Foto wird nur zum Auslesen benutzt und nicht gespeichert. Mit „Foto speichern“ legst du es in der Fahrzeugakte ab.</p>
  <div class="fgrid"><label class="f">Datum<input type="date" name="date" value="${today()}"></label>${fld('km','Kilometerstand','z. B. 151230',v.km??'')}
  <label class="f">Bereifung<select name="season"><option></option>${['Sommerreifen','Winterreifen','Ganzjahresreifen'].map(x=>`<option${(lm?.measures?.season||v.tires?.season)===x?' selected':''}>${x}</option>`).join('')}</select></label></div>
  ${v.pressVA||v.pressHA?`<div class="c2 small">Soll-Luftdruck: vorne <b>${esc(v.pressVA||'–')}</b> · hinten <b>${esc(v.pressHA||'–')}</b> bar</div>`:''}${soll.length?`<div class="c2 small">Sollwerte (Technik): ${soll.map(t=>`${esc(t.name)} ${esc(t.value)} ${esc(t.unit||'')} <span class="badge ${STAT[t.status]?.[1]}">${STAT[t.status]?.[0]}</span>`).join(' · ')}</div>`:''}
  <h3>Reifendruck (bar)</h3><div class="fgrid">${WHEELS.map(w=>fld('druck_'+w[0],w[0]+' – '+w[1],'z. B. 2,3')).join('')}${fld('spare','Reserverad','')}</div>
  <h3>Profiltiefe (mm)</h3><div class="fgrid">${WHEELS.map(w=>fld('profil_'+w[0],w[0]+' – '+w[1],'z. B. 5,5')).join('')}</div>
  <label class="f">Bemerkung<textarea name="note" placeholder="z. B. Reifen innen abgefahren, DOT 2219"></textarea></label>
  <div id="mmsg"></div><div class="row"><button type="button" class="btn pri" data-act="meassave">Speichern</button><button type="button" class="btn" data-act="close">Abbrechen</button></div></form>`)}
async function measSave(){const f=$('#mf');const fd=new FormData(f);const g=k=>String(fd.get(k)||'').trim().replace(',','.');const m=S.m;const v=veh(m.vid);
  const num=k=>{const x=g(k);if(x==='')return '';const y=Number(x);if(!isFinite(y))throw new Error('Ungültige Zahl bei '+k.replace('_',' '));return y};
  const druck={},profil={};for(const [w] of WHEELS){druck[w]=num('druck_'+w);profil[w]=num('profil_'+w)}
  for(const [w] of WHEELS){if(druck[w]!==''&&(druck[w]<0.5||druck[w]>6))throw new Error(`Reifendruck ${w} unplausibel (${druck[w]} bar).`);if(profil[w]!==''&&(profil[w]<0||profil[w]>20))throw new Error(`Profiltiefe ${w} unplausibel.`)}
  const km=g('km')===''?'':Math.round(Number(g('km')));if(km!==''&&!isFinite(km))throw new Error('Ungültiger Kilometerstand.');
  if(km!==''&&v.km&&km<Number(v.km)&&!m.kmOk){m.kmOk=true;throw new Error(`Kilometerstand ${km} ist kleiner als der gespeicherte (${v.km}). Nochmal „Speichern“ tippen, wenn er stimmt.`)}
  const date=String(fd.get('date')||today());const photos=[];
  const any=Object.values(druck).some(x=>x!=='')||Object.values(profil).some(x=>x!=='');if(!any&&km===''&&!g('note'))throw new Error('Bitte mindestens einen Wert eintragen.');
  const parts=[km!==''?'Kilometerstand':'' ,Object.values(druck).some(x=>x!=='')?'Reifendruck':'',Object.values(profil).some(x=>x!=='')?'Profiltiefe':''].filter(Boolean);
  await put('visits',newId(),{vehicleId:v.id,type:'messung',date,km,work:'Messung: '+(parts.join(', ')||'Bemerkung')+(fd.get('note')?'\n'+String(fd.get('note')).trim():''),measures:{druck,profil,spare:num('spare'),season:String(fd.get('season')||'')},photos,parts:'',defects:Object.entries(profil).filter(([w,x])=>x!==''&&x<1.6).map(([w,x])=>`Profiltiefe ${w} ${x} mm unter 1,6 mm`).join('; '),createdAt:now(),updatedAt:now()});
  await vehAfterVisit(v,date,km);closeM();toast('Messung gespeichert');schedule()}
function noteForm(vid,nid){const x=nid?D.notes.find(y=>y.id===nid):null;const v=veh(x?x.vehicleId:vid);if(!v)return;S.m={type:'note',vid:v.id,nid,files:[],keep:[...(x?.photos||[])]};drawNote(x)}
function drawNote(x){const m=S.m;const v=veh(m.vid);modal((m.nid?'Bemerkung bearbeiten – ':'Bemerkung – ')+v.plate,`<form id="nf" class="stack-v" onsubmit="return false">
  <label class="f">Bemerkung<textarea name="text" id="nText" placeholder="z. B. Sommerreifen im Kofferraum, in Tüten verpackt">${esc(x?.text||$('#nText')?.value||'')}</textarea></label>
  <div class="row"><button type="button" class="btn pri" data-act="ncam">${ic('cam')}Foto aufnehmen</button><button type="button" class="btn" data-act="ngal">Aus Galerie</button></div>
  <div class="thumbs" id="npv">${m.keep.map(p=>`<img data-ph="${esc(p.id)}" alt="">`).join('')}</div>
  <p class="mute small">Fotos werden nur in der App gespeichert, nicht in der Galerie.</p>
  <div class="row"><button type="button" class="btn pri" data-act="notesave">Speichern</button><button type="button" class="btn" data-act="close">Abbrechen</button>${m.nid?`<button type="button" class="btn danger" data-act="notedel" data-id="${esc(m.nid)}">Löschen</button>`:''}</div></form>`)}
function addPreview(sel,blob){const pv=$(sel);if(!pv)return;const i=document.createElement('img');i.src=URL.createObjectURL(blob);i.alt='';pv.append(i)}

/* ---------- Arbeitsauftrag vom Büro: Zettel fotografieren -> Akte + Auftrag ---------- */
const ZUS_AV=['Achsvermessung – Eingangsvermessung','Achsvermessung – Ausgangsvermessung','Spur eingestellt','Sturz eingestellt','Lenkrad gerade gestellt'];
/* Annahme kennt nur Überbegriffe, die einzelnen Schritte stehen im Protokoll „Gemachte Arbeit“ */
const AV='Achsvermessung',QS='Schnellservice';const AVSET=ZUS_AV.slice(2),AVIN=ZUS_AV[0],AVOUT=ZUS_AV[1];
const isQK=k=>QK.includes(k)&&k!=='Sonstiges';const isAV=k=>ZUS_AV.includes(k);
const avOn=o=>(o?.zus||[]).some(k=>k===AV||isAV(k))||(o?.cats||[]).includes(AV);const qsOn=o=>(o?.zus||[]).some(k=>k===QS||isQK(k));
const avTxt=(o,det=true)=>{const d=ZUS_AV.filter(k=>(o?.zus||[]).includes(k)).map(k=>k.replace(/^Achsvermessung – /,''));return AV+(det&&d.length?': '+[d.find(x=>/^Eingang/.test(x)),...d.filter(x=>!/^(Ein|Aus)gang/.test(x)),d.find(x=>/^Ausgang/.test(x))].filter(Boolean).join(', '):'')};
function zusLines(o,det=true){const Z=o?.zus||[],L=[];if(Z.some(k=>k===AV||isAV(k)))L.push(avTxt(o,det));if(qsOn(o)){const d=Z.filter(isQK);L.push(QS+(d.length?': '+d.join(', '):''))}for(const k of Z)if(k!==AV&&k!==QS&&!isAV(k)&&!isQK(k))L.push(k);if(o?.zusTxt)L.push(o.zusTxt);return L}
const zusKeep=(prev,U)=>[...new Set([...U,...(prev||[]).filter(k=>(isAV(k)&&U.includes(AV))||(isQK(k)&&U.includes(QS)))])];
const zusDone=(prev,sel)=>[...new Set([...(prev||[]).filter(k=>k===AV||k===QS),...(sel.some(isAV)?[AV]:[]),...(sel.some(isQK)?[QS]:[]),...sel])];
const zusChip=(k,on,l)=>`<label class="chip${on?' on':''}"><input type="checkbox" name="zus" value="${esc(k)}" data-chg="zuspick" style="display:none"${on?' checked':''}>${esc(l||k)}</label>`;
function zusIntake(o){const Z=o.zus||[];return `<h3>Noch etwas dazu?</h3><div class="row" style="gap:8px">${zusChip(QS,qsOn(o))}${REPK.filter(k=>k!=='Sonstiges'&&k!==AV).map(k=>zusChip(k,Z.includes(k))).join('')}</div>
  <label class="f">Genauer / weitere Arbeit<input name="zusTxt" value="${esc(o.zusTxt||'')}" placeholder="z. B. Wischer vorne, Spurstangenkopf links"></label>`}
function avSection(o){const Z=o.zus||[],on=avOn(o);const ck=(k,l)=>`<label class="row"><input type="checkbox" name="zus" value="${esc(k)}"${Z.includes(k)?' checked':''}> <b>${l}</b></label>`;
  return `<details class="c2 psec av"${on?' open':''}><summary><b>Achsvermessung</b>${on?' <span class="badge b-info">beauftragt</span>':''}</summary><div class="stack-v" style="gap:10px"><div class="chks">${ck(AVIN,'Eingangsvermessung')}</div>
  <div><div class="small mute" style="margin-bottom:6px">Eingestellt</div><div class="row" style="gap:6px">${AVSET.map(k=>zusChip(k,Z.includes(k),k.replace(/ (ein)?gestellt$/,''))).join('')}</div></div>
  <div class="chks">${ck(AVOUT,'Ausgangsvermessung')}</div></div></details>`}
function zusDoneSec(o){const Z=o.zus||[];const q=qsOn(o),rp=REPK.filter(k=>k!=='Sonstiges'&&k!==AV),ro=rp.some(k=>Z.includes(k))||!!o.zusTxt;const b='<span class="badge b-info">beauftragt</span>';
  return `<details class="c2 psec zus"${ro?' open':''}><summary><b>Reparatur</b>${ro?' '+b:''}</summary><div class="row" style="gap:6px">${rp.map(k=>zusChip(k,Z.includes(k))).join('')}</div><label class="f" style="margin-top:10px">Weitere Arbeit<input name="zusTxt" value="${esc(o.zusTxt||'')}" placeholder="z. B. Spurstangenkopf links erneuert"></label></details>
  <details class="c2 psec zus"${q?' open':''}><summary><b>Schnellservice</b>${q?' '+b:''}</summary><div class="row" style="gap:6px">${QK.filter(isQK).map(k=>zusChip(k,Z.includes(k))).join('')}</div></details>`}
/* ---------- Auftrag antippen: Auswahl Arbeitsanweisung & Daten / Gemachte Arbeit ---------- */
const ordOf=id=>D.visits.find(y=>y.id===id);
const ordHead=x=>{const v=veh(x.vehicleId),o=x.order||{};const c=custOf(v);return {v,o,nm:c?.name||o.name||'',ph:c?.phone||o.phone||''}};
const ordWork=o=>isRep(o)?[...(o.cats||[]),...(o.task?String(o.task).split('\n').map(t=>t.trim()).filter(Boolean):[])]:jobTxt(o,false);
const ordTabs=(id,on)=>`<div class="otabs" role="tablist"><button type="button" role="tab" aria-selected="${on==='info'}" class="${on==='info'?'on':''}" data-act="dwinfo" data-id="${esc(id)}">${ic('doc')}<span>Arbeitsanweisung & Daten</span></button><button type="button" role="tab" aria-selected="${on==='done'}" class="${on==='done'?'on':''}" data-act="dwdone" data-id="${esc(id)}">${ic('check')}<span>Gemachte Arbeit</span></button></div>`;
function orderMenu(id){const x=ordOf(id);if(!x)return;const {v,o,nm,ph}=ordHead(x);S.m={type:'omenu',id};
  modal('Auftrag',`<div id="om" class="stack-v"><div>${plate(v?.plate||o.plate||'')}<p style="margin-top:10px"><b>${esc(nm||'Kunde nicht eingetragen')}</b>${ph?` · <a href="tel:${esc(ph)}">${esc(ph)}</a>`:''}</p><p class="mute">${esc([v&&vname(v)!==v.plate?vname(v):'',fd(x.date)+(o.time?' '+o.time+' Uhr':''),x.status==='erledigt'?'erledigt':'offen'].filter(Boolean).join(' · '))}</p><p>${esc(ordWork(o).slice(0,4).join(' · ')||'Noch keine Arbeit eingetragen')}</p>${fahrtLine(x)}</div>${hintBox(x,isGlas(o))}${openSeg(x)?`<div class="c2"><div class="row" style="gap:10px"><span><span class="badge b-ok">läuft</span> seit <b>${dayOfIso(x.times[0].s)!==today()?fd(dayOfIso(x.times[0].s))+' ':''}${hm(x.times[0].s)}</b> · ${tick(x)}</span><button type="button" class="btn sm" data-act="endnew">Vergessen zu beenden? Ende eintragen</button>${(x.times||[]).some(t=>t.k==='fahrt')||Date.now()-Date.parse(x.createdAt||0)>6e5?'':`<button class="btn sm ghost" data-act="tnot" data-id="${esc(x.id)}">Noch nicht angefangen</button>`}</div>${endCtl(x)}</div>`:''}
  <button class="bigcam" data-act="dwinfo" data-id="${esc(id)}">${ic('doc')}<span>Arbeitsanweisung & Daten</span></button>
  <button class="bigcam alt" data-act="dwdone" data-id="${esc(id)}">${ic('check')}<span>Gemachte Arbeit</span></button>
  <div class="row"><button class="btn sm ghost" data-act="goakte" data-id="${esc(x.vehicleId)}" data-o="${esc(x.id)}">Fahrzeugakte öffnen</button></div></div>`)}
function infoForm(id){const x=ordOf(id);if(!x)return;const {v,o,nm,ph}=ordHead(x);S.m={type:'info',id};const no=isRep(o)?o:normOrder(o);const W=ordWork(o);
  const kv=(l,val)=>val||val===0?`<div><span>${l}</span><b>${esc(val)}</b></div>`:'';const bar=p=>p?String(p).replace('.',',')+(/bar/i.test(p)?'':' bar'):'';
  const T=techOf(x.vehicleId),N=notesOf(x.vehicleId).filter(y=>!y.done),P=(x.photos||[]).filter(p=>['Arbeitsauftrag','Arbeitskarte','Fehlerspeicher'].includes(p.label));
  modal((v?.plate||o.plate||'')+(nm?' – '+nm:''),`<div id="oi" class="stack-v">${ordTabs(id,'info')}${hintBox(x,true)}
  <section class="c2"><h3>Das soll gemacht werden</h3><ul class="todo">${W.map(t=>`<li>${esc(t)}</li>`).join('')||'<li class="mute">Noch nichts eingetragen</li>'}</ul>${o.note?`<p class="hintbox" style="white-space:pre-wrap"><b>Bemerkung:</b> ${esc(o.note)}</p>`:''}
  <button type="button" class="btn sm" data-act="dwedit" data-id="${esc(id)}" style="margin-top:10px">${ic('edit')}Auftrag bearbeiten</button></section>
  ${felgeHint(no)?'<div class="banner err" style="margin:0"><b>Achtung: Kompletträder vom Kunden – erst wuchten!</b></div>':''}
  ${openQs(o).length?`<div class="c2 stack-v" style="border-color:var(--amber);gap:8px"><b style="color:var(--amber)">Noch offen – beim Büro nachfragen</b>${openQs(o).map(q=>oqHTML(x.id,q)).join('')}</div>`:''}
  <section class="c2"><h3>Zeiten & Fahrten</h3><div style="margin-top:10px">${timesBox(x)}</div></section>
  <section class="c2"><h3>Kunde & Termin</h3><div class="kv" style="margin-top:10px">${kv('Kunde',nm)}${ph?`<div><span>Telefon</span><b><a href="tel:${esc(ph)}">${esc(ph)}</a></b></div>`:''}${kv('Datum',fd(x.date))}${kv('Termin',o.time?o.time+' Uhr':'')}${kv('Auftrags-Nr.',o.auftrNr)}${kv('Angenommen von',x.createdBy)}</div></section>
  <section class="c2"><div class="row between"><h3>Fahrzeugdaten</h3><button type="button" class="btn sm ghost" data-act="goakte" data-id="${esc(x.vehicleId)}" data-o="${esc(x.id)}">Akte öffnen</button></div><div class="kv" style="margin-top:10px">${kv('Fahrzeug',v&&[v.make,v.model,v.series].filter(Boolean).join(' '))}${kv('Motor',v&&[v.engine,v.engineCode].filter(Boolean).join(' · '))}${kv('Erstzulassung',v?.ez?fd(v.ez):v?.year)}${kv('HSN / TSN',v?.hsn?v.hsn+' / '+(v.tsn||'–'):'')}${kv('FIN',v?.vin)}${kv('Kilometerstand',x.km!==''&&x.km!=null?fkm(x.km):v?.km!==''&&v?.km!=null?fkm(v.km):'')}${kv('Reifen',v?.tire)}${kv('Soll-Druck vorne',bar(v?.pressVA))}${kv('Soll-Druck hinten',bar(v?.pressHA))}</div></section>
  ${T.length?`<section class="c2"><h3>Technische Werte</h3>${T.map(e=>`<div class="li"><span class="grow">${esc(e.name||e.cat)}<span class="mute small"> · ${esc(e.cat)}</span></span><b>${esc(e.value)} ${esc(e.unit||'')}</b><span class="badge ${STAT[e.status]?.[1]||'b-mute'}">${STAT[e.status]?.[0]||'?'}</span></div>`).join('')}</section>`:''}
  ${N.length?`<section class="c2"><h3>Bemerkungen zum Fahrzeug</h3>${N.map(y=>`<p style="white-space:pre-wrap">${esc(y.text||'(Foto)')} <span class="mute small">${fd(y.date)}</span></p>`).join('')}</section>`:''}
  ${P.length?`<section class="c2"><h3>Fotos zum Auftrag</h3><div class="thumbs" style="margin-top:8px">${P.map(p=>`<button data-act="photo" data-id="${esc(p.id)}"><img data-ph="${esc(p.id)}" alt="${esc(p.label)}"><small>${esc(p.label)}</small></button>`).join('')}</div></section>`:''}
  <button class="bigcam alt" data-act="dwdone" data-id="${esc(id)}">${ic('check')}<span>Weiter zu Gemachte Arbeit</span></button></div>`)}
async function showInfo(id){const t=S.m?.type;if((t==='done'||t==='repdone')&&S.m.id===id&&$('#dw,#rd'))await ($('#rd')?repDoneSave(false):doneSave(false));infoForm(id)}
const ARB=[['wheber','Wagenhebermodus an'],['aufab','Auf-/Abziehen'],['wuchten','Wuchten'],['rep','Reifenreparatur'],['felgerep','Felge repariert'],['ventilrep','Ventil erneuert / repariert'],['umschr','Räder umgeschraubt'],['entsorg','Altreifenentsorgung'],['rdks','RDKS zurückgestellt'],['nachgez','Räder nachgezogen (Drehmoment)'],['naben','Nabendeckel richtig drauf'],['hinweis50','Hinweis Nachziehen nach 50 km gegeben'],['schloss','Felgenschloss im Auto']];
const RART=['','Neu','Lager','bestellt/reserviert','im Auto','vom Kunden mitgebracht'];const BROUGHT=['im Auto','vom Kunden mitgebracht'];
const felgeHint=o=>!!o&&((o.jobs?.wechsel&&['im Auto','lose'].includes(o.quelle))||(BROUGHT.includes(o.art)&&o.felge));const RORT=['','eingelagert','im Auto','lose','nur umschrauben','Reifenreparatur'];
const nTime=s=>{const m=String(s??'').match(/(?<!\d)([01]?\d|2[0-3])\s*[:.,h°º ]?\s*([0-5]\d)?(?!\d)/);return m?m[1].padStart(2,'0')+':'+(m[2]||'00'):''};
const FLAB=/^(termin|kennzeichen|name|telefon|reifen|neu|lager|bestellt|menge|welche|eingelagert|lagerort|im auto|lose|nur umschrauben|reifenreparatur|wo\?|label|bemerkung|arbeit|auf|zoll|pkw|llkw|runflat|wuchten|ja|nein|stahl|alu|ventil|stopfen|räder|altreifen|reifendruck|v\.?\s?a|h\.?\s?-?a|rdks|minuten|felgenschloss|kilometerstand|monteur)\b/i;
const SIZE_RE=/(\d{3})\s*\/\s*(\d{2})\s*Z?\s*R\s*(\d{2})(?:\s*(\d{2,3}\s?[A-Z]))?/i;
function parseAuftrag(text){const raw=String(text||'');const ln=raw.split(/\n+/).map(s=>s.trim()).filter(Boolean);const one=raw.replace(/\s+/g,' ');const o={arb:{}};let m;
  const at=re=>ln.findIndex(l=>re.test(l));
  o.plate=pickPlate(raw)||'';
  if((m=one.match(/(?<!\d)(?:\+49|0)\s*\d{2,4}[\s\-\/]*\d[\d\s\-\/]{4,11}\d/)))o.phone=m[0].replace(/\s+/g,' ').trim();
  let i=at(/termin/i);if(i>=0){const same=ln[i].replace(/termin/i,'');o.time=nTime(/\d/.test(same)?same:'')||(i>0&&/^\d[\d\s:.,°º]{0,5}$/.test(ln[i-1])?nTime(ln[i-1]):'')}
  if(!o.time){const t=ln.slice(0,3).find(l=>/^\d{1,2}\s*[:.,°º]?\s*\d{0,2}$/.test(l));if(t)o.time=nTime(t)}
  i=at(/^name\b/i);if(i>=0){const r=ln[i].replace(/^name\s*:?\s*/i,'').trim();if(r&&!FLAB.test(r))o.name=r}
  if((m=one.match(SIZE_RE))){let spec=`${m[1]}/${m[2]} R${m[3]}${m[4]?' '+m[4].replace(/\s/g,'').toUpperCase():''}`;const j=ln.findIndex(l=>SIZE_RE.test(l));
    if(j>=0){const rest=ln[j].slice(ln[j].match(SIZE_RE).index+ln[j].match(SIZE_RE)[0].length).trim();const nx=ln[j+1];const model=rest||(nx&&!FLAB.test(nx)&&/[a-zäöü]{2}/i.test(nx)&&!/\d{4}/.test(nx)?nx:'');if(model)spec+=' '+model}
    o.spec=spec}
  if((m=one.match(/menge\s*:?\s*([1-8])(?!\d)/i)))o.qty=Number(m[1]);
  i=at(/kilometer/i);if(i>=0){const c=[ln[i].replace(/^.*kilometer\w*/i,''),...ln.slice(i+1,i+4)];for(const s of c){const k=s.replace(/[.\s]/g,'').match(/^\d{3,7}$/);if(k){o.km=Number(k[0]);break}}}
  i=at(/bemerkung/i);if(i>=0){const out=[];for(const l of ln.slice(i+1,i+6)){if(FLAB.test(l))break;out.push(l.replace(/^[-–•]\s*/,''))}if(out.length)o.note=out.join('\n')}
  if(/entsorg/i.test(o.note||''))o.arb.entsorg=true;
  return o}
/* Formular-Auswertung über die Position der Textzeilen (Wert steht rechts neben bzw. unter dem gedruckten Feldnamen) */
function ocrGeo(res){const L=[];for(const b of res?.blocks||[])for(const l of b.lines||[]){const r=l.boundingBox;if(r&&String(l.text||'').trim())L.push({t:String(l.text).trim(),x:r.left,y:r.top,r:r.right,b:r.bottom,h:Math.max(1,r.bottom-r.top)})}
  if(!L.length)return null;L.sort((a,b)=>(a.y+a.b)-(b.y+b.b));const rows=[];
  for(const l of L){const c=(l.y+l.b)/2;const row=rows.slice(-4).find(r=>Math.abs(r.c-c)<Math.min(r.h,l.h)*0.55);if(row){row.items.push(l);row.h=Math.max(row.h,l.h)}else rows.push({c,h:l.h,items:[l]})}
  rows.forEach(r=>r.items.sort((a,b)=>a.x-b.x));const W=Math.max(...L.map(l=>l.r));const ar=L.find(l=>/^arbeit\b/i.test(l.t));
  return {L,rows,W,mid:ar?ar.x-W*0.02:W*0.5,text:rows.map(r=>r.items.map(i=>i.t).join('  ')).join('\n')}}
function geoRight(G,re,leftOnly){for(const row of G.rows){const i=row.items.findIndex(it=>re.test(it.t)&&(!leftOnly||it.x<G.mid));if(i<0)continue;const it=row.items[i];
    const rest=it.t.slice(it.t.search(re)).replace(re,'').replace(/^[\s:.\-–]+/,'');const nx=row.items.slice(i+1).filter(x=>!leftOnly||x.x<G.mid).map(x=>x.t);return [rest,...nx].filter(Boolean).join(' ').trim()}return null}
const geoFind=(G,re,leftOnly)=>G.L.find(l=>re.test(l.t)&&(!leftOnly||l.x<G.mid));
function parseAuftragGeo(res){const G=ocrGeo(res);if(!G)return null;const o=parseAuftrag(G.text);o._raw=G.text;let v;
  if((v=geoRight(G,/kennzeichen/i))!=null&&v){const p=pickPlate(v)||v.toUpperCase().replace(/[^A-ZÄÖÜ0-9\- ]/g,'').trim();if(p.length>=4)o.plate=p}
  if((v=geoRight(G,/^name\b/i))&&!FLAB.test(v))o.name=v.replace(/^[:\s]+/,'');
  if((v=geoRight(G,/telefon/i))){const d=v.replace(/[^\d+\-\/ ]/g,'').trim();if(d.replace(/\D/g,'').length>=6)o.phone=d}
  if((v=geoRight(G,/kilometer\w*/i))){const d=v.replace(/[\s.,]/g,'').match(/\d{3,7}/);if(d)o.km=Number(d[0])}
  if((v=geoRight(G,/monteur/i))&&!FLAB.test(v))o.monteur=v;
  const tl=geoFind(G,/termin/i);if(tl){const row=G.rows.find(r=>r.items.includes(tl));const left=row.items.filter(x=>x.r<=tl.x+5).map(x=>x.t).join(' ');const t=nTime(left)||(/\d/.test(tl.t)?nTime(tl.t.replace(/termin/i,'')):'');if(t)o.time=t}
  if((v=geoRight(G,/^menge\b/i,true))){const d=v.match(/^\D{0,2}([1-9]|1\d)(?!\d)/);if(d)o.qty=Number(d[1])}
  for(const [re,val] of [[/neu\b/i,'Neu'],[/^[^a-z]*lager\b/i,'Lager'],[/bestellt/i,'bestellt/reserviert']]){const it=geoFind(G,re,true);if(!it)continue;const row=G.rows.find(r=>r.items.includes(it));
    const mark=/^\s*[xX×✗✘]\s*\S/.test(it.t)||row.items.some(x=>x!==it&&x.r<=it.x+8&&it.x-x.r<it.h*2&&/^[xX×✗✘]$/.test(x.t));if(mark){o.art=val;break}}
  const we=geoFind(G,/welche/i,true),ein=geoFind(G,/eingelagert/i,true);
  if(we){const sp=G.L.filter(l=>l.x<G.mid&&l.y>we.y+we.h*0.6&&(!ein||l.b<ein.y+ein.h*0.3)&&!FLAB.test(l.t)).sort((a,b)=>a.y-b.y).map(l=>l.t);
    if(sp.length){let s=sp.join(' ');const m=s.match(SIZE_RE);if(m)s=s.replace(m[0],`${m[1]}/${m[2]} R${m[3]}${m[4]?' '+m[4].replace(/\s/g,'').toUpperCase():''}`);o.spec=s.trim()}}
  const bm=geoFind(G,/bemerkung/i,true);
  if(bm){const nt=G.L.filter(l=>l.x<G.mid&&l.y>bm.y+bm.h*0.6&&!FLAB.test(l.t)).sort((a,b)=>a.y-b.y).map(l=>l.t.replace(/^[-–•]\s*/,''));o.note=nt.slice(0,6).join('\n')}
  o.arb=o.arb||{};if(/entsorg/i.test(o.note||''))o.arb.entsorg=true;
  return o}

/* ---------- Handy-KI (Gemini Nano, läuft nur auf dem Gerät, kostenlos) ---------- */
const NANO=()=>LS.get('wa-nano',true)?plug('GenAiPrompt'):null;
async function nanoCheck(force){if(S.nanoSt&&!force)return S.nanoSt;const g=NANO();if(!g)return S.nanoSt='no';
  try{const r=await g.checkFeatureStatus();const f=r?.featureStatus;S.nanoSt=f==='AVAILABLE'?'ok':f==='DOWNLOADABLE'?'dl':f==='DOWNLOADING'?'loading':'no';
    if(S.nanoSt==='dl'){S.nanoSt='loading';g.downloadFeature().then(()=>{S.nanoSt='ok';schedule()}).catch(()=>{S.nanoSt='no';schedule()})}}catch(e){S.nanoSt='no'}schedule();return S.nanoSt}
const nanoOK=()=>S.nanoSt==='ok'&&!!NANO();
async function nanoJSON(prompt,imagePath){const g=NANO();if(!g)return null;
  try{const r=await Promise.race([g.generateContent({prompt,imagePath,temperature:0,maxOutputTokens:256}),new Promise((_,j)=>setTimeout(()=>j(new Error('Zeit abgelaufen')),45000))]);
    const t=String(r?.text||'');const m=t.match(/\{[\s\S]*\}/);if(!m)return null;return JSON.parse(m[0])}catch(e){S.nanoErr=e?.message||String(e);return null}}
const nStr=x=>x==null?'':String(x).trim().replace(/^null$/i,'');
function nPlate(x){const p=nStr(x).toUpperCase().replace(/[^A-ZÄÖÜ0-9 -]/g,' ').replace(/\s+/g,' ').trim();const m=p.match(/^([A-ZÄÖÜ]{1,3})[ -]+([A-Z]{1,2})[ -]?(\d{1,4})\s?([EH])?$/);return m?`${m[1]}-${m[2]} ${m[3]}${m[4]||''}`:''}
function nanoClean(r){if(!r||typeof r!=='object')return {};const o={};const tm=nStr(r.uhrzeit);if(/^\d{1,2}[:.]\d{2}$/.test(tm))o.time=nTime(tm);
  const pl=nPlate(r.kennzeichen);if(pl)o.plate=pl;const nm=nStr(r.name);if(nm&&nm.length<=40&&!/\d/.test(nm))o.name=nm;const ph=nStr(r.telefon).replace(/[^\d+]/g,'');if(ph.length>=6)o.phone=ph;
  const a=Array.isArray(r.arbeit)?r.arbeit:[];const J={};for(const k of a)if(JOBS.some(j=>j[0]===k))J[k]=true;if(Object.keys(J).length)o.jobs=J;
  const q=Number(r.anzahl);if(q>0&&q<=20)o.qty=q;const sp=nStr(r.reifen);if(sp&&sp.length<=60)o.spec=sp;
  if(NEUWO.some(w=>w[0]===r.neue_reifen_wo))o.neuWo=r.neue_reifen_wo;if(QUELLEN.some(w=>w[0]===r.raeder_wo))o.quelle=r.raeder_wo;const lo=nStr(r.lagerort);if(lo&&lo.length<=20)o.lagerort=lo.toUpperCase();
  if(ALT.some(w=>w[0]===r.alte_reifen))o.alt=r.alte_reifen;const km=Number(String(r.km??'').replace(/[.\s]/g,''));if(km>=10&&km<2e6)o.km=km;const bm=nStr(r.bemerkung);if(bm&&bm.length<=300)o.note=bm;return o}
const NANO_SCHEMA=`{"uhrzeit":"HH:MM","kennzeichen":"z. B. BOR-AB 123","name":"","telefon":"","arbeit":[eine oder mehrere aus "neu","wechsel","umschr","rep","vorb"],"anzahl":Zahl,"reifen":"Größe und Marke","neue_reifen_wo":"Vorbereitung"|"Lager oben"|"bestellt","raeder_wo":"eingelagert"|"im Auto"|"lose","lagerort":"","alte_reifen":"entsorgen"|"mitnehmen"|"einlagern","km":Zahl,"bemerkung":""}`;
/* Regeln zuerst, die Handy-KI füllt nur Lücken – nie etwas überschreiben */
function nanoMerge(o,n){let c=0;for(const [k,v] of Object.entries(n)){if(k==='jobs'){if(!JOBS.some(([j])=>o.jobs?.[j])){o.jobs={...(o.jobs||{}),...v};c++}continue}if(o[k]==null||o[k]===''){o[k]=v;c++}}return c}
async function nanoVoice(text){if(!nanoOK())return null;return nanoClean(await nanoJSON(`Ein Reifenmonteur hat einen Werkstattauftrag angesagt (Spracherkennung, kann Fehler enthalten). Lies daraus die Angaben. Was nicht gesagt wurde: null. Nichts erfinden.
"neu" = neue Reifen, "wechsel" = Räderwechsel/umstecken, "umschr" = nur umschrauben, "rep" = Reifenreparatur, "vorb" = Reifen vorab montieren.
Antworte nur mit kurzem JSON in dieser Form (Felder ohne Wert weglassen): ${NANO_SCHEMA}
Ansage: "${String(text).replace(/"/g,"'")}"`))}
async function nanoPhoto(shot){if(!nanoOK())return null;let f=null;try{f=await ocrFile({blob:await shrink(shot.blob,1280,.8)});
  return nanoClean(await nanoJSON(`Das Foto zeigt einen handschriftlich ausgefüllten Arbeitsauftrag eines Reifenservice. Lies die Angaben ab. Uhrzeit steht oben (z. B. "11⁰⁰" = "11:00"). Unleserliches oder Leeres: null. Nichts raten.
Antworte nur mit kurzem JSON in dieser Form (Felder ohne Wert weglassen): ${NANO_SCHEMA}`,f.path))}catch(e){S.nanoErr=e?.message||String(e);return null}finally{f?.clean()}}

async function readAuftrag(shot){
  if(S.sample&&S.imgOK){const r=await askJSON(`Das Foto zeigt einen handschriftlich ausgefüllten Werkstatt-Arbeitsauftrag (Reifenservice). Lies ihn genau aus. Antworte ausschließlich mit JSON:
{"uhrzeit": "HH:MM" oder null (Termin oben links, "11⁰⁰" = "11:00"), "kennzeichen": string oder null (deutsche Schreibweise wie "BOR-AB 123"), "name": string oder null, "telefon": string oder null,
"reifen_art": "Neu"|"Lager"|"bestellt/reserviert"|"im Auto"|null (welches Kästchen angekreuzt ist; "im Auto" auch, wenn bei Reifen "im Auto" angekreuzt ist), "reifen_menge": Zahl oder null, "reifen": string oder null (Text unter "welche?", z. B. Größe und Modell),
"raeder": "eingelagert"|"im Auto"|"lose"|"nur umschrauben"|"Reifenreparatur"|null, "lagerort": string oder null,
"arbeiten": {"aufab": bool, "wuchten": bool, "rep": bool, "umschr": bool, "entsorg": bool, "rdks": bool, "nachgez": bool, "schloss": bool} (true nur, wenn "Ja" angekreuzt ist; entsorg auch, wenn die Bemerkung das Entsorgen der alten Reifen verlangt),
"druck_va": Zahl oder null, "druck_ha": Zahl oder null, "km": Zahl oder null, "bemerkung": string oder null (Zeilen mit \\n trennen), "monteur": string oder null}
Leere Felder sind null. Handschrift genau abschreiben, nichts raten oder erfinden.`,{images:[shot.blob]});
    const s=x=>x==null?'':String(x).trim();return {src:'KI',o:{time:nTime(r.uhrzeit),plate:s(r.kennzeichen).toUpperCase(),name:s(r.name),phone:s(r.telefon),art:RART.includes(r.reifen_art)?r.reifen_art:'',qty:r.reifen_menge??'',spec:s(r.reifen),raeder:RORT.includes(r.raeder)?r.raeder:'',lagerort:s(r.lagerort),arb:Object.fromEntries(ARB.map(([k])=>[k,!!r.arbeiten?.[k]])),druckVA:r.druck_va??'',druckHA:r.druck_ha??'',km:r.km??'',note:s(r.bemerkung),monteur:s(r.monteur)}}}
  const nn=await nanoPhoto(shot);const t=await ocrText(shot);let o={},src='none';if(t!=null){const g=parseAuftragGeo(S.ocrRes);o=g||parseAuftrag(t);if(!g)o._raw=t;src='Texterkennung'}
  if(nn&&Object.keys(nn).length){const base=normOrder({...nn,jobs:nn.jobs||{}});const ocr=normOrder(o);for(const [k,v] of Object.entries(ocr)){if(k==='jobs'){if(!JOBS.some(([j])=>base.jobs[j]))base.jobs={...ocr.jobs};continue}if(base[k]==null||base[k]===''||(typeof base[k]==='object'&&!Object.keys(base[k]).length))base[k]=v}return {src:'Handy-KI',o:base}}
  return {src,o}}
async function auftragScan(src){await nanoCheck();let shot;try{shot=src==='gal'?(await choosePhotos(false))[0]:await takePhoto()}catch(e){return toast(e.message,true)}if(!shot)return;
  modal('Arbeitsauftrag',`<div class="row"><span class="spin"></span>Auftrag wird gelesen …</div>`);let o={},info='';
  try{const r=await readAuftrag(shot);o=r.o;delete o._rawCount;const cnt=['time','plate','name','phone','art','qty','spec','raeder','km','note','neuWo','quelle','lagerort','alt'].filter(k=>o[k]!=null&&o[k]!=='').length+ARB.filter(([k])=>o.arb?.[k]).length+JOBS.filter(([k])=>o.jobs?.[k]&&!o.art&&!o.raeder).length;
    info=r.src==='none'?ocrNA()+' – bitte die Felder ausfüllen.':!cnt?'Auf dem Foto wurde nichts erkannt. Zettel gerade, scharf und formatfüllend fotografieren – oder die Felder selbst ausfüllen.'
      :`${cnt} Angaben ${r.src==='KI'?'per KI':r.src==='Handy-KI'?'mit der Handy-KI':'per Texterkennung auf dem Handy'} ausgelesen – gelb markierte Felder bitte prüfen.${r.src==='Texterkennung'?' Handschrift und Kreuzchen erkennt die Texterkennung ohne KI nur teilweise.':r.src==='Handy-KI'?' Die Handy-KI ist klein und kann sich verlesen.':''}`}
  catch(e){info=esc(e.message)+' – bitte die Felder selbst ausfüllen.'}
  auftragForm(o,null,shot.blob,info)}
function aMatch(p){const key=pk(p);if(!key)return '';const v=veh(key);
  if(!v)return `<div class="c2"><span class="badge b-info">Neues Fahrzeug</span> <span class="small">Die Akte wird beim Übernehmen angelegt.</span></div>`;
  const dup=visitsOf(v.id).some(x=>x.type==='auftrag'&&x.status==='offen'&&x.date===today());
  return `<div class="c2"><span class="badge b-ok">Bekanntes Fahrzeug</span> <b>${esc(vname(v))}</b> <span class="mute small">· ${esc(custOf(v)?.name||'kein Kunde')}</span>${v.pressVA||v.pressHA?`<div class="small" style="margin-top:4px">Soll-Luftdruck: vorne <b>${esc(v.pressVA||'–')}</b> · hinten <b>${esc(v.pressHA||'–')}</b> bar</div>`:''}<div class="small" style="margin-top:4px">Der Auftrag wird in dieser Akte hinterlegt.${dup?' <b style="color:var(--amber)">Für heute gibt es schon einen offenen Auftrag.</b>':''}</div></div>`}
/* ---------- Reifenauftrag: 1. Auftrag anlegen ---------- */
const JOBS=[['neu','Neue Reifen'],['wechsel','Räderwechsel'],['vorb','Vorbereitung (Reifen vorab montieren)'],['umschr','Nur umschrauben'],['rep','Reifenreparatur'],['felgeneu','Neue Felge(n)'],['felge','Felgenreparatur'],['ventil','Ventilreparatur']];
const QUELLEN=[['eingelagert','aus dem Lager (eingelagert)'],['im Auto','im Kofferraum / im Auto'],['lose','lose mitgebracht']];
function normOrder(o){o={...(o||{})};if(!o.neuWo&&o.neuSt==='bestellt/reserviert')o.neuWo='bestellt';if(!o.alt&&o.arb?.entsorg)o.alt='entsorgen';if(o.jobs)return o;const j={};const a=o.art||'',r=o.raeder||'';
  if(a==='Neu'||a==='bestellt/reserviert'){j.neu=true;if(a==='bestellt/reserviert')o.neuSt='bestellt/reserviert'}
  if(a==='Lager'||r==='eingelagert'){j.wechsel=true;o.quelle='eingelagert'}
  if(a==='im Auto'||a==='vom Kunden mitgebracht'||r==='im Auto'){j.wechsel=true;o.quelle='im Auto'}
  if(r==='lose'){j.wechsel=true;o.quelle='lose'}if(r==='nur umschrauben')j.umschr=true;if(r==='Reifenreparatur')j.rep=true;o.jobs=j;return o}
const fmtSize=s=>{s=String(s||'').trim();const m=s.match(/(\d{3})\s*[\/ ,.-]?\s*(\d{2})\s*[ ,.\/-]?\s*(?:Z?R|-)?\s*(\d{2})(?!\d)/i);return m?s.replace(m[0],`${m[1]}/${m[2]} R${m[3]}`):s};
const jobTxt=(o,det=true)=>{o=normOrder(o);const t=[];const J=o.jobs;const rf=o.mix?o.spec:`${o.qty?o.qty+'× ':''}${o.spec||''}`.trim();
  if(J.neu)t.push(`Neue Reifen${rf?': '+rf:''}${o.neuWo?' ('+(NEUWO.find(w=>w[0]===o.neuWo)?.[1]||o.neuWo)+')':o.neuSt?' ('+o.neuSt+')':''}`);if(J.vorb)t.push(`Vorbereitung: Reifen vorab montieren${!J.neu&&rf?': '+rf:''}`);
  if(J.wechsel)t.push(`Räderwechsel${o.quelle?' – '+(QUELLEN.find(q=>q[0]===o.quelle)?.[1]||o.quelle):''}${o.lagerort?' (Lagerort '+o.lagerort+')':''}`);
  if(J.umschr)t.push('Nur umschrauben');if(J.rep)t.push('Reifenreparatur'+(o.repWo?' – '+o.repWo:''));if(J.felgeneu)t.push('Neue Felge(n)'+(o.felgeNeuWo?' – '+o.felgeNeuWo:''));if(J.felge)t.push('Felgenreparatur'+(o.felgeWo?' – '+o.felgeWo:''));if(J.ventil)t.push('Ventilreparatur'+(o.ventilWo?' – '+o.ventilWo:''));t.push(...zusLines(o,det));
  if(o.alt)t.push('Alte Reifen: '+(ALT.find(a=>a[0]===o.alt)?.[1]||o.alt)+(o.alt==='einlagern'&&o.altPlatz?' (Platz '+o.altPlatz+')':''));return t};
const NEUWO=[['Vorbereitung','in der Vorbereitung (unten)'],['Lager oben','im Lager (oben)'],['bestellt','noch bestellt / kommt noch'],['kunde','bringt Kunde mit (lose Reifen)']];
const ALT=[['entsorgen','entsorgen'],['mitnehmen','Kunde nimmt mit'],['einlagern','einlagern']];
function auftragForm(o={},xid=null,blob=null,info=''){const x=xid?D.visits.find(y=>y.id===xid):null;
  if(x)o={...(x.order||{}),date:x.date,km:x.km,plate:veh(x.vehicleId)?.plate||x.order?.plate||''};o=normOrder(o);o.date=o.date||today();
  S.m={type:'auftrag',opened:now(),xid,blob,keep:false,pre:xid?null:o};const mk=k=>!xid&&o[k]!=null&&o[k]!==''&&k!=='date'?' class="ai"':'';const J=o.jobs;
  const inp=(k,l,t='text',ex='')=>`<label class="f">${l}<input name="${k}" type="${t}" value="${esc(o[k]??'')}"${mk(k)}${ex}></label>`;
  const opt=(k,l,opts)=>`<label class="f">${l}<select name="${k}" data-chg="ajob"${mk(k)}><option value=""></option>${opts.map(([v,t])=>`<option value="${esc(v)}"${String(o[k]||'')===v?' selected':''}>${t}</option>`).join('')}</select></label>`;
  modal(xid?'Auftrag bearbeiten – '+o.plate:'Reifenauftrag anlegen',`<form id="af" class="stack-v" onsubmit="return false">${info?`<div class="banner">${info}</div>`:''}
  <div class="fgrid">${inp('date','Datum','date')}${inp('time','Termin (Uhrzeit)','time')}${xid?`<label class="f">Kennzeichen<span class="row" style="gap:6px;flex-wrap:nowrap"><input name="plate" value="${esc(o.plate)}" readonly style="flex:1"><button type="button" class="btn sm" data-act="vehedit" data-id="${esc(x.vehicleId)}">Ändern</button></span></label>`:inp('plate','Kennzeichen *','text',' data-inp="aplate" autocapitalize="characters" autocomplete="off" placeholder="z. B. BOR-AB 123"')}</div>
  <div id="aMatch">${xid?'':aMatch(o.plate)}</div>
  ${landChips(o.plate)}${fzChips(o.fzart||veh(pk(o.plate))?.fzart)}
  <div class="fgrid">${inp('name','Kunde')}${inp('phone','Telefon','tel')}</div>
  <h3>Was wird gemacht?</h3><div class="chks">${JOBS.map(([k,l])=>`<label class="row${!xid&&J[k]?' ai':''}"><input type="checkbox" name="job" value="${k}" data-chg="ajob"${J[k]?' checked':''}> ${l}</label>`).join('')}<label class="row${!xid&&avOn(o)?' ai':''}"><input type="checkbox" name="zus" value="${AV}"${avOn(o)?' checked':''}> ${AV}</label></div>
  <div id="jbReifen" class="c2 stack-v"${J.neu||J.vorb?'':' hidden'}><b>Reifen</b><div class="fgrid">${inp('qty','Wie viele?','number',' inputmode="numeric" min="1" max="20" placeholder="4"')}<span id="jbNeuSt">${opt('neuWo','Wo liegen die neuen Reifen?',NEUWO)}</span>
    <label class="f full">Welche? (Größe, Modell)<span class="row" style="flex-wrap:nowrap;gap:6px"><input name="spec" value="${esc(o.mix?(o.specExtra||''):(o.spec||''))}"${mk('spec')} placeholder="z. B. 185/55 R15 Hifly AS"><button type="button" class="btn sm" data-act="alabel" title="Reifenaufkleber fotografieren">${ic('cam')}Aufkleber</button></span></label></div>
    <label class="row" style="gap:8px"><input type="checkbox" name="mix" value="1" data-chg="mixtog"${o.mix?' checked':''}> <b>Mischbereifung</b> <span class="mute small">– vorne und hinten unterschiedliche Größe</span></label>
    <div id="jbMix" class="stack-v"${o.mix?'':' hidden'}><div class="fgrid"><label class="f">Vorne (VA) – Anzahl<input name="qtyVA" type="number" inputmode="numeric" value="${esc(o.qtyVA??2)}"></label><label class="f">Vorne (VA) – Größe<input name="specVA" value="${esc(o.specVA||'')}" placeholder="z. B. 175/55 R20"></label>
    <label class="f">Hinten (HA) – Anzahl<input name="qtyHA" type="number" inputmode="numeric" value="${esc(o.qtyHA??2)}"></label><label class="f">Hinten (HA) – Größe<input name="specHA" value="${esc(o.specHA||'')}" placeholder="z. B. 195/50 R20"></label></div><p class="mute small">Modell/Marke kannst du oben bei „Welche?“ dazuschreiben.</p></div></div>
  <div id="jbWechsel" class="c2 stack-v"${J.wechsel?'':' hidden'}><b>Räderwechsel</b><div class="fgrid">${opt('quelle','Die Räder sind',QUELLEN)}<span id="jbLager"${o.quelle==='eingelagert'?'':' hidden'}>${inp('lagerort','Lagerort','text',' placeholder="z. B. Regal 4 / B12"')}</span></div>
    <div id="felgeHint" class="banner err"${felgeHint(o)?'':' hidden'}><b>Achtung: Kompletträder vom Kunden – erst wuchten!</b></div></div>
  <div id="jbAlt" class="c2 stack-v"${J.neu||J.wechsel?'':' hidden'}><b>Alte Reifen / abmontierte Räder</b><div class="fgrid">${opt('alt','Was passiert damit?',ALT)}<span id="jbAltP"${o.alt==='einlagern'?'':' hidden'}>${inp('altPlatz','Neuer Lagerplatz','text',' placeholder="z. B. Regal 4 / B12"')}</span></div><p class="mute small" style="margin:0">Noch unklar? Einfach leer lassen – die Frage erscheint dann beim Auftrag zum Antippen.</p></div>
  <div id="jbRep" class="c2"${J.rep?'':' hidden'}>${inp('repWo','Reifenreparatur – wo?','text',' placeholder="z. B. HL, Nagel in der Lauffläche"')}</div>
  <div id="jbFelge" class="c2 stack-v"${J.felge?'':' hidden'}>${inp('felgeWo','Felgenreparatur – wo / was?','text',' placeholder="z. B. VL, Bordsteinschaden ausbessern"')}<div class="row" style="gap:6px"><button type="button" class="btn sm" data-act="ajph" data-l="Felge vorher">${ic('cam')}Foto vorher</button><button type="button" class="btn sm ghost" data-act="ajph" data-g="1" data-l="Felge vorher">Aus Galerie</button><span id="jphFelge" class="row" style="gap:6px">${jphThumbs('Felge vorher')}</span></div></div>
  <div id="jbVentil" class="c2 stack-v"${J.ventil?'':' hidden'}>${inp('ventilWo','Ventilreparatur – wo / was?','text',' placeholder="z. B. HR, Ventil undicht / RDKS-Ventil"')}</div>
  <div id="jbFelgeneu" class="c2 stack-v"${J.felgeneu?'':' hidden'}>${inp('felgeNeuWo','Neue Felge(n) – welche / wie viele?','text',' placeholder="z. B. 1× VL, Alufelge 18 Zoll"')}</div>
  ${zusIntake(o)}
  <label class="f">Bemerkung<textarea name="note"${mk('note')} placeholder="z. B. alte Reifen entsorgen">${esc(o.note||'')}</textarea></label>
  ${o._raw?`<details class="small"><summary class="mute">Erkannter Text anzeigen</summary><pre style="white-space:pre-wrap;font-size:12px;background:#0c0e0f;padding:8px;border-radius:6px;user-select:text">${esc(o._raw)}</pre></details>`:''}
  ${blob?`<div class="row"><button type="button" class="btn sm" data-act="akeep">${ic('cam')}Foto speichern</button><span class="mute small">Sonst wird das Foto vom Zettel nur zum Auslesen benutzt.</span></div>`:''}
  <div class="row"><button type="button" class="btn pri" data-act="asave">${xid?'Speichern':'Auftrag anlegen'}</button><button type="button" class="btn" data-act="close">Abbrechen</button>${xid?`<button type="button" class="btn danger" data-act="visitdel" data-id="${esc(xid)}">Löschen</button>`:''}</div></form>`)}
function jphThumbs(l){return (S.m?.jph||[]).filter(j=>j.label===l).map(j=>`<img src="${j.url}" alt="" style="width:64px;height:48px;object-fit:cover;border-radius:4px">`).join('')}
function phThumb(p){const im=`<img data-ph="${esc(p.id)}" alt="" style="width:72px;height:54px;object-fit:cover;border-radius:4px">`;if(p.label==='Fehlerspeicher'||p.label==='Achsvermessung')return `<span style="display:inline-flex;flex-direction:column;align-items:center;gap:2px">${im}<span class="small b-info">${p.label==='Achsvermessung'?'Messprotokoll':'Fehlerspeicher'}</span></span>`;return /vorher|nachher/.test(p.label||'')?`<span style="display:inline-flex;flex-direction:column;align-items:center;gap:2px">${im}<span class="small ${/nachher/.test(p.label)?'b-ok':'b-warn'}">${/nachher/.test(p.label)?'nachher':'vorher'}</span></span>`:im}
function phBtns(x,ph){const J=x.order?.jobs||{};const B=(l,t)=>`<span class="row" style="gap:4px;flex-wrap:nowrap"><button type="button" class="btn sm" data-act="dwphoto" data-id="${esc(x.id)}"${l?` data-l="${l}"`:''}>${ic('cam')}${t}</button><button type="button" class="btn sm ghost" data-act="dwphoto" data-g="1" data-id="${esc(x.id)}"${l?` data-l="${l}"`:''} aria-label="${t} aus Galerie">Galerie</button></span>`;
  return (J.felge?B('Felge vorher','Felge vorher')+B('Felge nachher','Felge nachher'):'')+(isRep(x.order)?B('Fehlerspeicher','Foto Fehlerspeicher'):'')+(avOn(x.order)?B('Achsvermessung','Foto Messprotokoll'):'')+B('','Foto machen')+(ph.length?`<button type="button" class="btn sm" data-act="dwshare" data-id="${esc(x.id)}">An Firmen-App senden (${ph.length})</button>`:'')}
function ajobUpd(){const f=$('#af');if(!f)return;const J=Object.fromEntries([...f.querySelectorAll('input[name=job]')].map(i=>[i.value,i.checked]));const q=f.elements.quelle.value;
  $('#jbReifen').hidden=!(J.neu||J.vorb);$('#jbNeuSt').hidden=!J.neu;$('#jbWechsel').hidden=!J.wechsel;$('#jbRep').hidden=!J.rep;$('#jbFelge').hidden=!J.felge;$('#jbVentil').hidden=!J.ventil;$('#jbFelgeneu').hidden=!J.felgeneu;$('#jbLager').hidden=q!=='eingelagert';$('#jbAlt').hidden=!(J.neu||J.wechsel);$('#jbAltP').hidden=f.elements.alt.value!=='einlagern';$('#felgeHint').hidden=!(J.wechsel&&(q==='im Auto'||q==='lose'))}
function auftragText(o){if(isRep(o))return repText(o);o=normOrder(o);const r=[`Arbeitsauftrag${o.time?' '+o.time+' Uhr':''}`];for(const t of jobTxt(o))r.push('- '+t);if(felgeHint(o))r.push('- ACHTUNG: Kompletträder vom Kunden – erst wuchten!');
  const a=ARB.filter(([k])=>o.arb?.[k]).map(x=>x[1]);if(a.length)r.push('- Erledigt: '+a.join(', ')+(o.arb?.rdks&&o.kalib?` (${o.kalib} min Kalibrierungsfahrt)`:''));
  if((o.druckVA??'')!==''||(o.druckHA??'')!=='')r.push(`- Reifendruck VA ${(o.druckVA??'')===''?'–':String(o.druckVA).replace('.',',')} / HA ${(o.druckHA??'')===''?'–':String(o.druckHA).replace('.',',')} bar`);
  if(o.monteur)r.push('- Monteur: '+o.monteur);return r.join('\n')}
async function custUpsert(cid,name,phone){name=String(name||'').trim();phone=String(phone||'').trim();if(!name&&!phone)return cid||'';
  if(!cid){const ex=(name&&D.customers.find(c=>n(c.name)===n(name)&&(!phone||!c.phone||nk(c.phone)===nk(phone))))||(phone&&D.customers.find(c=>c.phone&&nk(c.phone)===nk(phone)));cid=ex?.id||newId('customers')}
  const prev=D.customers.find(c=>c.id===cid)||{};const nd={name:prev.name||name,phone:prev.phone||phone,email:prev.email||''};
  if(nd.name!==prev.name||nd.phone!==prev.phone)await put('customers',cid,{...prev,...nd,createdAt:prev.createdAt||now(),updatedAt:now()});return cid}
async function auftragSave(){const fd=new FormData($('#af'));const g=k=>String(fd.get(k)||'').trim();const m=S.m;const old=m.xid?D.visits.find(y=>y.id===m.xid):null;
  const plateV=old?(veh(old.vehicleId)?.plate||''):g('plate').toUpperCase().replace(/\s+/g,' ');const key=old?old.vehicleId:pk(plateV);
  if(!key)throw new Error('Bitte das Kennzeichen eintragen.');const jobs=Object.fromEntries(JOBS.map(([k])=>[k,fd.getAll('job').includes(k)]));
  const qty=g('qty')===''?'':Number(g('qty'));const prev=old?normOrder(old.order):(m.pre||{});
  const order={...prev,jobs,time:g('time'),plate:plateV,name:g('name'),phone:g('phone'),qty,neuWo:jobs.neu?g('neuWo'):'',neuSt:jobs.neu?(g('neuWo')==='bestellt'?'bestellt/reserviert':g('neuWo')==='kunde'?'vom Kunden mitgebracht':g('neuWo')?'vorrätig':''):'',alt:jobs.neu||jobs.wechsel?g('alt'):'',altPlatz:(jobs.neu||jobs.wechsel)&&g('alt')==='einlagern'?g('altPlatz'):'',spec:g('spec'),quelle:jobs.wechsel?g('quelle'):'',lagerort:jobs.wechsel&&g('quelle')==='eingelagert'?g('lagerort'):'',fzart:g('fzart')||'PKW',repWo:jobs.rep?g('repWo'):'',felgeWo:jobs.felge?g('felgeWo'):'',felgeNeuWo:jobs.felgeneu?g('felgeNeuWo'):'',zus:zusKeep(prev.zus,fd.getAll('zus')),zusTxt:g('zusTxt'),ventilWo:jobs.ventil?g('ventilWo'):'',note:g('note'),label:m.label||prev.label||null};
  delete order._raw;delete order.art;delete order.raeder;delete order.felge;order.arb=order.arb||{};if(felgeHint(order))order.arb.wuchten=order.arb.wuchten||false;
  for(const k of ['druckVA','druckHA'])if(order[k]==null)order[k]='';order.kind=(old&&old.order?.kindSet)?old.order.kind:deriveKind(order);
  const date=g('date')||today();let v=veh(key);const isNew=!v;const km=old?old.km:(prev.km??'');
  if(fd.get('mix')&&(jobs.neu||jobs.vorb)){const sv=fmtSize(g('specVA')),sh=fmtSize(g('specHA'));if(!sv||!sh)throw new Error('Bei Mischbereifung bitte vorne und hinten die Größe eintragen.');const qv=Number(g('qtyVA'))||2,qh=Number(g('qtyHA'))||2;const extra=String(order.spec||'').replace(SIZE_RE,'').trim();
    Object.assign(order,{mix:true,specExtra:extra,specVA:sv,specHA:sh,qtyVA:qv,qtyHA:qh,qty:qv+qh,spec:`VA ${qv}× ${sv} · HA ${qh}× ${sh}${extra?' · '+extra:''}`})}else{order.mix=false;order.spec=fmtSize(order.spec)||order.spec}
  const cid=await custUpsert(v?.customerId||'',order.name,order.phone);const size=order.mix?`VA ${order.specVA} / HA ${order.specHA}`:(order.spec.match(SIZE_RE)||[''])[0];
  if(isNew){const nv={};for(const [k] of VF)nv[k]='';Object.assign(nv,{plate:plateV,land:g('land')||'automatisch',fzart:order.fzart,customerId:cid,tire:order.label?tireLine(order.label)||size:size,tires:order.label&&(order.label.size||order.label.brand)?{...order.label,qty,date}:null,nextHint:'',kmLog:[],photos:[],createdAt:now(),updatedAt:now()});await put('vehicles',key,nv)}
  else{const ch={};if(cid&&!v.customerId)ch.customerId=cid;if(order.fzart&&(v.fzart||'PKW')!==order.fzart)ch.fzart=order.fzart;if(g('land')&&v.land!==g('land'))ch.land=g('land');if(size&&!v.tire)ch.tire=size;if(order.label&&(order.label.size||order.label.brand)){ch.tires={...order.label,qty,date};ch.tire=tireLine(order.label)||v.tire||''}if(Object.keys(ch).length)await upd('vehicles',key,ch)}
  const photos=[...(old?.photos||[])];if(m.keep&&m.blob)photos.push({id:await upload(m.blob),kind:'foto',label:'Arbeitsauftrag',date});for(const j of (m.jph||[]))photos.push({id:await upload(j.blob),kind:'foto',label:j.label,date});m.jph=[];
  const id=m.xid||newId('visits');
  const doc={...(old?clean(old):{}),vehicleId:key,type:'auftrag',status:old?.status||'offen',date,km:km===''||km==null?'':Number(km),helpers:old?(old.helpers||[]):(dayHelpers()||[]),work:auftragText(order),parts:jobs.neu&&order.spec?`${order.qty?order.qty+'× ':''}${order.spec} (neu)`:'',custNote:order.note,order,photos,createdAt:old?.createdAt||now(),updatedAt:now()};delete doc.id;
  await put('visits',id,doc);if(doc.km!=='')await vehAfterVisit(veh(key),date,doc.km);
  S.cur=key;toast(m.xid?'Auftrag gespeichert':isNew?'Neue Akte angelegt, Auftrag hinterlegt':'Auftrag in der bestehenden Akte hinterlegt');if(!m.xid)await autoStart(id,m.opened);schedule();m.xid?infoForm(id):orderMenu(id)}
/* ---------- Reparaturauftrag: 1. Auftrag anlegen, 2. Gemachte Arbeit ---------- */
const REPK=['Licht / Elektrik','Achsvermessung','Bremsen','Motor','Getriebe / Kupplung','Fahrwerk / Lenkung','Abgasanlage','Klima / Heizung','Inspektion / Service','Diagnose / Fehlerspeicher','Karosserie / Glas','Sonstiges'];
const REPCHK=[['probe','Probefahrt gemacht'],['funktion','Funktion geprüft – alles i. O.'],['fs','Fehlerspeicher ausgelesen / gelöscht'],['info','Kunde informiert']];
const isRep=o=>o?.mode==='rep';const isQuick=o=>o?.mode==='rep'&&!!o.quick;const isGlas=o=>o?.mode==='rep'&&!!o.glas;const repName=o=>o?.quick?'Schnellservice':o?.glas?'Windschutzscheibe':'Reparatur';
const GK=['Frontscheibe erneuern','Steinschlag reparieren','Heckscheibe erneuern','Seitenscheibe erneuern','Kamera kalibrieren','Sonstiges'];const catsOf=o=>o?.quick?QK:o?.glas?GK:REPK;
/* ---------- Fahrzeug-Hinweise: selbst eingetragen, erscheinen beim passenden Auftrag ---------- */
const HAREA=[['glas','Windschutzscheibe'],['tire','Reifen'],['rep','Reparatur'],['all','Bei jeder Arbeit']];
const hWords=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
/* Wort passt, wenn es gleich ist oder nur Buchstaben folgen: 320 passt zu 320d, A4 aber nicht zu A45 */
const hStart=(w,h)=>w===h||(h.length>1&&w.startsWith(h)&&/[a-z]/.test(w[h.length])&&/\d$/.test(h));
function hintMake(a,b){const x=markeOf(a),y=markeOf(b);if(x||y)return x===y;const p=hWords(a).join(''),q=hWords(b).join('');return !!p&&!!q&&(p===q||(Math.min(p.length,q.length)>2&&(p.startsWith(q)||q.startsWith(p))))}
function hintModel(h,c){const H=hWords(h);if(!H.length)return true;const W=hWords([c.model,c.series,c.typ].filter(Boolean).join(' '));if(H.every(x=>W.some(w=>hStart(w,x))))return true;const j=H.join('');return [c.model,c.series].some(m=>hWords(m).join('')===j)||W.includes(j)}
const hintAreas=o=>isQuick(o)?['all','rep']:isGlas(o)?['all','glas']:isRep(o)?['all','rep',...((o.cats||[]).includes('Karosserie / Glas')?['glas']:[])]:['all','tire',...((o?.zus||[]).includes('Karosserie / Glas')?['glas']:[])];
function hintsFor(c,areas){if(!c?.make)return [];return D.hints.filter(h=>areas.includes(h.area||'all')&&hintMake(h.make,c.make)&&hintModel(h.model,c)&&!(c.year&&((h.yearFrom&&Number(c.year)<Number(h.yearFrom))||(h.yearTo&&Number(c.year)>Number(h.yearTo))))).sort((a,b)=>(b.model?1:0)-(a.model?1:0)||String(a.createdAt||'').localeCompare(String(b.createdAt||'')))}
const hintCar=h=>[h.make,h.model||'(alle Modelle)'].join(' ');const hintYears=h=>h.yearFrom||h.yearTo?'Bj. '+(h.yearFrom&&h.yearTo?h.yearFrom+'–'+h.yearTo:h.yearFrom?'ab '+h.yearFrom:'bis '+h.yearTo):'';
const hintHTML=(L,car)=>`<div class="whint" role="note"><b class="wht">${ic('warn')}Achtung${car?' – '+esc(car):''}</b><ul>${L.map(h=>lines(h.text).map((t,i)=>`<li>${esc(t)}${i===0&&hintYears(h)?` <span class="small mute">(${esc(hintYears(h))})</span>`:''}</li>`).join('')).join('')}</ul></div>`;
/* full: auch ohne Treffer anzeigen, dass (noch) nichts eingetragen ist */
function hintBox(x,full,ro){const v=veh(x.vehicleId);const L=hintsFor(v,hintAreas(x.order));const car=[v?.make,v?.model].filter(Boolean).join(' ');const area=isGlas(x.order)?'glas':isRep(x.order)?'rep':'tire';
  const add=ro?'':`<button type="button" class="btn sm ghost" data-act="hintnew" data-x="${esc(x.id)}" data-a="${area}">${ic('plus')}Hinweis eintragen</button>`;
  if(L.length)return hintHTML(L,car)+(full&&add?`<div class="row">${add}</div>`:'');if(!full||ro)return '';
  if(!v?.make||!v?.model)return `<div class="whint leer"><span>Hersteller und Modell fehlen noch – ohne sie kann ich keine Hinweise zeigen.</span><button type="button" class="btn sm" data-act="vehedit" data-id="${esc(x.vehicleId)}">${ic('edit')}Fahrzeug eintragen</button></div>`;
  return `<div class="row between" style="gap:8px"><span class="mute small">Noch kein Hinweis für ${esc(car)}.</span>${add}</div>`}
function hintCard(area){const L=D.hints.filter(h=>!area||h.area===area||h.area==='all').sort((a,b)=>hintCar(a).localeCompare(hintCar(b)));
  return `<div class="card"><div class="row between"><h2>Worauf achten? (${L.length})</h2><button class="btn sm pri" data-act="hintnew" data-a="${area||'glas'}">${ic('plus')}Hinweis</button></div>${L.length?L.map(h=>`<button class="li hintli" data-act="hintedit" data-id="${esc(h.id)}" style="width:100%;text-align:left"><span class="grow"><b>${esc(hintCar(h))}</b> <span class="mute small">${esc([hintYears(h),(HAREA.find(a=>a[0]===h.area)||HAREA[3])[1]].filter(Boolean).join(' · '))}</span><span class="small" style="display:block;white-space:pre-wrap">${esc(h.text)}</span></span></button>`).join(''):empty('Noch nichts eingetragen. Trag hier pro Fahrzeug ein, worauf du achten musst. Beim passenden Auftrag erscheint es als Warnhinweis.')}</div>`}
function hintForm(id,pre={}){const h=id?D.hints.find(y=>y.id===id):null;const o=h||pre;S.m={type:'hint',id:h?.id||null,back:pre.back||null};const cur=o.area||'glas';
  modal(h?'Hinweis bearbeiten':'Neuer Fahrzeug-Hinweis',`<form id="hf" class="stack-v" onsubmit="return false"><div class="fgrid"><label class="f">Hersteller *<input name="make" list="hMakes" value="${esc(o.make||'')}" placeholder="z. B. Ford" autocomplete="off"></label><label class="f">Modell (leer = alle Modelle)<input name="model" value="${esc(o.model||'')}" placeholder="z. B. Fiesta" autocomplete="off"></label></div><datalist id="hMakes">${[...new Set(D.vehicles.map(v=>v.make).filter(Boolean))].sort().map(m=>`<option value="${esc(m)}">`).join('')}</datalist>
  <label class="f">Worauf achten? * (jede Zeile ein Punkt)<textarea name="text" rows="5" placeholder="z. B. Regensensor vorsichtig lösen&#10;Zierleiste vorher bestellen">${esc(o.text||'')}</textarea></label>
  <label class="f">Bei welcher Arbeit anzeigen?<select name="area">${HAREA.map(([k,l])=>`<option value="${k}"${k===cur?' selected':''}>${l}</option>`).join('')}</select></label>
  <div class="fgrid"><label class="f">Baujahr von (optional)<input name="yearFrom" type="number" inputmode="numeric" value="${esc(o.yearFrom||'')}"></label><label class="f">Baujahr bis (optional)<input name="yearTo" type="number" inputmode="numeric" value="${esc(o.yearTo||'')}"></label></div>
  <div class="row"><button type="button" class="btn pri" data-act="hintsave">Speichern</button><button type="button" class="btn" data-act="close">Abbrechen</button>${h?`<button type="button" class="btn danger" data-act="hintdel" data-id="${esc(h.id)}">Löschen</button>`:''}</div></form>`)}
async function hintSave(){const f=new FormData($('#hf'));const g=k=>String(f.get(k)||'').trim();const m=S.m;if(!g('make'))throw new Error('Bitte den Hersteller eintragen.');if(!g('text'))throw new Error('Bitte eintragen, worauf du achten musst.');
  const Y=['yearFrom','yearTo'].map(k=>g(k)===''?'':Number(g(k)));if(Y.some(y=>y!==''&&(y<1900||y>2100)))throw new Error('Bitte das Baujahr mit vier Ziffern eintragen.');if(Y[0]&&Y[1]&&Y[0]>Y[1])throw new Error('„Baujahr von“ liegt nach „Baujahr bis“.');
  const old=m.id?D.hints.find(y=>y.id===m.id):null;await put('hints',m.id||newId(),{...(old?clean(old):{}),make:g('make'),model:g('model'),text:g('text'),area:g('area')||'glas',yearFrom:Y[0],yearTo:Y[1],createdAt:old?.createdAt||now(),updatedAt:now()});
  closeM();toast('Hinweis gespeichert');schedule();if(m.back&&ordOf(m.back))infoForm(m.back)}
/* Scheibenauftrag anlegen: Hinweise schon beim Eintippen von Hersteller und Modell */
function glasHints(){const f=$('#rf'),b=$('#glHints');if(!f||!b)return;const v=veh(pk(f.elements.plate.value))||{};const mk=f.elements.make.value.trim(),mo=f.elements.model.value.trim();const same=nk(v.make)===nk(mk)&&nk(v.model)===nk(mo);const c=same?{...v,make:mk,model:mo}:{make:mk,model:mo};
  const L=hintsFor(c,['all','glas']);b.innerHTML=L.length?hintHTML(L,[mk,mo].filter(Boolean).join(' ')):mk&&mo?'<span class="mute small">Noch kein Hinweis für dieses Fahrzeug eingetragen.</span>':''}
const QK=['Leuchtmittel / Birne','Lichtanlage prüfen','Scheibenwischer','Scheibenwaschwasser','Kühlflüssigkeit prüfen / auffüllen','Öl prüfen / nachfüllen','AdBlue auffüllen','Reifendruck prüfen','Batterie prüfen','Batterie wechseln','Fehlerspeicher lesen','Fehlerspeicher löschen','Bremsflüssigkeit prüfen','Innenraumfilter','Kennzeichen montieren','Ventilkappen','Sonstiges'];
const repSum=o=>[(o.cats||[]).join(', '),o.task].filter(Boolean).join(' – ');
function repText(o){const r=[`${repName(o)}${o.time?' '+o.time+' Uhr':''}${(o.cats||[]).length?': '+o.cats.join(', '):''}`];if(o.task)r.push('- Auftrag: '+o.task);if(o.auftrNr)r.push('- Auftrags-Nr.: '+o.auftrNr);if(o.befund)r.push('- Befund: '+o.befund);if(o.done)r.push('- Gemacht: '+o.done);if((o.zus||[]).some(isAV))r.push('- '+avTxt(o));
  const c=REPCHK.filter(([k])=>o.rchk?.[k]).map(x=>x[1]);if(c.length)r.push('- '+c.join(', '));return r.join('\n')}
/* ---------- Arbeitskarte / Werkstatt-Auftrag (Reparatur) lesen ---------- */
const KL={typ:/fahrzeug-?\s*typ/i,plate:/amtl\.?\s*kenn[a-z]*\.?/i,vin:/(fahrzeug-?\s*)?ident[a-z.-]*nr\.?|fahrgestell[a-z.-]*/i,motor:/motor-?\s*nr\.?/i,kba:/kba-?\s*nr\.*/i,ez:/zul\.?\s*-?\s*dat[a-z]*\.?/i,km:/km-?\s*stand/i,auftr:/auftr[a-z]*\.?\s*-?\s*nr\.?/i,tel:/^telefon/i,mobil:/(kunde-?\s*)?mobil:?/i,kdnr:/kd\.?\s*-?\s*nr\.?|kunden-?nr\.?/i,annahme:/annahme\s*datum|annahme/i,hu:/n[äa]chste\s*hu\s*\/?\s*(au)?/i,berater:/kd-?\s*berater|berater/i};
async function rotBlob(blob,deg){if(typeof createImageBitmap!=='function')return null;const im=await createImageBitmap(blob);const c=document.createElement('canvas');const sw=deg%180!==0;c.width=sw?im.height:im.width;c.height=sw?im.width:im.height;const x=c.getContext('2d');x.translate(c.width/2,c.height/2);x.rotate(deg*Math.PI/180);x.drawImage(im,-im.width/2,-im.height/2);
  return await new Promise(r=>c.toBlob(b=>r(b),'image/jpeg',0.9))}
const karteScore=t=>Object.values(KL).filter(re=>String(t||'').split('\n').some(l=>re.test(l))).length;
function ocrRows(res){const L=[];for(const b of res?.blocks||[])for(const l of b.lines||[]){const r=l.boundingBox;if(r&&String(l.text||'').trim())L.push({t:String(l.text).trim(),x:r.left,y:r.top,r:r.right,b:r.bottom,h:Math.max(1,r.bottom-r.top)})}
  if(!L.length)return null;L.sort((a,b)=>(a.y+a.b)-(b.y+b.b));const rows=[];
  for(const l of L){const c=(l.y+l.b)/2;const row=rows.slice(-5).find(r=>Math.abs(r.c-c)<Math.min(r.h,l.h)*0.6);if(row){row.items.push(l);row.h=Math.max(row.h,l.h)}else rows.push({c,h:l.h,items:[l]})}
  rows.forEach(r=>r.items.sort((a,b)=>a.x-b.x));return rows.map(r=>r.items.map(i=>i.t))}
function parseKarte(text,res){const rows=ocrRows(res)||String(text||'').split('\n').map(l=>[l.trim()]).filter(r=>r[0]);const k={};
  const isL=c=>Object.values(KL).some(r=>{const m=c.match(r);return m&&m.index<3});const after=(cells,re)=>{for(let i=0;i<cells.length;i++){const m=cells[i].match(re);if(m&&m.index<3){const rest=cells[i].slice(m.index+m[0].length).replace(/^[\s.:]+/,'').trim();const out=[];if(rest&&!isL(rest))out.push(rest);for(const c of cells.slice(i+1)){if(isL(c)||/^datum\b/i.test(c)||/^seite\b/i.test(c))break;out.push(c)}return out.join(' ').trim()}}return null};
  for(const cells of rows)for(const [f,re] of Object.entries(KL)){if(k[f])continue;const v=after(cells,re);if(v)k[f]=v.replace(/^[:.\s]+/,'')}
  const flat=rows.map(r=>r.join(' ')),first=rows.map(r=>r[0]||''),all=flat.join('\n');
  // Kunde: Zeile nach Herr/Frau/Firma, danach Straße und PLZ Ort
  const hi=first.findIndex(l=>/^(herr|frau|firma|familie)\b/i.test(l.trim()));if(hi>=0){const rest=first[hi].replace(/^(herr|frau|firma|familie)\b/i,'').trim();const nm=rest||first[hi+1]||'';k.anrede=first[hi].match(/^(herr|frau|firma|familie)/i)[1];
    k.name=isL(nm)?'':nm.trim();const tail=first.slice(hi+(rest?1:2),hi+6);const st=tail.find(l=>/[a-zäöüß]{3,}.*\s\d+\s*[a-z]?$/i.test(l)&&!/gmbh/i.test(l));const pl=tail.find(l=>/\b(D-)?\d{5}\b\s+\S/.test(l)&&!/gmbh/i.test(l));
    k.addr=[st,pl&&pl.replace(/^D-/,'')].filter(Boolean).join(', ')}
  // Name "Nachname Vorname" → "Vorname Nachname"
  if(k.name&&/^[A-ZÄÖÜ][a-zäöüß-]+\s+[A-ZÄÖÜ][a-zäöüß-]+$/.test(k.name)){const [a,b]=k.name.split(/\s+/);k.name=b+' '+a}
  // Positionen nach "Pos. Nummer Bezeichnung"
  const pi=flat.findIndex(l=>/pos\.?\s*(nummer|nr)/i.test(l)||/bezeichnung/i.test(l));k.pos=[];if(pi>=0)for(const l of flat.slice(pi+1,pi+14)){const m=l.match(/^\s*\d{1,3}\s+(.{3,})$/);if(m&&!/seite|summe|datum/i.test(m[1]))k.pos.push(m[1].replace(/\s+\d+([.,]\d+)?\s*(stk|st)?\.?$/i,'').trim())}
  const vin=(k.vin||all).toUpperCase().replace(/[\s-]/g,'').match(/[A-HJ-NPR-Z0-9]{17}/);k.vin=vin?vin[0]:'';
  const kb=String(k.kba||'').toUpperCase().replace(/\s/g,'').match(/^(\d{4})([A-Z0-9]{3})/);if(kb){k.hsn=kb[1];k.tsn=kb[2]}
  const dt=s=>{const m=String(s||'').match(/(\d{1,2})\.(\d{1,2})\.(\d{2,4})/);if(!m)return '';const y=m[3].length===2?'20'+m[3]:m[3];return `${y}-${m[2].padStart(2,'0')}-${m[1].padStart(2,'0')}`};
  k.ez=dt(k.ez);k.annahme=dt(k.annahme);const kmv=String(k.km||'').replace(/[.\s]/g,'').match(/^\d+/);k.km=kmv&&Number(kmv[0])>0?Number(kmv[0]):'';
  k.plate=String(k.plate||'').toUpperCase().trim().replace(/\s+/g,' ');if(!k.plate||!/\d/.test(k.plate))k.plate=pickPlate(all)||'';
  const ph=s=>{const m=String(s||'').replace(/[^\d+ /-]/g,' ').match(/(\+?\d[\d /-]{6,}\d)/);return m?m[1].replace(/\s+/g,' ').trim():''};k.phone=ph(k.mobil)||ph(k.tel);
  k.auftr=(String(k.auftr||'').match(/\d{4,}/)||[''])[0];k.kdnr=(String(k.kdnr||'').match(/\d{3,}/)||[''])[0];
  if(k.typ){const t=k.typ.trim();const m=t.match(/^(\S+)\s+(.+)$/);k.make=m?m[1]:t;k.model=m?m[2]:''}
  if(k.hu&&!/\d/.test(k.hu))k.hu='';
  return k}
function karteCats(pos){const t=pos.join(' ').toLowerCase();const C=[];const add=(re,c)=>{if(re.test(t)&&!C.includes(c))C.push(c)};
  add(/scheibe|glas|spiegel|karosser|delle|stoßfänger|tür/,'Karosserie / Glas');add(/brems/,'Bremsen');add(/licht|lampe|birne|elektr|batter|steuerger/,'Licht / Elektrik');add(/inspektion|service|ölwechsel|öl\b|filter/,'Inspektion / Service');
  add(/klima|heizung/,'Klima / Heizung');add(/auspuff|abgas|kat\b|dpf/,'Abgasanlage');add(/kupplung|getriebe/,'Getriebe / Kupplung');add(/achsverm|vermessung|spur\s*einst/,'Achsvermessung');add(/fahrwerk|lenk|stoßd|feder|achs(?!verm)|querlenker|spurst/,'Fahrwerk / Lenkung');
  add(/motor|zahnriemen|steuerkette|zündkerz/,'Motor');add(/fehler|diagnose/,'Diagnose / Fehlerspeicher');return C}
async function karteScan(src,glas){let shot;try{shot=src==='gal'?(await choosePhotos(false))[0]:await takePhoto()}catch(e){return toast(e.message,true)}if(!shot)return;
  modal('Arbeitskarte',`<div class="row"><span class="spin"></span>Arbeitskarte wird gelesen …</div>`);let k={},info='';
  try{let t=await ocrText(shot),res=S.ocrRes,best=karteScore(t);
    if(best<4){for(const deg of [90,270,180]){let b=null;try{b=await rotBlob(shot.blob,deg)}catch(e){}if(!b)break;const t2=await ocrText({blob:b});const sc=karteScore(t2);if(sc>best){best=sc;t=t2;res=S.ocrRes}if(best>=4)break}}
    if(t==null)info=ocrNA()+' – bitte die Felder ausfüllen.';else{k=parseKarte(t,res);const n=['plate','name','phone','km','vin','hsn','typ','ez','auftr','kdnr'].filter(f=>k[f]).length+(k.pos?.length?1:0);
      info=n?`${n} Angaben von der Arbeitskarte gelesen – bitte kurz prüfen.`:'Auf dem Foto wurde nichts erkannt. Karte gerade, scharf und formatfüllend fotografieren – oder die Felder selbst ausfüllen.'}}
  catch(e){info=esc(e.message)+' – bitte die Felder selbst ausfüllen.'}
  const o={plate:k.plate||'',name:k.name||'',phone:k.phone||'',km:k.km||'',date:k.annahme&&k.annahme<=today()?today():today(),task:(k.pos||[]).join('\n'),cats:glas?[]:karteCats(k.pos||[]),glas:!!glas,make:k.make||'',model:k.model||'',karte:k,kinfo:info,kblob:shot.blob};repForm(o)}
function karteBox(k,info){if(!k&&!info)return '';const r=(l,v)=>v?`<div><span class="mute">${l}:</span> <b>${esc(v)}</b></div>`:'';
  return `<div class="c2 small" style="border-left:4px solid var(--m1)"><div style="margin-bottom:6px">${info||''}</div>${k?`<div class="fgrid" style="gap:2px 14px">${r('Fahrzeug',k.typ)}${r('FIN',k.vin)}${r('HSN/TSN',k.hsn?k.hsn+' / '+k.tsn:'')}${r('Erstzulassung',k.ez?fd(k.ez):'')}${r('Auftrags-Nr.',k.auftr)}${r('Kunden-Nr.',k.kdnr)}${r('Adresse',k.addr)}${r('Motor-Nr.',k.motor)}${r('Nächste HU/AU',k.hu)}</div><p class="mute" style="margin:6px 0 0">Fahrzeugdaten werden beim Anlegen in die Akte übernommen (nur leere Felder).</p>`:''}</div>`}
function repForm(o={},xid=null){const x=xid?D.visits.find(y=>y.id===xid):null;if(x)o={...(x.order||{}),date:x.date,km:x.km,plate:veh(x.vehicleId)?.plate||x.order?.plate||''};o.date=o.date||today();
  const q=!!o.quick,gl=!!o.glas;const K=catsOf(o);if(gl){const gv=x?veh(x.vehicleId):veh(pk(o.plate));if(gv){o.make=gv.make||o.make;o.model=gv.model||o.model}}S.m={type:'rep',opened:now(),xid,quick:q,glas:gl,karte:o.karte||null,kblob:o.kblob||null};const inp=(k,l,t='text',ex='')=>`<label class="f">${l}<input name="${k}" type="${t}" value="${esc(o[k]??'')}"${ex}></label>`;
  modal(xid?repName(o)+' bearbeiten – '+o.plate:q?'Schnellservice':gl?'Scheibenauftrag anlegen':'Reparaturauftrag anlegen',`<form id="rf" class="stack-v" onsubmit="return false">${karteBox(o.karte,o.kinfo)}${o.kblob?`<label class="row small" style="gap:8px"><input type="checkbox" name="kkeep" value="1"> Foto der Arbeitskarte mit speichern</label>`:''}
  ${q?`<div class="fgrid">${xid?`<label class="f">Kennzeichen<span class="row" style="gap:6px;flex-wrap:nowrap"><input name="plate" value="${esc(o.plate)}" readonly style="flex:1"><button type="button" class="btn sm" data-act="vehedit" data-id="${esc(x.vehicleId)}">Ändern</button></span></label>`:inp('plate','Kennzeichen *','text',' data-inp="aplate" autocapitalize="characters" autocomplete="off" placeholder="z. B. BOR-AB 123"')}</div>`:`<div class="fgrid">${inp('date','Datum','date')}${inp('time','Termin (Uhrzeit)','time')}${xid?`<label class="f">Kennzeichen<span class="row" style="gap:6px;flex-wrap:nowrap"><input name="plate" value="${esc(o.plate)}" readonly style="flex:1"><button type="button" class="btn sm" data-act="vehedit" data-id="${esc(x.vehicleId)}">Ändern</button></span></label>`:inp('plate','Kennzeichen *','text',' data-inp="aplate" autocapitalize="characters" autocomplete="off" placeholder="z. B. BOR-AB 123"')}</div>`}
  <div id="aMatch">${xid?'':aMatch(o.plate)}</div>
  ${gl?`<div class="fgrid">${inp('make','Hersteller','text',' data-inp="glcar" autocomplete="off" placeholder="z. B. Ford"')}${inp('model','Modell','text',' data-inp="glcar" autocomplete="off" placeholder="z. B. Fiesta"')}</div><div id="glHints"></div>`:''}
  ${landChips(o.plate)}${fzChips(o.fzart||veh(pk(o.plate))?.fzart)}
  ${q?'':`<div class="fgrid">${inp('name','Kunde')}${inp('phone','Telefon','tel')}${inp('km','Kilometerstand','number',' inputmode="numeric"')}</div>`}
  <h3>${q?'Was wird gemacht? (antippen)':'Bereich'}</h3><div class="row" style="gap:8px">${K.map(k=>`<label class="chip${(o.cats||[]).includes(k)?' on':''}" style="display:inline-flex;gap:6px;align-items:center"><input type="checkbox" name="cat" value="${esc(k)}" data-chg="rcat" style="display:none"${(o.cats||[]).includes(k)?' checked':''}>${esc(k)}</label>`).join('')}</div>
  <label class="f">${q?'Sonstiges / genauer':'Was soll gemacht werden? / Was sagt der Kunde?'}<textarea name="task" placeholder="${q?'z. B. Wischerblätter vorne, H7 links':gl?'z. B. Steinschlag im Sichtfeld, Scheibe mit Heizung':'z. B. Abblendlicht links geht nicht, Rücklicht flackert'}">${esc(o.task||'')}</textarea></label>
  <div class="row" style="gap:6px"><button type="button" class="btn sm" data-act="ajph" data-l="Fehlerspeicher" data-t="#jphFs">${ic('cam')}Foto Fehlerspeicher</button><button type="button" class="btn sm ghost" data-act="ajph" data-g="1" data-l="Fehlerspeicher" data-t="#jphFs">Galerie</button><span id="jphFs" class="row" style="gap:6px">${jphThumbs('Fehlerspeicher')}</span></div>
  <label class="f">Bemerkung<textarea name="note" placeholder="z. B. Kunde wartet, Ersatzwagen">${esc(o.note||'')}</textarea></label>
  ${q?`<details${xid?' open':''}><summary class="mute">Mehr Angaben (Kunde, Telefon, Km, Datum)</summary><div class="fgrid" style="margin-top:10px">${inp('name','Kunde')}${inp('phone','Telefon','tel')}${inp('km','Kilometerstand','number',' inputmode="numeric"')}${inp('date','Datum','date')}${inp('time','Uhrzeit','time')}</div></details>`:''}
  <div class="row">${q&&!xid?`<button type="button" class="btn pri" data-act="rsavedone">${ic('check')}Sofort erledigt</button>`:''}<button type="button" class="btn${q&&!xid?'':' pri'}" data-act="rsave">${xid?'Speichern':'Auftrag anlegen'}</button><button type="button" class="btn" data-act="close">Abbrechen</button>${xid?`<button type="button" class="btn danger" data-act="visitdel" data-id="${esc(xid)}">Löschen</button>`:''}</div></form>`);if(gl)glasHints()}
async function repSave(qd=false){const fd=new FormData($('#rf'));const g=k=>String(fd.get(k)||'').trim();const m=S.m;const old=m.xid?D.visits.find(y=>y.id===m.xid):null;
  const plateV=old?(veh(old.vehicleId)?.plate||''):g('plate').toUpperCase().replace(/\s+/g,' ');const key=old?old.vehicleId:pk(plateV);if(!key)throw new Error('Bitte das Kennzeichen eintragen.');
  const cats=fd.getAll('cat');if(!cats.length&&!g('task'))throw new Error('Bitte einen Bereich antippen oder eintragen, was gemacht werden soll.');
  const km=g('km')===''?'':Math.round(Number(g('km')));if(km!==''&&(!isFinite(km)||km<0))throw new Error('Ungültiger Kilometerstand.');
  const q=!!m.quick;const prev=old?.order||{};const order={...prev,mode:'rep',quick:q,...(m.glas?{glas:true}:{}),fzart:g('fzart')||'PKW',time:g('time'),plate:plateV,name:g('name'),phone:g('phone'),cats,task:g('task'),note:g('note'),...(m.karte?{auftrNr:m.karte.auftr||'',kdNr:m.karte.kdnr||'',addr:m.karte.addr||''}:{})};order.kind=prev.kindSet?prev.kind:(cats[0]||repName(m));if(qd){if(!order.time){const n=new Date();order.time=String(n.getHours()).padStart(2,'0')+':'+String(n.getMinutes()).padStart(2,'0')}order.done=[...cats,g('task')].filter(Boolean).join(', ');order.rchk={funktion:true}}
  const date=g('date')||today();let v=veh(key);const isNew=!v;const cid=await custUpsert(v?.customerId||'',order.name,order.phone);
  if(isNew){const nv={};for(const [k] of VF)nv[k]='';Object.assign(nv,{plate:plateV,land:g('land')||'automatisch',fzart:order.fzart,customerId:cid,nextHint:'',kmLog:[],photos:[],createdAt:now(),updatedAt:now()});await put('vehicles',key,nv)}
  else{const ch={};if(cid&&!v.customerId)ch.customerId=cid;if(order.fzart&&(v.fzart||'PKW')!==order.fzart)ch.fzart=order.fzart;if(g('land')&&v.land!==g('land'))ch.land=g('land');if(Object.keys(ch).length)await upd('vehicles',key,ch)}
  if(m.karte){const k=m.karte,cv=veh(key),ch={};for(const [f,val] of [['make',k.make],['model',k.model],['typ',k.typ&&!k.model?k.typ:''],['hsn',k.hsn],['tsn',k.tsn],['ez',k.ez],['year',k.ez?Number(k.ez.slice(0,4)):''],['vin',k.vin],['motorNr',k.motor]])if(val&&(cv[f]==null||cv[f]===''))ch[f]=val;if(Object.keys(ch).length)await upd('vehicles',key,ch)}
  if(m.glas){const cv=veh(key),ch={};for(const f of ['make','model'])if(g(f)&&g(f)!==cv[f])ch[f]=g(f);if(Object.keys(ch).length)await upd('vehicles',key,{...ch,updatedAt:now()})}
  if(m.kblob&&fd.get('kkeep'))(m.jph=m.jph||[]).push({blob:m.kblob,label:'Arbeitskarte'});
  const id=m.xid||newId('visits');
  const rph=[...(old?.photos||[])];for(const j of (m.jph||[]))rph.push({id:await upload(j.blob),kind:'foto',label:j.label,date});m.jph=[];
  const doc={...(old?clean(old):{}),vehicleId:key,type:'auftrag',status:qd?'erledigt':old?.status||'offen',...(qd?{doneAt:date}:{}),date,km,helpers:old?(old.helpers||[]):(dayHelpers()||[]),work:repText(order),custNote:order.note,order,photos:rph,createdAt:old?.createdAt||now(),updatedAt:now()};delete doc.id;
  await put('visits',id,doc);if(km!=='')await vehAfterVisit(veh(key),date,km);S.cur=key;
  if(qd){closeM();toast('Schnellservice erledigt ✓'+(isNew?' – neue Akte angelegt':''));schedule();return}
  const W=repName(m);toast(m.xid?'Auftrag gespeichert':isNew?'Neue Akte angelegt, '+W+' hinterlegt':W+' in der bestehenden Akte hinterlegt');if(!m.xid)await autoStart(id,m.opened);schedule();m.xid?infoForm(id):orderMenu(id)}
function repDone(id){const x=D.visits.find(y=>y.id===id);if(!x)return;const v=veh(x.vehicleId);const o=x.order||{};S.m={type:'repdone',id};
  const hl=[...new Set([...others(),...(x.helpers||[])])].filter(h=>n(h)!==n(x.createdBy||meName()));const ph=(x.photos||[]).filter(p=>p.label!=='Arbeitsauftrag');
  modal((v?.plate||'')+' – Gemachte Arbeit',`<form id="rd" class="stack-v" onsubmit="return false">${ordTabs(id,'done')}${hintBox(x,false,true)}
  <div class="c2 small" style="${tint(x.createdBy)}"><b>${repName(o)}${o.time?' '+esc(o.time)+' Uhr':''}</b>${esc(custOf(v)?.name||o.name||'')?' · '+esc(custOf(v)?.name||o.name):''}${(o.cats||[]).length?`<div><b>${esc(o.cats.join(', '))}</b></div>`:''}${o.task?`<div style="white-space:pre-wrap">${esc(o.task)}</div>`:''}${o.note?`<div class="mute" style="white-space:pre-wrap">${esc(o.note)}</div>`:''}
    <div class="row" style="margin-top:6px"><button type="button" class="btn sm ghost" data-act="dwedit" data-id="${esc(id)}">Auftrag bearbeiten</button><button type="button" class="btn sm ghost" data-act="goakte" data-id="${esc(x.vehicleId)}" data-o="${esc(x.id)}">Akte öffnen</button></div></div>
  <div class="row" id="dwTimer" style="gap:6px">${timerCtl(x,true)}</div><div id="dwTimes">${timesSec(x)}</div>
  ${o.quick?'':avSection(o)}
  <label class="f">Befund / Ursache<textarea name="befund" placeholder="z. B. Leuchtmittel H7 links defekt, Masse am Rücklicht korrodiert">${esc(o.befund||'')}</textarea></label>
  <label class="f">Was wurde gemacht?<textarea name="done" placeholder="z. B. Leuchtmittel getauscht, Massepunkt gereinigt, Scheinwerfer eingestellt">${esc(o.done||'')}</textarea></label>
  <label class="f">Teile (eine Zeile pro Teil)<textarea name="parts" placeholder="z. B. 1× H7 Leuchtmittel&#10;1× Stecker Rücklicht">${esc(x.parts||'')}</textarea></label>
  <label class="f">Mängel / Empfehlung für den Kunden<textarea name="defects" placeholder="z. B. Bremsbeläge hinten bald fällig">${esc(x.defects||'')}</textarea></label>
  <div class="chks">${REPCHK.map(([k,l])=>`<label class="row"><input type="checkbox" name="rchk" value="${k}"${o.rchk?.[k]?' checked':''}> ${l}</label>`).join('')}</div>
  <div class="fgrid"><label class="f">Kilometerstand<input name="km" type="number" inputmode="numeric" value="${esc(x.km??'')}"></label>
    <label class="f">Art der Arbeit (für die Statistik)<input name="kind" list="repKinds" value="${esc(o.kind||(o.cats||[])[0]||'Reparatur')}"></label><datalist id="repKinds">${catsOf(o).map(k=>`<option value="${esc(k)}">`).join('')}</datalist></div>
  <h3>Wer hat mitgearbeitet?</h3><div class="small">${dot(x.createdBy||meName())} <b>${esc(x.createdBy||meName())}</b></div>
  ${hl.length?`<div class="chks">${hl.map(h=>`<label class="row"><input type="checkbox" name="helper" value="${esc(h)}"${(x.helpers||[]).includes(h)?' checked':''}> ${dot(h)} ${esc(h)}</label>`).join('')}</div>`:''}
  <h3>Fotos</h3><div class="row" id="dwPh" style="gap:6px">${ph.map(phThumb).join('')||'<span class="mute small">Noch keine Fotos.</span>'}</div>
  <div class="row" id="dwPhB">${phBtns(x,ph)}</div>
  <label class="f">Bemerkung zur Arbeit<textarea name="notes">${esc(x.notes||'')}</textarea></label>
  <div class="row"><button type="button" class="btn pri" data-act="rdfinish">${x.status==='erledigt'?'Speichern':'Fertig – Auftrag abschließen'}</button>${x.status==='erledigt'?'':'<button type="button" class="btn" data-act="rdsave">Zwischenspeichern</button>'}<button type="button" class="btn ghost" data-act="close">Schließen</button></div></form>`);hydrate()}
function avCheck(finish,x,zs){if(finish&&avOn({cats:x.order?.cats,zus:zs})&&!zs.includes(AVOUT)&&!S.m.avWarned){S.m.avWarned=true;throw new Error('Achsvermessung: Ausgangsvermessung ist noch nicht abgehakt. Nochmal tippen zum Abschließen.')}}
async function repDoneSave(finish){const fd=new FormData($('#rd'));const g=k=>String(fd.get(k)||'').trim();const x=D.visits.find(y=>y.id===S.m.id);
  const km=g('km')===''?'':Math.round(Number(g('km')));if(km!==''&&(!isFinite(km)||km<0))throw new Error('Ungültiger Kilometerstand.');
  const zs=zusDone(x.order?.zus,fd.getAll('zus'));avCheck(finish,x,zs);
  if(finish&&!g('done')&&!zs.some(isAV)&&!S.m.warned){S.m.warned=true;throw new Error('Noch nicht eingetragen, was gemacht wurde. Nochmal tippen zum Abschließen.')}
  const sel=fd.getAll('rchk');const kind=g('kind')||(x.order?.cats||[])[0]||'Reparatur';
  const order={...x.order,zus:zs,befund:g('befund'),done:g('done'),rchk:Object.fromEntries(REPCHK.map(([k])=>[k,sel.includes(k)])),kind,kindSet:kind!==((x.order?.cats||[])[0]||'Reparatur')};
  const ch={order,km,parts:g('parts'),defects:g('defects'),notes:g('notes'),helpers:$('#rd input[name=helper]')?fd.getAll('helper'):(x.helpers||[]),work:repText(order)};
  if(finish&&x.status!=='erledigt'){ch.times=closeSegs(x);ch.status='erledigt';ch.doneAt=today()}
  await upd('visits',x.id,ch);if(km!=='')await vehAfterVisit(veh(x.vehicleId),x.date,km);
  if(finish){closeM();toast(repName(x.order)+' abgeschlossen'+((ch.times||[]).length?' – Zeit '+fdur(segMs(ch.times)):''))}else toast('Gespeichert');schedule()}
/* ---------- Reifenauftrag: 2. Gemachte Arbeit ---------- */
function doneForm(id){const x=D.visits.find(y=>y.id===id);if(!x)return;if(isRep(x.order))return repDone(id);const v=veh(x.vehicleId);const o=normOrder(x.order);const A=o.arb||{};S.m={type:'done',id};
  const f=val=>val==null?'':String(val).replace('.',',');const hl=[...new Set([...others(),...(x.helpers||[])])].filter(h=>n(h)!==n(x.createdBy||meName()));
  const ph=(x.photos||[]).filter(p=>p.label!=='Arbeitsauftrag');
  modal((v?.plate||'')+' – Gemachte Arbeit',`<form id="dw" class="stack-v" onsubmit="return false">${ordTabs(id,'done')}${hintBox(x,false,true)}
  <div class="c2 small" style="${tint(x.createdBy)}"><b>Auftrag${o.time?' '+esc(o.time)+' Uhr':''}</b>${esc(custOf(v)?.name||o.name||'')?' · '+esc(custOf(v)?.name||o.name):''}<ul style="margin:.4em 0 0 1.1em;padding:0">${jobTxt(o,false).map(t=>`<li>${esc(t)}</li>`).join('')||'<li>keine Angabe</li>'}</ul>${o.note?`<div class="mute" style="white-space:pre-wrap">${esc(o.note)}</div>`:''}
    <div class="row" style="margin-top:6px"><button type="button" class="btn sm ghost" data-act="dwedit" data-id="${esc(id)}">Auftrag bearbeiten</button><button type="button" class="btn sm ghost" data-act="goakte" data-id="${esc(x.vehicleId)}" data-o="${esc(x.id)}">Akte öffnen</button></div></div>
  ${openQs(o).length?`<div class="c2 stack-v" style="border-color:var(--amber);gap:8px"><b style="color:var(--amber)">Noch offen – beim Büro nachfragen</b>${openQs(o).map(q=>oqHTML(x.id,q)).join('')}</div>`:''}
  ${felgeHint(o)?'<div class="banner err"><b>Achtung: Kompletträder vom Kunden – erst wuchten!</b></div>':''}
  <div class="row" id="dwTimer" style="gap:6px">${timerCtl(x,true)}</div><div id="dwTimes">${timesSec(x)}</div>
  <div class="row"><button type="button" class="btn sm" data-act="dwscan">${ic('cam')}Abgehakten Zettel fotografieren</button><span class="mute small">trägt Häkchen, Luftdruck, km und Monteur ein${S.kiReady?'':' (Häkchen nur mit KI)'}</span></div>
  <div class="c2 stack-v" style="gap:8px"><button type="button" class="bigcam alt" id="dvMic" data-act="dvmic">${ic('mic')}<span>Ansagen</span></button>
    <span class="mute small">z. B. „Kilometerstand 53.000, Wagenhebermodus ist drin, Luftdruck vorne 2,5, hinten 2,7 bar, gewuchtet, nachgezogen“</span>
    <textarea id="dvText" data-inp="dvtext" placeholder="Angesagt …" style="min-height:56px" hidden></textarea><div id="dvPrev" class="stack-v small" style="gap:2px">${dvMissing(o,x)}</div></div>
  ${avOn(o)||!hasJobs(o)?avSection(o):''}
  <details class="c2 psec"${hasJobs(o)||!zusLines(o).length?' open':''}><summary><b>Reifen & Räder</b>${hasJobs(o)?' <span class="badge b-info">beauftragt</span>':''}</summary><div class="stack-v" style="gap:12px"><div class="chks">${ARB.map(([k,l])=>`<label class="row"><input type="checkbox" name="arb" value="${k}"${A[k]?' checked':''}${k==='wuchten'&&felgeHint(o)&&!A[k]?' data-must="1"':''}> ${l}</label>`).join('')}</div>
  <div class="fgrid"><label class="f">RDKS: Minuten Kalibrierungsfahrt<input name="kalib" inputmode="numeric" value="${esc(o.kalib??'')}"></label>
    <label class="f">Reifendruck VA (bar)<input name="druckVA" inputmode="decimal" value="${esc(f(o.druckVA))}" placeholder="${v?.pressVA?'Soll '+esc(v.pressVA):''}"></label>
    <label class="f">Reifendruck HA (bar)<input name="druckHA" inputmode="decimal" value="${esc(f(o.druckHA))}" placeholder="${v?.pressHA?'Soll '+esc(v.pressHA):''}"></label></div></div></details>
  ${avOn(o)||!hasJobs(o)?'':avSection(o)}${zusDoneSec(o)}
  <h3>Abschluss</h3><div class="fgrid"><label class="f">Kilometerstand<input name="km" type="number" inputmode="numeric" value="${esc(x.km??'')}"></label><label class="f">Monteur<input name="monteur" value="${esc(o.monteur||'')}"></label></div>
  <h3>Wer hat mitgearbeitet?</h3><div class="small">${dot(x.createdBy||meName())} <b>${esc(x.createdBy||meName())}</b></div>
  ${hl.length?`<div class="chks">${hl.map(h=>`<label class="row"><input type="checkbox" name="helper" value="${esc(h)}"${(x.helpers||[]).includes(h)?' checked':''}> ${dot(h)} ${esc(h)}</label>`).join('')}</div>`:'<p class="mute small">Kollegen und Lehrlinge trägst du unter Mehr → Team & Farben ein.</p>'}
  <label class="f">Art der Arbeit (für die Statistik)<input name="kind" list="kindList" value="${esc(o.kind||deriveKind(o))}"></label><datalist id="kindList">${KINDS.map(k=>`<option value="${k}">`).join('')}</datalist>
  <h3>Fotos</h3><p class="mute small">Für die Datenbank der Firma: Fotos machen und mit „An Firmen-App senden“ weitergeben.</p><div class="row" id="dwPh" style="gap:6px">${ph.map(phThumb).join('')||'<span class="mute small">Noch keine Fotos.</span>'}</div>
  <div class="row" id="dwPhB">${phBtns(x,ph)}</div>
  <label class="f">Bemerkung zur Arbeit<textarea name="notes">${esc(x.notes||'')}</textarea></label>
  <div class="row"><button type="button" class="btn pri" data-act="dwfinish">${x.status==='erledigt'?'Speichern':'Fertig – Auftrag abschließen'}</button>${x.status==='erledigt'?'':'<button type="button" class="btn" data-act="dwsave">Zwischenspeichern</button>'}<button type="button" class="btn ghost" data-act="close">Schließen</button></div></form>`);hydrate()}
async function doneSave(finish){const fd=new FormData($('#dw'));const g=k=>String(fd.get(k)||'').trim();const x=D.visits.find(y=>y.id===S.m.id);const v=veh(x.vehicleId);
  const dec=k=>{const s2=g(k).replace(',','.');if(s2==='')return '';const y=Number(s2);if(!isFinite(y)||y<0.5||y>6)throw new Error('Reifendruck unplausibel: '+g(k));return y};
  const km=g('km')===''?'':Math.round(Number(g('km')));if(km!==''&&(!isFinite(km)||km<0))throw new Error('Ungültiger Kilometerstand.');const sel=fd.getAll('arb');
  const o=normOrder(x.order);const kind=g('kind')||deriveKind(o);
  const zs=zusDone(o.zus,fd.getAll('zus'));const P=S.m.patch||{};const order={...o,...P,jobs:{...(o.jobs||{}),...(P.jobs||{})},arb:Object.fromEntries(ARB.map(([k])=>[k,sel.includes(k)])),zus:zs,zusTxt:g('zusTxt'),kalib:g('kalib'),druckVA:dec('druckVA'),druckHA:dec('druckHA'),monteur:g('monteur'),kind,kindSet:kind!==deriveKind(o)};
  if(finish&&felgeHint(order)&&!order.arb.wuchten&&!S.m.warned){S.m.warned=true;throw new Error('Achtung: Kompletträder vom Kunden – Wuchten ist noch nicht abgehakt. Nochmal tippen zum Abschließen.')}
  if(finish&&order.arb.wheber&&!S.m.whWarned){S.m.whWarned=true;throw new Error('Wagenhebermodus wieder ausgeschaltet? Nochmal tippen zum Abschließen.')}
  avCheck(finish,x,zs);
  if(P.quelle||P.lagerort||P.alt||P.neuWo||P.jobs)order.kind=order.kindSet?order.kind:deriveKind(order);
  const ch={order,km,helpers:$('#dw input[name=helper]')?fd.getAll('helper'):(x.helpers||[]),notes:g('notes'),work:auftragText(order)};
  if(finish&&x.status!=='erledigt'){ch.times=closeSegs(x);ch.status='erledigt';ch.doneAt=today()}
  await upd('visits',x.id,ch);if(km!=='')await vehAfterVisit(veh(x.vehicleId),x.date,km);
  const vc={};if(!v.pressVA&&order.druckVA!=='')vc.pressVA=String(order.druckVA).replace('.',',');if(!v.pressHA&&order.druckHA!=='')vc.pressHA=String(order.druckHA).replace('.',',');if(Object.keys(vc).length)await upd('vehicles',v.id,vc);
  if(finish){closeM();toast('Auftrag abgeschlossen'+((ch.times||[]).length?' – Zeit '+fdur(segMs(ch.times)):''))}else toast('Gespeichert');schedule()}
async function shareFiles(ids,title){const FS=plug('Filesystem'),SH=plug('Share');if(!FS||!SH)throw new Error('Teilen geht nur in der installierten App.');const files=[];
  for(const [i,id] of ids.entries()){const bl=await idbGet('files',id);if(!bl)continue;const p=`teilen-${i+1}-${id}`;await FS.writeFile({path:p,data:await blobB64(bl),directory:'CACHE'});files.push((await FS.getUri({path:p,directory:'CACHE'})).uri)}
  if(!files.length)throw new Error('Keine Fotos gefunden.');try{await SH.share({title,files,dialogTitle:'An Firmen-App senden'})}catch(e){if(!isCancel(e))throw e}}
const openOrders=id=>D.visits.filter(x=>x.type==='auftrag'&&x.status==='offen'&&(!id||x.vehicleId===id)).sort((a,b)=>String(a.date).localeCompare(String(b.date))||String(a.order?.time||'99').localeCompare(String(b.order?.time||'99')));
function orderRow(x,withPlate=true){const v=veh(x.vehicleId);const o=normOrder(x.order);const c=v?custOf(v):null;const what=isRep(x.order)?(isQuick(x.order)?'⚡ ':isGlas(x.order)?'🪟 ':'🔧 ')+repSum(x.order):[felgeHint(o)?'⚠ erst wuchten –':'',jobTxt(o,false).join(' · ')].filter(Boolean).join(' ')||String(x.work||'').split('\n')[1]||'';
  return `<div class="li" style="${tint(x.createdBy)};flex-wrap:wrap"><b class="ordt">${esc(o.time||'––:––')}</b><button class="grow" data-act="dwopen" data-id="${esc(x.id)}" style="all:unset;flex:1;cursor:pointer;min-width:0">${withPlate?`<b>${esc(v?.plate||o.plate||'')}</b> `:''}${fzTag(v?.fzart||x.order?.fzart)} ${esc(c?.name||o.name||'')}<div class="mute small">${esc(what)}${x.date!==today()?' · '+fd(x.date):''}${whoTxt(x)?' · von '+esc(whoTxt(x)):''}</div></button><div class="obtn"><button class="btn sm" data-act="dwinfo" data-id="${esc(x.id)}">${ic('doc')}Anweisung & Daten</button><button class="btn sm pri" data-act="dwdone" data-id="${esc(x.id)}">${ic('check')}Gemachte Arbeit</button></div>${oqLine(x)}<div class="row" style="width:100%;gap:6px">${timerCtl(x)}</div></div>`}

/* ---------- Offene Fragen zum Auftrag (beim Büro nachfragen, mit einem Tipp beantworten) ---------- */
function openQs(o){if(isRep(o))return [];o=normOrder(o);const J=o.jobs||{},q=[];
  if(!JOBS.some(([k])=>J[k])&&!zusLines(o).length)q.push({k:'job',t:'Was wird gemacht?',a:JOBS.filter(j=>j[0]!=='vorb').map(([k,l])=>[k,l])});
  if(J.neu&&!o.qty)q.push({k:'qty',t:'Wie viele neue Reifen?',a:[['4','4'],['2','2'],['1','1']]});
  if(J.neu&&!o.neuWo)q.push({k:'neuWo',t:'Wo liegen die neuen Reifen?',a:[['Vorbereitung','Vorbereitung (unten)'],['Lager oben','Lager (oben)'],['bestellt','noch bestellt']]});
  if(J.wechsel&&!o.quelle)q.push({k:'quelle',t:'Wo sind die Räder?',a:[['eingelagert','bei uns eingelagert'],['im Auto','im Kofferraum'],['lose','lose mitgebracht']]});
  if(J.wechsel&&o.quelle==='eingelagert'&&!o.lagerort)q.push({k:'lagerort',t:'Lagerort der Räder?',input:'z. B. Regal 4 / B12'});
  if((J.neu||J.wechsel)&&!o.alt)q.push({k:'alt',t:'Alte Reifen?',a:ALT});
  if(o.alt==='einlagern'&&!o.altPlatz)q.push({k:'altPlatz',t:'Lagerplatz für die alten?',input:'z. B. Regal 4 / B12'});
  return q}
const oqHTML=(id,q)=>`<div class="row" style="gap:6px;align-items:center"><span class="small" style="min-width:150px"><b>${esc(q.t)}</b></span>${q.input?`<input data-oqin="${esc(id)}|${q.k}" placeholder="${esc(q.input)}" style="flex:1;min-width:120px;min-height:40px;padding:6px 10px"><button type="button" class="btn sm" data-act="oqin" data-id="${esc(id)}" data-k="${q.k}">OK</button>`:q.a.map(([v,l])=>`<button type="button" class="chip" style="padding:6px 12px;font-size:15px" data-act="oqa" data-id="${esc(id)}" data-k="${q.k}" data-v="${esc(v)}">${esc(l)}</button>`).join('')}</div>`;
function oqLine(x){const q=openQs(x.order);if(!q.length)return '';return `<div class="stack-v" style="width:100%;gap:4px;margin-top:6px;padding:8px 10px;border:1px solid var(--amber);border-radius:8px"><span class="small" style="color:var(--amber)">Offen${q.length>1?' ('+q.length+')':''}</span>${oqHTML(x.id,q[0])}</div>`}
async function oqAnswer(id,k,v){const x=D.visits.find(y=>y.id===id);if(!x)return;const o=normOrder(x.order);v=String(v??'').trim();if(!v)throw new Error('Bitte etwas eintragen.');
  if(k==='job')o.jobs={...o.jobs,[v]:true};else if(k==='qty')o.qty=Number(v);else o[k]=v;
  if(k==='neuWo')o.neuSt=v==='bestellt'?'bestellt/reserviert':'vorrätig';if(!o.kindSet)o.kind=deriveKind(o);
  await upd('visits',id,{order:o,work:auftragText(o),parts:o.jobs?.neu&&o.spec?`${o.mix?'':o.qty?o.qty+'× ':''}${o.spec} (neu)`:(x.parts||'')});
  const t=S.m?.type;if(t==='done'&&S.m.id===id)doneForm(id);else if(t==='info'&&S.m.id===id)infoForm(id);else if(t==='oq')oqModal();schedule()}
function oqModal(){S.m={type:'oq'};const l=openOrders().map(x=>({x,q:openQs(x.order)})).filter(y=>y.q.length);
  modal('Beim Büro nachfragen',`<div class="stack-v">${l.length?l.map(({x,q})=>{const v=veh(x.vehicleId);const o=normOrder(x.order);return `<div class="c2 stack-v" style="gap:8px;${tint(x.createdBy)}"><b>${esc(o.time||'––:––')} · ${esc(v?.plate||o.plate||'')} ${esc(custOf(v)?.name||o.name||'')}</b><div class="mute small">${esc(jobTxt(o).join(' · ')||'noch nichts eingetragen')}</div>${q.map(y=>oqHTML(x.id,y)).join('')}</div>`}).join(''):'<p>Alles geklärt – keine offenen Fragen mehr. 👍</p>'}
  <div class="row"><button class="btn" data-act="close">Schließen</button></div></div>`)}

/* ---------- Auftrag ansagen (Spracherkennung des Handys, kostenlos) ---------- */
const NWU={null:0,ein:1,eins:1,eine:1,zwei:2,zwo:2,drei:3,vier:4,fünf:5,sechs:6,sieben:7,acht:8,neun:9};
const NWT={zehn:10,elf:11,zwölf:12,dreizehn:13,vierzehn:14,fünfzehn:15,sechzehn:16,siebzehn:17,achtzehn:18,neunzehn:19};
const NWZ={zwanzig:20,dreißig:30,dreissig:30,vierzig:40,fünfzig:50,sechzig:60,siebzig:70,achtzig:80,neunzig:90};
function wNum(w){w=String(w||'').toLowerCase();if(!w)return null;if(w in NWT)return NWT[w];if(w in NWZ)return NWZ[w];if(w in NWU)return NWU[w];
  let m=w.match(/^(.*?)tausend(.*)$/);if(m){const a=m[1]?wNum(m[1]):1,b=m[2]?wNum(m[2]):0;return a!=null&&b!=null&&a>0?a*1000+b:null}
  m=w.match(/^(.*?)hundert(.*)$/);if(m){const a=m[1]?wNum(m[1]):1,b=m[2]?wNum(m[2]):0;return a!=null&&b!=null&&a>0&&a<10&&b<100?a*100+b:null}
  m=w.match(/^(ein|zwei|drei|vier|fünf|sechs|sieben|acht|neun)und(zwanzig|dreißig|dreissig|vierzig|fünfzig|sechzig|siebzig|achtzig|neunzig)$/);if(m)return NWU[m[1]]+NWZ[m[2]];return null}
function numWords(t){return String(t).replace(/[A-Za-zÄÖÜäöüß]+/g,w=>{const lw=w.toLowerCase();if(['ein','eine','einen','einem','einer'].includes(lw))return w;const v=wNum(lw);return v==null?w:String(v)})}
const PL_STOP=new Set(['um','ab','im','in','an','am','zu','mit','und','die','der','das','den','dem','auf','bei','für','aus','vom','von','mal','x','r','uhr','ca','vor','nach','halb','km','ist','es','er','sie','wir','herr','frau','neu','neue','oder','nur','noch','hat','vl','vr','hl','hr','va','ha','bar']);
const PL_STOPB=new Set(['x','r','um','im','am','in','an','zu','km','va','ha','er','es','ob']);
const PL_CITY={borken:'BOR',bohr:'BOR',bor:'BOR',bocholt:'BOH',coesfeld:'COE',recklinghausen:'RE',münster:'MS',steinfurt:'ST',wesel:'WES',dortmund:'DO',essen:'E',gelsenkirchen:'GE',bottrop:'BOT',düsseldorf:'D',köln:'K',ahaus:'AH',aha:'AH',ah:'AH'};
const PL_KNOWN=['BOR','BOH','COE','AH','RE','MS','ST','WES','BOT','GE','DO','KLE','EN','HAM','UN','HER','OB','MH','DU','KR','VIE','NE','WAF','GT','BI','HX','PB','SO','HSK','MK','LH','DOR'];
function findPlate(t){const T=' '+String(t).replace(/[,;]/g,' ')+' ';
  const kw=T.match(/kennzeichen\s*(?:ist\s*)?([a-zäöü]+(?:[\s-]+[a-z]{1,2})?(?:[\s-]*[a-z]{1,2})?[\s-]*\d{1,4}\s?[eh]?)\b/i);const src=kw?kw[1]:T;
  let city=null;const m0=src.match(/\b(borken|bohr|bocholt|ahaus|coesfeld|recklinghausen|münster|steinfurt|wesel|dortmund|essen|gelsenkirchen|bottrop|düsseldorf|köln)\b[\s-]*([a-z](?:\s?[a-z])?)\b[\s-]*(\d{1,4})\b\s?([eh](?=\s))?/i);
  if(m0){city=PL_CITY[m0[1].toLowerCase()];return {plate:`${city}-${m0[2].replace(/\s/g,'').toUpperCase()} ${m0[3]}${m0[4]?m0[4].toUpperCase():''}`,raw:m0[0]}}
  const re=/(?:^|[\s])([a-zäöü]{1,3})[\s-]+([a-z]{1,2})[\s-]*(\d{1,4})(?:\s?([eh]))?(?=[\s.,]|$)/gi;let m;
  while((m=re.exec(src))){const a=m[1].toLowerCase(),b=m[2].toLowerCase();if(PL_STOP.has(a)||PL_STOPB.has(b)&&!kw)continue;if(/[äöü]/.test(a))continue;return {plate:`${(PL_CITY[a]||a).toUpperCase()}-${b.toUpperCase()} ${m[3]}${m[4]?m[4].toUpperCase():''}`,raw:m[0].trim()}}
  const sp=src.match(/(?:^|\s)((?:[a-z]\s){2,6}[a-z]?)\s*(\d{1,4})(?=[\s.,]|$)/i)||src.match(/(?:^|\s)([a-z]{3,5})\s*(\d{1,4})(?=[\s.,]|$)/i);
  if(sp){const L=sp[1].replace(/\s/g,'').toUpperCase();if(L.length>=3&&L.length<=5&&!PL_STOP.has(L.toLowerCase())){const k=PL_KNOWN.find(c=>L.startsWith(c)&&L.length-c.length>=1&&L.length-c.length<=2);const cut=k?k.length:(L.length<=3?L.length-1:L.length-2);return {plate:`${L.slice(0,cut)}-${L.slice(cut)} ${sp[2]}`,raw:sp[0].trim()}}}
  return null}
function findTime(t){let m;
  if((m=t.match(/\bhalb\s+(\d{1,2})\b/i))){const h=(Number(m[1])+23)%24;return {v:String(h).padStart(2,'0')+':30',raw:m[0]}}
  if((m=t.match(/\bviertel\s+nach\s+(\d{1,2})\b/i)))return {v:m[1].padStart(2,'0')+':15',raw:m[0]};
  if((m=t.match(/\bviertel\s+vor\s+(\d{1,2})\b/i))){const h=(Number(m[1])+23)%24;return {v:String(h).padStart(2,'0')+':45',raw:m[0]}}
  if((m=t.match(/\b([01]?\d|2[0-3])[:.]([0-5]\d)\s*(?:uhr)?/i)))return {v:m[1].padStart(2,'0')+':'+m[2],raw:m[0]};
  if((m=t.match(/\b([01]?\d|2[0-3])\s*uhr(?:\s*([0-5]?\d)\b)?/i)))return {v:m[1].padStart(2,'0')+':'+(m[2]||'00').padStart(2,'0'),raw:m[0]};
  if((m=t.match(/\b(?:termin|um)\s+([01]?\d|2[0-3])\b/i)))return {v:m[1].padStart(2,'0')+':00',raw:m[0]};
  return null}
const SP_WORDS=/^(neue?n?|reifen|räder|rad|vier|zwei|mal|stück|x|wechsel|räderwechsel|reifenwechsel|und|aus|dem|lager|telefon|nummer|handy|kunde|kundin|kennzeichen|uhr|wuchten|entsorgen|mitnehmen|einlagern|vorbereitung|bestellt|kofferraum|bemerkung|km|kilometer|kilometerstand|oben|unten|im|auto|lose|der|die|das|ist|alte|alten|altreifen|komplett|kompletträder|felgen|sommerreifen|winterreifen|ganzjahresreifen)$/i;
function parseSpoken(text,mode='auftrag'){const done=mode==='done';const raw=String(text||'').replace(/\s+/g,' ').trim();let t=numWords(raw).replace(/(\d)\s*(?:komma|punkt)\s*(\d)/gi,'$1,$2').replace(/[,;.!?]+(?=\s|$)/g,' ').replace(/\s+/g,' ');const o={jobs:{},arb:{}};const lo=()=>t.toLowerCase();const cut=s=>{if(s)t=t.replace(s,' ').replace(/\s+/g,' ')};const note=[];
  const nt=t.match(/\b(?:bemerkung|notiz)\s*:?\s*(.+)$/i);if(nt){note.push(nt[1].trim());t=t.slice(0,nt.index)}
  const tm=findTime(t);if(tm){o.time=tm.v;cut(tm.raw)}
  let m;m=t.match(/(?:hinweis\s+)?(?:nachziehen\s+nach|nach)\s+50\s*(?:km|kilometer)n?(?:\s+(?:nachziehen|hinweis\s+gegeben|gegeben|gesagt|hingewiesen))?/i);if(m){o.arb.hinweis50=true;cut(m[0])}
  m=t.match(/(?:kilometer(?:stand)?|km(?:-?stand)?)\s*:?\s*(\d[\d.\s]{1,9}\d)|(\d[\d.\s]{1,9}\d)\s*(?:kilometer|km)\b/i);if(m){const k=Number((m[1]||m[2]).replace(/[.\s]/g,''));if(k>=10&&k<2e6){o.km=k;cut(m[0])}}
  for(const [re,k] of [[/\b(?:luftdruck|reifendruck|druck)?\s*(?:vorne?n?|vorderachse|va)\s*(?:auf\s*)?(\d(?:,\d{1,2})?)\s*(?:bar)?/i,'druckVA'],[/\b(?:luftdruck|reifendruck|druck)?\s*(?:hinten|hinterachse|ha)\s*(?:auf\s*)?(\d(?:,\d{1,2})?)\s*(?:bar)?/i,'druckHA']]){const mm=t.match(re);if(mm){o[k]=Number(mm[1].replace(',','.'));cut(mm[0])}}
  m=t.match(/\b(?:luftdruck|reifendruck|druck)?\s*(?:rundum|überall|alle\s+(?:4\s+)?(?:reifen\s+)?(?:auf)?)\s*(\d(?:,\d{1,2})?)\s*bar/i)||t.match(/\b(?:luftdruck|reifendruck)\s*(?:auf\s*)?(\d(?:,\d{1,2})?)\s*bar/i);if(m){const v=Number(m[1].replace(',','.'));if(o.druckVA==null)o.druckVA=v;if(o.druckHA==null)o.druckHA=v;cut(m[0])}
  m=t.match(/kalibrierungsfahrt\s*(?:von\s*)?(\d{1,3})\s*(?:min(?:uten)?)?/i);if(m){o.kalib=m[1];o.arb.rdks=true;cut(m[0])}
  m=t.match(/\bmonteur\s+(?:ist\s+|war\s+)?([A-Za-zÄÖÜäöüß-]{2,})/i);if(m){o.monteur=m[1].charAt(0).toUpperCase()+m[1].slice(1);cut(m[0])}
  m=t.match(/\b(?:eingelagert|einlagerung|lager(?:ort|platz)?)\s+(?:auf|in|bei|unter|platz|ist)?\s*(?:platz\s+)?([a-z]{1,2}\s?\d{1,4}[a-z]?)\b/i);if(m&&!/\b(?:alte|alten|neu)\b/i.test(t.slice(Math.max(0,m.index-20),m.index))){o.lagerort=m[1].replace(/\s+/g,'').toUpperCase();o.quelle='eingelagert';cut(m[0].replace(/^\S+\s*/,''))}
  m=done?null:(t.match(/(?:telefon(?:nummer)?|tel|handy(?:nummer)?|nummer)\s*:?\s*((?:\+?\d[\d\s\/-]{4,}\d))/i)||t.match(/(?:^|\s)(0[\d\s\/-]{6,}\d)(?=\s|$)/));if(m){const p=m[1].replace(/[^\d+]/g,'');if(p.length>=6){o.phone=p;cut(m[0])}}
  m=t.match(/(\d{3})\s*[\/ ]\s*(\d{2})\s*(?:r|zoll|er)?\s*(\d{2})\b/i);let size='';if(m&&Number(m[1])>=125&&Number(m[1])<=355){size=`${m[1]}/${m[2]} R${m[3]}`;cut(m[0])}
  const brand=TBRANDS.find(b=>new RegExp('\\b'+b.replace(/[-\s]/g,'[-\\s]?')+'\\b','i').test(t));if(size||brand)o.spec=[size,brand?brand.charAt(0)+brand.slice(1).toLowerCase():''].filter(Boolean).join(' ');
  const pl=done?null:findPlate(t);if(pl){o.plate=pl.plate;const i=t.indexOf(pl.raw);const after=i>=0?t.slice(i+pl.raw.length):'';cut(pl.raw);o._after=after}
  const cap=w=>w.charAt(0).toUpperCase()+w.slice(1);m=done?null:t.match(/\b(?:herr|frau|kunde|kundin|familie|name)(?:\s+(?:ist|heißt|heisst))?\s+([A-ZÄÖÜa-zäöüß][\wäöüß-]+(?:\s+[A-ZÄÖÜ][\wäöüß-]+)?)/i);
  if(m){const ws=m[1].split(' ');const keep=[];for(const x of ws){if(SP_WORDS.test(x)||/reifen|räder|wechsel|lager|kofferraum|uhr|kennzeichen|telefon|neu/i.test(x))break;keep.push(x)}
    if(keep.length){const kw0=m[0].slice(0,m[0].length-m[1].length);const pre=/^(herr|frau)\b/i.test(kw0.trim())?cap(kw0.trim().split(' ')[0].toLowerCase())+' ':'';o.name=pre+keep.map(cap).join(' ');cut(kw0+keep.join(' '))}}
  else if(o._after){const w=o._after.trim().split(/[\s,]+/)[0]||'';if(w&&/^[A-ZÄÖÜa-zäöüß][a-zäöüß-]{2,}$/.test(w)&&!SP_WORDS.test(w)&&!PL_STOP.has(w.toLowerCase())){o.name=cap(w);cut(w)}}
  delete o._after;const L=lo();
  if(/nagelneu|\bneue?n?\s+(?:\w+\s+)?reifen|reifen\s+(?:erneuern|neu)|neureifen|erneuern|reifen\s+tauschen/.test(L))o.jobs.neu=true;
  if(/eingelagerte?n?\s+(?:reifen|räder)|räderwechsel|reifenwechsel|räder\s+(?:wechseln|umstecken|tauschen|drauf)|umstecken|\bwechsel\b|sommerräder|winterräder|kompletträder/.test(L))o.jobs.wechsel=true;
  if(/vorab\s+montier|vormontier|vorbereiten\b/.test(L))o.jobs.vorb=true;if(/umschrauben/.test(L))o.jobs.umschr=true;
  if(!done&&/vermess|spur\s*einstell/.test(L))o.zus=[AV];
  if(/reparatur|reparieren|flicken|\bnagel\b|\bloch\b|platten/.test(L))o.jobs.rep=true;
  m=L.match(/(\d{1,2})\s*(?:x|mal|stück)?\s*(?:neue?n?\s+)?(?:\w+\s+)?(?:reifen|räder|rad)\b/)||L.match(/reifen\s*(\d{1,2})\s*(?:x|mal|stück)/);if(m&&Number(m[1])>0&&Number(m[1])<=20)o.qty=Number(m[1]);
  if(o.jobs.neu){if(/bestellt|kommt noch|kommen noch|reserviert/.test(L))o.neuWo='bestellt';else if(/vorbereitung|\bunten\b/.test(L))o.neuWo='Vorbereitung';else if(/\boben\b|lager\s+oben|im\s+lager/.test(L)&&!o.jobs.wechsel)o.neuWo='Lager oben'}
  if(o.quelle==='eingelagert'&&!o.jobs.neu)o.jobs.wechsel=true;if(o.jobs.wechsel&&!o.quelle){if(/kofferraum|im\s+(?:auto|wagen)/.test(L))o.quelle='im Auto';else if(/\blose\b|mitgebracht/.test(L))o.quelle='lose';else if(/eingelagert|aus\s+(?:dem|der)\s+(?:lager|einlagerung)|vom\s+lager|einlagerung\b(?!\s+neu)/.test(L))o.quelle='eingelagert'}
  m=t.match(/\b(?:lagerort|lagerplatz|platz|regal)\s*:?\s*([a-z]?\s?\d{1,4}\s?[a-z]?(?:\s*[\/-]\s*[a-z]?\d{1,4}[a-z]?)?)/i);if(m){if(o.jobs.wechsel&&o.quelle==='eingelagert'&&!o.lagerort&&!/neu|alte/.test(L.slice(Math.max(0,L.indexOf(m[0].toLowerCase())-25),L.indexOf(m[0].toLowerCase()))))o.lagerort=m[1].replace(/\s+/g,'').toUpperCase();else o.altPlatz=m[1].replace(/\s+/g,'').toUpperCase()}
  if(/entsorg|wegschmei|wegwerf|weg\s*damit|kommen\s+weg|können\s+weg|altreifen\s+weg/.test(L))o.alt='entsorgen';
  else if(/nimmt\s+(?:\w+\s+){0,3}mit|mitnehmen/.test(L))o.alt='mitnehmen';
  else if(/\beinlagern|ins\s+lager|neu\s+einlager|einlagerung\s+neu|werden\s+eingelagert|kommen\s+ins/.test(L))o.alt='einlagern';
  if(o.alt!=='einlagern')delete o.altPlatz;
  if(/wagenheber/.test(L))o.arb.wheber=true;
  if(done){for(const [re,k] of [[/wuchten|gewuchtet/,'wuchten'],[/aufgezogen|abgezogen|auf\s*(?:und|-)\s*ab|umgezogen|montiert/,'aufab'],[/repariert|geflickt/,'rep'],[/umgeschraubt|umgesteckt|räder\s+(?:sind\s+)?drauf|gewechselt/,'umschr'],[/entsorgt/,'entsorg'],[/rdks/,'rdks'],[/nachgezogen|drehmoment/,'nachgez'],[/nabendeckel|nabenkappe/,'naben'],[/felgenschloss/,'schloss']])if(re.test(L))o.arb[k]=true}
  else for(const [re,l] of [[/wuchten/,'wuchten'],[/rdks|reifendruck(?:kontroll|sensor)/,'RDKS'],[/felgenschloss/,'Felgenschloss im Auto'],[/kunde\s+wartet|wartet/,'Kunde wartet'],[/radkappe/,'Radkappen']])if(re.test(L))note.push(l);
  if(note.length)o.note=[...new Set(note)].join('\n');o._spoken=raw;return o}
const SR=()=>plug('SpeechRecognition');
async function voiceStop(){S.vOn=false;try{await SR()?.stop()}catch(e){}try{await SR()?.removeAllListeners()}catch(e){}}
async function voiceToggle(taSel='#vText',onUpd=vPrev,btn=vBtn,onEnd=()=>{}){const ta=$(taSel);if(!ta)return;
  if(S.vOn){await voiceStop();btn();onEnd();return}
  const sr=SR();if(!sr)throw new Error('Die Spracheingabe geht nur in der installierten App. Du kannst den Text auch eintippen oder das Mikrofon der Tastatur benutzen.');
  let p=await sr.checkPermissions().catch(()=>({}));if(p.speechRecognition!=='granted')p=await sr.requestPermissions();if(p.speechRecognition!=='granted')throw new Error('Mikrofon nicht erlaubt. Bitte in den Android-Einstellungen bei der App das Mikrofon erlauben.');
  const av=await sr.available().catch(()=>({available:false}));if(!av.available)throw new Error('Auf dem Handy ist keine Spracherkennung verfügbar (Google-App bzw. Sprachdienst fehlt).');
  // Android hört nach kurzer Stille von selbst auf – wir starten dann sofort neu, bis „Stopp“ getippt wird (max. 5 Minuten)
  let base=ta.value.trim(),cur='',timer=null,fails=0,ended=false;const t0=Date.now();const sess=S.vSess=(S.vSess||0)+1;
  const show=()=>{ta.value=[base,cur].filter(Boolean).join(', ');onUpd()};
  const finish=()=>{if(ended)return;ended=true;clearTimeout(timer);if(cur){base=[base,cur].filter(Boolean).join(', ');cur=''}S.vOn=false;btn();onEnd()};
  const go=async()=>{if(!S.vOn||S.vSess!==sess)return;try{await sr.start({language:'de-DE',maxResults:1,partialResults:true,popup:false});fails=0}catch(e){if(!S.vOn||S.vSess!==sess)return;if(++fails>8)return finish();again()}};
  const again=()=>{if(timer)return;timer=setTimeout(()=>{timer=null;if(!S.vOn||S.vSess!==sess||!ta.isConnected||Date.now()-t0>300000){if(S.vSess===sess){S.vOn=false;sr.stop?.().catch?.(()=>{})}return finish()}if(cur){base=[base,cur].filter(Boolean).join(', ');cur=''}go()},250)};
  await sr.removeAllListeners();
  await sr.addListener('partialResults',d=>{const tx=(d.matches||[])[0];if(tx!=null&&ta.isConnected&&S.vSess===sess){cur=tx;show()}});
  await sr.addListener('listeningState',d=>{if(d.status!=='stopped'||S.vSess!==sess)return;if(S.vOn)again();else finish()});
  S.vOn=true;btn();try{await sr.start({language:'de-DE',maxResults:1,partialResults:true,popup:false})}catch(e){S.vOn=false;btn();throw new Error('Spracherkennung: '+(e?.message||e))}}
function vBtn(){const b=$('#vMic');if(!b)return;b.innerHTML=S.vOn?`<span class="spin"></span><span>Ich höre zu … sprich ruhig mit Pausen (tippen = Stopp)</span>`:`${ic('mic')}<span>${$('#vText')?.value.trim()?'Weiter ansagen':'Jetzt ansagen'}</span>`}
const VLAB=[['time','Uhrzeit'],['plate','Kennzeichen'],['name','Kunde'],['phone','Telefon'],['km','Km'],['spec','Reifen']];
function vPrev(){const el=$('#vPrev');if(!el)return;const o=parseSpoken($('#vText').value);const it=VLAB.filter(([k])=>o[k]!=null&&o[k]!=='').map(([k,l])=>[l,o[k]]);
  const J=JOBS.filter(([k])=>o.jobs[k]).map(x=>x[1]);if(J.length)it.push(['Arbeit',J.join(', ')]);if(o.qty)it.push(['Anzahl',o.qty]);
  if(o.neuWo)it.push(['Neue Reifen',NEUWO.find(w=>w[0]===o.neuWo)?.[1]]);if(o.quelle)it.push(['Räder',QUELLEN.find(q=>q[0]===o.quelle)?.[1]]);if(o.lagerort)it.push(['Lagerort',o.lagerort]);
  if(o.alt)it.push(['Alte Reifen',ALT.find(a=>a[0]===o.alt)?.[1]+(o.altPlatz?' ('+o.altPlatz+')':'')]);if(o.note)it.push(['Bemerkung',o.note.replace(/\n/g,', ')]);vMore(o,it);
  el.innerHTML=it.length?`<div class="small mute">Erkannt:</div>${it.map(([l,v])=>`<div class="row small" style="gap:8px;flex-wrap:nowrap"><span class="mute" style="min-width:96px">${esc(l)}</span><b>${esc(v)}</b></div>`).join('')}`:'<p class="mute small">Noch nichts erkannt.</p>'}
function vMore(o,it){if(o.druckVA!=null||o.druckHA!=null)it.push(['Luftdruck',`vorne ${o.druckVA!=null?String(o.druckVA).replace('.',','):'–'} · hinten ${o.druckHA!=null?String(o.druckHA).replace('.',','):'–'} bar`]);
  if(o.kalib)it.push(['Kalibrierung',o.kalib+' min']);if(o.monteur)it.push(['Monteur',o.monteur]);const a=ARB.filter(([k])=>o.arb?.[k]).map(x=>x[1]);if(a.length)it.push(['Erledigt',a.join(', ')])}
function voiceOpen(){S.m={type:'voice'};S.vOn=false;nanoCheck();
  modal('Auftrag ansagen',`<div class="stack-v"><p class="small" style="margin:0">Sag einfach an, was auf dem Zettel steht – in der Reihenfolge, wie du willst. Zum Beispiel:<br><i class="mute">„11 Uhr, BOR AB 123, Müller, vier neue Reifen aus der Vorbereitung, alte entsorgen“</i></p>
  <button type="button" class="bigcam" id="vMic" data-act="vmic">${ic('mic')}<span>Jetzt ansagen</span></button>
  <label class="f">Angesagt (kannst du auch ändern oder tippen)<textarea id="vText" data-inp="vtext" style="min-height:80px"></textarea></label><div id="vPrev" class="c2 stack-v" style="gap:4px"><p class="mute small">Noch nichts erkannt.</p></div>
  <p class="mute small" style="margin:0">Was du nicht weißt, lässt du einfach weg – fehlende Angaben erscheinen später als Frage zum Antippen.</p>
  <div class="row"><button type="button" class="btn pri" data-act="vtake">Weiter zum Auftrag</button><button type="button" class="btn" data-act="close">Abbrechen</button></div></div>`)}
async function voiceTake(){const tx=$('#vText').value.trim();if(!tx)throw new Error('Noch nichts angesagt.');voiceStop();const o=parseSpoken(tx);const sp=o._spoken;delete o._spoken;
  let kiN=0;if(nanoOK()){const b=$('[data-act=vtake]');if(b)b.innerHTML='<span class="spin"></span> Handy-KI denkt mit …';const n=await nanoVoice(tx);if(n)kiN=nanoMerge(o,n)}
  const cnt=VLAB.filter(([k])=>o[k]!=null&&o[k]!=='').length+JOBS.filter(([k])=>o.jobs[k]).length+['qty','neuWo','quelle','lagerort','alt','note'].filter(k=>o[k]).length;
  o.km=o.km??'';auftragForm(o,null,null,`${cnt} Angaben aus deiner Ansage übernommen${kiN?` (davon ${kiN} von der Handy-KI ergänzt)`:''} – gelb markierte Felder kurz prüfen.<details class="small" style="margin-top:4px"><summary class="mute">Angesagt</summary>${esc(sp)}</details>`)}

/* Ansage im Fenster „Gemachte Arbeit“: trägt km, Luftdruck, Häkchen und Auftragsangaben ein */
function dvMissing(o,x){const f=$('#dw');const miss=[];const val=k=>f?f.elements[k]?.value:(k==='km'?x.km:o[k]);
  if(!String(val('km')??'').trim())miss.push('Kilometerstand');if(!String(val('druckVA')??'').trim()||!String(val('druckHA')??'').trim())miss.push('Luftdruck');
  const q=openQs(o).map(y=>y.t.replace('?',''));return miss.length||q.length?`<span style="color:var(--amber)">Noch nicht da: ${esc([...miss,...q].join(' · '))}</span>`:'<span class="mute">Alles Wichtige ist eingetragen.</span>'}
function dvBtn(){const b=$('#dvMic');if(b)b.innerHTML=S.vOn?`<span class="spin"></span><span>Ich höre zu … sprich ruhig mit Pausen (tippen = Stopp)</span>`:`${ic('mic')}<span>${$('#dvText')?.value.trim()?'Weiter ansagen':'Ansagen'}</span>`}
function dvApply(){const f=$('#dw'),ta=$('#dvText');if(!f||!ta||S.m?.type!=='done')return;const x=D.visits.find(y=>y.id===S.m.id);const o=parseSpoken(ta.value,'done');
  const setv=(k,v)=>{const el=f.elements[k];if(el&&v!=null&&v!==''){el.value=String(v);el.classList.add('ai')}};
  setv('km',o.km);setv('druckVA',o.druckVA!=null?String(o.druckVA).replace('.',','):null);setv('druckHA',o.druckHA!=null?String(o.druckHA).replace('.',','):null);setv('kalib',o.kalib);setv('monteur',o.monteur);
  for(const [k,v] of Object.entries(o.arb||{}))if(v){const cb=f.querySelector(`input[name=arb][value="${k}"]`);if(cb&&!cb.checked){cb.checked=true;cb.closest('label')?.classList.add('ai')}}
  const avT=ta.value.toLowerCase();for(const [re,k] of [[/eingangs?\s*-?(ver)?messung/,AVIN],[/ausgangs?\s*-?(ver)?messung/,AVOUT],[/spur\s*(ist\s*|wurde\s*)?(neu\s*)?einge?stell/,AVSET[0]],[/sturz\s*(ist\s*|wurde\s*)?(neu\s*)?einge?stell/,AVSET[1]],[/lenkrad\s*(ist\s*|wurde\s*)?gerade/,AVSET[2]]])if(re.test(avT)){const cb=[...f.querySelectorAll('input[name=zus]')].find(i=>i.value===k);if(cb&&!cb.checked){cb.checked=true;cb.closest('label')?.classList.add(isAV(k)&&AVSET.includes(k)?'on':'ai');cb.closest('details').open=true}}
  const P={};const J={};for(const [k,v] of Object.entries(o.jobs||{}))if(v)J[k]=true;if(Object.keys(J).length)P.jobs=J;for(const k of ['qty','spec','neuWo','quelle','lagerort','alt','altPlatz'])if(o[k])P[k]=o[k];S.m.patch=P;
  const it=[];vMore(o,it);if(o.km)it.unshift(['Km',o.km]);const pj=JOBS.filter(([k])=>J[k]).map(y=>y[1]);if(pj.length)it.push(['Arbeit',pj.join(', ')]);if(P.quelle)it.push(['Räder',QUELLEN.find(q=>q[0]===P.quelle)?.[1]]);if(P.lagerort)it.push(['Lagerort',P.lagerort]);if(P.neuWo)it.push(['Neue Reifen',NEUWO.find(w=>w[0]===P.neuWo)?.[1]]);if(P.alt)it.push(['Alte Reifen',ALT.find(a=>a[0]===P.alt)?.[1]]);
  const merged={...normOrder(x.order),...P,jobs:{...(normOrder(x.order).jobs||{}),...J}};
  $('#dvPrev').innerHTML=(it.length?it.map(([l,v])=>`<div class="row" style="gap:8px;flex-wrap:nowrap"><span class="mute" style="min-width:96px">${esc(l)}</span><b>${esc(v)}</b></div>`).join(''):'')+dvMissing(merged,x)}

/* ---------- Reifenaufkleber (EU-Reifenlabel) fotografieren ---------- */
const TBRANDS=['HIFLY','CONTINENTAL','MICHELIN','BRIDGESTONE','GOODYEAR','DUNLOP','PIRELLI','HANKOOK','KUMHO','NOKIAN','FALKEN','VREDESTEIN','UNIROYAL','BARUM','FIRESTONE','YOKOHAMA','TOYO','NEXEN','LAUFENN','SEMPERIT','FULDA','KLEBER','BFGOODRICH','GENERAL','MATADOR','GISLAVED','NANKANG','SAILUN','LINGLONG','TRIANGLE','MINERVA','IMPERIAL','TRACMAX','ROTALLA','ROADSTONE','KORMORAN','TAURUS','RIKEN','DEBICA','SAVA','KENDA','MAXXIS','COOPER','AVON','CEAT','APOLLO','GOODRIDE','WESTLAKE','ZEETEX','AUSTONE','PETLAS','LASSA','STARMAXX','GT RADIAL','INFINITY','AEOLUS','ARIVO','SUNNY','COMFORSER','FORTUNA','DAVANTI','LANDSAIL','TOMKET','ESA-TECNICA','VIKING','CHAMPIRO','OVATION','TRISTAR','SECURITY','MOMO','ACCELERA','KINGSTAR','MARSHAL','ROADX','BLACKSTONE','GRENLANDER','NORDEXX'];
const SEASONS=['','Sommerreifen','Winterreifen','Ganzjahresreifen'];const ABC=['','A','B','C','D','E'];
const tireLine=o=>[o.size,(o.li||'')+(o.si||''),o.xl?'XL':''].filter(Boolean).join(' ');
const tireName=o=>[o.brand,o.model].filter(Boolean).join(' ');
function parseLabel(text){const raw=String(text||'');const U=raw.toUpperCase();const ln=raw.split(/\n+/).map(s=>s.trim()).filter(Boolean);const o={};let m;
  if((m=U.match(/(\d{3})\s*\/\s*(\d{2})\s*Z?\s*R\s*(\d{2})/))){o.size=`${m[1]}/${m[2]} R${m[3]}`;const after=U.slice(m.index+m[0].length,m.index+m[0].length+20);const k=after.match(/^\s*(\d{2,3})\s*([A-HJ-NP-WY])\b/);if(k){o.li=k[1];o.si=k[2]}}
  if(!o.li&&(m=U.match(/(?<!\d)(\d{2,3})\s?([HTVWYQRSZ])\s+(XL|REINF|EXTRA)/))){o.li=m[1];o.si=m[2]}
  o.xl=/\b(XL|REINF(ORCED)?|EXTRA\s*LOAD)\b/.test(U);
  o.brand=TBRANDS.find(b=>new RegExp('(^|[^A-Z])'+b.replace('-','\\-')+'([^A-Z]|$)').test(U))||'';if(o.brand)o.brand=o.brand.split(' ').map(w=>w.length<=3?w:w[0]+w.slice(1).toLowerCase()).join(' ').replace('Hifly','HIFLY').replace('Bfgoodrich','BFGoodrich');
  const si=ln.findIndex(l=>/\d{3}\s*\/\s*\d{2}\s*Z?\s*R\s*\d{2}/i.test(l));
  if(si>0){for(let j=si-1;j>=0&&j>=si-3;j--){const l=ln[j];if(/[a-z]{2}/i.test(l)&&!/energ|safety|warn|steel|radial|tubeless/i.test(l)&&!TBRANDS.includes(l.toUpperCase().trim())){o.model=l.replace(new RegExp('^'+(o.brand||'§')+'\\s*','i'),'').trim();break}}}
  if((m=raw.replace(/[ >]/g,'').match(/(?<!\d)\d{13}(?!\d)/)))o.ean=m[0];
  if((m=U.match(/(?<![A-Z0-9])(\d{3}[A-Z]{2}\d{4})(?![A-Z0-9])/)))o.art=m[1];
  if((m=U.match(/(\d{2})\s*D\s?B/)))o.db=Number(m[1]);
  if((m=U.match(/\bC([123])\b/)))o.cls='C'+m[1];
  const nm=(o.model||'').toLowerCase();o.season=/all|4\s?s|season|quattro|cross\s?climate|4x4\s?all/.test(nm)?'Ganzjahresreifen':/winter|snow|ice|alpin|frost|polar|nord|win/.test(nm)?'Winterreifen':'';
  return o}
async function readLabel(shot){
  if(S.sample&&S.imgOK){const r=await askJSON(`Das Foto zeigt den Aufkleber eines neuen Reifens (Herstelleraufkleber und EU-Reifenlabel). Lies ihn genau aus. Antworte ausschließlich mit JSON:
{"hersteller": string oder null, "modell": string oder null (Profilname, z. B. "ALL-turi 221"), "groesse": string oder null (z. B. "185/55 R15"), "lastindex": string oder null, "geschwindigkeitsindex": string oder null, "xl": bool, "saison": "Sommerreifen"|"Winterreifen"|"Ganzjahresreifen"|null (Schneeflocken-Bergsymbol 3PMSF + Ganzjahresname = Ganzjahresreifen; nur Schneeflockensymbol mit Winterprofil = Winterreifen; ohne Symbol und eindeutig Sommerprofil = Sommerreifen; sonst null),
"ean": string oder null (13 Ziffern unter dem Strichcode), "artikelnummer": string oder null, "reifenklasse": "C1"|"C2"|"C3"|null, "kraftstoff": "A".."E" oder null (markierte Klasse links), "nasshaftung": "A".."E" oder null (markierte Klasse rechts), "geraeusch_db": Zahl oder null, "geraeusch_klasse": "A"|"B"|"C"|null (hervorgehobener Buchstabe), "eis": bool (Eis-Symbol vorhanden)}
Nichts raten oder erfinden. Nicht lesbare Werte sind null.`,{images:[shot.blob]});
    const s=x=>x==null?'':String(x).trim();return {src:'KI',o:{brand:s(r.hersteller),model:s(r.modell),size:s(r.groesse).toUpperCase().replace(/(\d{2})R/,'$1 R'),li:s(r.lastindex),si:s(r.geschwindigkeitsindex).toUpperCase(),xl:!!r.xl,season:SEASONS.includes(r.saison)?r.saison:'',ean:s(r.ean).replace(/\D/g,''),art:s(r.artikelnummer),cls:s(r.reifenklasse),fuel:ABC.includes(r.kraftstoff)?r.kraftstoff:'',wet:ABC.includes(r.nasshaftung)?r.nasshaftung:'',db:r.geraeusch_db??'',dbc:['A','B','C'].includes(r.geraeusch_klasse)?r.geraeusch_klasse:'',ice:!!r.eis}}}
  const t=await ocrText(shot);if(t==null)return {src:'none',o:{}};return {src:'Texterkennung',o:parseLabel(t)}}
const labelInfo=(r)=>{const n2=['brand','model','size','li','si','ean','art','db','cls','season','fuel','wet'].filter(k=>r.o[k]!=null&&r.o[k]!=='').length;
  return r.src==='none'?ocrNA()+' – bitte ausfüllen.':!n2?'Auf dem Aufkleber wurde nichts erkannt. Gerade, scharf, ohne Spiegelung fotografieren.':`${n2} Angaben ${r.src==='KI'?'per KI':'per Texterkennung auf dem Handy'} ausgelesen – gelb markierte Felder bitte prüfen.${r.src==='KI'?'':' Die Klassen des EU-Labels (Kraftstoff, Nässe) erkennt die Texterkennung ohne KI nicht – bitte auswählen.'}`};
async function tireScan(vid){const v=veh(vid);if(!v)return;let shot;try{shot=await takePhoto()}catch(e){return toast(e.message,true)}if(!shot)return;
  modal('Reifenaufkleber',`<div class="row"><span class="spin"></span>Aufkleber wird gelesen …</div>`);let o={},info='';
  try{const r=await readLabel(shot);o=r.o;info=labelInfo(r)}catch(e){info=esc(e.message)+' – bitte selbst ausfüllen.'}
  const oo=openOrders(v.id)[0];o.qty=oo?.order?.qty||4;tireForm(v.id,o,null,shot.blob,info)}
function tireForm(vid,o={},xid=null,blob=null,info=''){const x=xid?D.visits.find(y=>y.id===xid):null;const v=veh(x?x.vehicleId:vid);if(!v)return;
  if(x)o={...(x.tire||{}),date:x.date,km:x.km};o.date=o.date||today();if(o.km==null||o.km==='')o.km=v.km??'';
  S.m={type:'tire',vid:v.id,xid,blob,keep:false};const mk=k=>!xid&&!['date','km','qty'].includes(k)&&o[k]!=null&&o[k]!==''&&o[k]!==false?' class="ai"':'';
  const inp=(k,l,t='text',ex='')=>`<label class="f">${l}<input name="${k}" type="${t}" value="${esc(o[k]??'')}"${mk(k)}${ex}></label>`;
  const sel=(k,l,opts)=>`<label class="f">${l}<select name="${k}"${mk(k)}>${opts.map(z=>`<option${String(o[k]||'')===z?' selected':''}>${z}</option>`).join('')}</select></label>`;
  modal((xid?'Reifen bearbeiten – ':'Neue Reifen – ')+v.plate,`<form id="tf2" class="stack-v" onsubmit="return false">${info?`<div class="banner">${info}</div>`:''}
  <div class="fgrid">${inp('date','Montiert am','date')}${inp('km','Kilometerstand','number',' inputmode="numeric"')}${inp('qty','Menge','number',' inputmode="numeric" min="1" max="20"')}${sel('pos','Achse',['alle','Vorderachse','Hinterachse'])}</div>
  <h3>Reifen</h3><div class="fgrid">${inp('brand','Hersteller')}${inp('model','Modell / Profil')}${inp('size','Größe','text',' placeholder="z. B. 185/55 R15"')}${inp('li','Lastindex','text',' inputmode="numeric"')}${inp('si','Geschwindigkeitsindex')}${sel('season','Saison',SEASONS)}
  <label class="row f${!xid&&o.xl?' ai':''}" style="gap:8px;align-self:end"><input type="checkbox" name="xl"${o.xl?' checked':''}> XL (verstärkt)</label>${inp('dot','DOT (Herstellwoche)','text',' placeholder="z. B. 3524 – steht auf dem Reifen"')}${inp('ean','EAN')}${inp('art','Artikelnummer')}</div>
  <h3>EU-Reifenlabel</h3><div class="fgrid">${sel('fuel','Kraftstoffeffizienz',ABC)}${sel('wet','Nasshaftung',ABC)}${inp('db','Rollgeräusch (dB)','number',' inputmode="numeric"')}${sel('dbc','Geräuschklasse',['','A','B','C'])}${sel('cls','Reifenklasse',['','C1','C2','C3'])}</div>
  <label class="f">Bemerkung<textarea name="note">${esc(o.note||'')}</textarea></label>
  ${blob?`<div class="row"><button type="button" class="btn sm" data-act="akeep">${ic('cam')}Foto speichern</button><span class="mute small">Sonst wird das Foto vom Aufkleber nur zum Auslesen benutzt.</span></div>`:''}
  <div class="row"><button type="button" class="btn pri" data-act="tsave">Speichern</button><button type="button" class="btn" data-act="close">Abbrechen</button>${xid?`<button type="button" class="btn danger" data-act="visitdel" data-id="${esc(xid)}">Löschen</button>`:''}</div></form>`)}
async function tireSave(){const fd=new FormData($('#tf2'));const g=k=>String(fd.get(k)||'').trim();const m=S.m;const v=veh(m.vid);const old=m.xid?D.visits.find(y=>y.id===m.xid):null;
  const sz=g('size').toUpperCase().replace(/\s+/g,' ').replace(/(\d{2})\s*R\s*(\d{2})/,'$1 R$2');if(!sz&&!g('brand'))throw new Error('Bitte mindestens Größe oder Hersteller eintragen.');
  const km=g('km')===''?'':Math.round(Number(g('km')));if(km!==''&&(!isFinite(km)||km<0))throw new Error('Ungültiger Kilometerstand.');
  const t={brand:g('brand'),model:g('model'),size:sz,li:g('li'),si:g('si').toUpperCase(),xl:fd.has('xl'),season:g('season'),dot:g('dot'),ean:g('ean'),art:g('art'),fuel:g('fuel'),wet:g('wet'),db:g('db')===''?'':Number(g('db')),dbc:g('dbc'),cls:g('cls'),qty:g('qty')===''?'':Number(g('qty')),pos:g('pos')||'alle',note:g('note')};const date=g('date')||today();
  const line=`${t.qty?t.qty+'× ':''}${tireName(t)} ${tireLine(t)}`.replace(/\s+/g,' ').trim();
  const photos=[...(old?.photos||[])];if(m.keep&&m.blob)photos.push({id:await upload(m.blob),kind:'foto',label:'Reifenaufkleber',date});
  const doc={...(old?clean(old):{}),vehicleId:v.id,type:'reifen',date,km,work:`Neue Reifen montiert${t.pos!=='alle'?' ('+t.pos+')':''}: ${line}${t.season?' – '+t.season:''}`,parts:line+(t.ean?' · EAN '+t.ean:'')+(t.art?' · Art.-Nr. '+t.art:''),notes:t.note,tire:{...t,date},photos,createdAt:old?.createdAt||now(),updatedAt:now()};delete doc.id;
  await put('visits',m.xid||newId('visits'),doc);
  const latest=D.visits.filter(y=>y.vehicleId===v.id&&y.type==='reifen').sort((a,b)=>String(b.date).localeCompare(String(a.date)))[0];
  if(latest)await upd('vehicles',v.id,{tires:latest.tire,tire:tireLine(latest.tire)||v.tire||''});await vehAfterVisit(veh(v.id),date,km);
  closeM();S.tab='uebersicht';toast('Reifen in der Akte gespeichert');render();schedule()}
function tireCard(v){const t=v.tires;if(!t)return '';const lab=[t.fuel&&'Kraftstoff '+t.fuel,t.wet&&'Nässe '+t.wet,t.db&&t.db+' dB'+(t.dbc?' ('+t.dbc+')':'')].filter(Boolean).join(' · ');
  return `<div class="c2"><b>Montierte Reifen (${fd(t.date)})</b><p style="margin:.3em 0">${esc(`${t.qty?t.qty+'× ':''}${tireName(t)}`)} · <b>${esc(tireLine(t))}</b>${t.season?' · '+esc(t.season):''}</p>${lab?`<div class="mute small">EU-Label: ${esc(lab)}${t.cls?' · '+esc(t.cls):''}</div>`:''}${t.dot?`<div class="mute small">DOT ${esc(t.dot)}</div>`:''}</div>`}

function techForm(vid,eid){const e=eid?D.tech.find(t=>t.id===eid):null;S.m={type:'tech',vid:e?e.vehicleId:vid,eid};
  modal(eid?'Technischen Wert bearbeiten':'Technischen Wert eintragen',`<form id="tf" class="stack-v" onsubmit="return false"><div class="fgrid">
  <label class="f">Kategorie<select name="cat">${Object.keys(CATS).map(c=>`<option${e?.cat===c?' selected':''}>${esc(c)}</option>`).join('')}</select></label>
  <label class="f">Bezeichnung *<input name="name" value="${esc(e?.name||'')}" placeholder="z. B. Vorderachse Volllast"></label>
  <label class="f">Wert *<input name="value" value="${esc(e?.value||'')}" placeholder="z. B. 2,5"></label>
  <label class="f">Einheit<input name="unit" value="${esc(e?.unit||'')}" placeholder="bar, Nm, l, mm …" list="units"></label>
  <label class="f full">Quelle *<input name="source" value="${esc(e?.source||'')}" placeholder="z. B. Herstellerunterlagen, Tankdeckel-Aufkleber, Betriebsanleitung S. 212"></label>
  <label class="f full">Bemerkung<input name="note" value="${esc(e?.note||'')}"></label>
  <label class="f">Prüfstatus<select name="status">${Object.entries(STAT).map(([k,s])=>`<option value="${k}"${(e?.status||'ungeprueft')===k?' selected':''}>${s[0]}</option>`).join('')}</select></label></div>
  <datalist id="units">${['bar','Nm','l','ml','mm','V','Ah','A','km','Monate','%'].map(u=>`<option value="${u}">`).join('')}</datalist>
  <p class="mute small">„Geprüft“ nur wählen, wenn der Wert aus verlässlichen Herstellerangaben stammt. Nur geprüfte Werte werden auf baugleiche Fahrzeuge übertragen.</p>
  <div class="row"><button type="button" class="btn pri" data-act="techsave">Speichern</button><button type="button" class="btn" data-act="close">Abbrechen</button>${eid?`<button type="button" class="btn danger" data-act="techdel" data-id="${esc(eid)}">Löschen</button>`:''}</div></form>`)}
function weakForm(vid,wid,pre){const w=wid?D.weak.find(x=>x.id===wid):(pre||{});const v=veh(vid);S.m={type:'weak',wid};const b=w.make?w:{make:v?.make,model:v?.model,series:v?.series,engineCode:v?.engineCode,relevance:'mittel',status:'unbestaetigt',origin:'werkstatt'};
  const i=(k,l,ph='')=>`<label class="f">${l}<input name="${k}" value="${esc(b[k]??'')}" placeholder="${esc(ph)}"></label>`,t=(k,l)=>`<label class="f full">${l}<textarea name="${k}">${esc(b[k]||'')}</textarea></label>`;
  modal(wid?'Schwachstelle bearbeiten':'Schwachstelle eintragen',`<form id="kf" class="stack-v" onsubmit="return false"><div class="fgrid">
  <label class="f full">Titel *<input name="title" value="${esc(b.title||'')}" placeholder="z. B. Steuerkette längt sich"></label>
  <label class="f">Kategorie<select name="cat">${WCATS.map(c=>`<option${b.cat===c?' selected':''}>${c}</option>`).join('')}</select></label>
  <label class="f">Relevanz<select name="relevance">${['hoch','mittel','gering'].map(c=>`<option${b.relevance===c?' selected':''}>${c}</option>`).join('')}</select></label>
  <label class="f">Status<select name="status"><option value="unbestaetigt"${b.status!=='bestaetigt'?' selected':''}>unbestätigt</option><option value="bestaetigt"${b.status==='bestaetigt'?' selected':''}>bestätigt</option></select></label>
  ${i('make','Hersteller *')}${i('model','Modell')}${i('series','Baureihe')}${i('engineCode','Motorcode (leer = alle)')}${i('yearFrom','Baujahr von')}${i('yearTo','Baujahr bis')}
  ${t('desc','Beschreibung')}${t('symptoms','Typische Symptome')}${t('engines','Betroffene Motorisierungen')}${t('causes','Bekannte Fehlerursachen')}${t('checks','Prüfmöglichkeiten')}${t('repairs','Mögliche Reparaturmaßnahmen')}
  <label class="f full">Quellenangabe<input name="source" value="${esc(b.source||'')}" placeholder="z. B. eigene Werkstatterfahrung (3 Fälle), Herstellerinfo, KBA-Rückruf"></label></div>
  <div class="row"><button type="button" class="btn pri" data-act="weaksaveform">Speichern</button><button type="button" class="btn" data-act="close">Abbrechen</button>${wid?`<button type="button" class="btn danger" data-act="weakdel" data-id="${esc(wid)}">Löschen</button>`:''}</div></form>`);S.m.origin=b.origin||'werkstatt'}
function remForm(vid,rid,preset){const r=rid?D.reminders.find(x=>x.id===rid):{title:preset||''};const v=veh(rid?r.vehicleId:vid);S.m={type:'rem',vid:v.id,rid};const isHU=/HU/.test(r.title||'');
  modal(rid?'Erinnerung bearbeiten':'Erinnerung – '+v.plate,`<form id="rf" class="stack-v" onsubmit="return false"><div class="fgrid">
  <label class="f full">Arbeit *<input name="title" value="${esc(r.title||'')}" list="remList"></label>
  <label class="f">Zuletzt erledigt am<input type="date" name="lastDate" value="${esc(r.lastDate||'')}"></label><label class="f">bei Kilometerstand<input type="number" inputmode="numeric" name="lastKm" value="${esc(r.lastKm??'')}"></label>
  <label class="f">Intervall Monate<input type="number" inputmode="numeric" name="everyMonths" value="${esc(r.everyMonths??(isHU&&!rid?24:''))}" placeholder="lt. Hersteller"></label><label class="f">Intervall km<input type="number" inputmode="numeric" name="everyKm" value="${esc(r.everyKm??'')}" placeholder="lt. Hersteller"></label>
  <label class="f">Fester Termin${isHU?' (laut Prüfplakette)':''}<input type="date" name="dueDate" value="${esc(r.dueDate||'')}"></label>
  <label class="f full">Notiz<input name="note" value="${esc(r.note||'')}"></label></div><datalist id="remList">${REMP.map(p=>`<option value="${p}">`).join('')}</datalist>
  <p class="mute small">Ein fester Termin hat Vorrang vor dem Monats-Intervall. Fällig ist, was zuerst eintritt – Datum oder Kilometer.</p>
  <div class="row"><button type="button" class="btn pri" data-act="remsave">Speichern</button><button type="button" class="btn" data-act="close">Abbrechen</button>${rid?`<button type="button" class="btn danger" data-act="remdel" data-id="${esc(rid)}">Löschen</button>`:''}</div></form>`)}

function clForm(id){const c=id?D.checklists.find(x=>x.id===id):{name:'',items:[]};S.m={type:'cl',id,name:c.name,items:clean(c.items||[])};drawCl()}
function drawCl(){const m=S.m;modal(m.id?'Checkliste bearbeiten':'Neue Checkliste',`<div class="stack-v"><label class="f">Name<input data-inp="clname" value="${esc(m.name)}"></label><div id="clItems">${m.items.map((it,i)=>`<div class="ritem"><input data-inp="cli" data-i="${i}" data-k="t" value="${esc(it.t)}" style="max-width:none"><label class="row small"><input type="checkbox" data-chg="clval" data-i="${i}"${it.val?' checked':''}> Messwert</label><div class="row">${it.val?`<input data-inp="cli" data-i="${i}" data-k="unit" value="${esc(it.unit||'')}" placeholder="Einheit" style="width:90px">`:''}<button class="icb" data-act="clup" data-i="${i}" aria-label="Nach oben">↑</button><button class="icb" data-act="cldel" data-i="${i}" aria-label="Entfernen" style="color:var(--red)">−</button></div></div>`).join('')}</div>
  <div class="row"><button class="btn" data-act="cladd">${ic('plus')}Punkt hinzufügen</button></div><div class="row"><button class="btn pri" data-act="clsave">Speichern</button><button class="btn" data-act="close">Abbrechen</button>${m.id?`<button class="btn danger" data-act="clremove">Checkliste löschen</button>`:''}</div></div>`)}
function runForm(id){const c=D.checklists.find(x=>x.id===id);S.m={type:'run',name:c.name,vid:S.cur||'',items:(c.items||[]).map(i=>({t:i.t,val:!!i.val,unit:i.unit||'',res:'',v:''}))};drawRun()}
function drawRun(){const m=S.m;const v=veh(m.vid);modal('Checkliste: '+m.name,`<div class="stack-v">${picker('runveh')}${v?`<p class="mute small">${esc(v.plate)} · ${esc(vname(v))}${v.km?' · '+fkm(v.km):''}</p>`:''}
  <label class="f">Kilometerstand<input type="number" inputmode="numeric" data-inp="runkm" value="${esc(m.km??v?.km??'')}"></label>
  <div id="runItems">${m.items.map((it,i)=>`<div class="ritem"><div>${esc(it.t)}${it.ai?' <span class="badge b-info">KI-Vorschlag</span>':''}${it.why?`<div class="mute small">${esc(it.why)}</div>`:''}</div>${it.val?`<input data-inp="runval" data-i="${i}" value="${esc(it.v)}" placeholder="${esc(it.unit||'Wert')}" inputmode="decimal">`:'<span></span>'}<div class="seg">${[['ok','i.O.'],['bad','n.i.O.'],['na','–']].map(([r,l])=>`<button class="${it.res===r?'on '+r:''}" data-act="res" data-i="${i}" data-r="${r}">${l}</button>`).join('')}</div></div>`).join('')}</div>
  <div class="row">${S.sample&&v?`<button class="btn" data-act="runai">${ic('ai')}Für dieses Fahrzeug ergänzen</button>`:''}<button class="btn ghost" data-act="runall">Rest i.O.</button></div>
  <div class="row"><button class="btn pri" data-act="runsave">In Fahrzeugakte speichern</button><button class="btn" data-act="close">Abbrechen</button></div></div>`)}
const DEFCL=[{name:'Inspektion',order:1,items:['Motoröl prüfen','Ölfilter wechseln','Luftfilter prüfen','Innenraumfilter prüfen','Bremsflüssigkeit prüfen','Kühlmittel prüfen','Beleuchtung prüfen','Batterie prüfen','Scheibenwaschanlage prüfen','Sichtprüfung Motorraum']},{name:'Reifenservice',order:2,items:['Reifengröße kontrollieren','Profiltiefe messen|mm','Reifen auf Schäden prüfen','Luftdruck einstellen|bar','RDKS kontrollieren','Radschrauben mit Drehmoment anziehen','Anzugsdrehmoment dokumentieren|Nm']},{name:'Bremsenservice',order:3,items:['Bremsbeläge prüfen|mm','Bremsscheiben prüfen|mm','Bremssättel kontrollieren','Bremsleitungen prüfen','Bremsflüssigkeit prüfen|%']},{name:'Fahrzeugdiagnose',order:4,items:['Fehlerspeicher auslesen','Fehlercodes dokumentieren|Code','Messwerte prüfen','Fehlerursache eingrenzen','Reparatur dokumentieren','Probefahrt durchführen']}].map(c=>({...c,items:c.items.map(s=>{const [t,u]=s.split('|');return u?{t,val:true,unit:u}:{t}})}));

function aiOpen(vid){S.chat=[];S.m={type:'ai',vid};drawAI()}
function drawAI(){const v=veh(S.m.vid);const Q=['Welche typischen Schwachstellen hat dieser Motor?','Was wurde bei diesem Fahrzeug zuletzt gemacht?','Was muss ich bei dieser Inspektion kontrollieren?','Welche Wartungen stehen an?'];
  modal('KI-Werkstattassistent',`<div class="stack-v">${v?`<div class="row">${plate(v.plate,1)}<span>${esc(vname(v))}</span></div>`:''}${S.sample?'':'<div class="banner err">Der KI-Assistent ist in dieser Ansicht nicht verfügbar.</div>'}
  <p class="mute small">Antworten stützen sich auf deine Akte und Datenbank. Allgemeinwissen wird als „nicht verifiziert“ gekennzeichnet. Kundendaten werden nicht übermittelt.</p>
  <div class="chips">${Q.map(q=>`<button class="btn sm ghost" data-act="aichip" data-q="${esc(q)}">${esc(q)}</button>`).join('')}</div>
  <div class="chat" id="chat"></div><div class="row"><textarea id="aiq" placeholder="Frage zum Fahrzeug …" style="flex:1;min-height:56px"></textarea><button class="btn pri" data-act="aisend" id="aibtn">Fragen</button></div></div>`);drawChat()}
function drawChat(){const c=$('#chat');if(!c)return;c.innerHTML='';for(const m of S.chat){const d=document.createElement('div');d.className='msg '+(m.role==='user'?'u':'a');d.textContent=m.content||'…';c.append(d)}}
async function aiSend(q){q=String(q||'').trim();if(!q||S.aiBusy)return;if(!S.sample)return toast('KI nicht verfügbar.',true);const v=veh(S.m.vid);
  S.chat.push({role:'user',content:q},{role:'assistant',content:'Denke nach …'});drawChat();S.aiBusy=true;const btn=$('#aibtn');if(btn)btn.disabled=true;
  const msgs=S.chat.slice(0,-1).map((m,i)=>i===0?{role:'user',content:`${AIRULES}\n\nWERKSTATTDATEN (JSON):\n${vctx(v)}\n\nFRAGE: ${m.content}`}:m);
  const last=S.chat[S.chat.length-1];
  try{const r=await S.sample(msgs,{cache:false,onText:({text})=>{last.content=text;const els=document.querySelectorAll('#chat .msg');if(els.length)els[els.length-1].textContent=text}});last.content=r.text||last.content}
  catch(e){last.content=aiErr(e).message}finally{S.aiBusy=false;if(btn&&btn.isConnected)btn.disabled=false;drawChat();const c=$('#chat');if(c)c.lastElementChild?.scrollIntoView({block:'nearest'})}}

/* ---------- Aktionen ---------- */
const ACT={
  close:closeM,
  goakte:b=>{closeM();S.tab='uebersicht';S.hlO=b.dataset.o||'';const h='akte-'+b.dataset.id;if(location.hash.slice(1)===h)render();else location.hash=h;setTimeout(()=>{const e=S.hlO&&document.getElementById('rep-'+S.hlO);if(e)e.scrollIntoView({block:'start'})},120)},
  repprint:b=>busy(b,'Drucken',()=>printReport(b.dataset.id,b.dataset.o)),
  yes:b=>busy(b,'Bitte warten',async()=>{await S.m.fn();closeM()}),
  gosearch:()=>{S.q=$('#hq')?.value||'';location.hash='suche'},
  tab:b=>{S.tab=b.dataset.t;render()},ftab:b=>{S.ftab=b.dataset.t;render()},wf:b=>{S.wf=b.dataset.t;render()},
  newveh:()=>{const sc=S.cap?.schein;if(sc){const pre={...sc,plate:String(S.cap.plate||sc.plate||'').toUpperCase()};vehForm(null,pre,Object.keys(sc).filter(k=>k!=='src'),`Aus dem Fahrzeugschein gelesen (${sc.src}) – gelb markierte Felder bitte prüfen. Der Motorcode steht nicht im Fahrzeugschein.`)}else vehForm(null,{plate:String(S.cap?.plate||'').toUpperCase(),make:S.cap?.make||'',model:S.cap?.model||''},S.cap?.make?['make','model']:[],S.cap?.make?'Hersteller/Modell aus dem Foto geschätzt – bitte prüfen.':'')},
  capcam:b=>capture(b,'plate','cam'),capgal:b=>capture(b,'plate','gal'),capschein:()=>{S.cap={kind:'schein',state:'wizard',plate:''};S.sw={shots:[null,null,null],urls:[],target:'cap'};render();setTimeout(()=>$('#swBox')?.scrollIntoView({behavior:'smooth',block:'center'}),60)},
  swshot:b=>busy(b,'…',()=>swTake(Number(b.dataset.i),false)),swgal:b=>busy(b,'…',()=>swTake(Number(b.dataset.i),true)),swgo:b=>busy(b,'Lese',swGo),
  swcancel:()=>{const t=S.sw?.target;S.sw=null;if(t==='cap'){S.cap=null;render()}else{const el=$('#scanMsg');if(el)el.innerHTML=''}},
  scheinmerge:b=>busy(b,'Ergänze',async()=>{const v=veh(b.dataset.id);const sc=S.cap?.schein||{};const add={};for(const [k,val] of Object.entries(sc)){if(k==='src'||k==='plate')continue;if(v[k]===''||v[k]==null)add[k]=val}const n2=Object.keys(add).length;if(n2)await upd('vehicles',v.id,{...add,updatedAt:now()});toast(n2?`${n2} Felder ergänzt – bitte in der Akte prüfen.`:'Keine fehlenden Felder zu ergänzen.')}),
  scan:b=>scan(b),
  vehnew:()=>vehForm(null,{}),vehedit:b=>vehForm(b.dataset.id),vehsave:b=>busy(b,'Speichere',vehSave),
  vehdel:b=>{const v=veh(b.dataset.id);ask(`Fahrzeugakte ${v.plate} mit allen Besuchen, Fotos, technischen Werten und Erinnerungen endgültig löschen?`,'Endgültig löschen',async()=>{
    const ph=[...(v.photos||[]),...visitsOf(v.id).flatMap(x=>[...(x.before||[]),...(x.after||[]),...(x.photos||[])]),...notesOf(v.id).flatMap(x=>x.photos||[])].map(p=>p.id);
    for(const x of visitsOf(v.id))await del('visits',x.id);for(const x of notesOf(v.id))await del('notes',x.id);for(const t of techOf(v.id))await del('tech',t.id);for(const r of remOf(v.id))await del('reminders',r.id);
    await removeFiles(ph);await del('vehicles',v.id);S.cur=null;location.hash='fahrzeuge';toast('Akte gelöscht')})},
  capsave:b=>busy(b,'Speichere',async()=>{const c=S.cap;if(!c?.blob)return;const v=veh(pk(c.plate));
    if(v){const id=await upload(c.blob);await upd('vehicles',v.id,{photos:[...(v.photos||[]),{id,kind:'foto',label:c.kind==='schein'?'Fahrzeugschein':'Fahrzeugaufnahme',date:today()}],updatedAt:now()});c.saved=true;toast('Foto in der Akte gespeichert')}
    else{c.keep=!c.keep;toast(c.keep?'Foto wird mit der neuen Akte gespeichert.':'Foto wird nicht gespeichert.')}render()}),
  scansave:b=>{S.m.keepScan=!S.m.keepScan;b.textContent=S.m.keepScan?'✓ Foto wird in der Akte gespeichert (nochmal tippen = nicht speichern)':'Foto speichern'},
  visitnew:b=>visitForm(b.dataset.id||S.cur),visitedit:b=>{const x=D.visits.find(y=>y.id===b.dataset.id);x?.type==='auftrag'?doneForm(x.id):x?.type==='reifen'?tireForm(null,{},x.id):visitForm(null,b.dataset.id)},visitsave:b=>busy(b,'Speichere',()=>visitSave(b)),
  visitdel:b=>{const id=b.dataset.id;ask('Diesen Eintrag aus der Historie löschen?','Löschen',async()=>{const x=D.visits.find(y=>y.id===id);await removeFiles([...(x?.photos||[]),...(x?.before||[]),...(x?.after||[])].map(p=>p.id));await del('visits',id);toast('Eintrag gelöscht')})},
  techadd:b=>techForm(b.dataset.id),techedit:b=>techForm(null,b.dataset.id),
  techsave:b=>busy(b,'Speichere',async()=>{const fd=Object.fromEntries(new FormData($('#tf')));const m=S.m;for(const k of ['name','value','source'])if(!String(fd[k]||'').trim())throw new Error('Bitte Bezeichnung, Wert und Quelle ausfüllen.');
    const old=m.eid?clean(D.tech.find(t=>t.id===m.eid)):{};delete old.id;const d={...old,vehicleId:m.vid,cat:fd.cat,name:fd.name.trim(),value:fd.value.trim(),unit:fd.unit.trim(),source:fd.source.trim(),note:fd.note.trim(),status:fd.status,createdAt:old.createdAt||now(),updatedAt:now()};
    if(fd.status==='geprueft'&&old.status!=='geprueft')d.checkedAt=today();await put('tech',m.eid||newId('tech'),d);closeM();toast('Wert gespeichert')}),
  techok:b=>busy(b,'…',async()=>{await upd('tech',b.dataset.id,{status:'geprueft',checkedAt:today()});toast('Als geprüft markiert')}),
  techdel:b=>{const id=b.dataset.id;ask('Diesen technischen Wert löschen?','Löschen',async()=>{await del('tech',id)})},
  techtake:b=>busy(b,'…',async()=>{const v=veh(b.dataset.id);const c=candidates(v).ok[+b.dataset.i];if(c){await takeOver(v,[c]);toast('Übernommen – bitte prüfen')}}),
  techtakeall:b=>busy(b,'Übernehme',async()=>{const v=veh(b.dataset.id);const k=await takeOver(v,candidates(v).ok);toast(`${k} Werte übernommen – bitte prüfen`)}),
  weakadd:b=>weakForm(b.dataset.id),weakedit:b=>weakForm(S.cur,b.dataset.id),
  weaksaveform:b=>busy(b,'Speichere',async()=>{const fd=Object.fromEntries(new FormData($('#kf')));if(!fd.title.trim()||!fd.make.trim())throw new Error('Titel und Hersteller sind Pflicht.');const m=S.m;const old=m.wid?clean(D.weak.find(w=>w.id===m.wid)):{origin:m.origin};delete old.id;
    const d={...old,...Object.fromEntries(Object.entries(fd).map(([k,v])=>[k,String(v).trim()])),createdAt:old.createdAt||now(),updatedAt:now()};if(d.status==='bestaetigt'&&old.status!=='bestaetigt')d.confirmedAt=today();await put('weak',m.wid||newId('weak'),d);closeM();toast('Schwachstelle gespeichert')}),
  weakok:b=>busy(b,'…',async()=>{await upd('weak',b.dataset.id,{status:'bestaetigt',confirmedAt:today()});toast('Bestätigt')}),
  weakdel:b=>{const id=b.dataset.id;ask('Diese Schwachstelle löschen?','Löschen',async()=>{await del('weak',id)})},
  weakai:b=>busy(b,'Recherchiere',async()=>{const v=veh(b.dataset.id);const f={};for(const [k] of VF)if(!['plate','km','vin','tire'].includes(k)&&v[k])f[L[k]]=v[k];
    const r=await askJSON(`Du unterstützt einen Kfz-Mechatroniker. Nenne bekannte, in Fachkreisen mehrfach dokumentierte typische Schwachstellen für genau dieses Fahrzeug: ${JSON.stringify(f)}.
Regeln: Nur Probleme, die du sicher kennst und die zu Hersteller, Baureihe, Motor und Baujahr passen. Bei Unsicherheit weglassen – lieber eine leere Liste. Keine erfundenen Rückrufnummern, Teilenummern oder Zahlenwerte. Quelle konkret benennen (z. B. Herstellerinformation, KBA-Rückrufdatenbank, ADAC-Pannenstatistik); kennst du keine konkrete Quelle, schreibe "keine konkrete Quelle bekannt". Maximal 8 Einträge.
Antworte ausschließlich mit JSON: {"schwachstellen":[{"titel":"","kategorie":"eine aus: ${WCATS.join(', ')}","beschreibung":"","symptome":"","betroffene_motorisierungen":"","motorcode":"oder leer","baujahr_von":"","baujahr_bis":"","ursachen":"","pruefung":"","reparatur":"","quelle":"","relevanz":"hoch|mittel|gering"}]}`,{modelTier:'complex'});
    S.weakAI[v.id]=(r.schwachstellen||[]).filter(x=>x&&x.titel).map(x=>({title:String(x.titel),cat:WCATS.includes(x.kategorie)?x.kategorie:'Sonstiges',desc:x.beschreibung||'',symptoms:x.symptome||'',engines:x.betroffene_motorisierungen||'',engineCode:x.motorcode||'',yearFrom:String(x.baujahr_von||''),yearTo:String(x.baujahr_bis||''),causes:x.ursachen||'',checks:x.pruefung||'',repairs:x.reparatur||'',source:'KI-Vorschlag (Claude), nicht verifiziert. Genannte Quelle: '+(x.quelle||'keine'),relevance:['hoch','mittel','gering'].includes(x.relevanz)?x.relevanz:'mittel',status:'unbestaetigt',origin:'ki',make:v.make,model:v.model,series:v.series}));render()}),
  weaksave:b=>busy(b,'…',async()=>{const l=S.weakAI[b.dataset.id];const w=l.splice(+b.dataset.i,1)[0];await put('weak',newId('weak'),{...w,createdAt:now()});render();toast('Als unbestätigt gespeichert')}),
  weaksaveall:b=>busy(b,'Speichere',async()=>{const l=S.weakAI[b.dataset.id]||[];for(const w of l)await put('weak',newId('weak'),{...w,createdAt:now()});delete S.weakAI[b.dataset.id];render();toast(`${l.length} Einträge als unbestätigt gespeichert`)}),
  weakdrop:b=>{delete S.weakAI[b.dataset.id];render()},
  remadd:b=>remForm(b.dataset.id,null,b.dataset.p),remedit:b=>remForm(null,b.dataset.id),
  remsave:b=>busy(b,'Speichere',async()=>{const fd=Object.fromEntries(new FormData($('#rf')));if(!fd.title.trim())throw new Error('Bitte die Arbeit benennen.');const nm=k=>fd[k]===''?'':Number(fd[k]);
    const d={vehicleId:S.m.vid,title:fd.title.trim(),lastDate:fd.lastDate,lastKm:nm('lastKm'),everyMonths:nm('everyMonths'),everyKm:nm('everyKm'),dueDate:fd.dueDate,note:fd.note.trim(),updatedAt:now()};
    if(!d.dueDate&&!(d.lastDate&&d.everyMonths)&&!(d.lastKm!==''&&d.everyKm))toast('Hinweis: Ohne Termin bzw. „zuletzt erledigt“ + Intervall kann keine Fälligkeit berechnet werden.',true);
    const old=S.m.rid?D.reminders.find(r=>r.id===S.m.rid):null;await put('reminders',S.m.rid||newId('reminders'),{...d,createdAt:old?.createdAt||now()});closeM();toast('Erinnerung gespeichert')}),
  remdone:b=>{const r=D.reminders.find(x=>x.id===b.dataset.id);const v=veh(r.vehicleId);
    if(r.dueDate&&!r.everyMonths){S.m={type:'hu',r};modal(r.title+' erledigt',`<label class="f">Nächster Termin<input type="date" id="huNext" value="${addMonths(today(),24)}"></label><div class="row" style="margin-top:14px"><button class="btn pri" data-act="husave">Speichern</button><button class="btn" data-act="close">Abbrechen</button></div>`);return}
    busy(b,'…',async()=>{await markDone(r,today(),v?.km??'');toast('Als erledigt eingetragen')})},
  husave:b=>busy(b,'…',async()=>{await upd('reminders',S.m.r.id,{dueDate:$('#huNext').value,lastDate:today()});closeM()}),
  remdel:b=>{const id=b.dataset.id;ask('Diese Erinnerung löschen?','Löschen',async()=>{await del('reminders',id)})},
  clnew:()=>clForm(null),cledit:b=>clForm(b.dataset.id),
  cladd:()=>{S.m.items.push({t:''});drawCl();const l=document.querySelectorAll('#clItems input[data-k="t"]');l[l.length-1]?.focus()},
  cldel:b=>{S.m.items.splice(+b.dataset.i,1);drawCl()},clup:b=>{const i=+b.dataset.i;if(i>0){const a=S.m.items;[a[i-1],a[i]]=[a[i],a[i-1]];drawCl()}},
  clsave:b=>busy(b,'Speichere',async()=>{const m=S.m;if(!m.name.trim())throw new Error('Bitte einen Namen eingeben.');const items=m.items.filter(i=>i.t.trim()).map(i=>i.val?{t:i.t.trim(),val:true,unit:i.unit||''}:{t:i.t.trim()});
    const old=m.id?D.checklists.find(c=>c.id===m.id):null;await put('checklists',m.id||newId('checklists'),{name:m.name.trim(),items,order:old?.order??99,updatedAt:now()});closeM();toast('Checkliste gespeichert')}),
  clremove:()=>{const id=S.m.id;ask('Diese Checkliste löschen? Bereits gespeicherte Ergebnisse in den Akten bleiben erhalten.','Löschen',async()=>{await del('checklists',id)})},
  cldefaults:b=>busy(b,'Lege an',async()=>{for(const c of DEFCL)await put('checklists',newId('checklists'),{...c,updatedAt:now()});toast('Standard-Checklisten angelegt')}),
  clrun:b=>runForm(b.dataset.id),
  res:b=>{const it=S.m.items[+b.dataset.i];it.res=it.res===b.dataset.r?'':b.dataset.r;const seg=b.parentElement;[...seg.children].forEach(x=>x.className='');if(it.res)b.className='on '+it.res},
  runall:()=>{S.m.items.forEach(i=>{if(!i.res)i.res='ok'});drawRun()},
  runai:b=>busy(b,'KI denkt',async()=>{const m=S.m;const v=veh(m.vid);const r=await askJSON(`${AIRULES}\n\nWERKSTATTDATEN:\n${vctx(v)}\n\nAufgabe: Für die Checkliste "${m.name}" bei diesem Fahrzeug. Vorhandene Punkte: ${JSON.stringify(m.items.map(i=>i.t))}. Schlage bis zu 8 ZUSÄTZLICHE sinnvolle Prüfpunkte vor, begründet durch Kilometerstand, Alter, Historie oder die Schwachstellen in den Werkstattdaten. Keine Sollwerte nennen. Antworte nur als JSON: {"punkte":[{"text":"","grund":"kurz, mit Herkunft [Akte]/[DB geprüft]/[DB ungeprüft]/[Allgemeinwissen – nicht verifiziert]","messwert":false,"einheit":""}]}`);
    const add=(r.punkte||[]).filter(p=>p&&p.text&&!m.items.some(i=>n(i.t)===n(p.text))).map(p=>({t:String(p.text),why:String(p.grund||''),ai:true,val:!!p.messwert,unit:String(p.einheit||''),res:'',v:''}));m.items.push(...add);drawRun();toast(add.length?`${add.length} Punkte ergänzt`:'Keine weiteren Punkte vorgeschlagen')}),
  runsave:b=>busy(b,'Speichere',async()=>{const m=S.m;const v=veh(m.vid);if(!v)throw new Error('Bitte ein Fahrzeug wählen.');const done=m.items.filter(i=>i.res);if(!done.length)throw new Error('Bitte mindestens einen Punkt bewerten.');
    const bad=m.items.filter(i=>i.res==='bad');const km=m.km!==undefined&&m.km!==''?Number(m.km):(v.km??'');
    await put('visits',newId('visits'),{vehicleId:v.id,date:today(),km,work:`Checkliste ${m.name} durchgeführt`,parts:'',defects:bad.map(i=>i.t+(i.v?' ('+i.v+' '+(i.unit||'')+')':'')).join('; '),custNote:'',notes:'',before:[],after:[],checklist:{name:m.name,items:m.items.map(i=>({t:i.t,res:i.res,v:i.v,unit:i.unit,ai:!!i.ai}))},createdAt:now(),updatedAt:now()});
    await vehAfterVisit(v,today(),km);closeM();S.cur=v.id;S.tab='historie';location.hash='akte-'+v.id;toast('Checkliste in der Akte gespeichert');schedule()}),
  ai:b=>aiOpen(b.dataset.id),aichip:b=>aiSend(b.dataset.q),aisend:()=>{const t=$('#aiq');const q=t.value;t.value='';aiSend(q)},
  photo:b=>modal('Foto',`<img data-ph="${esc(b.dataset.id)}" alt="Foto" style="width:100%;border-radius:12px;min-height:120px;background:#0c0e0f">`),
  custedit:b=>{const c=D.customers.find(x=>x.id===b.dataset.id);S.m={type:'cust',id:c.id};modal('Kunde bearbeiten',`<form id="cf" class="stack-v" onsubmit="return false"><div class="fgrid"><label class="f">Name<input name="name" value="${esc(c.name||'')}"></label><label class="f">Telefon<input name="phone" type="tel" value="${esc(c.phone||'')}"></label><label class="f">E-Mail<input name="email" type="email" value="${esc(c.email||'')}"></label></div><div class="row"><button class="btn pri" data-act="custsave">Speichern</button><button class="btn" data-act="close">Abbrechen</button><button class="btn danger" data-act="custdel">Kundendaten löschen</button></div></form>`)},
  custsave:b=>busy(b,'Speichere',async()=>{const fd=Object.fromEntries(new FormData($('#cf')));await upd('customers',S.m.id,{name:fd.name.trim(),phone:fd.phone.trim(),email:fd.email.trim(),updatedAt:now()});closeM();toast('Kunde gespeichert')}),
  custdel:()=>{const id=S.m.id;ask('Kundendaten (Name, Telefon, E-Mail) löschen? Die Fahrzeugakten bleiben ohne Kundenzuordnung erhalten.','Löschen',async()=>{for(const v of D.vehicles.filter(v=>v.customerId===id))await upd('vehicles',v.id,{customerId:''});await del('customers',id);toast('Kundendaten gelöscht')})},
  setsave:b=>{S.wname=$('#setName').value.trim();LS.set('wa-name',S.wname);render();toast('Gespeichert')},
  kisave:()=>{const k=$('#kiKey').value.trim();if(k&&!/^sk-ant-/.test(k))return toast('Das sieht nicht wie ein Anthropic-Schlüssel aus (beginnt mit sk-ant-).',true);LS.set('wa-ki-key',k);kiCheck();render();toast(k?'KI-Schlüssel gespeichert':'KI ausgeschaltet')},
  doupdate:()=>{const url=S.m?.url;if(!url)return;modal('Update wird geladen',`<p>Die neue Version wird jetzt im Browser heruntergeladen. Danach die Meldung „Download abgeschlossen“ antippen und <b>Installieren</b> wählen. Beim ersten Mal fragt Android, ob Chrome Apps installieren darf – das einmal erlauben.</p><div class="row"><a class="btn pri" href="${esc(url)}" target="_blank" rel="noopener">Download erneut starten</a><button class="btn" data-act="close">Schließen</button></div>`);window.open(url,'_blank')},
  updcheck:b=>busy(b,'Prüfe',()=>checkUpdate(true)),
  kidel:()=>{LS.del('wa-ki-key');kiCheck();render();toast('KI ausgeschaltet')},
  kitest:b=>busy(b,'Teste',async()=>{try{const r=await kiCall([{role:'user',content:'Antworte nur mit dem Wort OK.'}]);toast('KI funktioniert: '+r.text.slice(0,40))}catch(e){throw aiErr(e)}}),
  meas:b=>measForm(b.dataset.id),meassave:b=>busy(b,'Speichere',measSave),
  mcam:b=>busy(b,'…',async()=>{const k=b.dataset.k;const shot=await takePhoto();if(!shot)return;S.m.tmp[k]=shot.blob;const sp=$('#ps-'+k);if(sp)sp.innerHTML=`<button type="button" class="btn sm" data-act="msave" data-k="${k}">${ic('cam')}Foto speichern</button>`;const kind=k==='km'?'km':k.split('_')[0]==='spare'?'druck':k.split('_')[0];const inp=$('#mf').elements[k];
    const r=await readValue(kind,shot);const msg=$('#mmsg');if(r.v==null){msg.innerHTML=`<div class="banner">${r.src==='none'?ocrNA()+' – Wert bitte eintippen.':'Wert nicht sicher erkannt – bitte eintippen.'}</div>`;inp.focus();return}
    inp.value=String(r.v).replace('.',',');inp.classList.add('ai');msg.innerHTML=`<div class="banner">${esc(MEAS[kind].label)} ${esc(inp.value)} ${MEAS[kind].unit} erkannt (${r.src}) – bitte prüfen.</div>`}),
  msave:b=>busy(b,'Speichere',async()=>{const k=b.dataset.k;const bl=S.m?.tmp?.[k];if(!bl)return;const v=veh(S.m.vid);const lab=k==='km'?'Tacho':k.replace('_',' ').replace('druck','Druck').replace('profil','Profil');
    const id=await upload(bl);await upd('vehicles',v.id,{photos:[...(v.photos||[]),{id,kind:'foto',label:lab,date:today()}],updatedAt:now()});delete S.m.tmp[k];const sp=$('#ps-'+k);if(sp)sp.innerHTML='<span class="badge b-ok">✓ In der Akte gespeichert</span>';toast('Foto in der Akte gespeichert')}),
  fcam:b=>busy(b,'…',async()=>{const shot=await takePhoto();if(shot){S.m.files[b.dataset.k].push(shot.blob);addPreview('#pv-'+b.dataset.k,shot.blob)}}),
  fgal:b=>busy(b,'…',async()=>{for(const shot of await choosePhotos(true)){S.m.files[b.dataset.k].push(shot.blob);addPreview('#pv-'+b.dataset.k,shot.blob)}}),
  kartecam:b=>karteScan('cam',!!b.dataset.g),kartegal:b=>karteScan('gal',!!b.dataset.g),
  auftragcam:()=>auftragScan('cam'),auftraggal:()=>auftragScan('gal'),asave:b=>busy(b,'Speichere',auftragSave),
  ajph:b=>busy(b,'Foto',async()=>{const shots=b.dataset.g?await choosePhotos(true):[await takePhoto()].filter(Boolean);if(!shots.length)return;const l=b.dataset.l;for(const sh of shots)(S.m.jph=S.m.jph||[]).push({blob:sh.blob,label:l,url:URL.createObjectURL(sh.blob)});const el=$(b.dataset.t||'#jphFelge');if(el)el.innerHTML=jphThumbs(l);toast('Foto wird mit dem Auftrag gespeichert')}),
  akeep:b=>{S.m.keep=!S.m.keep;b.innerHTML=S.m.keep?'✓ Foto wird in der Akte gespeichert (nochmal tippen = nicht speichern)':ic('cam')+'Foto speichern'},
  adone:b=>busy(b,'…',()=>tDone(b.dataset.id)),tdone:b=>busy(b,'…',()=>tDone(b.dataset.id)),tstart:b=>busy(b,'…',async()=>{await tStart(b.dataset.id,true);dwTimerUpd()}),tdrive:b=>busy(b,'…',async()=>{await tDrive(b.dataset.id);dwTimerUpd()}),
  reopen:b=>busy(b,'…',()=>reopen(b.dataset.id)),
  tpause:b=>busy(b,'…',async()=>{const x=D.visits.find(y=>y.id===b.dataset.id);await upd('visits',x.id,{times:closeSegs(x)});dwTimerUpd();toast('Pause – Zeit angehalten')}),
  daysave:()=>{const h=[...document.querySelectorAll('#view input[name=dayh]:checked')].map(i=>i.value);LS.set('wa-day',{date:today(),helpers:h});render();toast(h.length?'Heute mit '+h.join(', '):'Heute allein')},
  dayalone:()=>{LS.set('wa-day',{date:today(),helpers:[]});render()},dayedit:()=>{LS.set('wa-day',null);render()},
  tadd:()=>{const nm=$('#tName').value.trim();if(!nm)return;if(n(nm)===n(meName())||team().some(t=>n(t.name)===n(nm)))return toast('Diesen Namen gibt es schon.',true);setTeam([...team(),{name:nm,color:freeColor()}]);render();toast(nm+' hinzugefügt')},
  tdel:b=>{const nm=b.dataset.n;ask(nm+' aus dem Team entfernen? Seine Einträge bleiben erhalten.','Entfernen',async()=>{setTeam(team().filter(t=>t.name!==nm));schedule()})},
  tcol:b=>{const nm=b.dataset.n;const nx=c=>PAL[(PAL.indexOf(c)+1)%PAL.length];if(!nm)LS.set('wa-mycolor',nx(colorOf(meName())));else setTeam(team().map(t=>t.name===nm?{...t,color:nx(t.color)}:t));render()},
  synccol:b=>{S.m.color=b.dataset.c;document.querySelectorAll('[data-act=synccol]').forEach(x=>x.classList.toggle('on',x.dataset.c===S.m.color))},
  syncgo:b=>busy(b,'Gleiche ab',syncGo),
  tirelabel:b=>tireScan(b.dataset.id),tsave:b=>busy(b,'Speichere',tireSave),
  alabel:b=>busy(b,'Lese',async()=>{let shot;shot=await takePhoto();if(!shot)return;const r=await readLabel(shot);const f=$('#af');if(!f)return;const o=r.o;
    const txt=[tireLine(o),tireName(o)].filter(Boolean).join(' ');if(!txt)return toast('Auf dem Aufkleber wurde nichts erkannt.',true);
    f.elements.spec.value=txt;f.elements.spec.classList.add('ai');const jn=f.querySelector('input[name=job][value=neu]'),jv=f.querySelector('input[name=job][value=vorb]');if(jn&&!jn.checked&&!jv?.checked)jn.checked=true;ajobUpd();S.m.label=o;toast('Reifendaten vom Aufkleber eingetragen – bitte prüfen.')}),
  ob1:()=>{const f=$('#obFirst').value.trim(),l=$('#obLast').value.trim();if(!f)return toast('Bitte deinen Vornamen eintragen.',true);const u=me()||{};LS.set('wa-user',{...u,first:f,last:l,dev:u.dev||newId()});S.ob=2;render()},
  obmode:b=>{S.obMods=b.dataset.m==='tire'?{...TIRE}:{...FULL};render()},obback:()=>{S.ob=1;render()},
  obdone:b=>busy(b,'…',async()=>{const u=me();u.mods=S.obMods||{...FULL};u.done=true;LS.set('wa-user',u);const nm=meName();
    for(const c of COLS)for(const d of [...D[c]])if(!d.createdBy){const data={...d,createdBy:nm};delete data.id;await idbWrite('docs',st=>st.put({col:c,id:d.id,data}));applyLocal(c,d.id,data)}
    S.greet=`Willkommen, ${u.first}!`;kiCheck();location.hash='start';render()}),
  pmode:b=>{const m=b.dataset.m==='tire'?TIRE:FULL;$('#pMods').querySelectorAll('input').forEach(i=>i.checked=m[i.value])},
  psave:()=>{const f=$('#pFirst').value.trim();if(!f)return toast('Bitte einen Vornamen eintragen.',true);const u=me()||{};const mods={};$('#pMods').querySelectorAll('input').forEach(i=>mods[i.value]=i.checked);
    LS.set('wa-user',{...u,first:f,last:$('#pLast').value.trim(),mods,done:true,dev:u.dev||newId()});S.greet=null;kiCheck();render();toast('Profil gespeichert')},
  syncsend:b=>busy(b,'Erstelle Datei',syncSend),
  auftragnew:b=>auftragForm({plate:b.dataset.id?veh(b.dataset.id)?.plate||'':''}),
  dwopen:b=>orderMenu(b.dataset.id),dwdone:b=>{if(!(['done','repdone'].includes(S.m?.type)&&S.m.id===b.dataset.id))doneForm(b.dataset.id)},dwinfo:b=>{if(S.m?.type!=='info'||S.m.id!==b.dataset.id)busy(b,'Öffne',()=>showInfo(b.dataset.id))},dwedit:b=>{const x=D.visits.find(y=>y.id===b.dataset.id);isRep(x?.order)?repForm({},b.dataset.id):auftragForm({},b.dataset.id)},dwsave:b=>busy(b,'Speichere',()=>doneSave(false)),dwfinish:b=>busy(b,'Speichere',()=>doneSave(true)),
  dwscan:b=>busy(b,'Lese',async()=>{const shot=await takePhoto();if(!shot)return;const r=await readAuftrag(shot);const o=r.o||{};const f=$('#dw');if(!f)return;let c=0;
    for(const [k] of ARB)if(o.arb?.[k]){const i=f.querySelector(`input[name=arb][value=${k}]`);if(i&&!i.checked){i.checked=true;i.closest('label').classList.add('ai');c++}}
    for(const [k,val] of [['druckVA',o.druckVA],['druckHA',o.druckHA],['km',o.km],['monteur',o.monteur]])if(val!=null&&val!==''&&!f.elements[k].value){f.elements[k].value=String(val).replace(k.startsWith('druck')?'.':'§',',');f.elements[k].classList.add('ai');c++}
    toast(c?c+' Angaben vom Zettel übernommen – bitte prüfen.':r.src==='none'?ocrNA().replace(/&[a-z]+;/g,''):'Nichts erkannt. Häkchen liest nur die KI sicher.',!c)}),
  dwphoto:b=>busy(b,'Foto',async()=>{const shots=b.dataset.g?await choosePhotos(true):[await takePhoto()].filter(Boolean);if(!shots.length)return;const x=D.visits.find(y=>y.id===b.dataset.id);const add=[];for(const sh of shots)add.push({id:await upload(sh.blob),kind:'foto',label:b.dataset.l||'Arbeitsfoto',date:today()});
    await upd('visits',x.id,{photos:[...(x.photos||[]),...add]});const ph=(D.visits.find(y=>y.id===x.id).photos||[]).filter(p=>p.label!=='Arbeitsauftrag');
    const el=$('#dwPh');if(el){el.innerHTML=ph.map(phThumb).join('');hydrate()}
    const bb=$('#dwPhB');if(bb)bb.innerHTML=phBtns(D.visits.find(y=>y.id===x.id),ph);toast(add.length>1?add.length+' Fotos gespeichert':'Foto gespeichert')}),
  dwshare:b=>busy(b,'Teile',async()=>{const x=D.visits.find(y=>y.id===b.dataset.id);const v=veh(x.vehicleId);await shareFiles((x.photos||[]).filter(p=>p.label!=='Arbeitsauftrag').map(p=>p.id),`${v?.plate||''} ${fd(x.date)}`)}),
  design:b=>{const k=b.dataset.k==='m'?'m':'klassisch';LS.set('wa-design',k);document.documentElement.dataset.design=k;render()},
  endnew:b=>{const f=b.parentElement.parentElement.querySelector('.fend');if(f){f.hidden=!f.hidden;if(!f.hidden)f.querySelector('[data-f=t]').focus()}},endset:b=>busy(b,'Speichere',async()=>{const f=b.closest('.fend');const dd=f.querySelector('[data-f=d]').value,t=f.querySelector('[data-f=t]').value;if(!dd||!t)throw new Error('Bitte Datum und Uhrzeit eintragen.');const id=b.dataset.id;const inOm=S.m?.type==='omenu';await setEnd(id,atIso(dd,t));if(inOm)orderMenu(id);else timesRedraw(id)}),
  begnew:b=>{const f=b.parentElement.parentElement.querySelector('.fbeg');f.hidden=!f.hidden},begset:b=>busy(b,'Speichere',async()=>{const x=D.visits.find(y=>y.id===b.dataset.id);const t=b.dataset.t||b.closest('.fbeg').querySelector('[data-f=t]').value;if(!t)throw new Error('Bitte eine Uhrzeit eintragen.');await setBegin(x.id,atIso(dayOfIso(x.times[0].s),t))}),
  tnot:b=>busy(b,'…',async()=>{await upd('visits',b.dataset.id,{times:[]});orderMenu(b.dataset.id);toast('Uhr angehalten – noch nicht angefangen')}),
  fnew:b=>{const f=b.parentElement.querySelector('.fnt');f.hidden=!f.hidden;if(!f.hidden)f.scrollIntoView?.({block:'center'})},fadd:b=>busy(b,'Speichere',()=>fahrtAdd(b)),
  fdel:b=>{if(b.dataset.ok!=='1'){b.dataset.ok='1';b.classList.add('sure');b.textContent='Löschen?';return}return busy(b,'…',async()=>{const x=D.visits.find(y=>y.id===b.dataset.id);await upd('visits',x.id,{times:delFahrt(x.times,b.dataset.s)});timesRedraw(x.id);toast(fahrtName(x)+' gelöscht')})},
  geohome:b=>busy(b,'Messe Standort …',geoHome),geotoggle:()=>{const g=GEO();LS.set('wa-geo',{...g,on:!g.on});GS.err=null;GS.tries=0;render()},geoset:()=>plug('BackgroundGeolocation')?.openSettings?.(),
  geoyes:b=>busy(b,'…',async()=>{const x=D.visits.find(y=>y.id===b.dataset.id);await upd('visits',x.id,{times:x.times.map(t=>t.s===b.dataset.s&&t.k==='fahrt'?{...t,auto:'ja'}:t)});toast(fahrtName(x)+' übernommen')}),
  geono:b=>busy(b,'…',async()=>{const x=D.visits.find(y=>y.id===b.dataset.id);await upd('visits',x.id,{times:delFahrt(x.times,b.dataset.s)});toast('Entfernt – zählt als Werkstattzeit')}),
  hometab:b=>{if(b.dataset.t==='helfen')return helpForm(helpRuns()[0]?.id||null);const h=HOME.find(x=>x[0]===b.dataset.t);location.hash=h?h[1]:'start'},
  hdall:()=>{S.hd='';render()},
  mfopen:b=>{S.m={type:'mf',k:b.dataset.k};mfDraw()},
  mfpick:()=>{const i=document.createElement('input');i.type='file';i.accept='image/*';i.onchange=async()=>{const f=i.files?.[0];if(!f||S.m?.type!=='mf')return;try{await mfTake(f)}catch(e){toast(e.message,true)}};i.click()},
  mfdir:b=>{S.m.r=b.dataset.k==='r';mfDraw()},mfweg:()=>{S.m.weg=S.m.weg===false?undefined:false;S.m.lx=0;mfRun()},
  mflicht:(b,e)=>{const q=b.querySelector('img').getBoundingClientRect();if(!q.width)return;const c=v=>Math.max(1,Math.min(99,Math.round(v*100)));S.m.lx=c((e.clientX-q.left)/q.width);S.m.ly=c((e.clientY-q.top)/q.height);mfDraw()},
  mfsave:b=>busy(b,'Speichere',async()=>{need();const m=S.m,key=`marke-${m.k}-${m.r?'r':'l'}-${m.lx||0}-${m.ly||0}`,alt=(await idbKeys('files')).filter(x=>String(x).startsWith(`marke-${m.k}-`));
    try{await idbWrite('files',st=>{alt.forEach(x=>st.delete(x));st.put(m.blob,key)})}catch(e){throw memErr(e)}delete MFOTO[m.k];await garageLoad();S.autoT=Date.now();closeM();render();toast('Foto für '+mName(m.k)+' gespeichert')}),
  mfdel:()=>{const k=S.m.k;ask('Foto für '+mName(k)+' entfernen?','Entfernen',async()=>{const f=MFOTO[k];if(f){await idbWrite('files',st=>st.delete(f.key));URL.revokeObjectURL(f.url);delete MFOTO[k]}render()})},
  autoplay:()=>{const v=D.vehicles.find(x=>x.id===S.autoId),el=$('.garage');if(v&&el){S.autoT=Date.now();el.outerHTML=autoBild(v)}},
  goback:()=>{let prev=S.hist.pop();while(prev&&prev===(location.hash||'#start'))prev=S.hist.pop();S.goingBack=true;const tgt=prev||'#start';if(tgt===(location.hash||'#start')){S.goingBack=false;render()}else location.hash=tgt},
  glasnew:()=>repForm({glas:true,plate:''}),hintedit:b=>hintForm(b.dataset.id),hintsave:b=>busy(b,'Speichere',hintSave),
  hintnew:b=>{const x=b.dataset.x&&ordOf(b.dataset.x);const v=x&&veh(x.vehicleId);hintForm(null,{area:b.dataset.a,make:v?.make||'',model:v?.model||'',back:b.closest('#oi')?x.id:null})},
  hintdel:b=>{const id=b.dataset.id;ask('Diesen Hinweis löschen?','Löschen',async()=>{await del('hints',id);toast('Hinweis gelöscht')})},
  repnew:b=>repForm({plate:b.dataset.id?veh(b.dataset.id)?.plate||'':''}),rsave:b=>busy(b,'Speichere',()=>repSave()),rsavedone:b=>busy(b,'Speichere',()=>repSave(true)),quicknew:b=>repForm({quick:true,plate:b.dataset.id?veh(b.dataset.id)?.plate||'':''}),rdsave:b=>busy(b,'Speichere',()=>repDoneSave(false)),rdfinish:b=>busy(b,'Speichere',()=>repDoneSave(true)),
  voiceopen:()=>voiceOpen(),vmic:b=>voiceToggle().catch(e=>{toast(e.message,true);vBtn()}),
  dvmic:b=>{const ta=$('#dvText');if(ta)ta.hidden=false;voiceToggle('#dvText',dvApply,dvBtn,dvApply).catch(e=>{toast(e.message,true);dvBtn()})},vtake:b=>busy(b,'…',voiceTake),
  nanotest:b=>busy(b,'Prüfe',async()=>{const st=await nanoCheck(true);if(st==='ok'){const r=await nanoJSON('Antworte nur mit JSON: {"ok": true}');toast(r?.ok?'Handy-KI funktioniert.':'Handy-KI antwortet nicht richtig'+(S.nanoErr?': '+S.nanoErr:'.'),!r?.ok)}else toast(st==='loading'?'Die Handy-KI wird gerade vom Handy geladen – später nochmal prüfen.':'Die Handy-KI ist auf diesem Gerät nicht verfügbar.',st!=='loading');render()}),
  oqa:b=>busy(b,'…',()=>oqAnswer(b.dataset.id,b.dataset.k,b.dataset.v)),oqall:()=>oqModal(),
  oqin:b=>busy(b,'…',()=>{const i=document.querySelector(`[data-oqin="${b.dataset.id}|${b.dataset.k}"]`);return oqAnswer(b.dataset.id,b.dataset.k,i?.value)}),
  xnew:()=>xForm(null),xedit:b=>D.extra.find(y=>y.id===b.dataset.id)?.kind===HELP?helpForm(b.dataset.id):xForm(b.dataset.id),helpnew:b=>{const h=helpRuns()[0];helpForm(h?.id||null,b.dataset.w?[b.dataset.w]:null)},helpgo:b=>busy(b,'Starte',()=>helpSave('go')),helpfin:b=>busy(b,'Speichere',()=>helpSave('fin')),helpsave:b=>busy(b,'Speichere',()=>helpSave('')),helpstop:b=>busy(b,'…',async()=>{const x=D.extra.find(y=>y.id===b.dataset.id);if(!x?.run)return;const e=helpEnd(x);await upd('extra',x.id,e);toast(helpTitle(x)+' – '+fdur(xMin({...x,...e})*6e4));schedule()}),xsave:b=>busy(b,'Speichere',xSave),
  xkind:b=>{const f=$('#xf');if(!f)return;const on=b.classList.contains('on');f.querySelectorAll('[data-act=xkind]').forEach(c=>c.classList.remove('on'));if(!on)b.classList.add('on');f.elements.kind.value=on?'':b.dataset.k;
    const t=f.elements.title;if(!on&&!t.value&&b.dataset.k.startsWith('Schulung')){t.value='Schulung vom Chef';t.select()}},
  xphoto:b=>busy(b,'Foto',()=>xAddPhotos(false)),xgal:b=>busy(b,'Lade',()=>xAddPhotos(true)),
  xphdel:b=>{const m=S.m;if(m?.type!=='xedit')return;m.photos.splice(Number(b.dataset.k),1);xPhRender()},
  xcancel:b=>busy(b,'…',async()=>{const m=S.m;if(m?.added?.length)await removeFiles(m.added);closeM()}),
  xdel:b=>{const id=b.dataset.id;ask('Diese Arbeit löschen?','Löschen',async()=>{const x=D.extra.find(y=>y.id===id);await removeFiles(x?.photos||[]);await del('extra',id);schedule()})},
  wnew:()=>wissenForm(null),wopen:b=>wissenOpen(b.dataset.id),wedit:b=>wissenForm(b.dataset.id),wsave:b=>busy(b,'Speichere',wissenSave),
  wcancel:b=>busy(b,'…',async()=>{const m=S.m;if(m?.added?.length)await removeFiles(m.added);closeM()}),
  wdel:b=>{const id=b.dataset.id;ask('Diesen Eintrag mit allen Fotos löschen?','Löschen',async()=>{const x=D.wissen.find(y=>y.id===id);await removeFiles((x?.steps||[]).flatMap(s=>s.photos||[]));await del('wissen',id);schedule()})},
  wstepadd:()=>{wStepsSync();S.m.steps.push({text:'',photos:[]});wStepsRender();const t=[...document.querySelectorAll('#wSteps textarea')].pop();t?.focus()},
  wstepdel:b=>{wStepsSync();const i=Number(b.dataset.i);S.m.steps.splice(i,1);if(!S.m.steps.length)S.m.steps.push({text:'',photos:[]});wStepsRender()},
  wstepup:b=>{wStepsSync();const i=Number(b.dataset.i),st=S.m.steps;[st[i-1],st[i]]=[st[i],st[i-1]];wStepsRender()},
  wphdel:b=>{wStepsSync();S.m.steps[Number(b.dataset.i)].photos.splice(Number(b.dataset.k),1);wStepsRender()},
  wphoto2:b=>busy(b,'Foto',()=>wAddPhotos(Number(b.dataset.i),false)),wgal:b=>busy(b,'Lade',()=>wAddPhotos(Number(b.dataset.i),true)),
  wphoto:b=>{const back=b.dataset.back;modal('Foto',`<img data-ph="${esc(b.dataset.id)}" alt="" style="width:100%;border-radius:8px"><div class="row" style="margin-top:10px">${back?`<button class="btn pri" data-act="wopen" data-id="${esc(back)}">Zurück</button>`:''}<button class="btn" data-act="close">Schließen</button></div>`);hydrate()},
  dayset:b=>{const v=b.dataset.n;LS.set('wa-day',{date:today(),helpers:v?[v]:[]});render();toast(v?'Heute hilft dir '+v:'Heute allein')},
  clkstart:b=>busy(b,'…',()=>clockEvent('start')),clkpause:b=>busy(b,'…',()=>clockEvent('pause')),clkweiter:b=>busy(b,'…',()=>clockEvent('weiter')),
  clkende:b=>{ask('Feierabend stempeln?','Feierabend',()=>clockEvent('ende'))},clkday:b=>clockDay(b.dataset.id),clkweek:b=>{const k=b.dataset.id,o=S.wkO||[];S.wkO=o.includes(k)?o.filter(x=>x!==k):[...o,k];render()},clkedit:b=>clockEdit(b.dataset.id),clksave:b=>busy(b,'Speichere',clockSave),
  notenew:b=>noteForm(b.dataset.id),noteedit:b=>noteForm(null,b.dataset.id),
  ncam:b=>busy(b,'…',async()=>{const shot=await takePhoto();if(shot){S.m.files.push(shot.blob);addPreview('#npv',shot.blob)}}),
  ngal:b=>busy(b,'…',async()=>{for(const shot of await choosePhotos(true)){S.m.files.push(shot.blob);addPreview('#npv',shot.blob)}}),
  notesave:b=>busy(b,'Speichere',async()=>{const m=S.m;const text=$('#nText').value.trim();if(!text&&!m.files.length&&!m.keep.length)throw new Error('Bitte Text eingeben oder ein Foto aufnehmen.');
    const old=m.nid?clean(D.notes.find(x=>x.id===m.nid)):{};const photos=[...m.keep];for(const bl of m.files)photos.push({id:await upload(bl),kind:'foto',date:today()});
    await put('notes',m.nid||newId(),{...old,vehicleId:m.vid,text,photos,date:old.date||today(),done:!!old.done,createdAt:old.createdAt||now(),updatedAt:now()});
    const v=veh(m.vid);await upd('vehicles',v.id,{updatedAt:now()});closeM();toast('Bemerkung gespeichert')}),
  notedone:b=>busy(b,'…',async()=>{await upd('notes',b.dataset.id,{done:true,doneAt:today()});toast('Als erledigt markiert')}),
  notedel:b=>{const x=D.notes.find(y=>y.id===b.dataset.id);ask('Diese Bemerkung mit ihren Fotos löschen?','Löschen',async()=>{await removeFiles((x.photos||[]).map(p=>p.id));await del('notes',x.id)})},
  pcam:b=>busy(b,'…',async()=>{const shot=await takePhoto();if(!shot)return;const v=veh(b.dataset.id);const id=await upload(shot.blob);await upd('vehicles',v.id,{photos:[...(v.photos||[]),{id,kind:'foto',date:today()}],updatedAt:now()});toast('Foto gespeichert')}),
  pgal:b=>busy(b,'…',async()=>{const shots=await choosePhotos(true);if(!shots.length)return;const v=veh(b.dataset.id);const add=[];for(const sh of shots)add.push({id:await upload(sh.blob),kind:'foto',date:today()});await upd('vehicles',v.id,{photos:[...(v.photos||[]),...add],updatedAt:now()});toast(`${add.length} Foto(s) gespeichert`)}),
  backup:b=>busy(b,'Erstelle Sicherung',async()=>{if(!window.JSZip)throw new Error('Sicherungs-Baustein fehlt.');const zip=new JSZip();zip.file('daten.json',JSON.stringify({app:'Werkstatt-Akte',version:APPV,erstellt:now(),werkstatt:S.wname,daten:D}));
    const keys=await idbKeys('files');const ff=zip.folder('fotos');for(const k of keys){const bl=await idbGet('files',k);if(bl&&bl.arrayBuffer)ff.file(String(k),Uint8Array.from(new Uint8Array(await bl.arrayBuffer())))}
    const blob=await zip.generateAsync({type:'blob',compression:'STORE'});const name=`kleinwerk-sicherung-${today()}.zip`;
    try{await saveFile(name,blob)}catch(e){if(!isCancel(e))throw new Error('Sicherung konnte nicht gespeichert werden: '+(e?.message||e))}LS.set('wa-lastbackup',Date.now());render();toast(`Sicherung erstellt (${D.vehicles.length} Fahrzeuge, ${keys.length} Fotos)`)}),
};
const CHG={landpick:el=>{el.closest('#landRow').querySelectorAll('label').forEach(l=>l.classList.toggle('on',l.contains(el)))},mixtog:el=>{$('#jbMix').hidden=!el.checked},zuspick:el=>{el.closest('label').classList.toggle('on',el.checked)},fzpick:el=>{el.closest('#fzRow').querySelectorAll('label').forEach(l=>l.classList.toggle('on',l.contains(el)))},hdset:el=>{S.hd=el.value;render()},
  rcat:el=>{el.closest('label').classList.toggle('on',el.checked)},
  nanotog:el=>{LS.set('wa-nano',el.checked);S.nanoSt=null;nanoCheck(true).then(render)},
  ajob:()=>ajobUpd(),
  afelge:()=>{const f=$('#af');if(!f)return;const br=BROUGHT.includes(f.elements.art.value);$('#felgeBox').style.display=br?'':'none';const on=br&&f.elements.felge.checked;$('#felgeHint').style.display=on?'':'none';
    if(on){const w=f.querySelector('input[name=arb][value=wuchten]');if(w&&!w.checked){w.checked=true;w.closest('label')?.classList.add('ai')}}},
  obmod:()=>{const m={};document.querySelectorAll('#view input[name=mod]').forEach(i=>m[i.value]=i.checked);S.obMods=m;render()},
  syncin:el=>syncIn(el),
  restore:async el=>{const f=el.files?.[0];el.value='';if(!f)return;try{if(!window.JSZip)throw new Error('Sicherungs-Baustein fehlt.');const zip=await JSZip.loadAsync(f);const dj=zip.file('daten.json');if(!dj)throw new Error('Das ist keine Sicherung der Werkstatt-Akte.');const j=JSON.parse(await dj.async('string'));if(j.app!=='Werkstatt-Akte'||!j.daten)throw new Error('Das ist keine Sicherung der Werkstatt-Akte.');
    const cnt=(j.daten.vehicles||[]).length;ask(`Sicherung vom ${fd(j.erstellt)} mit ${cnt} Fahrzeugen einspielen? Gleiche Einträge werden überschrieben, alles andere bleibt erhalten.`,'Einspielen',async()=>{
      const files=Object.keys(zip.files).filter(p=>p.startsWith('fotos/')&&!zip.files[p].dir);for(const p of files){const bl=await zip.file(p).async('blob');const id=p.slice(6);await idbWrite('files',st=>st.put(new Blob([bl],{type:'image/jpeg'}),id))}
      for(const c of COLS)for(const d of (j.daten[c]||[])){if(!d||!d.id)continue;const data={...d};delete data.id;await idbWrite('docs',st=>st.put({col:c,id:String(d.id),data}));applyLocal(c,String(d.id),data)}
      if(j.werkstatt&&!S.wname){S.wname=j.werkstatt;LS.set('wa-name',S.wname)}await garageLoad();toast(`Sicherung eingespielt: ${cnt} Fahrzeuge, ${files.length} Fotos`);schedule()})}
    catch(e){toast(e.message||'Sicherung nicht lesbar.',true)}},
  pickveh:el=>{S.cur=el.value||null;el.blur();render()},
  runveh:el=>{S.m.vid=el.value;S.m.km=undefined;drawRun()},
  tcat:el=>{S.tcat=el.value;$('#tlist').innerHTML=tlist()},
  clval:el=>{S.m.items[+el.dataset.i].val=el.checked;drawCl()},
};
const INP={
  vtext:()=>{vPrev();vBtn()},dvtext:()=>{dvApply();dvBtn()},
  wq:el=>{S.wq=el.value;const p=el.selectionStart;render();const e2=$('#wq');if(e2){e2.focus();try{e2.setSelectionRange(p,p)}catch(e){}}},
  aplate:el=>{$('#aMatch').innerHTML=aMatch(el.value);const v=veh(pk(el.value));const r=v&&$('#fzRow')?.querySelector(`input[value="${v.fzart||'PKW'}"]`);if(r&&!r.checked){r.checked=true;CHG.fzpick(r)}const la=$('#landAuto');if(la)la.textContent='Automatisch ('+(isNL(el.value)?'NL':isPL(el.value)?'PL':'D')+')';if(v&&['D','NL','PL'].includes(v.land)){const lr=$('#landRow')?.querySelector(`input[value="${v.land}"]`);if(lr&&!lr.checked){lr.checked=true;CHG.landpick(lr)}}
    const f=$('#rf');if(S.m?.glas&&f){for(const k of ['make','model']){const e=f.elements[k];if(v?.[k]){e.value=v[k];e.dataset.auto=1}else if(e.dataset.auto){e.value='';delete e.dataset.auto}}glasHints()}},
  glcar:el=>{delete el.dataset.auto;glasHints()},
  plate:el=>{if(!S.cap)S.cap={plate:'',state:'manuell'};S.cap.plate=el.value;$('#plMatch').innerHTML=matchHTML()},
  flt:el=>{S.flt=el.value;$('#flist').innerHTML=flist()},sq:el=>{S.q=el.value;$('#sres').innerHTML=sres()},tflt:el=>{S.tflt=el.value;$('#tlist').innerHTML=tlist()},
  runval:el=>{S.m.items[+el.dataset.i].v=el.value},runkm:el=>{S.m.km=el.value},
  clname:el=>{S.m.name=el.value},cli:el=>{S.m.items[+el.dataset.i][el.dataset.k]=el.value},
};
document.addEventListener('click',e=>{const g=e.target.closest('[data-gotab]');if(g){S.tab=g.dataset.gotab;if(g.getAttribute('href')==='#'+location.hash.slice(1))schedule()}
  const el=e.target.closest('[data-act]');if(!el)return;const f=ACT[el.dataset.act];if(f){e.preventDefault();try{f(el,e)}catch(err){toast(err.message,true)}}});
document.addEventListener('change',e=>{const el=e.target.closest('[data-chg]');if(el&&CHG[el.dataset.chg])CHG[el.dataset.chg](el,e)});
document.addEventListener('input',e=>{const el=e.target.closest('[data-inp]');if(el&&INP[el.dataset.inp])INP[el.dataset.inp](el,e)});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){const el=e.target.closest('[data-enter]');if(el){e.preventDefault();ACT[el.dataset.enter]?.(el,e)}if(e.target.id==='aiq'){e.preventDefault();ACT.aisend()}}if(e.key==='Escape'&&!$('#modal').hidden)closeM()});
$('#view').addEventListener('focusout',()=>setTimeout(()=>{if(S.dirty)schedule()},60));
S.hist=[];S.lastHash=location.hash||'#start';
window.addEventListener('hashchange',()=>{const h=location.hash||'#start';if(S.goingBack)S.goingBack=false;else if(S.lastHash&&S.lastHash!==h){S.hist.push(S.lastHash);if(S.hist.length>50)S.hist.shift()}S.lastHash=h;render();window.scrollTo(0,0)});

/* ---------- Start ---------- */
/* ---------- Fahrzeugschein in 3 Fotos: linke, mittlere, rechte Seite ---------- */
const SW_SIDES=['Linke Seite','Mittlere Seite','Rechte Seite'];
function swHTML(){const w=S.sw;if(!w)return '';const cur=w.shots.findIndex(x=>!x);const n2=w.shots.filter(Boolean).length;
  return `<div class="stack-v" style="gap:10px"><div class="small"><b>Fahrzeugschein in 3 Fotos.</b> <span class="mute">Nacheinander linke, mittlere und rechte Seite fotografieren – jeweils gerade, scharf und formatfüllend. Danach liest die App alles selbst aus.</span></div>
  ${SW_SIDES.map((t,k)=>{const sh=w.shots[k];const on=k===cur;return `<div class="c2 row between" style="${on?'border-color:var(--m1);box-shadow:0 0 0 1px var(--m1)':sh?'':'opacity:.55'}"><div class="row" style="flex-wrap:nowrap">${sh?`<img src="${w.urls[k]}" alt="" style="width:68px;height:46px;object-fit:cover;border-radius:4px">`:`<b class="ordt">${k+1}</b>`}<b>${t}</b>${sh?' <span class="badge b-ok">✓</span>':''}</div>
    <div class="row">${on?`<button type="button" class="btn sm pri" data-act="swshot" data-i="${k}">${ic('cam')}${t} fotografieren</button><button type="button" class="btn sm ghost" data-act="swgal" data-i="${k}">Galerie</button>`:sh?`<button type="button" class="btn sm ghost" data-act="swshot" data-i="${k}">Neu</button>`:''}</div></div>`}).join('')}
  <div class="row"><button type="button" class="btn${cur<0?' pri':''}" data-act="swgo"${n2?'':' disabled'}>${cur<0?'Auslesen':`Mit ${n2} von 3 Seiten auslesen`}</button><button type="button" class="btn ghost" data-act="swcancel">Abbrechen</button></div></div>`}
function swRender(){if(!S.sw)return;if(S.sw.target==='cap')render();else{const el=$('#scanMsg');if(el)el.innerHTML=swHTML()}}
async function stitch(blobs){if(blobs.length===1)return blobs[0];try{const im=[];for(const b of blobs)im.push(await createImageBitmap(b));const H=Math.min(1600,...im.map(i=>i.height));const ws=im.map(i=>Math.round(i.width*H/i.height));
  const c=document.createElement('canvas');c.width=ws.reduce((a,b)=>a+b,0);c.height=H;const g=c.getContext('2d');let x=0;im.forEach((i,k)=>{g.drawImage(i,x,0,ws[k],H);x+=ws[k]});return await new Promise(r=>c.toBlob(b=>r(b||blobs[0]),'image/jpeg',.85))}catch(e){return blobs[0]}}
async function swTake(i,gal){const w=S.sw;if(!w)return;const shot=gal?(await choosePhotos(false))[0]:await takePhoto();if(!shot||S.sw!==w)return;
  w.shots[i]=shot;if(w.urls[i])URL.revokeObjectURL(w.urls[i]);w.urls[i]=URL.createObjectURL(shot.blob);swRender();if(w.shots.every(Boolean))await swGo()}
async function swGo(){const w=S.sw;if(!w)return;const shots=w.shots.filter(Boolean);if(!shots.length)return;S.sw=null;const blob=await stitch(shots.map(s=>s.blob));
  if(w.target==='cap'){S.cap={url:URL.createObjectURL(blob),blob,plate:'',state:'lesen',kind:'schein'};render();
    try{const o=await readSchein(shots);if(!S.cap)return;S.cap.schein=o;
      if(!o.plate&&!o.vin&&!o.make){S.cap.state='fehler';S.cap.err='Im Fahrzeugschein wurde nichts erkannt. Seiten gerade, scharf, ohne Spiegelung und formatfüllend aufnehmen.'}
      else Object.assign(S.cap,{state:'fertig',plate:o.plate||'',conf:o.src,make:o.make||'',model:o.model||''})}
    catch(e){if(S.cap){S.cap.state='fehler';S.cap.err=(e.message||'Erkennung fehlgeschlagen.')+' Bitte Kennzeichen eintippen.'}}render()}
  else await scanApply(shots,blob)}

async function capture(btn,kind,src){let shot;try{shot=src==='gal'?(await choosePhotos(false))[0]:await takePhoto()}catch(e){return toast(e.message,true)}if(!shot)return;
  S.cap={url:URL.createObjectURL(shot.blob),blob:shot.blob,plate:'',state:'lesen',kind};render();
  try{if(kind==='schein'){const o=await readSchein(shot);if(!S.cap)return;S.cap.schein=o;
      if(!o.plate&&!o.vin&&!o.make){S.cap.state='fehler';S.cap.err='Im Fahrzeugschein wurde nichts erkannt. Foto gerade, scharf, ohne Spiegelung und formatfüllend aufnehmen.'}
      else Object.assign(S.cap,{state:'fertig',plate:o.plate||'',conf:o.src,make:o.make||'',model:o.model||''})}
    else if(S.sample&&S.imgOK){const r=await askJSON(`Lies das Kfz-Kennzeichen auf diesem Foto. Antworte ausschließlich mit JSON: {"kennzeichen": string oder null (deutsche Schreibweise wie "BOR-AB 123"; bei E- oder H-Kennzeichen den Buchstaben anhängen), "sicher": "hoch"|"mittel"|"niedrig", "hersteller": string oder null, "modell": string oder null}. Hersteller und Modell nur angeben, wenn am Fahrzeug eindeutig erkennbar (Emblem, Schriftzug), sonst null. Erfinde nichts. Ist kein Kennzeichen lesbar: "kennzeichen": null.`,{images:[shot.blob],modelTier:'quick'});
      if(!S.cap)return;if(!r.kennzeichen){S.cap.state='fehler';S.cap.err='Kein Kennzeichen erkannt – bitte näher heran fotografieren oder eintippen.'}else Object.assign(S.cap,{state:'fertig',plate:String(r.kennzeichen).toUpperCase(),conf:'KI, '+(r.sicher||'?'),make:r.hersteller||'',model:r.modell||''})}
    else{const t=await ocrText(shot);if(!S.cap)return;const p=t==null?null:pickPlate(t);
      if(!p){S.cap.state='fehler';S.cap.err=t==null?ocrNA().replace(/&[a-z]+;/g,'')+' – bitte Kennzeichen eintippen.':'Kein Kennzeichen erkannt. Tipp: Kennzeichen bildfüllend und gerade fotografieren – oder unten eintippen.'}
      else Object.assign(S.cap,{state:'fertig',plate:p,conf:'Texterkennung auf dem Handy'})}}
  catch(e){if(S.cap){S.cap.state='fehler';S.cap.err=(e.message||'Erkennung fehlgeschlagen.')+' Bitte Kennzeichen eintippen.'}}render()}
async function checkUpdate(manual){if(!manual&&!native())return;if(!navigator.onLine){if(manual)toast('Keine Internetverbindung.',true);return}
  if(!manual)modal('Kleinwerk',`<div class="row"><span class="spin"></span>Suche nach Updates …</div>`);
  const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),5000);
  try{const r=await fetch(`https://api.github.com/repos/${REPO}/releases/latest`,{signal:ctl.signal,headers:{Accept:'application/vnd.github+json'}});if(!r.ok)throw new Error('GitHub antwortet nicht ('+r.status+')');
    const j=await r.json();const code=Number(String(j.tag_name||'').split('.').pop())||0;const apk=(j.assets||[]).find(a=>/\.apk$/i.test(a.name));
    if(apk&&code>BUILD.code&&/^https:\/\//.test(apk.browser_download_url)){S.m={type:'update',url:apk.browser_download_url};
      modal('Update verfügbar',`<p>Neue Version <b>${esc(j.tag_name)}</b> ist da. Installiert ist ${esc(BUILD.name)}.</p>${(()=>{const t=String(j.body||'').split('\n').filter(l=>!/^(co-authored-by|claude-session)\s*:/i.test(l.trim())).join('\n').trim();return t?`<p class="mute small" style="white-space:pre-wrap">${esc(t.slice(0,600))}</p>`:''})()}<p class="small">Deine Daten und Fotos bleiben beim Update erhalten.</p><div class="row"><button class="btn pri" data-act="doupdate">Ja, updaten</button><button class="btn" data-act="close">Alte Version behalten</button></div>`)}
    else{if(!manual)closeM();else toast('Du hast die neueste Version ('+BUILD.name+').')}}
  catch(e){if(!manual)closeM();else toast('Update-Prüfung fehlgeschlagen: '+(e.name==='AbortError'?'Zeitüberschreitung':e.message),true)}finally{clearTimeout(t)}}
async function storageInfo(){const el=$('#stUse');if(!el)return;try{const e=await navigator.storage?.estimate?.();const nFiles=(await idbKeys('files')).length;el.textContent=`${nFiles} Fotos${e?.usage?', belegt ca. '+(e.usage/1048576).toFixed(0)+' MB':''}`}catch(x){el.textContent=''}}
async function init(){S.wname=LS.get('wa-name','');kiCheck();render();
  try{await idbOpen();const all=await idbAll('docs');for(const c of COLS)D[c]=[];for(const r of all)if(D[r.col])D[r.col].push({...r.data,id:r.id});S.dbState='ok';
    if(!LS.get('wa-seeded',false)&&!D.checklists.length){for(const c of DEFCL)await put('checklists',newId(),{...c,updatedAt:now()})}LS.set('wa-seeded',true);ensureTeam();await garageLoad();
    try{await navigator.storage?.persist?.()}catch(e){}}
  catch(e){S.dbState='fehler';S.dbErr=e?.message||String(e)}render();
  addEventListener('online',()=>{S.online=true;schedule()});addEventListener('offline',()=>{S.online=false;schedule()});
  checkUpdate(false);
}
init();
}
