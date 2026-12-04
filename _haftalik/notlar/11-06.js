// 11. sınıf · Not #6 · Sürtünme kuvvetinin matematiksel modeli · FİZ.11.1.7
// Kapsam: sürtünmenin bağlı olduğu değişkenler (deney), f = k·N modeli, k ve k_s, tepki kuvvetinin farklı durumları,
// modelle Newton'ın II. yasası. Limit hız (gelecek hafta) bu notta YOK.
// Sayılar: kütle, kuvvet, ivme ve sonuçlar tam sayı. Sürtünme katsayısı doğası gereği ondalıktır (sin 37° = 0,6 gibi sabit).
const { bolum, kutu, sekil, hatalar, ornek, soru, cevaplar, sonraki, ok, txt } = require('../lib');
const { grafik } = require('./grafik');

const MAVI = '#2563eb', TURUNCU = '#ea580c', YESIL = '#0f766e', MOR = '#7c3aed', PEMBE = '#be185d', GRI = '#64748b';
const svg = (b, w, h, mm) => `<svg class="sk" viewBox="0 0 ${w} ${h}" style="width:${mm}mm;max-width:100%">${b}</svg>`;
const kutuC = (x, y, w, h, lab, c = MOR, size = 15) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#f1ecfd" stroke="${c}" stroke-width="2.2"/>` +
  (lab ? txt(x + w / 2, y + h / 2 + 5, lab, { size, c: '#4c1d95', hw: 0 }) : '');
const zemin = (x1, x2, y) => `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${GRI}" stroke-width="3"/>` +
  Array.from({ length: Math.floor((x2 - x1) / 16) }, (_, i) => `<line x1="${x1 + 8 + i * 16}" y1="${y + 2}" x2="${x1 + i * 16}" y2="${y + 10}" stroke="#cbd5e1" stroke-width="1.5"/>`).join('');
const nokta = (x, y) => `<circle cx="${x}" cy="${y}" r="4" fill="#1d2b53"/>`;
const sub = (a, b) => `${a}<tspan dy="4" font-size="75%">${b}</tspan><tspan dy="-4"> </tspan>`;
// Kuvvetölçer (yaylı): sol ucu (x,y), sağa doğru
const olcer = (x, y, lab) => `<line x1="${x}" y1="${y}" x2="${x + 26}" y2="${y}" stroke="#334155" stroke-width="2"/>` +
  `<rect x="${x + 26}" y="${y - 9}" width="58" height="18" rx="4" fill="#fff" stroke="#334155" stroke-width="2"/>` +
  `<polyline points="${x + 30},${y} ${x + 36},${y - 5} ${x + 42},${y + 5} ${x + 48},${y - 5} ${x + 54},${y + 5} ${x + 60},${y - 5} ${x + 66},${y}" fill="none" stroke="${PEMBE}" stroke-width="1.6"/>` +
  `<line x1="${x + 84}" y1="${y}" x2="${x + 104}" y2="${y}" stroke="#334155" stroke-width="2"/>` +
  (lab ? txt(x + 55, y - 16, lab, { size: 15, c: PEMBE }) : '');

// 1) Deney düzeneği: blok + ek kütleler, kuvvetölçerle sabit hızla çekiliyor.
const fDeney = (mm = 70) => {
  let b = zemin(20, 400, 130);
  b += kutuC(90, 88, 90, 42, 'blok');
  b += `<rect x="104" y="66" width="28" height="22" rx="3" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/><rect x="138" y="66" width="28" height="22" rx="3" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>`;
  b += txt(135, 56, 'ek kütleler', { size: 13, w: 700, c: '#475569' });
  b += olcer(180, 109, 'kuvvetölçer');
  b += ok(300, 70, 360, 70, YESIL, 2.6, 10) + txt(330, 58, 'sabit hız', { size: 13.5, w: 700, c: YESIL });
  return svg(b, 420, 150, mm);
};

// 2) f–N grafiği: tahta k = 0,2; halı k = 0,5 (ölçüm noktaları ile).
const fGrafik = (mm = 74) => {
  let g = grafik({ tmax: 50, ymax: 25, dt: 10, dy: 5, sx: 6, sy: 9, xlab: 'N (N)', ylab: 'f (N)', width: mm,
    cizgi: [
      { pts: [[0, 0], [48, 24]], c: TURUNCU, lab: 'halı', lx: 38, ly: 23.5, la: 'end' },
      { pts: [[0, 0], [48, 9.6]], c: MAVI, lab: 'tahta', lx: 44, ly: 12.4 },
    ],
  });
  const L = 52, T = 26, X = t => L + t * 6, Y = y => T + (25 - y) * 9;
  const dots = [[10, 5], [20, 10], [30, 15], [40, 20]].map(([n, f]) => `<circle cx="${X(n)}" cy="${Y(f)}" r="4.2" fill="${TURUNCU}"/>`).join('') +
    [[10, 2], [20, 4], [30, 6], [40, 8]].map(([n, f]) => `<circle cx="${X(n)}" cy="${Y(f)}" r="4.2" fill="${MAVI}"/>`).join('');
  return g.replace('</svg>', dots + '</svg>');
};
// Soru 1 grafiği: X k = 0,4; Y k = 0,2.
const fGrafikS1 = (mm = 58) => grafik({ tmax: 40, ymax: 16, dt: 10, dy: 4, sx: 7, sy: 11, xlab: 'N (N)', ylab: 'f (N)', width: mm,
  kesik: [[40, 16], [40, 8]],
  cizgi: [
    { pts: [[0, 0], [40, 16]], c: TURUNCU, lab: 'X', lx: 30, ly: 14.2 },
    { pts: [[0, 0], [40, 8]], c: MAVI, lab: 'Y', lx: 33, ly: 8.6 },
  ],
});

