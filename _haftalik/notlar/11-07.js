// 11. sınıf · Not #7 · Limit hız · FİZ.11.1.8 (limit hızı etkileyen değişkenler, veri yorumlama)
// Kapsam: düşen cisme etki eden ağırlık ve hava direnci, ivmenin azalması, limit hız, F_d = k·A·v² modeli,
// v_L = √(mg / kA), değişkenlerin etkisi, paraşütçünün hız-zaman grafiği (yorum). Düzgün çembersel hareket bu notta YOK.
// Sayılar: kütle, kuvvet ve hızlar tam sayı. Ara hızlarda ivme tam sayı çıkmadığı için yalnız kuvvetler hesaplatılır.
const { txt, ok, bolum, kutu, sekil, hatalar, ornek, soru, cevaplar, sonraki } = require('../lib');
const { grafik } = require('./grafik');

const MAVI = '#2563eb', TURUNCU = '#ea580c', YESIL = '#0f766e', MOR = '#7c3aed', PEMBE = '#be185d', GRI = '#64748b', KOYU = '#1d2b53';
const svg = (b, w, h, mm) => `<svg class="sk" viewBox="0 0 ${w} ${h}" style="width:${mm}mm;max-width:100%">${b}</svg>`;
const sub = (a, b) => `${a}<tspan dy="4" font-size="75%">${b}</tspan><tspan dy="-4"> </tspan>`;

// Paraşütçü simgesi (kapalı paraşüt): gövde dairesi, merkez (cx, cy)
const adam = (cx, cy, c = MOR) => `<circle cx="${cx}" cy="${cy}" r="17" fill="#f1ecfd" stroke="${c}" stroke-width="2.4"/>` +
  `<circle cx="${cx}" cy="${cy}" r="3.6" fill="${KOYU}"/>`;

// 1) Üç an: 80 kg paraşütçü, G = 800 N. F_d: 0, 200 N (v = 20 m/s), 800 N (v = 40 m/s). Ölçek 0,11 px/N.
const fAnlar = (mm = 150) => {
  const k = 0.11, cy = 150;
  const P = [
    { x: 95, fd: 0, v: 'v = 0', a: 'a = g = 10 m/s²', bas: '1. Bırakıldığı an' },
    { x: 305, fd: 200, v: 'v = 20 m/s', a: 'bileşke 600 N, a azalıyor', bas: '2. Hızlanırken' },
    { x: 515, fd: 800, v: 'v = 40 m/s', a: 'bileşke 0, a = 0', bas: '3. Limit hız' },
  ];
  let b = '';
  P.forEach((p, i) => {
    b += txt(p.x, 22, p.bas, { size: 15.5, c: KOYU });
    b += adam(p.x, cy);
    b += ok(p.x, cy + 17, p.x, cy + 17 + 800 * k, TURUNCU, 3.4, 12) + txt(p.x + 10, cy + 17 + 800 * k - 6, 'G = 800 N', { a: 'start', size: 14, c: TURUNCU });
    if (p.fd) b += ok(p.x, cy - 17, p.x, cy - 17 - p.fd * k, MAVI, 3.4, 12) + txt(p.x + 10, cy - 17 - Math.min(p.fd * k, 50) + 14, `${sub('F', 'd')}= ${p.fd} N`, { a: 'start', size: 14, c: MAVI });
    else b += txt(p.x + 10, cy - 30, `${sub('F', 'd')}= 0`, { a: 'start', size: 14, c: MAVI });
    b += txt(p.x, 282, p.v, { size: 14, c: YESIL });
    b += txt(p.x, 302, p.a, { size: 13, w: 700, c: '#334155' });
    if (i < 2) b += `<line x1="${p.x + 105}" y1="40" x2="${p.x + 105}" y2="308" stroke="#e2e8f0" stroke-width="1.5"/>`;
  });
  return svg(b, 620, 314, mm);
};

