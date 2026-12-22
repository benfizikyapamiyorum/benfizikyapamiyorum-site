// 9. sınıf · Not #7 · Sürat ve hız atölyesi · FİZ.9.2.6 (dijital kitap 9.2.5 Hareketin Temel Kavramları)
// Kapsam: ortalama sürat, ortalama hız, anlık sürat (hız göstergesi), km/h ile m/s arasında dönüşüm, düzlemde ve pistte ortalama hız.
// İvme ve grafikler bu notta YOK (gelecek haftalar). Sayılar: hepsi tam sayı. Pistte π = 3.
const { kare, txt, ok, bolum, kutu, sekil, hatalar, ornek, soru, cevaplar, sonraki } = require('../lib');

const MAVI = '#2563eb', TURUNCU = '#ea580c', YESIL = '#0f766e', MOR = '#7c3aed', KIRMIZI = '#be185d', GRI = '#64748b', KOYU = '#1d2b53';
const svg = (W, H, w, b) => `<svg class="sk" viewBox="0 0 ${W} ${H}" style="width:${w || W * 0.26}mm;max-width:100%">${b}</svg>`;

// Doğru üzerinde konum ekseni (9-06 ile aynı). Değerler metre.
function eksen(f, w) {
  const s = f.s || 56, P = 34, n = (f.max - f.min) / f.adim, W = n * s;
  const X = x => P + (x - f.min) / f.adim * s;
  const marksH = f.marks ? 52 : 0;
  const rows = (f.rows || []).length + (f.R ? 1 : 0);
  const top = 18 + rows * 40;
  const ay = top + marksH + 10;
  const H = ay + 34;
  let b = '';
  b += ok(P - 14, ay, P + W + 26, ay, '#64748b', 1.8, 10);
  b += txt(P + W + 24, ay - 10, f.yon || '+', { size: 13, w: 700, c: GRI, a: 'end' });
  for (let x = f.min; x <= f.max; x += f.adim) {
    b += `<line x1="${X(x)}" y1="${ay - 5}" x2="${X(x)}" y2="${ay + 5}" stroke="#64748b" stroke-width="1.4"/>`;
    b += txt(X(x), ay + 21, (x > 0 && f.arti ? '+' : '') + String(x).replace('-', '−'), { size: 12.5, w: 600, c: '#64748b', halo: false });
  }
  (f.marks || []).forEach(m => {
    const c = m.c || KOYU;
    b += `<line x1="${X(m.x)}" y1="${ay - 30}" x2="${X(m.x)}" y2="${ay}" stroke="${c}" stroke-width="1.4" stroke-dasharray="3 3"/>`;
    b += `<circle cx="${X(m.x)}" cy="${ay}" r="5" fill="${c}"/>`;
    b += txt(X(m.x) + (m.dx || 0), ay - (m.dy || 36), m.t, { size: m.size || 15, c });
  });
  (f.rows || []).forEach((r, i) => {
    const y = 26 + i * 40, c = r.c || MAVI;
    b += `<line x1="${X(r.x0)}" y1="${y}" x2="${X(r.x0)}" y2="${ay}" stroke="${c}" stroke-width="1" stroke-dasharray="3 4" opacity=".55"/>`;
    b += `<circle cx="${X(r.x0)}" cy="${y}" r="3.6" fill="${c}"/>` + ok(X(r.x0), y, X(r.x1), y, c, 3.4, 13);
    if (r.lab) b += txt((X(r.x0) + X(r.x1)) / 2, y - 8, r.lab, { c, size: 15 });
  });
  if (f.R) {
    const y = 26 + (f.rows || []).length * 40, c = f.R.c || KOYU;
    b += `<line x1="${X(f.R.x1)}" y1="${y}" x2="${X(f.R.x1)}" y2="${ay}" stroke="${c}" stroke-width="1" stroke-dasharray="3 4" opacity=".55"/>`;
    b += `<circle cx="${X(f.R.x0)}" cy="${y}" r="3.6" fill="${c}"/>` + ok(X(f.R.x0), y, X(f.R.x1), y, c, 4, 14, '9 5');
    b += txt((X(f.R.x0) + X(f.R.x1)) / 2, y - 8, f.R.lab, { c, size: 15 });
  }
  if (f.birim) b += txt(P + W + 26, ay + 21, f.birim, { size: 12.5, w: 700, c: GRI, a: 'start', halo: false });
  return svg(W + 2 * P + 40, H, w, b);
}

