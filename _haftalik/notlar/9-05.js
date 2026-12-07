// 9. sınıf · Not #5 · Doğadaki temel kuvvetler · FİZ.9.2.5 (doğadaki temel kuvvetleri karşılaştırabilme)
const { txt, ok, bolum, kutu, sekil, hatalar, ornek, soru, cevaplar, sonraki } = require('../lib');

const MAVI = '#2563eb', YESIL = '#0f766e', MOR = '#7c3aed', KIRMIZI = '#be185d', GRI = '#64748b', KOYU = '#1d2b53';
// Kuvvet renkleri bütün şekillerde aynı: güçlü nükleer kırmızı, elektromanyetik mavi, zayıf nükleer mor, kütle çekim yeşil.
const svg = (W, H, w, b) => `<svg class="sk" viewBox="0 0 ${W} ${H}" style="width:${w || W * 0.26}mm;max-width:100%">${b}</svg>`;
const ust = (s, son = '') => `<tspan dy="-7" font-size="11">${s}</tspan>` + (son ? `<tspan dy="7">${son}</tspan>` : '');

// --- Şekil 1: şiddet sıralaması (çubuk boyları yalnız sırayı gösterir) ---
const fSira = (w) => {
  const R = [['Güçlü nükleer', KIRMIZI, 4, 'en güçlü'], ['Elektromanyetik', MAVI, 3, ''], ['Zayıf nükleer', MOR, 2, ''], ['Kütle çekim', YESIL, 1, 'en zayıf']];
  let b = '';
  R.forEach(([ad, c, n, not], i) => {
    const y = 22 + i * 46, L = n * 88;
    b += txt(150, y + 21, ad, { a: 'end', size: 17, c });
    b += `<rect x="162" y="${y}" width="${L}" height="30" rx="6" fill="${c}" opacity=".9"/>`;
    b += txt(162 + L - 12, y + 21, `${i + 1}.`, { a: 'end', size: 16, c: '#fff', halo: false });
    if (not) b += txt(162 + L + 10, y + 21, not, { a: 'start', size: 15, w: 700, c: GRI });
  });
  return svg(600, 210, w, b);
};

// --- Şekil 2: Dünya ve Ay birbirini çeker (boyut oranı doğru, uzaklık ölçekli değil) ---
const fDunya = (w) => {
  let b = `<circle cx="90" cy="105" r="66" fill="#dbeafe" stroke="${MAVI}" stroke-width="2.5"/>` + txt(90, 111, 'Dünya', { size: 20, c: KOYU });
  b += `<circle cx="560" cy="105" r="18" fill="#e2e8f0" stroke="${GRI}" stroke-width="2.5"/>` + txt(560, 150, 'Ay', { size: 20, c: KOYU });
  b += ok(172, 105, 272, 105, YESIL, 4, 15) + txt(255, 84, 'Ay, Dünya’yı çeker', { size: 19, w: 800, c: YESIL });
  b += ok(538, 105, 438, 105, YESIL, 4, 15) + txt(455, 84, 'Dünya, Ay’ı çeker', { size: 19, w: 800, c: YESIL });
  b += `<line x1="300" y1="105" x2="410" y2="105" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="4 5"/>`;
  return svg(620, 180, w, b);
};

// --- Şekil 3: yükler ve mıknatıslar ---
const kure = (x, y, isaret) => {
  const art = isaret === '+';
  return `<circle cx="${x}" cy="${y}" r="18" fill="${art ? '#fee2e2' : '#dbeafe'}" stroke="${art ? '#dc2626' : MAVI}" stroke-width="2.4"/>` +
    txt(x, y + 8, art ? '+' : '−', { size: 26, c: art ? '#dc2626' : MAVI, halo: false });
};
const miknatis = (x, y, sol, sag) => {
  const r = { N: '#ef4444', S: '#3b82f6' };
  return `<rect x="${x}" y="${y - 15}" width="40" height="30" fill="${r[sol]}"/><rect x="${x + 40}" y="${y - 15}" width="40" height="30" fill="${r[sag]}"/>` +
    txt(x + 20, y + 7, sol, { size: 18, c: '#fff', halo: false }) + txt(x + 60, y + 7, sag, { size: 18, c: '#fff', halo: false });
};
const fYuk = (w, etiket = true, sag = ['N', 'S']) => {
  const y = 60;
  const o = (...a) => (etiket ? ok(...a, '#0f172a', 3, 11) : ''); // soru sürümünde ok yok: cevabı ele vermesin
  let b = kure(60, y, '+') + kure(160, y, '+') + o(42, y, 12, y) + o(178, y, 208, y);
  b += kure(260, y, '+') + kure(380, y, '-') + o(278, y, 310, y) + o(362, y, 330, y);
  b += miknatis(490, y, 'S', 'N') + miknatis(610, y, sag[0], sag[1]) + o(488, y, 462, y) + o(692, y, 718, y);
  [220, 430].forEach(x => { b += `<line x1="${x}" y1="18" x2="${x}" y2="${etiket ? 146 : 124}" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 5"/>`; });
  const rom = [[110, 'I'], [320, 'II'], [590, 'III']];
  rom.forEach(([x, r]) => { b += txt(x, 118, r, { size: 22, c: KOYU }); });
  if (etiket) [[110, 'aynı yükler iter'], [320, 'zıt yükler çeker'], [590, 'aynı kutuplar iter']].forEach(([x, t]) => { b += txt(x, 146, t, { size: 18, w: 800, c: MAVI }); });
  return svg(740, etiket ? 160 : 132, w, b);
};