// 2) Paraşütçünün hız-zaman grafiği: K→L hızlanma (limit 40), L-M sabit, M'de paraşüt açılır, N'de 5 m/s, N-P sabit.
const egri = (t0, t1, v0, v1, n = 14, tau = 0.28) => Array.from({ length: n + 1 }, (_, i) => {
  const u = i / n, s = (1 - Math.exp(-u / tau)) / (1 - Math.exp(-1 / tau));
  return [t0 + (t1 - t0) * u, +(v0 + (v1 - v0) * s).toFixed(3)];
});
const vtPts = [...egri(0, 12, 0, 40), [20, 40], ...egri(20, 25, 40, 5, 10, 0.22), [36, 5]];
const fVt = (mm = 92, harf = true) => {
  const g = grafik({ tmax: 38, ymax: 44, dt: 100, dy: 100, sx: 9, sy: 4.6, xlab: 't', ylab: 'v', width: mm,
    cizgi: [{ pts: vtPts, c: MOR, w: 3.4 }],
  });
  if (!harf) return g;
  const L = 52, T = 26, X = t => L + t * 9, Y = y => T + (44 - y) * 4.6;
  const nok = [['K', 0, 0, -10, -8], ['L', 12, 40, 0, -10], ['M', 20, 40, 2, -10], ['N', 25, 5, 0, -10], ['P', 36, 5, 0, -10]];
  let e = nok.map(([s, t, v, dx, dy]) => `<circle cx="${X(t)}" cy="${Y(v)}" r="4" fill="${KOYU}"/>` + txt(X(t) + dx, Y(v) + dy, s, { size: 16, c: KOYU })).join('');
  e += `<line x1="${X(20)}" y1="${Y(40)}" x2="${X(20)}" y2="${Y(0)}" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 4"/>`;
  e += txt(X(20) + 6, Y(22), 'paraşüt açılıyor', { size: 12.5, w: 700, c: GRI, a: 'start' });
  return g.replace('</svg>', e + '</svg>');
};

// 3) Soru 6: aşağı doğru hareket eden paraşütçü, G = 800 N, F_d = 1200 N. Ölçek 0,09 px/N.
const fS6 = (mm = 46) => {
  const k = 0.09, cx = 110, cy = 150;
  let b = `<path d="M ${cx - 62} ${cy - 118} Q ${cx} ${cy - 160} ${cx + 62} ${cy - 118} Z" fill="#fde2d4" stroke="${TURUNCU}" stroke-width="2.2"/>`;
  b += `<line x1="${cx - 60}" y1="${cy - 118}" x2="${cx - 8}" y2="${cy - 17}" stroke="#94a3b8" stroke-width="1.3"/><line x1="${cx + 60}" y1="${cy - 118}" x2="${cx + 8}" y2="${cy - 17}" stroke="#94a3b8" stroke-width="1.3"/>`;
  b += adam(cx, cy);
  b += ok(cx + 26, cy - 10, cx + 26, cy - 10 - 1200 * k, MAVI, 3.4, 12) + txt(cx + 72, cy - 10 - 1200 * k + 40, `${sub('F', 'd')}= 1200 N`, { a: 'start', size: 14, c: MAVI });
  b += ok(cx, cy + 17, cx, cy + 17 + 800 * k, TURUNCU, 3.4, 12) + txt(cx + 10, cy + 17 + 800 * k - 6, 'G = 800 N', { a: 'start', size: 14, c: TURUNCU });
  b += ok(cx - 46, cy - 20, cx - 46, cy + 30, GRI, 2.4, 10, '5 4') + txt(cx - 52, cy + 10, 'hareket', { a: 'end', size: 12.5, w: 700, c: GRI });
  return svg(b, 290, 270, mm);
};

// 4) Soru 10: 90 kg cisim, iki kuvvet (değersiz)
const fS10 = (mm = 34) => {
  const cx = 70, cy = 110;
  let b = adam(cx, cy, PEMBE);
  b += ok(cx, cy - 17, cx, cy - 75, MAVI, 3.4, 12) + txt(cx + 10, cy - 52, `${sub('F', 'd')}`, { a: 'start', size: 15, c: MAVI });
  b += ok(cx, cy + 17, cx, cy + 90, TURUNCU, 3.4, 12) + txt(cx + 10, cy + 70, 'G', { a: 'start', size: 15, c: TURUNCU });
  b += txt(cx, 20, 'm = 90 kg', { size: 14, c: KOYU });
  return svg(b, 160, 214, mm);
};

