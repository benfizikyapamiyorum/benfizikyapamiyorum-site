// 9. sınıf, 1. dönem 2. yazılı: "Sınav Çalışması" (tam) ve "Acil Sınav Çalışması" (acil) sunumlarının ortak içeriği.
// Kapsam: MEB konu-soru dağılım tablosu, 1. dönem 2. ortak yazılı, 5 senaryo (ucretsiz/9-Sinif-MEB-Senaryolari.pdf).
// Sorular MEB ders kitabı tipinde (a, b, c maddeli, puanlı); sayılar bizim, sonuçlar tam sayı.
'use strict';
const T = '#b06a3b', N = '#1d3b8f', G = '#244f40', M = '#7a3b8f', K = '#a33a2a', S = '#173430', GR = '#6b7d76';
const yz = (x, y, t, renk = S, boy = 22, a = 'start', w = 800) => `<text x="${x}" y="${y}" font-size="${boy}" font-weight="${w}" fill="${renk}" text-anchor="${a}">${t}</text>`;
const harita = (bas, sat, top) => `<table class="harita"><thead><tr><th style="text-align:left">Konu</th>${bas.map(b => `<th>${b}</th>`).join('')}</tr></thead><tbody>${sat.map(r => `<tr class="${r[2] || ''}"><td style="text-align:left">${r[0]}</td>${r[1].map(c => `<td class="c">${c || '–'}</td>`).join('')}</tr>`).join('')}<tr class="h5"><td style="text-align:left"><b>Toplam soru</b></td>${top.map(c => `<td class="c">${c}</td>`).join('')}</tr></tbody></table>`;
const SEN = ['S1', 'S2', 'S3', 'S4', 'S5'];

