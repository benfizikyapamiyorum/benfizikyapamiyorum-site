// 9. sınıf · Not #8 · 2. yazılıya son tekrar (1. dönem 2. ortak yazılı: fizik 4 Ocak 2027 Pazartesi)
// Kapsam: MEB 2026-2027 9. sınıf fizik konu-soru dağılım tablosu, 1. dönem 2. ortak yazılı sütunları (S1-S5):
// FİZ.9.2.3-9.2.7 her senaryoda (9.2.7 yalnız S1, S2, S5); FİZ.9.1.2 (S1, S3), FİZ.9.1.4 (S2, S5), FİZ.9.2.1 (S3, S4, S5), FİZ.9.2.2 (S3, S4).
// Bileşenler yalnız dik koordinat sisteminde, trigonometri yok. g gerekmiyor. Sonuçlar tam sayı.
const { kare, dogru, bolum, kutu, sekil, hatalar, ornek, soru, cevaplar, sonraki } = require('../lib');

const MAVI = '#2563eb', TURUNCU = '#ea580c', YESIL = '#0f766e', MOR = '#7c3aed', KOYU = '#0f172a', GRI = '#94a3b8';

// --- Şekiller (kare biriminde, tam sayı) ---
// Uç uca: A = 5 sağa 1 yukarı, B = 2 sola 3 yukarı → R = 3 sağa 4 yukarı = 5 birim
const fUc = (w) => kare({ cols: 7, rows: 6, s: 32, width: w, olcek: true,
  vecs: [
    { x: 1, y: 1, dx: 5, dy: 1, lab: 'A', c: MAVI, lp: 'd' },
    { x: 6, y: 2, dx: -2, dy: 3, lab: 'B', c: TURUNCU, lp: 'r' },
    { x: 1, y: 1, dx: 3, dy: 4, lab: 'R', c: KOYU, lp: 'l', dash: '8 5' },
  ] });
// Paralelkenar: aynı A ve B aynı noktadan
const fPar = (w) => kare({ cols: 8, rows: 6, s: 32, width: w, olcek: true,
  cizgi: [{ x1: 7, y1: 2, x2: 5, y2: 5, c: GRI }, { x1: 0, y1: 4, x2: 5, y2: 5, c: GRI }],
  vecs: [
    { x: 2, y: 1, dx: 5, dy: 1, lab: 'A', c: MAVI, lp: 'd' },
    { x: 2, y: 1, dx: -2, dy: 3, lab: 'B', c: TURUNCU, lp: 'l' },
    { x: 2, y: 1, dx: 3, dy: 4, lab: 'R', c: KOYU, lp: [16, 4] },
  ] });
// Örnek 1: F = 3 sola 4 yukarı (1 kare = 20 N), bileşenler kesik
const fBil = (w) => kare({ cols: 6, rows: 6, s: 32, width: w, olcek: false,
  vecs: [
    { x: 4, y: 1, dx: -3, dy: 0, lab: 'F<tspan dy="5" font-size="75%">x</tspan>', c: TURUNCU, lp: 'd', dash: '7 5', it: false, nokta: false },
    { x: 4, y: 1, dx: 0, dy: 4, lab: 'F<tspan dy="5" font-size="75%">y</tspan>', c: YESIL, lp: 'r', dash: '7 5', it: false, nokta: false },
    { x: 4, y: 1, dx: -3, dy: 4, lab: 'F', c: MAVI, lp: [-16, 12] },
  ],
  notes: [{ x: 5.9, y: 5.65, t: '1 kare = 20 N', c: '#64748b', size: 12, a: 'end' }] });
// Bölüm 4: kareli yürüyüş, yol 7 kare, yer değiştirme 5 kare
const fYuru = (w) => kare({ cols: 7, rows: 6, s: 30, width: w, olcek: false,
  vecs: [
    { x: 1, y: 1, dx: 4, dy: 0, lab: '40 m doğu', c: MAVI, lp: 'd', it: false, size: 14 },
    { x: 5, y: 1, dx: 0, dy: 3, lab: '30 m kuzey', c: TURUNCU, lp: 'r', it: false, size: 14 },
    { x: 1, y: 1, dx: 4, dy: 3, lab: '50 m', c: KOYU, lp: [-22, -6], it: false, size: 14, dash: '8 5' },
  ],
  notes: [{ x: 6.9, y: 5.6, t: '1 kare = 10 m', c: '#64748b', size: 12, a: 'end' }, { x: 0.75, y: 0.6, t: 'K', c: KOYU, size: 15, w: 800 }, { x: 5.3, y: 4.3, t: 'L', c: KOYU, size: 15, w: 800 }] });
// Örnek 2: koşucu 1200 m doğu, 400 m batı (1 aralık = 100 m)
const fKos = (w) => dogru({ min: 0, max: 12, s: 34, width: w,
  rows: [{ x0: 0, d: 12, lab: '1) 1200 m doğu, 240 s', c: MAVI }, { x0: 12, d: -4, lab: '2) 400 m batı, 160 s', c: TURUNCU }],
  R: { x0: 0, d: 8, lab: 'yer değiştirme: 800 m doğu', c: KOYU } });
