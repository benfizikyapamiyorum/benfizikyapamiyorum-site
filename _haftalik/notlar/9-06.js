// 9. sınıf · Not #6 · Hareket kavramları (1/3) · FİZ.9.2.6 (konum, referans noktası, yer değiştirme, alınan yol)
// Kapsam: referans noktası, konum, alınan yol, yer değiştirme (doğru üzerinde ve kareli düzlemde). Sürat ve hız gelecek hafta, bu notta YOK.
// Sayılar: hepsi tam sayı. Dairesel pistte π = 3 alınır.
const { kare, txt, ok, bolum, kutu, sekil, hatalar, ornek, soru, cevaplar, sonraki } = require('../lib');

const MAVI = '#2563eb', TURUNCU = '#ea580c', YESIL = '#0f766e', MOR = '#7c3aed', KIRMIZI = '#be185d', GRI = '#64748b', KOYU = '#1d2b53';
const svg = (W, H, w, b) => `<svg class="sk" viewBox="0 0 ${W} ${H}" style="width:${w || W * 0.26}mm;max-width:100%">${b}</svg>`;

// Doğru üzerinde konum ekseni. Değerler metre; adim aralıklarla çentik.
// f = { min, max, adim, s (bir adımın px boyu), marks:[{x, t, c}], rows:[{x0, x1, lab, c}], R:{x0,x1,lab,c}, birim }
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

// --- Şekiller ---
// Cadde: fırın referans (0). Ev −300 m, kütüphane +200 m, park +500 m.
const fCadde = (w) => eksen({ min: -400, max: 600, adim: 100, s: 54, birim: 'm', yon: 'doğu (+)', arti: true,
  marks: [{ x: -300, t: 'Ev', c: TURUNCU }, { x: 0, t: 'Fırın (O)', c: KOYU }, { x: 200, t: 'Kütüphane', c: MAVI }, { x: 500, t: 'Park', c: YESIL }] }, w);

// Selin: +100 → +500 → −200
const fYol = (w) => eksen({ min: -300, max: 600, adim: 100, s: 58, birim: 'm', yon: 'doğu (+)', arti: true,
  rows: [{ x0: 100, x1: 500, lab: '400 m doğu', c: MAVI }, { x0: 500, x1: -200, lab: '700 m batı', c: TURUNCU }],
  R: { x0: 100, x1: -200, lab: 'yer değiştirme: 300 m batı', c: KOYU } }, w);

// Kareli düzlem: 40 m doğu, 30 m kuzey (1 kare = 10 m)
const fDuz = (w) => kare({ cols: 7, rows: 5, s: 40, width: w,
  vecs: [
    { x: 1, y: 1, dx: 4, dy: 0, lab: '40 m', c: MAVI, lp: 'd', it: false, size: 17 },
    { x: 5, y: 1, dx: 0, dy: 3, lab: '30 m', c: TURUNCU, lp: 'r', it: false, size: 17, ld: 20 },
    { x: 1, y: 1, dx: 4, dy: 3, lab: '50 m', c: KOYU, dash: '8 5', it: false, size: 17, lp: [-30, -16] },
  ],
  notes: [{ x: 1, y: 0.35, t: 'başlangıç', c: KOYU, size: 13 }, { x: 5.2, y: 4.4, t: 'son', c: KOYU, size: 13, a: 'start' }],
});

