// 10. sınıf · Not #6 · 2. yazılıya son tekrar (1. dönem 2. yazılı: fizik 4 Ocak 2027 Pazartesi)
// Kapsam: MEB 2026-2027 10. sınıf fizik konu-soru dağılım tablosu, 1. dönem 2. ortak yazılı sütunları (S1-S5):
// FİZ.10.2.1, 10.2.2, 10.2.3 her senaryoda; 10.2.4 (S1, S2, S4, S5); 10.2.5 (S1, S2, S4);
// 10.1.1 (S2, S5), 10.1.2 (S1, S3, S5), 10.1.3 (S1, S3). g = 10 m/s². Sonuçlar tam sayı.
const { txt, bolum, kutu, sekil, hatalar, ornek, soru, cevaplar, sonraki } = require('../lib');
const { grafik } = require('./grafik');

const R = { ep: '#2563eb', ek: '#0f766e', isi: '#c2410c', koyu: '#1d2b53', gri: '#64748b', zemin: '#e2e8f0', pur: '#fdba74', kuv: '#7c3aed', hiz: '#ea580c' };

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
const tekYol = (f) => { const r = yol(f); return svg(r.w, r.h, r.b, f.width); };

// --- Şekiller ---

// Bölüm 2: F-x grafiği. 0–4 m 15 N, 4–6 m 15 N → 0. Alan 60 + 15 = 75 J
const FXB = [[0, 15], [4, 15], [6, 0]];
const fFx = (w) => grafik({ width: w, tmax: 7, ymax: 20, dt: 1, dy: 5, sx: 40, sy: 8, xlab: 'x (m)', ylab: 'F (N)',
  alan: [{ pts: FXB, c: R.kuv, o: 0.2 }], cizgi: [{ pts: FXB, c: R.kuv }],
  notes: [{ t: 2, y: 6.5, s: '60 J', c: R.kuv, size: 16 }, { t: 4.6, y: 3.2, s: '15 J', c: R.kuv, size: 15 }] });

// Bölüm 4: 2 kg cisim K'den (20 m) ilk hızsız; M yerde, L 15 m'lik tepede (5 px/m)
const fMek = (w) => tekYol({ width: w, s: 6, L: 56, T: 34, B: 34, pts: [[0, 20], [3, 20], [11, 0], [16, 0], [24, 15], [28, 15]], ymax: 20,
  tik: [[20, '20 m'], [15, '15 m', 25]],
  nok: [{ x: 2.4, y: 20, t: 'K', c: R.koyu, dx: 4, dy: -13 }, { x: 13.5, y: 0, t: 'M', c: R.koyu, dy: 30 }, { x: 26, y: 15, t: 'L', c: R.koyu, dy: -13 }],
  not: [{ x: 8.4, y: 21.6, t: '2 kg', c: R.isi, size: 14 }] });

// Bölüm 6: v-t grafiği. 0–3 s 6 m/s, 3–6 s 6 → 18 m/s. Alan 18 + 36 = 54 m
const VTB = [[0, 6], [3, 6], [6, 18]];
const fVt = (w) => grafik({ width: w, tmax: 7, ymax: 20, dt: 1, dy: 6, sx: 38, sy: 8, xlab: 't (s)', ylab: 'v (m/s)',
  alan: [{ pts: VTB, c: R.hiz, o: 0.18 }], cizgi: [{ pts: VTB, c: R.hiz }], kesik: [[6, 18]],
  notes: [{ t: 1.5, y: 2.6, s: '18 m', c: R.hiz, size: 15 }, { t: 4.6, y: 5, s: '36 m', c: R.hiz, size: 15 }] });

// Soru 1: üçgen + dikdörtgen + üçgen. Alan 20 + 60 + 20 = 100 J
const FX1 = [[0, 0], [2, 20], [5, 20], [7, 0]];
const fS1 = (w) => grafik({ width: w, tmax: 8, ymax: 25, dt: 1, dy: 5, sx: 30, sy: 6, xlab: 'x (m)', ylab: 'F (N)',
  alan: [{ pts: FX1, c: R.kuv, o: 0.16 }], cizgi: [{ pts: FX1, c: R.kuv }] });

// Soru 3: K 45 m, L 40 m, M yerde (2,6 px/m)
const fS3 = (w) => tekYol({ width: w, s: 3, L: 56, T: 34, B: 34, pts: [[0, 45], [7, 45], [15, 40], [21, 40], [38, 0], [46, 0]], ymax: 45, T: 40,
  tik: [[45, '45 m'], [40, '40 m', 18]],
  nok: [{ x: 4, y: 45, t: 'K', c: R.koyu, dy: -13 }, { x: 18, y: 40, t: 'L', c: R.koyu, dy: -13 }, { x: 41, y: 0, t: 'M', c: R.koyu, dy: 30 }] });

// Soru 6: v-t. 0–4 s 0 → 12 m/s, 4–8 s 12 m/s
const VT6 = [[0, 0], [4, 12], [8, 12]];
const fS6 = (w) => grafik({ width: w, tmax: 9, ymax: 16, dt: 1, dy: 4, sx: 30, sy: 9, xlab: 't (s)', ylab: 'v (m/s)',
  cizgi: [{ pts: VT6, c: R.hiz }], kesik: [[4, 12]] });

