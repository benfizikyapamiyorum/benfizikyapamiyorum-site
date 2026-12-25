// 11. sınıf · Not #9 · 2. yazılıya son tekrar (1. dönem 2. ortak yazılı, Ocak 2027)
// Kapsam: MEB 2026-2027 11. sınıf fizik konu-soru dağılım tablosu, 1. dönem 2. ortak yazılı sütunları (S1-S5):
// FİZ.11.1.6-11.1.10 (sürtünme, limit hız, düzgün çembersel hareket) ve FİZ.11.2.1-11.2.2 (elektriksel kuvvet, elektriksel alan).
// Bazı senaryolarda 1. yazılı konularından (FİZ.11.1.1-11.1.5) birer soru var: Not #3'e yönlendirilir.
// π = 3, g = 10 m/s², k = 9 · 10⁹ N·m²/C². Sonuçlar tam sayı. Sürtünme katsayıları doğası gereği ondalıktır.
const { txt, ok, bolum, kutu, sekil, hatalar, ornek, soru, cevaplar, sonraki } = require('../lib');
const { grafik } = require('./grafik');

const MAVI = '#2563eb', TURUNCU = '#ea580c', YESIL = '#0f766e', MOR = '#7c3aed', PEMBE = '#be185d', GRI = '#64748b', KOYU = '#1d2b53';
const svg = (b, w, h, mm) => `<svg class="sk" viewBox="0 0 ${w} ${h}" style="width:${mm}mm;max-width:100%">${b}</svg>`;
const sub = (a, b) => `${a}<tspan dy="4" font-size="75%">${b}</tspan><tspan dy="-4"> </tspan>`;
const rad = d => d * Math.PI / 180;
const page = '<div class="sb"></div>';

// 1) f–F grafiği (6 kg: en büyük statik 30 N, kinetik 24 N)
const fSurtunme = (mm = 74) => grafik({ tmax: 50, ymax: 40, dt: 10, dy: 10, sx: 6, sy: 6, xlab: 'F (N)', ylab: 'f (N)', width: mm,
  kesik: [[30, 30]],
  cizgi: [
    { pts: [[0, 0], [30, 30]], c: MAVI, lab: 'statik', lx: 10, ly: 19 },
    { pts: [[30, 30], [30, 24]], c: '#94a3b8', w: 2 },
    { pts: [[30, 24], [50, 24]], c: TURUNCU, lab: 'kinetik', lx: 42, ly: 28 },
  ],
  notes: [{ t: 30, y: 35, s: 'en büyük statik: 30 N', c: MAVI, size: 13 }],
});
// Soru 2 grafiği: 5 kg, en büyük statik 20 N, kinetik 15 N
const fS2 = (mm = 62) => grafik({ tmax: 40, ymax: 25, dt: 10, dy: 5, sx: 7.5, sy: 8, xlab: 'F (N)', ylab: 'f (N)', width: mm,
  kesik: [[20, 20], [30, 15]],
  cizgi: [{ pts: [[0, 0], [20, 20]], c: MAVI }, { pts: [[20, 20], [20, 15]], c: '#94a3b8', w: 2 }, { pts: [[20, 15], [40, 15]], c: TURUNCU }],
});

// 2) Limit hız: v–t grafiği (limit hız 60 m/s)
const vt = Array.from({ length: 41 }, (_, i) => { const t = i * 0.5; return [t, +(60 * Math.tanh(10 * t / 60)).toFixed(3)]; });
const fLimit = (mm = 80) => {
  const g = grafik({ tmax: 20, ymax: 70, dt: 4, dy: 20, sx: 17, sy: 3.2, xlab: 't (s)', ylab: 'v (m/s)', width: mm,
    cizgi: [{ pts: vt, c: MOR, w: 3.4 }],
  });
  const L = 52, T = 26, X = t => L + t * 17, Y = y => T + (70 - y) * 3.2;
  let e = `<line x1="${L}" y1="${Y(60)}" x2="${X(20) + 8}" y2="${Y(60)}" stroke="${TURUNCU}" stroke-width="1.6" stroke-dasharray="6 4"/>`;
  e += txt(X(13), Y(60) - 10, 'limit hız: 60 m/s', { size: 14, c: TURUNCU });
  e += txt(X(4.6), Y(18), 'ivme azalıyor', { size: 13, w: 700, c: GRI, a: 'start' });
  return g.replace('</svg>', e + '</svg>');
};