// --- PDF gövdesi ---
const govde = [
  bolum(1, 'Düşen cisme etki eden kuvvetler', `
<p>Havada düşen bir cisme iki kuvvet etki eder: aşağı doğru <b>ağırlık</b> ($G = mg$) ve harekete zıt, yukarı doğru <b>hava direnci</b> ($F_d$). Hava direnci hızla birlikte büyür. Örnek: donanımıyla 80 kg olan bir paraşütçü, paraşütünü açmadan düşüyor.</p>
${sekil(fAnlar(150), 'Okların boyu kuvvetle orantılı. Ağırlık hiç değişmez, değişen hava direncidir.')}
<table class="t"><tr><th>An</th><th>Hava direnci</th><th>Bileşke kuvvet</th><th>İvme</th><th>Hız</th></tr>
<tr><td>Bırakıldığı an</td><td>0</td><td>800 N, aşağı</td><td>$g = 10$ m/s²</td><td>artıyor</td></tr>
<tr><td>Hızlanırken</td><td>büyüyor</td><td>küçülüyor</td><td>azalıyor</td><td>artıyor (yavaş yavaş)</td></tr>
<tr><td>Limit hızda</td><td>$F_d = G = 800$ N</td><td>0</td><td>0</td><td>sabit</td></tr></table>
${kutu('ana', 'Limit hız', 'Hava direncinin ağırlığa eşit olduğu andan sonra cismin ulaştığı sabit hıza <b>limit hız</b> denir. Bileşke kuvvet sıfır olduğu için Newton’ın I. yasasına göre cisim <b>sabit hızla düşmeye devam eder</b>, durmaz.')}`),

  bolum(2, 'Limit hızın matematiksel modeli', `
<div class="ikili">
${kutu('ana', 'Hava direnci', '$F_d = k \\cdot A \\cdot v^2$. Burada $k$ ortamın sürtünme katsayısı, $A$ cismin harekete dik en büyük kesit alanı, $v$ hızın büyüklüğüdür. Hız 2 katına çıkarsa direnç <b>4 katına</b> çıkar.')}
${kutu('ana', 'Limit hızda denge', '$mg = k A v_L^2$, buradan $v_L = \\sqrt{\\dfrac{m g}{k A}}$. Paraşütçü: limit hızı 40 m/s ise 20 m/s’de direnç $800 \\cdot \\left(\\tfrac{20}{40}\\right)^2 = 200$ N olur.')}
</div>
<table class="t"><tr><th>Değişken artarsa</th><th>Limit hız</th><th>Neden?</th></tr>
<tr><td>Kütle $m$</td><td>artar</td><td>Daha büyük ağırlığı dengelemek için daha büyük direnç, yani daha büyük hız gerekir.</td></tr>
<tr><td>Çekim ivmesi $g$</td><td>artar</td><td>Ağırlık büyür.</td></tr>
<tr><td>Kesit alanı $A$</td><td>azalır</td><td>Aynı hızda direnç büyür, denge daha küçük hızda kurulur.</td></tr>
<tr><td>Sürtünme katsayısı $k$</td><td>azalır</td><td>Ortam (hava, su) ve cismin biçimi direnci büyütür.</td></tr></table>
${kutu('sari', 'Karekök ilişkisi', '$v_L$, $m$ ile doğru orantılı değildir; $\\sqrt{m}$ ile orantılıdır. Kütle 4 katına çıkarsa limit hız 2 katına, kesit alanı 4 katına çıkarsa limit hız yarıya iner.')}`),

  bolum(3, 'Paraşütçünün hız-zaman grafiği', `
<div class="ikili s"><div>${sekil(fVt(84), 'Yukarıdan aşağı yön artı; ölçek yalnız biçimi gösterir.')}</div>
<table class="t"><tr><th>Aralık</th><th>Ne oluyor?</th></tr>
<tr><td>K–L</td><td>Hız artıyor, eğim azalıyor: ivme azalıyor ama $F_d \\lt G$ olduğu için hızlanma sürüyor.</td></tr>
<tr><td>L–M</td><td>Paraşüt kapalıyken limit hız (40 m/s). $F_d = G$.</td></tr>
<tr><td>M–N</td><td>Paraşüt açıldı: $F_d \\gt G$, bileşke <b>yukarı</b>. Paraşütçü aşağı inerken yavaşlıyor.</td></tr>
<tr><td>N–P</td><td>Yeni limit hız (5 m/s). Yine $F_d = G$.</td></tr></table></div>
${kutu('ana', 'İki limit hızda direnç aynı', 'L–M ve N–P aralıklarında hava direnci ağırlığa, yani 800 N’a eşittir. Paraşüt, direnci değil, bu direncin oluştuğu <b>hızı</b> değiştirir: $kA$ büyüdüğü için 800 N’luk direnç artık 5 m/s’de oluşur.')}`),

  hatalar([
    ['Limit hıza ulaşan cisim durur.', 'Durmaz. İvmesi sıfır olur, sabit hızla düşmeye devam eder.'],
    ['Limit hızda cisme hiç kuvvet etki etmez.', 'Ağırlık da hava direnci de vardır. Eşit ve zıt oldukları için bileşke sıfırdır.'],
    ['Paraşüt açılınca paraşütçü yukarı çıkar.', 'Bileşke kuvvet yukarı döner ama hız hâlâ aşağı yönlüdür. Paraşütçü aşağı inerken yavaşlar.'],
    ['Kütle 2 katına çıkarsa limit hız da 2 katına çıkar.', '$v_L \\propto \\sqrt{m}$. Limit hızı 2 katına çıkarmak için kütle 4 katına çıkmalıdır.'],
    ['Paraşüt açıkken limit hızdaki direnç, kapalıyken olandan büyüktür.', 'İki limit hızda da $F_d = G$. Değişen, dengenin kurulduğu hızdır.'],
  ]),

  ornek(1, 'YÜK PARAŞÜTÜ', `
<p>Bir yardım kolisi paraşütle bırakılıyor. 50 kg’lık koli bu paraşütle 6 m/s limit hıza ulaşıyor.</p>
<p><b>a) Aynı paraşüte 200 kg’lık koli bağlanırsa:</b> kütle 4 katı. $v_L \\propto \\sqrt{m}$: $6 \\cdot \\sqrt{4} = 12$ m/s.</p>
<p><b>b) 200 kg’lık koli, kesit alanı 4 katı olan paraşütle bırakılırsa:</b> $v_L \\propto \\sqrt{m / A}$, oran değişmez: <b>6 m/s</b>. Ağır yük için daha büyük paraşüt gerekir.</p>`),

  ornek(2, 'YAĞMUR DAMLASI', `
<p>Yerden 500 m yükseklikteki alçak bir buluttan düşen damlayı düşünelim (g = 10 m/s²).</p>
<p><b>Hava direnci olmasaydı:</b> $v^2 = 2 g h = 2 \\cdot 10 \\cdot 500 = 10\\,000$, yani $v = 100$ m/s (saatte 360 km). Böyle bir yağmur cilt yaralardı.</p>
<p><b>Gerçekte:</b> damla birkaç saniyede limit hıza ulaşır. İri bir damla yere yaklaşık 9 m/s, çisenti damlası 1 m/s’den yavaş düşer. İri damlanın kütlesi daha büyük olduğu için limit hızı da büyüktür.</p>`),

  `<h2 class="b"><span class="n">?</span>Sorular</h2>`,
  soru(1, { metin: 'Uçaktan atlayan bir paraşütçünün hız-zaman grafiği şekildeki gibidir. Paraşüt M anında açılıyor.', sekil: fVt(80),
    kok: 'Hangi aralıklarda paraşütçüye etki eden hava direnci ağırlığına eşittir?', siklar: ['Yalnız L–M', 'Yalnız N–P', 'L–M ve N–P', 'K–L ve M–N', 'K–L ve L–M'] }),
  soru(2, { metin: 'Donanımıyla 80 kg olan bir paraşütçünün paraşütü kapalıyken limit hızı 40 m/s’dir. Hava direnci $F_d = k A v^2$ modeline uyuyor (g = 10 m/s²).', kok: 'Paraşütçünün hızı 20 m/s iken ona etki eden hava direnci kaç N’dur?',
    siklar: ['100', '200', '400', '600', '800'] }),
  soru(3, { metin: 'Bir yük, paraşütle düşerken limit hıza ulaşıyor. Aynı paraşüte bağlanan yükün kütlesi 9 katına çıkarılıyor.', kok: 'Limit hız kaç katına çıkar?',
    siklar: ['$\\tfrac{1}{3}$', '3', '9', '18', '81'] }),
  soru(4, { metin: 'Hava direncinin ihmal edilmediği bir ortamda yüksekten bırakılan cisim için şu yargılar veriliyor:<br>I. Limit hızla düşerken cisme etki eden bileşke kuvvet sıfırdır.<br>II. Limit hıza ulaşana kadar cismin ivmesi artar.<br>III. Limit hızla düşerken hava direnci cismin ağırlığına eşittir.', kok: 'Yargılarından hangileri doğrudur?',
    siklar: ['Yalnız I', 'Yalnız III', 'I ve III', 'II ve III', 'I, II ve III'] }),
  soru(5, { metin: 'Aynı ortamda ve aynı biçimdeki K, L ve M cisimlerinin kütleleri ve harekete dik kesit alanları tabloda verilmiştir.<table class="t" style="width:62%;margin:6px 0"><tr><th>Cisim</th><th>Kütle</th><th>Kesit alanı</th></tr><tr><td>K</td><td>$m$</td><td>$A$</td></tr><tr><td>L</td><td>$2m$</td><td>$2A$</td></tr><tr><td>M</td><td>$4m$</td><td>$A$</td></tr></table>', kok: 'Cisimlerin limit hızları $v_K$, $v_L$ ve $v_M$ arasındaki ilişki nedir?',
    siklar: ['$v_K = v_L = v_M$', '$v_M > v_K = v_L$', '$v_M > v_L > v_K$', '$v_K = v_L > v_M$', '$v_L > v_M > v_K$'] }),
  soru(6, { metin: 'Aşağı doğru hareket eden bir paraşütçüye bir anda etki eden kuvvetler şekilde verilmiştir.', sekil: fS6(52),
    kok: 'Bu anda paraşütçü için aşağıdakilerden hangisi doğrudur?', k: 2,
    siklar: ['Yukarı doğru çıkıyor.', 'Sabit hızla düşüyor.', 'Hızlanarak düşüyor.', 'Yavaşlayarak düşüyor.', 'Durmuş, hareketsiz.'] }),
  soru(7, { metin: 'Kütlesi 20 kg olan bir cisim için hava direnci $F_d = k A v^2$ bağıntısında $k \\cdot A = 2$ kg/m’dir (g = 10 m/s²).', kok: 'Cismin limit hızı kaç m/s’dir?',
    siklar: ['5', '10', '20', '40', '100'] }),
  soru(8, { metin: 'Bir paraşütçü önce paraşütü kapalıyken, sonra paraşütü açıkken limit hıza ulaşıyor.', kok: 'İki limit hız durumunda paraşütçüye etki eden hava direnci için ne söylenebilir?', k: 2,
    siklar: ['Paraşüt açıkken daha büyüktür.', 'Paraşüt kapalıyken daha büyüktür.', 'İkisinde de ağırlığa eşittir.', 'Paraşüt açıkken sıfırdır.', 'Karşılaştırmak için hız gerekir.'] }),
  soru(9, { metin: 'Bir paraşütçünün limit hızı paraşüt kapalıyken 40 m/s, paraşüt açılınca 5 m/s oluyor. Ortam ve paraşütçünün kütlesi değişmiyor.', kok: 'Paraşüt açılınca $k \\cdot A$ çarpımı kaç katına çıkmıştır?',
    siklar: ['8', '16', '35', '64', '80'] }),
  soru(10, { metin: '<b>Açık uçlu.</b> Kütlesi 90 kg olan bir paraşütçü paraşütü kapalıyken düşüyor. Hava direnci için $k \\cdot A = 1$ kg/m’dir (g = 10 m/s²).', sekil: fS10(30),
    kok: 'a) Paraşütçünün limit hızını bulunuz.<br>b) Hızı 15 m/s iken hava direncini ve bileşke kuvveti (büyüklük ve yön) bulunuz.<br>c) Paraşüt açılınca $k \\cdot A = 36$ kg/m oluyor. Yeni limit hızı bulunuz ve bu limit hızdaki hava direncini yazınız.' }),

  cevaplar([
    ['C', 'Hızın sabit olduğu aralıklarda ivme ve bileşke kuvvet sıfırdır: L–M (paraşüt kapalı) ve N–P (paraşüt açık). K–L’de $F_d \\lt G$, M–N’de $F_d \\gt G$.'],
    ['B', 'Limit hızda $F_d = G = 800$ N. $F_d \\propto v^2$: hız yarıya inince direnç dörtte birine iner, $800 / 4 = 200$ N.'],
    ['B', '$v_L = \\sqrt{mg / kA}$, $v_L \\propto \\sqrt{m}$. $\\sqrt{9} = 3$ katına çıkar.'],
    ['C', 'I doğru: hız sabit. II yanlış: hız arttıkça direnç büyür, bileşke ve ivme azalır. III doğru.'],
    ['B', '$v_L \\propto \\sqrt{m / A}$. K: $\\sqrt{1}$, L: $\\sqrt{2/2} = 1$, M: $\\sqrt{4} = 2$. Yani $v_M > v_K = v_L$.'],
    ['D', 'Bileşke $1200 - 800 = 400$ N yukarı. Hareket aşağı yönlü, bileşke harekete zıt: paraşütçü yavaşlayarak düşer.'],
    ['B', '$mg = kAv_L^2$: $200 = 2 \\cdot v_L^2$, $v_L^2 = 100$, $v_L = 10$ m/s.'],
    ['C', 'Her iki limit hızda bileşke sıfırdır, $F_d = G$. Direnç aynı, dengenin kurulduğu hız farklıdır.'],
    ['D', '$kA = mg / v_L^2$, $kA \\propto 1 / v_L^2$. Hız $40 / 5 = 8$ kat küçüldü, $kA$ çarpımı $8^2 = 64$ katına çıktı.'],
    ['–', 'a) $mg = kAv_L^2$: $900 = 1 \\cdot v_L^2$, $v_L = 30$ m/s. b) $F_d = 1 \\cdot 15^2 = 225$ N. Bileşke $900 - 225 = 675$ N, aşağı. c) $900 = 36 \\cdot v_L^2$ ise $v_L^2 = 25$ ve $v_L = 5$ m/s. Bu limit hızda da hava direnci ağırlığa eşittir: 900 N.'],
  ]),
  sonraki('Düzgün çembersel hareket: yörünge ve hız vektörleri'),
].join('\n');