// S1: K = 5 sağa 2 yukarı, L = 1 sağa 6 yukarı, ayrı çizilmiş
const fS1 = (w) => kare({ cols: 10, rows: 8, s: 28, width: w, olcek: true,
  vecs: [
    { x: 1, y: 1, dx: 5, dy: 2, lab: 'K', c: MAVI, lp: 'd' },
    { x: 8, y: 1, dx: 1, dy: 6, lab: 'L', c: TURUNCU, lp: 'l' },
  ] });
// S3: F = 4 sola 3 yukarı, 1 kare = 2 N
const fS3 = (w) => kare({ cols: 7, rows: 5, s: 30, width: w, olcek: false,
  vecs: [{ x: 5, y: 1, dx: -4, dy: 3, lab: 'F', c: MAVI, lp: [14, -12] }],
  notes: [{ x: 6.9, y: 4.6, t: '1 kare = 2 N', c: '#64748b', size: 12, a: 'end' }] });
// S6: bisikletli, 2 kare kuzey, 8 kare doğu, 4 kare kuzey (1 kare = 50 m)
const fS6 = (w) => kare({ cols: 10, rows: 8, s: 26, width: w, olcek: false,
  vecs: [
    { x: 1, y: 1, dx: 0, dy: 2, c: MAVI },
    { x: 1, y: 3, dx: 8, dy: 0, c: MAVI, nokta: false },
    { x: 9, y: 3, dx: 0, dy: 4, c: MAVI, nokta: false },
  ],
  notes: [{ x: 0.6, y: 0.75, t: 'K', c: KOYU, size: 15, w: 800 }, { x: 9.4, y: 7.2, t: 'L', c: KOYU, size: 15, w: 800 }, { x: 9.9, y: 0.35, t: '1 kare = 50 m', c: '#64748b', size: 11.5, a: 'end' }, { x: 3.4, y: 7.2, t: '↑ kuzey', c: '#64748b', size: 11.5 }] });
// S7: A = 4 sağa 2 yukarı, B = 3 sola 3 yukarı, C = 2 sağa 1 aşağı
const fS7 = (w) => kare({ cols: 14, rows: 6, s: 26, width: w, olcek: true,
  vecs: [
    { x: 1, y: 1, dx: 4, dy: 2, lab: 'A', c: MAVI, lp: 'd' },
    { x: 10, y: 1, dx: -3, dy: 3, lab: 'B', c: TURUNCU, lp: [14, -10] },
    { x: 11, y: 5, dx: 2, dy: -1, lab: 'C', c: YESIL, lp: 'u' },
  ] });
// S10: K = 2 kare batı, L = 6 kare doğu, M = 1 kare batı (1 kare = 5 N)
const fS10 = (w) => kare({ cols: 14, rows: 4, s: 26, width: w, olcek: false,
  cizgi: [{ x1: 7, y1: 0, x2: 7, y2: 4, c: GRI }],
  vecs: [
    { x: 7, y: 3, dx: -2, dy: 0, lab: 'K', c: MAVI, lp: 'tip' },
    { x: 7, y: 2, dx: 6, dy: 0, lab: 'L', c: TURUNCU, lp: 'tip' },
    { x: 7, y: 1, dx: -1, dy: 0, lab: 'M', c: MOR, lp: 'tip' },
  ],
  notes: [{ x: 13.8, y: 3.55, t: '1 kare = 5 N', c: '#64748b', size: 11.5, a: 'end' }, { x: 13.8, y: 0.3, t: 'doğu →', c: '#64748b', size: 11.5, a: 'end' }] });

// --- PDF gövdesi ---
const senaryo = `<table class="t"><tr><th>Öğrenme çıktısı</th><th>S1</th><th>S2</th><th>S3</th><th>S4</th><th>S5</th></tr>
<tr><td>FİZ.9.1.2 Fiziğin alt dalları</td><td>1</td><td>–</td><td>1</td><td>–</td><td>–</td></tr>
<tr><td>FİZ.9.1.4 Fizik ve kariyer keşfi</td><td>–</td><td>1</td><td>–</td><td>–</td><td>1</td></tr>
<tr><td>FİZ.9.2.1 Temel ve türetilmiş nicelikler</td><td>–</td><td>–</td><td>1</td><td>1</td><td>1</td></tr>
<tr><td>FİZ.9.2.2 Skaler ve vektörel nicelikler</td><td>–</td><td>–</td><td>1</td><td>1</td><td>–</td></tr>
<tr><td><b>FİZ.9.2.3 Aynı doğrultudaki vektörler</b></td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td></tr>
<tr><td><b>FİZ.9.2.4 Vektör toplama ve bileşenler</b></td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td></tr>
<tr><td><b>FİZ.9.2.5 Doğadaki temel kuvvetler</b></td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td></tr>
<tr><td><b>FİZ.9.2.6 Hareketin temel kavramları</b></td><td>1</td><td>2</td><td>1</td><td>2</td><td>2</td></tr>
<tr><td>FİZ.9.2.7 Hareket türleri</td><td>1</td><td>1</td><td>–</td><td>–</td><td>1</td></tr>
<tr><td><b>Toplam soru</b></td><td><b>6</b></td><td><b>7</b></td><td><b>7</b></td><td><b>7</b></td><td><b>8</b></td></tr></table>`;