// 3) Tuğla: geniş yüzü ve dar yüzü üstünde, sürtünme aynı (2 kg, k = 0,3 → 6 N). Ölçek 6 px/N.
const fTugla = (mm = 120, kuvvet = true) => {
  const gy = 150, k = 6;
  const tugla = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#fde2d4" stroke="#c2410c" stroke-width="2.2"/>`;
  let b = zemin(10, 330, gy) + zemin(350, 670, gy);
  // I: geniş yüzü üstünde (120 × 30)
  b += tugla(120, gy - 30, 120, 30);
  // II: dar yüzü üstünde (30 × 120 değil, yan yüz: 60 × 120 çok yüksek → 120 genişlik yerine 40 × 120)
  b += tugla(480, gy - 120, 40, 120);
  if (kuvvet) {
    b += ok(240, gy - 15, 240 + 6 * k, gy - 15, PEMBE) + txt(240 + 6 * k + 6, gy - 20, 'F = 6 N', { a: 'start', size: 15, c: PEMBE });
    b += ok(120, gy - 3, 120 - 6 * k, gy - 3, TURUNCU) + txt(120 - 6 * k - 4, gy + 26, `${sub('f', 'k')}= 6 N`, { a: 'middle', size: 15, c: TURUNCU });
    b += ok(520, gy - 60, 520 + 6 * k, gy - 60, PEMBE) + txt(520 + 6 * k + 6, gy - 65, 'F = 6 N', { a: 'start', size: 15, c: PEMBE });
    b += ok(480, gy - 3, 480 - 6 * k, gy - 3, TURUNCU) + txt(480 - 6 * k - 4, gy + 26, `${sub('f', 'k')}= 6 N`, { a: 'middle', size: 15, c: TURUNCU });
  }
  b += txt(170, 24, 'Geniş yüzü üstünde', { size: 15, w: 800, c: '#1d2b53' }) + txt(510, 24, 'Dar yüzü üstünde', { size: 15, w: 800, c: '#1d2b53' });
  return svg(b, 680, 186, mm);
};
// Soru 2: üç durum, kuvvetölçerle (ok yok, büyüklük sorulduğu için).
const fTuglaS2 = (mm = 128) => {
  const gy = 150;
  const tugla = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#fde2d4" stroke="#c2410c" stroke-width="2.2"/>`;
  let b = zemin(10, 220, gy) + zemin(240, 450, gy) + zemin(470, 680, gy);
  b += tugla(30, gy - 30, 100, 30) + olcer(130, gy - 15, 'F₁');
  b += tugla(290, gy - 100, 34, 100) + olcer(324, gy - 50, 'F₂');
  b += tugla(490, gy - 30, 100, 30) + tugla(490, gy - 60, 100, 30) + olcer(590, gy - 15, 'F₃');
  b += txt(115, 24, 'I', { size: 17, c: '#1d2b53' }) + txt(345, 24, 'II', { size: 17, c: '#1d2b53' }) + txt(575, 24, 'III', { size: 17, c: '#1d2b53' });
  return svg(b, 690, 162, mm);
};

// 4) Tepki kuvveti her zaman mg değil: 4 panel (5 kg blok). Ölçek 1,3 px/N.
const fNormal = (mm = 168) => {
  const k = 1.3; let b = '';
  const sep = x => `<line x1="${x}" y1="10" x2="${x}" y2="262" stroke="#e2e8f0" stroke-width="1.5"/>`;
  // (a) üstten 20 N bastırma
  { const gy = 190, cx = 100, cy = gy - 22;
    b += zemin(20, 180, gy) + kutuC(cx - 28, gy - 44, 56, 44, '');
    b += ok(cx, cy - 22 - 20 * k - 4, cx, cy - 22 - 2, PEMBE) + txt(cx + 8, cy - 22 - 20 * k + 6, 'F = 20 N', { a: 'start', size: 13.5, c: PEMBE });
    b += ok(cx - 14, cy, cx - 14, cy - 70 * k, YESIL) + txt(cx - 20, cy - 70 * k + 12, 'N = 70 N', { a: 'end', size: 13.5, c: YESIL });
    b += ok(cx, cy, cx, cy + 50 * k, TURUNCU) + txt(cx + 8, cy + 50 * k - 2, 'G = 50 N', { a: 'start', size: 13.5, c: TURUNCU });
    b += nokta(cx, cy) + txt(100, 250, 'Üstten bastırma: N = G + F', { size: 13.5, w: 700, c: '#334155' }); }
  b += sep(205);
  // (b) 37° yukarı 50 N çekme
  { const gy = 190, cx = 290, cy = gy - 22, Fx = 40 * k, Fy = 30 * k;
    b += zemin(215, 400, gy) + kutuC(cx - 28, gy - 44, 56, 44, '');
    b += ok(cx, cy, cx + Fx, cy - Fy, PEMBE) + txt(cx + Fx + 4, cy - Fy - 6, 'F = 50 N', { a: 'start', size: 13.5, c: PEMBE });
    b += ok(cx, cy, cx, cy - Fy, GRI, 2.2, 9, '5 4') + txt(cx + 5, cy - Fy - 4, '30 N', { a: 'start', size: 12.5, c: GRI });
    b += `<line x1="${cx}" y1="${cy}" x2="${cx + 62}" y2="${cy}" stroke="${GRI}" stroke-width="1.3" stroke-dasharray="5 4"/>`;
    b += `<path d="M ${cx + 44} ${cy} A 44 44 0 0 0 ${cx + 44 * 0.8} ${cy - 44 * 0.6}" fill="none" stroke="${GRI}" stroke-width="1.4"/>` + txt(cx + 50, cy - 6, '37°', { a: 'start', size: 12.5, c: '#334155' });
    b += ok(cx - 18, cy, cx - 18, cy - 20 * k, YESIL) + txt(cx - 14, cy - 20 * k - 8, 'N = 20 N', { a: 'end', size: 13.5, c: YESIL });
    b += ok(cx, cy, cx, cy + 50 * k, TURUNCU) + txt(cx + 8, cy + 50 * k - 2, 'G = 50 N', { a: 'start', size: 13.5, c: TURUNCU });
    b += nokta(cx, cy) + txt(305, 250, 'Açılı çekme: N = G − 30', { size: 13.5, w: 700, c: '#334155' }); }
  b += sep(410);
  // (c) 37° eğik düzlem
  { const x0 = 425, yb = 220;
    b += `<polygon points="${x0},${yb} ${x0 + 180},${yb} ${x0},${yb - 135}" fill="#f8fafc" stroke="${GRI}" stroke-width="2.4"/>`;
    b += `<path d="M ${x0 + 150} ${yb} A 30 30 0 0 0 ${x0 + 150 - 30 * 0.8 + 0.01} ${yb - 30 * 0.6}" fill="none" stroke="${GRI}" stroke-width="1.4"/>` + txt(x0 + 116, yb - 6, '37°', { a: 'end', size: 12.5, c: '#334155' });
    const ux = 0.8, uy = 0.6, nx = 0.6, ny = -0.8, px = x0 + 0.42 * 180, py = yb - 135 + 0.42 * 135;
    const cx = px + nx * 20, cy = py + ny * 20;
    b += `<rect x="${cx - 24}" y="${cy - 20}" width="48" height="40" rx="5" fill="#f1ecfd" stroke="${MOR}" stroke-width="2.2" transform="rotate(36.87 ${cx} ${cy})"/>`;
    b += ok(cx, cy, cx + nx * 40 * k, cy + ny * 40 * k, YESIL) + txt(cx + nx * 40 * k + 6, cy + ny * 40 * k + 2, 'N = 40 N', { a: 'start', size: 13.5, c: YESIL });
    b += ok(cx, cy, cx, cy + 50 * k, TURUNCU) + txt(cx - 8, cy + 50 * k - 4, 'G = 50 N', { a: 'end', size: 13.5, c: TURUNCU });
    b += nokta(cx, cy) + txt(510, 250, 'Eğik düzlem: N = G × cos 37°', { size: 13.5, w: 700, c: '#334155' });
    void ux; void uy; }
  b += sep(615);
  // (d) duvar
  { const wx = 650, cy = 120;
    b += `<line x1="${wx}" y1="30" x2="${wx}" y2="210" stroke="${GRI}" stroke-width="3"/>` + Array.from({ length: 11 }, (_, i) => `<line x1="${wx - 2}" y1="${36 + i * 16}" x2="${wx - 14}" y2="${44 + i * 16}" stroke="#cbd5e1" stroke-width="1.5"/>`).join('');
    b += kutuC(wx + 2, cy - 30, 30, 60, '');
    b += ok(wx + 34 + 30 * k, cy - 14, wx + 34, cy - 14, PEMBE) + txt(wx + 42, cy - 26, 'F = 30 N', { a: 'start', size: 13.5, c: PEMBE });
    b += ok(wx + 2, cy + 14, wx + 2 + 30 * k, cy + 14, YESIL) + txt(wx + 2 + 30 * k + 6, cy + 19, 'N = 30 N', { a: 'start', size: 13.5, c: YESIL });
    b += txt(705, 250, 'Duvar: N = F', { size: 13.5, w: 700, c: '#334155' }); }
  return svg(b, 790, 266, mm);
};