// Hız göstergesi: 0–160 km/h, 240° kadran, ibre v'de.
function gosterge(v, w) {
  const cx = 160, cy = 150, R = 118, a0 = 210, a1 = -30; // derece, saat yönünün tersi pozitif
  const A = k => (a0 + (a1 - a0) * k / 160) * Math.PI / 180;
  const P = (k, r) => [cx + r * Math.cos(A(k)), cy - r * Math.sin(A(k))];
  let b = `<defs><radialGradient id="gz" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#2a3566"/><stop offset="1" stop-color="#0f1736"/></radialGradient></defs>`;
  b += `<circle cx="${cx}" cy="${cy}" r="${R + 22}" fill="#cbd5e1"/><circle cx="${cx}" cy="${cy}" r="${R + 16}" fill="url(#gz)"/>`;
  // kırmızı bölge 120–160
  const [x1, y1] = P(120, R - 4), [x2, y2] = P(160, R - 4);
  b += `<path d="M ${x1} ${y1} A ${R - 4} ${R - 4} 0 0 1 ${x2} ${y2}" fill="none" stroke="#ef4444" stroke-width="7" opacity=".85"/>`;
  for (let k = 0; k <= 160; k += 10) {
    const big = k % 20 === 0, [ax, ay] = P(k, R - 2), [bx, by] = P(k, R - (big ? 20 : 11));
    b += `<line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="#e2e8f0" stroke-width="${big ? 3 : 1.6}" stroke-linecap="round"/>`;
    if (big) { const [tx, ty] = P(k, R - 40); b += `<text x="${tx}" y="${ty + 6}" font-family="'Source Sans 3',sans-serif" font-size="17" font-weight="700" fill="#e2e8f0" text-anchor="middle">${k}</text>`; }
  }
  const [nx, ny] = P(v, R - 26), [kx, ky] = P(v + 80, 16);
  b += `<polygon points="${nx},${ny} ${cx + 5 * Math.sin(A(v))},${cy + 5 * Math.cos(A(v))} ${kx},${ky} ${cx - 5 * Math.sin(A(v))},${cy - 5 * Math.cos(A(v))}" fill="#f97316"/>`;
  b += `<circle cx="${cx}" cy="${cy}" r="11" fill="#e2e8f0"/><circle cx="${cx}" cy="${cy}" r="5" fill="#0f1736"/>`;
  b += `<text x="${cx}" y="${cy + 62}" font-family="'Source Sans 3',sans-serif" font-size="30" font-weight="800" fill="#fff" text-anchor="middle">${v}</text>`;
  b += `<text x="${cx}" y="${cy + 84}" font-family="'Source Sans 3',sans-serif" font-size="15" font-weight="700" fill="#94a3b8" text-anchor="middle">km/h</text>`;
  return svg(320, 300, w, b);
}

// --- Şekiller ---
// Kerem bisikletle: 0 → +600 m (120 s), sonra +400 m'ye (80 s)
const fKerem = (w) => eksen({ min: 0, max: 700, adim: 100, s: 58, birim: 'm', yon: 'doğu (+)', arti: true,
  rows: [{ x0: 0, x1: 600, lab: '600 m doğu, 120 s', c: MAVI }, { x0: 600, x1: 400, lab: '200 m batı, 80 s', c: TURUNCU }],
  R: { x0: 0, x1: 400, lab: 'yer değiştirme: 400 m doğu', c: KOYU } }, w);

// Kareli düzlem: 80 m doğu, 60 m kuzey (1 kare = 10 m)
const fDuz = (w) => kare({ cols: 10, rows: 8, s: 30, width: w,
  vecs: [
    { x: 1, y: 1, dx: 8, dy: 0, lab: '80 m', c: MAVI, lp: 'd', it: false, size: 17 },
    { x: 9, y: 1, dx: 0, dy: 6, lab: '60 m', c: TURUNCU, lp: 'r', it: false, size: 17, ld: 14 },
    { x: 1, y: 1, dx: 8, dy: 6, lab: '100 m', c: KOYU, dash: '8 5', it: false, size: 17, lp: [-26, -16] },
  ],
  notes: [{ x: 1, y: 0.35, t: 'başlangıç', c: KOYU, size: 13 }, { x: 8.5, y: 7.35, t: 'son', c: KOYU, size: 13 }],
});