const govde = [
  kutu('sari', 'Yazılıdan önce', 'Fizik ortak yazılısı <b>4 Ocak 2027 Pazartesi</b>. Bu not, MEB konu-soru dağılım tablosuna göre 9. sınıf 1. dönem 2. yazılının konularını toplar: <b>vektörler, doğadaki temel kuvvetler, hareketin temel kavramları ve hareket türleri</b>. Okulunun seçtiği senaryoyu öğretmeninden öğren.'),

  bolum(1, 'Hangi konudan kaç soru?', senaryo + `
${kutu('ana', 'Ortak çekirdek', 'Beş senaryonun hepsinde <b>aynı doğrultudaki vektörler, vektör toplama ve bileşenler, temel kuvvetler ve hareketin temel kavramları</b> var: bunlar en az 4 soru demek. Senaryon 1, 2 ya da 5 ise hareket türlerine, 3, 4 ya da 5 ise niceliklere de bak. Alt dallar, kariyer ve nicelikler için <b>Not #3</b> (1. yazılıya son tekrar) yeter.')}`),

  bolum(2, 'Vektörler: aynı doğrultu, uç uca ekleme, bileşenler', `
<div class="ikili"><div>${sekil(fUc(46), 'Uç uca ekleme: B, A’nın ucuna taşınır. R baştan sona çizilir.')}</div><div>${sekil(fPar(50), 'Paralelkenar: A ve B aynı noktadan. R köşegendir.')}</div></div>
<p>İki yöntem de aynı bileşkeyi verir: $\\vec R = \\vec A + \\vec B$, yani 3 birim sağa ve 4 birim yukarı. Büyüklüğü dik üçgenden <b>5 birim</b>. Dik kenarları 3-4, 6-8 ve 5-12 olan üçgenlerin hipotenüsü 5, 10 ve 13’tür.</p>
<table class="t"><tr><th>Durum</th><th>Ne yaparsın?</th><th>Örnek</th></tr>
<tr><td>Aynı yön</td><td>Büyüklükleri topla</td><td>7 N doğu + 5 N doğu = 12 N doğu</td></tr>
<tr><td>Zıt yön</td><td>Büyükten küçüğü çıkar, yön büyüğün</td><td>7 N doğu + 5 N batı = 2 N doğu</td></tr>
<tr><td>$k\\vec A$</td><td>Boy $|k|$ katı, $k$ negatifse yön ters</td><td>$-2\\vec A$: iki kat uzun, ters yönde</td></tr>
<tr><td>Bileşenlerle toplama</td><td>Yataylar kendi arasında, düşeyler kendi arasında</td><td>(5, 1) + (−2, 3) = (3, 4)</td></tr></table>
${kutu('ana', 'Bileşenlerine ayırma', 'Kareli düzlemde bir vektörün <b>yatay bileşeni</b> kaç kare sağa ya da sola, <b>düşey bileşeni</b> kaç kare yukarı ya da aşağı gittiğidir. Sola ve aşağı olanı eksi yaz. Bileşenler birbirine diktir; vektörün büyüklüğü dik üçgenin hipotenüsüdür. 3 ile 4’ün bileşkesi 7 değil, 5’tir.')}`),

  bolum(3, 'Doğadaki temel kuvvetler', `
<table class="t"><tr><th>Temel kuvvet</th><th>Neyi açıklar?</th><th>Menzil</th><th>Günlük örnek</th></tr>
<tr><td><b>Güçlü nükleer</b></td><td>Proton ve nötronları çekirdekte bir arada tutar</td><td>Çok kısa, çekirdek içinde</td><td>Çekirdeğin dağılmaması</td></tr>
<tr><td><b>Elektromanyetik</b></td><td>Yüklü cisimler ve mıknatıslar arası; iter ya da çeker</td><td>Sonsuz</td><td>Sürtünme, ip gerilmesi, mıknatıs, şimşek</td></tr>
<tr><td><b>Zayıf nükleer</b></td><td>Bazı çekirdeklerin bozunması</td><td>Çok kısa, çekirdek içinde</td><td>Karbon-14 ile yaş tayini</td></tr>
<tr><td><b>Kütle çekim</b></td><td>Kütleler arası; yalnız çeker</td><td>Sonsuz</td><td>Ağırlık, gelgit, gezegenlerin dolanması</td></tr></table>
${kutu('sari', 'Sıralama', 'Şiddet: <b>güçlü nükleer &gt; elektromanyetik &gt; zayıf nükleer &gt; kütle çekim</b>. Kütle çekim en zayıfıdır ama gezegenler gibi büyük kütleler arasında belirleyici olur, çünkü yalnız çeker ve menzili sonsuzdur. Temas kuvvetleri (sürtünme, ip gerilmesi, hava direnci, elle itme) ayrı bir temel kuvvet değildir; atomlar arası elektromanyetik etkileşimden doğar.')}`),

  bolum(4, 'Hareketin temel kavramları', `
<div class="ikili s"><div>${sekil(fYuru(52), 'K’dan L’ye: yol 40 + 30 = 70 m. Yer değiştirme 50 m, K’dan L’ye çizilen ok.')}</div>
<table class="t"><tr><th>Kavram</th><th>Tanım</th><th>Tür</th></tr>
<tr><td>Konum</td><td>Referans noktasına göre yer</td><td>Vektörel</td></tr>
<tr><td>Alınan yol</td><td>İzlenen çizginin uzunluğu</td><td>Skaler</td></tr>
<tr><td>Yer değiştirme</td><td>İlk konumdan son konuma ok</td><td>Vektörel</td></tr>
<tr><td>Ortalama sürat</td><td>Alınan yol / süre</td><td>Skaler</td></tr>
<tr><td>Ortalama hız</td><td>Yer değiştirme / süre</td><td>Vektörel</td></tr></table></div>
<p>Düz bir yolda bir yönü $+$ seç: $\\Delta x = x_{son} - x_{ilk}$. Başladığı yere dönen cismin yer değiştirmesi ve ortalama hızı <b>sıfırdır</b>, alınan yolu ve ortalama sürati sıfır değildir. km/h’ten m/s’ye geçmek için 3,6’ya böl: 54 km/h = 15 m/s.</p>
${kutu('ana', 'Referans noktası', 'Düz yolda referans noktasını kaydırırsan ilk ve son konum aynı miktarda değişir; yer değiştirme ve alınan yol aynı kalır. Bir cismin durgun mu hareketli mi olduğu ise gözlemciye göredir: trende oturan yolcu trene göre durgun, perondaki kişiye göre hareketlidir.')}`),

  bolum(5, 'Hareket türleri', `
<table class="t"><tr><th>Tür</th><th>Nasıl anlarsın?</th><th>Örnekler</th></tr>
<tr><td><b>Öteleme</b></td><td>Cismin bütün noktaları aynı yönde, aynı miktarda yer değiştirir</td><td>Çekmece, asansör kabini, raylı sistemde vagon</td></tr>
<tr><td><b>Dönme</b></td><td>Cisim bir eksen çevresinde döner</td><td>Vantilatör pervanesi, saat akrebi, dönme dolap</td></tr>
<tr><td><b>Titreşim</b></td><td>Denge konumunun iki yanında gidip gelir</td><td>Gitar teli, salıncak, saat sarkacı</td></tr></table>
${kutu('sari', 'Birden fazla tür', 'Düz yolda ilerleyen bisikletin tekerleği hem kendi ekseni çevresinde <b>döner</b> hem de bisikletle birlikte <b>öteleme</b> yapar. Soruda “hepsini yazınız” diyorsa ikisini de yaz.')}`),

  hatalar([
    ['Dik iki vektörün bileşkesi büyüklükleri toplanarak bulunur: 6 N + 8 N = 14 N.', 'Dik vektörlerde dik üçgen kurulur: 6, 8, 10. Bileşke 10 N’dur. Düz toplama yalnız aynı yönde geçerlidir.'],
    ['Bileşkenin büyüklüğünü yazmak yeter.', 'Vektörel cevapta yön de puandır: “12 N” eksik, “12 N doğu” tamdır.'],
    ['Sürtünme ve hava direnci ayrı temel kuvvetlerdir.', 'İkisi de elektromanyetik kökenlidir. Dört temel kuvvet vardır.'],
    ['Ortalama hız = toplam yol / toplam süre.', 'Ortalama hız yer değiştirmeyle hesaplanır. Yolla hesaplanan ortalama sürattir.'],
    ['Salıncak ve sarkaç dönme hareketi yapar.', 'Tam tur atmazlar; denge konumunun iki yanında gidip gelirler: titreşim.'],
  ]),

  ornek(1, 'BİLEŞENLERE AYIRMA (MEB TARZI · 10 PUAN)', `
<div class="ikili s"><div>
<p>Kareli düzlemde bir cisme uygulanan $\\vec F$ kuvveti çizilmiştir.<br><b>a)</b> $\\vec F$ kuvvetinin yatay ve düşey bileşenlerini büyüklük ve yönleriyle yazınız. <i>(4 puan)</i><br><b>b)</b> $\\vec F$ kuvvetinin büyüklüğünü bulunuz. <i>(3 puan)</i><br><b>c)</b> Cisme $\\vec F$ ile birlikte uygulandığında bileşkeyi sıfır yapacak kuvvetin büyüklüğünü ve yönünü yazınız. <i>(3 puan)</i></p></div>
<div>${sekil(fBil(34))}</div></div>
<p><b>a)</b> F, 3 kare sola ve 4 kare yukarı gider. 1 kare = 20 N: yatay bileşen $F_x = 60$ N sola, düşey bileşen $F_y = 80$ N yukarı. <b>b)</b> Bileşenler diktir, dik üçgen 60-80-100: $F = 100$ N.</p>
<p><b>c)</b> Bileşkeyi sıfır yapan kuvvet $-\\vec F$’dir: <b>100 N</b>, bileşenleri 60 N sağa ve 80 N aşağı. Yani F ile aynı doğrultuda, zıt yönde.</p>
<p><i>Puanlama: a) her bileşen büyüklük 1 + yön 1. b) dik üçgeni kurmak 1, sonuç 2. c) büyüklük 1, yön 2.</i></p>`),

  ornek(2, 'GÜNLÜK HAYAT: SAHİLDE KOŞU (MEB TARZI · 10 PUAN)', `
<p>Defne düz bir sahil yolunda 1200 m doğuya 240 s’de koşuyor. Sonra dönüp 400 m batıya 160 s’de yürüyor.<br><b>a)</b> Alınan yolu ve yer değiştirmeyi bulunuz. <i>(4 puan)</i> &nbsp;<b>b)</b> Ortalama sürati ve ortalama hızı bulunuz. <i>(4 puan)</i> &nbsp;<b>c)</b> Bu dört nicelikten hangileri vektöreldir? <i>(2 puan)</i></p>
${sekil(fKos(96), 'Sayı doğrusunda bir aralık 100 m. İkinci ok, birincinin bittiği yerden başlar.')}
<p><b>a)</b> Yol $1200 + 400 = 1600$ m. Doğu $+$: yer değiştirme $+1200 - 400 = +800$, yani <b>800 m doğu</b>.</p>
<p><b>b)</b> Toplam süre $240 + 160 = 400$ s. Ortalama sürat $1600 / 400 = 4$ m/s. Ortalama hız $800 / 400 = 2$ m/s, <b>doğu</b>.</p>
<p><b>c)</b> Yer değiştirme ve ortalama hız vektöreldir; yol ve ortalama sürat skalerdir.</p>
<p><i>Puanlama: a) yol 2, yer değiştirme büyüklük 1 + yön 1. b) sürat 2, hız büyüklük 1 + yön 1. c) iki doğru nicelik 1 + 1.</i></p>`),

  `<h2 class="b"><span class="n">?</span>Sorular <span style="font-size:9.5pt;font-weight:600;color:#5b6684;margin-left:6px">Her soru 10 puan. Toplam 100.</span></h2>`,
  soru(1, { metin: 'Kareli düzlemde $\\vec K$ ve $\\vec L$ vektörleri verilmiştir.', sekil: fS1(44),
    kok: '$\\vec K + \\vec L$ bileşkesinin büyüklüğü kaç birimdir?', siklar: ['8', '12', '10', '14', '7'] }),
  soru(2, { metin: 'Bir öğrenci ders notlarında dört nicelik yazıyor:<br>I. Yer değiştirme &nbsp;&nbsp;II. Sürat &nbsp;&nbsp;III. Ağırlık &nbsp;&nbsp;IV. Kütle',
    kok: 'Bunlardan hangileri vektörel niceliktir?', siklar: ['I ve II', 'II ve IV', 'I, II ve III', 'I ve III', 'III ve IV'] }),
  soru(3, { metin: 'Bir cisme etki eden $\\vec F$ kuvveti kareli düzlemde çizilmiştir.', sekil: fS3(46),
    kok: '$\\vec F$ kuvveti için aşağıdakilerden hangisi doğrudur?', k: 1,
    siklar: ['Yatay bileşeni 8 N sola, düşey bileşeni 6 N yukarı, büyüklüğü 10 N', 'Yatay bileşeni 8 N sağa, düşey bileşeni 6 N yukarı, büyüklüğü 10 N', 'Yatay bileşeni 4 N sola, düşey bileşeni 3 N yukarı, büyüklüğü 5 N', 'Yatay bileşeni 8 N sola, düşey bileşeni 6 N yukarı, büyüklüğü 14 N', 'Yatay bileşeni 6 N sola, düşey bileşeni 8 N yukarı, büyüklüğü 10 N'] }),
  soru(4, { metin: 'Bir öğrenci günlük olayları sorumlu oldukları temel kuvvetle eşleştiriyor.', kok: 'Öğrencinin yaptığı eşleştirmelerden hangisi yanlıştır?', k: 1,
    siklar: ['Okyanuslarda gelgit olması → kütle çekim', 'Ayakkabı tabanı ile zemin arasındaki sürtünme → elektromanyetik', 'Çekirdekte proton ve nötronların bir arada durması → güçlü nükleer', 'Pusula iğnesinin kuzeyi göstermesi → elektromanyetik', 'Paraşütçüyü yavaşlatan hava direnci → kütle çekim'] }),
  soru(5, { metin: 'Cisimler öteleme, dönme ya da titreşim hareketi yapabilir. Bazı cisimler aynı anda birden fazla hareket türü gösterir.', kok: 'Aşağıdakilerden hangisinde hem dönme hem öteleme hareketi birlikte görülür?', k: 2,
    siklar: ['Duvar saatinin sarkacı', 'Düz yolda ilerleyen bisikletin tekerleği', 'Açılan bir çekmece', 'Yerinde dönen vantilatör pervanesi', 'Rüzgârda sallanan salıncak'] }),
  soru(6, { metin: 'Bir bisikletli K noktasından L noktasına şekildeki yolu izleyerek 100 s’de gidiyor.', sekil: fS6(46),
    kok: 'Bisikletlinin ortalama sürati ve ortalama hızının büyüklüğü kaç m/s’dir?', k: 3,
    siklar: ['Sürat 5, hız 7', 'Sürat 7, hız 7', 'Sürat 14, hız 10', 'Sürat 7, hız 5', 'Sürat 5, hız 5'] }),
  soru(7, { metin: '<b>Açık uçlu (10 puan).</b> Kareli düzlemde $\\vec A$, $\\vec B$ ve $\\vec C$ vektörleri verilmiştir.', sekil: fS7(80),
    kok: 'a) Her vektörün yatay ve düşey bileşenlerini yazınız. Sağ ve yukarı artıdır. <i>(3 puan)</i><br>b) $\\vec R = \\vec A + \\vec B + \\vec C$ bileşkesinin yatay ve düşey bileşenlerini bulunuz. <i>(3 puan)</i><br>c) $\\vec R$’nin büyüklüğünü bulunuz ve kareli düzlemde $\\vec A$’nın başlangıç noktasından itibaren nasıl çizileceğini yazınız. <i>(4 puan)</i>' }),
  soru(8, { metin: '<b>Açık uçlu (10 puan).</b> Aşağıdaki olaylar veriliyor:<br>a) Uluslararası Uzay İstasyonu’nun Dünya çevresinde dolanması<br>b) Yünlü kazağa sürtülen balonun duvara yapışması<br>c) Protonlar birbirini ittiği hâlde atom çekirdeğinin dağılmaması<br>d) Arkeologların karbon-14 bozunmasından yararlanarak yaş tayini yapması',
    kok: 'Her olayı açıklayan temel kuvveti yazıp kısa bir gerekçe veriniz. <i>(4 × 2 puan)</i><br>e) Dört temel kuvveti şiddetleri büyükten küçüğe olacak şekilde sıralayınız. <i>(2 puan)</i>' }),
  soru(9, { metin: '<b>Açık uçlu (10 puan).</b> Bir alışveriş merkezinin asansörü 6. kattan (zeminden 18 m yukarıda) harekete başlıyor. 6 s’de 12. kata (36 m) çıkıyor, orada 2 s bekliyor ve 10 s’de zemin kata (0 m) iniyor. Zemin kat referans noktası, yukarı yön artıdır.',
    kok: 'a) Asansörün ilk ve son konumunu yazınız. <i>(2 puan)</i><br>b) Toplam alınan yolu ve yer değiştirmeyi bulunuz. <i>(3 puan)</i><br>c) Bütün hareket boyunca ortalama sürati ve ortalama hızı bulunuz. <i>(4 puan)</i><br>d) Asansör kabininin yaptığı hareket hangi türdendir? <i>(1 puan)</i>' }),
  soru(10, { metin: '<b>Açık uçlu (10 puan).</b> Yatay düzlemdeki bir sandığa aynı doğrultuda $\\vec K$, $\\vec L$ ve $\\vec M$ kuvvetleri etki ediyor. Kuvvetler kareli düzlemde ölçekli çizilmiştir.', sekil: fS10(84),
    kok: 'a) $\\vec L$ ve $\\vec M$ kuvvetlerini $\\vec K$ cinsinden yazınız. <i>(4 puan)</i><br>b) Üç kuvvetin bileşkesinin büyüklüğünü ve yönünü bulunuz. <i>(3 puan)</i><br>c) Bileşkeyi sıfır yapmak için sandığa uygulanması gereken dördüncü kuvvetin büyüklüğünü ve yönünü yazınız. <i>(3 puan)</i>' }),

  cevaplar([
    ['C', 'K: 5 sağa, 2 yukarı. L: 1 sağa, 6 yukarı. Bileşke: $5 + 1 = 6$ sağa, $2 + 6 = 8$ yukarı. Dik üçgen 6-8-10: <b>10 birim</b>. 14, bileşenleri düz toplamaktan gelen yanlıştır.'],
    ['D', 'Yer değiştirme ve ağırlık yönü olan niceliklerdir: vektörel. Sürat ve kütle skalerdir.'],
    ['A', 'F, 4 kare sola ve 3 kare yukarı gider. 1 kare = 2 N: yatay 8 N sola, düşey 6 N yukarı. Dik üçgen 6-8-10: 10 N.'],
    ['E', 'Hava direnci, hava molekülleriyle paraşüt arasındaki elektromanyetik etkileşimden doğar. Paraşütçüyü aşağı çeken kütle çekimdir, yavaşlatan değil. Diğer eşleştirmeler doğrudur.'],
    ['B', 'Tekerlek ekseni çevresinde döner ve bisikletle birlikte ilerler: dönme ve öteleme. Sarkaç ve salıncak titreşim, çekmece öteleme, yerinde dönen pervane yalnız dönme yapar.'],
    ['D', 'Yol: $2 + 8 + 4 = 14$ kare $= 700$ m. Yer değiştirme: 8 kare doğu, 6 kare kuzey; dik üçgen 6-8-10, 10 kare $= 500$ m. Ortalama sürat $700/100 = 7$ m/s, ortalama hız $500/100 = 5$ m/s.'],
    ['–', 'a) A: (4, 2). B: (−3, 3). C: (2, −1). <i>(her vektör 1)</i><br>b) Yatay: $4 - 3 + 2 = 3$. Düşey: $2 + 3 - 1 = 4$. $\\vec R$ = (3, 4). <i>(yatay 1, düşey 1, R’yi yazmak 1)</i><br>c) Dik üçgen 3-4-5: $R = 5$ birim. A’nın başlangıç noktasından 3 kare sağa ve 4 kare yukarıdaki noktaya çizilen oktur. <i>(büyüklük 2, çizim 2)</i>'],
    ['–', 'a) Kütle çekim: Dünya istasyonu kendine doğru çeker. b) Elektromanyetik: sürtünmeyle yüklenen balon duvarı çeker. c) Güçlü nükleer: çekirdekteki parçacıkları bir arada tutar, elektriksel itmeden şiddetlidir. d) Zayıf nükleer: bozunmalardan sorumludur. <i>(her biri kuvvet 1, gerekçe 1)</i><br>e) Güçlü nükleer > elektromanyetik > zayıf nükleer > kütle çekim. <i>(2)</i>'],
    ['–', 'a) İlk konum $+18$ m, son konum $0$ m. <i>(1 + 1)</i><br>b) Yol: $18 + 36 = 54$ m. Yer değiştirme: $0 - 18 = -18$ m, yani 18 m aşağı. <i>(yol 1, yer değiştirme büyüklük 1 + yön 1)</i><br>c) Toplam süre $6 + 2 + 10 = 18$ s (bekleme dahil). Ortalama sürat $54/18 = 3$ m/s. Ortalama hız $18/18 = 1$ m/s, aşağı. <i>(2 + 2)</i><br>d) Öteleme: kabinin bütün noktaları aynı miktarda yer değiştirir. <i>(1)</i>'],
    ['–', 'Doğu $+$, 1 kare = 5 N: K = 10 N batı, L = 30 N doğu, M = 5 N batı.<br>a) L, K’nın 3 katı uzunlukta ve ters yönde: $\\vec L = -3\\vec K$. M, K’nın yarısı ve aynı yönde: $\\vec M = \\tfrac{1}{2}\\vec K$. <i>(2 + 2)</i><br>b) $-10 + 30 - 5 = +15$: <b>15 N doğu</b>. <i>(büyüklük 2, yön 1)</i><br>c) Bileşkenin zıttı: <b>15 N batı</b>. <i>(büyüklük 1, yön 2)</i>'],
  ]),
  sonraki('Yazılıdan sonra: Hareket türleri ve pekiştirme'),
].join('\n');