// --- Şekil 4: helyum çekirdeği, elektriksel itme ve güçlü nükleer çekim ---
const nukleon = (x, y, p, r = 22) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${p ? '#dc2626' : '#94a3b8'}" stroke="#fff" stroke-width="2"/>` +
  txt(x, y + r * 0.3, p ? 'p' : 'n', { size: r * 0.85, c: '#fff', halo: false });
const fCekirdek = (w) => {
  const cx = 280, cy = 120;
  let b = `<circle cx="${cx}" cy="${cy}" r="72" fill="none" stroke="${KIRMIZI}" stroke-width="1.8" stroke-dasharray="6 5"/>`;
  b += nukleon(cx - 22, cy - 22, true) + nukleon(cx + 22, cy - 22, false) + nukleon(cx - 22, cy + 22, false) + nukleon(cx + 22, cy + 22, true);
  // elektriksel itme: iki proton birbirinden uzağa (kısa mavi oklar)
  b += ok(cx - 40, cy - 40, cx - 62, cy - 62, MAVI, 3, 10) + ok(cx + 40, cy + 40, cx + 62, cy + 62, MAVI, 3, 10);
  b += txt(cx - 66, cy - 72, 'itme', { size: 19, c: MAVI, a: 'end' }) + txt(cx + 66, cy + 86, 'itme', { size: 19, c: MAVI, a: 'start' });
  // güçlü nükleer çekim: içeri doğru uzun kırmızı oklar
  b += ok(cx - 190, cy, cx - 80, cy, KIRMIZI, 5, 17) + ok(cx + 190, cy, cx + 80, cy, KIRMIZI, 5, 17);
  b += txt(cx - 135, cy - 16, 'güçlü nükleer', { size: 18, c: KIRMIZI }) + txt(cx + 135, cy - 16, 'güçlü nükleer', { size: 18, c: KIRMIZI });
  b += txt(cx - 135, cy + 30, 'çekim', { size: 18, c: KIRMIZI }) + txt(cx + 135, cy + 30, 'çekim', { size: 18, c: KIRMIZI });
  return svg(560, 226, w, b);
};

// --- Şekil 5: menzil (logaritmik ölçek: ardışık iki çentik arası 10 kat) ---
const fMenzil = (w, tam = true) => {
  const X = e => 50 + (e + 20) * 17, ay = tam ? 172 : 86;
  let b = '';
  const satir = tam
    ? [['zayıf', MOR, -18, 'zayıf nükleer ≈ 10' + ust('−18', ' m')], ['guclu', KIRMIZI, -15, 'güçlü nükleer ≈ 10' + ust('−15', ' m')], ['em', MAVI, null, 'elektromanyetik: sınırsız'], ['kc', YESIL, null, 'kütle çekim: sınırsız']]
    : [['guclu', KIRMIZI, -15, 'güçlü nükleer kuvvet: en çok ≈ 10' + ust('−15', ' m')]];
  satir.forEach(([, c, e, lab], i) => {
    const y = 24 + i * 32;
    if (e !== null) {
      b += `<rect x="${X(-20)}" y="${y - 7}" width="${X(e) - X(-20)}" height="14" rx="4" fill="${c}"/>`;
      b += txt(X(e) + 10, y + 6, lab, { size: 17, c, a: 'start' });
    } else {
      b += `<rect x="${X(-20)}" y="${y - 7}" width="${X(10) - X(-20)}" height="14" rx="4" fill="${c}"/>` + ok(X(10), y, X(10) + 26, y, c, 4, 14);
      b += txt(X(-4), y + 6, lab, { size: 16, c: '#fff', halo: false, a: 'start' });
    }
  });
  b += ok(X(-20) - 8, ay, X(10) + 22, ay, '#475569', 1.8, 10);
  for (let e = -20; e <= 10; e++) b += `<line x1="${X(e)}" y1="${ay - (e % 5 ? 4 : 7)}" x2="${X(e)}" y2="${ay + (e % 5 ? 4 : 7)}" stroke="#475569" stroke-width="1.4"/>`;
  for (let e = -20; e <= 10; e += 5) b += txt(X(e), ay + 26, '10' + ust(e < 0 ? '−' + (-e) : e), { size: 14, w: 700, c: '#475569', halo: false });
  const yer = tam ? [[-15, 'çekirdek'], [-10, 'atom'], [0, '1 m'], [7, 'Dünya çapı']] : [[-15, 'çekirdek'], [-10, 'atom']];
  yer.forEach(([e, t]) => { b += `<circle cx="${X(e)}" cy="${ay}" r="4.5" fill="#0f172a"/>` + txt(X(e), ay - 13, t, { size: 13.5, w: 700, c: '#0f172a' }); });
  b += txt(X(10) + 30, ay + 26, 'm', { size: 14, w: 700, c: '#475569', halo: false, a: 'start' });
  return svg(620, ay + 38, w, b);
};