// Dairesel pist (9-06 ile aynı çizim)
function pist(o) {
  const cx = 170, cy = 150, r = 100;
  let b = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#cbd5e1" stroke-width="10"/>`;
  b += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 5"/>`;
  if (o.yay) {
    b += `<path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r - 2} ${cy - 14}" fill="none" stroke="${MAVI}" stroke-width="3.6"/>`;
    b += ok(cx + r - 6, cy - 24, cx + r, cy - 6, MAVI, 3.6, 13);
    b += txt(cx, cy - r - 14, o.yay, { size: 16, c: MAVI });
  } else {
    b += ok(cx - 30, cy - r - 4, cx + 30, cy - r - 4, MAVI, 3.2, 12);
    b += txt(cx, cy - r - 14, 'koşu yönü', { size: 14, w: 700, c: MAVI });
  }
  if (o.cap) b += ok(cx - r, cy, cx + r, cy, KOYU, 3.4, 13, '9 5') + txt(cx + 22, cy + 26, o.cap, { size: 16, c: KOYU });
  else b += `<circle cx="${cx}" cy="${cy}" r="3.5" fill="${KOYU}"/>` + `<line x1="${cx}" y1="${cy}" x2="${cx + 70}" y2="${cy + 70}" stroke="${KOYU}" stroke-width="2"/>` + txt(cx + 30, cy + 62, o.r, { size: 15, c: KOYU, a: 'end' });
  b += `<circle cx="${cx - r}" cy="${cy}" r="6" fill="${TURUNCU}"/>` + txt(cx - r - 14, cy + 6, 'A', { size: 19, c: TURUNCU, a: 'end' });
  b += `<circle cx="${cx + r}" cy="${cy}" r="6" fill="${YESIL}"/>` + txt(cx + r + 14, cy + 6, 'B', { size: 19, c: YESIL, a: 'start' });
  return b;
}
const fPist = (w) => svg(340, 290, w, pist({ yay: 'yol: yarım çember', cap: 'yer değiştirme' }));

// Soru 1: köpek, 0 → +60 m (10 s) → +20 m (10 s)
const fS1 = (w) => eksen({ min: 0, max: 70, adim: 10, s: 54, birim: 'm', yon: '+', arti: true,
  marks: [{ x: 0, t: 'K', c: MOR, dx: -14, dy: 12 }],
  rows: [{ x0: 0, x1: 60, lab: '1. hareket: 10 s', c: MAVI }, { x0: 60, x1: 20, lab: '2. hareket: 10 s', c: TURUNCU }] }, w);

// Soru 4: dron, K(1,1) → 4 doğu → 5 kuzey → 8 doğu → L
const fS4 = (w) => kare({ cols: 14, rows: 7, s: 26, width: w,
  vecs: [
    { x: 1, y: 1, dx: 4, dy: 0, c: MAVI },
    { x: 5, y: 1, dx: 0, dy: 5, c: MAVI, nokta: false },
    { x: 5, y: 6, dx: 8, dy: 0, c: MAVI, nokta: false },
  ],
  notes: [{ x: 0.55, y: 0.75, t: 'K', c: KOYU, size: 17, w: 800 }, { x: 13.45, y: 6.25, t: 'L', c: KOYU, size: 17, w: 800 }],
});

// Soru 5: r = 30 m pist
const fS5 = (w) => svg(340, 290, w, pist({ r: 'r = 30 m' }));

// Soru 10: Ev (0), fırın (+240), park (−240)
const fS10 = (w) => eksen({ min: -300, max: 300, adim: 60, s: 50, birim: 'm', yon: 'doğu (+)', arti: true,
  marks: [{ x: -240, t: 'Park', c: YESIL }, { x: 0, t: 'Ev (O)', c: KOYU }, { x: 240, t: 'Fırın', c: TURUNCU }] }, w);