// 3) Düzgün çembersel hareket: iki konumda hız (teğet) ve merkezcil ivme (merkeze doğru)
const P = (cx, cy, r, a) => [cx + r * Math.cos(rad(a)), cy - r * Math.sin(rad(a))];
const donus = (cx, cy, r, a0, a1, c = GRI) => {
  const [x0, y0] = P(cx, cy, r, a0), [x1, y1] = P(cx, cy, r, a1), [xb, yb] = P(cx, cy, r, a1 - 6);
  return `<path d="M ${x0} ${y0} A ${r} ${r} 0 0 0 ${xb} ${yb}" fill="none" stroke="${c}" stroke-width="2"/>` + ok(xb, yb, x1, y1, c, 2, 10);
};
const fCember = (mm = 68) => {
  const cx = 175, cy = 165, r = 110;
  let b = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#94a3b8" stroke-width="2.2"/>`;
  b += `<circle cx="${cx}" cy="${cy}" r="4" fill="${KOYU}"/>` + txt(cx - 6, cy + 24, 'O', { size: 16, c: KOYU });
  b += donus(cx, cy, r + 22, 205, 245);
  [[0, 'K'], [90, 'L']].forEach(([a, s]) => {
    const [x, y] = P(cx, cy, r, a);
    const tx = -Math.sin(rad(a)), ty = -Math.cos(rad(a));
    b += ok(x, y, x + tx * 72, y + ty * 72, MAVI, 3.4, 13);
    b += ok(x, y, x + (cx - x) * 0.45, y + (cy - y) * 0.45, TURUNCU, 3.4, 13);
    b += `<circle cx="${x}" cy="${y}" r="7" fill="${MOR}"/>`;
  });
  // etiketler
  b += txt(cx + r + 20, cy + 26, 'K', { size: 17, c: MOR });
  b += txt(cx + r + 12, cy - 78, 'v', { size: 18, c: MAVI, it: true, a: 'start' });
  b += txt(cx + r - 34, cy - 12, 'a', { size: 18, c: TURUNCU, it: true });
  b += txt(cx + 22, cy - r - 12, 'L', { size: 17, c: MOR });
  b += txt(cx - 78, cy - r - 12, 'v', { size: 18, c: MAVI, it: true });
  b += txt(cx + 16, cy - r + 42, 'a', { size: 18, c: TURUNCU, it: true, a: 'start' });
  return svg(b, 350, 300, mm);
};
// Soru 1 ve slayt 7: r = 2 m, sürat 6 m/s
const fS1 = (mm = 58) => {
  const cx = 150, cy = 150, r = 105;
  let b = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.2"/>`;
  b += `<circle cx="${cx}" cy="${cy}" r="4" fill="${KOYU}"/>` + txt(cx - 14, cy + 6, 'O', { size: 16, c: KOYU, a: 'end' });
  b += `<line x1="${cx}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="${YESIL}" stroke-width="2.2" stroke-dasharray="6 4"/>`;
  b += txt(cx + r / 2, cy + 24, 'r = 2 m', { size: 15, c: YESIL });
  b += ok(cx + r, cy, cx + r, cy - 82, MAVI, 3.4, 13) + txt(cx + r + 12, cy - 56, '6 m/s', { size: 15, c: MAVI, a: 'start' });
  b += `<circle cx="${cx + r}" cy="${cy}" r="7" fill="${MOR}"/>`;
  b += donus(cx, cy, r + 18, 115, 155);
  return svg(b, 320, 290, mm);
};
// Soru 9: buz pistinde ipe bağlı kızak (üstten görünüş)
const fS9 = (mm = 56) => {
  const cx = 150, cy = 140, r = 100;
  let b = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="7 5"/>`;
  b += `<circle cx="${cx}" cy="${cy}" r="9" fill="#e2e8f0" stroke="${KOYU}" stroke-width="2"/>` + txt(cx, cy + 32, 'direk', { size: 13.5, w: 700, c: GRI });
  const [x, y] = P(cx, cy, r, 30);
  b += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="${KOYU}" stroke-width="2.4"/>`;
  b += `<rect x="${x - 16}" y="${y - 12}" width="32" height="24" rx="4" fill="#f1ecfd" stroke="${MOR}" stroke-width="2.2" transform="rotate(-30 ${x} ${y})"/>`;
  const [mx, my] = P(cx, cy, r * 0.5, 30);
  b += txt(mx - 6, my - 12, 'ip, r = 3 m', { size: 13.5, c: KOYU, a: 'end' });
  b += txt(x + 18, y + 30, '4 kg', { size: 14, c: MOR, a: 'start' });
  b += donus(cx, cy, r + 18, 60, 110);
  return svg(b, 300, 260, mm);
};

// 4) Elektriksel kuvvet: aynı cins iter, zıt cins çeker
const yuk = (x, y, s, c) => `<circle cx="${x}" cy="${y}" r="20" fill="${c}22" stroke="${c}" stroke-width="2.4"/>` + txt(x, y + 6, s, { size: 16, c, hw: 0 });
const fCoulomb = (mm = 120) => {
  let b = '';
  b += yuk(120, 50, '+', PEMBE) + yuk(300, 50, '+', PEMBE);
  b += ok(98, 50, 40, 50, KOYU, 3, 12) + ok(322, 50, 380, 50, KOYU, 3, 12);
  b += txt(70, 32, 'F', { size: 16, c: KOYU, it: true }) + txt(352, 32, 'F', { size: 16, c: KOYU, it: true });
  b += txt(210, 56, 'aynı cins: itme', { size: 14, w: 700, c: GRI });
  b += yuk(120, 130, '+', PEMBE) + yuk(300, 130, '−', MAVI);
  b += ok(142, 130, 200, 130, KOYU, 3, 12) + ok(278, 130, 220, 130, KOYU, 3, 12);
  b += txt(170, 112, 'F', { size: 16, c: KOYU, it: true }) + txt(250, 112, 'F', { size: 16, c: KOYU, it: true });
  b += txt(210, 172, 'zıt cins: çekme', { size: 14, w: 700, c: GRI });
  b += `<line x1="430" y1="12" x2="430" y2="182" stroke="#e2e8f0" stroke-width="1.5"/>`;
  // Elektriksel alan: + yükten dışarı, − yüke doğru
  b += yuk(510, 96, '+', PEMBE) + yuk(660, 96, '−', MAVI);
  [0, 90, 180, 270].forEach(a => {
    const c = Math.cos(rad(a)), s = Math.sin(rad(a));
    b += ok(510 + 26 * c, 96 - 26 * s, 510 + 62 * c, 96 - 62 * s, PEMBE, 2.6, 10);
    b += ok(660 + 62 * c, 96 - 62 * s, 660 + 26 * c, 96 - 26 * s, MAVI, 2.6, 10);
  });
  b += txt(510, 182, 'alan dışarı', { size: 13.5, w: 700, c: PEMBE }) + txt(660, 182, 'alan içeri', { size: 13.5, w: 700, c: MAVI });
  return svg(b, 740, 192, mm);
};
// Soru 5: K (+2q) ve L (+q), aralarında d
const fS5 = (mm = 70) => {
  let b = yuk(80, 50, '+2q', PEMBE).replace('r="20"', 'r="26"') + yuk(300, 50, '+q', PEMBE);
  b += txt(44, 56, 'K', { size: 16, c: KOYU, a: 'end' }) + txt(270, 56, 'L', { size: 16, c: KOYU, a: 'end' });
  b += `<line x1="80" y1="92" x2="300" y2="92" stroke="${GRI}" stroke-width="1.4" stroke-dasharray="5 4"/>`;
  b += txt(190, 84, 'd', { size: 16, c: GRI, it: true });
  return svg(b, 380, 115, mm);
};