// 5) Kayan kasa: 10 kg, F = 70 N, k = 0,3 → f_k = 30 N. Ölçek 1,2 px/N.
const fKasa = (mm = 70) => {
  const k = 1.2, cx = 190, gy = 190, cy = gy - 24;
  let b = zemin(30, 380, gy) + kutuC(cx - 26, gy - 48, 52, 48, '');
  b += ok(cx, cy, cx, cy - 100 * k, YESIL) + txt(cx + 10, cy - 100 * k + 14, 'N = 100 N', { a: 'start', size: 15, c: YESIL });
  b += ok(cx + 26, cy, cx + 26 + 70 * k, cy, PEMBE) + txt(cx + 26 + 70 * k - 30, cy - 12, 'F = 70 N', { a: 'middle', size: 15, c: PEMBE });
  b += ok(cx - 26, gy - 3, cx - 26 - 30 * k, gy - 3, TURUNCU) + txt(cx - 26 - 30 * k - 6, gy - 10, `${sub('f', 'k')}= 30 N`, { a: 'end', size: 15, c: TURUNCU });
  b += txt(cx, 22, '10 kg kasa, kayıyor', { size: 14, w: 700, c: '#4c1d95' });
  b += nokta(cx, cy);
  return svg(b, 400, 206, mm);
};

// Soru 3: eğik düzlemde aşağı kayan kutu (kuvvetsiz şekil).
const fEgikS3 = (mm = 52) => {
  let b = `<polygon points="40,30 40,220 293,220" fill="#f8fafc" stroke="${GRI}" stroke-width="2.6"/>`;
  b += `<path d="M 253 220 A 40 40 0 0 1 261 196" fill="none" stroke="${GRI}" stroke-width="1.6"/>` + txt(244, 210, '37°', { a: 'end', size: 15, c: '#334155' });
  const px = 40 + 0.42 * 253, py = 30 + 0.42 * 190, cx = px + 0.6 * 22, cy = py - 0.8 * 22;
  b += `<rect x="${cx - 26}" y="${cy - 22}" width="52" height="44" rx="5" fill="#f1ecfd" stroke="${MOR}" stroke-width="2.2" transform="rotate(36.87 ${cx} ${cy})"/>`;
  b += txt(cx, cy + 5, '5 kg', { size: 14, c: '#4c1d95', hw: 0 });
  b += ok(cx + 30, cy - 46, cx + 30 + 48, cy - 46 + 36, MAVI, 2.6, 10) + txt(cx + 86, cy - 2, 'kayıyor', { a: 'start', size: 14, c: MAVI });
  return svg(b, 340, 236, mm);
};
// Soru 4: duvara bastırılan kitap.
const fDuvar = (mm = 36) => {
  let b = `<line x1="70" y1="20" x2="70" y2="200" stroke="${GRI}" stroke-width="3"/>` +
    Array.from({ length: 11 }, (_, i) => `<line x1="68" y1="${26 + i * 16}" x2="56" y2="${34 + i * 16}" stroke="#cbd5e1" stroke-width="1.5"/>`).join('');
  b += `<rect x="72" y="70" width="26" height="80" rx="3" fill="#fde68a" stroke="#b45309" stroke-width="2.2"/>`;
  b += ok(190, 110, 102, 110, PEMBE) + txt(150, 98, 'F', { size: 17, c: PEMBE, it: true });
  return svg(b, 220, 210, mm);
};
// Soru 6: 37° aşağı doğru itme, F = 50 N (ölçek 1,6 px/N).
const fItme = (mm = 60) => {
  const k = 1.6, gy = 170, bx = 200, by = gy - 50;
  let b = zemin(40, 380, gy) + kutuC(bx, by, 64, 50, '5 kg');
  const ex = bx, ey = by + 4, sx = ex - 40 * k, sy = ey - 30 * k;
  b += ok(sx, sy, ex, ey, PEMBE) + txt(sx - 4, sy - 8, 'F = 50 N', { a: 'middle', size: 15, c: PEMBE });
  b += `<line x1="${sx}" y1="${sy}" x2="${sx + 70}" y2="${sy}" stroke="${GRI}" stroke-width="1.4" stroke-dasharray="5 4"/>`;
  b += `<path d="M ${sx + 40} ${sy} A 40 40 0 0 1 ${sx + 32} ${sy + 24}" fill="none" stroke="${GRI}" stroke-width="1.4"/>` + txt(sx + 50, sy + 24, '37°', { a: 'start', size: 13.5, c: '#334155' });
  b += ok(bx + 80, by - 20, bx + 140, by - 20, YESIL, 2.6, 10) + txt(bx + 148, by - 15, 'sabit hız', { a: 'start', size: 14, c: YESIL });
  return svg(b, 400, 186, mm);
};

