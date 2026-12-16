// 10. sınıf · Not #5 · Atölye: mekanik enerji problemleri · FİZ.10.2.1, FİZ.10.2.2, FİZ.10.2.4
// Enerji çubuklarıyla çözüm planı, kuvvet-yer değiştirme grafiğinde iş ve kinetik enerji, sürtünmeli bölgede ısı,
// güç (P = W/t). Not #4'ün (korunum) devamı: karışık, çok adımlı problemler.
const { txt, ok, bolum, kutu, sekil, hatalar, ornek, soru, cevaplar, sonraki } = require('../lib');
const { grafik } = require('./grafik');

const R = { ep: '#2563eb', ek: '#0f766e', isi: '#c2410c', koyu: '#1d2b53', gri: '#64748b', zemin: '#e2e8f0', pur: '#fdba74', kuv: '#7c3aed' };

const svg = (w, h, b, mm) => `<svg class="sk" viewBox="0 0 ${w} ${h}" style="width:${mm || w * 0.22}mm;max-width:100%">${b}</svg>`;
const kesik = (x1, y1, x2, y2, c = '#94a3b8') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="1.6" stroke-dasharray="5 4"/>`;

// Monoton kübik ara değerleme (Fritsch–Carlson): yol profili verilen noktaların üstüne/altına taşmaz.
function monoton(P) {
  const n = P.length, d = [], m = [];
  for (let i = 0; i < n - 1; i++) d.push((P[i + 1][1] - P[i][1]) / (P[i + 1][0] - P[i][0]));
  m.push(d[0]);
  for (let i = 1; i < n - 1; i++) m.push(d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2);
  m.push(d[n - 2]);
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) { m[i] = 0; m[i + 1] = 0; continue; }
    const a = m[i] / d[i], b = m[i + 1] / d[i], t = a * a + b * b;
    if (t > 9) { const k = 3 / Math.sqrt(t); m[i] = k * a * d[i]; m[i + 1] = k * b * d[i]; }
  }
  const out = [];
  for (let i = 0; i < n - 1; i++) {
    const [x0, y0] = P[i], [x1, y1] = P[i + 1], h = x1 - x0;
    for (let s = 0; s < 24; s++) {
      const t = s / 24, h00 = 2 * t ** 3 - 3 * t ** 2 + 1, h10 = t ** 3 - 2 * t ** 2 + t, h01 = -2 * t ** 3 + 3 * t ** 2, h11 = t ** 3 - t ** 2;
      out.push([x0 + t * h, h00 * y0 + h10 * h * m[i] + h01 * y1 + h11 * h * m[i + 1]]);
    }
  }
  out.push(P[n - 1]);
  return out;
}

// Yol profili (metre). s = px / m, yatay ve düşey aynı ölçek.
function yol(f) {
  const s = f.s, L = f.L || 64, T = f.T || 30, B = f.B || 18;
  const xmax = Math.max(...f.pts.map(p => p[0])), ymax = f.ymax || Math.max(...f.pts.map(p => p[1]));
  const X = x => L + x * s, Y = y => T + (ymax - y) * s;
  const ps = monoton(f.pts);
  let b = '';
  b += `<polygon points="${X(0)},${Y(0) + 10} ${ps.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')} ${X(xmax)},${Y(0) + 10}" fill="${R.zemin}"/>`;
  (f.bolge || []).forEach(z => {
    const seg = ps.filter(([x]) => x >= z.x1 - 1e-9 && x <= z.x2 + 1e-9);
    b += `<polyline points="${seg.map(([x, y]) => `${X(x)},${Y(y) - 4}`).join(' ')}" fill="none" stroke="${z.c}" stroke-width="9" stroke-linecap="round"/>`;
  });
  b += `<polyline points="${ps.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')}" fill="none" stroke="${R.koyu}" stroke-width="3.6" stroke-linejoin="round"/>`;
  b += `<line x1="${L}" y1="${Y(0)}" x2="${X(xmax) + 6}" y2="${Y(0)}" stroke="${R.gri}" stroke-width="1.4"/>`;
  b += `<line x1="${L}" y1="${Y(0)}" x2="${L}" y2="${T - 14}" stroke="${R.koyu}" stroke-width="1.6"/>`;
  b += `<polygon points="${L},${T - 20} ${L - 5},${T - 10} ${L + 5},${T - 10}" fill="${R.koyu}"/>`;
  (f.tik || []).forEach(([y, e, x]) => {
    b += `<line x1="${L - 5}" y1="${Y(y)}" x2="${L + 5}" y2="${Y(y)}" stroke="${R.koyu}" stroke-width="1.6"/>`;
    b += txt(L - 9, Y(y) + 5, e, { size: 14, w: 700, c: R.koyu, a: 'end', halo: false });
    if (x !== undefined) b += kesik(L, Y(y), X(x), Y(y));
  });
  (f.nok || []).forEach(p => {
    b += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="6" fill="${p.c || R.isi}" stroke="#fff" stroke-width="2"/>`;
    if (p.t) b += txt(X(p.x) + (p.dx || 0), Y(p.y) + (p.dy === undefined ? -13 : p.dy), p.t, { c: p.c || R.isi, size: p.size || 18 });
  });
  (f.not || []).forEach(n => { b += txt(X(n.x), Y(n.y), n.t, { c: n.c || '#334155', size: n.size || 13, w: 700, a: n.a || 'middle' }); });
  return { b, w: X(xmax) + (f.R || 16), h: Y(0) + B, X, Y };
}
const tekYol = (f, ek) => { const r = yol(f); return svg(r.w, r.h, r.b + (ek ? ek(r) : ''), f.width); };