// --- PDF gövdesi ---
const govde = [
  bolum(1, 'Sürat: ne kadar çabuk?', `
<p>Bir cismin birim zamanda aldığı yola <b>sürat</b> denir. Yolculuğun tamamı için hesaplanan değer <b>ortalama sürattir</b>. Sürat skalerdir, yönü yoktur. SI birimi m/s’dir.</p>
<div class="ikili s">
<div>
${kutu('ana', 'Ortalama sürat', '$$\\text{ortalama sürat} = \\dfrac{\\text{alınan yol}}{\\text{geçen süre}}$$ Durulan, beklenen süreler de geçen süreye eklenir.')}
<table class="t"><tr><th>km/h</th><td>18</td><td>36</td><td>72</td><td>90</td><td>108</td></tr>
<tr><th>m/s</th><td>5</td><td>10</td><td>20</td><td>25</td><td>30</td></tr></table>
<p style="font-size:9.4pt">km/h’yi m/s’ye çevirmek için kilometreyi metreye, saati saniyeye çevir: $72\\ \\text{km/h} = \\dfrac{72\\,000\\ \\text{m}}{3600\\ \\text{s}} = 20\\ \\text{m/s}$.</p>
</div>
<div>${sekil(gosterge(72, 50), 'Gösterge o anki sürati (anlık sürat) gösterir: 72 km/h, yani 20 m/s.')}</div>
</div>
${kutu('sari', 'Atölye: kendi süratini ölç', 'Koridorda 40 m’lik bir yol işaretle, bir arkadaşın kronometreyle süreni ölçsün. 20 s’de hızlı yürürsen süratin $\\textstyle{40 \\div 20 = 2}$&nbsp;m/s, 10 s’de koşarsan 4&nbsp;m/s, 8 s’de koşarsan 5&nbsp;m/s olur. Ölçtüğün değer o 40 m’nin <b>ortalama</b> süratidir; yol boyunca bazen hızlanıp bazen yavaşlamış olabilirsin.')}`),

  bolum(2, 'Hız: yön de önemli', `
<p>Kerem bisikletiyle düz bir yolda evinden ($x = 0$) çıkıyor. 120 s’de 600 m doğuya gidiyor, sonra geri dönüp 80 s’de 200 m batıya gidiyor.</p>
${sekil(fKerem(150), 'Kesikli ok: ilk konumdan son konuma çizilen yer değiştirme.')}
<div class="ikili">
${kutu('ana', 'Ortalama sürat', 'Alınan yol bölü süre: $\\dfrac{600 + 200}{120 + 80} = \\dfrac{800}{200} = 4$ m/s. Yön sorulmaz.')}
${kutu('ana', 'Ortalama hız', '$\\dfrac{\\Delta x}{\\Delta t} = \\dfrac{400 - 0}{200} = 2$ m/s, <b>doğu</b> yönünde. Hız vektöreldir, yönü yer değiştirmenin yönüdür.')}
</div>
<table class="t"><tr><th></th><th>Ortalama sürat</th><th>Ortalama hız</th></tr>
<tr><td><b>Neyle hesaplanır?</b></td><td>Alınan yol ÷ geçen süre</td><td>Yer değiştirme ÷ geçen süre</td></tr>
<tr><td><b>Türü</b></td><td>Skaler (yalnız büyüklük)</td><td>Vektörel (büyüklük ve yön)</td></tr>
<tr><td><b>Başa dönülürse</b></td><td>Sıfırdan büyük</td><td>Sıfır</td></tr>
<tr><td><b>Ne zaman eşit?</b></td><td colspan="2">Düz bir yolda hiç geri dönmeden gidilirse ortalama sürat, ortalama hızın büyüklüğüne eşittir.</td></tr></table>
${kutu('sari', 'Kural', 'Yol, yer değiştirmenin büyüklüğünden küçük olamaz. Bu yüzden ortalama sürat de ortalama hızın büyüklüğünden küçük olamaz.')}`),

  bolum(3, 'Düzlemde ve pistte ortalama hız', `
<p>Hareket düzlemde ya da eğri bir yolda olursa önce yolu ve yer değiştirmeyi bul, sonra ikisini de aynı süreye böl.</p>
<div class="ikili">
<div>${sekil(fDuz(62), '1 kare = 10 m. Bisikletli Deniz 20 s’de önce 80 m doğuya, sonra 60 m kuzeye gidiyor.')}
<p>Ortalama sürat: $\\dfrac{80 + 60}{20} = 7$ m/s. Yer değiştirme $\\sqrt{80^2 + 60^2} = 100$ m, ortalama hız $\\dfrac{100}{20} = 5$ m/s.</p></div>
<div>${sekil(fPist(60), 'Yarıçapı 50 m olan pist, $\\pi = 3$. A’dan B’ye yarım tur 25 s sürüyor.')}
<p>Yol $\\pi r = 3 \\times 50 = 150$ m, ortalama sürat $\\textstyle{150 \\div 25 = 6}$&nbsp;m/s. Yer değiştirme $2r = 100$&nbsp;m, ortalama hız $\\textstyle{100 \\div 25 = 4}$&nbsp;m/s.</p></div>
</div>
${kutu('ana', 'Tam tur', 'Pistte tam bir tur atan koşucu başladığı yere döner. Yer değiştirmesi sıfır olduğu için ortalama hızı da <b>sıfırdır</b>; ortalama sürati ise sıfır değildir.')}`),

  hatalar([
    ['Sürat ile hız aynı şeydir.', 'Sürat alınan yoldan, hız yer değiştirmeden hesaplanır. Sürat skaler, hız vektöreldir.'],
    ['600 m’yi 10 m/s, sonraki 600 m’yi 30 m/s ile giden aracın ortalama sürati $(10 + 30) \\div 2 = 20$ m/s’dir.', 'Toplam yol bölü toplam süre: $\\textstyle{1200 \\div (60 + 20) = 15}$&nbsp;m/s. Araç yavaş giderken daha uzun süre geçirir.'],
    ['Başladığı yere dönen koşucunun ortalama sürati sıfırdır.', 'Ortalama <b>hızı</b> sıfırdır. Ortalama sürati, koştuğu yol bölü süredir ve sıfır olmaz.'],
    ['$72$ km/h $= 72$ m/s.', 'Birimler çevrilir: $72\\,000\\ \\text{m} \\div 3600\\ \\text{s} = 20$ m/s.'],
    ['Arabanın göstergesi ortalama hızı gösterir.', 'Gösterge yalnız o anki sürati (anlık sürat) gösterir, yönü göstermez. Ortalama sürat yolculuğun tamamından hesaplanır.'],
  ]),

  ornek(1, 'OTOBÜS VE DURAKLAR', `
<p>Elif, okula giden 3 km’lik yolu şehir otobüsüyle 10 dakikada alıyor. Yolda otobüsün göstergesi çoğu zaman <span style="white-space:nowrap">40–50&nbsp;km/h</span> arasında, duraklarda ise 0 gösteriyor.</p>
<p><b>Ortalama sürat:</b> $\\dfrac{3000\\ \\text{m}}{600\\ \\text{s}} = 5$ m/s. Saatte: $\\dfrac{3\\ \\text{km}}{\\frac{1}{6}\\ \\text{h}} = 18$ km/h.</p>
<p><b>Yorum:</b> Göstergede gördüğü anlık süratler <span style="white-space:nowrap">40–50&nbsp;km/h</span> olsa da duraklarda ve ışıklarda geçen süre ortalamayı 18&nbsp;km/h’e düşürüyor. Elif bu yolu 1 m/s ile yürüseydi $3000 \\div 1 = 3000$ s, yani 50 dakikada giderdi.</p>`),

  ornek(2, 'OTOYOL VE TRAFİK', `
<p>Bir otomobil önce 20 dakika boyunca 90 km/h sabit süratle gidiyor, sonra trafiğe girip 10 dakika boyunca 30&nbsp;km/h ile ilerliyor.</p>
<p><b>1. bölüm:</b> 20 dakika $= \\frac{1}{3}$ saat, yol $90 \\times \\frac{1}{3} = 30$ km. (m/s ile: $25\\ \\text{m/s} \\times 1200\\ \\text{s} = 30\\,000$ m.)</p>
<p><b>2. bölüm:</b> 10 dakika $= \\frac{1}{6}$ saat, yol $30 \\times \\frac{1}{6} = 5$ km.</p>
<p><b>Ortalama sürat:</b> $\\dfrac{30 + 5}{\\frac{1}{2}\\ \\text{h}} = 70$ km/h. Süratlerin ortalaması olan 60 km/h yanlıştır, çünkü otomobil 90 km/h ile daha uzun süre gitmiştir.</p>`),

  `<h2 class="b"><span class="n">?</span>Sorular</h2>`,
  soru(1, { metin: 'Düz bir yolda bir köpek K noktasından koşmaya başlıyor. Önce 1. hareketi, sonra 2. hareketi yapıp duruyor.', sekil: fS1(110),
    kok: 'Köpeğin bütün hareketi için ortalama sürati ve ortalama hızının büyüklüğü aşağıdakilerden hangisidir?', k: 2,
    siklar: ['Sürat 1 m/s, hız 5 m/s', 'Sürat 3 m/s, hız 1 m/s', 'Sürat 4 m/s, hız 1 m/s', 'Sürat 5 m/s, hız 1 m/s', 'Sürat 5 m/s, hız 5 m/s'] }),
  soru(2, { metin: 'Bir sürücü 72 km/h sabit süratle giderken telefonuna 3 saniye bakıyor.', kok: 'Sürücünün bu sürede aldığı yol, boyu 4 m olan kaç otomobilin uzunluğuna eşittir?',
    siklar: ['5', '12', '15', '54', '60'] }),
  soru(3, { metin: 'Bir koşucu 400 m uzunluğundaki pistte bir tam turu 80 s’de koşup başladığı noktada duruyor.<br>I. Koşucunun ortalama sürati 5 m/s’dir.<br>II. Koşucunun ortalama hızı sıfırdır.<br>III. Koşu boyunca koşucunun sürati her an 5 m/s’dir.', kok: 'Yargılarından hangileri kesinlikle doğrudur?',
    siklar: ['Yalnız I', 'I ve II', 'I ve III', 'II ve III', 'I, II ve III'] }),
  soru(4, { metin: 'Bir dron, kareli bir haritada K noktasından L noktasına şekildeki yolu izleyerek 10 s’de uçuyor. Her karenin kenarı 10 m’dir.', sekil: fS4(98),
    kok: 'Dronun ortalama sürati ve ortalama hızının büyüklüğü aşağıdakilerden hangisidir?', k: 2,
    siklar: ['Sürat 13 m/s, hız 17 m/s', 'Sürat 17 m/s, hız 17 m/s', 'Sürat 13 m/s, hız 13 m/s', 'Sürat 17 m/s, hız 5 m/s', 'Sürat 17 m/s, hız 13 m/s'] }),
  soru(5, { metin: 'Yarıçapı 30 m olan dairesel pistte bir sporcu A noktasından başlıyor. B’ye kadar olan yarım turu 12 s’de, B’den A’ya kadar olan ikinci yarım turu 18 s’de koşuyor ($\\pi = 3$).', sekil: fS5(54),
    kok: 'Sporcunun A’dan B’ye ortalama hızının büyüklüğü ve bütün tur için ortalama sürati aşağıdakilerden hangisidir?', k: 2,
    siklar: ['Hız 5 m/s, sürat 6 m/s', 'Hız 6 m/s, sürat 5 m/s', 'Hız 5 m/s, sürat 0', 'Hız 5 m/s, sürat 3 m/s', 'Hız 0, sürat 6 m/s'] }),
  soru(6, { metin: 'Bir öğrenci okula giden 1200 m’lik yolun ilk 600 m’sini 2 m/s süratle yürüyor. Kalan 600 m’yi bisikletle 6 m/s süratle gidiyor.', kok: 'Öğrencinin bütün yol boyunca ortalama sürati kaç m/s’dir?',
    siklar: ['2', '3', '4', '6', '8'] }),
  soru(7, { metin: `Düz bir yolda hareket eden bir aracın konumları tabloda verilmiştir. Araç her 10 s’lik aralıkta ya yön değiştirmeden ilerliyor ya da duruyor.
<table class="t" style="width:70%;margin:6px auto"><tr><th>Zaman (s)</th><td>0</td><td>10</td><td>20</td><td>30</td></tr><tr><th>Konum (m)</th><td>0</td><td>+300</td><td>+300</td><td>+150</td></tr></table>
I. Araç 10. ve 20. saniyeler arasında durmuştur.<br>II. Aracın 0–30 s arasındaki ortalama sürati 15 m/s’dir.<br>III. Aracın 0–20 s arasındaki ortalama sürati 30 m/s’dir.`, kok: 'Yargılarından hangileri doğrudur?',
    siklar: ['Yalnız I', 'Yalnız II', 'I ve III', 'I ve II', 'I, II ve III'] }),
  soru(8, { metin: 'Bir otoyolda 24 km uzunluğundaki ortalama hız denetim bölgesinde sınır 120 km/h’tir. Sistem, aracın bölgeye giriş ve çıkış saatlerini kaydediyor. Bir otomobil bölgeyi 10 dakikada geçiyor. Yol bu bölgede düz değildir.', kok: 'Otomobilin bu bölgedeki ortalama sürati ve sınırı aşmaması için bölgeyi en az kaç dakikada geçmesi gerektiği aşağıdakilerden hangisidir?', k: 2,
    siklar: ['144 km/h, 12 dakika', '120 km/h, 10 dakika', '144 km/h, 10 dakika', '240 km/h, 12 dakika', '120 km/h, 12 dakika'] }),
  soru(9, { metin: 'Bir aracın navigasyonu, kalan 45 km’lik yol için tahmini süreyi 30 dakika gösteriyor. Araç trafik nedeniyle ilk 15 dakikada yalnız 15 km gidebiliyor.', kok: 'Aracın, navigasyonun tahmin ettiği sürede varabilmesi için kalan yolu ortalama kaç km/h süratle gitmesi gerekir?',
    siklar: ['60', '90', '120', '135', '180'] }),
  soru(10, { metin: '<b>Açık uçlu.</b> Zeynep düz bir caddede evinden çıkıp 120 s’de sabit süratle fırına yürüyor. Fırında 40 s bekliyor. Sonra bisikletine binip 80 s’de sabit süratle parka gidiyor. Ev referans noktası, doğu yönü artıdır.', sekil: fS10(124),
    kok: 'a) Zeynep’in yürürken ve bisikletle giderken süratlerini bulunuz.<br>b) Bütün hareket için ortalama süratini bulunuz.<br>c) Bütün hareket için ortalama hızının büyüklüğünü ve yönünü bulunuz.<br>d) b ve c şıklarında bulduğunuz değerler neden farklıdır? Açıklayınız.' }),

  cevaplar([
    ['D', 'Yol: $60 + 40 = 100$ m, süre $10 + 10 = 20$ s, ortalama sürat $100 \\div 20 = 5$ m/s. Yer değiştirme $20 - 0 = +20$ m, ortalama hız $20 \\div 20 = 1$ m/s (artı yönde).'],
    ['C', '$72\\ \\text{km/h} = 72\\,000\\ \\text{m} \\div 3600\\ \\text{s} = 20$ m/s. 3 s’de $20 \\times 3 = 60$ m yol alır, bu da $60 \\div 4 = 15$ otomobil boyu eder.'],
    ['B', 'I: $400 \\div 80 = 5$ m/s, doğru. II: başladığı yere döndüğü için yer değiştirme sıfır, ortalama hız sıfır, doğru. III: 5 m/s ortalamadır; koşucu yol boyunca hızlanıp yavaşlamış olabilir, kesin değildir.'],
    ['E', 'Yol: $(4 + 5 + 8) \\times 10 = 170$ m, ortalama sürat $170 \\div 10 = 17$ m/s. K’den L’ye yatay 12 kare (120 m), düşey 5 kare (50 m): $\\sqrt{120^2 + 50^2} = 130$ m, ortalama hız $130 \\div 10 = 13$ m/s.'],
    ['A', 'A ile B çapın iki ucu: yer değiştirme $2r = 60$ m, ortalama hız $60 \\div 12 = 5$ m/s. Bütün tur: yol $2\\pi r = 2 \\times 3 \\times 30 = 180$ m, süre $12 + 18 = 30$ s, ortalama sürat $180 \\div 30 = 6$ m/s.'],
    ['B', 'Yürüme süresi $600 \\div 2 = 300$ s, bisiklet süresi $600 \\div 6 = 100$ s. Ortalama sürat $1200 \\div 400 = 3$ m/s. Süratlerin ortalaması olan 4 m/s yanlıştır.'],
    ['D', 'I: konum 10. ve 20. saniyede aynı, araç durmuş, doğru. II: yol $300 + 0 + 150 = 450$ m, $450 \\div 30 = 15$ m/s, doğru. III: 0–20 s arasında yol 300 m, $300 \\div 20 = 15$ m/s olur, yanlış.'],
    ['A', '10 dakika $= \\frac{1}{6}$ saat: $24 \\div \\frac{1}{6} = 144$ km/h. 120 km/h ile 24 km, $\\frac{24}{120} = \\frac{1}{5}$ saat, yani 12 dakika sürer. Yol düz olmadığı için sistemin ölçtüğü aslında ortalama sürattir.'],
    ['C', 'Kalan yol $45 - 15 = 30$ km, kalan süre $30 - 15 = 15$ dakika $= \\frac{1}{4}$ saat. Gereken ortalama sürat $30 \\div \\frac{1}{4} = 120$ km/h.'],
    ['–', 'a) Ev $0$, fırın $+240$ m: yürürken $240 \\div 120 = 2$ m/s. Fırından parka ($-240$ m) $480$ m: bisikletle $480 \\div 80 = 6$ m/s. b) Yol $240 + 480 = 720$ m, süre $120 + 40 + 80 = 240$ s (bekleme dahil), ortalama sürat $720 \\div 240 = 3$ m/s. c) $\\Delta x = -240 - 0 = -240$ m, ortalama hız $240 \\div 240 = 1$ m/s, batı yönünde. d) Zeynep geri döndüğü için aldığı yol (720 m) yer değiştirmesinin büyüklüğünden (240 m) büyüktür; sürat yoldan, hız yer değiştirmeden hesaplanır.'],
  ]),
  sonraki('2. yazılıya son tekrar'),
].join('\n');