// --- Soru 1 ve mini soru: helyum atomu modeli (ölçekli değil) ---
const fAtom = (w) => {
  const cx = 240, cy = 130;
  let b = `<ellipse cx="${cx}" cy="${cy}" rx="180" ry="86" fill="none" stroke="#94a3b8" stroke-width="1.6"/>`;
  b += nukleon(cx - 16, cy - 16, true, 16) + nukleon(cx + 16, cy - 16, false, 16) + nukleon(cx - 16, cy + 16, false, 16) + nukleon(cx + 16, cy + 16, true, 16);
  [[cx + 180, cy], [cx - 180, cy]].forEach(([x, y]) => { b += `<circle cx="${x}" cy="${y}" r="13" fill="${MAVI}"/>` + txt(x, y + 7, '−', { size: 22, c: '#fff', halo: false }); });
  b += `<line x1="${cx}" y1="${cy - 34}" x2="${cx}" y2="${cy - 66}" stroke="#0f172a" stroke-width="1.6"/>` + txt(cx, cy - 72, 'K', { size: 24, c: '#0f172a', it: true });
  b += `<line x1="${cx + 36}" y1="${cy}" x2="${cx + 166}" y2="${cy}" stroke="#0f172a" stroke-width="1.6" stroke-dasharray="5 4"/>` + txt(cx + 100, cy - 10, 'L', { size: 24, c: '#0f172a', it: true });
  return svg(480, 236, w, b);
};