// Ölçekli enerji çubukları. rows:[{lab, seg:[{J, c}]}], s = px / J
function cubuk(f) {
  const s = f.s, L = f.L || 110, rh = 44, top = 46;
  let b = '', y = top, maxW = 0;
  const leg = f.leg || [['Potansiyel', R.ep], ['Kinetik', R.ek]];
  let lx = L;
  leg.forEach(([t, c]) => { b += `<rect x="${lx}" y="10" width="16" height="16" rx="3" fill="${c}"/>` + txt(lx + 22, 24, t, { c, size: 15, a: 'start', halo: false }); lx += 34 + t.length * 8.6; });
  f.rows.forEach(r => {
    b += txt(L - 12, y + rh / 2 + 6, r.lab, { c: R.koyu, size: 17, a: 'end', halo: false });
    let x = L;
    r.seg.forEach(sg => {
      const w = sg.J * s;
      b += `<rect x="${x}" y="${y}" width="${w}" height="${rh}" fill="${sg.c}" stroke="#fff" stroke-width="2"/>`;
      b += txt(x + w / 2, y + rh / 2 + 6, `${sg.J} J`, { c: '#fff', size: f.fs || 16, halo: false });
      x += w;
    });
    maxW = Math.max(maxW, x);
    y += rh + 14;
  });
  b += txt(Math.max(maxW, lx), y + 6, 'Çubuk boyu enerjiyle orantılı', { size: 12.5, w: 600, c: R.gri, a: 'end', halo: false });
  return svg(Math.max(maxW, lx) + 12, y + 14, b, f.width);
}

// --- Şekiller ---

// Bölüm 1: 2 kg top 15 m'den 10 m/s ile aşağı atılıyor (ölçek 0,8 px/J)
const fCubuk = (w) => cubuk({ width: w, s: 0.8, L: 120, rows: [
  { lab: 'Başta (15 m)', seg: [{ J: 300, c: R.ep }, { J: 100, c: R.ek }] },
  { lab: 'Yerde', seg: [{ J: 400, c: R.ek }] }] });

// Bölüm 2: kuvvet-yer değiştirme grafiği, alan = iş
const FX2 = [[0, 12], [4, 12], [4, 4], [8, 4], [8, 0]];
const fFx = (w) => grafik({ width: w, tmax: 9, ymax: 14, dt: 1, dy: 4, sx: 34, sy: 10, xlab: 'x (m)', ylab: 'F (N)',
  alan: [{ pts: FX2, c: R.kuv, o: 0.2 }], cizgi: [{ pts: FX2, c: R.kuv }],
  notes: [{ t: 2, y: 5.5, s: '48 J', c: R.kuv, size: 16 }, { t: 6, y: 1.6, s: '16 J', c: R.kuv, size: 16 }] });

