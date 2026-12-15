// 11. sınıf · Not #8 · Düzgün çembersel hareket: yörünge ve hız vektörleri · FİZ.11.1.9
// Kapsam: yörünge, merkez, yarıçap vektörü, hız vektörü (teğet), sürat sabit ama hız değişken, periyot, frekans,
// çizgisel hız v = 2πr/T, açısal hız ω = 2π/T, v = ωr, aynı mil ve kayışla bağlı kasnaklar.
// Merkezcil ivme ve merkezcil kuvvet bu notta YOK (gelecek hafta, FİZ.11.1.10). π = 3.
const { txt, ok, bolum, kutu, sekil, hatalar, ornek, soru, cevaplar, sonraki } = require('../lib');

const MAVI = '#2563eb', TURUNCU = '#ea580c', YESIL = '#0f766e', MOR = '#7c3aed', PEMBE = '#be185d', GRI = '#64748b', KOYU = '#1d2b53';
const svg = (b, w, h, mm) => `<svg class="sk" viewBox="0 0 ${w} ${h}" style="width:${mm}mm;max-width:100%">${b}</svg>`;
const rad = d => d * Math.PI / 180;
const P = (cx, cy, r, a) => [cx + r * Math.cos(rad(a)), cy - r * Math.sin(rad(a))]; // a: derece, saat yönünün tersine, ekranda y aşağı

// Saat yönünün tersine dönüş oku (çemberin dışında küçük yay)
const donus = (cx, cy, r, a0, a1, c = GRI) => {
  const [x0, y0] = P(cx, cy, r, a0), [x1, y1] = P(cx, cy, r, a1);
  const [xb, yb] = P(cx, cy, r, a1 - 6);
  return `<path d="M ${x0} ${y0} A ${r} ${r} 0 0 0 ${xb} ${yb}" fill="none" stroke="${c}" stroke-width="2"/>` + ok(xb, yb, x1, y1, c, 2, 10);
};

// 1) Yörünge, yarıçap ve hız vektörleri: üç konum, saat yönünün tersine
const fYorunge = (mm = 66) => {
  const cx = 170, cy = 160, r = 110, L = 70;
  let b = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#94a3b8" stroke-width="2.2"/>`;
  b += `<circle cx="${cx}" cy="${cy}" r="4" fill="${KOYU}"/>` + txt(cx + 14, cy + 22, 'O', { size: 16, c: KOYU });
  b += donus(cx, cy, r + 22, 50, 90);
  [[0, 'A'], [120, 'B'], [235, 'C']].forEach(([a, s]) => {
    const [x, y] = P(cx, cy, r, a);
    b += ok(cx, cy, x, y, YESIL, 2.4, 10, '6 4');
    const tx = -Math.sin(rad(a)), ty = -Math.cos(rad(a)); // teğet (saat yönünün tersi), ekran
    b += ok(x, y, x + tx * L, y + ty * L, MAVI, 3.4, 13);
    b += `<circle cx="${x}" cy="${y}" r="6" fill="${MOR}"/>`;
    const [lx, ly] = P(cx, cy, r + 24, a + (a === 0 ? -9 : -10));
    b += txt(lx, ly + 6, s, { size: 17, c: MOR });
    const vx = x + tx * (L + 16), vy = y + ty * (L + 16);
    b += txt(vx, vy + 6, 'v', { size: 17, c: MAVI, it: true });
  });
  const [rx, ry] = P(cx, cy, r * 0.5, 12);
  b += txt(rx, ry - 4, 'r', { size: 16, c: YESIL, it: true });
  return svg(b, 340, 330, mm);
};