// --- PDF gövdesi ---
const govde = [
  bolum(1, 'Dört temel kuvvet bir bakışta', `
<p>Evrendeki bütün itme ve çekmeler dört temel kuvvete dayanır. Bir kuvveti tanımak için üç soru sor: <b>neye etki eder, ne kadar güçlüdür, ne kadar uzağa ulaşır?</b></p>
<table class="t"><tr><th>Temel kuvvet</th><th>Neye etki eder?</th><th>Çeker mi, iter mi?</th><th>Menzil</th><th>Şiddet</th></tr>
<tr><td><b style="color:${KIRMIZI}">Güçlü nükleer</b></td><td>Çekirdekteki proton ve nötronlar</td><td>Çekirdeği bir arada tutar</td><td>Çekirdek boyu, $\\approx 10^{-15}$ m</td><td>1. (en güçlü)</td></tr>
<tr><td><b style="color:${MAVI}">Elektromanyetik</b></td><td>Yüklü cisimler, mıknatıslar</td><td>İkisi de</td><td>Sınırsız</td><td>2.</td></tr>
<tr><td><b style="color:${MOR}">Zayıf nükleer</b></td><td>Proton, nötron, elektron gibi parçacıklar</td><td>Parçacığı dönüştürür (beta bozunması)</td><td>$\\approx 10^{-18}$ m (en kısa)</td><td>3.</td></tr>
<tr><td><b style="color:${YESIL}">Kütle çekim</b></td><td>Kütlesi olan her şey</td><td>Yalnız çeker</td><td>Sınırsız</td><td>4. (en zayıf)</td></tr></table>
${sekil(fSira(118), 'Şiddet sırası. Çubuk boyları yalnız sırayı gösterir, gerçek oranları değil.')}`),

  bolum(2, 'Kütle çekim kuvveti', `
<div class="ikili s"><div>${sekil(fDunya(92), 'Boyut oranı doğru; uzaklık kısaltıldı (gerçekte yaklaşık 60 Dünya yarıçapı).')}</div><div>
<p>Kütlesi olan <b>bütün cisimler</b> birbirini çeker. Bu kuvvet hiçbir zaman itmez ve uzaklık ne kadar büyük olursa olsun sıfır olmaz.</p>
<p>Kütleler büyüdükçe artar, cisimler uzaklaştıkça azalır. Elinden düşen kalem, Ay’ın Dünya çevresinde dolanması ve gelgitler kütle çekimin işidir.</p></div></div>
${kutu('ana', 'Ağırlık bir kütle çekim kuvvetidir', 'Ağırlık, Dünya’nın (ya da bulunduğun gök cisminin) seni çektiği kuvvettir; birimi newtondur. <b>Kütle</b> ise madde miktarıdır ve her yerde aynıdır. Ay’a giden bir astronotun kütlesi değişmez, ağırlığı azalır.')}
${kutu('sari', 'En zayıf ama gök cisimlerini o yönetir', 'Gezegenler ve yıldızlar yük bakımından nötrdür; artı ve eksi yüklerin etkileri birbirini götürür. Nükleer kuvvetler bu uzaklıklara ulaşmaz. Geriye hep çeken ve sınırsız menzilli kütle çekim kalır.')}`),

  bolum(3, 'Elektromanyetik kuvvet', `
${sekil(fYuk(128))}
<p>Elektrik yüklü cisimler ve mıknatıslar arasında etki eder. Kütle çekimden farklı olarak <b>hem iter hem çeker</b>. Elektrik ve manyetik etkiler aynı temel kuvvetin iki yüzüdür.</p>
${kutu('ana', 'Günlük hayattaki kuvvetlerin çoğu elektromanyetiktir', '<b>Sürtünme</b>, ipteki gerilme, masanın üstündeki kitabı yukarı itmesi, kasların çekmesi: hepsi atomlar arasındaki elektromanyetik etkileşimden doğar. Bunlar ayrı temel kuvvetler değildir. Atomda elektronları çekirdeğin çevresinde tutan da bu kuvvettir.')}
${kutu('sari', 'Bir sayıyla: iki proton', 'Aynı uzaklıktaki iki proton arasında elektriksel itme, kütle çekimden yaklaşık $10^{36}$ kat büyüktür. Yani 1’in arkasına 36 sıfır.')}`),

  bolum(4, 'Nükleer kuvvetler ve menzil', `
<div class="ikili s"><div>${sekil(fCekirdek(86), 'Helyum çekirdeği. p: proton (+ yüklü), n: nötron (yüksüz).')}</div><div>
<p>Çekirdekteki protonlar aynı yüklüdür, birbirini iter. Çekirdeğin dağılmamasını <b>güçlü nükleer kuvvet</b> sağlar: proton ve nötronları birbirine bağlar ve bu kısa mesafede elektriksel itmeden çok büyüktür.</p>
<p><b>Zayıf nükleer kuvvet</b> çekirdekte bir nötronun protona dönüşmesinden (beta bozunması) sorumludur.</p></div></div>
${sekil(fMenzil(142), 'Logaritmik ölçek: ardışık iki çentik arası 10 kat. Nükleer kuvvetler çekirdeğin dışına taşmaz.')}
${kutu('ana', 'Şiddet ve menzil ayrı özelliklerdir', 'En güçlü kuvvet (güçlü nükleer) çok kısa menzillidir; en zayıf kuvvet (kütle çekim) sınırsız menzillidir. “Kısa menzilli olan zayıftır.” demek yanlıştır.')}`),

  '<div class="sb"></div>' + hatalar([
    ['Sürtünme de temel kuvvetlerden biridir.', 'Sürtünme, yüzeylerdeki atomlar arasındaki elektromanyetik etkileşimden doğar.'],
    ['Kütle çekim en zayıf kuvvet, o yüzden önemsizdir.', 'Gök cisimlerinin hareketini o belirler: hep çeker ve menzili sınırsızdır.'],
    ['Menzili kısa olan kuvvet zayıftır.', 'Güçlü nükleer kuvvet en güçlüdür ama yalnız çekirdek boyunda etkilidir.'],
    ['Elektromanyetik kuvvet yalnız mıknatıslarla ilgilidir.', 'Elektrik yükleri de bu kuvvetle etkileşir; aynı yükler iter, zıt yükler çeker.'],
    ['Ay’da astronotun kütlesi azalır.', 'Kütle değişmez. Azalan ağırlıktır, çünkü Ay’ın çekimi Dünya’nınkinden küçüktür.'],
  ]),

  ornek(1, 'ELEYEREK BUL', `
<p>Üç olayda hangi temel kuvvetin iş başında olduğunu, etkileşen nesneye bakarak bulalım.</p>
<table class="t"><tr><th>Olay</th><th>Etkileşen</th><th>Elenenler</th><th>Kuvvet</th></tr>
<tr><td>Kuru havada kazağını çıkarınca saçların kazağa doğru kalkıyor.</td><td>Sürtünmeyle yüklenmiş saç ve kazak</td><td>Nükleer kuvvetler çekirdeğin dışına çıkmaz; saçın kütle çekimi çok küçük.</td><td><b style="color:${MAVI}">Elektromanyetik</b></td></tr>
<tr><td>Ağaçtan kopan elma yere düşüyor.</td><td>Elma ve Dünya (ikisi de nötr)</td><td>Yük yok; çekirdek ölçeğinde değil.</td><td><b style="color:${YESIL}">Kütle çekim</b></td></tr>
<tr><td>Demir çekirdeğindeki 26 proton birbirini itiyor ama çekirdek dağılmıyor.</td><td>Proton ve nötronlar, çekirdek içinde</td><td>Elektromanyetik kuvvet burada iter, tutamaz.</td><td><b style="color:${KIRMIZI}">Güçlü nükleer</b></td></tr></table>`),

  ornek(2, 'BUZDOLABI MIKNATISI', `
<p>10 g’lık bir mıknatıs buzdolabının kapağında düşmeden duruyor. Onu aşağı çeken, kütlesi yaklaşık $6 \\times 10^{24}$ kg olan Dünya’nın tamamı. Dünya, mıknatıstan yaklaşık $6 \\times 10^{26}$ kat daha kütleli.</p>
<p>Mıknatısa etki eden kuvvetler: Dünya’nın çekimi (<b>kütle çekim</b>), kapağın manyetik çekimi, kapağın mıknatısı dışarı itmesi ve mıknatısı yukarı tutan sürtünme. Son üçü <b>elektromanyetiktir</b>.</p>
<p>Sonuç: Bütün bir gezegenin kütle çekimi, küçük bir buzdolabı mıknatısının elektromanyetik etkisini yenemiyor. Kütle çekimini günlük hayatta güçlü sanmamızın nedeni, Dünya’nın kütlesinin çok büyük olması ve büyük cisimlerin yüksüz olmasıdır: yüksüz cisimlerde elektriksel etkiler birbirini götürür, kütle çekim ise hep toplanır.</p>`),

  `<h2 class="b"><span class="n">?</span>Sorular</h2>`,
  soru(1, { metin: 'Şekilde bir helyum atomunun modeli verilmiştir. K, çekirdekteki bir proton ile bir nötron arasındaki etkileşimi; L, bir elektron ile çekirdek arasındaki etkileşimi göstermektedir.', sekil: sekil(fAtom(78), 'p: proton, n: nötron, −: elektron. Ölçekli değildir.'),
    kok: 'K ve L etkileşimlerinde baskın olan temel kuvvetler sırasıyla hangileridir?', k: 2,
    siklar: ['Güçlü nükleer, kütle çekim', 'Elektromanyetik, güçlü nükleer', 'Güçlü nükleer, elektromanyetik', 'Zayıf nükleer, elektromanyetik', 'Kütle çekim, elektromanyetik'] }),
  soru(2, { metin: 'Doğadaki dört temel kuvvet şiddetlerine göre sıralanmak isteniyor.', kok: 'Büyükten küçüğe sıralama aşağıdakilerden hangisidir?', k: 1,
    siklar: ['Kütle çekim, elektromanyetik, zayıf nükleer, güçlü nükleer', 'Güçlü nükleer, zayıf nükleer, elektromanyetik, kütle çekim', 'Elektromanyetik, güçlü nükleer, kütle çekim, zayıf nükleer', 'Güçlü nükleer, elektromanyetik, zayıf nükleer, kütle çekim', 'Güçlü nükleer, elektromanyetik, kütle çekim, zayıf nükleer'] }),
  soru(3, { metin: 'Kütle çekim kuvveti ile ilgili<br>I. Kütlesi olan bütün cisimler arasında etki eder.<br>II. Cisimler arasındaki uzaklık arttıkça büyüklüğü artar.<br>III. Cisimler arasında itme olarak da ortaya çıkabilir.', kok: 'yargılarından hangileri doğrudur?',
    siklar: ['Yalnız I', 'Yalnız II', 'I ve II', 'I ve III', 'II ve III'] }),
  soru(4, { metin: 'Şekilde I ve II’de yüklü küreler, III’te iki çubuk mıknatıs birbirine yakın tutulmaktadır. Mıknatıslarda harfler kutupları gösterir.', sekil: fYuk(118, false, ['S', 'N']),
    kok: 'Hangilerinde cisimler birbirini iter?', siklar: ['Yalnız I', 'Yalnız II', 'I ve II', 'I ve III', 'II ve III'] }),
  soru(5, { metin: 'Masanın üzerinde yatay olarak itilen bir kitap kayarak yavaşlıyor ve duruyor. Kitabı yavaşlatan sürtünme kuvveti ile masanın kitabı yukarı doğru itmesi inceleniyor.', kok: 'Bu iki kuvvet hangi temel kuvvetin sonucudur?', k: 2,
    siklar: ['Kütle çekim', 'Elektromanyetik', 'Güçlü nükleer', 'Zayıf nükleer', 'Hiçbiri, ikisi de ayrı temel kuvvettir'] }),
  soru(6, { metin: 'Bazı radyoaktif çekirdeklerde bir nötron protona dönüşür ve çekirdekten bir elektron fırlar. Bu olaya beta bozunması denir.', kok: 'Bu dönüşümden sorumlu temel kuvvet ve onun bir özelliği aşağıdakilerden hangisinde doğru verilmiştir?', k: 1,
    siklar: ['Güçlü nükleer kuvvet; menzili sınırsızdır.', 'Elektromanyetik kuvvet; yalnız çeker.', 'Kütle çekim kuvveti; çekirdeği bir arada tutar.', 'Zayıf nükleer kuvvet; dört kuvvetin en zayıfıdır.', 'Zayıf nükleer kuvvet; menzili çekirdek boyundan da kısadır.'] }),
  soru(7, { metin: 'Şekildeki ölçekte ardışık iki çentik arası 10 kattır. Bir atom çekirdeğinin çapı yaklaşık $10^{-15}$ m, bir atomun çapı yaklaşık $10^{-10}$ m’dir.', sekil: fMenzil(120, false),
    kok: 'Atomun çapı çekirdeğin çapının yaklaşık kaç katıdır ve komşu iki atomun çekirdekleri arasında güçlü nükleer kuvvet neden hissedilmez?', k: 1,
    siklar: ['5 katı; güçlü nükleer kuvvet en zayıf kuvvettir.', '100 000 katı; güçlü nükleer kuvvet yalnız çekirdek boyunda etkilidir.', '100 000 katı; güçlü nükleer kuvvet yalnız elektronlara etki eder.', '1000 katı; güçlü nükleer kuvvet yalnız çekirdek boyunda etkilidir.', '100 000 katı; güçlü nükleer kuvvet iten bir kuvvettir.'] }),
  soru(8, { metin: 'Bir öğrenci “Kütle çekim en zayıf temel kuvvet olduğu için Dünya’nın Güneş çevresindeki hareketini başka bir kuvvet belirler.” diyor.', kok: 'Öğrencinin yanıldığını gösteren en uygun açıklama aşağıdakilerden hangisidir?', k: 1,
    siklar: ['Kütle çekim aslında en güçlü temel kuvvettir.', 'Güneş ile Dünya arasında yalnız zayıf nükleer kuvvet vardır.', 'Dünya ile Güneş yük bakımından nötrdür ve nükleer kuvvetler bu uzaklığa ulaşmaz; geriye kütle çekim kalır.', 'Kütle çekimin menzili çok kısadır, bu yüzden yalnız yakın cisimleri etkiler.', 'Elektromanyetik kuvvet uzay boşluğunda etki etmez.'] }),
  soru(9, { metin: 'Kütlesi 60 kg olan bir astronot Dünya’dan Ay’a gidiyor.', kok: 'Astronotun Ay’daki kütlesi ve ağırlığı için aşağıdakilerden hangisi doğrudur?', k: 1,
    siklar: ['Kütlesi 60 kg’dır; ağırlığı Dünya’dakinden küçüktür.', 'Kütlesi azalır; ağırlığı değişmez.', 'Kütlesi de ağırlığı da değişmez.', 'Kütlesi 10 kg olur; ağırlığı azalır.', 'Kütlesi 60 kg’dır; ağırlığı sıfır olur.'] }),
  soru(10, { metin: '<b>Açık uçlu.</b> Elif bir gün içinde şu olayları not ediyor:<br>I. Kuru havada plastik tarakla saçını taradıktan sonra tarak küçük kâğıt parçalarını çekiyor.<br>II. Elinden kayan telefonu yere düşüyor.<br>III. Radyoaktif bir maddede bazı nötronlar protona dönüşüyor.<br>IV. Kuru zeminde yürürken ayakkabısı kaymıyor.',
    kok: 'a) Her olayda iş başında olan temel kuvveti yazınız.<br>b) Bu kuvvetlerden menzili en kısa olan hangisidir?<br>c) Elif “IV. olaydaki sürtünme kütle çekimden kaynaklanır.” diyor. Bu yargıyı düzeltiniz.' }),

  cevaplar([
    ['C', 'K: Nötron yüksüzdür, proton ile nötronu çekirdekte bağlayan güçlü nükleer kuvvettir. L: Elektron eksi, çekirdek artı yüklüdür; elektronu çekirdeğin çevresinde tutan elektromanyetik kuvvettir. Nükleer kuvvetler elektronun bulunduğu uzaklığa ulaşmaz.'],
    ['D', 'Güçlü nükleer > elektromanyetik > zayıf nükleer > kütle çekim. Kütle çekim en zayıftır.'],
    ['A', 'I doğru. II yanlış: uzaklık arttıkça kütle çekim azalır. III yanlış: kütle çekim yalnız çeker.'],
    ['A', 'I: aynı yükler iter. II: zıt yükler çeker. III: soldaki mıknatısın N kutbu sağdakinin S kutbuna bakıyor; zıt kutuplar çeker. Yalnız I’de itme var. (Konu özetindeki şekilde III’te N kutupları karşı karşıyaydı; burada değil, dikkat.)'],
    ['B', 'İkisi de yüzeylerdeki atomlar arasındaki elektromanyetik etkileşimden doğar. Sürtünme ve temas kuvvetleri ayrı temel kuvvetler değildir.'],
    ['E', 'Nötronun protona dönüşmesi zayıf nükleer kuvvetle olur; menzili $\\approx 10^{-18}$ m, çekirdekten de kısadır. D yanlış: en zayıf kuvvet kütle çekimdir. A, B, C’deki özellikler yanlış.'],
    ['B', 'Çekirdekten atoma 5 çentik: $10^{-10} / 10^{-15} = 10^{5} = 100\\,000$ kat. Güçlü nükleer kuvvet yalnız çekirdek boyunda etkilidir; komşu çekirdekler bundan çok uzaktadır.'],
    ['C', 'Büyük cisimler nötr olduğu için elektromanyetik etkiler birbirini götürür, nükleer kuvvetler o uzaklığa ulaşmaz. Hep çeken ve sınırsız menzilli kütle çekim baskın olur.'],
    ['A', 'Kütle madde miktarıdır, yerden yere değişmez: 60 kg. Ağırlık, Ay’ın astronotu çektiği kuvvettir; Ay’ın çekimi Dünya’nınkinden küçük olduğu için ağırlık azalır ama sıfır olmaz.'],
    ['–', 'a) I: elektromanyetik (taranan tarak yüklenir). II: kütle çekim. III: zayıf nükleer (nötron protona dönüşüyor). IV: elektromanyetik. b) Zayıf nükleer kuvvet ($\\approx 10^{-18}$ m). c) Sürtünme, ayakkabı ve zemin yüzeylerindeki atomlar arasındaki elektromanyetik etkileşimden doğar. Kütle çekim (ağırlık) ayakkabıyı zemine bastırır ve böylece sürtünmenin büyüklüğünü etkiler, ama sürtünmenin kaynağı değildir; sürtünmenin kendisi elektromanyetik kökenlidir.'],
  ]),
  sonraki('Hareket kavramları: konum, yer değiştirme ve yol'),
].join('\n');