// Bölüm 3: 4 kg blok 5 m'den sürtünmesiz rampayla iner, sürtünmeli zeminde (10 N) 20 m sonra durur (10 px/m)
const fSurt = (w) => tekYol({ width: w, s: 10, L: 52, T: 34, pts: [[0, 5], [2, 5], [9, 0], [34, 0]], ymax: 5,
  tik: [[5, '5 m']],
  bolge: [{ x1: 10, x2: 30, c: R.pur }],
  nok: [{ x: 1, y: 5, t: '4 kg', c: R.isi, size: 15, dx: 30, dy: -6 }, { x: 30, y: 0, t: 'durur', c: R.isi, size: 15, dy: -14 }],
  not: [{ x: 20, y: 3.2, t: 'sürtünmeli (10 N): 20 m', c: R.isi, size: 15 }, { x: 3.4, y: 1.2, t: 'buz', c: R.gri, size: 13 }] });

// Soru 1: trapez F-x grafiği
const FX1 = [[0, 20], [3, 20], [7, 0]];
const fS1 = (w) => grafik({ width: w, tmax: 8, ymax: 24, dt: 1, dy: 5, sx: 30, sy: 6, xlab: 'x (m)', ylab: 'F (N)',
  alan: [{ pts: FX1, c: R.kuv, o: 0.16 }], cizgi: [{ pts: FX1, c: R.kuv }] });

// Soru 3: başta ve sonda enerji çubukları (0,4 px/J)
const fS3 = (w) => cubuk({ width: w, s: 0.46, L: 70, fs: 15, rows: [
  { lab: 'Başta', seg: [{ J: 600, c: R.ep }, { J: 100, c: R.ek }] },
  { lab: 'Sonda', seg: [{ J: 200, c: R.ep }, { J: 400, c: R.ek }] }] });

// Soru 6 ve slayt: iki sürtünmesiz rampa arasında 4 m'lik sürtünmeli KL bölgesi (14 px/m)
const fS6 = (w) => tekYol({ width: w, s: 14, L: 50, T: 30, B: 34, pts: [[0, 5], [2, 5], [7, 0], [11, 0], [16, 5], [18, 5]], ymax: 5,
  tik: [[5, '5 m', 1]],
  bolge: [{ x1: 7, x2: 11, c: R.pur }],
  nok: [{ x: 1, y: 5, t: '2 kg', size: 15, dx: 28, dy: -6 }, { x: 7, y: 0, t: 'K', c: R.koyu, dy: 30 }, { x: 11, y: 0, t: 'L', c: R.koyu, dy: 30 }],
  not: [{ x: 9, y: 2.2, t: '4 m', c: R.isi, size: 15 }] });