const tDeney = `<table class="t"><tr><th>Blok + ek kütle (kg)</th><th>1</th><th>2</th><th>3</th><th>4</th></tr>
<tr><td>Tepki kuvveti N (N)</td><td>10</td><td>20</td><td>30</td><td>40</td></tr>
<tr><td>Tahta masada kuvvetölçer (N)</td><td>2</td><td>4</td><td>6</td><td>8</td></tr>
<tr><td>Halıda kuvvetölçer (N)</td><td>5</td><td>10</td><td>15</td><td>20</td></tr></table>`;
const tS8 = `<table class="t" style="margin:2mm 0"><tr><th>Deney</th><th>Blok kütlesi</th><th>Zemin</th><th>Zemine değen yüzey</th></tr>
<tr><td>1</td><td>2 kg</td><td>tahta</td><td>geniş yüz</td></tr>
<tr><td>2</td><td>2 kg</td><td>halı</td><td>geniş yüz</td></tr>
<tr><td>3</td><td>4 kg</td><td>tahta</td><td>geniş yüz</td></tr>
<tr><td>4</td><td>2 kg</td><td>tahta</td><td>dar yüz</td></tr>
<tr><td>5</td><td>4 kg</td><td>halı</td><td>dar yüz</td></tr></table>`;
const tS10 = `<table class="t" style="margin:2mm 0;width:auto"><tr><th>Blok + ek kütle (kg)</th><th>2</th><th>3</th><th>5</th></tr>
<tr><td>Kuvvetölçer (N)</td><td>6</td><td>9</td><td>15</td></tr></table>`;