// 5) Örnek 1: düz yatay virajda otomobil (üstten)
const fViraj = (mm = 72) => {
  const cx = 60, cy = 300, R1 = 190, R2 = 250, Rm = 220;
  const arc = (R) => { const [x0, y0] = P(cx, cy, R, 5), [x1, y1] = P(cx, cy, R, 85); return `M ${x0} ${y0} A ${R} ${R} 0 0 0 ${x1} ${y1}`; };
  let b = `<path d="${arc(R2)} L ${P(cx, cy, R1, 85).join(' ')} A ${R1} ${R1} 0 0 1 ${P(cx, cy, R1, 5).join(' ')} Z" fill="#e5e7eb" stroke="${GRI}" stroke-width="2"/>`;
  b += `<path d="${arc(Rm)}" fill="none" stroke="#fff" stroke-width="2.4" stroke-dasharray="12 10"/>`;
  b += `<circle cx="${cx}" cy="${cy}" r="4" fill="${KOYU}"/>` + txt(cx + 14, cy - 8, 'merkez', { size: 13, w: 700, c: GRI, a: 'start' });
  const a = 45, [x, y] = P(cx, cy, Rm, a);
  b += `<rect x="${x - 22}" y="${y - 12}" width="44" height="24" rx="6" fill="${MOR}" transform="rotate(${-(a + 90)} ${x} ${y})"/>`;
  const tx = -Math.sin(rad(a)), ty = -Math.cos(rad(a));
  b += ok(x + tx * 26, y + ty * 26, x + tx * 90, y + ty * 90, MAVI, 3.2, 12) + txt(x + tx * 62 + 16, y + ty * 62 + 8, 'v', { size: 17, c: MAVI, it: true, a: 'start' });
  b += ok(x - 0.12 * (x - cx), y - 0.12 * (y - cy), x - 0.42 * (x - cx), y - 0.42 * (y - cy), TURUNCU, 3.4, 13);
  const [lx, ly] = P(cx, cy, Rm * 0.52, a + 12);
  b += txt(lx + 6, ly + 10, `${sub('f', 's')}merkeze`, { size: 14, c: TURUNCU, a: 'start' });
  b += `<line x1="${cx}" y1="${cy}" x2="${cx + Rm}" y2="${cy}" stroke="${GRI}" stroke-width="1.4" stroke-dasharray="5 4"/>` + txt(cx + 120, cy + 16, 'r = 50 m', { size: 14, c: KOYU });
  return svg(b, 340, 320, mm);
};
// Soru 7: yatay zeminde 4 kg kutu, yatay F
const fS7 = (mm = 64) => {
  let b = `<line x1="20" y1="120" x2="380" y2="120" stroke="${GRI}" stroke-width="2.6"/>`;
  for (let x = 30; x < 380; x += 22) b += `<line x1="${x}" y1="120" x2="${x - 12}" y2="134" stroke="#94a3b8" stroke-width="1.4"/>`;
  b += `<rect x="150" y="64" width="70" height="56" rx="5" fill="#f1ecfd" stroke="${MOR}" stroke-width="2.2"/>` + txt(185, 98, '4 kg', { size: 15, c: '#4c1d95', hw: 0 });
  b += ok(220, 92, 320, 92, MAVI, 3.4, 13) + txt(330, 98, 'F', { size: 17, c: MAVI, it: true, a: 'start' });
  b += txt(200, 30, 'yatay zemin: kₛ = 0,3 ve k = 0,2', { size: 14, w: 700, c: KOYU });
  return svg(b, 400, 140, mm);
};

const senaryo = `<table class="t"><tr><th>Öğrenme çıktısı</th><th>S1</th><th>S2</th><th>S3</th><th>S4</th><th>S5</th></tr>
<tr><td>11.1.1–11.1.5 (1. yazılı konuları)</td><td>1</td><td>1</td><td>2</td><td>2</td><td>2</td></tr>
<tr><td>11.1.6 Statik ve kinetik sürtünme</td><td>1</td><td>1</td><td>-</td><td>-</td><td>-</td></tr>
<tr><td>11.1.7 Sürtünmenin matematiksel modeli</td><td>1</td><td>-</td><td>1</td><td>1</td><td>1</td></tr>
<tr><td>11.1.8 Limit hız</td><td>1</td><td>1</td><td>1</td><td>1</td><td>-</td></tr>
<tr><td>11.1.9 Çembersel hareket: yörünge ve hız</td><td>1</td><td>1</td><td>1</td><td>-</td><td>1</td></tr>
<tr><td>11.1.10 Çembersel hareketin değişkenleri</td><td>1</td><td>2</td><td>2</td><td>1</td><td>2</td></tr>
<tr><td>11.2.1 Elektriksel kuvvet</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td></tr>
<tr><td>11.2.2 Elektriksel alan</td><td>1</td><td>1</td><td>-</td><td>-</td><td>-</td></tr>
<tr><td><b>Toplam</b></td><td><b>8</b></td><td><b>8</b></td><td><b>8</b></td><td><b>6</b></td><td><b>7</b></td></tr></table>`;
const veri = `<table class="t" style="width:auto;margin:6px 0"><tr><th>d (cm)</th><td>10</td><td>20</td><td>30</td></tr><tr><th>F (N)</th><td>36</td><td>9</td><td>4</td></tr></table>`;