// --- Instagram slaytları (kapak ve son CTA otomatik) ---
const slaytlar = [
  { pill: '2. YAZILI · 4 OCAK', h: 'Yazılıda <em>ne çıkıyor?</em>', lst: ['<b>Vektörler, temel kuvvetler, hareketin temel kavramları</b>: 5 senaryonun hepsinde', '<b>Hareket türleri</b>: senaryo 1, 2 ve 5’te', '<b>Nicelikler</b>: senaryo 3, 4 ve 5’te', '<b>Alt dallar ve kariyer</b>: bazı senaryolarda 1 soru'] },
  { pill: 'VEKTÖRLER', h: 'Uç uca ekle, <em>baştan sona çiz</em>', svg: fUc(), bd: '$\\vec A$ = (5, 1), $\\vec B$ = (−2, 3). Bileşke $\\vec R$ = (3, 4), büyüklüğü <b>5 birim</b>.' },
  { pill: 'BİLEŞENLER', h: 'Bileşenlere ayır, <em>dik üçgenle bul</em>', svg: fBil(), bd: 'Yatay <b>60 N sola</b>, düşey <b>80 N yukarı</b>. Büyüklük: 60-80-100, yani <b>100 N</b>.' },
  { pill: 'TEMEL KUVVETLER', h: 'Dört kuvvet, <em>tek sıralama</em>', lst: ['<b>Güçlü nükleer</b>: çekirdeği bir arada tutar.', '<b>Elektromanyetik</b>: iter ve çeker. Sürtünme de bundan.', '<b>Zayıf nükleer</b>: çekirdek bozunması.', '<b>Kütle çekim</b>: yalnız çeker, en zayıfı.'] },
  { pill: 'GÜNLÜK HAYATTA', h: 'Sahilde koşu: <em>sürat mi, hız mı?</em>', svg: fKos(), bd: 'Yol 1600 m, süre 400 s: <b>sürat 4 m/s</b>. Yer değiştirme 800 m doğu: <b>hız 2 m/s doğu</b>.' },
  { pill: 'HAREKET TÜRLERİ', h: 'Öteleme, dönme, <em>titreşim</em>', lst: ['Çekmece, asansör kabini → <b>öteleme</b>', 'Vantilatör pervanesi, saat akrebi → <b>dönme</b>', 'Gitar teli, salıncak → <b>titreşim</b>', 'İlerleyen tekerlek → <b>dönme + öteleme</b>'] },
  { pill: 'SIRA SENDE', h: 'Bileşke <em>kaç birim?</em>', svg: fS1(), bd: '<b>A)</b> 8 &nbsp; <b>B)</b> 12 &nbsp; <b>C)</b> 10 &nbsp; <b>D)</b> 14 &nbsp; <b>E)</b> 7', bant: ['Cevabını yorumlara yaz 👇', 'Çözüm PDF’te'] },
  { pill: 'DİKKAT', h: 'Puan kaybettiren <em>3 hata</em>', lst: ['<span class="x">✗</span> Dik 6 N ile 8 N: 14 N. <span class="v">✓</span> Dik üçgen: <b>10 N</b>.', '<span class="x">✗</span> Ortalama hız = yol / süre. <span class="v">✓</span> <b>Yer değiştirme</b> / süre.', '<span class="x">✗</span> Sürtünme ayrı bir temel kuvvet. <span class="v">✓</span> <b>Elektromanyetik</b> kökenli.'] },
];