// --- PDF gövdesi ---
const govde = [
  bolum(1, 'Çözüm planı: önce enerji çubuklarını çiz', `
<div class="ikili s"><div>
<p>Mekanik enerji problemlerinin neredeyse hepsi aynı dört adımla çözülür:</p>
<table class="t"><tr><th>Adım</th><th>Ne yaparsın?</th></tr>
<tr><td><b>1</b></td><td>Başlangıç ve son noktayı seç.</td></tr>
<tr><td><b>2</b></td><td>İki noktada kinetik ve potansiyel enerjiyi yaz.</td></tr>
<tr><td><b>3</b></td><td>Arada iş yapan bir kuvvet ya da sürtünme var mı, bak.</td></tr>
<tr><td><b>4</b></td><td>Enerji dengesini kur, bilinmeyeni bul.</td></tr></table></div>
<div>${sekil(fCubuk(84), '2 kg top 15 m’den 10 m/s hızla aşağı atılıyor. Hava direnci yok.')}</div></div>
<p>Başta $E_p = 2 \\cdot 10 \\cdot 15 = 300$ J, $E_k = \\tfrac12 \\cdot 2 \\cdot 10^2 = 100$ J. Yerde hepsi kinetik: $\\tfrac12 \\cdot 2 \\cdot v^2 = 400$, $v^2 = 400$, <b>$v = 20$ m/s</b>.</p>
${kutu('sari', 'Yön fark etmez', 'Enerji yönsüzdür. Top aynı yükseklikten 10 m/s hızla yukarı atılsaydı da önce çıkar, sonra düşer ve yere yine <b>20 m/s</b> hızla çarpardı. Değişen yalnız yere varış süresidir.')}`),

  bolum(2, 'Kuvvet iş yaparsa kinetik enerji değişir', `
<div class="ikili s"><div>${sekil(fFx(78), 'Kuvvet hareket yönünde. Grafiğin altındaki alan yapılan iştir.')}</div><div>
<p>Durgun 2 kg’lık bir kutu, sürtünmesiz yatay zeminde grafikteki kuvvetle itiliyor.</p>
<p>İlk 4 m: $12 \\cdot 4 = 48$ J. Sonraki 4 m: $4 \\cdot 4 = 16$ J. Toplam iş $W = 64$ J.</p>
<p>Bu iş kutunun kinetik enerjisine aktarılır: $\\tfrac12 \\cdot 2 \\cdot v^2 = 64$, <b>$v = 8$ m/s</b>.</p></div></div>
${kutu('ana', 'İş ve enerji', 'Kuvvet sabitse $W = F \\cdot \\Delta x$; değişiyorsa iş, kuvvet-yer değiştirme grafiğinin altındaki <b>alandır</b>. Sürtünmesiz yatay zeminde yapılan iş, kinetik enerjideki değişime eşittir: $W = E_{k,\\,son} - E_{k,\\,ilk}$.')}`),

  bolum(3, 'Sürtünmeli bölge: ısı = sürtünme kuvveti × yol', `
${sekil(fSurt(122), 'Yatay ve düşey uzunluklar aynı ölçekte. Rampa buzla kaplı, yatay zeminin bir kısmı sürtünmeli.')}
<p>4 kg’lık blok 5 m’den ilk hızsız bırakılıyor. Rampanın sonunda $E_k = 4 \\cdot 10 \\cdot 5 = 200$ J olur. Sürtünmeli bölgede her metrede $10$ J ısıya dönüşür.</p>
<p>Blok, enerjisi bitene kadar kayar: $10 \\cdot d = 200$, <b>$d = 20$ m</b>. Kütle 2 katına çıksaydı enerji de 2 katına çıkardı ve blok aynı sürtünme kuvvetiyle 40 m giderdi.</p>
${kutu('sari', 'Isı neye göre hesaplanır?', 'Sürtünme kuvveti sabitse ısıya dönüşen enerji $Q = F_s \\cdot (\\text{alınan yol})$ olur. Cisim sürtünmeli bölgeden gidip dönüyorsa iki geçişin yolu <b>toplanır</b>.')}`),

  bolum(4, 'Güç: işin ne kadar çabuk yapıldığı', `
<div class="ikili"><div>
${kutu('ana', 'Güç', '$P = \\dfrac{W}{t}$. Birimi watt’tır: $1$ W $= 1$ J/s. Aynı iş kısa sürede yapılırsa güç büyür.')}
${kutu('sari', 'Faturadaki kWh', 'Kilowattsaat bir <b>enerji</b> birimidir: 1 kW güçle 1 saat çalışan cihaz $1000 \\cdot 3600 = 3\\,600\\,000$ J enerji harcar.')}</div>
<table class="t"><tr><th colspan="3">50 kg’lık öğrenci 12 m yüksekliğe çıkıyor</th></tr>
<tr><th>Nasıl?</th><th>Süre</th><th>Güç</th></tr>
<tr><td>Yürüyerek</td><td>60 s</td><td>$6000 / 60 = 100$ W</td></tr>
<tr><td>Koşarak</td><td>20 s</td><td>$6000 / 20 = 300$ W</td></tr>
<tr><td colspan="3">İki durumda da iş aynı: $50 \\cdot 10 \\cdot 12 = 6000$ J.</td></tr></table></div>`),

  hatalar([
    ['Kuvvet-yer değiştirme grafiğinde iş, son kuvvetle son konumun çarpımıdır.', 'İş, grafiğin altındaki alandır. Kuvvet değişiyorsa alanı parça parça topla.'],
    ['Sürtünmeli bölgede ısı, yer değiştirmeyle hesaplanır.', 'Isı, alınan yolla hesaplanır. Bölgeden gidip dönen cisimde iki geçiş toplanır.'],
    ['Aşağı atılan top, yukarı atılandan yere daha hızlı çarpar.', 'Hava direnci yoksa aynı hızla çarpar. Enerji yönsüzdür; yalnız varış süresi farklıdır.'],
    ['Gücü büyük olan makine daha çok iş yapar.', 'Güç, işin ne kadar çabuk yapıldığıdır. Yavaş bir motor da aynı işi daha uzun sürede yapar.'],
    ['Kova sabit hızla çekilince kinetik enerji değişmediği için iş yapılmaz.', 'İp iş yapar; bu iş kinetik enerjiye değil, potansiyel enerjiye aktarılır.'],
  ]),

  ornek(1, 'ASANSÖR Mİ, MERDİVEN Mİ?', `
<p>Yolcularıyla birlikte 800 kg olan asansör kabini, sabit hızla 20 m (yaklaşık 7 kat) yükselmeyi 20 s’de tamamlıyor.</p>
<p><b>İş:</b> Kabinin potansiyel enerjisi artar, kinetik enerjisi değişmez. $W = 800 \\cdot 10 \\cdot 20 = 160\\,000$ J.</p>
<p><b>Güç:</b> $P = 160\\,000 / 20 = 8000$ W, yani <b>8 kW</b>.</p>
<p><b>Karşılaştır:</b> 60 kg’lık biri aynı 20 m’yi merdivenle 75 s’de çıkarsa $W = 60 \\cdot 10 \\cdot 20 = 12\\,000$ J, $P = 12\\,000 / 75 = 160$ W olur. Asansör motoru bu kişinin 50 katı güç harcar; çünkü hem daha ağır yükü hem de daha kısa sürede taşır.</p>`),

  ornek(2, 'İT, KAYDIR, TIRMAN', `
<p>4 kg’lık durgun bir cisim, sürtünmesiz yatay zeminde 40 N’luk yatay kuvvetle 5 m itilip bırakılıyor. Sonra önündeki sürtünmesiz rampaya tırmanıyor.</p>
<p><b>Hız:</b> $W = 40 \\cdot 5 = 200$ J, kinetik enerjiye aktarılır. $\\tfrac12 \\cdot 4 \\cdot v^2 = 200$, $v^2 = 100$, $v = 10$ m/s.</p>
<p><b>Rampada en fazla:</b> $4 \\cdot 10 \\cdot h = 200$, <b>$h = 5$ m</b>.</p>
<p><b>Rampa sürtünmeli olsaydı:</b> cisim en fazla 4 m’ye çıkabilseydi $E_p = 4 \\cdot 10 \\cdot 4 = 160$ J olurdu. Isıya dönüşen: $200 - 160 = 40$ J.</p>`),

  `<h2 class="b"><span class="n">?</span>Sorular</h2>`,
  soru(1, { metin: 'Sürtünmesiz yatay zeminde durmakta olan 2 kg’lık cisme, hareket yönünde etki eden yatay kuvvetin yer değiştirmeye bağlı grafiği verilmiştir.', sekil: fS1(70),
    kok: 'Cismin $x = 7$ m konumundaki hızı kaç m/s’dir?', siklar: ['10', '14', '20', '50', '100'], k: 5 }),
  soru(2, { metin: 'K vinci 300 kg’lık yükü 20&nbsp;m yukarı 30&nbsp;s’de, L vinci 500 kg’lık yükü 12&nbsp;m yukarı 40&nbsp;s’de sabit hızla kaldırıyor.<br>I. İki vinç de yüke eşit iş yapar.<br>II. K’nin gücü L’nin gücünden büyüktür.<br>III. L’nin gücü 2000 W’tır.', kok: 'Yargılarından hangileri doğrudur?',
    siklar: ['Yalnız I', 'Yalnız II', 'I ve II', 'I ve III', 'II ve III'], k: 5 }),
  soru(3, { metin: '2 kg’lık bir cisim eğimli bir yoldan aşağı kayıyor. Cismin başlangıç ve son noktalarındaki enerjileri ölçekli olarak verilmiştir (referans: yer).', sekil: fS3(78),
    kok: 'Cismin son noktadaki hızı ve bu sırada ısıya dönüşen enerji aşağıdakilerden hangisidir?', k: 1,
    siklar: ['10 m/s, 100 J', '20 m/s, 100 J', '20 m/s, 200 J', '20 m/s, 0 J', '40 m/s, 100 J'] }),
  soru(4, { metin: 'Yerden 40 m yükseklikteki bir balkondan iki top aynı anda 10 m/s hızla atılıyor: K düşey yukarı, L düşey aşağı. Hava direnci önemsizdir.<br>I. Toplar yere aynı hızla çarpar.<br>II. Toplar yere aynı anda çarpar.<br>III. Her birinin yere çarpma hızı 30 m/s’dir.', kok: 'Yargılarından hangileri doğrudur?',
    siklar: ['Yalnız I', 'Yalnız II', 'I ve II', 'I ve III', 'I, II ve III'], k: 5 }),
  soru(5, { metin: '5 kg’lık bir kutu, yatay zeminde 6 m/s hızla kaydırılıp bırakılıyor. Kutuya hareketi boyunca 15 N’luk sabit sürtünme kuvveti etki ediyor.', kok: 'Kutu bırakıldıktan sonra kaç m yol alarak durur?',
    siklar: ['2', '3', '4', '5', '6'], k: 5 }),
  soru(6, { metin: '2 kg’lık cisim 5 m yükseklikten ilk hızsız bırakılıyor. Rampalar sürtünmesizdir; aradaki 4 m uzunluğundaki yatay KL bölümünde cisme 5 N’luk sabit sürtünme kuvveti etki ediyor.', sekil: fS6(92),
    kok: 'Cisim sağdaki rampada en fazla kaç m yüksekliğe çıkar?', siklar: ['1', '2', '3', '4', '5'], k: 5 }),
  soru(7, { metin: 'Sürtünmesiz yatay yolda 3 m/s hızla giden 4 kg’lık oyuncak arabaya hareket yönünde bir kuvvet uygulanıyor ve arabanın hızı 5 m/s oluyor.', kok: 'Kuvvetin arabaya yaptığı iş kaç J’dür?',
    siklar: ['4', '8', '16', '18', '32'], k: 5 }),
  soru(8, { metin: 'Gücü 2 kW olan bir motor, 100 kg’lık yükü sabit hızla yukarı çekiyor. Motorun bütün işi yüke aktarılıyor.', kok: 'Motor yükü 30 m yükseltmeyi kaç saniyede tamamlar?',
    siklar: ['6', '15', '30', '60', '150'], k: 5 }),
  soru(9, { metin: 'Kuyudan su dolu bir kova, ip yardımıyla sabit hızla yukarı çekiliyor.<br>I. Kovanın kinetik enerjisi değişmez.<br>II. Kovanın mekanik enerjisi artar.<br>III. İpin kovaya uyguladığı kuvvet iş yapmaz.', kok: 'Yargılarından hangileri doğrudur?',
    siklar: ['Yalnız I', 'Yalnız III', 'I ve II', 'I ve III', 'I, II ve III'], k: 5 }),
  soru(10, { metin: '<b>Açık uçlu.</b> Bir su parkında 60 kg’lık bir genç, 20 m yükseklikteki kaydırağın başlangıcından ilk hızsız kaymaya başlıyor ve kaydırağın yer seviyesindeki ucundan 10 m/s hızla çıkıyor. Kaydırak boyunca alınan yol 90 m’dir.',
    ek: '<p style="margin-top:5px"><b>a)</b> Sürtünme olmasaydı genç kaydırağın ucundan kaç m/s hızla çıkardı?<br><b>b)</b> Kaydırakta kaç J enerji ısıya dönüşmüştür?<br><b>c)</b> Kaydırak boyunca gence etki eden sürtünme kuvvetinin büyüklüğü sabit kabul edilirse kaç N’dur?<br><b>d)</b> Genç 20 m yükseklikteki başlangıç noktasına merdivenle 2 dakikada sabit hızla çıkmıştı. Yer çekimine karşı yaptığı işe göre ortalama gücü kaç W’tır?</p>' }),

  cevaplar([
    ['A', 'İş = alan: $20 \\cdot 3 + \\tfrac12 \\cdot 4 \\cdot 20 = 60 + 40 = 100$ J. $\\tfrac12 \\cdot 2 \\cdot v^2 = 100$, $v = 10$ m/s.'],
    ['C', '$W_K = 300 \\cdot 10 \\cdot 20 = 60\\,000$ J, $W_L = 500 \\cdot 10 \\cdot 12 = 60\\,000$ J (I doğru). $P_K = 60\\,000 / 30 = 2000$ W, $P_L = 60\\,000 / 40 = 1500$ W (II doğru, III yanlış).'],
    ['B', 'Sonda $\\tfrac12 \\cdot 2 \\cdot v^2 = 400$, $v = 20$ m/s. Mekanik enerji başta $600 + 100 = 700$ J, sonda $200 + 400 = 600$ J. Isı: $100$ J.'],
    ['D', 'Başta $\\tfrac12 m \\cdot 10^2 + m \\cdot 10 \\cdot 40 = 450m$ ve bu iki top için aynıdır. Yerde $\\tfrac12 m v^2 = 450m$, $v = 30$ m/s (I ve III doğru). K önce yükselip geri döndüğü için yere daha geç varır (II yanlış).'],
    ['E', '$E_k = \\tfrac12 \\cdot 5 \\cdot 6^2 = 90$ J. Bu enerjinin tamamı ısıya dönüşür: $15 \\cdot d = 90$, $d = 6$ m.'],
    ['D', 'Başta $E = 2 \\cdot 10 \\cdot 5 = 100$ J. KL’de ısı: $5 \\cdot 4 = 20$ J. Sağ rampada $2 \\cdot 10 \\cdot h = 80$, $h = 4$ m.'],
    ['E', '$W = \\tfrac12 \\cdot 4 \\cdot 5^2 - \\tfrac12 \\cdot 4 \\cdot 3^2 = 50 - 18 = 32$ J. (Hız farkının karesini almak, $\\tfrac12 \\cdot 4 \\cdot 2^2 = 8$ J, yanlıştır.)'],
    ['B', '$W = 100 \\cdot 10 \\cdot 30 = 30\\,000$ J. $t = W / P = 30\\,000 / 2000 = 15$ s.'],
    ['C', 'Hız sabit: kinetik enerji değişmez (I doğru). Yükseklik artar: potansiyel ve dolayısıyla mekanik enerji artar (II doğru). İpin kuvveti hareket yönündedir ve iş yapar; bu iş potansiyel enerjiye aktarılır (III yanlış).'],
    ['–', 'a) $v^2 = 2 \\cdot 10 \\cdot 20 = 400$, $v = 20$ m/s. b) Başta $E_p = 60 \\cdot 10 \\cdot 20 = 12\\,000$ J, sonda $E_k = \\tfrac12 \\cdot 60 \\cdot 10^2 = 3000$ J. Isı: $12\\,000 - 3000 = 9000$ J. c) $F_s \\cdot 90 = 9000$, $F_s = 100$ N. d) Merdivende yapılan iş $12\\,000$ J, süre $120$ s: $P = 12\\,000 / 120 = 100$ W.'],
  ]),
  sonraki('Enerji kaynakları: yenilenebilir ve yenilenemez'),
].join('\n');