const sorular = [
  { metin: 'Bir cisim, yarıçapı 2 m olan çembersel yörüngede sabit 6 m/s süratle dönüyor.', sekil: fS1(52), kok: 'Cismin merkezcil ivmesinin büyüklüğü kaç m/s²’dir?', siklar: ['3', '6', '12', '18', '36'] },
  { metin: 'Yatay zeminde duran 5 kg kutuya yatay F kuvveti uygulanıyor ve F yavaş yavaş artırılıyor. Kutuya etki eden sürtünme kuvvetinin F ile değişimi grafikteki gibidir.', sekil: fS2(74), kok: 'Buna göre<br>I. Statik sürtünme katsayısı 0,4’tür.<br>II. Kinetik sürtünme katsayısı 0,3’tür.<br>III. F = 10 N iken sürtünme kuvveti 10 N’dur.<br>yargılarından hangileri doğrudur?', siklar: ['Yalnız I', 'Yalnız III', 'I ve II', 'II ve III', 'I, II ve III'] },
  { metin: 'Aynı büyüklükte ve aynı biçimdeki X ve Y toplarının kütleleri sırasıyla m ve 4m’dir. Toplar aynı ortamda yeterince yüksekten bırakılıyor. Hava direnci $F_d = k \\cdot A \\cdot v^2$ modeline uyuyor.', kok: 'X’in limit hızının Y’nin limit hızına oranı kaçtır?', siklar: ['$\\tfrac{1}{4}$', '$\\tfrac{1}{2}$', '1', '2', '4'] },
  { metin: 'Düzgün çembersel hareket yapan bir cisim için<br>I. Hız vektörü sabittir.<br>II. Merkezcil ivmenin büyüklüğü sabittir.<br>III. Periyot sabittir.<br>yargıları veriliyor.', kok: 'Bu yargılardan hangileri doğrudur?', siklar: ['Yalnız I', 'Yalnız II', 'II ve III', 'I ve III', 'I, II ve III'] },
  { metin: 'Şekildeki +2q yüklü K ve +q yüklü L küreleri arasındaki uzaklık d’dir. K’nin L’ye uyguladığı elektriksel kuvvetin büyüklüğü F’dir.', sekil: fS5(80), kok: 'Buna göre<br>I. L’nin K’ye uyguladığı kuvvetin büyüklüğü F’dir.<br>II. Küreler birbirini iter.<br>III. Uzaklık 2d yapılırsa kuvvet F/2 olur.<br>yargılarından hangileri doğrudur?', siklar: ['I ve II', 'Yalnız I', 'Yalnız III', 'II ve III', 'I, II ve III'] },
  { metin: '−4 µC yüklü noktasal bir cisimden 3 m uzaktaki P noktası veriliyor. Coulomb sabiti $k = 9 \\cdot 10^9$ N·m²/C²’dir.', kok: 'P noktasındaki elektriksel alanın büyüklüğü ve yönü nedir?', siklar: ['$4 \\cdot 10^3$ N/C, yükten uzaklaşan yönde', '$4 \\cdot 10^3$ N/C, yüke doğru', '$12 \\cdot 10^3$ N/C, yüke doğru', '$36 \\cdot 10^3$ N/C, yüke doğru', '$36 \\cdot 10^3$ N/C, yükten uzaklaşan yönde'], k: 1 },
  { metin: '<b>Açık uçlu (10 puan).</b> Yatay zeminde durmakta olan 4 kg kutu ile zemin arasındaki statik sürtünme katsayısı 0,3, kinetik sürtünme katsayısı 0,2’dir. Kutuya yatay F kuvveti uygulanıyor.', sekil: fS7(92), kok: 'a) F = 10 N iken kutu hareket eder mi? Sürtünme kuvvetinin büyüklüğünü ve yönünü yazınız. (3 puan)<br>b) F = 28 N iken kutunun ivmesini bulunuz. (4 puan)<br>c) F = 28 N iken kutunun serbest cisim diyagramını kuvvet değerleriyle çiziniz. (3 puan)', ek: '<div style="height:14mm"></div>' },
  { metin: '<b>Açık uçlu (10 puan).</b> Donanımıyla birlikte kütlesi 70 kg olan bir paraşütçü, paraşüt kapalıyken 60 m/s limit hıza ulaşıyor. Hava direnci $F_d = k \\cdot A \\cdot v^2$ modeline uyuyor.', kok: 'a) Limit hızla düşerken hava direnci kuvveti kaç N’dur? (3 puan)<br>b) Hızı 30 m/s iken hava direnci kuvvetini ve paraşütçüye etki eden bileşke kuvvetin büyüklüğünü ve yönünü bulunuz. (3 puan)<br>c) Paraşüt açılınca k · A çarpımı 100 katına çıkıyor. Yeni limit hızı ve bu hızda hava direnci kuvvetini bulunuz. (4 puan)', ek: '<div style="height:14mm"></div>' },
  { metin: '<b>Açık uçlu (10 puan).</b> Sürtünmesiz kabul edilen buz pistinde 4 kg kızak, ortadaki direğe 3 m uzunluğunda yatay iple bağlıdır. Kızak düzgün çembersel hareketle 3 saniyede bir tur atıyor. π = 3 alınız.', sekil: fS9(72), kok: 'a) Kızağın çizgisel süratini bulunuz. (3 puan)<br>b) Merkezcil ivmenin büyüklüğünü ve yönünü yazınız. (3 puan)<br>c) İpteki gerilme kuvvetini bulunuz. İp koparsa kızak hangi doğrultuda hareket eder? (4 puan)', ek: '<div style="height:14mm"></div>' },
  { metin: '<b>Açık uçlu (10 puan).</b> Bir öğrenci, yükleri değişmeyen iki küre arasındaki uzaklığı (d) değiştirip küreler arasındaki elektriksel kuvveti (F) ölçüyor.' + veri, kok: 'a) Verilere göre F ile d arasındaki ilişkiyi yazınız. (3 puan)<br>b) d = 60 cm iken kuvvet kaç N olur? (3 puan)<br>c) d = 10 cm iken kürelerden birinin yükü 2 katına çıkarılırsa kuvvet kaç N olur? Küreler birbirini itiyorsa yüklerinin cinsi hakkında ne söylenebilir? (4 puan)', ek: '<div style="height:14mm"></div>' },
];