// 2) Dönen platform: K merkezden 2 m, L 4 m. Aynı ω, v_L = 2 v_K.
const fPlatform = (mm = 66) => {
  const cx = 150, cy = 150, R = 120, s = 30; // 1 m = 30 px
  let b = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.2"/>`;
  b += `<circle cx="${cx}" cy="${cy}" r="4" fill="${KOYU}"/>` + txt(cx - 12, cy + 20, 'O', { size: 16, c: KOYU });
  b += `<line x1="${cx}" y1="${cy}" x2="${cx + R}" y2="${cy}" stroke="${GRI}" stroke-width="1.6" stroke-dasharray="5 4"/>`;
  const K = [cx + 2 * s, cy], Lp = [cx + 4 * s, cy];
  b += ok(K[0], K[1], K[0], K[1] - 40, MAVI, 3.2, 12) + txt(K[0] - 8, K[1] - 44, sub('v', 'K'), { size: 16, c: MAVI, a: 'end' });
  b += ok(Lp[0], Lp[1], Lp[0], Lp[1] - 80, MAVI, 3.2, 12) + txt(Lp[0] + 10, Lp[1] - 70, sub('v', 'L'), { size: 16, c: MAVI, a: 'start' });
  b += `<circle cx="${K[0]}" cy="${K[1]}" r="6" fill="${TURUNCU}"/><circle cx="${Lp[0]}" cy="${Lp[1]}" r="6" fill="${MOR}"/>`;
  b += txt(K[0], K[1] + 24, 'K', { size: 16, c: TURUNCU }) + txt(Lp[0] + 14, Lp[1] + 24, 'L', { size: 16, c: MOR });
  b += txt(cx + s, cy - 10, '2 m', { size: 13, w: 700, c: GRI }) + txt(cx + 3 * s, cy + 22, '2 m', { size: 13, w: 700, c: GRI });
  b += donus(cx, cy, R + 16, 115, 155);
  return svg(b, 300, 300, mm);
};
const sub = (a, b) => `${a}<tspan dy="4" font-size="75%">${b}</tspan><tspan dy="-4"> </tspan>`;