// --- Instagram slaytları (kapak ve son CTA otomatik) ---
const slaytlar = [
  { pill: 'PLAN', h: 'Her enerji sorusu <em>4 adım</em>', lst: ['<b>1.</b> Başlangıç ve son noktayı seç.', '<b>2.</b> İkisinde $E_k$ ve $E_p$’yi yaz.', '<b>3.</b> Arada iş yapan kuvvet ya da sürtünme var mı?', '<b>4.</b> Enerji dengesini kur, bilinmeyeni bul.'] },
  { pill: 'ENERJİ ÇUBUKLARI', h: 'Önce <em>çubukları</em> çiz', svg: fCubuk(), bd: '2 kg top, 15 m’den <b>10 m/s</b> ile aşağı atılıyor. Başta 300&nbsp;+&nbsp;100&nbsp;=&nbsp;<b>400&nbsp;J</b>, yerde hepsi kinetik: <b>20 m/s</b>.' },
  { pill: 'YÖN FARK ETMEZ', h: 'Yukarı atılan <em>daha yavaş</em> mı çarpar?', lst: ['Aynı yükseklikten <b>aynı hızla</b> atılan iki top: biri yukarı, biri aşağı.', 'Enerji yönsüzdür: ikisinin başlangıç enerjisi <b>aynı</b>.', 'Hava direnci yoksa yere <b>aynı hızla</b> çarparlar.', 'Değişen tek şey: yukarı atılan <b>daha geç</b> varır.'] },
  { pill: 'İŞ = ALAN', h: 'Kuvvet grafiğinde <em>alanı</em> topla', svg: fFx(), bd: '48 J + 16 J = <b>64 J</b>. 2 kg’lık durgun kutu bu işle <b>8 m/s</b> hız kazanır.' },
  { pill: 'SÜRTÜNME', h: 'Blok <em>nerede</em> durur?', svg: fSurt(), bd: 'Rampa sonunda <b>200 J</b>. Sürtünme her metrede <b>10 J</b> ısıya çevirir: <b>20 m</b> sonra durur.' },
  { pill: 'DİKKAT', h: 'En sık 3 <em>hata</em>', lst: ['<span class="x">✗</span> İş = son kuvvet × son konum. <span class="v">✓</span> İş = grafiğin altındaki alan.', '<span class="x">✗</span> Isı yer değiştirmeyle bulunur. <span class="v">✓</span> Alınan yolla bulunur.', '<span class="x">✗</span> Güçlü makine çok iş yapar. <span class="v">✓</span> Güç = işin ne kadar çabuk yapıldığı.'] },
  { pill: 'SIRA SENDE', h: 'Sağ rampada <em>kaç m</em> çıkar?', svg: fS6(), bd: 'Rampalar sürtünmesiz. 4 m’lik KL bölümünde <b>5 N</b> sürtünme var.', html: '<div style="display:flex;justify-content:space-between;margin-top:22px;font-size:34px;font-weight:700"><span><b style="color:#e9a400">A)</b> 1</span><span><b style="color:#e9a400">B)</b> 2</span><span><b style="color:#e9a400">C)</b> 3</span><span><b style="color:#e9a400">D)</b> 4</span><span><b style="color:#e9a400">E)</b> 5</span></div>', bant: ['Cevabını yorumlara yaz 👇', 'Çözüm PDF’te'] },
  { pill: 'GÜNLÜK HAYATTA', h: 'Asansör mü, <em>merdiven</em> mi?', lst: ['<b>Asansör:</b> 800 kg, 20 m, 20 s → 160&nbsp;000 J, <b>8 kW</b>', '<b>Sen:</b> 60 kg, 20 m, 75 s → 12&nbsp;000 J, <b>160 W</b>', 'Asansör motoru senin <b>50 katın</b> güç harcar.', 'Güç = iş ÷ süre. Daha ağır yük, daha kısa süre: daha büyük güç.'] },
];