// --- Instagram slaytları (kapak ve son CTA otomatik) ---
const slaytlar = [
  { pill: 'SÜRAT', h: 'Gösterge ne <em>söylüyor?</em>', svg: gosterge(72), bd: 'Ortalama sürat $= \\dfrac{\\text{alınan yol}}{\\text{geçen süre}}$. Gösterge ise yalnız <b>o anki</b> sürati gösterir: 72 km/h $=$ <b>20 m/s</b>.' },
  { pill: 'HIZ', h: 'Yön de <em>önemli</em>', svg: fKerem(), bd: 'Sürat: yol $\\div$ süre $= 800 \\div 200 =$ <b>4&nbsp;m/s</b>.<br>Hız: yer değiştirme $\\div$ süre $= 400 \\div 200 =$ <b>2&nbsp;m/s doğu</b>.' },
  { pill: 'KARŞILAŞTIR', h: 'Sürat mi, <em>hız</em> mı?', lst: ['<b>Ortalama sürat:</b> alınan yol $\\div$ geçen süre. Skaler, yönü yok.', '<b>Ortalama hız:</b> yer değiştirme $\\div$ geçen süre. Vektörel, yönü var.', 'Başladığın yere dönersen hız <b>0</b>, sürat <b>0 değil</b>.', 'Her zaman: ortalama sürat $\\ge$ ortalama hızın büyüklüğü.'] },
  { pill: 'BİRİM ÇEVİR', h: 'km/h → <em>m/s</em>', lst: ['Kilometreyi metreye, saati saniyeye çevir: $\\dfrac{72\\,000\\ \\text{m}}{3600\\ \\text{s}} =$ <b>20 m/s</b>.', '<b>36</b> km/h = <b>10</b> m/s<br><b>90</b> km/h = <b>25</b> m/s<br><b>108</b> km/h = <b>30</b> m/s', '72 km/h ile telefona 3 s bakan sürücü <b>60 m</b> yolu görmeden gider.'] },
  { pill: 'PİSTTE', h: 'Yarım tur: <em>sürat mi büyük?</em>', svg: fPist(), alt: 'r = 50 m, π = 3, A’dan B’ye 25 s', bd: 'Yol 150&nbsp;m, sürat <b>6&nbsp;m/s</b>. Yer değiştirme 100&nbsp;m, hız <b>4&nbsp;m/s</b>. Tam turda hız <b>0</b>.' },
  { pill: 'DİKKAT', h: 'En sık 3 <em>hata</em>', lst: ['<span class="x">✗</span> Eşit yolları 10 ve 30 m/s ile gittim, ortalama 20. <span class="v">✓</span> Toplam yol $\\div$ toplam süre: <b>15&nbsp;m/s</b>.', '<span class="x">✗</span> Başa döndüm, sürat sıfır. <span class="v">✓</span> Hız sıfır, sürat değil.', '<span class="x">✗</span> 72 km/h = 72 m/s. <span class="v">✓</span> 72 km/h = 20 m/s.'] },
  { pill: 'SIRA SENDE', h: 'Sürat ve hız <em>kaç m/s?</em>', svg: fS1(), bd: 'Köpek <b>K</b>’den başlıyor, önce 1. hareketi, sonra 2. hareketi yapıp duruyor. Ortalama sürati ve ortalama hızının büyüklüğü?', bant: ['Cevabını yorumlara yaz 👇', 'Çözüm PDF’te'] },
  { pill: 'GÜNLÜK HAYATTA', h: 'Gösterge 50 km/h, <em>ortalama 18 km/h</em>', lst: ['Elif okula giden <b>3 km</b>’yi otobüsle <b>10 dakikada</b> alıyor.', 'Gösterge yolda 40–50 km/h, duraklarda 0 gösteriyor.', 'Ortalama sürat: $3000 \\div 600 =$ <b>5 m/s</b>, yani <b>18 km/h</b>. Duraklarda geçen süre de sayılır!'] },
];