// --- Instagram slaytları (kapak ve son CTA otomatik) ---
const slaytlar = [
  { pill: 'ÜÇ AN', h: 'Düşerken hız neden <em>sonsuza kadar</em> artmıyor?', svg: fAnlar(), bd: 'Ağırlık hep <b>800 N</b>. Hava direnci hızla büyür: 0, 200 N, sonunda <b>800 N</b>. Eşitlendiğinde bileşke sıfır.' },
  { pill: 'LİMİT HIZ', h: 'Durmaz, <em>sabit hızla</em> düşer', lst: ['Hava direnci = ağırlık → bileşke kuvvet <b>0</b>.', 'İvme <b>0</b>, hız sabit: buna <b>limit hız</b> denir.', 'Newton’ın I. yasası: cisim düşmeye <b>devam eder</b>.'] },
  { pill: 'MODEL', h: '$F_d = k A v^2$', lst: ['$k$: ortamın sürtünme katsayısı, $A$: kesit alanı.', 'Hız 2 katı → direnç <b>4 katı</b>.', 'Limit hızda: $mg = kAv_L^2$ → $v_L = \\sqrt{\\dfrac{mg}{kA}}$'] },
  { pill: 'NEYE BAĞLI?', h: 'Limit hızı ne <em>büyütür</em>, ne <em>küçültür</em>?', lst: ['<span class="v">▲</span> Kütle, çekim ivmesi artarsa <b>artar</b>.', '<span class="x">▼</span> Kesit alanı, sürtünme katsayısı artarsa <b>azalır</b>.', 'Kütle 4 katı → limit hız <b>2 katı</b> (karekök!).'] },
  { pill: 'GRAFİK', h: 'Paraşüt açılınca <em>ne olur?</em>', svg: fVt(), bd: '<b>L–M:</b> 40 m/s limit hız. <b>M–N:</b> direnç ağırlıktan büyük, paraşütçü <b>aşağı inerken yavaşlar</b>. <b>N–P:</b> yeni limit hız 5 m/s.' },
  { pill: 'DİKKAT', h: 'En sık <em>3 hata</em>', lst: ['<span class="x">✗</span> Limit hızda cisim durur.<br><span class="v">✓</span> Sabit hızla düşmeye devam eder.', '<span class="x">✗</span> Paraşüt açılınca yukarı çıkar.<br><span class="v">✓</span> Aşağı inerken yavaşlar.', '<span class="x">✗</span> Açık paraşütte direnç daha büyük.<br><span class="v">✓</span> İki limit hızda da direnç = ağırlık.'] },
  { pill: 'SIRA SENDE', h: 'Direnç ne zaman <em>ağırlığa eşit?</em>', svg: fVt().replace('max-width:100%', 'max-width:100%;max-height:380px'), bd: 'Paraşüt M anında açılıyor.', sik: ['Yalnız L–M', 'Yalnız N–P', 'L–M ve N–P', 'K–L ve M–N', 'K–L ve L–M'], bant: ['Cevabını yorumlara yaz 👇', 'Çözüm PDF’te'] },
  { pill: 'GÜNLÜK HAYATTA', h: 'Yağmur neden <em>canımızı yakmaz?</em>', lst: ['500 m’den düşen damla, hava olmasaydı:<br><span style="white-space:nowrap">$v = \\sqrt{2gh} =$ <b>100 m/s</b></span> (360 km/sa).', 'Gerçekte birkaç saniyede limit hıza ulaşır: iri damla yaklaşık <b>9 m/s</b>.', 'Çisenti daha da yavaş: küçük kütle, küçük limit hız.'] },
];