function sekiller(k) {
  // Sandık ve aynı doğrultudaki üç kuvvet
  const sSandik = k.svg(560, 250,
    `<line x1="20" y1="170" x2="540" y2="170" stroke="${GR}" stroke-width="3"/>` + k.kutu(280, 128, 88) + yz(280, 136, 'sandık', S, 20, 'middle') +
    k.ok({ x1: 326, y1: 110, x2: 446, y2: 110, renk: N, ad: 'F1', etiket: '30 N', ex: 44, ey: 10 }) +
    k.ok({ x1: 326, y1: 146, x2: 406, y2: 146, renk: G, ad: 'F2', etiket: '20 N', ex: 44, ey: 10 }) +
    k.ok({ x1: 234, y1: 128, x2: 74, y2: 128, renk: K, ad: 'F3', etiket: '40 N', ex: 10, ey: -18 }) +
    k.ok({ x1: 260, y1: 222, x2: 300, y2: 222, renk: T, ad: 'R', etiket: 'R = 10 N', ex: 70, ey: 10, gizli: true }) +
    yz(30, 40, 'batı', GR, 20) + yz(530, 40, 'doğu', GR, 20, 'end'));

  // Kareli düzlemde uç uca ekleme: K = (1, 3), L = (3, 0)
  const g1 = k.kare({ x0: 0, x1: 5, y0: 0, y1: 4, u: 78, eksen: false });
  const sUcuca = k.svg(g1.w, g1.h, g1.zemin +
    g1.v({ ad: 'K', from: [0, 0], to: [1, 3], renk: N, etiket: 'K', ex: -30, ey: -8 }) +
    g1.v({ ad: 'L', from: [0, 0], to: [3, 0], renk: G, etiket: 'L', ex: -60, ey: -16 }) +
    g1.v({ ad: 'L2', from: [1, 3], to: [4, 3], renk: G, etiket: 'L', ex: -60, ey: -16, gizli: true }) +
    g1.v({ ad: 'R', from: [0, 0], to: [4, 3], renk: T, etiket: 'K + L', ex: 26, ey: 44, gizli: true }));

  // Birbirine dik iki kuvvet: 1 kare = 2 N
  const g2 = k.kare({ x0: 0, x1: 4, y0: 0, y1: 5, u: 66, eksen: false });
  const sDik = k.svg(g2.w, g2.h, g2.zemin +
    g2.v({ ad: 'F1', from: [0, 0], to: [3, 0], renk: N, etiket: '6 N', ex: -70, ey: -16 }) +
    g2.v({ ad: 'F2', from: [0, 0], to: [0, 4], renk: G, etiket: '8 N', ex: 46, ey: 30 }) +
    g2.kesik([3, 0], [3, 4], GR, 'R', true) + g2.kesik([0, 4], [3, 4], GR, 'R', true) +
    g2.v({ ad: 'R', from: [0, 0], to: [3, 4], renk: T, etiket: 'R', ex: 30, ey: 10, gizli: true }));

  // Ali'nin yolu: ev 0, 400 m, okul yönünde 600 m
  const X = m => 40 + m * 0.78;
  const sAli = k.svg(560, 260,
    `<line x1="${X(0)}" y1="150" x2="${X(640)}" y2="150" stroke="${GR}" stroke-width="3"/>` +
    [0, 200, 400, 600].map(m => `<line x1="${X(m)}" y1="140" x2="${X(m)}" y2="160" stroke="${GR}" stroke-width="3"/>${yz(X(m), 190, m + ' m', GR, 19, 'middle', 700)}`).join('') +
    yz(X(0), 232, 'ev', S, 22, 'middle') +
    k.ok({ x1: X(0), y1: 110, x2: X(600), y2: 110, renk: N, ad: 'git', kalin: 6, etiket: '600 m', ex: -230, ey: -14 }) +
    k.ok({ x1: X(600), y1: 78, x2: X(400), y2: 78, renk: K, ad: 'don', kalin: 6, etiket: '200 m', ex: 80, ey: -14 }) +
    k.ok({ x1: X(0), y1: 40, x2: X(400), y2: 40, renk: T, ad: 'yd', kalin: 6, etiket: 'yer değiştirme', ex: -150, ey: -12, gizli: true }));

  // 30 m doğu, 40 m kuzey: 1 kare = 10 m
  const g3 = k.kare({ x0: 0, x1: 4, y0: 0, y1: 5, u: 66, eksen: false });
  const sDK = k.svg(g3.w, g3.h, g3.zemin +
    g3.v({ ad: 'a', from: [0, 0], to: [3, 0], renk: N, etiket: '30 m', ex: -80, ey: -16 }) +
    g3.v({ ad: 'b', from: [3, 0], to: [3, 4], renk: G, etiket: '40 m', ex: 52, ey: 110 }) +
    g3.v({ ad: 'yd', from: [0, 0], to: [3, 4], renk: T, etiket: '50 m', ex: -110, ey: 70, gizli: true }));

  // Dört temel kuvvet kartları
  const kart = (x, y, ad, alt, renk, id) => `<g class="vek" data-ad="${id}"><rect x="${x}" y="${y}" width="540" height="84" rx="12" fill="#fff" stroke="${renk}" stroke-width="3"/><rect x="${x}" y="${y}" width="12" height="84" rx="6" fill="${renk}"/>${yz(x + 28, y + 36, ad, renk, 24)}${yz(x + 28, y + 64, alt, S, 17, 'start', 700)}</g>`;
  const sDort = k.svg(560, 392,
    kart(10, 8, 'Güçlü nükleer kuvvet', 'Çekirdeği bir arada tutar. Yalnızca çekirdek düzeyinde.', K, 'gn') +
    kart(10, 104, 'Zayıf nükleer kuvvet', 'Çekirdeği kararsız yapar. Yalnızca çekirdek düzeyinde.', M, 'zn') +
    kart(10, 200, 'Elektromanyetik kuvvet', 'Yükler ve mıknatıslar arasında.', N, 'em') +
    kart(10, 296, 'Kütle çekim kuvveti', 'Kütleler arasında. Ağırlığın sebebi.', G, 'kc'));
  return { sSandik, sUcuca, sDik, sAli, sDK, sDort };
}

const HARITA = harita(SEN, [
  ['Vektörler: aynı doğrultu', [1, 1, 1, 1, 1], 'h5'],
  ['Vektörlerde toplama ve bileşenler', [1, 1, 1, 1, 1], 'h5'],
  ['Doğadaki temel kuvvetler', [1, 1, 1, 1, 1], 'h5'],
  ['Konum, yol, yer değiştirme, sürat, hız', [1, 2, 1, 2, 2], 'h5'],
  ['Hareket türleri', [1, 1, 0, 0, 1], 'h4'],
  ['Temel ve türetilmiş nicelikler', [0, 0, 1, 1, 1], 'h4'],
  ['Skaler ve vektörel nicelikler', [0, 0, 1, 1, 0], 'h3'],
  ['Fiziğin alt dalları', [1, 0, 1, 0, 0], 'h3'],
  ['Fizikle ilgili kariyer', [0, 1, 0, 0, 1], 'h3'],
], [6, 7, 7, 7, 8]);