const govde = [
  kutu('sari', 'Yazılıdan önce', 'Bu not, 11. sınıf 1. dönem 2. yazılı için sürtünme, limit hız, düzgün çembersel hareket, elektriksel kuvvet ve elektriksel alanı toplar. Okulunun seçtiği senaryoyu öğretmeninden öğren. Bütün sorularda <b>g = 10 m/s²</b>, <b>π = 3</b> ve <b>k = 9 · 10⁹ N·m²/C²</b> alınmıştır.'),
  bolum(1, 'Hangi konudan kaç soru?', senaryo + '<p style="font-size:8.3pt">S1-S5, MEB konu-soru dağılım tablosundaki beş senaryodur. “-” o öğrenme çıktısından soru ayrılmadığını gösterir. <b>Her senaryoda</b> çembersel hareketin değişkenlerinden (11.1.10) ve elektriksel kuvvetten (11.2.1) soru vardır. 1. yazılı konuları için Not #3’e bak.</p>'),
  bolum(2, 'Sürtünme. Statik mi, kinetik mi?', `<div class="ikili"><div>${sekil(fSurtunme(), '6 kg kutu. Tepki kuvveti N = 60 N, kₛ = 0,5, k = 0,4.')}</div><div><p>Cisim <b>duruyorsa</b> statik sürtünme, uygulanan kuvvet kadardır ve ona zıt yönlüdür. Sınırı vardır: en fazla <b>kₛ · N</b>.</p><p>Cisim <b>kayıyorsa</b> kinetik sürtünme sabittir: <b>k · N</b>. Kinetik sürtünme genellikle en büyük statik sürtünmeden küçüktür.</p><table class="t"><tr><th>6 kg kutuya F</th><th>Sürtünme</th></tr><tr><td>F = 18 N</td><td>Durur, 18 N statik</td></tr><tr><td>F = 36 N</td><td>Kayar, 24 N kinetik. a = 2 m/s²</td></tr></table></div></div>${kutu('ana', 'Sürtünme modeli', '$f_k = k \\cdot N$ &nbsp; ve &nbsp; $f_{s,\\,en\\,büyük} = k_s \\cdot N$. Yatay zeminde başka düşey kuvvet yoksa $N = mg$. Sürtünme yüzeylerin cinsine ve tepki kuvvetine bağlıdır, temas alanına bağlı değildir.')}`),
  bolum(3, 'Limit hız. Net kuvvet sıfır, hız sabit', `<div class="ikili"><div>${sekil(fLimit(), 'Paraşütü kapalı paraşütçünün hızı. İvme sıfıra iner, hız 60 m/s’de sabitlenir.')}</div><div><p>Düşen cisme ağırlık ve hava direnci etki eder. Hız arttıkça direnç artar, bileşke kuvvet ve ivme azalır.</p><p>Direnç ağırlığa eşit olunca bileşke kuvvet sıfırdır. Cisim <b>durmaz</b>, sabit hızla düşer. Bu hız <b>limit hızdır</b>.</p></div></div>${kutu('ana', 'Model', '$F_d = k \\cdot A \\cdot v^2$ &nbsp; Limit hızda $mg = k A v_L^2$, yani $v_L = \\sqrt{\\dfrac{mg}{kA}}$. Kütle büyürse limit hız artar. Kesit alanı (A) büyürse limit hız azalır. Hız 2 katına çıkarsa direnç 4 katına çıkar.')}`),
  bolum(4, 'Düzgün çembersel hareket. Hız teğet, ivme merkeze', `<div class="ikili"><div>${sekil(fCember(), 'Mavi: hız vektörü (teğet). Turuncu: merkezcil ivme (merkeze doğru).')}</div><div><table class="t"><tr><th>Nicelik</th><th>Bağıntı</th></tr><tr><td>Frekans</td><td>$f = \\dfrac{1}{T}$</td></tr><tr><td>Çizgisel hız</td><td>$v = \\dfrac{2\\pi r}{T} = \\omega r$</td></tr><tr><td>Açısal hız</td><td>$\\omega = \\dfrac{2\\pi}{T}$</td></tr><tr><td>Merkezcil ivme</td><td>$a = \\dfrac{v^2}{r} = \\omega^2 r$</td></tr><tr><td>Merkezcil kuvvet</td><td>$F = m\\dfrac{v^2}{r}$</td></tr></table></div></div>${kutu('ana', 'Merkezcil kuvveti kim sağlar?', 'Merkezcil kuvvet yeni bir kuvvet değildir, merkeze yönelen <b>bileşke kuvvettir</b>. İpe bağlı taşta ip gerilmesi, virajdaki otomobilde statik sürtünme, Dünya çevresindeki uyduda kütle çekim kuvveti bu görevi yapar. Sürat sabittir ama hızın yönü sürekli değişir.')}`),
  page,
  bolum(5, 'Elektriksel kuvvet ve elektriksel alan', `${sekil(fCoulomb(), 'Etkileşen iki yüke etki eden kuvvetler eşit büyüklükte ve zıt yönlüdür.')}<div class="ikili"><div>${kutu('ana', 'Coulomb yasası', '$F = k\\dfrac{q_1 \\cdot q_2}{d^2}$ &nbsp; $k = 9 \\cdot 10^9$ N·m²/C²<br>1 µC = 10⁻⁶ C. Uzaklık 2 katına çıkarsa kuvvet <b>dörtte birine</b> iner.')}</div><div>${kutu('ana', 'Elektriksel alan', '$E = k\\dfrac{q}{d^2}$ &nbsp; birimi N/C &nbsp; $F = q \\cdot E$<br>Artı yüke alanla <b>aynı</b>, eksi yüke alana <b>zıt</b> yönde kuvvet etki eder.')}</div></div><table class="t"><tr><th>Değişiklik</th><th>Kuvvet</th></tr><tr><td>Yüklerden biri 3 katına çıkarsa</td><td>3 katına çıkar</td></tr><tr><td>Uzaklık 3 katına çıkarsa</td><td>9’da birine iner</td></tr><tr><td>Uzaklık yarıya inerse</td><td>4 katına çıkar</td></tr></table>`),
  hatalar([
    ['Sürtünme kuvveti her zaman k · N’dir.', 'Cisim duruyorsa statik sürtünme uygulanan kuvvet kadardır. kₛ · N yalnız en büyük değeridir. Kayan cisimde $f_k = k \\cdot N$ olur.'],
    ['Limit hıza ulaşan cisme kuvvet etki etmez.', 'Ağırlık ve hava direnci yine vardır. Eşit oldukları için sıfır olan <b>bileşke kuvvettir</b>, cisim sabit hızla düşer.'],
    ['Serbest cisim diyagramına “merkezcil kuvvet” ayrıca çizilir.', 'Merkezcil kuvveti ip gerilmesi, sürtünme ya da kütle çekimi sağlar. Diyagrama yalnız bu gerçek kuvvetler çizilir.'],
    ['İp koparsa taş merkezden dışarı doğru kaçar.', 'Kopma anında merkezcil kuvvet biter. Taş o andaki hız vektörü yönünde, yani <b>teğet</b> doğrultuda düz gider.'],
    ['Büyük yük küçük yüke daha büyük kuvvet uygular.', 'Newton’ın üçüncü yasasına göre iki yüke etki eden elektriksel kuvvetler <b>eşit büyüklükte</b> ve zıt yönlüdür.'],
  ]),
  page,
  bolum(6, 'İki çözümlü yazılı sorusu', '<p>Bağıntıyı yaz, birimleri SI’ya çevir, sonucun yanına birimini ve gerekiyorsa yönünü ekle.</p>'),
  ornek(1, 'VİRAJDAKİ OTOMOBİL (10 PUAN)', `<div class="ikili"><div>${sekil(fViraj(), 'Düz yatay viraj, üstten görünüş.')}</div><div><p>1000 kg otomobil, yarıçapı 50 m olan düz yatay virajı sabit 10 m/s süratle dönüyor. Lastiklerle yol arasındaki statik sürtünme katsayısı 0,8’dir.</p><p><b>a)</b> Merkezcil ivmeyi bulunuz. (3 puan)<br><b>b)</b> Merkezcil kuvveti bulunuz. Bu görevi hangi kuvvet yapar? (3 puan)<br><b>c)</b> Otomobil kaymadan en fazla hangi süratle dönebilir? (4 puan)</p></div></div><p><b>a)</b> $a = \\dfrac{v^2}{r} = \\dfrac{10^2}{50} =$ <b>2 m/s², merkeze doğru</b>.</p><p><b>b)</b> $F = m a = 1000 \\cdot 2 =$ <b>2000 N</b>. Lastikler yol üzerinde kaymadığı için bu görevi <b>statik sürtünme kuvveti</b> yapar.</p><p><b>c)</b> En büyük statik sürtünme $k_s m g = 0{,}8 \\cdot 1000 \\cdot 10 = 8000$ N. $m\\dfrac{v^2}{r} = 8000$ ise $v^2 = \\dfrac{8000 \\cdot 50}{1000} = 400$, yani <b>v = 20 m/s</b> (72 km/sa). Islak yolda kₛ azalır, güvenli sürat de düşer.</p><p><i>Puanlama. a) bağıntı 1, sonuç 1, yön 1. b) işlem 2, kuvvetin adı 1. c) en büyük sürtünme 2, sürat 2.</i></p>`),
  ornek(2, 'İKİ YÜKLÜ KÜRE (10 PUAN)', `<p>+20 µC yüklü K küresi ile −50 µC yüklü L küresi arasındaki uzaklık 3 m’dir. $k = 9 \\cdot 10^9$ N·m²/C².</p><p><b>a)</b> Küreler arasındaki elektriksel kuvvetin büyüklüğünü bulunuz. Kuvvet itme mi, çekme mi? (4 puan)<br><b>b)</b> L’nin K’ye uyguladığı kuvvetin büyüklüğünü ve yönünü yazınız. (3 puan)<br><b>c)</b> K’nin L’nin bulunduğu noktada oluşturduğu elektriksel alanı bulunuz. (3 puan)</p><p><b>a)</b> $F = k\\dfrac{q_1 q_2}{d^2} = 9 \\cdot 10^9 \\cdot \\dfrac{(20 \\cdot 10^{-6})(50 \\cdot 10^{-6})}{3^2} = 10^9 \\cdot 10^{-9} =$ <b>1 N</b>. Yükler zıt cins olduğu için <b>çekme</b>.</p><p><b>b)</b> Newton’ın üçüncü yasası: <b>1 N, L’ye doğru</b>.</p><p><b>c)</b> $E = k\\dfrac{q}{d^2} = 9 \\cdot 10^9 \\cdot \\dfrac{20 \\cdot 10^{-6}}{9} =$ <b>2 · 10⁴ N/C</b>, K’den uzaklaşan yönde. Kontrol: $F = qE = 1$ N.</p><p><i>Puanlama. a) bağıntı 1, µC çevirme 1, sonuç 1, çekme 1. b) büyüklük 1, yön 2. c) işlem 1, sonuç 1, yön 1.</i></p>`),
  page,
  bolum('?', 'Kendini dene. 6 çoktan seçmeli soru', '<p>Her soru 10 puandır. Açık uçlu sorularla birlikte toplam 100 puan. g = 10 m/s², π = 3.</p>'),
  ...sorular.slice(0, 3).map((q, i) => soru(i + 1, q)),
  page,
  bolum('?', 'Kendini dene. Çembersel hareket ve elektrik', '<p>Her soru 10 puandır.</p>'),
  ...sorular.slice(3, 6).map((q, i) => soru(i + 4, q)),
  page,
  bolum('?', 'Yazılı provası. 4 açık uçlu soru', '<p>g = 10 m/s², π = 3. Her soruda bağıntıyı, işlemi, birimi ve gereken yönü göster.</p>'),
  ...sorular.slice(6, 8).map((q, i) => soru(i + 7, q)),
  page,
  ...sorular.slice(8).map((q, i) => soru(i + 9, q)),
  page,
  cevaplar([
    ['D', '$a = \\dfrac{v^2}{r} = \\dfrac{36}{2} = 18$ m/s², merkeze doğru. <b>Instagram 7. slayttaki mini sorunun cevabı da D, 18 m/s².</b>'],
    ['E', 'N = mg = 50 N. En büyük statik sürtünme 20 N: kₛ = 20 / 50 = 0,4. Kinetik sürtünme 15 N: k = 15 / 50 = 0,3. F = 10 N iken kutu durur, statik sürtünme 10 N’dur. Üç yargı da doğru.'],
    ['B', '$v_L = \\sqrt{\\dfrac{mg}{kA}}$. k ve A aynı, kütle 4 katı: Y’nin limit hızı 2 katıdır. Oran 1/2.'],
    ['C', 'Hızın yönü sürekli değişir, I yanlış. Sürat ve yarıçap sabit olduğu için $v^2 / r$ ve periyot sabittir.'],
    ['A', 'Etkileşen iki yüke eşit büyüklükte ve zıt yönlü kuvvet etki eder (I doğru). Aynı cins yükler iter (II doğru). Uzaklık 2 katına çıkınca kuvvet F/4 olur (III yanlış).'],
    ['B', '$E = 9 \\cdot 10^9 \\cdot \\dfrac{4 \\cdot 10^{-6}}{3^2} = 4 \\cdot 10^3$ N/C. Eksi yükün alanı yüke doğrudur.'],
    ['-', 'N = 40 N. En büyük statik sürtünme 0,3 · 40 = 12 N, kinetik sürtünme 0,2 · 40 = 8 N.<br>a) 10 &lt; 12 olduğu için kutu <b>hareket etmez</b>. Statik sürtünme <b>10 N, F’ye zıt yönde</b>. Karşılaştırma 1, büyüklük 1, yön 1 puan.<br>b) 28 &gt; 12, kutu kayar. $a = (28 - 8) / 4 =$ <b>5 m/s², F yönünde</b>. Kinetik sürtünme 1, net kuvvet 1, ivme 2 puan.<br>c) <b>mg = 40 N aşağı, N = 40 N yukarı, F = 28 N, fₖ = 8 N F’ye zıt</b>. Her kuvvet ve yönü yaklaşık 1 puan (toplam 3).'],
    ['-', 'a) Limit hızda bileşke kuvvet sıfır: $F_d = mg =$ <b>700 N</b>. 3 puan.<br>b) Hız yarıya inince direnç dörtte birine iner: $700 / 4 =$ <b>175 N</b>. Bileşke kuvvet $700 - 175 =$ <b>525 N aşağı</b>. Direnç 2, bileşke kuvvet 1 puan.<br>c) $v_L$, $\\sqrt{kA}$ ile ters orantılıdır: $60 / \\sqrt{100} =$ <b>6 m/s</b>. Bu hızda da direnç ağırlığa eşittir: <b>700 N</b>. Limit hız 3, direnç 1 puan.'],
    ['-', 'a) $v = 2\\pi r / T = (2 \\cdot 3 \\cdot 3) / 3 =$ <b>6 m/s</b>. Bağıntı 1, sonuç 2 puan.<br>b) $a = v^2 / r = 36 / 3 =$ <b>12 m/s², direğe (merkeze) doğru</b>. Sonuç 2, yön 1 puan.<br>c) Merkezcil kuvveti ip gerilmesi sağlar: $T_{ip} = m a = 4 \\cdot 12 =$ <b>48 N</b>. İp koparsa kızak <b>kopma anındaki hız yönünde, yörüngeye teğet</b> doğrultuda düz gider. Gerilme 2, doğrultu 2 puan.'],
    ['-', 'a) Uzaklık 2 katına çıkınca kuvvet 1/4’e, 3 katına çıkınca 1/9’a iniyor: $F \\cdot d^2$ sabittir. <b>F, d²</b> ile ters orantılıdır. 3 puan.<br>b) 60 cm, 10 cm’nin 6 katı: $36 / 36 =$ <b>1 N</b>. 3 puan.<br>c) Kuvvet yüklerden biriyle doğru orantılı: $2 \\cdot 36 =$ <b>72 N</b> (2 puan). Birbirini iten küreler <b>aynı cins</b> yüklüdür (2 puan).'],
  ]),
  kutu('ana', 'Son kontrol', 'Sürtünmede önce cismin durup durmadığına bak. Limit hızda bileşke kuvvet sıfırdır. Çembersel harekette hız teğet, ivme merkeze doğrudur. Coulomb’da uzaklığın karesini al ve µC’yi C’ye çevir.'),
  sonraki('Elektriksel kuvvet: Coulomb yasası (1 Ocak tatil, yeni not 8 Ocak’ta)'),
  '<p style="font-size:8pt;margin-top:10px">Kapsam kaynağı. MEB 2026-2027 11. sınıf fizik konu-soru dağılım tablosu, 1. dönem 2. ortak yazılı. Sitedeki <a href="https://benfizikyapamiyorum.com/ucretsiz/11-Sinif-MEB-Senaryolari.pdf">MEB senaryoları derlemesi, sayfa 4</a>. Sorular BFY için özgün hazırlanmıştır. Bu çalışma resmî sınav sorusu değildir.</p>',
].join('\n');