module.exports = {
  sinif: 9, no: 7, gun: 'Pazartesi',
  slug: '9-fizik-notlari-7-surat-ve-hiz',
  konuKisa: 'Sürat ve hız',
  pdfBaslik: 'Sürat ve Hız: Ortalama Sürat, Ortalama Hız ve Anlık Sürat',
  baslik: 'Sürat ve Hız: Ortalama Sürat, Ortalama Hız ve Anlık Sürat',
  alt: 'Ortalama sürat ile ortalama hızın farkı, km/h ile m/s arasında dönüşüm, hız göstergesi ve anlık sürat, düzlemde ve pistte ortalama hız. Konu özeti, sık yapılan 5 hata, 2 çözümlü örnek, 10 soru ve çözümleri.',
  slaytBaslik: '<span style="color:#22b8cf">Sürat</span> ve hız',
  slaytAlt: 'Ortalama sürat, ortalama hız, anlık sürat ve birim çevirme.',
  promoKonu: 'Sürat ve hız',
  pdfOzet: 'Özet, 5 sık hata, 2 çözümlü örnek, <b>10 soru ve çözümleri.</b>',
  govde, slaytlar,
  aciklama: `
Pistte bir tur koştun: hızın sıfır mı? 🤔 Kaydır, 30 saniyede öğren.

Kaydırınca: sürat ile hızın farkı, hız göstergesi neyi gösterir, km/h → m/s çevirme, pistte sürat ve hız, en sık 3 hata ve bir mini soru.

Notun tamamı ücretsiz PDF: özet, 5 sık hata, 2 çözümlü örnek, 10 soru ve çözümleri.
1) Takip et
2) Profildeki linke dokun
3) 9. sınıf bölümünden notu indir (üyelik yok)

7. slayttaki sorunun cevabını yorumlara yaz 👇
Her Pazartesi 9. sınıf için yeni not.

#9sınıf #9sınıffizik #maarifmodeli #fizik #fiziknotları #hareket #sürat #hız #benfizikyapamiyorum`,
  ilkYorum: '📌 PDF profildeki linkte: benfizikyapamiyorum.com/ucretsiz/pdf · 7. slaytın cevabı PDF’in çözüm sayfasında (1. soru). Gelecek hafta: 2. yazılıya son tekrar.',
  hub: {
    etiket: '9. SINIF · MAARİF MODELİ · NOT #7',
    baslik: 'Sürat ve hız: ortalama sürat, ortalama hız ve anlık sürat',
    aciklama: 'Ortalama sürat ile ortalama hızın farkı, km/h ile m/s arasında dönüşüm, hız göstergesi, düzlemde ve pistte ortalama hız. Sık yapılan 5 hata, 2 çözümlü örnek, 10 soru ve çözümleri.',
    takvimLink: 'Not #7 · Sürat ve hız ↓',
    tarih: '2026-12-21',
    konu: ['9.2.5'],
    devam: { href: '/9-sinif-fizik-paketi.html', img: '/img/fizik9/set.webp', lab: 'not9_yap', b: 'Devamı: Yapabilirim 9 · Kuvvet ve hareket', span: 'Konu notu, kavram kartları, yeni nesil sorular, adım adım çözümler', em: '₺599 →' },
  },
};