// ---- Sorular (iki sunumda da kullanılanlar fonksiyon olarak) ----
const sorular = (k, s) => ({
  ayniDogrultu: () => k.soru({
    etiket: 'DERS KİTABI TİPİ', kod: 'FİZ.9.2.3', baslik: 'Sandığı kim kazanır?', sekil: s.sSandik,
    baglam: 'Yatay zemindeki sandığa aynı doğrultuda üç kuvvet uygulanıyor: 30 N doğu, 20 N doğu ve 40 N batı.',
    maddeler: [
      { metin: 'Doğu yönündeki kuvvetlerin bileşkesi kaç N’dır?', puan: '3 puan', adimlar: [{ metin: 'Aynı yönlü vektörler toplanır: 30 + 20', vurgu: 'F1,F2' }], cevap: '50 N, doğu' },
      { metin: 'Üç kuvvetin bileşkesinin büyüklüğü ve yönü nedir?', puan: '4 puan', adimlar: [{ metin: 'Zıt yönlü vektörler çıkarılır: 50 − 40', vurgu: 'F3' }], cevap: 'R = 10 N, doğu. Yön, büyük olanın yönüdür.', cevapVurgu: 'R' },
      { metin: 'Sandığın dengede kalması için dördüncü kuvvet ne olmalıdır?', puan: '3 puan', cevap: '10 N, batı. Bileşkeyle eşit büyüklükte ve zıt yönlü.' },
    ],
  }),
  ucUca: () => k.soru({
    etiket: 'KARELİ DÜZLEM', kod: 'FİZ.9.2.4', baslik: 'Uç uca ekleme', sekil: s.sUcuca,
    baglam: `Kareli düzlemde ${k.V('K')} ve ${k.V('L')} vektörleri verilmiştir. Her kare 1 birimdir.`,
    maddeler: [
      { metin: `${k.V('K')} + ${k.V('L')} vektörünü uç uca ekleme yöntemiyle çiziniz.`, puan: '4 puan', adimlar: [{ metin: `${k.V('L')} vektörü, ${k.V('K')} vektörünün ucuna taşınır. Büyüklüğü ve yönü değişmez.`, vurgu: 'L2' }], cevap: `Bileşke, ${k.V('K')} vektörünün başlangıcından ${k.V('L')} vektörünün ucuna çizilir.`, cevapVurgu: 'L2,R' },
      { metin: 'Bileşkenin yatay ve düşey bileşenleri kaç birimdir?', puan: '3 puan', adimlar: ['Yatay: 1 + 3 = 4 birim', 'Düşey: 3 + 0 = 3 birim'], cevap: 'Yatay 4 birim, düşey 3 birim', cevapVurgu: 'L2,R' },
      { metin: 'Bileşkenin büyüklüğü kaç birimdir?', puan: '3 puan', cevap: '5 birim. Dik kenarları 3 ve 4 olan üçgen.', cevapVurgu: 'L2,R' },
    ],
  }),
  dik: () => k.soru({
    etiket: 'PARALELKENAR', kod: 'FİZ.9.2.4', baslik: 'Birbirine dik iki kuvvet', sekil: s.sDik,
    baglam: 'Bir cisme aynı noktadan 6 N doğu ve 8 N kuzey yönlü iki kuvvet uygulanıyor. Kareli düzlemde her kare 2 N’dır.',
    maddeler: [
      { metin: 'Bileşke kuvveti paralelkenar yöntemiyle çiziniz ve büyüklüğünü bulunuz.', puan: '4 puan', adimlar: [{ metin: 'Paralelkenar tamamlanır, ortak başlangıçtan çıkan köşegen bileşkedir.', vurgu: 'R' }, 'Köşegen 5 kare: 5 × 2'], cevap: 'R = 10 N. Dik kenarlar 6 ve 8.', cevapVurgu: 'R' },
      { metin: 'Bu iki kuvvet aynı yönlü olsaydı bileşke kaç N olurdu?', puan: '3 puan', cevap: '6 + 8 = 14 N. Bileşkenin en büyük değeri.' },
      { metin: 'Zıt yönlü olsaydı bileşke kaç N olurdu?', puan: '3 puan', cevap: '8 − 6 = 2 N. Bileşkenin en küçük değeri.' },
    ],
  }),
  temel: () => k.soru({
    etiket: 'EŞLEŞTİR', kod: 'FİZ.9.2.5', baslik: 'Hangi temel kuvvet?',
    baglam: 'Tablodaki her olay, doğadaki dört temel kuvvetten biriyle açıklanır.',
    tablo: { basliklar: ['Olay', 'Temel kuvvet'], doldur: 0, satirlar: [
      ['Daldan kopan elmanın yere düşmesi', 'Kütle çekim'],
      ['Saça sürtülen tarağın kâğıt parçalarını çekmesi', 'Elektromanyetik'],
      ['Protonların ve nötronların çekirdekte bir arada durması', 'Güçlü nükleer'],
      ['Bir çekirdeğin kararsız olup başka parçacıklara dönüşmesi', 'Zayıf nükleer'],
      ['Ay’ın Dünya çevresinde dolanması', 'Kütle çekim'],
      ['Mıknatısın buzdolabı kapağına yapışması', 'Elektromanyetik'],
    ] },
    maddeler: [
      { metin: 'Her olayın karşısına ilgili temel kuvveti yazınız.', puan: '6 puan', cevap: 'Anahtar sözcükler: kütle, yük ya da mıknatıs, çekirdek.' },
      { metin: 'Hangi temel kuvvetler yalnızca atom çekirdeği düzeyinde etkilidir?', puan: '2 puan', cevap: 'Güçlü nükleer kuvvet ve zayıf nükleer kuvvet.' },
      { metin: 'Güçlü ve zayıf nükleer kuvvetin farkını yazınız.', puan: '2 puan', cevap: 'Güçlü nükleer kuvvet çekirdeğin yapısını korur. Zayıf nükleer kuvvet çekirdeğin yapısında değişime neden olur.' },
    ],
  }),
  ali: () => k.soru({
    etiket: 'DERS KİTABI TİPİ', kod: 'FİZ.9.2.6', baslik: 'Unutulan kitap', sekil: s.sAli,
    baglam: 'Ali evden okula doğru doğrusal yolda 600 m yürüyor. Kitabını unuttuğunu fark edip 200 m geri dönüyor ve duruyor. Hareket 400 s sürüyor.',
    maddeler: [
      { metin: 'Ali’nin aldığı yol kaç metredir?', puan: '2 puan', adimlar: [{ metin: '600 + 200', vurgu: 'git,don' }], cevap: '800 m' },
      { metin: 'Yer değiştirmesinin büyüklüğü ve yönü nedir?', puan: '3 puan', adimlar: ['Son konum − ilk konum: 400 − 0'], cevap: '400 m, okul yönünde', cevapVurgu: 'yd' },
      { metin: 'Ortalama sürati kaç m/s’dir?', puan: '2 puan', adimlar: ['Alınan yol / süre: 800 / 400'], cevap: '2 m/s' },
      { metin: 'Ortalama hızının büyüklüğü kaç m/s’dir?', puan: '3 puan', adimlar: ['Yer değiştirme / süre: 400 / 400'], cevap: '1 m/s, okul yönünde', cevapVurgu: 'yd' },
    ],
  }),
  dogKuzey: () => k.soru({
    etiket: 'KARELİ DÜZLEM', kod: 'FİZ.9.2.6', baslik: 'Önce doğu, sonra kuzey', sekil: s.sDK,
    baglam: 'Bir öğrenci 30 m doğuya, ardından 40 m kuzeye yürüyor. Hareket 10 s sürüyor. Kareli düzlemde her kare 10 m’dir.',
    maddeler: [
      { metin: 'Alınan yol kaç metredir?', puan: '2 puan', adimlar: [{ metin: '30 + 40', vurgu: 'a,b' }], cevap: '70 m' },
      { metin: 'Yer değiştirmenin büyüklüğü kaç metredir?', puan: '3 puan', adimlar: [{ metin: 'İlk konumdan son konuma çizilen vektör. Dik kenarlar 30 ve 40.', vurgu: 'yd' }], cevap: '50 m', cevapVurgu: 'yd' },
      { metin: 'Ortalama süratini ve ortalama hızının büyüklüğünü bulunuz.', puan: '5 puan', adimlar: ['Sürat: 70 / 10', 'Hız: 50 / 10'], cevap: 'Ortalama sürat 7 m/s, ortalama hız 5 m/s', cevapVurgu: 'yd' },
    ],
  }),
  hareketDY: () => k.soru({
    etiket: 'DOĞRU MU, YANLIŞ MI?', kod: 'FİZ.9.2.6', baslik: 'Kavramları karıştırma',
    baglam: 'Bir koşucu 400 m’lik pistte tam bir turu 80 s’de tamamlayıp başladığı noktaya dönüyor.',
    tablo: { basliklar: ['İfade', 'D / Y'], doldur: 0, satirlar: [
      ['Koşucunun aldığı yol 400 m’dir.', 'D'],
      ['Koşucunun yer değiştirmesi 400 m’dir.', 'Y'],
      ['Ortalama sürati 5 m/s’dir.', 'D'],
      ['Ortalama hızı 5 m/s’dir.', 'Y'],
      ['Yer değiştirme, alınan yoldan büyük olabilir.', 'Y'],
      ['Sürat skaler, hız vektörel niceliktir.', 'D'],
    ] },
    maddeler: [
      { metin: 'İfadelerin karşısına D ya da Y yazınız.', puan: '6 puan', cevap: 'Başladığı yere dönen cismin yer değiştirmesi ve ortalama hızı sıfırdır.' },
      { metin: 'Yanlış ifadeleri düzeltiniz.', puan: '4 puan', cevap: 'Yer değiştirme 0. Ortalama hız 0. Yer değiştirmenin büyüklüğü alınan yoldan büyük olamaz.' },
    ],
  }),
  turler: () => k.soru({
    etiket: 'EŞLEŞTİR', kod: 'FİZ.9.2.7', baslik: 'Hangi hareket türü?',
    baglam: 'Hareket türleri: öteleme, dönme ve titreşim.',
    tablo: { basliklar: ['Örnek', 'Hareket türü'], doldur: 0, satirlar: [
      ['Katlar arasında inip çıkan asansör kabini', 'Öteleme'],
      ['Çalışan vantilatörün pervanesi', 'Dönme'],
      ['Vurulan gitar teli', 'Titreşim'],
      ['Salıncakta sallanan çocuk', 'Titreşim'],
      ['Saatin yelkovanı', 'Dönme'],
      ['Balkondan düşen saksı', 'Öteleme'],
    ] },
    maddeler: [
      { metin: 'Her örneğin karşısına hareket türünü yazınız.', puan: '6 puan', cevap: 'Öteleme: bütün parçalar birlikte, aynı yönde. Dönme: sabit bir nokta etrafında. Titreşim: denge konumu etrafında gidip gelme.' },
      { metin: 'Salıncağın hareketi neden titreşimdir?', puan: '4 puan', cevap: 'Çünkü çocuk, denge konumundan geçerek iki yana gidip gelir.' },
    ],
  }),
  nicelik: () => k.soru({
    etiket: 'SINIFLANDIR', kod: 'FİZ.9.2.1, FİZ.9.2.2', baslik: 'Temel mi, türetilmiş mi? Skaler mi, vektörel mi?',
    baglam: 'Bazı senaryolarda 1. yazılı konularından da soru gelir.',
    tablo: { basliklar: ['Nicelik', 'Sınıfı'], doldur: 0, satirlar: [
      ['Kütle', 'Temel, skaler'],
      ['Zaman', 'Temel, skaler'],
      ['Sıcaklık', 'Temel, skaler'],
      ['Sürat', 'Türetilmiş, skaler'],
      ['Hız', 'Türetilmiş, vektörel'],
      ['Kuvvet', 'Türetilmiş, vektörel'],
    ] },
    maddeler: [
      { metin: 'Niceliklerin karşısına temel ya da türetilmiş, skaler ya da vektörel olduğunu yazınız.', puan: '6 puan', cevap: 'Yedi temel nicelik: uzunluk, kütle, zaman, sıcaklık, elektrik akımı, madde miktarı, ışık şiddeti.' },
      { metin: 'Skaler ve vektörel niceliğin farkı nedir?', puan: '4 puan', cevap: 'Skaler nicelik yalnızca büyüklükle, vektörel nicelik büyüklük ve yönle ifade edilir.' },
    ],
  }),
  altDal: () => k.soru({
    etiket: 'EŞLEŞTİR', kod: 'FİZ.9.1.2, FİZ.9.1.4', baslik: 'Fiziğin alt dalları ve kariyer',
    baglam: 'Bazı senaryolarda 1. üniteden bir soru vardır.',
    tablo: { basliklar: ['Konu ya da araç', 'Alt dal'], doldur: 0, satirlar: [
      ['Köprünün dengesi, aracın hareketi', 'Mekanik'],
      ['Buzdolabı, ısı iletimi', 'Termodinamik'],
      ['Gözlük, dürbün, fiber optik kablo', 'Optik'],
      ['Mıknatıs, elektrik motoru', 'Elektromanyetizma'],
      ['Kristal yapı, yarı iletken', 'Katı hâl fiziği'],
      ['Radyasyon, nükleer santral', 'Nükleer fizik'],
    ] },
    maddeler: [
      { metin: 'Her satırın karşısına ilgili alt dalı yazınız.', puan: '6 puan', cevap: 'Diğer alt dallar: atom fiziği, yüksek enerji ve plazma fiziği.' },
      { metin: 'Fizikle ilgili çalışma yapılan üç kurum yazınız.', puan: '4 puan', cevap: 'TÜBİTAK, TENMAK, TUA, ASELSAN, CERN, NASA, ESA kurumlarından üçü.' },
    ],
  }),
});