const slaytlar = [
  { pill: '2. YAZILI', h: 'Yazılıda <em>ne çıkıyor?</em>', lst: ['<b>Çembersel hareketin değişkenleri</b>. Her senaryoda 1–2 soru.', '<b>Elektriksel kuvvet</b>. Beş senaryonun hepsinde.', '<b>Sürtünme modeli</b> ve <b>limit hız</b>. Dört senaryoda.', '<b>Elektriksel alan</b>. Senaryo 1 ve 2’de.'], bant: ['5 MEB senaryosu', 'Toplam 6–8 soru'] },
  { pill: 'SÜRTÜNME', h: 'Duruyor mu, <em>kayıyor mu?</em>', svg: fSurtunme(150), lst: ['Duruyorsa statik sürtünme = <b>uygulanan kuvvet</b>.', 'Kayıyorsa $f_k = k \\cdot N$, <b>sabit</b>.'] },
  { pill: 'LİMİT HIZ', h: 'Limit hızda <em>ivme sıfır.</em>', svg: fLimit(150).replace('max-width:100%', 'max-width:100%;max-height:430px'), lst: ['Sıfır olan <b>bileşke kuvvettir</b>, cisim durmaz.', '$v_L = \\sqrt{\\dfrac{mg}{kA}}$: paraşüt A’yı büyütür, $v_L$ düşer.'] },
  { pill: 'ÇEMBERSEL', h: 'Hız teğet, <em>ivme merkeze.</em>', svg: fCember(120), lst: ['$a = \\dfrac{v^2}{r}$ &nbsp; ve &nbsp; $F = m\\dfrac{v^2}{r}$', 'Merkezcil kuvveti ip, sürtünme ya da kütle çekimi sağlar.'] },
  { pill: 'ELEKTRİK', h: 'Aynı cins iter, <em>zıt cins çeker.</em>', svg: fCoulomb(160), lst: ['$F = k\\dfrac{q_1 q_2}{d^2}$ &nbsp; ve &nbsp; $E = k\\dfrac{q}{d^2}$', 'Uzaklık 2 katı → kuvvet <b>dörtte bir</b>.'] },
  { pill: 'DİKKAT', h: 'Puan kaybettiren <em>3 hata</em>', lst: ['<span class="x">✗</span> Limit hızda kuvvet yoktur.<br><span class="v">✓</span> Bileşke kuvvet sıfırdır.', '<span class="x">✗</span> İp koparsa taş dışarı kaçar.<br><span class="v">✓</span> Teğet doğrultuda düz gider.', '<span class="x">✗</span> Büyük yük daha büyük kuvvet uygular.<br><span class="v">✓</span> İki yüke etki eden kuvvetler eşittir.'] },
  { pill: 'SIRA SENDE', h: 'İvme <em>kaç m/s²?</em>', bd: 'Cisim <b>2 m</b> yarıçaplı çemberde sabit <b>6 m/s</b> süratle dönüyor.', svg: fS1(150).replace('max-width:100%', 'max-width:100%;max-height:360px'), sik: ['3', '6', '12', '18', '36'], bant: ['Cevabını yorumlara yaz 👇', 'Çözüm PDF’te'] },
  { pill: 'GÜNLÜK HAYAT', h: 'Viraja <em>kaç km/sa</em> ile girilir?', svg: fViraj(120).replace('max-width:100%', 'max-width:100%;max-height:360px'), lst: ['Merkezcil kuvveti <b>statik sürtünme</b> sağlar.', 'r = 50 m, kₛ = 0,8: $v^2 = k_s g r = 400$', 'En fazla <b>20 m/s = 72 km/sa</b>. Islak yolda daha az.'] },
];