// 3) Kasnaklar: kayışla bağlı (R = 3r) ve aynı mile bağlı
function kayis(x1, x2, y, R, r, c = GRI) {
  const d = x2 - x1, s = (R - r) / d, h = Math.sqrt(1 - s * s);
  const t = (sg) => { const nx = s, ny = sg * h; return [x1 + R * nx, y + R * ny, x2 + r * nx, y + r * ny]; };
  const [a1, b1, a2, b2] = t(-1), [c1, d1, c2, d2] = t(1);
  return `<line x1="${a1}" y1="${b1}" x2="${a2}" y2="${b2}" stroke="${c}" stroke-width="2.6"/><line x1="${c1}" y1="${d1}" x2="${c2}" y2="${d2}" stroke="${c}" stroke-width="2.6"/>`;
}
const kasnak = (x, y, r, lab, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f1ecfd" stroke="${c}" stroke-width="2.6"/><circle cx="${x}" cy="${y}" r="4" fill="${KOYU}"/>` + txt(x, y + r + 24, lab, { size: 15, c });
const fKasnak = (mm = 150) => {
  let b = '';
  // Kayışla bağlı: X (R = 60), Y (r = 20)
  b += kayis(90, 260, 110, 60, 20) + kasnak(90, 110, 60, 'X (yarıçap 3r)', MOR) + kasnak(260, 110, 20, 'Y (yarıçap r)', TURUNCU);
  b += txt(175, 22, 'Kayışla bağlı', { size: 16, c: KOYU });
  b += txt(175, 222, 'kenar hızları eşit, Y 3 kat hızlı döner', { size: 13.5, w: 700, c: '#334155' });
  b += `<line x1="345" y1="10" x2="345" y2="232" stroke="#e2e8f0" stroke-width="1.5"/>`;
  // Aynı mile bağlı: iç içe iki kasnak
  b += `<circle cx="490" cy="110" r="66" fill="#eef4ff" stroke="${MAVI}" stroke-width="2.6"/><circle cx="490" cy="110" r="28" fill="#f1ecfd" stroke="${MOR}" stroke-width="2.6"/><circle cx="490" cy="110" r="4" fill="${KOYU}"/>`;
  b += ok(490 + 66, 110, 490 + 66, 110 - 66, MAVI, 3, 11) + ok(490 + 28, 110, 490 + 28, 110 - 28, MOR, 3, 10);
  b += txt(490, 22, 'Aynı mile bağlı', { size: 16, c: KOYU });
  b += txt(490, 222, 'açısal hızlar eşit, büyük olanın kenarı hızlı', { size: 13.5, w: 700, c: '#334155' });
  return svg(b, 640, 236, mm);
};

// --- Soru şekilleri ---
// S1: saat yönünün tersine dönen cisim; K ve N doğru (teğet, dönüş yönünde), L merkeze doğru, M teğet ama ters yönde.
const fS1 = (mm = 58) => {
  const cx = 170, cy = 160, r = 110, L = 62;
  let b = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#94a3b8" stroke-width="2.2"/>`;
  b += `<circle cx="${cx}" cy="${cy}" r="4" fill="${KOYU}"/>` + txt(cx - 12, cy + 18, 'O', { size: 16, c: KOYU });
  b += donus(cx, cy, r + 22, 60, 100);
  const pts = [[30, 'K', 'teget'], [150, 'L', 'merkez'], [215, 'M', 'ters'], [300, 'N', 'teget']];
  pts.forEach(([a, s, tip]) => {
    const [x, y] = P(cx, cy, r, a);
    let tx = -Math.sin(rad(a)), ty = -Math.cos(rad(a));
    if (tip === 'ters') { tx = -tx; ty = -ty; }
    if (tip === 'merkez') { const n = Math.hypot(cx - x, cy - y); tx = (cx - x) / n; ty = (cy - y) / n; }
    b += ok(x, y, x + tx * L, y + ty * L, MAVI, 3.2, 12);
    b += `<circle cx="${x}" cy="${y}" r="6" fill="${MOR}"/>`;
    const [lx, ly] = P(cx, cy, r + 22, a + (tip === 'ters' ? 10 : -10));
    b += txt(lx, ly + 6, s, { size: 17, c: MOR });
  });
  return svg(b, 340, 330, mm);
};
// S5: disk, K merkezden r, L 3r uzaklıkta (aynı yarıçap üzerinde)
const fS5 = (mm = 44) => {
  const cx = 130, cy = 130, R = 105;
  let b = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.2"/><circle cx="${cx}" cy="${cy}" r="4" fill="${KOYU}"/>`;
  b += `<line x1="${cx}" y1="${cy}" x2="${cx + 90}" y2="${cy}" stroke="${GRI}" stroke-width="1.6" stroke-dasharray="5 4"/>`;
  b += `<circle cx="${cx + 30}" cy="${cy}" r="6" fill="${TURUNCU}"/><circle cx="${cx + 90}" cy="${cy}" r="6" fill="${MOR}"/>`;
  b += txt(cx + 30, cy + 24, 'K', { size: 16, c: TURUNCU }) + txt(cx + 90, cy + 24, 'L', { size: 16, c: MOR }) + txt(cx - 12, cy + 20, 'O', { size: 15, c: KOYU });
  b += txt(cx + 15, cy - 10, 'r', { size: 14, c: GRI, it: true }) + txt(cx + 60, cy - 10, '2r', { size: 14, c: GRI, it: true });
  b += donus(cx, cy, R + 14, 105, 150);
  return svg(b, 260, 260, mm);
};
// S6: kayışla bağlı X (3r) ve Y (r)
const fS6 = (mm = 70) => {
  let b = kayis(90, 260, 90, 60, 20) + kasnak(90, 90, 60, 'X', MOR) + kasnak(260, 90, 20, 'Y', TURUNCU);
  b += txt(90, 18, 'yarıçap 3r', { size: 13.5, w: 700, c: GRI }) + txt(290, 96, 'yarıçap r', { size: 13.5, w: 700, c: GRI, a: 'start' });
  return svg(b, 370, 180, mm);
};
// S10: platform, yalnız A'da hız vektörü; B ve C boş (saat yönünün tersine)
const fS10 = (mm = 54) => {
  const cx = 160, cy = 155, r = 105;
  let b = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.2"/><circle cx="${cx}" cy="${cy}" r="4" fill="${KOYU}"/>` + txt(cx - 12, cy + 18, 'O', { size: 15, c: KOYU });
  b += donus(cx, cy, r + 20, 100, 140);
  [[0, 'A'], [90, 'B'], [225, 'C']].forEach(([a, s]) => {
    const [x, y] = P(cx, cy, r, a);
    if (s === 'A') b += ok(x, y, x, y - 60, MAVI, 3.2, 12) + txt(x + 12, y - 40, 'v', { size: 16, c: MAVI, it: true, a: 'start' });
    b += `<circle cx="${x}" cy="${y}" r="6" fill="${MOR}"/>`;
    const [lx, ly] = P(cx, cy, r + 22, a + (s === 'B' ? 12 : -12));
    b += txt(lx, ly + 6, s, { size: 17, c: MOR });
  });
  return svg(b, 320, 310, mm);
};

// --- PDF gövdesi ---
const govde = [
  bolum(1, 'Yörünge, yarıçap vektörü ve hız vektörü', `
<div class="ikili s"><div>${sekil(fYorunge(64), 'Saat yönünün tersine dönen cisim. Kesikli: yarıçap vektörü, mavi: hız vektörü.')}</div><div>
<p>Sabit bir nokta (O) etrafında çember biçimindeki yörüngede yapılan harekete <b>çembersel hareket</b> denir. Cisim eşit zaman aralıklarında eşit yollar alıyorsa hareket <b>düzgün çembersel harekettir</b>.</p>
<table class="t"><tr><th>Vektör</th><th>Özelliği</th></tr>
<tr><td><b>Yarıçap vektörü</b></td><td>Merkezden cisme çizilir, cismin konumunu gösterir. Büyüklüğü $r$.</td></tr>
<tr><td><b>Hız vektörü</b></td><td>Yörüngeye <b>teğettir</b>, dönüş yönündedir, yarıçap vektörüne <b>diktir</b>.</td></tr></table></div></div>
${kutu('sari', 'Sürat sabit, hız değişken', 'A, B ve C’deki hız vektörlerinin büyüklükleri eşittir, yönleri farklıdır. Hız vektörel bir nicelik olduğu için yönü değişen hız <b>değişmiş</b> sayılır. Düzgün çembersel hareket bu yüzden sabit hızlı bir hareket değildir.')}`),

  bolum(2, 'Periyot ve frekans', `
<div class="ikili">
${kutu('ana', 'Periyot (T)', 'Bir tam turun süresidir. Birimi saniye (s). “Kaç saniyede bir tur?” sorusunun cevabıdır.')}
${kutu('ana', 'Frekans (f)', 'Bir saniyedeki tur sayısıdır. Birimi $\\text{s}^{-1}$ ya da hertz (Hz). “Saniyede kaç tur?” sorusunun cevabıdır.')}
</div>
<table class="t"><tr><th>Dönen cisim</th><th>Veri</th><th>Periyot</th><th>Frekans</th></tr>
<tr><td>Dönme dolap</td><td>2 dakikada 1 tur</td><td>$T = 120$ s</td><td>$f = \\tfrac{1}{120}\\ \\text{s}^{-1}$</td></tr>
<tr><td>Çocuk parkı platformu</td><td>12 saniyede 4 tur</td><td>$T = 3$ s</td><td>$f = \\tfrac{1}{3}\\ \\text{s}^{-1}$</td></tr>
<tr><td>Çamaşır makinesi tamburu</td><td>1 dakikada 1200 tur</td><td>$T = \\tfrac{1}{20}$ s</td><td>$f = 20$ Hz</td></tr></table>
${kutu('sari', 'İlişki', '$T \\cdot f = 1$. Biri büyürse diğeri aynı oranda küçülür.')}`),

  bolum(3, 'Çizgisel hız ve açısal hız', `
<div class="ikili s"><div>${sekil(fPlatform(60), 'Platform $T = 6$ s’de bir tur atıyor ($\\pi = 3$).')}</div><div>
${kutu('ana', 'Çizgisel hız', 'Bir turda alınan yol çemberin çevresidir.<br>$v = \\dfrac{2\\pi r}{T} = 2\\pi r f$, birimi m/s.')}
${kutu('ana', 'Açısal hız', 'Yarıçap vektörünün birim zamanda taradığı açı.<br>$\\omega = \\dfrac{2\\pi}{T} = 2\\pi f$, birimi rad/s. İlişki: $v = \\omega \\cdot r$.')}
</div></div>
<table class="t"><tr><th>Nokta</th><th>$r$</th><th>$\\omega = 2\\pi / T$</th><th>$v = \\omega r$</th></tr>
<tr><td>K</td><td>2 m</td><td>$6 / 6 = 1$ rad/s</td><td>2 m/s</td></tr>
<tr><td>L</td><td>4 m</td><td>$1$ rad/s</td><td>4 m/s</td></tr></table>
<p>Aynı platformdaki bütün noktalar bir turu aynı sürede tamamlar: periyot, frekans ve açısal hız <b>eşittir</b>. Çizgisel hız ise merkezden uzaklıkla <b>doğru orantılıdır</b>.</p>`),

  bolum(4, 'Kayışla ve aynı mille bağlı kasnaklar', `
${sekil(fKasnak(150))}
<div class="ikili">
${kutu('ana', 'Kayışla bağlı', 'Kayış kaymıyorsa iki kasnağın kenar noktalarının çizgisel hızları eşittir: $v_X = v_Y$. Buradan $\\omega_X r_X = \\omega_Y r_Y$: küçük kasnak daha hızlı döner. $r_X = 3r_Y$ ise $f_Y = 3 f_X$.')}
${kutu('ana', 'Aynı mile bağlı', 'Birlikte dönerler: periyotları, frekansları ve açısal hızları eşittir. Kenar noktalarının çizgisel hızı yarıçapla orantılıdır.')}
</div>`),

  hatalar([
    ['Sürati sabit olan cismin hızı da sabittir.', 'Hızın yönü her an değişir. Düzgün çembersel harekette sürat sabit, hız değişkendir.'],
    ['Hız vektörü merkeze doğrudur.', 'Hız vektörü yörüngeye teğettir ve yarıçap vektörüne diktir.'],
    ['“Saniyede 5 tur” periyodun 5 s olduğunu gösterir.', 'Saniyede 5 tur frekanstır: $f = 5$ Hz. Periyot <span style="white-space:nowrap">$T = \\tfrac15$ s’dir.</span>'],
    ['Aynı diskteki bütün noktaların çizgisel hızları eşittir.', 'Açısal hızları eşittir. Çizgisel hız $v = \\omega r$ ile merkezden uzaklaştıkça artar.'],
    ['Kayışla bağlı kasnakların açısal hızları eşittir.', 'Kenar hızları eşittir. Açısal hız yarıçapla ters orantılıdır: küçük kasnak hızlı döner.'],
  ]),

  ornek(1, 'DÖNME DOLAP', `
<p>Yarıçapı 20 m olan bir dönme dolap bir turu 2 dakikada tamamlıyor ($\\pi = 3$).</p>
<p><b>Periyot ve frekans:</b> $T = 120$ s, $f = \\tfrac{1}{120}\\ \\text{s}^{-1}$.</p>
<p><b>Kabinin çizgisel sürati:</b> $v = \\dfrac{2\\pi r}{T} = \\dfrac{2 \\cdot 3 \\cdot 20}{120} = 1$ m/s. Yavaş yürüyüş hızı kadardır.</p>
<p><b>Açısal hız:</b> $\\omega = \\dfrac{2\\pi}{T} = \\dfrac{6}{120} = \\dfrac{1}{20}$ rad/s. Kontrol: $\\omega r = \\tfrac{1}{20} \\cdot 20 = 1$ m/s.</p>`),

  ornek(2, 'ÇOCUK BİSİKLETİ', `
<p>Pedala bağlı ön dişlinin yarıçapı 12 cm, arka dişlinin yarıçapı 6 cm; dişliler zincirle bağlı. Arka teker arka dişliyle aynı mile bağlı ve yarıçapı 25 cm. Çocuk pedalı saniyede 1 tur çeviriyor ($\\pi = 3$).</p>
<p><b>Zincir (kayış gibi):</b> dişli kenarlarının hızı eşit. Arka dişli 2 kat küçük, 2 kat hızlı döner: $f = 2$ Hz.</p>
<p><b>Aynı mil:</b> arka teker de $f = 2$ Hz ile döner. Teker kenarının sürati $v = 2\\pi r f = 2 \\cdot 3 \\cdot 25 \\cdot 2 = 300$ cm/s $= 3$ m/s. Teker kaymadan döndüğü için bisiklet de 3 m/s hızla ilerler.</p>`),

  `<h2 class="b"><span class="n">?</span>Sorular</h2>`,
  soru(1, { metin: 'O merkezli çembersel yörüngede saat yönünün tersine düzgün çembersel hareket yapan bir cismin K, L, M ve N konumlarındaki hız vektörleri bir öğrenci tarafından şekildeki gibi çizilmiştir.', sekil: fS1(54),
    kok: 'Hangi konumlardaki hız vektörleri doğru çizilmiştir?', siklar: ['Yalnız K', 'K ve N', 'L ve M', 'K, M ve N', 'K, L, M ve N'] }),
  soru(2, { metin: 'Düzgün çembersel hareket yapan bir cisim için şu yargılar veriliyor:<br>I. Sürati sabittir.<br>II. Hızı sabittir.<br>III. Hız vektörü her an yarıçap vektörüne diktir.', kok: 'Yargılarından hangileri doğrudur?',
    siklar: ['Yalnız I', 'Yalnız II', 'I ve III', 'II ve III', 'I, II ve III'] }),
  soru(3, { metin: 'Bir masa vantilatörünün pervanesi 1 dakikada 1200 tur atıyor.', kok: 'Pervanenin frekansı ve periyodu aşağıdakilerden hangisidir?', k: 2,
    siklar: ['$f = 1200$ Hz, $T = \\tfrac{1}{1200}$ s', '$f = 20$ Hz, $T = 20$ s', '$f = \\tfrac{1}{20}$ Hz, $T = 20$ s', '$f = 60$ Hz, $T = \\tfrac{1}{60}$ s', '$f = 20$ Hz, $T = \\tfrac{1}{20}$ s'] }),
  soru(4, { metin: 'Yarıçapı 2 m olan bir platformun kenarındaki çocuk, bir turu 3 s’de tamamlıyor ($\\pi = 3$).', kok: 'Çocuğun çizgisel sürati ve açısal hızının büyüklüğü aşağıdakilerden hangisidir?', k: 2,
    siklar: ['$v = 4$ m/s, $\\omega = 2$ rad/s', '$v = 2$ m/s, $\\omega = 4$ rad/s', '$v = 4$ m/s, $\\omega = 4$ rad/s', '$v = 12$ m/s, $\\omega = 6$ rad/s', '$v = 6$ m/s, $\\omega = 3$ rad/s'] }),
  soru(5, { metin: 'O merkezli disk düzgün dönerken K ve L noktaları diskle birlikte dönüyor. K merkezden $r$, L merkezden $3r$ uzaklıktadır.', sekil: fS5(40),
    kok: 'K ve L’nin çizgisel süratleri oranı $v_K / v_L$ ve açısal hızları oranı $\\omega_K / \\omega_L$ nedir?', k: 2,
    siklar: ['$\\tfrac13$ ve $1$', '$1$ ve $\\tfrac13$', '$3$ ve $1$', '$\\tfrac13$ ve $\\tfrac13$', '$1$ ve $3$'] }),
  soru(6, { metin: 'Yarıçapları $3r$ ve $r$ olan X ve Y kasnakları kaymayan bir kayışla birbirine bağlıdır. Y kasnağı saniyede 6 tur atıyor.', sekil: fS6(72),
    kok: 'X kasnağının frekansı kaç Hz’dir?', siklar: ['18', '6', '3', '2', '1'] }),
  soru(7, { metin: 'Bir duvar saatinin yelkovanı 1 saatte, akrebi 12 saatte bir tam tur atıyor.', kok: 'Yelkovanın açısal hızının akrebin açısal hızına oranı kaçtır?',
    siklar: ['$\\tfrac{1}{12}$', '1', '6', '12', '60'] }),
  soru(8, { metin: 'Düzgün çembersel hareket yapan bir cismin yörünge yarıçapı değiştirilmeden periyodu 2 katına çıkarılıyor.', kok: 'Cismin çizgisel sürati ve açısal hızı için ne söylenebilir?', k: 2,
    siklar: ['İkisi de 2 katına çıkar.', 'İkisi de yarıya iner.', 'Çizgisel sürat yarıya iner, açısal hız değişmez.', 'Çizgisel sürat değişmez, açısal hız yarıya iner.', 'İkisi de değişmez.'] }),
  soru(9, { metin: 'Dünya kendi ekseni etrafında 24 saatte bir tur atıyor. Ekvatordaki bir noktanın dönme eksenine uzaklığı 6400&nbsp;km’dir ($\\pi = 3$).', kok: 'Ekvatordaki bir noktanın Dünya’nın dönmesinden kaynaklanan çizgisel sürati kaç km/sa’tir?',
    siklar: ['800', '1200', '1600', '3200', '6400'] }),
  soru(10, { metin: '<b>Açık uçlu.</b> Yarıçapı 6 m olan bir platform saat yönünün tersine düzgün dönüyor ve 2 dakikada 10 tur atıyor. Kenardaki A noktasının hız vektörü şekilde verilmiştir ($\\pi = 3$).', sekil: fS10(50),
    kok: 'a) B ve C noktalarının hız vektörlerini şekle çiziniz.<br>b) Platformun periyodunu, frekansını ve kenardaki bir noktanın çizgisel süratini bulunuz.<br>c) Platformun açısal hızını ve merkezden 2 m uzaktaki bir noktanın çizgisel süratini bulunuz.' }),

  cevaplar([
    ['B', 'Hız vektörü yörüngeye teğet ve dönüş yönünde olmalı. K ve N doğru. L’deki ok merkeze doğru (yanlış), M’deki ok teğet ama dönüş yönünün tersine (yanlış).'],
    ['C', 'I doğru: eşit zamanda eşit yol. II yanlış: hızın yönü sürekli değişir. III doğru: hız teğettir, yarıçapa diktir.'],
    ['E', 'Saniyede $1200 / 60 = 20$ tur: $f = 20$ Hz. $T = 1 / f = \\tfrac{1}{20}$ s.'],
    ['A', '$v = 2\\pi r / T = 2 \\cdot 3 \\cdot 2 / 3 = 4$ m/s. $\\omega = 2\\pi / T = 6 / 3 = 2$ rad/s. Kontrol: $\\omega r = 2 \\cdot 2 = 4$ m/s.'],
    ['A', 'Aynı diskte açısal hızlar eşit: oran 1. $v = \\omega r$: $v_K / v_L = r / 3r = \\tfrac13$.'],
    ['D', 'Kenar hızları eşit: $f_X \\cdot 3r = f_Y \\cdot r$, $f_X = 6 / 3 = 2$ Hz.'],
    ['D', '$\\omega = 2\\pi / T$, $\\omega \\propto 1 / T$. Oran $12 / 1 = 12$.'],
    ['B', '$v = 2\\pi r / T$ ve $\\omega = 2\\pi / T$; ikisi de $1/T$ ile orantılı. Periyot 2 katına çıkınca ikisi de yarıya iner.'],
    ['C', '$v = 2\\pi r / T = 2 \\cdot 3 \\cdot 6400 / 24 = 1600$ km/sa.'],
    ['–', 'a) B ve C’de hız vektörü yarıçapa dik, yörüngeye teğet ve dönüş yönündedir. B’de sola, C’de sağa ve aşağıya doğru; boyları A’dakine eşittir. b) $T = 120 / 10 = 12$ s, $f = \\tfrac{1}{12}\\ \\text{s}^{-1}$, $v = 2 \\cdot 3 \\cdot 6 / 12 = 3$ m/s. c) $\\omega = 2\\pi / T = 6 / 12 = \\tfrac12$ rad/s. 2 m’deki nokta: $v = \\omega r = \\tfrac12 \\cdot 2 = 1$ m/s.'],
  ]),
  sonraki('Merkezcil ivme ve merkezcil kuvvet'),
].join('\n');

// --- Instagram slaytları (kapak ve son CTA otomatik) ---
const slaytlar = [
  { pill: 'HIZ VEKTÖRÜ', h: 'Hız vektörü nereyi <em>gösterir?</em>', svg: fYorunge(), bd: 'Yörüngeye <b>teğet</b>, dönüş yönünde, yarıçapa <b>dik</b>. Merkeze doğru <b>değil</b>.' },
  { pill: 'SÜRAT ≠ HIZ', h: 'Sürat sabit, hız <em>değişiyor</em>', lst: ['A, B, C’de okların boyu <b>aynı</b>: sürat sabit.', 'Okların yönü <b>farklı</b>: hız değişiyor.', 'Yani düzgün çembersel hareket <b>sabit hızlı değildir</b>.'] },
  { pill: 'T VE f', h: 'Periyot mu, <em>frekans</em> mı?', lst: ['<b>Periyot (T):</b> kaç saniyede bir tur? Birimi s.', '<b>Frekans (f):</b> saniyede kaç tur? Birimi Hz.', '$T \\cdot f = 1$. Saniyede 20 tur: $f = 20$ Hz, $T = \\tfrac{1}{20}$ s.'] },
  { pill: 'v VE ω', h: 'Kenardaki mi hızlı, <em>ortadaki</em> mi?', svg: fPlatform(), bd: 'Açısal hız eşit: $\\omega = 1$ rad/s. Çizgisel hız $v = \\omega r$: K <b>2&nbsp;m/s</b>, L <b>4&nbsp;m/s</b>.' },
  { pill: 'KASNAKLAR', h: 'Kayış mı, <em>aynı mil</em> mi?', svg: fKasnak(), bd: '<b>Kayış:</b> kenar hızları eşit, küçük kasnak hızlı döner. <b>Aynı mil:</b> açısal hızlar eşit.' },
  { pill: 'DİKKAT', h: 'En sık <em>3 hata</em>', lst: ['<span class="x">✗</span> Hız vektörü merkeze doğru.<br><span class="v">✓</span> Yörüngeye teğet, yarıçapa dik.', '<span class="x">✗</span> Saniyede 5 tur: T = 5 s.<br><span class="v">✓</span> f = 5 Hz, T = 1/5 s.', '<span class="x">✗</span> Aynı diskte herkesin hızı eşit.<br><span class="v">✓</span> Açısal hız eşit, çizgisel hız r ile artar.'] },
  { pill: 'SIRA SENDE', h: 'Hangi oklar <em>doğru?</em>', svg: fS1().replace('max-width:100%', 'max-width:100%;max-height:430px'), bd: 'Cisim saat yönünün <b>tersine</b> dönüyor.', sik: ['Yalnız K', 'K ve N', 'L ve M', 'K, M ve N', 'K, L, M ve N'], bant: ['Cevabını yorumlara yaz 👇', 'Çözüm PDF’te'] },
  { pill: 'GÜNLÜK HAYATTA', h: 'Ekvatorda <em>1600 km/sa</em> ile dönüyoruz', lst: ['Dünya <b>24 saatte</b> bir tur, ekvatorda yarıçap <b>6400&nbsp;km</b>.', '$v = \\dfrac{2\\pi r}{T} = \\dfrac{2 \\cdot 3 \\cdot 6400}{24} =$ <b>1600 km/sa</b>', 'Hissetmeyiz: sürat sabit, yön çok yavaş değişir.'] },
];

module.exports = {
  sinif: 11, no: 8, gun: 'Cuma',
  slug: '11-fizik-notlari-8-duzgun-cembersel-hareket',
  konuKisa: 'Düzgün çembersel hareket',
  pdfBaslik: 'Düzgün Çembersel Hareket: Yörünge ve Hız Vektörleri',
  baslik: 'Düzgün Çembersel Hareket: Yörünge ve Hız Vektörleri',
  alt: 'Yarıçap ve hız vektörleri, periyot ve frekans, çizgisel hız ve açısal hız, kayışla ve aynı mille bağlı kasnaklar. Konu özeti, sık yapılan 5 hata, 2 çözümlü örnek, 10 soru ve çözümleri.',
  slaytBaslik: 'Düzgün <span style="color:#8b5cf6">çembersel</span> hareket',
  slaytAlt: 'Hız vektörü, periyot, frekans, çizgisel ve açısal hız.',
  promoKonu: 'Düzgün çembersel hareket',
  pdfOzet: 'Özet, 5 sık hata, 2 çözümlü örnek, <b>10 soru ve çözümleri.</b>',
  govde, slaytlar,
  aciklama: `
Sürati hiç değişmeyen bir cismin hızı değişir mi? 🤔 Kaydır, 30 saniyede öğren.

Kaydırınca: hız vektörünün yönü, sürat ile hızın farkı, periyot ve frekans, çizgisel hız ve açısal hız, kayışla ve aynı mille bağlı kasnaklar, en sık 3 hata ve bir mini soru.

Notun tamamı ücretsiz PDF: özet, 5 sık hata, 2 çözümlü örnek, 10 soru ve çözümleri.
1) Takip et
2) Profildeki linke dokun
3) 11. sınıf bölümünden notu indir (üyelik yok)

7. slayttaki sorunun cevabını yorumlara yaz 👇
Her Cuma 11. sınıf için yeni not.

#11sınıf #11sınıffizik #maarifmodeli #fizik #fiziknotları #çemberselhareket #açısalhız #periyot #benfizikyapamiyorum`,
  ilkYorum: '📌 PDF profildeki linkte: benfizikyapamiyorum.com/ucretsiz/pdf. 7. slaytın cevabı PDF’in çözüm sayfasında (1. soru). Gelecek hafta: merkezcil ivme ve merkezcil kuvvet.',
  hub: {
    etiket: '11. SINIF · MAARİF MODELİ · NOT #8',
    baslik: 'Düzgün çembersel hareket: yörünge ve hız vektörleri',
    aciklama: 'Hız vektörü, periyot ve frekans, çizgisel ve açısal hız, kayışla ve aynı mille bağlı kasnaklar. Sık yapılan 5 hata, 2 çözümlü örnek, 10 soru ve çözümleri.',
    takvimLink: 'Not #8 · Düzgün çembersel hareket ↓',
    tarih: '2026-12-18',
    devam: { href: '/11-sinif-fizik-paketi.html', img: '/img/fizik11/set.webp', lab: 'not11_yap', b: 'Devamı: Yapabilirim 11 · Kuvvet ve hareket', span: 'Konu notu, kavram kartları, yeni nesil sorular, adım adım çözümler', em: '₺599 →' },
  },
};