// --- Instagram slaytları (kapak ve son CTA otomatik) ---
const slaytlar = [
  { pill: 'DÖRT KUVVET', h: 'Her itme ve çekme <em>4 kuvvetten</em> biri', svg: fSira(), alt: 'Çubuklar yalnız sırayı gösterir.', bd: 'Hepsini üç soruyla tanı: <b>neye etki eder, ne kadar güçlü, ne kadar uzağa ulaşır?</b>' },
  { pill: 'KÜTLE ÇEKİM', h: 'En zayıf ama <em>en uzağa</em> ulaşan', svg: fDunya(), bd: 'Kütlesi olan her şey birbirini <b>çeker</b>, hiç itmez. Menzili sınırsız. Ağırlık da bir kütle çekim kuvvetidir.' },
  { pill: 'ELEKTROMANYETİK', h: 'Aynılar <em>iter</em>, zıtlar <em>çeker</em>', svg: fYuk(), bd: 'Yükler ve mıknatıslar. <b>Sürtünme</b>, ipteki gerilme, masanın itmesi de bu kuvvetten doğar.' },
  { pill: 'ÇEKİRDEK', h: 'Protonlar birbirini iter, çekirdek <em>neden dağılmaz?</em>', svg: fCekirdek(), bd: '<b>Güçlü nükleer kuvvet</b> proton ve nötronları bağlar. Bu mesafede elektriksel itmeden çok büyüktür.' },
  { pill: 'MENZİL', h: 'En güçlü olan <em>en uzağa</em> ulaşmaz', svg: fMenzil(), bd: 'Nükleer kuvvetler çekirdeğin dışına taşmaz. <b>Şiddet ve menzil ayrı özelliklerdir.</b>' },
  { pill: 'DİKKAT', h: 'En sık 3 <em>hata</em>', lst: ['<span class="x">✗</span> Sürtünme bir temel kuvvettir. <span class="v">✓</span> Elektromanyetik kuvvetten doğar.', '<span class="x">✗</span> Kısa menzilli olan zayıftır. <span class="v">✓</span> Güçlü nükleer en kısa menzillilerden, ama en güçlüsü.', '<span class="x">✗</span> Kütle çekim en zayıf, önemsizdir. <span class="v">✓</span> Gezegenleri ve yıldızları o yönetir.'] },
  { pill: 'SIRA SENDE', h: 'K ve L’de hangi <em>kuvvet</em>?', svg: fAtom(), bd: '<b>K:</b> çekirdekte proton ile nötron. &nbsp;<b>L:</b> elektron ile çekirdek.', bant: ['Cevabını yorumlara yaz 👇', 'Çözüm PDF’te'] },
  { pill: 'GÜNLÜK HAYATTA', h: 'Buzdolabı mıknatısı <em>Dünya’yı yeniyor</em>', lst: ['<b>10 g</b>’lık mıknatısı aşağı çeken: kütlesi $6 \\times 10^{24}$ kg olan Dünya’nın tamamı.', 'Yine de düşmüyor: manyetik çekim ve sürtünme onu tutuyor. İkisi de <b>elektromanyetik</b>.', 'Kütle çekimi güçlü sanmamızın nedeni Dünya’nın dev kütlesi.'] },
];

