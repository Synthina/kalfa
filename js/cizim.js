/* Çizim motoru. cizim("tava:sote") gibi bir tanımdan SVG üretir. Alan: 640 x 360. */
const K = {murekkep:'#2b0f1c', celik:'#8e9aa0', celikA:'#c3ccd0', celikK:'#5c676d', et:'#8f3b32', etK:'#4e211b', etP:'#d9776f',
  alev:'#e2451c', alevA:'#f9b233', su:'#8fc3d8', yag:'#eec04a', balik:'#e9ded6', yesil:'#6f9a3e', havuc:'#e8812c', sogan:'#f5e6cf',
  mantar:'#c9a57f', hamur:'#eccb8f', kabuk:'#b8712f', sos:'#8a3f1d', krem:'#fbf3df', beyaz:'#fffdf8', tahta:'#c18a55', pancar:'#8a1c4c'};

const tx = (x, y, s, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || 'start'}" font-size="${o.b || 22}" font-weight="${o.w || 500}" fill="${o.f || K.murekkep}">${s}</text>`;
const rc = (x, y, w, h, f, r = 0, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const ci = (x, y, r, f, e = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const el = (x, y, a, b, f, e = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`;
const pa = (d, f, e = '') => `<path d="${d}" fill="${f}" ${e}/>`;
const cz = (d, s, w = 3, e = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const isaret = (x1, y1, x2, y2, s, a = 'start') => cz(`M${x1} ${y1}L${x2} ${y2}`, K.murekkep, 2) + ci(x1, y1, 4, K.murekkep) + tx(x2 + (a === 'start' ? 8 : a === 'end' ? -8 : 0), y2 + (a === 'middle' ? (y2 > y1 ? 24 : -10) : 7), s, {a});
const ok = (x1, y1, x2, y2, c = K.alev) => { const t = Math.atan2(y2 - y1, x2 - x1), p = d => `${x2 + 14 * Math.cos(t + d)} ${y2 + 14 * Math.sin(t + d)}`; return cz(`M${x1} ${y1}L${x2} ${y2}M${p(2.6)}L${x2} ${y2}L${p(-2.6)}`, c, 5); };

function alevler(n, x0, x1, y) {
  let s = ''; const h = [0, 20, 32, 46][n], ad = n ? 9 : 0;
  for (let i = 0; i < ad; i++) { const x = x0 + (x1 - x0) * (i + .5) / ad, k = h * (i % 2 ? 1 : .8);
    s += pa(`M${x - 11} ${y}Q${x - 13} ${y - k * .5} ${x} ${y - k}Q${x + 13} ${y - k * .5} ${x + 11} ${y}Z`, K.alev) + pa(`M${x - 5} ${y}Q${x - 6} ${y - k * .3} ${x} ${y - k * .55}Q${x + 6} ${y - k * .3} ${x + 5} ${y}Z`, K.alevA); }
  return s + rc(x0 - 20, y, x1 - x0 + 40, 12, K.celikK, 5);
}
function besin(t, x, y, w = 70) { const h = w * .42;
  switch (t) {
    case 'et': return rc(x, y - h, w, h, K.et, h * .35) + rc(x, y - h * .28, w, h * .28, K.etK, h * .14) + rc(x + w * .1, y - h * .85, w * .6, h * .16, K.etP, 4);
    case 'incik': return rc(x - w * .22, y - h * .75, w * 1.4, h * .34, K.krem, 8) + el(x + w / 2, y - h * .7, w * .5, h * .72, K.et) + el(x + w * .4, y - h * .95, w * .25, h * .2, K.etP);
    case 'balik': return pa(`M${x} ${y}Q${x + w * .1} ${y - h} ${x + w * .6} ${y - h * .95}Q${x + w} ${y - h * .8} ${x + w} ${y}Z`, K.balik) + rc(x, y - 7, w, 7, '#76848b', 3) + cz(`M${x + w * .3} ${y - h * .8}L${x + w * .22} ${y - 10}M${x + w * .55} ${y - h * .85}L${x + w * .47} ${y - 10}M${x + w * .8} ${y - h * .75}L${x + w * .72} ${y - 10}`, '#cdbcb1', 2);
    case 'yumurta': return el(x + w / 2, y - h * .55, w * .5, h * .55, K.beyaz) + ci(x + w / 2, y - h * .6, h * .34, '#f4a51c');
    case 'mantar': return rc(x + w * .36, y - h * .6, w * .28, h * .6, K.krem, 5) + pa(`M${x} ${y - h * .45}Q${x + w / 2} ${y - h * 1.6} ${x + w} ${y - h * .45}Z`, K.mantar);
    case 'havuc': return rc(x, y - h * .62, w * .55, h * .62, K.havuc, 6) + rc(x + 4, y - h * .55, w * .3, 5, '#f6a75c', 2);
    case 'yesil': return rc(x, y - h * .38, w, h * .34, K.yesil, 8) + rc(x + 6, y - h * .34, w * .6, 4, '#9cc463', 2);
    case 'sogan': return cz(`M${x} ${y - 3}Q${x + w * .3} ${y - h} ${x + w * .6} ${y - 3}`, K.sogan, 8) + cz(`M${x + w * .3} ${y - 4}Q${x + w * .6} ${y - h * .8} ${x + w * .85} ${y - 4}`, '#e6cfa4', 7);
    case 'patates': return rc(x, y - h * .34, w, h * .34, '#f0c04d', 4) + rc(x, y - h * .34, w, 5, '#f9dc86', 3);
    case 'kemik': return rc(x + 8, y - h * .5, w - 16, h * .32, K.krem, 5) + [[x + 8, -.58], [x + 8, -.14], [x + w - 8, -.58], [x + w - 8, -.14]].map(([a, b]) => ci(a, y + h * b - 2, h * .22, K.krem)).join('');
    case 'pirinc': return Array.from({length: 22}, (_, i) => el(x + (i * 37 % w), y - 5 - (i * 23 % 24), 8, 3.4, K.beyaz, `transform="rotate(${i * 47 % 90 - 45} ${x + (i * 37 % w)} ${y - 5 - (i * 23 % 24)})"`)).join('');
    case 'sarimsak': return pa(`M${x + w * .3} ${y - h * .9}Q${x} ${y - h * .2} ${x + w * .2} ${y}H${x + w * .42}Q${x + w * .6} ${y - h * .2} ${x + w * .3} ${y - h * .9}`, K.krem);
    case 'tane': return Array.from({length: 18}, (_, i) => ci(x + (i * 31 % w), y - 5 - (i * 17 % 14), 4 + i % 3, ['#8a5a2c', '#b79a5b', '#5a3420', '#b7261c'][i % 4])).join('');
  } return ''; }

/* t: tava/tencere/derin, b: besin türü, n: adet, s: sıvı oranı, r: sıvı rengi, k: kabarcık, u: buhar, a: alev, e: etiketler */
const SAHNE = {
  isi: {t: 'tava', b: 'et', n: 1, w: 150, s: .12, r: K.yag, a: 3, u: 1, isi: 1},
  sote: {t: 'tava', b: 'mantar', n: 4, s: .08, r: K.yag, a: 3, u: 2, zipla: 1, e: [[200, 252, 150, 160, 'ince yağ filmi', 'end'], [500, 70, 520, 40, 'sıçrat', 'start']]},
  muhur: {t: 'tava', b: 'et', n: 1, w: 190, s: .08, r: K.yag, a: 3, u: 2, e: [[320, 252, 320, 80, '200-250 °C: kabuk oluşur', 'middle']]},
  deglaze: {t: 'tava', s: .35, r: '#9c2f3c', a: 2, u: 3, tortu: 1, dok: 1, e: [[240, 254, 150, 150, 'fond tabakası', 'end']]},
  terlet: {t: 'tava', b: 'sogan', n: 5, s: .08, r: K.yag, a: 1, u: 1, e: [[320, 245, 320, 90, 'renk yok, yalnızca saydam', 'middle']]},
  blans: {t: 'derin', b: 'yesil', n: 3, s: .8, r: K.su, k: 3, a: 3, u: 2, x: -120, buz: 1},
  pose: {t: 'derin', b: 'yumurta', n: 2, s: .78, r: K.su, k: 1, a: 1, u: 1, derece: '70-85 °C'},
  hasla: {t: 'derin', b: 'havuc', n: 4, s: .8, r: '#e2b565', k: 2, a: 1, u: 2, derece: '85-96 °C'},
  buhar: {t: 'derin', b: 'balik', n: 1, w: 170, s: .28, r: K.su, k: 3, a: 3, u: 1, kapak: 1, raf: 1, derece: '100 °C'},
  kizart: {t: 'derin', b: 'patates', n: 4, s: .58, r: K.yag, k: 3, a: 3, u: 1, derece: '160-190 °C'},
  braise: {t: 'derin', b: 'incik', n: 1, w: 170, s: .34, r: K.sos, k: 1, a: 1, kapak: 1, donus: 1, derece: '88-96 °C'},
  konfi: {t: 'derin', b: 'sarimsak', n: 5, s: .72, r: K.yag, k: 0, a: 1, derece: '80-95 °C'},
  arroser: {t: 'tava', b: 'et', n: 1, w: 170, s: .16, r: '#e0a43a', a: 2, u: 1, kasik: 1, e: [[200, 250, 190, 120, 'köpüren tereyağı', 'middle']]},
  glase: {t: 'tava', b: 'havuc', n: 5, s: .14, r: '#f0b24a', a: 2, u: 1, parlak: 1, kagit: 1, e: [[400, 200, 400, 90, 'kâğıt kapak', 'middle']]},
  cartouche: {t: 'derin', b: 'havuc', n: 4, s: .5, r: '#d98b62', k: 1, a: 1, u: 1, kagit: 1, e: [[420, 170, 520, 110, 'kâğıt', 'start']]},
  pilav: {t: 'derin', b: 'pirinc', n: 3, w: 110, s: .22, r: K.krem, a: 1, u: 2, kapak: 1, derece: 'demle'},
  fond: {t: 'derin', b: 'kemik', n: 3, w: 90, s: .85, r: '#b8702c', k: 1, a: 1, u: 2, derece: '≈ 90 °C'},
  jus: {t: 'tava', s: .22, r: '#5a2412', a: 2, u: 3, cektir: 1, e: [[320, 246, 320, 90, 'dörtte biri kaldı', 'middle']]},
  pure: {t: 'derin', s: .6, r: K.havuc, k: 0, a: 1, u: 1, girdap: 1},
  baharat: {t: 'tava', b: 'tane', n: 3, w: 80, s: .12, r: K.yag, a: 2, u: 2, e: [[330, 245, 330, 90, '20-40 saniye', 'middle']]}
};
function tava(ad) {
  const o = SAHNE[ad] || SAHNE.sote, d = o.t === 'derin', x = (o.x || 0) + 165, w = 310, ust = d ? 118 : 206, alt = 262, h = alt - ust, y0 = 318;
  let s = alevler(o.a, x + 20, x + w - 20, y0);
  // kap
  const sy = alt - 8 - (h - 12) * o.s;
  if (o.u) for (let i = 0; i < o.u + 1; i++) { const bx = x + 70 + i * 60; s += cz(`M${bx} ${ust - 16}q-14 -18 0 -36t0 -36`, '#fff', 7, 'opacity=".75"'); }
  s += d ? rc(x - 34, ust + 24, 40, 14, K.celikK, 7) + rc(x + w - 6, ust + 24, 40, 14, K.celikK, 7) : pa(`M${x + w - 8} ${ust + 6}L${x + w + 150} ${ust - 30}q16 -3 18 10q0 10 -14 13L${x + w - 8} ${ust + 26}Z`, K.celikK);
  s += pa(d ? `M${x} ${ust}V${alt - 14}Q${x} ${alt + 6} ${x + 20} ${alt + 6}H${x + w - 20}Q${x + w} ${alt + 6} ${x + w} ${alt - 14}V${ust}Z` : `M${x - 14} ${ust}L${x + 14} ${alt}Q${x + 18} ${alt + 6} ${x + 28} ${alt + 6}H${x + w - 28}Q${x + w - 18} ${alt + 6} ${x + w - 14} ${alt}L${x + w + 14} ${ust}Z`, K.celik);
  s += pa(d ? `M${x + 9} ${ust}V${alt - 16}Q${x + 9} ${alt - 6} ${x + 22} ${alt - 6}H${x + w - 22}Q${x + w - 9} ${alt - 6} ${x + w - 9} ${alt - 16}V${ust}Z` : `M${x - 4} ${ust}L${x + 22} ${alt - 6}H${x + w - 22}L${x + w + 4} ${ust}Z`, '#e6ebed');
  const sol = d ? 9 : 22 - 26 * Math.min(1, o.s + .1), kn = `M${x + sol} ${sy}L${x + (d ? 9 : 22)} ${alt - 6}H${x + w - (d ? 9 : 22)}L${x + w - sol} ${sy}Z`;
  if (o.tortu) s += cz(`M${x + 40} ${alt - 7}q20 -8 50 0t60 0t70 0t40 0`, K.etK, 7);
  if (o.s && o.s < .3) s += pa(kn, o.r);
  if (o.raf) s += rc(x + 9, ust + 78, w - 18, 7, K.celikK) ;
  const n = o.n || 0, bw = o.w || 62, by = o.raf ? ust + 78 : alt - 8;
  for (let i = 0; i < n; i++) { const bx = n === 1 ? x + (w - bw) / 2 : x + 34 + i * ((w - 68 - bw) / (n - 1)); const yy = (d && o.s > .5 && !o.raf && n > 1 && i % 2) ? by - 46 : by; s += besin(o.b, bx, yy, bw); }
  if (o.s >= .3) s += pa(kn, o.r, 'opacity=".4"') + cz(`M${x + sol} ${sy}H${x + w - sol}`, '#fff', 3, 'opacity=".6"');
  const kb = [0, 5, 12, 26][o.k || 0]; for (let i = 0; i < kb; i++) { const bx = x + 26 + (i * 73 % (w - 52)), yy = alt - 14 - (i * 41 % Math.max(14, alt - sy - 18)); s += ci(bx, yy, 3 + i % 4 * 1.6, 'none', 'stroke="#fff" stroke-width="2.4"'); }
  if (o.cektir) s += cz(`M${x + 2} ${ust + 14}H${x + w - 2}`, K.murekkep, 2, 'stroke-dasharray="7 7"');
  if (o.kagit) { const ky = d ? sy - 8 : ust + 4; s += pa(`M${x + 12} ${ky}Q${x + w / 4} ${ky - 14} ${x + w / 2 - 12} ${ky}V${ky + 6}Q${x + w / 4} ${ky - 6} ${x + 12} ${ky + 6}ZM${x + w / 2 + 12} ${ky}Q${x + w * .75} ${ky - 14} ${x + w - 12} ${ky}V${ky + 6}Q${x + w * .75} ${ky - 6} ${x + w / 2 + 12} ${ky + 6}Z`, K.beyaz, `stroke="${K.murekkep}" stroke-width="1.5"`); }
  if (o.kapak) s += pa(`M${x - 6} ${ust}Q${x + w / 2} ${ust - 52} ${x + w + 6} ${ust}Z`, K.celikA) + cz(`M${x - 8} ${ust}H${x + w + 8}`, K.celikK, 8) + rc(x + w / 2 - 22, ust - 44, 44, 16, K.celikK, 8);
  if (o.donus) s += ok(x + 60, sy - 12, x + 44, ust + 24, '#fff') + ok(x + w - 44, ust + 24, x + w - 60, sy - 12, '#fff');
  if (o.zipla) s += besin('mantar', 395, 146, 56) + besin('mantar', 450, 104, 50) + cz('M300 190Q380 60 470 60Q530 70 500 170', K.murekkep, 3, 'stroke-dasharray="3 10"');
  if (o.dok) s += pa('M318 40L430 10L446 44L352 92Z', '#4d6b4a') + pa('M322 46Q300 60 306 240H318Q312 80 340 72Z', '#9c2f3c') + rc(428, 4, 60, 34, '#4d6b4a', 8, 'transform="rotate(-18 440 20)"');
  if (o.kasik) s += cz('M352 138L520 60', K.celikK, 10) + el(338, 146, 36, 17, K.celikA, 'transform="rotate(-20 338 146)"') + pa('M316 156Q320 190 330 194Q346 176 338 158Z', '#e0a43a');
  if (o.parlak) s += cz('M214 226h26M286 226h26M358 226h26', '#fff', 5);
  if (o.girdap) s += rc(x + w / 2 - 9, 30, 18, 168, K.celikK, 6) + rc(x + w / 2 - 34, 190, 68, 34, K.celikA, 14) + cz(`M${x + 50} ${sy + 22}q60 -16 100 0M${x + 170} ${sy + 22}q50 -16 96 0`, '#fff', 4);
  if (o.buz) { s += pa('M400 176H600L576 270Q574 276 566 276H434Q426 276 424 270Z', '#dcebf1') + besin('yesil', 440, 246, 64) + besin('yesil', 500, 222, 64);
    for (let i = 0; i < 7; i++) s += rc(420 + i * 23, 186 + (i % 3) * 20, 24, 24, '#fff', 5, `opacity=".85" transform="rotate(${i * 23 % 40} ${430 + i * 23} 200)"`);
    s += ok(366, 110, 440, 150, K.murekkep) + tx(500, 316, 'buz: pişmeyi durdur', {a: 'middle'}); }
  if (o.isi) s += ok(250, 305, 250, 250) + ok(390, 305, 390, 250) + ok(120, 100, 250, 176) + ok(520, 70, 400, 170) + tx(96, 88, 'ışıma', {a: 'middle'}) + tx(540, 60, 'sıcak hava', {a: 'middle'}) + tx(470, 300, 'temasla iletim');
  if (o.derece) s += rc(500, 24, 132, 44, K.murekkep, 22) + tx(566, 53, o.derece, {a: 'middle', f: '#fff', w: 700, b: 20});
  return s + (o.e || []).map(e => isaret(...e)).join('');
}

function firin(a) {
  let s = rc(110, 30, 420, 290, K.celikK, 18) + rc(136, 84, 368, 210, '#3a1a17', 10) + [160, 190, 220].map(x => ci(x, 57, 9, K.celikA)).join('') + rc(380, 48, 110, 18, K.celikA, 9);
  s += rc(146, 102, 348, 5, K.alev, 2) + rc(146, 278, 348, 5, K.alev, 2);
  const ray = y => rc(140, y, 360, 5, K.celikA);
  if (a === 'choux') { s += ray(240) + [190, 290, 390].map((x, i) => pa(`M${x} 238Q${x - 8} ${170 - i * 10} ${x + 34} ${168 - i * 10}Q${x + 76} ${170 - i * 10} ${x + 68} 238Z`, K.kabuk) + el(x + 34, 208 - i * 4, 22, 18 + i * 3, '#5b2d14') + ok(x + 34, 212, x + 34, 190 - i * 5, '#fff')).join('') + tx(320, 142, 'içeride buhar, dışarıda duvar', {a: 'middle', f: '#fff', b: 20}); }
  else if (a === 'tutsu') { s += ray(196) + besin('et', 220, 194, 200) + rc(180, 246, 90, 26, '#5b3a24', 8) + rc(230, 238, 110, 22, '#7a4e31', 8); for (let i = 0; i < 5; i++) s += cz(`M${200 + i * 56} 232q-16 -24 0 -48t0 -48`, '#c8d8e4', 6, 'opacity=".7"'); s += tx(320, 348, 'ince mavi duman', {a: 'middle'}); }
  else { s += ray(236) + (a === 'ters' ? besin('et', 210, 234, 220) : besin('et', 180, 234, 130) + besin('havuc', 340, 234, 60) + besin('havuc', 400, 234, 60) + besin('havuc', 448, 234, 50));
    s += ok(180, 120, 180, 160) + ok(320, 120, 320, 146) + ok(460, 120, 460, 170) + (a === 'ters' ? tx(320, 270, '110 °C, sonra 60 sn mühür', {a: 'middle', f: '#fff', b: 20}) : tx(320, 270, 'kuru hava, boşluklu dizilim', {a: 'middle', f: '#fff', b: 20})); }
  return s;
}

function olcek(p) {
  const [a, b] = p.split('-').map(Number), X = t => 50 + t / 260 * 540; let s = '<defs><linearGradient id="sg"><stop offset="0" stop-color="#7db4d6"/><stop offset=".25" stop-color="#f7d774"/><stop offset=".6" stop-color="#e2451c"/><stop offset="1" stop-color="#4a0f1e"/></linearGradient></defs>';
  s += rc(50, 190, 540, 44, 'url(#sg)', 22);
  [0, 50, 100, 150, 200, 250].forEach(t => s += cz(`M${X(t)} 240v12`, K.murekkep, 2) + tx(X(t), 276, t + '°', {a: 'middle', b: 20}));
  s += rc(X(a), 176, Math.max(10, X(b) - X(a)), 72, 'none', 12, `stroke="${K.murekkep}" stroke-width="6"`);
  const m = Math.min(470, Math.max(170, (X(a) + X(b)) / 2));
  s += tx(m, 128, `${a}-${b} °C`, {a: 'middle', b: 58, w: 700}) + cz(`M${(X(a) + X(b)) / 2} 144V170`, K.murekkep, 4) + cz(`M${X(100)} 182V242`, '#fff', 3, 'stroke-dasharray="5 5"') + tx(X(100), 312, 'su kaynar', {a: 'middle', b: 20});
  return s;
}
const CBR = ['#e2451c', '#f0a21c', '#8a1c4c', '#6f9a3e', '#5b87a6', '#a8713f', '#c98f6b'];
function oran(p) {
  const v = p.split(';').map(x => { const i = x.lastIndexOf(' '); return [x.slice(0, i), +x.slice(i + 1)]; }), top = v.reduce((t, x) => t + x[1], 0); let x = 40, s = '';
  if (v.length <= 4 && (v.length < 4 || Math.min(...v.map(q => q[1])) / top > .14)) { v.forEach(([ad, n], i) => { const w = Math.max(26, 560 * n / top); s += rc(x, 110, w - 5, 120, CBR[i % 7], 8) + tx(x + (w - 5) / 2, w > 60 ? 186 : 92, n, {a: 'middle', b: w > 60 ? 46 : 28, w: 700, f: w > 60 ? '#fff' : K.murekkep}); const dar = w < 110; s += tx(Math.min(600, x + (w - 5) / 2), w < 70 && i % 2 && v.length > 2 ? 300 : 264, ad, {a: x + w > 560 && dar ? 'end' : 'middle', b: 21}); x += w; }); }
  else v.forEach(([ad, n], i) => { const y = 40 + i * (290 / v.length), m = Math.max(...v.map(q => q[1])), bh = 260 / v.length - 8; s += tx(170, y + bh / 2 + 7, ad, {a: 'end'}) + rc(184, y, 380 * n / m, bh, CBR[i % 7], 6) + tx(194 + 380 * n / m, y + bh / 2 + 7, n, {w: 700}); });
  return s;
}
function cubuk(p) {
  const v = p.split(';').map(x => { const i = x.lastIndexOf(' '); return [x.slice(0, i), +x.slice(i + 1)]; }), m = Math.max(...v.map(x => x[1])), bh = 300 / v.length - 10;
  return v.map(([ad, n], i) => { const y = 32 + i * (300 / v.length), w = Math.max(8, 290 * n / m); return tx(258, y + bh / 2 + 7, ad, {a: 'end', b: 20}) + rc(272, y, w, bh, CBR[i % 7], 6) + tx(282 + w, y + bh / 2 + 7, n, {w: 700}); }).join('');
}

/* Eğriler: [x ekseni, y ekseni, [[x,y]...], notlar, ikinci seri] — değerler 0-100 ölçeğinde */
const EGRI = {
  nisasta: ['sıcaklık', 'kıvam', [[0, 4], [40, 5], [55, 14], [70, 50], [85, 88], [93, 92], [100, 80]], [[55, 14, '60 °C şişer'], [85, 88, '90 °C tam kıvam']]],
  tuz: ['dakika', 'yüzeydeki su', [[0, 4], [10, 50], [22, 88], [35, 70], [55, 30], [75, 10], [100, 4]], [[22, 88, '10-20 dk: en kötü an'], [75, 10, '45 dk sonra kuru']]],
  dinlendirme: ['dakika', 'sıcaklık', [[0, 40], [18, 49], [35, 55], [55, 56], [100, 50]], [[35, 55, 'merkez yükselir']], [[0, 95], [18, 75], [35, 64], [55, 58], [100, 50]], 'dış yüzey'],
  maya: ['saat', 'hacim', [[0, 25], [20, 30], [40, 58], [58, 92], [66, 94], [80, 70], [100, 42]], [[62, 94, 'tepe: şimdi kullan']]],
  kur: ['gün', 'ağırlık', [[0, 95], [20, 82], [45, 70], [70, 63], [100, 58]], [[70, 63, '%35 kayıp: hazır']]],
  ferment: ['gün', 'pH', [[0, 90], [12, 80], [25, 55], [40, 36], [65, 24], [100, 18]], [[32, 44, 'pH 4,6 güvenlik sınırı']]],
  koji: ['ay', 'umami', [[0, 8], [20, 26], [45, 58], [70, 82], [100, 93]], [[45, 58, 'genç, tatlı'], [90, 90, 'koyu, derin']]],
  yogurt: ['zaman', 'sıcaklık', [[0, 10], [22, 92], [34, 92], [48, 48], [86, 46], [100, 8]], [[28, 92, '85-90 °C'], [66, 47, '43 °C mayala']]],
  kurutma: ['saat', 'su', [[0, 95], [20, 62], [40, 38], [65, 18], [100, 9]], [[65, 18, 'kırılıyorsa hazır']]],
  temper: ['zaman', 'sıcaklık', [[0, 20], [25, 94], [35, 94], [62, 36], [70, 36], [84, 52], [100, 52]], [[30, 94, '45-50 °C erit'], [66, 36, '27-28 °C'], [90, 52, '31-32 °C']]],
  sousvide: ['kenar → merkez → kenar', 'sıcaklık', [[0, 92], [14, 72], [30, 52], [50, 42], [70, 52], [86, 72], [100, 92]], [[14, 72, 'tava']], [[0, 56], [6, 44], [50, 42], [94, 44], [100, 56]], 'sous vide'],
  dondur: ['zaman', 'sıcaklık', [[0, 90], [25, 48], [35, 44], [68, 42], [85, 20], [100, 8]], [[50, 43, '0 °C: kristal oluşur']]],
  hiz: ['tekrar', 'süre', [[0, 95], [12, 72], [28, 52], [50, 36], [75, 27], [100, 22]], [[28, 52, 'önce doğruluk'], [75, 27, 'hız kendiliğinden']]]
};
function egri(ad) {
  const [xa, ya, p, not, p2, ad2] = EGRI[ad] || EGRI.hiz, X = x => 80 + x * 5, Y = y => 296 - y * 2.45;
  const yol = q => q.reduce((s, [x, y], i) => { if (!i) return `M${X(x)} ${Y(y)}`; const [a, b] = q[i - 1], m = (X(a) + X(x)) / 2; return s + `C${m} ${Y(b)} ${m} ${Y(y)} ${X(x)} ${Y(y)}`; }, '');
  let s = pa(yol(p) + `L580 296L80 296Z`, '#fff', 'opacity=".35"') + cz('M80 40V296H590', K.murekkep, 3) + tx(590, 328, xa, {a: 'end', b: 20}) + `<text x="52" y="168" text-anchor="middle" font-size="20" fill="${K.murekkep}" transform="rotate(-90 52 168)">${ya}</text>`;
  if (p2) s += cz(yol(p2), K.pancar, 6) + tx(p2[1][0] > 10 ? 190 : 330, p2[1][0] > 10 ? 90 : Y(42) + 34, ad2, {f: K.pancar, w: 700, a: p2[1][0] > 10 ? 'start' : 'middle'});
  s += cz(yol(p), K.alev, 7);
  not.forEach(([x, y, t]) => { const sag = x > 55; s += ci(X(x), Y(y), 9, K.murekkep) + tx(X(x) + (sag ? -4 : 16), Math.max(30, Y(y) + (y > 80 ? -16 : sag ? -20 : 28)), t, {a: sag ? 'middle' : 'start', b: 20, w: 600}).replace('<text', '<text paint-order="stroke" stroke="#fffdf8" stroke-opacity=".8" stroke-width="7" stroke-linejoin="round"'); });
  return s;
}

function kup(x, y, w, h, d, r) { const c = d * .5; return pa(`M${x} ${y}h${w}v${h}h${-w}Z`, r[0]) + pa(`M${x} ${y}l${c} ${-c}h${w}l${-c} ${c}Z`, r[1]) + pa(`M${x + w} ${y}l${c} ${-c}v${h}l${-c} ${c}Z`, r[2]); }
const KES = {
  kesim: () => { const r = [K.havuc, '#f6a75c', '#b95c16'], o = 6; return [['brunoise 3 mm', 76, 3, 3, 3], ['macédoine 6 mm', 220, 6, 6, 6], ['orta 12 mm', 360, 12, 12, 12]].map(([a, x, w, h, d], i) => kup(x, 150 - h * o, w * o, h * o, d * o, r) + tx(x + w * o / 2 + 8, 182, a, {a: 'middle', b: 19})).join('') + kup(60, 250, 50 * o * .9, 3 * o, 3 * o, r) + tx(60, 296, 'julienne 3 × 3 × 50') + kup(380, 236, 170, 6 * o, 6 * o, r) + tx(380, 302, 'batonnet 6 × 6 × 50') + kup(500, 140, 72, 10, 72, r) + tx(550, 182, 'paysanne', {a: 'middle', b: 20}); },
  bicak: () => pa('M40 150L420 132V206Q220 214 110 186Q60 172 40 150Z', K.celikA) + pa('M40 150Q60 172 110 186Q220 214 420 206V196Q220 202 116 176Q70 166 40 150Z', '#fff') + rc(420, 128, 22, 82, K.celikK, 4) + pa('M442 134H590Q610 136 606 156L596 176Q590 188 570 184Q520 170 442 178Z', '#3d2018') + [480, 525, 570].map(x => ci(x, 154, 6, K.celikA)).join('') + isaret(70, 164, 60, 250, 'uç: detay', 'start') + isaret(240, 206, 220, 270, 'karın: dilim', 'start') + isaret(405, 204, 420, 300, 'topuk: güç', 'start') + isaret(250, 138, 250, 70, 'sırt', 'start') + isaret(432, 130, 440, 80, 'kavrama yeri', 'start'),
  kesimeli: () => rc(60, 270, 520, 34, K.tahta, 8) + rc(170, 214, 110, 56, K.yesil, 26) + rc(150, 226, 12, 44, '#8fb957', 5) + rc(130, 226, 12, 44, '#8fb957', 5) + pa('M288 100L318 100L318 268L300 270Z', K.celikA) + pa('M318 88H350L560 60Q590 66 586 92L350 130H318Z', '#3d2018', 'opacity="0"') + pa('M286 82H336V128H286Z', '#3d2018') + pa('M560 150Q440 90 350 130Q326 136 322 160Q320 186 330 200L334 244Q340 262 352 252L356 206Q380 196 392 214L396 250Q404 264 414 250L414 206Q470 220 560 220Z', '#e8b48f') + cz('M336 162V204M372 150Q364 180 380 206M410 150Q404 180 416 204', '#b97a55', 3) + isaret(322, 180, 150, 130, 'boğum bıçağa yaslanır', 'middle') + isaret(344, 250, 400, 312, 'parmak uçları içeride', 'middle'),
  aci: () => rc(60, 250, 520, 50, '#b9a48c', 6) + rc(60, 250, 520, 12, '#d8c8b2', 6) + pa('M150 248L470 162L478 190Z', K.celikA) + cz('M150 248L470 162', K.celikK, 4) + cz('M260 248A110 110 0 0 0 256 219', K.alev, 5) + tx(276, 238, '15°', {w: 700, b: 30}) + ok(420, 120, 250, 166) + tx(440, 112, 'açı hiç oynamaz') + tx(320, 334, '1000 kum: ana bileme', {a: 'middle'}),
  sogan: () => [118, 98, 78, 58, 38, 18].map((r, i) => pa(`M${200 - r} 180A${r} ${r} 0 0 1 ${200 + r} 180Z`, i ? (i % 2 ? '#efdcb9' : '#f9eedb') : '#e9c08a')).join('') + cz('M110 178V120M135 178V92M160 178V76M185 178V68M210 178V68M235 178V76M260 178V92M285 178V120', K.alev, 4) + rc(60, 180, 280, 12, K.tahta, 4) + tx(200, 236, '1. köke doğru dikey', {a: 'middle'}) + pa('M390 180Q390 66 500 66Q600 90 600 180Z', '#efdcb9') + cz('M420 178V112M445 178V88M470 178V74M495 178V68M520 178V72M545 178V84', K.alev, 4) + ci(598, 170, 12, '#8a5a2c') + rc(370, 180, 250, 12, K.tahta, 4) + tx(495, 236, '2. enine küp', {a: 'middle'}) + isaret(598, 170, 590, 290, 'kök bütün kalır', 'end'),
  tavuk: () => el(320, 190, 130, 100, '#eec39b') + el(270, 160, 60, 74, '#f8dcc0') + el(370, 160, 60, 74, '#f8dcc0') + pa('M214 130Q150 90 140 150Q160 190 216 180Z', '#e0ab7c') + pa('M426 130Q490 90 500 150Q480 190 424 180Z', '#e0ab7c') + el(236, 256, 60, 46, '#dba473', 'transform="rotate(-30 236 256)"') + el(404, 256, 60, 46, '#dba473', 'transform="rotate(30 404 256)"') + rc(176, 284, 26, 56, '#dba473', 12, 'transform="rotate(30 190 300)"') + rc(438, 284, 26, 56, '#dba473', 12, 'transform="rotate(-30 450 300)"') + cz('M320 90V240M216 190Q250 200 262 246M424 190Q390 200 378 246M206 122L222 188M434 122L418 188', K.alev, 4, 'stroke-dasharray="9 8"') + isaret(270, 140, 150, 50, 'göğüs 63-74 °C', 'middle') + isaret(150, 140, 90, 210, 'kanat', 'middle') + isaret(420, 262, 540, 290, 'but 78-85 °C', 'middle'),
  balik: () => pa('M70 180Q180 70 400 120Q470 138 510 170L590 110Q580 180 594 250L510 196Q440 250 330 254Q160 260 70 180Z', '#9fb0b8') + pa('M70 180Q160 256 330 254Q440 250 510 196Q360 200 70 180Z', '#e4ecef') + ci(124, 166, 13, '#fff') + ci(124, 166, 7, K.murekkep) + cz('M176 112Q206 170 180 238', K.celikK, 4) + pa('M260 106Q330 60 400 120Z', '#7d9099') + cz('M190 176L508 180', K.alev, 5, 'stroke-dasharray="12 9"') + [230, 280, 330, 380, 430].map(x => cz(`M${x} 150L${x - 14} 178L${x} 212`, '#6f828b', 2)).join('') + isaret(350, 178, 360, 310, 'bıçak omurgaya yaslanır', 'middle') + isaret(150, 210, 110, 300, 'yanak', 'middle') + tx(320, 40, 'uzun, tek hamle', {a: 'middle'}),
  sigir: () => { const g = pa('M96 120Q60 96 66 150Q76 190 120 186L150 220V300H180V236H400V300H432V230Q470 210 468 130Q470 106 440 102H160Q130 92 96 120Z', '#8f3b32', 'transform="translate(40 -10)"'); return g + cz('M210 92V226M295 92V226M380 92V226M450 100V222M190 176H505', '#fff', 3) + [['gerdan', 168, 146], ['antrikot', 252, 140], ['kontrfile', 338, 140], ['sokum', 415, 140], ['but', 478, 144], ['döş', 240, 208], ['kaburga', 345, 208]].map(([t, x, y]) => tx(x, y, t, {a: 'middle', f: '#fff', b: 19, w: 600})).join('') + tx(204, 318, 'incik: yavaş', {a: 'middle'}) + tx(330, 50, 'sırt: hızlı ve yüksek ısı', {a: 'middle'}) + cz('M214 66H470', K.murekkep, 4) + tx(470, 318, 'incik', {a: 'middle'}); },
  emulsiyon: () => { let s = rc(50, 40, 250, 250, '#cfe5ee', 125) + rc(340, 40, 250, 250, '#cfe5ee', 125); [[120, 120, 44], [210, 150, 56], [140, 220, 38]].forEach(([x, y, r]) => s += ci(x, y, r, K.yag)); for (let i = 0; i < 37; i++) { const t = i * 2.4, r = 17.5 * Math.sqrt(i), x = 465 + r * Math.cos(t), y = 165 + r * Math.sin(t); s += ci(x, y, 12.5, K.yag, `stroke="${K.alev}" stroke-width="3"`); } return s + tx(175, 330, 'bağlayıcı yok: birleşir', {a: 'middle'}) + tx(465, 330, 'bağlayıcı damlayı sarar', {a: 'middle'}); },
  roux: () => [['beyaz', '#f6e7bd', 100, '2-3 dk'], ['sarı', '#e5bd6c', 85, '4-6 dk'], ['kahverengi', '#a2612b', 55, '8-15 dk'], ['koyu', '#4e2513', 32, '30-45 dk']].map(([a, r, g, t], i) => { const x = 92 + i * 152; return ci(x, 120, 62, K.celikK) + ci(x, 120, 54, r) + tx(x, 212, a, {a: 'middle', w: 700}) + tx(x, 238, t, {a: 'middle', b: 19}) + rc(x - 55, 262, 110, 16, '#fff', 8, 'opacity=".5"') + rc(x - 55, 262, 110 * g / 100, 16, K.alev, 8); }).join('') + tx(320, 318, 'bağlama gücü', {a: 'middle'}),
  agac: () => { const a = [['beşamel', 'mornay', '#fbf3df'], ['velouté', 'suprême', '#efd597'], ['espagnole', 'demi-glace', '#6b3217'], ['domates', 'provençale', '#d8432b'], ['hollandaise', 'béarnaise', '#f3c545']]; return a.map(([x, y, r], i) => { const X = 68 + i * 126, k = r === '#6b3217' || r === '#d8432b'; return cz(`M${X} 130V218`, K.murekkep, 3) + pa(`M${X - 56} 92H${X + 56}Q${X + 48} 148 ${X} 148Q${X - 48} 148 ${X - 56} 92Z`, r) + el(X, 92, 56, 13, r, `stroke="${K.murekkep}" stroke-width="2"`) + tx(X, 66, x, {a: 'middle', w: 700, b: 20}) + ci(X, 236, 26, r, `stroke="${K.murekkep}" stroke-width="2"`) + tx(X, 292, y, {a: 'middle', b: 20}); }).join(''); },
  yumurta: () => [['6 dk', '#f39a12', 1], ['7 dk', '#f2a52a', .8], ['9 dk', '#f3b84a', .5], ['11 dk', '#f3cd6c', 0], ['14 dk', '#e5cf83', -1]].map(([t, r, a], i) => { const x = 74 + i * 123; return pa(`M${x} 80C${x + 46} 80 ${x + 56} 160 ${x + 56} 188A56 56 0 0 1 ${x - 56} 188C${x - 56} 160 ${x - 46} 80 ${x} 80Z`, K.beyaz) + ci(x, 180, 33, a < 0 ? '#7f9a6a' : r) + ci(x, 180, a < 0 ? 27 : 33, r) + (a > .6 ? pa(`M${x - 12} 206Q${x - 16} 256 ${x - 4} 262Q${x + 10} 254 ${x + 10} 208Z`, r) : '') + (a >= .5 ? el(x - 9, 168, 9, 6, '#fff', 'opacity=".7"') : '') + tx(x, 302, t, {a: 'middle', w: 700}); }).join('') + tx(320, 44, 'kaynar suya konan orta boy yumurta', {a: 'middle', b: 20}),
  izgara: () => { let s = rc(70, 210, 500, 90, K.celikK, 14) + rc(84, 218, 472, 70, '#2a1512', 8); for (let i = 0; i < 24; i++) s += ci(106 + (i * 29 % 210), 268 - (i * 17 % 36), 15, ['#e2451c', '#8f2b16', '#f0722c'][i % 3]); for (let i = 0; i < 5; i++) s += ci(440 + i * 24, 276, 9, '#6b5a55'); return s + rc(60, 190, 520, 9, K.celikA, 4) + besin('et', 130, 190, 130) + besin('et', 420, 190, 110) + ok(190, 136, 190, 100) + ok(200, 80, 430, 80, K.murekkep) + tx(190, 52, 'sıcak: renk', {a: 'middle', w: 700}) + tx(480, 120, 'serin: pişme', {a: 'middle', w: 700}) + rc(140, 300, 18, 46, K.celikK) + rc(482, 300, 18, 46, K.celikK); },
  wok: () => alevler(3, 220, 420, 330) + pa('M90 120Q320 420 550 120Z', '#3d4448') + pa('M112 124Q320 384 528 124Z', '#59636a') + pa('M232 234Q320 296 408 234Q320 262 232 234Z', K.alev) + besin('et', 280, 250, 60) + besin('yesil', 190, 206, 60) + besin('havuc', 400, 206, 60) + besin('yesil', 340, 110, 60) + besin('et', 270, 90, 54) + cz('M220 170Q250 40 380 60', K.murekkep, 3, 'stroke-dasharray="3 10"') + isaret(330, 262, 520, 290, 'kor: 300 °C', 'start') + isaret(150, 160, 70, 80, 'kenar: bekler', 'start'),
  katman: p => { let s = ''; for (let i = 0; i < 17; i++) s += rc(80, 70 + i * 13, 300, i % 2 ? 6 : 13, i % 2 ? '#f4c93f' : '#f3dcae'); s += cz('M80 70V290M380 70V290', K.kabuk, 4); for (let i = 0; i < 4; i++) s += ok(130 + i * 66, 110, 130 + i * 66, 44, '#fff'); return s + isaret(370, 153, 440, 130, 'hamur', 'start') + isaret(370, 160, 440, 190, 'yağ: katları ayırır', 'start') + tx(230, 326, 'buhar yukarı iter', {a: 'middle'}) + (p ? '' : tx(456, 262, '3⁶ = 729 kat', {w: 700, b: 26})); },
  kure: () => rc(60, 130, 330, 170, '#cfe5ee', 14) + [[140, 220], [230, 240], [320, 210]].map(([x, y]) => ci(x, y, 34, '#f0722c', 'stroke="#fff" stroke-width="7"') + el(x - 10, y - 12, 10, 6, '#fff', 'opacity=".7"')).join('') + pa('M200 20H240V90L222 118L204 90Z', K.celikA) + pa('M204 60H236V88L222 112L206 88Z', '#f0722c') + ci(222, 148, 14, '#f0722c') + ci(510, 180, 84, '#f0722c', 'stroke="#fff" stroke-width="16"') + tx(510, 188, 'sıvı', {a: 'middle', f: '#fff', w: 700, b: 26}) + isaret(570, 115, 580, 60, 'jel zar', 'middle') + tx(225, 334, 'kalsiyum banyosu', {a: 'middle'}),
  kopuk: () => rc(90, 90, 110, 220, K.celik, 26) + rc(104, 110, 18, 180, K.celikA, 9) + rc(104, 54, 82, 44, K.celikK, 10) + pa('M186 66L270 84V98L186 92Z', K.celikK) + rc(40, 66, 66, 20, K.alev, 10) + Array.from({length: 30}, (_, i) => ci(430 + (i % 2 ? 1 : -1) * (i * 31 % (110 - Math.floor(i / 6) * 18)), 262 - Math.floor(i / 6) * 32, 26, '#fff', `stroke="#e8d9c4" stroke-width="3"`)).join('') + pa('M300 270H560Q540 320 430 320Q320 320 300 270Z', K.pancar) + tx(430, 60, 'gaz + bağlayıcı = köpük', {a: 'middle'}),
  istasyon: () => rc(40, 60, 560, 250, '#e4e9eb', 12) + rc(210, 150, 200, 140, K.tahta, 8) + pa('M250 270L370 190L376 204L262 280Z', K.celikA) + rc(372, 176, 44, 14, '#3d2018', 6, 'transform="rotate(-34 372 190)"') + [['#f3ead2', 'tuz'], [K.yesil, 'ot'], ['#f4d35e', 'yağ'], ['#e9c9a0', 'soğan'], ['#d8432b', 'sos']].map(([r, a], i) => rc(66 + i * 104, 76, 88, 54, K.celik, 6) + rc(72 + i * 104, 82, 76, 42, r, 4) + tx(110 + i * 104, 110, a, {a: 'middle', b: 19, w: 600, f: a === 'ot' || a === 'sos' ? '#fff' : K.murekkep})).join('') + ci(126, 222, 46, K.celik) + ci(126, 222, 36, K.su) + cz('M112 250L150 170M128 254L170 180', K.celikK, 6) + tx(126, 294, 'kaşıklar', {a: 'middle', b: 19}) + rc(452, 170, 110, 44, '#fff', 4) + cz('M452 184H562', K.alev, 5) + tx(507, 240, 'bez', {a: 'middle', b: 19}) + ci(507, 270, 16, K.celikK) + tx(320, 342, 'en çok kullanılan en yakında', {a: 'middle'}),
  tabak: () => ci(250, 180, 150, '#fff') + ci(250, 180, 112, '#f4efe6') + pa('M170 214Q190 130 290 150Q340 190 280 236Q210 258 170 214Z', K.havuc) + rc(206, 146, 100, 54, K.et, 18, 'transform="rotate(-18 256 172)"') + rc(214, 152, 84, 14, K.etP, 7, 'transform="rotate(-18 256 172)"') + [[200, 236], [318, 220], [330, 170]].map(([x, y]) => ci(x, y, 9, '#5a2412')).join('') + pa('M250 130Q270 96 300 112Q290 140 250 130Z', K.yesil) + pa('M286 128Q320 110 330 136Q306 148 286 128Z', '#8fb957') + isaret(250, 170, 450, 80, 'kahraman', 'start') + isaret(316, 222, 450, 150, 'sos', 'start') + isaret(200, 206, 450, 220, 'zemin', 'start') + isaret(300, 290, 450, 290, 'boşluk', 'start'),
  dongu: () => { const a = [['oku', 320, 60], ['dene', 500, 150], ['tat, ölç', 430, 290], ['yaz', 210, 290], ['tekrarla', 140, 150]]; return el(320, 182, 176, 116, 'none', `stroke="${K.murekkep}" stroke-width="4" stroke-dasharray="10 10"`) + a.map(([t, x, y], i) => rc(x - 68, y - 28, 136, 56, CBR[i], 28) + tx(x, y + 8, t, {a: 'middle', f: i === 1 ? K.murekkep : '#fff', w: 700, b: 24})).join('') + tx(320, 178, 'tek değişken', {a: 'middle', w: 700, b: 26}) + tx(320, 208, 'her turda bir şey', {a: 'middle', b: 20}); }
};
function ag(a) {
  const kol = a === 'kolajen'; let s = '';
  for (let i = 0; i < 6; i++) s += cz(`M50 ${70 + i * 38}q22 -16 44 0t44 0t44 0t44 0t38 0`, kol ? K.et : K.kabuk, kol ? 11 : 6);
  if (kol) for (let i = 0; i < 16; i++) s += cz(`M${370 + (i * 53 % 190)} ${70 + (i * 37 % 190)}q20 -24 38 0t30 8`, '#d89a3a', 5, 'opacity=".85"');
  else { for (let i = 0; i < 6; i++) s += cz(`M360 ${70 + i * 38}q55 ${i % 2 ? 24 : -24} 115 0t115 0`, K.kabuk, 6) + cz(`M${372 + i * 42} 60q${i % 2 ? 20 : -20} 100 0 210`, '#d89a3a', 6); s += ci(420, 130, 20, '#fff') + ci(510, 170, 26, '#fff') + ci(450, 220, 18, '#fff'); }
  return s + ok(288, 166, 346, 166, K.murekkep) + tx(156, 320, kol ? 'sıkı kolajen, 60 °C' : 'dağınık protein', {a: 'middle'}) + tx(475, 320, kol ? 'çözülen jelatin, 90 °C' : 'gazı tutan ağ', {a: 'middle'});
}
function kase(p) {
  const v = p.split(';').map(x => x.split('#')); return v.map(([ad, r], i) => { const n = v.length, sut = n > 5 ? 3 : n, x = n > 5 ? 120 + (i % 3) * 200 : 72 + i * 124, y = n > 5 ? 84 + Math.floor(i / 3) * 170 : 160, R = n > 5 ? 58 : 52; let s = ci(x + 5, y + 8, R, '#00000022') + ci(x, y, R, K.beyaz) + ci(x, y, R - 10, '#' + r);
    for (let k = 0; k < 12; k++) { const t = k * 2.4, q = (R - 18) * Math.sqrt(k / 12); s += ci(x + q * Math.cos(t), y + q * Math.sin(t), 5 + k % 3, k % 2 ? '#ffffff3a' : '#0000001f'); } return s + tx(x, y + R + 25, ad, {a: 'middle', b: 20, w: 600}); }).join('');
}
function cizim(t, etiket = '') {
  const i = t.indexOf(':'), tur = i < 0 ? t : t.slice(0, i), p = i < 0 ? '' : t.slice(i + 1), f = {tava, firin, olcek, oran, cubuk, egri, ag, kase}[tur];
  return `<svg viewBox="0 0 640 360" role="img" aria-label="${etiket}">${f ? f(p) : (KES[tur] || KES.dongu)(p)}</svg>`;
}