// Soru 7: 0–4 m 30 N, 4–8 m 30 → 10 N, sonra kuvvet kalkar. Alan 120 + 80 = 200 J
const FX7 = [[0, 30], [4, 30], [8, 10], [8, 0]];
const fS7 = (w) => grafik({ width: w, tmax: 9, ymax: 35, dt: 1, dy: 5, sx: 30, sy: 4.4, xlab: 'x (m)', ylab: 'F (N)',
  cizgi: [{ pts: FX7, c: R.kuv }] });

// Soru 8: kaykay rampası. A 5 m, B 2 m (sol yamaçta), C en alt (16 px/m)
const fS8 = (w) => tekYol({ width: w, s: 16, L: 56, T: 36, B: 34, pts: [[0, 5], [1, 5], [4, 2], [7, 0], [11, 0], [14, 2], [17, 5], [18, 5]], ymax: 5,
  tik: [[5, '5 m'], [2, '2 m', 4]],
  nok: [{ x: 1, y: 5, t: 'A', c: R.koyu, dy: -13 }, { x: 4, y: 2, t: 'B', c: R.koyu, dx: 14, dy: -8 }, { x: 9, y: 0, t: 'C', c: R.koyu, dy: 30 }] });

// --- PDF gövdesi ---
const senaryo = `<table class="t"><tr><th>Öğrenme çıktısı</th><th>S1</th><th>S2</th><th>S3</th><th>S4</th><th>S5</th></tr>
<tr><td>FİZ.10.1.1 Sabit hızlı hareket</td><td>–</td><td>1</td><td>–</td><td>–</td><td>1</td></tr>
<tr><td>FİZ.10.1.2 İvme ve hız değişimi</td><td>1</td><td>–</td><td>1</td><td>–</td><td>1</td></tr>
<tr><td>FİZ.10.1.3 Sabit ivmeli hareket grafikleri</td><td>1</td><td>–</td><td>1</td><td>–</td><td>–</td></tr>
<tr><td><b>FİZ.10.2.1 Kuvvet-yer değiştirme grafiği ve iş</b></td><td>1</td><td>1</td><td>2</td><td>2</td><td>2</td></tr>
<tr><td><b>FİZ.10.2.2 İş, enerji ve güç</b></td><td>1</td><td>2</td><td>2</td><td>2</td><td>2</td></tr>
<tr><td><b>FİZ.10.2.3 Enerji biçimleri</b></td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td></tr>
<tr><td>FİZ.10.2.4 Mekanik enerji</td><td>1</td><td>1</td><td>–</td><td>1</td><td>1</td></tr>
<tr><td>FİZ.10.2.5 Enerji kaynakları</td><td>1</td><td>1</td><td>–</td><td>1</td><td>–</td></tr>
<tr><td><b>Toplam soru</b></td><td><b>7</b></td><td><b>7</b></td><td><b>7</b></td><td><b>7</b></td><td><b>8</b></td></tr></table>`;