// --- PDF gövdesi ---
const govde = [
  kutu('sari', 'Bu notta', 'Sürtünme kuvvetinin neye bağlı olduğunu bir deneyle bulacak, $f = k \\cdot N$ modelini kuracak, tepki kuvvetini farklı durumlarda hesaplayacak ve modeli Newton’ın II. yasasıyla kullanacaksın. Bütün notta <b>g = 10 m/s²</b>, sin 37° = 0,6 ve cos 37° = 0,8 alınır.'),

  bolum(1, 'Deney: sürtünme neye bağlı?', `
<div class="ikili s"><div>${sekil(fDeney(70), 'Blok, kuvvetölçerle sabit hızla çekilir. Sabit hızda bileşke sıfırdır, kuvvetölçer kinetik sürtünmeyi gösterir.')}
${tDeney}</div><div>${sekil(fGrafik(74), 'Ölçümler ve sürtünme–tepki kuvveti grafiği.')}</div></div>
<p><b>Gözlem 1:</b> Kütle, dolayısıyla tepki kuvveti 2 katına çıkınca sürtünme de 2 katına çıkıyor. Grafik <b>orijinden geçen bir doğru</b>: sürtünme, tepki kuvvetiyle doğru orantılı.</p>
<p><b>Gözlem 2:</b> Aynı tepki kuvvetinde halıdaki sürtünme tahtadakinden büyük. Doğrunun <b>eğimi yüzeylerin cinsine</b> bağlı. Bu eğime <b>sürtünme katsayısı</b> denir: tahtada $\\dfrac{8}{40} = 0{,}2$, halıda $\\dfrac{20}{40} = 0{,}5$.</p>`),

  bolum(2, 'Model: f = k · N', `
<div class="ikili">
${kutu('ana', 'Kinetik sürtünme', '$$f_k = k \\cdot N$$ $k$: kinetik sürtünme katsayısı, $N$: tepki (normal) kuvveti. Tepki kuvveti değişmedikçe cisim kaydığı sürece $f_k$ sabittir.')}
${kutu('ana', 'Statik sürtünme', '$$0 \\le f_s \\le k_s \\cdot N$$ $k_s \\cdot N$ yalnız <b>en büyük</b> statik sürtünmedir. Cisim duruyorsa $f_s$, kaymayı önleyecek kadardır.')}
</div>
<p>$k = f / N$ iki kuvvetin oranıdır, bu yüzden <b>birimi yoktur</b>. Aynı yüzey çifti için genellikle $k_s > k$ olur; kımıldatmanın kaydırmaktan zor olması bu yüzdendir. Katsayı, yüzeylerin cinsine ve durumuna (pürüz, ıslaklık, yağ) bağlıdır: kuru asfaltta lastik için büyük, buzda çok küçüktür.</p>
${sekil(fTugla(116), 'Aynı 2 kg tuğla, kinetik sürtünme katsayısı 0,3 olan zeminde. Değen yüzeyin alanı değişti, N ve k değişmedi: sürtünme yine 6 N.')}
<table class="t"><tr><th>Değişken</th><th>Sürtünme kuvveti buna bağlı mı?</th></tr>
<tr><td><b>Tepki kuvveti</b> ($N$)</td><td>Evet. $N$ 2 katına çıkarsa sürtünme de 2 katına çıkar.</td></tr>
<tr><td><b>Yüzeylerin cinsi ve durumu</b></td><td>Evet. Bu etki katsayının ($k$, $k_s$) içindedir.</td></tr>
<tr><td><b>Değen yüzeyin alanı</b></td><td>Hayır. Tuğlayı hangi yüzü üstüne koysan sürtünme aynıdır.</td></tr>
<tr><td><b>Cismin hızı</b></td><td>Hayır (kinetik sürtünme, bu modelde). Günlük hızlarda yavaş ya da hızlı kayan blokta yaklaşık aynıdır.</td></tr></table>`),

  bolum(3, 'Tepki kuvveti her zaman mg değildir', `
<p>Modeldeki $N$, yüzeyin cisme <b>dik</b> uyguladığı kuvvettir. Yüzeye dik doğrultuda cisim hızlanmıyorsa, bu doğrultudaki kuvvetler dengededir. Aşağıdaki bütün durumlarda kütle 5 kg, ağırlık $G = 50$ N.</p>
${sekil(fNormal(168), 'Yeşil oklar tepki kuvvetidir. Oklar kuvvetlerle orantılı çizildi (kesikli ok: kuvvetin düşey bileşeni).')}
<table class="t"><tr><th>Durum</th><th>Tepki kuvveti</th><th>Cisim kayıyorsa $f_k$ ($k = 0{,}5$)</th></tr>
<tr><td>Yatay zemin, başka düşey kuvvet yok</td><td>$N = G = 50$ N</td><td>25 N</td></tr>
<tr><td>Üstten 20 N’la bastırılıyor</td><td>$N = 50 + 20 = 70$ N</td><td>35 N</td></tr>
<tr><td>Yatayla yukarı 37° açılı 50 N’la çekiliyor</td><td>$N = 50 - 50 \\times 0{,}6 = 20$ N</td><td>10 N</td></tr>
<tr><td>37° eğik düzlemde</td><td>$N = 50 \\times 0{,}8 = 40$ N</td><td>20 N</td></tr>
<tr><td>Düşey duvara 30 N’la yatay bastırılıyor</td><td>$N = F = 30$ N</td><td>15 N</td></tr></table>`),

  bolum(4, 'Modelle hesap: önce N, sonra sınır, sonra F = ma', `
<div class="ikili s"><div>${sekil(fKasa(68), 'Ağırlık (100 N) okla gösterilmedi; N ile dengede.')}
${kutu('sari', 'Sıra', '<b>1.</b> Tepki kuvvetini bul. <b>2.</b> En büyük statik sürtünme olan $k_s N$ değerini uygulanan kuvvetle karşılaştır. <b>3.</b> Cisim kayıyorsa $f_k = kN$ al ve $F_{net} = ma$ yaz.')}</div><div>
<p>10 kg kasa yatay zeminde. $k_s = 0{,}5$, $k = 0{,}3$. $N = 100$ N olduğundan en büyük statik sürtünme $50$ N, kinetik sürtünme $30$ N.</p>
<table class="t"><tr><th>F (N)</th><th>Durum</th><th>f (N)</th><th>a (m/s²)</th></tr>
<tr><td>30</td><td>duruyor</td><td>30 (statik)</td><td>0</td></tr>
<tr><td>50</td><td>kaymak üzere</td><td>50 (en büyük)</td><td>0</td></tr>
<tr><td>70</td><td>kayıyor</td><td>30 (kinetik)</td><td>$\\dfrac{70 - 30}{10} = 4$</td></tr>
<tr><td>90</td><td>kayıyor</td><td>30 (kinetik)</td><td>$\\dfrac{90 - 30}{10} = 6$</td></tr></table>
${kutu('ana', 'Kuvvet kesilirse', 'Yatayda tek kuvvet sürtünmedir: $kmg = ma$, yani $a = kg = 3$ m/s². Kayarak yavaşlayan cismin ivmesi <b>kütlesine bağlı değildir</b>.')}
</div></div>`),

  hatalar([
    ['Sürtünme kuvveti her zaman $k_s \\cdot N$’dir.', '$k_s N$ yalnız en büyük statik sürtünmedir. 50 N sınırlı kasa 30 N’la itilirse sürtünme 30 N’dur.'],
    ['Tepki kuvveti her zaman $mg$’dir.', 'Eğik düzlemde $mg \\cos\\theta$, açılı çekmede ve bastırmada farklı, duvarda bastırma kuvvetine eşittir.'],
    ['Değen yüzey büyüdükçe sürtünme artar.', 'Model alana bağlı değildir. Tuğla hangi yüzü üstünde çekilirse çekilsin sürtünme aynıdır.'],
    ['Sürtünme katsayısının birimi N’dur.', '$k = f / N$, iki kuvvetin oranı: birimi yoktur.'],
    ['Ağır cisim kayarken daha çabuk durur.', 'Yatay zeminde sürtünme de kütleyle orantılı artar: $a = kg$. Aynı yüzeyde aynı hızla kayan cisimler aynı yolda durur.'],
  ]),

  ornek(1, 'YAĞMURDA FREN', `
<p>Bir otomobil düz yolda 24 m/s hızla (yaklaşık 86 km/h) giderken sürücü frene sert basıyor ve tekerlekler kilitlenip kayıyor. Lastik ile kuru asfalt arasında kinetik sürtünme katsayısı yaklaşık 0,8, ıslak asfaltta 0,4’tür.</p>
<p><b>Kuru yol:</b> $a = k\\,g = 8$ m/s². Durma süresi $t = \\dfrac{24}{8} = 3$ s. Ortalama hız 12 m/s, durma yolu $x = 12 \\times 3 = 36$ m.</p>
<p><b>Islak yol:</b> $a = 4$ m/s², $t = 6$ s, $x = 12 \\times 6 = 72$ m. Katsayı yarıya inince durma yolu <b>2 katına</b> çıkar.</p>
<p>Hesapta kütle hiç kullanılmadı: aynı hızla kayan bir kamyon da (lastikler aynı kabul edilirse) aynı yolda durur. Yağmurda takip mesafesini artırmanın sebebi budur.</p>`),

  ornek(2, 'AÇILI ÇEKME (MEB TARZI)', `
<p>Yatay zemindeki 5 kg kütleli bloğa, yatayla yukarı doğru 37° açı yapan 50 N’luk kuvvet uygulanıyor. Blok ile zemin arasında $k_s = 0{,}6$ ve $k = 0{,}5$.</p>
<p><b>a) Tepki kuvveti.</b> Kuvvetin düşey bileşeni $50 \\times 0{,}6 = 30$ N bloğu yukarı çeker: $N = 50 - 30 = 20$ N.</p>
<p><b>b) Blok kayar mı?</b> En büyük statik sürtünme $0{,}6 \\times 20 = 12$ N. Yatay bileşen $50 \\times 0{,}8 = 40$ N daha büyük: blok kayar.</p>
<p><b>c) İvme.</b> $f_k = 0{,}5 \\times 20 = 10$ N, $a = \\dfrac{40 - 10}{5} = 6$ m/s².</p>
<p><b>d) Aynı 50 N yatay uygulansaydı?</b> $N = 50$ N, $f_k = 25$ N, $a = \\dfrac{50 - 25}{5} = 5$ m/s². Açılı çekmede yatay bileşen küçüldü ama tepki kuvveti ve sürtünme daha çok azaldı: ivme daha büyük çıktı.</p>`),

  `<h2 class="b"><span class="n">?</span>Sorular</h2>`,
  soru(1, { metin: 'X ve Y yüzeylerinde kayan bloklara etki eden kinetik sürtünme kuvvetinin tepki kuvvetine göre grafiği şekildeki gibidir.', sekil: fGrafikS1(60),
    kok: 'Buna göre<br>I. X yüzeyinin kinetik sürtünme katsayısı, Y’ninkinin 2 katıdır.<br>II. Tepki kuvveti 30 N iken Y yüzeyindeki sürtünme kuvveti 6 N’dur.<br>III. Aynı blok X yüzeyinde, Y yüzeyindekinin yarısı kadar kuvvetle sabit hızla çekilebilir.<br>yargılarından hangileri doğrudur?',
    siklar: ['Yalnız I', 'Yalnız III', 'I ve II', 'II ve III', 'I, II ve III'], k: 5 }),
  soru(2, { metin: 'Özdeş tuğlalar aynı yatay zeminde kuvvetölçerlerle sabit hızla çekiliyor. I’de tuğla geniş yüzü, II’de dar yüzü üstünde duruyor; III’te iki tuğla üst üste konmuş ve alttaki çekiliyor.', sekil: fTuglaS2(118),
    kok: 'Kuvvetölçerlerin gösterdiği F₁, F₂ ve F₃ değerleri arasındaki ilişki nedir?',
    siklar: ['F₁ = F₂ = F₃', 'F₁ &lt; F₂ &lt; F₃', 'F₂ &lt; F₁ &lt; F₃', 'F₁ = F₂ &lt; F₃', 'F₃ &lt; F₁ = F₂'], k: 5 }),
  soru(3, { metin: 'Eğim açısı 37° olan eğik düzlemde 5 kg kütleli kutu aşağı doğru kayıyor. Kutu ile eğik düzlem arasındaki kinetik sürtünme katsayısı 0,5’tir.', sekil: fEgikS3(50),
    kok: 'Kutunun ivmesinin büyüklüğü kaç m/s²’dir?',
    siklar: ['1', '2', '3', '4', '6'], k: 5 }),
  soru(4, { metin: '2 kg kütleli bir kitap, düşey duvara yatay F kuvvetiyle bastırılarak tutuluyor. Kitap ile duvar arasındaki en büyük statik sürtünme kuvveti, tepki kuvvetinin yarısıdır.', sekil: fDuvar(30),
    kok: 'Kitabın kaymadan durması için F en az kaç N olmalıdır?',
    siklar: ['10', '20', '30', '40', '80'], k: 5 }),
  soru(5, { metin: 'Aynı malzemeden yapılmış 2 kg ve 4 kg kütleli iki kutu, aynı yatay zeminde 6 m/s hızla kaydırılıp serbest bırakılıyor. Kutulara etki eden kinetik sürtünme kuvvetleri $f_1$ ve $f_2$, durana kadar aldıkları yollar $x_1$ ve $x_2$’dir.',
    kok: 'Buna göre aşağıdakilerden hangisi doğrudur?',
    siklar: ['$f_1 = f_2$ ve $x_1 = x_2$', '$f_2 = 2f_1$ ve $x_1 = x_2$', '$f_2 = 2f_1$ ve $x_2 = 2x_1$', '$f_1 = f_2$ ve $x_1 = 2x_2$', '$f_2 = 2f_1$ ve $x_1 = 2x_2$'], k: 3 }),
  soru(6, { metin: 'Yatay zemindeki 5 kg kütleli kutu, yatayla aşağı doğru 37° açı yapan 50 N’luk kuvvetle itildiğinde sabit hızla kayıyor.', sekil: fItme(58),
    kok: 'Kutu kayarken bu kuvvet kaldırılıp yerine hareket yönünde 40 N’luk yatay kuvvet uygulanırsa kutunun ivmesi kaç m/s² olur?',
    siklar: ['1', '2', '3', '5', '8'], k: 5 }),
  soru(7, { metin: 'Yatay zemindeki 10 kg kütleli dolap ile zemin arasında statik sürtünme katsayısı 0,4, kinetik sürtünme katsayısı 0,3’tür. Dolaba yatay kuvvet uygulanıyor.',
    kok: 'Buna göre<br>I. Kuvvet 30 N iken dolaba etki eden sürtünme kuvveti 30 N’dur.<br>II. Kuvvet 50 N iken dolabın ivmesi 2 m/s²’dir.<br>III. Dolabın üstüne 10 kg’lık koli konursa dolabı kımıldatmak için 80 N’dan büyük kuvvet gerekir.<br>yargılarından hangileri doğrudur?',
    siklar: ['Yalnız I', 'Yalnız II', 'I ve III', 'II ve III', 'I, II ve III'], k: 5 }),
  soru(8, { metin: `Bir öğrenci farklı blokları kuvvetölçerle sabit hızla çekerek beş deney yapıyor.${tS8}`,
    kok: 'Sürtünme kuvvetinin zeminin cinsine bağlı olup olmadığını test etmek için hangi iki deneyin sonuçlarını karşılaştırmalıdır?',
    siklar: ['1 ve 2', '1 ve 3', '1 ve 4', '2 ve 5', '3 ve 5'], k: 5 }),
  soru(9, { metin: 'Kinetik sürtünme katsayısı ile ilgili<br>I. Birimi yoktur.<br>II. Yüzeylerin cinsine ve durumuna bağlıdır.<br>III. Kayan cismin kütlesi 2 katına çıkarsa katsayı da 2 katına çıkar.',
    kok: 'yargılarından hangileri doğrudur?',
    siklar: ['Yalnız I', 'Yalnız II', 'I ve II', 'I ve III', 'I, II ve III'], k: 5 }),
  soru(10, { metin: `<b>Açık uçlu (10 puan).</b> Defne, tahta bloğun üstüne ek kütleler koyarak bloğu yatay masada kuvvetölçerle sabit hızla çekiyor ve ölçümlerini tabloya yazıyor.${tS10}`,
    kok: 'a) Her ölçüm için tepki kuvvetini yazınız ve sürtünme kuvveti–tepki kuvveti grafiğini çiziniz. <span style="white-space:nowrap">(3 puan)</span><br>b) Blok ile masa arasındaki kinetik sürtünme katsayısını bulunuz. <span style="white-space:nowrap">(2 puan)</span><br>c) Toplam kütlenin 2 kg olduğu ölçüm, blok geniş yüzü yerine dar yüzü üstünde çekilerek tekrarlanırsa kuvvetölçer kaç N gösterir? Gerekçesiyle yazınız. <span style="white-space:nowrap">(2 puan)</span><br>d) Toplam kütlesi 2 kg olan blok kayarken 16 N’luk yatay kuvvetle çekilirse ivmesi kaç m/s² olur? <span style="white-space:nowrap">(3 puan)</span>', ek: '<div style="height:10mm"></div>' }),

  cevaplar([
    ['C', 'Eğimler: X için $\\dfrac{16}{40} = 0{,}4$, Y için $\\dfrac{8}{40} = 0{,}2$. $k_X = 2k_Y$ (I doğru). Y’de $0{,}2 \\times 30 = 6$ N (II doğru). Aynı blokta N aynı, X’teki sürtünme Y’dekinin 2 katı; sabit hız için gereken kuvvet yarısı değil 2 katıdır (III yanlış).'],
    ['D', 'Sabit hızda $F = f_k = kN$. I ve II’de N ve k aynı, yalnız değen yüzeyin alanı farklı: $F_1 = F_2$. III’te N iki katı: $F_3 = 2F_1$.'],
    ['B', '$G = 50$ N. Eğim boyunca aşağı bileşen $50 \\times 0{,}6 = 30$ N. $N = 50 \\times 0{,}8 = 40$ N, $f_k = 0{,}5 \\times 40 = 20$ N, eğim boyunca yukarı. $a = \\dfrac{30 - 20}{5} = 2$ m/s².'],
    ['D', 'Düşeyde sürtünme ağırlığı dengelemeli: $f_s = 20$ N. En büyük statik sürtünme $\\dfrac{N}{2}$’dir ve $N = F$’dir. Kaymaması için $\\dfrac{F}{2} \\ge 20$ olmalı, yani $F \\ge 40$ N.'],
    ['B', 'Aynı malzeme ve zemin: k aynı. $f = kmg$, kütle 2 katı olunca $f_2 = 2f_1$. İvme $a = kg$ ikisinde aynı, ilk hızlar da aynı: $x_1 = x_2$.'],
    ['C', 'İtmede $N = 50 + 50 \\times 0{,}6 = 80$ N, yatay bileşen $50 \\times 0{,}8 = 40$ N. Sabit hız: $f_k = 40$ N, $k = \\dfrac{40}{80} = 0{,}5$. Yatay 40 N’la: $N = 50$ N, $f_k = 25$ N, $a = \\dfrac{40 - 25}{5} = 3$ m/s².'],
    ['E', '$N = 100$ N: en büyük statik 40 N, kinetik 30 N. 30 N &lt; 40 N, dolap kımıldamaz, $f_s = 30$ N (I). 50 N &gt; 40 N, kayar: $a = \\dfrac{50 - 30}{10} = 2$ m/s² (II). Koliyle $N = 200$ N, sınır $0{,}4 \\times 200 = 80$ N (III).'],
    ['A', 'Yalnız zemin değişmeli, kütle ve değen yüzey aynı kalmalı: 1 (tahta) ve 2 (halı). 1 ve 3’te kütle, 1 ve 4’te değen yüzey değişiyor.'],
    ['C', '$k = f/N$ iki kuvvetin oranıdır, birimsizdir (I). Yüzeylerin cinsine, pürüzüne, ıslaklığına bağlıdır (II). Kütle artınca $N$ ve $f$ birlikte artar, oranları değişmez (III yanlış).'],
    ['–', 'a) $N$ = 20, 30, 50 N. Noktalar (20; 6), (30; 9), (50; 15) orijinden geçen bir doğru üzerindedir. (3 puan) b) $k = \\dfrac{6}{20} = 0{,}3$ (eğim). (2 puan) c) 6 N. Sürtünme değen yüzeyin alanına bağlı değildir; N ve k değişmedi. (2 puan) d) $f_k = 6$ N, $a = \\dfrac{16 - 6}{2} = 5$ m/s². (3 puan)'],
  ]),
  sonraki('Limit hız: hava direnci ve paraşüt'),
].join('\n');