module.exports = {
  tam: (k) => {
    const s = sekiller(k), q = sorular(k, s);
    return [
      k.kapak({ etiket: '9. SINIF FİZİK, 1. DÖNEM 2. YAZILI', baslik: 'Sınav çalışması.', vurgu: 'MEB senaryolarındaki her konudan soru.', aciklama: 'Vektörler, doğadaki temel kuvvetler, konum, yol, yer değiştirme, sürat, hız ve hareket türleri. Sorular ders kitabı tipinde, cevaplar adım adım.' }),
      k.konu({
        etiket: 'SINAV HARİTASI', kod: 'MEB konu-soru dağılım tablosu', baslik: 'Hangi konudan kaç soru?', sekil: HARITA,
        maddeler: [
          'MEB bu sınav için beş senaryo yayımladı. Okulun bunlardan birini seçer. Senaryonu fizik öğretmenine sor.',
          'Vektörler, temel kuvvetler ve hareket kavramları her senaryoda var.',
          'En çok soru konum, yol, yer değiştirme, sürat ve hızdan gelir.',
          'Sınavda 6 ile 8 arasında açık uçlu soru olur.',
        ],
      }),
      q.ayniDogrultu(), q.ucUca(), q.dik(), q.temel(),
      k.konu({
        etiket: 'HATIRLA', kod: 'FİZ.9.2.6', baslik: 'Yol, yer değiştirme, sürat, hız', sekil: s.sAli,
        maddeler: [
          { metin: '<b>Alınan yol:</b> izlenen yolun toplam uzunluğudur. Skalerdir.', vurgu: 'git,don' },
          { metin: '<b>Yer değiştirme:</b> ilk konumdan son konuma çizilen vektördür. Son konum − ilk konum.', vurgu: 'yd' },
          { formul: 'Ortalama sürat = alınan yol / süre', aciklama: 'Skalerdir. Birimi m/s.' },
          { formul: 'Ortalama hız = yer değiştirme / süre', aciklama: 'Vektöreldir. Yönü, yer değiştirmenin yönüdür.' },
        ],
      }),
      q.ali(), q.dogKuzey(), q.hareketDY(), q.turler(), q.nicelik(), q.altDal(),
      k.konu({
        etiket: 'SON KONTROL', baslik: 'Puan kaybettiren beş yer',
        maddeler: [
          'Vektör sorusunda yalnızca sayı yazma. Yönü de yaz: 10 N, doğu.',
          'Sürat sorulursa alınan yolu, hız sorulursa yer değiştirmeyi kullan.',
          'Başladığı yere dönen cismin yer değiştirmesi ve ortalama hızı sıfırdır.',
          'Güçlü nükleer kuvvet çekirdeği korur, zayıf nükleer kuvvet çekirdeği değiştirir.',
          'Birimi yazmayı unutma: N, m, s, m/s.',
        ],
      }),
      k.kapanis({ baslik: 'Sınavında başarılar.', vurgu: 'Abone olmayı unutma.', aciklama: 'Bu sunumun linki video açıklamasında. Kısa notlar ve kavram kartları: benfizikyapamiyorum.com/ucretsiz/pdf' }),
    ];
  },
  acil: (k) => {
    const s = sekiller(k), q = sorular(k, s);
    return [
      k.kapak({ etiket: '9. SINIF FİZİK, 1. DÖNEM 2. YAZILI', baslik: 'Acil sınav çalışması.', vurgu: 'Sınavdan önce son tekrar.', aciklama: 'Her senaryoda çıkan dört konu: vektörler, temel kuvvetler, yol ve yer değiştirme, sürat ve hız. Kısa not, hemen ardından soru.' }),
      k.konu({
        etiket: 'KISA NOT 1', kod: 'FİZ.9.2.3, FİZ.9.2.4', baslik: 'Vektörler', sekil: s.sUcuca,
        maddeler: [
          'Aynı yönlü vektörler toplanır. Zıt yönlü vektörler çıkarılır, yön büyük olanın yönüdür.',
          { metin: '<b>Uç uca ekleme:</b> ikinci vektör birincinin ucuna taşınır.', vurgu: 'L2' },
          { metin: 'Bileşke, ilk vektörün başlangıcından son vektörün ucuna çizilir.', vurgu: 'L2,R' },
          'Birbirine dik iki vektörde 3, 4, 5 ve 6, 8, 10 üçgenlerini ara.',
        ],
      }),
      q.ayniDogrultu(), q.dik(),
      k.konu({
        etiket: 'KISA NOT 2', kod: 'FİZ.9.2.5', baslik: 'Doğadaki dört temel kuvvet', sekil: s.sDort,
        maddeler: [
          { metin: 'Soruda <b>çekirdek</b> geçiyorsa güçlü ya da zayıf nükleer kuvvet.', vurgu: 'gn,zn' },
          { metin: 'Soruda <b>yük ya da mıknatıs</b> geçiyorsa elektromanyetik kuvvet.', vurgu: 'em' },
          { metin: 'Soruda <b>kütle, ağırlık, gezegen</b> geçiyorsa kütle çekim kuvveti.', vurgu: 'kc' },
        ],
      }),
      q.temel(),
      k.konu({
        etiket: 'KISA NOT 3', kod: 'FİZ.9.2.6', baslik: 'Yol, yer değiştirme, sürat, hız', sekil: s.sAli,
        maddeler: [
          { metin: '<b>Alınan yol</b> hepsini toplar.', vurgu: 'git,don' },
          { metin: '<b>Yer değiştirme</b> yalnızca ilk ve son konuma bakar.', vurgu: 'yd' },
          { formul: 'Sürat = yol / süre', aciklama: 'Skalerdir.' },
          { formul: 'Hız = yer değiştirme / süre', aciklama: 'Vektöreldir.' },
        ],
      }),
      q.ali(), q.hareketDY(),
      k.konu({
        etiket: 'SON KONTROL', baslik: 'Sınav kâğıdında unutma',
        maddeler: [
          'Vektörde yönü, hesapta birimi yaz.',
          'Hareket türleri: öteleme, dönme, titreşim. Örnek verilir, türü sorulur.',
          'Bazı senaryolarda 1. yazılı konuları da var: temel ve türetilmiş nicelikler, skaler ve vektörel nicelikler, fiziğin alt dalları.',
          'Zamanın varsa uzun sınav çalışması videosunu da izle.',
        ],
      }),
      k.kapanis({ baslik: 'Sınavında başarılar.', vurgu: 'Abone olmayı unutma.', aciklama: 'Bu sunumun linki video açıklamasında. Kısa notlar ve kavram kartları: benfizikyapamiyorum.com/ucretsiz/pdf' }),
    ];
  },
};