const govde = [
  kutu('sari', 'Yazılıdan önce', 'Fizik yazılısı <b>4 Ocak 2027 Pazartesi</b>. Bu not, MEB konu-soru dağılım tablosuna göre 10. sınıf 1. dönem 2. yazılının konularını toplar: <b>iş, enerji ve güç, enerji biçimleri, mekanik enerji ve enerji kaynakları</b>. Bazı senaryolarda hareketten de 1–2 soru var. Okulunun seçtiği senaryoyu öğretmeninden öğren.'),

  bolum(1, 'Hangi konudan kaç soru?', senaryo + `
${kutu('ana', 'Ortak çekirdek', 'Beş senaryonun hepsinde <b>kuvvet-yer değiştirme grafiği ve iş, iş-enerji-güç ve enerji biçimleri</b> var: bunlar 3 ile 5 soru demek. Senaryo 3 dışındaki her senaryoda mekanik enerji, senaryo 1, 2 ve 4’te enerji kaynakları sorusu da var. Senaryo 4 dışındakilerde hareketten 1–2 soru çıkar; onun için 6. bölüme ve <b>Not #2</b>’ye (1. yazılıya son tekrar) bak.')}`),

  bolum(2, 'İş ve kuvvet-yer değiştirme grafiği', `
<div class="ikili s"><div>${sekil(fFx(70), 'Kuvvet hareket yönünde. Grafiğin altındaki alan yapılan iştir.')}</div><div>
<p>Kuvvet sabit ve hareket yönündeyse $W = F \\cdot \\Delta x$. Birimi <b>joule</b>: $1$ J $= 1$ N $\\cdot$ m.</p>
<p>Kuvvet değişiyorsa iş, grafiğin altındaki <b>alandır</b>. Yandaki grafikte ilk 4 m’de $15 \\cdot 4 = 60$ J, sonraki 2 m’de üçgen $\\tfrac12 \\cdot 2 \\cdot 15 = 15$ J. Toplam <b>75 J</b>.</p></div></div>
<table class="t"><tr><th>Durum</th><th>İş yapılır mı?</th><th>Örnek</th></tr>
<tr><td>Kuvvet hareket yönünde, cisim yer değiştiriyor</td><td><b>Evet</b>, $W = F \\cdot \\Delta x$</td><td>Market arabasını itmek</td></tr>
<tr><td>Kuvvet var, yer değiştirme yok</td><td><b>Hayır</b>, $W = 0$</td><td>Duvarı itmek, ağırlığı havada tutmak</td></tr>
<tr><td>Kuvvet yer değiştirmeye dik</td><td><b>Hayır</b>, $W = 0$</td><td>Çantayı elde tutup düz yolda yürümek</td></tr></table>`),

  bolum(3, 'Enerji, iş ve güç', `
<table class="t"><tr><th>Nicelik</th><th>Bağıntı</th><th>Dikkat</th></tr>
<tr><td><b>Kinetik enerji</b></td><td>$E_k = \\tfrac12 m v^2$</td><td>Hız 2 katına çıkarsa $E_k$ <b>4 katına</b> çıkar.</td></tr>
<tr><td><b>Çekim potansiyel enerjisi</b></td><td>$E_p = m g h$</td><td>$h$, seçilen referans seviyesinden ölçülür.</td></tr>
<tr><td><b>İş ve enerji</b></td><td>$W = \\Delta E$</td><td>Cisme yapılan iş, enerjisindeki değişime eşittir.</td></tr>
<tr><td><b>Güç</b></td><td>$P = \\dfrac{W}{t}$</td><td>Birimi watt: $1$ W $= 1$ J/s.</td></tr>
<tr><td><b>Kilowattsaat</b></td><td>$1$ kWh $= 3\\,600\\,000$ J</td><td>Faturadaki kWh bir <b>enerji</b> birimidir, güç değil.</td></tr></table>
${kutu('ana', 'Sabit hızla kaldırma', 'Sabit hızla yükseltilen yükün kinetik enerjisi değişmez. Yapılan iş $W = m g h$ kadardır ve tamamı potansiyel enerjiye gider. Aynı iş daha kısa sürede yapılırsa güç büyür. Örnek: 200 W’lık bir bilgisayar 5 saatte 1000 Wh, yani 1 kWh enerji harcar.')}`),

  bolum(4, 'Mekanik enerji: korunum ve sürtünme', `
<div class="ikili s"><div>${sekil(fMek(78), 'Sürtünmesiz yol. Yatay ve düşey uzunluklar aynı ölçekte.')}</div>
<table class="t"><tr><th>Nokta</th><th>$E_p$</th><th>$E_k$</th><th>$v$</th></tr>
<tr><td>K (20 m)</td><td>400 J</td><td>0</td><td>0</td></tr>
<tr><td>M (yer)</td><td>0</td><td>400 J</td><td>20 m/s</td></tr>
<tr><td>L (15 m)</td><td>300 J</td><td>100 J</td><td>10 m/s</td></tr></table></div>
<p>Mekanik enerji, kinetik ve potansiyel enerjinin toplamıdır: $E = E_k + E_p$. Sürtünme yoksa her noktada aynıdır; burada hep <b>400 J</b>. Hız kütleye bağlı değildir: $v^2 = 2 g \\cdot (\\text{düşülen yükseklik})$.</p>
${kutu('sari', 'Sürtünme varsa', 'Mekanik enerjinin bir kısmı <b>ısıya</b> dönüşür ama toplam enerji yok olmaz: $Q = E_{ilk} - E_{son}$. Sürtünme kuvveti sabitse $Q = F_s \\cdot (\\text{alınan yol})$. Cisim başladığı yüksekliğe artık çıkamaz.')}`),

  bolum(5, 'Enerji biçimleri ve enerji kaynakları', `
<table class="t"><tr><th>Biçim</th><th>Nerede?</th><th>Biçim</th><th>Nerede?</th></tr>
<tr><td><b>Mekanik</b></td><td>Hareket eden cisim, barajda tutulan su, gerilmiş yay</td><td><b>Isı</b></td><td>Sıcaktan soğuğa aktarılan enerji</td></tr>
<tr><td><b>Kimyasal</b></td><td>Besin, odun, benzin, pil</td><td><b>Işık</b></td><td>Güneş, lamba, ekran</td></tr>
<tr><td><b>Nükleer</b></td><td>Atom çekirdeği: Güneş, uranyum yakıt</td><td><b>Ses</b></td><td>Titreşen cisim, hoparlör</td></tr>
<tr><td><b>Elektrik</b></td><td>İletkende yüklerin hareketi</td><td colspan="2">Enerji yok olmaz, biçim değiştirir. Birimi hep <b>joule</b>.</td></tr></table>
<table class="t"><tr><th></th><th>Yenilenebilir kaynaklar</th><th>Yenilenemez kaynaklar</th></tr>
<tr><td><b>Örnekler</b></td><td>Güneş, rüzgâr, hidroelektrik (akan su), jeotermal, biyokütle, dalga ve gelgit</td><td>Kömür, petrol, doğal gaz (fosil yakıtlar), nükleer (uranyum)</td></tr>
<tr><td><b>Üstün yanı</b></td><td>Tükenmez; fosil yakıtlar gibi yanma ürünü karbondioksit salmaz</td><td>Hava durumundan bağımsız, sürekli ve yüksek üretim</td></tr>
<tr><td><b>Zayıf yanı</b></td><td>Güneş ve rüzgâr kesintili; kurulum alanı ve maliyeti büyük</td><td>Tükenir; fosil yakıtlar hava kirliliği ve küresel ısınma, nükleer atık sorunu</td></tr></table>`),

  bolum(6, 'Hareket: kısa hatırlatma (S1, S2, S3, S5)', `
<div class="ikili s"><div>${sekil(fVt(66), 'Hız-zaman grafiğinin altındaki alan yer değiştirmedir.')}</div><div>
<p><b>Sabit hız:</b> konum-zaman grafiği eğik bir doğrudur, eğimi hızı verir: $\\Delta x = v \\cdot t$.</p>
<p><b>İvme:</b> $a = \\dfrac{\\Delta v}{\\Delta t}$. Yandaki grafikte ilk 3&nbsp;s’de ivme sıfır. Sonraki 3&nbsp;s’de hız 12&nbsp;m/s arttığı için $a = 4$&nbsp;m/s².</p>
<p><b>Yer değiştirme:</b> grafiğin altındaki alan. Dikdörtgen 18&nbsp;m, yamuk 36&nbsp;m: toplam <b>54&nbsp;m</b>.</p></div></div>`),

  hatalar([
    ['Kuvvet-yer değiştirme grafiğinde iş, son kuvvetle son konumun çarpımıdır.', 'İş, grafiğin altındaki alandır. Kuvvet değişiyorsa alanı dikdörtgen ve üçgenlere bölüp topla.'],
    ['Çantayı elinde tutup düz yolda yürüyen öğrenci çantaya iş yapar.', 'Elin kuvveti yukarı, yer değiştirme yataydır. Kuvvet yer değiştirmeye dik olduğu için bu kuvvet iş yapmaz.'],
    ['Hız 2 katına çıkarsa kinetik enerji de 2 katına çıkar.', '$E_k$ hızın karesiyle orantılıdır: hız 2 katına çıkarsa $E_k$ 4 katına çıkar.'],
    ['Kilowattsaat (kWh) bir güç birimidir.', 'kWh bir enerji birimidir: $1$ kWh $= 3\\,600\\,000$ J. Güç birimi watt’tır.'],
    ['Nükleer enerji az yakıtla çok enerji verdiği için yenilenebilirdir.', 'Uranyum doğada sınırlıdır ve tükenir: nükleer enerji yenilenemez bir kaynaktır.'],
  ]),

  ornek(1, 'MARKETTE İŞ VE GÜÇ (MEB TARZI · 10 PUAN)', `
<p>Elif, market arabasını düz zeminde hareket yönündeki 40 N’luk sabit kuvvetle 20 s’de 15 m itiyor. Sonra arabadan 5 kg’lık bir poşeti alıp 1 m yükseklikteki kasa bandına sabit hızla kaldırıyor. Kasada sıra beklerken 3 kg’lık bir sepeti elinde tutup hiç kıpırdamadan duruyor.<br><b>a)</b> Elif’in arabaya yaptığı işi ve ortalama gücünü bulunuz. <i>(4 puan)</i><br><b>b)</b> Poşeti kaldırırken yaptığı işi bulunuz. <i>(3 puan)</i><br><b>c)</b> Sepeti tutarken sepete iş yapar mı? Gerekçesiyle yazınız. <i>(3 puan)</i></p>
<p><b>a)</b> $W = 40 \\cdot 15 = 600$ J. $P = 600 / 20 = 30$ W.</p>
<p><b>b)</b> Sabit hızla kaldırdığı için iş potansiyel enerjiye gider: $W = 5 \\cdot 10 \\cdot 1 = 50$ J.</p>
<p><b>c)</b> <b>Hayır.</b> Elif sepete kuvvet uyguluyor ama sepet yer değiştirmiyor: $W = F \\cdot 0 = 0$. Kolunun yorulması fizikteki iş anlamına gelmez.</p>
<p><i>Puanlama: a) iş 2, güç 2. b) bağıntı 1, sonuç 2. c) cevap 1, gerekçe 2.</i></p>`),

  ornek(2, 'GÜNLÜK HAYAT: PEDALSIZ YOKUŞ (MEB TARZI · 10 PUAN)', `
<p>Bisikletiyle birlikte 75 kg olan Can, düz yolda 12 m/s hızla giderken pedal çevirmeyi bırakıp 4 m yüksekliğindeki bir tepeye çıkıyor.<br><b>a)</b> Can’ın yokuşun başındaki kinetik enerjisini bulunuz. <i>(3 puan)</i><br><b>b)</b> Sürtünme olmasaydı Can tepeye kaç m/s hızla varırdı? <i>(4 puan)</i><br><b>c)</b> Can tepeye 6 m/s hızla varıyor. Yolda kaç J enerji ısıya dönüşmüştür? <i>(3 puan)</i></p>
<p><b>a)</b> $E_k = \\tfrac12 \\cdot 75 \\cdot 12^2 = 5400$ J.</p>
<p><b>b)</b> Tepede $E_p = 75 \\cdot 10 \\cdot 4 = 3000$ J. Kalan kinetik enerji $5400 - 3000 = 2400$ J: $\\tfrac12 \\cdot 75 \\cdot v^2 = 2400$, $v^2 = 64$, <b>$v = 8$ m/s</b>.</p>
<p><b>c)</b> Tepede gerçek $E_k = \\tfrac12 \\cdot 75 \\cdot 6^2 = 1350$ J. Isı: $5400 - 3000 - 1350 = 1050$ J.</p>
<p><i>Puanlama: a) bağıntı 1, sonuç 2. b) potansiyel enerji 1, enerji dengesi 2, hız 1. c) tepedeki enerji 1, ısı 2.</i></p>`),

  `<h2 class="b"><span class="n">?</span>Sorular <span style="font-size:9.5pt;font-weight:600;color:#5b6684;margin-left:6px">Her soru 10 puan. Toplam 100.</span></h2>`,
  soru(1, { metin: 'Sürtünmesiz yatay zeminde durmakta olan 8 kg’lık cisme, hareket yönünde etki eden yatay kuvvetin yer değiştirmeye bağlı grafiği verilmiştir.', sekil: fS1(64),
    kok: 'Cismin $x = 7$ m konumundaki hızı kaç m/s’dir?', siklar: ['3', '4', '5', '10', '25'], k: 5 }),
  soru(2, { metin: 'Gücü 2000 W olan bir elektrikli ısıtıcı her gün 3 saat çalışıyor.<br>I. Isıtıcı çalışırken her saniye 2000 J elektrik enerjisi harcar.<br>II. Isıtıcı bir günde 6 kWh enerji harcar.<br>III. Gücü 1000 W olan bir ısıtıcı da 3 saatte bu kadar enerji harcar.', kok: 'Yargılarından hangileri doğrudur?',
    siklar: ['I ve II', 'Yalnız I', 'Yalnız II', 'I ve III', 'I, II ve III'], k: 5 }),
  soru(3, { metin: 'Sürtünmesiz yolun K noktasından bir cisim ilk hızsız bırakılıyor. Noktaların yerden yükseklikleri şekilde verilmiştir.', sekil: fS3(66),
    kok: 'Cismin L noktasındaki hızının M noktasındaki hızına oranı $\\dfrac{v_L}{v_M}$ kaçtır?', siklar: ['$\\dfrac19$', '$\\dfrac13$', '$\\dfrac12$', '$3$', '$9$'], k: 5 }),
  soru(4, { metin: 'Enerji birçok cisimde depolanmış olarak bulunur.', kok: 'Aşağıdaki eşleştirmelerden hangisinde cisimde depolanan enerjinin biçimi yanlış verilmiştir?', k: 1,
    siklar: ['Kurulmuş oyuncak arabanın yayı → mekanik enerji', 'Barajda tutulan su → mekanik enerji', 'Santraldeki uranyum yakıt → nükleer enerji', 'Sobadaki odun → kimyasal enerji', 'Şarjlı pil → elektrik enerjisi'] }),
  soru(5, { metin: 'Enerji kaynakları için şu yargılar veriliyor:<br>I. Güneş enerjisi santralleri gece de doğrudan Güneş ışığından elektrik üretir.<br>II. Fosil yakıtların yanması atmosfere karbondioksit salar.<br>III. Hidroelektrik santraller yenilenebilir bir kaynak kullanır.', kok: 'Yargılarından hangileri doğrudur?',
    siklar: ['Yalnız I', 'Yalnız II', 'I ve III', 'II ve III', 'I, II ve III'], k: 5 }),
  soru(6, { metin: 'Doğrusal yolda hareket eden bir cismin hız-zaman grafiği verilmiştir.<br>I. İlk 4 s’de ivmenin büyüklüğü 3 m/s²’dir.<br>II. 0–8 s arasında yer değiştirme 96 m’dir.<br>III. 4–8 s arasında ivme sıfırdır.', sekil: fS6(62),
    kok: 'Yargılarından hangileri doğrudur?', siklar: ['Yalnız I', 'I ve III', 'Yalnız III', 'I ve II', 'I, II ve III'], k: 5 }),
  soru(7, { metin: '<b>Açık uçlu (10 puan).</b> Sürtünmesiz yatay zeminde durmakta olan 4 kg’lık sandığa hareket yönünde yatay bir kuvvet uygulanıyor. Kuvvetin yer değiştirmeye bağlı grafiği verilmiştir; $x = 8$ m’de kuvvet kaldırılıyor.', sekil: fS7(64),
    kok: 'a) 0–4 m arasında kuvvetin yaptığı işi bulunuz. <i>(2 puan)</i><br>b) 4–8 m arasındaki işi ve toplam işi bulunuz. <i>(3 puan)</i><br>c) Sandığın $x = 8$ m’deki hızını bulunuz. <i>(3 puan)</i><br>d) Sandık sonra önündeki sürtünmesiz rampaya tırmanıyor. En fazla kaç m yüksekliğe çıkar? <i>(2 puan)</i>' }),
  soru(8, { metin: '<b>Açık uçlu (10 puan).</b> 50 kg’lık bir kaykaycı, kaykay rampasının 5 m yükseklikteki A noktasından ilk hızsız harekete başlıyor. Referans seviyesi rampanın en alt noktası C’dir. Kaykayın kütlesi önemsizdir.', sekil: fS8(84),
    kok: 'a) Kaykaycının A noktasındaki potansiyel enerjisini bulunuz. <i>(2 puan)</i><br>b) Sürtünme önemsizse kaykaycının C noktasındaki hızını bulunuz. <i>(3 puan)</i><br>c) Sürtünme önemsizse 2 m yükseklikteki B noktasında kinetik enerjisi kaç J’dür? <i>(2 puan)</i><br>d) Gerçekte kaykaycı karşı yamaçta en fazla 4 m yüksekliğe çıkabiliyor. Bu sırada kaç J enerji ısıya dönüşmüştür? <i>(3 puan)</i>' }),
  soru(9, { metin: '<b>Açık uçlu (10 puan).</b> Bir inşaatta elektrik motorlu vinç, 200 kg’lık tuğla paletini 30 m yükseğe 60 s’de sabit hızla çıkarıyor. Motor bu sürede her saniye 1500 J elektrik enerjisi çekiyor.',
    kok: 'a) Vincin palete yaptığı işi bulunuz. <i>(3 puan)</i><br>b) Vincin palete aktardığı gücü bulunuz. <i>(3 puan)</i><br>c) Paletin kinetik enerjisi değişir mi? Vincin yaptığı iş hangi enerjiye dönüşür? <i>(2 puan)</i><br>d) 60 s’de motorun çektiği elektrik enerjisinin kaç J’ü palete aktarılmamıştır? Bu enerji çoğunlukla hangi biçime dönüşür? <i>(2 puan)</i>' }),
  soru(10, { metin: '<b>Açık uçlu (10 puan).</b> Şehirden uzak bir dağ evinin elektriği üç yoldan sağlanıyor: çatıdaki güneş panelleri, bahçedeki küçük rüzgâr türbini ve paneller ile türbin yetmediğinde çalışan dizel (motorin yakan) jeneratör.',
    kok: 'a) Üç düzeneğin kullandığı kaynakları yenilenebilir ya da yenilenemez olarak sınıflandırınız. <i>(3 puan)</i><br>b) Güneş panelinde ve rüzgâr türbininde gerçekleşen enerji dönüşümlerini yazınız. <i>(4 puan)</i><br>c) Ev sahibi neden güneş paneli ve rüzgâr türbiniyle yetinmeyip jeneratör de bulunduruyor? Yenilenebilir kaynakların bir üstün ve bir zayıf yanını yazınız. <i>(3 puan)</i>' }),

  cevaplar([
    ['C', 'İş = alan: $\\tfrac12 \\cdot 2 \\cdot 20 + 3 \\cdot 20 + \\tfrac12 \\cdot 2 \\cdot 20 = 20 + 60 + 20 = 100$ J. $\\tfrac12 \\cdot 8 \\cdot v^2 = 100$, $v^2 = 25$, $v = 5$ m/s.'],
    ['A', 'I: $2000$ W $= 2000$ J/s, doğru. II: $2$ kW $\\cdot$ $3$ h $= 6$ kWh, doğru. III: 1000 W’lık ısıtıcı 6 kWh’ı ancak 6 saatte harcar, yanlış.'],
    ['B', 'K’den L’ye 5 m düşer: $v_L^2 = 2 \\cdot 10 \\cdot 5 = 100$, $v_L = 10$ m/s. K’den M’ye 45 m düşer: $v_M^2 = 2 \\cdot 10 \\cdot 45 = 900$, $v_M = 30$ m/s. Oran $\\tfrac{10}{30} = \\tfrac13$.'],
    ['E', 'Pil kimyasal enerji depolar; devre kapanınca bu enerji elektrik enerjisine dönüşür. Diğer eşleştirmeler doğrudur.'],
    ['D', 'I yanlış: gece Güneş ışığı yoktur; panel gece elektrik üretmez, gündüz depolanan enerji kullanılır. II doğru. III doğru: akan su yenilenebilir bir kaynaktır.'],
    ['B', 'I: $a = 12 / 4 = 3$ m/s², doğru. II: alan $= \\tfrac12 \\cdot 4 \\cdot 12 + 4 \\cdot 12 = 24 + 48 = 72$ m, yanlış (96 m, hızı 8 s boyunca 12 m/s sanmaktan gelir). III: hız sabit, ivme sıfır, doğru.'],
    ['–', 'a) $W_1 = 30 \\cdot 4 = 120$ J. <i>(2)</i><br>b) Yamuk: $W_2 = \\tfrac{(30 + 10)}{2} \\cdot 4 = 80$ J. Toplam $120 + 80 = 200$ J. <i>(2 + 1)</i><br>c) Bütün iş kinetik enerjiye gider: $\\tfrac12 \\cdot 4 \\cdot v^2 = 200$, $v^2 = 100$, $v = 10$ m/s. <i>(denge 2, sonuç 1)</i><br>d) $4 \\cdot 10 \\cdot h = 200$, $h = 5$ m. <i>(2)</i>'],
    ['–', 'a) $E_p = 50 \\cdot 10 \\cdot 5 = 2500$ J. <i>(2)</i><br>b) $\\tfrac12 \\cdot 50 \\cdot v^2 = 2500$, $v^2 = 100$, $v = 10$ m/s. <i>(denge 2, sonuç 1)</i><br>c) B’de $E_p = 50 \\cdot 10 \\cdot 2 = 1000$ J; $E_k = 2500 - 1000 = 1500$ J. <i>(2)</i><br>d) Karşı yamaçta en yüksek noktada $E_k = 0$, $E_p = 50 \\cdot 10 \\cdot 4 = 2000$ J. Isı: $2500 - 2000 = 500$ J. <i>(potansiyel enerji 1, ısı 2)</i>'],
    ['–', 'a) Sabit hız: $W = m g h = 200 \\cdot 10 \\cdot 30 = 60\\,000$ J. <i>(bağıntı 1, sonuç 2)</i><br>b) $P = 60\\,000 / 60 = 1000$ W. <i>(bağıntı 1, sonuç 2)</i><br>c) Hız sabit olduğu için kinetik enerji değişmez; iş paletin çekim potansiyel enerjisine dönüşür. <i>(1 + 1)</i><br>d) Çekilen enerji $1500 \\cdot 60 = 90\\,000$ J. Palete aktarılmayan $90\\,000 - 60\\,000 = 30\\,000$ J; çoğunlukla ısıya (bir kısmı sese) dönüşür. <i>(1 + 1)</i>'],
    ['–', 'a) Güneş ve rüzgâr yenilenebilir; jeneratörün yaktığı motorin (petrolden) yenilenemez. <i>(her biri 1)</i><br>b) Güneş paneli: ışık enerjisi → elektrik enerjisi. Rüzgâr türbini: rüzgârın mekanik (kinetik) enerjisi → pervanenin mekanik enerjisi → elektrik enerjisi. <i>(her dönüşüm 2)</i><br>c) Güneş paneli gece ve bulutlu havada, türbin rüzgâr esmediğinde yeterli elektrik üretmez; jeneratör bu kesintiyi kapatır. Üstün yan: tükenmez ve yanma ürünü karbondioksit salmaz. Zayıf yan: üretimi hava durumuna bağlı, kesintili. <i>(gerekçe 1, üstün yan 1, zayıf yan 1)</i>'],
  ]),
  sonraki('Yazılıdan sonra: Basit elektrik devreleri, su analojisi'),
].join('\n');