// --- Instagram slaytları ---
const slaytlar = [
  { pill: 'DENEY', h: 'Sürtünme <em>neye bağlı?</em>', svg: fGrafik(), bd: 'Bloğun ağırlığını 2 katına çıkar: tepki kuvveti de sürtünme de <b>2 katına</b> çıkar. Halıda doğru daha dik: eğim <b>yüzeyin cinsine</b> bağlı.' },
  { pill: 'MODEL', h: '<em>f = k · N</em>', bd: 'Sürtünme, tepki kuvvetiyle <b>doğru orantılı</b>. Orantı sabiti $k$: <b>sürtünme katsayısı</b>.', lst: ['<b>Kinetik:</b> $f_k = k \\cdot N$, N değişmezse kayarken sabit.', '<b>Statik:</b> en fazla $k_s \\cdot N$. Duran cisimde <b>daha az</b> olabilir.', '<b>k birimsiz:</b> iki kuvvetin oranı.', 'Genellikle $k_s > k$: kımıldatmak, kaydırmaktan zor.'] },
  { pill: 'BAĞLI DEĞİL', h: 'Geniş yüz mü, dar yüz mü? <em>Fark etmez</em>', svg: fTugla(), bd: 'Değen yüzeyin <b>alanı</b> ve cismin <b>hızı</b> kinetik sürtünmeyi (yaklaşık olarak) değiştirmez. Belirleyen: <b>N</b> ve <b>k</b>.' },
  { pill: 'TEPKİ KUVVETİ', h: 'N her zaman <em>mg</em> değil', svg: fNormal(), bd: 'Bastırınca N artar, yukarı açılı çekince azalır, eğik düzlemde $G\\cos 37°$, duvarda <b>N = F</b>.' },
  { pill: 'HESAP', h: 'Önce N, sonra <em>sınır</em>, sonra F = ma', lst: ['10 kg kasa: $N = 100$ N, $k_s = 0{,}5$, $k = 0{,}3$.', 'En büyük statik <b>50 N</b>, kinetik <b>30 N</b>.', '30 N’la it: kımıldamaz, sürtünme <b>30 N</b>.', '70 N’la it: kayar, $a = \\dfrac{70 - 30}{10} =$ <b>4 m/s²</b>.'] },
  { pill: 'DİKKAT', h: 'En sık <em>3 hata</em>', lst: ['<span class="x">✗</span> Sürtünme hep $k_s N$.<br><span class="v">✓</span> O yalnız en büyük statik değer.', '<span class="x">✗</span> N her zaman mg.<br><span class="v">✓</span> Eğik düzlem, açılı kuvvet, duvar: farklı.', '<span class="x">✗</span> Geniş yüzeyde sürtünme büyük.<br><span class="v">✓</span> Alana bağlı değil.'] },
  { pill: 'SIRA SENDE', h: 'Açıyla it, sonra <em>yatay çek</em>', bd: '5 kg kutu, yatayla aşağı doğru 37° açı yapan 50 N’luk kuvvetle itilince sabit hızla kayıyor. Kayarken yerine hareket yönünde 40 N yatay kuvvet uygulanırsa ivme kaç m/s²?', svg: fItme().replace('max-width:100%', 'max-width:100%;max-height:250px'), sik: ['1', '2', '3', '5', '8'], bant: ['Cevabını yorumlara yaz 👇', 'Çözüm PDF’te'] },
  { pill: 'GÜNLÜK HAYATTA', h: 'Yağmurda fren yolu <em>neden uzar?</em>', lst: ['24 m/s hızla kayarak fren. Kuru asfaltta $k \\approx 0{,}8$: $a = 8$ m/s², durma yolu <b>36 m</b>.', 'Islak asfaltta $k \\approx 0{,}4$: $a = 4$ m/s², durma yolu <b>72 m</b>.', 'Kütle hesaba girmez: $a = k\\,g$. Yağmurda <b>takip mesafesini aç</b>.'] },
];