module.exports = {
  sinif: 11, no: 7, gun: 'Cuma',
  slug: '11-fizik-notlari-7-limit-hiz',
  konuKisa: 'Limit hız',
  pdfBaslik: 'Limit Hız',
  baslik: 'Limit Hız: Hava Direnci, Paraşüt ve Hız-Zaman Grafiği',
  alt: 'Düşen cisme etki eden kuvvetler, $F_d = k A v^2$ modeli, limit hızı etkileyen değişkenler ve paraşütçünün hız-zaman grafiği. Konu özeti, sık yapılan 5 hata, 2 çözümlü örnek, 10 soru ve çözümleri.',
  slaytBaslik: '<span style="color:#8b5cf6">Limit hız</span>: düşerken hız neden sabitlenir?',
  slaytAlt: 'Hava direnci, paraşüt ve hız-zaman grafiği.',
  promoKonu: 'Limit hız',
  pdfOzet: 'Özet, 5 sık hata, 2 çözümlü örnek, <b>10 soru ve çözümleri.</b>',
  govde, slaytlar,
  aciklama: `
Paraşüt açılınca paraşütçü yukarı mı çıkar? 🤔 Kaydır, cevabı grafikte.

Kaydırınca: düşen cisme etki eden kuvvetler, limit hızın tanımı, F = k·A·v² modeli, limit hızı ne büyütür ne küçültür, paraşütçünün hız-zaman grafiği, en sık 3 hata ve bir mini soru.

Notun tamamı ücretsiz PDF: özet, 5 sık hata, 2 çözümlü örnek, 10 soru ve çözümleri.
1) Takip et
2) Profildeki linke dokun
3) 11. sınıf bölümünden notu indir (üyelik yok)

7. slayttaki sorunun cevabını yorumlara yaz 👇
Her Cuma 11. sınıf için yeni not.

#11sınıf #11sınıffizik #maarifmodeli #fizik #fiziknotları #limithız #havadirenci #paraşüt #benfizikyapamiyorum`,
  ilkYorum: '📌 PDF profildeki linkte: benfizikyapamiyorum.com/ucretsiz/pdf. 7. slaytın cevabı PDF’in çözüm sayfasında (1. soru). Sırada: düzgün çembersel hareket.',
  hub: {
    etiket: '11. SINIF · MAARİF MODELİ · NOT #7',
    baslik: 'Limit hız: hava direnci, paraşüt ve hız-zaman grafiği',
    aciklama: 'Düşen cisme etki eden kuvvetler, F = k·A·v² modeli, limit hızı etkileyen değişkenler ve paraşütçünün grafiği. Sık yapılan 5 hata, 2 çözümlü örnek, 10 soru ve çözümleri.',
    takvimLink: 'Not #7 · Limit hız ↓',
    tarih: '2026-12-11',
    devam: { href: '/11-sinif-fizik-paketi.html', img: '/img/fizik11/set.webp', lab: 'not11_yap', b: 'Devamı: Yapabilirim 11 · Kuvvet ve hareket', span: 'Konu notu, kavram kartları, yeni nesil sorular, adım adım çözümler', em: '₺599 →' },
  },
};