// Dairesel pist: r = 50 m, A'dan B'ye yarım tur
function pist(o) {
  const cx = 170, cy = 150, r = 100;
  let b = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#cbd5e1" stroke-width="10"/>`;
  b += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 5"/>`;
  // yarım tur yayı (üstten)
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

// Soru 1: oyuncak araba, K (−2 m) → +5 m → +1 m
const fS1 = (w) => eksen({ min: -3, max: 6, adim: 1, s: 50, birim: 'm', yon: '+', arti: true,
  marks: [{ x: -2, t: 'K', c: MOR, dx: -14, dy: 12 }, { x: 1, t: '', c: TURUNCU }],
  rows: [{ x0: -2, x1: 5, lab: '1. hareket', c: MAVI }, { x0: 5, x1: 1, lab: '2. hareket', c: TURUNCU }] }, w);

// Soru 4: robot, K(1,1) → yukarı 2 → sağa 12 → yukarı 3 → L
const fS4 = (w) => kare({ cols: 14, rows: 7, s: 26, width: w,
  vecs: [
    { x: 1, y: 1, dx: 0, dy: 2, c: MAVI },
    { x: 1, y: 3, dx: 12, dy: 0, c: MAVI, nokta: false },
    { x: 13, y: 3, dx: 0, dy: 3, c: MAVI, nokta: false },
  ],
  notes: [{ x: 0.6, y: 0.75, t: 'K', c: KOYU, size: 17, w: 800 }, { x: 13.45, y: 6.25, t: 'L', c: KOYU, size: 17, w: 800 }],
});

// Soru 5: r = 20 m pist
const fS5 = (w) => svg(340, 290, w, pist({ r: 'r = 20 m' }));

// Soru 10: K(1,1) → L(11,1) → M(11,7) → N(9,7), 1 kare = 10 m
const fS10 = (w) => kare({ cols: 12, rows: 8, s: 26, width: w,
  vecs: [
    { x: 1, y: 1, dx: 10, dy: 0, c: MAVI },
    { x: 11, y: 1, dx: 0, dy: 6, c: MAVI, nokta: false },
    { x: 11, y: 7, dx: -2, dy: 0, c: MAVI, nokta: false },
  ],
  notes: [{ x: 0.55, y: 0.75, t: 'K', c: KOYU, size: 17, w: 800 }, { x: 11.45, y: 0.75, t: 'L', c: KOYU, size: 17, w: 800 },
    { x: 11.45, y: 7.25, t: 'M', c: KOYU, size: 17, w: 800 }, { x: 8.6, y: 7.25, t: 'N', c: KOYU, size: 17, w: 800 }],
});

// --- PDF gövdesi ---
const govde = [
  bolum(1, 'Referans noktası ve konum', `
<p>Bir cismin nerede olduğunu söylemek için önce bir <b>referans noktası</b> (başlangıç, O) ve bir <b>artı yön</b> seçilir. Cismin referans noktasına göre yönüyle birlikte yerine <b>konum</b> denir ve doğru üzerinde $x$ ile gösterilir.</p>
${sekil(fCadde(150), 'Düz bir cadde. Referans fırın, doğu yönü artı seçildi.')}
<table class="t"><tr><th>Yer</th><th>Fırın referans</th><th>Ev referans</th></tr>
<tr><td>Ev</td><td>$x = -300$ m (fırının 300 m batısı)</td><td>$x = 0$</td></tr>
<tr><td>Kütüphane</td><td>$x = +200$ m</td><td>$x = +500$ m</td></tr>
<tr><td>Park</td><td>$x = +500$ m</td><td>$x = +800$ m</td></tr></table>
<div class="ikili">
${kutu('ana', 'Konum referansa bağlıdır', 'Aynı kütüphanenin konumu fırına göre $+200$ m, eve göre $+500$ m olur. Eksi işaret, seçilen artı yönün tersini gösterir.')}
${kutu('ana', 'Hareket de referansa göredir', 'Otobüste oturan yolcu otobüse göre durgundur, durağa göre hareketlidir. Konumu seçilen referansa göre değişen cisim, o referansa göre hareketlidir.')}
</div>`),

  bolum(2, 'Alınan yol ve yer değiştirme', `
<p>Selin düz bir caddede $+100$ m konumundan yola çıkıyor. Önce 400 m doğuya gidiyor, sonra dönüp 700 m batıya yürüyor ve $-200$ m konumunda duruyor.</p>
${sekil(fYol(150), 'Kesikli ok: ilk konumdan son konuma çizilen yer değiştirme.')}
<div class="ikili">
${kutu('ana', 'Alınan yol', 'Hareket boyunca gidilen uzunlukların toplamıdır. <b>Skalerdir</b>, yönü yoktur, hiç azalmaz. Selin: $400 + 700 = 1100$ m.')}
${kutu('ana', 'Yer değiştirme', 'İlk konumdan son konuma çizilen <b>vektördür</b>: $\\Delta x = x_{son} - x_{ilk}$. Selin: $-200 - (+100) = -300$ m, yani 300 m batı.')}
</div>
<table class="t"><tr><th></th><th>Alınan yol</th><th>Yer değiştirme</th></tr>
<tr><td><b>Türü</b></td><td>Skaler (yalnız büyüklük)</td><td>Vektörel (büyüklük ve yön)</td></tr>
<tr><td><b>Neye bağlı?</b></td><td>İzlenen yolun tamamına</td><td>Yalnız ilk ve son konuma</td></tr>
<tr><td><b>Başa dönülürse</b></td><td>Sıfırdan büyük</td><td>Sıfır</td></tr>
<tr><td><b>Ne zaman eşit?</b></td><td colspan="2">Düz bir yolda hiç geri dönmeden gidilirse büyüklükleri eşittir.</td></tr></table>
${kutu('sari', 'Kural', 'Alınan yol hiçbir zaman yer değiştirmenin büyüklüğünden küçük olamaz: yol $\\ge |\\Delta x|$. Referans noktası değişirse konumlar değişir, ama yer değiştirme ve yol aynı kalır.')}`),

  bolum(3, 'Düzlemde ve eğri yolda yer değiştirme', `
<p>Yer değiştirme her zaman ilk noktadan son noktaya çizilen <b>düz bir oktur</b>. Hareket düzlemde ya da eğri bir yolda olursa bu oku çizip boyunu bul.</p>
<div class="ikili">
<div>${sekil(fDuz(62), '1 kare = 10 m. Deniz önce 40 m doğuya, sonra 30 m kuzeye yürüyor.')}
<p>Yol: $40 + 30 = 70$ m. Yer değiştirme bir dik üçgenin hipotenüsü: $\\sqrt{40^2 + 30^2} = 50$ m.</p></div>
<div>${sekil(fPist(60), 'Yarıçapı 50 m olan pist, $\\pi = 3$.')}
<p>A’dan B’ye yarım tur: yol yarım çember, $\\pi r = 3 \\cdot 50 = 150$ m. Yer değiştirme çap kadar, $2r = 100$ m.</p></div>
</div>
${kutu('ana', 'Tam tur', 'Pistte tam bir tur atan koşucu başladığı yere döner: alınan yol $2\\pi r = 300$ m, yer değiştirme <b>sıfır</b>.')}`),

  hatalar([
    ['Yer değiştirme, alınan yolla aynı şeydir.', 'Yalnız düz yolda hiç geri dönmeden gidilirse büyüklükleri eşittir. Geri dönüş ya da dönemeç varsa yol daha büyüktür.'],
    ['Başladığım yere döndüysem yol da sıfırdır.', 'Yer değiştirme sıfırdır. Yol, yürüdüğün uzunlukların toplamıdır ve sıfır olmaz.'],
    ['Konum ya da yer değiştirme eksi olamaz.', 'Eksi işaret yalnız yönü gösterir. $-300$ m, artı seçilen yönün tersinde 300 m demektir.'],
    ['Referans noktası değişince yer değiştirme de değişir.', 'İlk ve son konum aynı miktarda değişir, farkları aynı kalır. Yer değiştirme ve yol değişmez.'],
    ['Düzlemde yer değiştirme parçaların toplamıdır: $40 + 30 = 70$ m.', '70 m alınan yoldur. Yer değiştirme ilk noktadan son noktaya düz oktur: $\\sqrt{40^2 + 30^2} = 50$ m.'],
  ]),

  ornek(1, 'REFERANSI DEĞİŞTİR', `
<p>Yukarıdaki caddede Ali evden parka yürüyor. Yer değiştirmesini önce fırını, sonra evi referans alarak bulalım (doğu artı).</p>
<table class="t"><tr><th>Referans</th><th>$x_{ilk}$ (ev)</th><th>$x_{son}$ (park)</th><th>$\\Delta x = x_{son} - x_{ilk}$</th></tr>
<tr><td>Fırın</td><td>$-300$ m</td><td>$+500$ m</td><td>$500 - (-300) = +800$ m</td></tr>
<tr><td>Ev</td><td>$0$</td><td>$+800$ m</td><td>$800 - 0 = +800$ m</td></tr></table>
<p>Konumlar değişti ama yer değiştirme ikisinde de <b>800 m doğu</b>. Ali hiç geri dönmediği için aldığı yol da 800 m’dir.</p>`),

  ornek(2, 'ASANSÖR', `
<p>Bir apartmanda her katın yüksekliği 3 m. Mert 5. kattaki evinden asansörle zemin kata iniyor, sonra 8. kattaki arkadaşına çıkıyor. Zemin kat referans, yukarı yön artı.</p>
<p><b>Konumlar:</b> 5. kat $5 \\cdot 3 = +15$ m, zemin $0$, 8. kat $8 \\cdot 3 = +24$ m.</p>
<p><b>Yol:</b> inerken 15 m, çıkarken 24 m: $15 + 24 = 39$ m.</p>
<p><b>Yer değiştirme:</b> $\\Delta x = 24 - 15 = +9$ m, yani <b>9 m yukarı</b>. Asansör 39 m yol aldığı halde Mert’in yer değiştirmesi yalnız 3 kat kadardır.</p>`),

  `<h2 class="b"><span class="n">?</span>Sorular</h2>`,
  soru(1, { metin: 'Düz bir rayda duran oyuncak araba K noktasından harekete başlıyor. Önce 1. hareketi, sonra 2. hareketi yapıp duruyor.', sekil: fS1(118),
    kok: 'Arabanın aldığı yol ve yer değiştirmesi aşağıdakilerden hangisidir?', k: 2,
    siklar: ['Yol 7 m, yer değiştirme +3 m', 'Yol 3 m, yer değiştirme +11 m', 'Yol 11 m, yer değiştirme +3 m', 'Yol 11 m, yer değiştirme −3 m', 'Yol 15 m, yer değiştirme +3 m'] }),
  soru(2, { metin: 'Düz bir yolda bir bisikletin O noktasına göre konumu $+30$ m’dir. Doğu yönü artı seçilmiştir.', kok: 'O noktasının 50 m doğusundaki P noktası referans alınırsa bisikletin konumu kaç metre olur?',
    siklar: ['$+20$', '$-20$', '$+80$', '$-80$', '$+30$'] }),
  soru(3, { metin: 'Düz bir yolda hareket eden bir cisim için referans noktası başka bir yere taşınıyor.<br>I. Cismin ilk ve son konumu<br>II. Cismin yer değiştirmesi<br>III. Cismin aldığı yol', kok: 'Niceliklerinden hangileri kesinlikle değişir?',
    siklar: ['Yalnız I', 'Yalnız II', 'I ve II', 'II ve III', 'I, II ve III'] }),
  soru(4, { metin: 'Bir robot, kareli zeminde K noktasından L noktasına şekildeki yolu izleyerek gidiyor. Her kare 1 m × 1 m’dir.', sekil: fS4(98),
    kok: 'Robotun aldığı yol ve yer değiştirmesinin büyüklüğü aşağıdakilerden hangisidir?', k: 2,
    siklar: ['Yol 17 m, yer değiştirme 17 m', 'Yol 13 m, yer değiştirme 17 m', 'Yol 15 m, yer değiştirme 13 m', 'Yol 17 m, yer değiştirme 13 m', 'Yol 17 m, yer değiştirme 5 m'] }),
  soru(5, { metin: 'Yarıçapı 20 m olan dairesel pistte bir sporcu A noktasından koşmaya başlıyor. Tam bir tur ve ardından yarım tur daha koşup B noktasında duruyor ($\\pi = 3$).', sekil: fS5(56),
    kok: 'Sporcunun aldığı yol ve yer değiştirmesinin büyüklüğü aşağıdakilerden hangisidir?', k: 2,
    siklar: ['Yol 180 m, yer değiştirme 0', 'Yol 120 m, yer değiştirme 40 m', 'Yol 60 m, yer değiştirme 40 m', 'Yol 180 m, yer değiştirme 180 m', 'Yol 180 m, yer değiştirme 40 m'] }),
  soru(6, { metin: 'Alınan yol ve yer değiştirme ile ilgili şu yargılar veriliyor:<br>I. Alınan yol skaler, yer değiştirme vektörel bir niceliktir.<br>II. Yer değiştirmenin büyüklüğü alınan yoldan büyük olabilir.<br>III. Başladığı noktaya dönen bir cismin yer değiştirmesi sıfırdır.', kok: 'Yargılarından hangileri doğrudur?',
    siklar: ['Yalnız I', 'I ve III', 'I ve II', 'II ve III', 'I, II ve III'] }),
  soru(7, { metin: 'Bir serçe yerden 12 m yükseklikteki bir daldan dümdüz aşağı, yere iniyor. Sonra aynı düşey doğrultuda yukarı uçup 5 m yükseklikteki bir telin üstüne konuyor. Yer referans noktası, yukarı yön artı seçilmiştir.', kok: 'Serçenin yer değiştirmesi ve aldığı yol aşağıdakilerden hangisidir?', k: 2,
    siklar: ['Yer değiştirme 7 m aşağı, yol 17 m', 'Yer değiştirme 7 m yukarı, yol 17 m', 'Yer değiştirme 17 m aşağı, yol 17 m', 'Yer değiştirme 7 m aşağı, yol 7 m', 'Yer değiştirme 5 m yukarı, yol 17 m'] }),
  soru(8, { metin: 'Ayşe hareket eden bir trende koltuğunda oturuyor. Can ise perondan treni izliyor.<br>I. Ayşe, trene göre durgundur.<br>II. Ayşe, Can’a göre hareketlidir.<br>III. Can, Ayşe’ye göre durgundur.', kok: 'Yargılarından hangileri doğrudur?',
    siklar: ['Yalnız I', 'Yalnız II', 'I ve III', 'I ve II', 'I, II ve III'] }),
  soru(9, { metin: 'Düz bir caddede eczane referans noktası, doğu yönü artı seçilmiştir. Bir kurye $-300$ m konumundan yola çıkıp önce 500 m doğuya gidiyor. Sonra batıya dönüp $-100$ m konumunda duruyor.', kok: 'Kuryenin batıya gittiği uzaklık ve toplam aldığı yol aşağıdakilerden hangisidir?', k: 2,
    siklar: ['Batıya 100 m, yol 600 m', 'Batıya 400 m, yol 900 m', 'Batıya 300 m, yol 200 m', 'Batıya 200 m, yol 700 m', 'Batıya 300 m, yol 800 m'] }),
  soru(10, { metin: '<b>Açık uçlu.</b> Elif bir parkta K noktasından başlayıp şekildeki yolu izleyerek L ve M’den geçiyor ve N noktasında duruyor. Her karenin kenarı 10 m’dir.', sekil: fS10(84),
    kok: 'a) Elif’in K’den N’ye kadar aldığı yolu bulunuz.<br>b) Yer değiştirmesini şekle ok olarak çiziniz ve büyüklüğünü bulunuz.<br>c) Elif N’den K’ye düz bir çizgi boyunca yürüyerek geri dönerse bütün hareket için alınan yol ve yer değiştirme ne olur?' }),

  cevaplar([
    ['C', '1. hareket $-2$’den $+5$’e: 7 m. 2. hareket $+5$’ten $+1$’e: 4 m. Yol $7 + 4 = 11$ m. Yer değiştirme $\\Delta x = x_{son} - x_{ilk} = 1 - (-2) = +3$ m.'],
    ['B', 'P’ye göre konum: $30 - 50 = -20$ m. Bisiklet P’nin 20 m batısındadır.'],
    ['A', 'Referans değişince ilk ve son konumun ikisi de değişir (I). Farkları aynı kaldığı için yer değiştirme değişmez; izlenen yol da aynıdır.'],
    ['D', 'Yol: $2 + 12 + 3 = 17$ m. K’den L’ye yatay 12 m, düşey $2 + 3 = 5$ m: $\\sqrt{12^2 + 5^2} = \\sqrt{169} = 13$ m.'],
    ['E', 'Bir tur $2\\pi r = 2 \\cdot 3 \\cdot 20 = 120$ m, yarım tur 60 m: yol 180 m. A ile B çapın iki ucu: yer değiştirme $2r = 40$ m.'],
    ['B', 'I doğru. II yanlış: yol, yer değiştirmenin büyüklüğünden küçük olamaz. III doğru: ilk ve son konum aynı.'],
    ['A', 'Konumlar $+12$ m, $0$, $+5$ m. Yer değiştirme $5 - 12 = -7$ m, yani 7 m aşağı. Yol $12 + 5 = 17$ m.'],
    ['D', 'Ayşe’nin trene göre konumu değişmez (I doğru), perona göre değişir (II doğru). Can da Ayşe’ye göre hareketlidir, çünkü Ayşe’ye göre konumu değişir (III yanlış).'],
    ['E', 'Doğuya 500 m sonra konum $-300 + 500 = +200$ m. $+200$’den $-100$’e: 300 m batı. Yol $500 + 300 = 800$ m. (Yer değiştirme $+200$ m.)'],
    ['–', 'a) K→L 10 kare, L→M 6 kare, M→N 2 kare: $18 \\cdot 10 = 180$ m. b) Ok K’den N’ye çizilir. N, K’nin 8 kare sağında, 6 kare yukarısında: $\\sqrt{80^2 + 60^2} = \\sqrt{10\\,000} = 100$ m. c) Dönüşte 100 m daha yürür: yol $180 + 100 = 280$ m. Başladığı yere döndüğü için yer değiştirme sıfırdır.'],
  ]),
  sonraki('Sürat ve hız: ortalama sürat ve ortalama hız'),
].join('\n');

// --- Instagram slaytları (kapak ve son CTA otomatik) ---
const slaytlar = [
  { pill: 'REFERANS NOKTASI', h: 'Konum, <em>neye göre?</em>', svg: fCadde(), bd: 'Fırın referans: kütüphane <b>+200 m</b>. Ev referans: aynı kütüphane <b>+500 m</b>. Konum, seçilen referansa göre değişir.' },
  { pill: 'YOL VE YER DEĞİŞTİRME', h: 'Yürüdüğün yol ≠ <em>yer değiştirme</em>', svg: fYol(), bd: 'Yol: $400 + 700 =$ <b>1100 m</b>. Yer değiştirme: $x_{son} - x_{ilk} = -200 - 100 =$ <b>−300 m</b>, yani 300 m batı.' },
  { pill: 'KARŞILAŞTIR', h: 'Yol mu, <em>yer değiştirme</em> mi?', lst: ['<b>Yol:</b> skaler. Gidilen uzunluklar toplanır, hiç azalmaz.', '<b>Yer değiştirme:</b> vektörel. Yalnız ilk ve son konuma bakar: $\\Delta x = x_{son} - x_{ilk}$', 'Başladığın yere dönersen yer değiştirme <b>0</b>, yol <b>0 değil</b>.', 'Her zaman: yol $\\ge$ yer değiştirmenin büyüklüğü.'] },
  { pill: 'DÜZLEMDE', h: '40 m + 30 m = <em>70 m</em> mi?', svg: fDuz(), alt: '1 kare = 10 m', bd: '<b>70 m</b> alınan yol. Yer değiştirme ilk noktadan son noktaya düz ok: $\\sqrt{40^2 + 30^2} =$ <b>50 m</b>.' },
  { pill: 'PİSTTE', h: 'Yarım tur: hangisi <em>daha büyük?</em>', svg: fPist(), alt: 'r = 50 m, π = 3', bd: 'Yol yarım çember: $3 \\cdot 50 =$ <b>150 m</b>. Yer değiştirme çap: <b>100 m</b>. Tam turda yer değiştirme <b>0</b>.' },
  { pill: 'DİKKAT', h: 'En sık 3 <em>hata</em>', lst: ['<span class="x">✗</span> Başa döndüm, yol sıfır. <span class="v">✓</span> Yer değiştirme sıfır, yol değil.', '<span class="x">✗</span> Eksi konum olmaz. <span class="v">✓</span> Eksi, artı yönün tersi demek.', '<span class="x">✗</span> Referans değişince yer değiştirme de değişir. <span class="v">✓</span> Konumlar değişir, fark aynı kalır.'] },
  { pill: 'SIRA SENDE', h: 'Yol ve yer değiştirme <em>kaç metre?</em>', svg: fS1(), bd: 'Oyuncak araba <b>K</b>’den başlıyor, önce 1. hareketi, sonra 2. hareketi yapıp duruyor.', bant: ['Cevabını yorumlara yaz 👇', 'Çözüm PDF’te'] },
  { pill: 'GÜNLÜK HAYATTA', h: 'Asansörde 39 m yol, <em>9 m</em> yer değiştirme', lst: ['Kat yüksekliği <b>3 m</b>. Mert 5. kattan zemine iniyor, sonra 8. kata çıkıyor.', 'Yol: $15 + 24 =$ <b>39 m</b>.', 'Yer değiştirme: $24 - 15 =$ <b>+9 m</b>, yani 9 m yukarı. Sadece 3 kat!'] },
];

module.exports = {
  sinif: 9, no: 6, gun: 'Pazartesi',
  slug: '9-fizik-notlari-6-konum-yer-degistirme-yol',
  konuKisa: 'Konum, yer değiştirme, yol',
  pdfBaslik: 'Hareket Kavramları: Konum, Yer Değiştirme ve Alınan Yol',
  baslik: 'Hareket Kavramları: Konum, Yer Değiştirme ve Alınan Yol',
  alt: 'Referans noktası ve konum, alınan yol ile yer değiştirmenin farkı, düzlemde ve dairesel pistte yer değiştirme. Konu özeti, sık yapılan 5 hata, 2 çözümlü örnek, 10 soru ve çözümleri.',
  slaytBaslik: 'Konum, <span style="color:#22b8cf">yer değiştirme</span> ve yol',
  slaytAlt: 'Referans noktası, yol ile yer değiştirmenin farkı, düzlemde hareket.',
  promoKonu: 'Hareket kavramları',
  pdfOzet: 'Özet, 5 sık hata, 2 çözümlü örnek, <b>10 soru ve çözümleri.</b>',
  govde, slaytlar,
  aciklama: `
Okula gidip eve döndün: yer değiştirmen kaç metre? 🤔 Kaydır, 30 saniyede öğren.

Kaydırınca: referans noktası ve konum, alınan yol ile yer değiştirmenin farkı, düzlemde ve pistte yer değiştirme, en sık 3 hata ve bir mini soru.

Notun tamamı ücretsiz PDF: özet, 5 sık hata, 2 çözümlü örnek, 10 soru ve çözümleri.
1) Takip et
2) Profildeki linke dokun
3) 9. sınıf bölümünden notu indir (üyelik yok)

7. slayttaki sorunun cevabını yorumlara yaz 👇
Her Pazartesi 9. sınıf için yeni not.

#9sınıf #9sınıffizik #maarifmodeli #fizik #fiziknotları #hareket #yerdeğiştirme #konum #benfizikyapamiyorum`,
  ilkYorum: '📌 PDF profildeki linkte: benfizikyapamiyorum.com/ucretsiz/pdf · 7. slaytın cevabı PDF’in çözüm sayfasında (1. soru). Gelecek hafta: sürat ve hız.',
  hub: {
    etiket: '9. SINIF · MAARİF MODELİ · NOT #6',
    baslik: 'Hareket kavramları: konum, yer değiştirme ve yol',
    aciklama: 'Referans noktası ve konum, alınan yol ile yer değiştirmenin farkı, düzlemde ve pistte yer değiştirme. Sık yapılan 5 hata, 2 çözümlü örnek, 10 soru ve çözümleri.',
    takvimLink: 'Not #6 · Konum ve yer değiştirme ↓',
    tarih: '2026-12-14',
    devam: { href: '/9-sinif-fizik-paketi.html', img: '/img/fizik9/set.webp', lab: 'not9_yap', b: 'Devamı: Yapabilirim 9 · Kuvvet ve hareket', span: 'Konu notu, kavram kartları, yeni nesil sorular, adım adım çözümler', em: '₺599 →' },
  },
};