module.exports = {
  sinif: 9, no: 5, gun: 'Pazartesi',
  slug: '9-fizik-notlari-5-dogadaki-temel-kuvvetler',
  konuKisa: 'Doğadaki temel kuvvetler',
  pdfBaslik: 'Doğadaki Temel Kuvvetler',
  baslik: 'Doğadaki Temel Kuvvetler: Kütle Çekim, Elektromanyetik, Güçlü ve Zayıf Nükleer',
  alt: 'Dört temel kuvveti neye etki ettikleri, şiddetleri ve menzilleriyle karşılaştır; bir olayda hangi kuvvetin iş başında olduğunu bul. Konu özeti, sık yapılan 5 hata, 2 çözümlü örnek, 10 soru ve çözümleri.',
  slaytBaslik: 'Doğadaki <span style="color:#22b8cf">4 temel</span> kuvvet',
  slaytAlt: 'Kütle çekim, elektromanyetik, güçlü ve zayıf nükleer: şiddet ve menzil.',
  promoKonu: 'Doğadaki temel kuvvetler',
  pdfOzet: 'Özet, 5 sık hata, 2 çözümlü örnek, <b>10 soru ve çözümleri.</b>',
  govde, slaytlar,
  aciklama: `
Sürtünme kuvveti, doğadaki 4 temel kuvvetten biri mi? 🤔 Kaydır, 30 saniyede öğren.

Kaydırınca: dört temel kuvvetin şiddet sırası, kütle çekim, elektromanyetik kuvvet, çekirdeği bir arada tutan güçlü nükleer kuvvet, menzil karşılaştırması, en sık 3 hata ve bir mini soru.

Notun tamamı ücretsiz PDF: özet, 5 sık hata, 2 çözümlü örnek, 10 soru ve çözümleri.
1) Takip et
2) Profildeki linke dokun
3) 9. sınıf bölümünden notu indir (üyelik yok)

7. slayttaki sorunun cevabını yorumlara yaz 👇
Her Pazartesi 9. sınıf için yeni not.

#9sınıf #9sınıffizik #maarifmodeli #fizik #fiziknotları #temelkuvvetler #kütleçekim #elektromanyetik #benfizikyapamiyorum`,
  ilkYorum: '📌 PDF profildeki linkte: benfizikyapamiyorum.com/ucretsiz/pdf · 7. slaytın cevabı PDF’in çözüm sayfasında (1. soru). Gelecek hafta: konum, yer değiştirme ve yol.',
  hub: {
    etiket: '9. SINIF · MAARİF MODELİ · NOT #5',
    baslik: 'Doğadaki temel kuvvetler',
    aciklama: 'Kütle çekim, elektromanyetik, güçlü ve zayıf nükleer kuvvet: şiddet, menzil ve günlük hayattan örnekler. Sık yapılan 5 hata, 2 çözümlü örnek, 10 soru ve çözümleri.',
    takvimLink: 'Not #5 · Temel kuvvetler ↓',
    tarih: '2026-12-07',
    devam: { href: '/9-sinif-fizik-paketi.html', img: '/img/fizik9/set.webp', lab: 'not9_yap', b: 'Devamı: Yapabilirim 9 · Kuvvet ve hareket', span: 'Konu notu, kavram kartları, yeni nesil sorular, adım adım çözümler', em: '₺599 →' },
  },
};