// --- Instagram slaytları (kapak ve son CTA otomatik) ---
const slaytlar = [
  { pill: '2. YAZILI · 4 OCAK', h: 'Yazılıda <em>ne çıkıyor?</em>', lst: ['<b>İş (F-x grafiği), iş-enerji-güç, enerji biçimleri</b>: 5 senaryonun hepsinde', '<b>Mekanik enerji</b>: senaryo 1, 2, 4 ve 5’te', '<b>Enerji kaynakları</b>: senaryo 1, 2 ve 4’te', '<b>Hareket</b>: senaryo 4 dışında 1–2 soru'] },
  { pill: 'İŞ = ALAN', h: 'Kuvvet grafiğinde <em>alanı</em> topla', svg: fFx(), bd: 'Dikdörtgen <b>60 J</b> + üçgen <b>15 J</b> = <b>75 J</b>. Son kuvvet × son konum değil!' },
  { pill: 'FORMÜL KARTI', h: 'Dört bağıntı, <em>tek sayfa</em>', lst: ['$E_k = \\tfrac12 m v^2$: hız 2 kat → enerji <b>4 kat</b>', '$E_p = m g h$: $h$ referanstan ölçülür', '$W = \\Delta E$: iş, enerjideki değişimdir', '$P = W / t$ ve <b>1 kWh = 3 600 000 J</b>'] },
  { pill: 'MEKANİK ENERJİ', h: 'Sürtünme yoksa <em>toplam sabit</em>', svg: fMek(), bd: '2 kg, K’de <b>400 J</b>. Yerde 400&nbsp;J kinetik: <b>20&nbsp;m/s</b>. 15&nbsp;m’de 300&nbsp;+&nbsp;100: <b>10&nbsp;m/s</b>.' },
  { pill: 'ENERJİ KAYNAKLARI', h: 'Yenilenebilir mi, <em>yenilenemez mi?</em>', lst: ['<b>Yenilenebilir:</b> güneş, rüzgâr, akan su, jeotermal, biyokütle', '<b>Yenilenemez:</b> kömür, petrol, doğal gaz, uranyum', '<span class="x">✗</span> Nükleer yenilenebilir. <span class="v">✓</span> Uranyum <b>tükenir</b>.', 'Güneş ve rüzgâr tükenmez ama <b>kesintili</b>.'] },
  { pill: 'GÜNLÜK HAYATTA', h: 'Pedal çevirmeden <em>tepeye</em>', lst: ['75 kg, <b>12 m/s</b> hızla 4 m’lik tepeye', 'Başta $E_k$ = <b>5400 J</b>, tepede $E_p$ = <b>3000 J</b>', 'Sürtünme yoksa kalan 2400 J: tepede <b>8 m/s</b>', 'Gerçekte 6 m/s: <b>1050 J</b> ısıya gitti'] },
  { pill: 'SIRA SENDE', h: '$v_L / v_M$ <em>kaç?</em>', svg: fS3(), bd: 'Yol sürtünmesiz, cisim K’den ilk hızsız bırakılıyor.', html: '<div style="display:flex;justify-content:space-between;margin-top:22px;font-size:34px;font-weight:700"><span><b style="color:#e9a400">A)</b> 1/9</span><span><b style="color:#e9a400">B)</b> 1/3</span><span><b style="color:#e9a400">C)</b> 1/2</span><span><b style="color:#e9a400">D)</b> 3</span><span><b style="color:#e9a400">E)</b> 9</span></div>', bant: ['Cevabını yorumlara yaz 👇', 'Çözüm PDF’te'] },
  { pill: 'DİKKAT', h: 'Puan kaybettiren <em>3 hata</em>', lst: ['<span class="x">✗</span> Çantayı tutup yürümek iş. <span class="v">✓</span> Kuvvet yola dik: <b>iş sıfır</b>.', '<span class="x">✗</span> Hız 2 kat, $E_k$ 2 kat. <span class="v">✓</span> <b>4 kat</b>.', '<span class="x">✗</span> kWh güç birimi. <span class="v">✓</span> <b>Enerji</b> birimi.'] },
];