module.exports = {
  sinif: 10, no: 5, gun: 'Çarşamba',
  slug: '10-fizik-notlari-5-mekanik-enerji-atolyesi',
  konuKisa: 'Mekanik enerji atölyesi',
  pdfBaslik: 'Mekanik Enerji Atölyesi',
  baslik: 'Atölye: Mekanik Enerji Problemleri',
  alt: 'Enerji çubuklarıyla çözüm planı, kuvvet-yer değiştirme grafiğinde iş, sürtünmeli bölgede ısı ve güç. Konu özeti, sık yapılan 5 hata, 2 çözümlü örnek, 10 soru ve çözümleri.',
  slaytBaslik: 'Atölye: <span style="color:#e9a400">mekanik enerji</span> problemleri',
  slaytAlt: 'İş, ısı, güç: hepsini tek planla çöz.',
  promoKonu: 'Enerji',
  pdfOzet: 'Özet, 5 sık hata, 2 çözümlü örnek, <b>10 soru ve çözümleri.</b>',
  govde, slaytlar,
  aciklama: `
Aynı balkondan aynı hızla biri yukarı, biri aşağı atılan iki top: hangisi yere daha hızlı çarpar? 🤔 Kaydır, 30 saniyede öğren.

Kaydırınca: her enerji sorusunu çözen 4 adımlı plan, enerji çubukları, kuvvet grafiğinde iş, sürtünmeli zeminde blok nerede durur, en sık 3 hata, bir mini soru ve asansör ile merdivenin güç farkı.

Notun tamamı ücretsiz PDF: özet, 5 sık hata, 2 çözümlü örnek, 10 soru ve çözümleri.
1) Takip et
2) Profildeki linke dokun
3) 10. sınıf bölümünden notu indir (üyelik yok)

7. slayttaki sorunun cevabını yorumlara yaz 👇
Her Çarşamba 10. sınıf için yeni not.

#10sınıf #10sınıffizik #maarifmodeli #fizik #fiziknotları #enerji #mekanikenerji #işenerjigüç #benfizikyapamiyorum`,
  ilkYorum: '📌 PDF profildeki linkte: benfizikyapamiyorum.com/ucretsiz/pdf · 7. slaytın cevabı PDF’in çözüm sayfasında. Gelecek hafta: enerji kaynakları, yenilenebilir ve yenilenemez.',
  hub: {
    etiket: '10. SINIF · MAARİF MODELİ · NOT #5',
    baslik: 'Atölye: mekanik enerji problemleri',
    aciklama: 'Enerji çubuklarıyla çözüm planı, kuvvet-yer değiştirme grafiğinde iş, sürtünmeli bölgede ısı ve güç. Sık yapılan 5 hata, 2 çözümlü örnek, 10 soru ve çözümleri.',
    takvimLink: 'Not #5 · Mekanik enerji atölyesi ↓',
    tarih: '2026-12-16',
    devam: { href: '/10-sinif-fizik-paketi.html', img: '/img/fizik10/set.webp', lab: 'not10_yap', b: 'Devamı: Yapabilirim 10 · Enerji', span: 'Konu notu, kavram kartları, yeni nesil sorular, adım adım çözümler', em: '₺599 →' },
  },
};