module.exports = {
  sinif: 11, no: 6, gun: 'Cuma',
  slug: '11-fizik-notlari-6-surtunme-matematiksel-model',
  konuKisa: 'Sürtünme kuvvetinin matematiksel modeli',
  pdfBaslik: 'Sürtünme Kuvvetinin Matematiksel Modeli',
  baslik: 'Sürtünme Kuvvetinin Matematiksel Modeli',
  alt: 'Sürtünme neye bağlı, $f = k \\cdot N$ modeli, farklı durumlarda tepki kuvveti ve modelle Newton’ın II. yasası. Konu özeti, sık yapılan 5 hata, 2 çözümlü örnek, 10 soru ve çözümleri.',
  slaytBaslik: 'Sürtünmenin <span style="color:#8b5cf6">matematiksel modeli</span>',
  slaytAlt: 'f = k · N: sürtünme neye bağlı, neye bağlı değil?',
  promoKonu: 'Sürtünme kuvveti',
  pdfOzet: 'Özet, 5 sık hata, 2 çözümlü örnek, <b>10 soru ve çözümleri.</b>',
  govde, slaytlar,
  aciklama: `
Yağmurda fren yolu neden 2 katına çıkabilir? 🤔 Cevap tek bir formülde: f = k · N.

Kaydırınca: sürtünme neye bağlı (deney ve grafik), f = k · N modeli, değen yüzeyin alanı fark eder mi, tepki kuvveti neden her zaman mg değil, adım adım hesap, en sık 3 hata ve bir mini soru.

Notun tamamı ücretsiz PDF: özet, 5 sık hata, 2 çözümlü örnek, 10 soru ve çözümleri.
1) Takip et
2) Profildeki linke dokun
3) 11. sınıf bölümünden notu indir (üyelik yok)

7. slayttaki sorunun cevabını yorumlara yaz 👇
Her Cuma 11. sınıf için yeni not.

#11sınıf #11sınıffizik #maarifmodeli #fizik #fiziknotları #sürtünmekuvveti #sürtünmekatsayısı #benfizikyapamiyorum`,
  ilkYorum: '📌 PDF profildeki linkte: benfizikyapamiyorum.com/ucretsiz/pdf. 7. slaytın cevabı PDF’in çözüm sayfasında (6. soru). Gelecek hafta: limit hız.',
  hub: {
    etiket: '11. SINIF · MAARİF MODELİ · NOT #6',
    baslik: 'Sürtünme kuvvetinin matematiksel modeli',
    aciklama: 'Sürtünme neye bağlı, f = k · N modeli, farklı durumlarda tepki kuvveti ve modelle F = ma. Sık yapılan 5 hata, 2 çözümlü örnek, 10 soru ve çözümleri.',
    takvimLink: 'Not #6 · Sürtünme kuvvetinin modeli ↓',
    tarih: '2026-12-04',
    devam: { href: '/11-sinif-fizik-paketi.html', img: '/img/fizik11/set.webp', lab: 'not11_yap', b: 'Devamı: Yapabilirim 11 · Sürtünme kuvveti', span: 'Konu notu, kavram kartları, yeni nesil sorular, adım adım çözümler', em: '₺599 →' },
  },
};