module.exports = {
  sinif: 10, no: 6, gun: 'Çarşamba', yazili: true, yaziliNo: 2,
  slug: '10-fizik-notlari-6-2-yazili-son-tekrar',
  konuKisa: '2. yazılıya son tekrar',
  pdfBaslik: '2. Yazılıya Son Tekrar',
  baslik: '2. Yazılıya Son Tekrar',
  alt: 'İş ve kuvvet-yer değiştirme grafiği, enerji ve güç, mekanik enerji, enerji biçimleri ve kaynakları, kısa hareket tekrarı. Konu özeti, 5 sık hata, 2 çözümlü örnek, 10 soru ve puanlama.',
  slaytBaslik: '2. yazılıya <em>son tekrar</em>',
  slaytAlt: 'İş, enerji, güç ve enerji kaynakları.',
  promoKonu: 'İş, enerji ve güç',
  pdfOzet: 'Konu özeti, 5 sık hata, 2 çözümlü örnek, <b>10 soru ve puanlama.</b>',
  govde, slaytlar,
  aciklama: `Fizik yazılısına 5 gün kaldı ⏳ 10. sınıflar, 4 Ocak’taki 2. yazılı için son tekrar burada.

Kaydır, yazılıdan önce şunları kontrol et:
✅ Beş MEB senaryosunda hangi konudan soru var?
✅ Kuvvet grafiğinde iş = alan
✅ Kinetik, potansiyel enerji ve güç tek kartta
✅ Sürtünme yoksa mekanik enerji sabit
✅ Yenilenebilir mi, yenilenemez mi?
❌ Puan kaybettiren 3 hata
❓ 7. slaytta bir mini soru

📄 Not #6 ücretsiz PDF olarak hazır. Konu özeti, 5 sık hata, 2 çözümlü örnek, 6 test sorusu, 4 açık uçlu soru, çözümler ve puanlama içeriyor.
1) Takip et
2) Profildeki linke dokun
3) 10. sınıf bölümünden notu indir (üyelik yok)

Hazır 3 günlük plan istersen Yazılıya 3 Gün Kala 10 kitapçığı sitede.

7. slayttaki sorunun cevabını yorumlara yaz 👇 Yazılıya girecek arkadaşına gönder.
Her Çarşamba 10. sınıf için yeni not.

#10sınıf #10sınıffizik #fizik #fiziknotları #yazılı #ortakyazılı #işenerjigüç #maarifmodeli #benfizikyapamiyorum`,
  ilkYorum: '📌 PDF profildeki linkte: benfizikyapamiyorum.com/ucretsiz/pdf. 7. slaytın cevabı PDF’in çözüm sayfasında (3. soru). Yazılında başarılar!',
  hub: {
    etiket: '10. SINIF · MAARİF MODELİ · NOT #6',
    baslik: '2. yazılıya son tekrar: iş, enerji, güç ve enerji kaynakları',
    aciklama: 'MEB senaryolarına göre konu özeti, 5 sık hata, 2 çözümlü örnek, 10 soru, çözümler ve puanlama.',
    takvimLink: 'Not #6 · 2. yazılıya son tekrar ↓',
    tarih: '2026-12-30',
    devam: { href: '/yazili-3-gun-kala.html#sinif-sec', img: '/img/yazili3gun/kapak-10-2.webp', lab: 'not10_y3g', b: 'Devamı: Yazılıya 3 Gün Kala · 10. sınıf', span: '3 günlük plan, MEB tarzı sorular, prova yazılısı', em: '₺199 →' },
  },
};