module.exports = {
  sinif: 11, no: 9, gun: 'Cuma', yazili: true, yaziliNo: 2,
  slug: '11-fizik-notlari-9-2-yazili-son-tekrar',
  konuKisa: '2. yazılıya son tekrar',
  pdfBaslik: '2. Yazılıya Son Tekrar',
  baslik: '2. Yazılıya Son Tekrar',
  alt: 'Sürtünme, limit hız, düzgün çembersel hareket, elektriksel kuvvet ve elektriksel alan. Konu özeti, 5 sık hata, 2 çözümlü örnek, 10 soru ve puanlama.',
  slaytBaslik: '2. yazılıya <em>son tekrar</em>',
  slaytAlt: 'Sürtünme, limit hız, çembersel hareket, elektrik.',
  pdfOzet: 'Konu özeti, 5 sık hata, 2 çözümlü örnek, <b>10 soru ve puanlama.</b>',
  govde, slaytlar,
  aciklama: `Fizik yazılısına kaç gün kaldı? ⏳ 11. sınıflar, 2. yazılı için son tekrar burada.

Kaydır, yazılıdan önce şunları kontrol et:
✅ Beş MEB senaryosunda hangi konudan kaç soru var?
✅ Sürtünme: duruyor mu, kayıyor mu?
✅ Limit hızda sıfır olan ne?
✅ Çembersel harekette hız ve ivme nereyi gösterir?
✅ Coulomb yasası ve elektriksel alan
❌ Puan kaybettiren 3 hata
❓ 7. slaytta bir mini soru

📄 Not #9 ücretsiz PDF olarak hazır. Konu özeti, 5 sık hata, 2 çözümlü örnek, 6 test sorusu, 4 açık uçlu soru, çözümler ve puanlama içeriyor.
1) Takip et
2) Profildeki linke dokun
3) 11. sınıf bölümünden notu indir (üyelik yok)

Hazır 3 günlük plan istersen Yazılıya 3 Gün Kala 11 kitapçığı sitede.

7. slayttaki sorunun cevabını yorumlara yaz 👇 Yazılıya girecek arkadaşına gönder.
Her Cuma 11. sınıf için yeni not.

#11sınıf #11sınıffizik #fizik #fiziknotları #yazılı #maarifmodeli #benfizikyapamiyorum`,
  ilkYorum: '📌 PDF profildeki linkte: benfizikyapamiyorum.com/ucretsiz/pdf. 7. slaytın cevabı PDF’in çözüm sayfasında (1. soru). Yazılında başarılar!',
  hub: {
    etiket: '11. SINIF · MAARİF MODELİ · NOT #9',
    baslik: '2. yazılıya son tekrar: sürtünme, limit hız, çembersel hareket ve elektrik',
    aciklama: 'MEB senaryolarına göre konu özeti, 5 sık hata, 2 çözümlü örnek, 10 soru, çözümler ve puanlama.',
    takvimLink: 'Not #9 · 2. yazılıya son tekrar ↓',
    tarih: '2026-12-25',
    devam: { href: '/yazili-3-gun-kala.html#sinif-sec', img: '/img/yazili3gun/kapak-11-2.webp', lab: 'not11_y3g', b: 'Devamı: Yazılıya 3 Gün Kala · 11. sınıf', span: '3 günlük plan, MEB tarzı sorular, prova yazılısı', em: '₺199 →' },
  },
};