module.exports = {
  sinif: 9, no: 8, gun: 'Pazartesi', yazili: true, yaziliNo: 2,
  slug: '9-fizik-notlari-8-2-yazili-son-tekrar',
  konuKisa: '2. yazılıya son tekrar',
  pdfBaslik: '2. Yazılıya Son Tekrar',
  baslik: '2. Yazılıya Son Tekrar',
  alt: 'Vektörler, doğadaki temel kuvvetler, hareketin temel kavramları ve hareket türleri. Konu özeti, 5 sık hata, 2 çözümlü örnek, 10 soru ve puanlama.',
  slaytBaslik: '2. yazılıya <em>son tekrar</em>',
  slaytAlt: 'Vektörler, temel kuvvetler, hareket.',
  promoKonu: 'Vektörler ve hareket',
  pdfOzet: 'Konu özeti, 5 sık hata, 2 çözümlü örnek, <b>10 soru ve puanlama.</b>',
  govde, slaytlar,
  aciklama: `Fizik yazılısına 1 hafta kaldı ⏳ 9. sınıflar, 4 Ocak’taki 2. yazılı için son tekrar burada.

Kaydır, yazılıdan önce şunları kontrol et:
✅ Beş MEB senaryosunda hangi konudan soru var?
✅ Uç uca ekleme ve bileşenlere ayırma
✅ Dört temel kuvvet ve sıralaması
✅ Sürat mi, hız mı?
✅ Öteleme, dönme, titreşim
❌ Puan kaybettiren 3 hata
❓ 7. slaytta bir mini soru

📄 Not #8 ücretsiz PDF olarak hazır. Konu özeti, 5 sık hata, 2 çözümlü örnek, 6 test sorusu, 4 açık uçlu soru, çözümler ve puanlama içeriyor.
1) Takip et
2) Profildeki linke dokun
3) 9. sınıf bölümünden notu indir (üyelik yok)

Hazır 3 günlük plan istersen Yazılıya 3 Gün Kala 9 kitapçığı sitede.

7. slayttaki sorunun cevabını yorumlara yaz 👇 Yazılıya girecek arkadaşına gönder.
Her Pazartesi 9. sınıf için yeni not.

#9sınıf #9sınıffizik #fizik #fiziknotları #yazılı #ortakyazılı #vektörler #maarifmodeli #benfizikyapamiyorum`,
  ilkYorum: '📌 PDF profildeki linkte: benfizikyapamiyorum.com/ucretsiz/pdf. 7. slaytın cevabı PDF’in çözüm sayfasında (1. soru). Yazılında başarılar!',
  hub: {
    etiket: '9. SINIF · MAARİF MODELİ · NOT #8',
    baslik: '2. yazılıya son tekrar: vektörler, temel kuvvetler ve hareket',
    aciklama: 'MEB senaryolarına göre konu özeti, 5 sık hata, 2 çözümlü örnek, 10 soru, çözümler ve puanlama.',
    takvimLink: 'Not #8 · 2. yazılıya son tekrar ↓',
    tarih: '2026-12-28',
    devam: { href: '/yazili-3-gun-kala.html#sinif-sec', img: '/img/yazili3gun/kapak-9-2.webp', lab: 'not9_y3g', b: 'Devamı: Yazılıya 3 Gün Kala · 9. sınıf', span: '3 günlük plan, MEB tarzı sorular, prova yazılısı', em: '₺199 →' },
  },
};
