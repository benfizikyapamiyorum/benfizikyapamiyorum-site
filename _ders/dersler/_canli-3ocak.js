// Canlı yayın: Yarın Sınav Var, canlı soru çözümü (3 Ocak 2027, 21.00). 9, 10, 11. sınıf dörder yeni soru. g = 10 m/s², π = 3.
'use strict';
const { R, yz, zemin, gr, kart, olcu, kisi } = require('./_acil-ortak.js');
const { T, N, G, K, S, GR, M } = R;

function sekiller(k) {
  // 9-1: kutuya dört kuvvet (kuş bakışı)
  const cx = 370, cy = 215, o = (dx, dy, n, renk, ad, t, ex, ey) => k.ok({ x1: cx + dx * 42, y1: cy + dy * 42, x2: cx + dx * (42 + n * 20), y2: cy + dy * (42 + n * 20), renk, ad, etiket: t, ex, ey });
  const kuvvet = k.svg(740, 430, k.kutu(cx, cy, 80) + o(1, 0, 9, N, 'x', '9 N', -40, -24) + o(-1, 0, 5, N, 'x', '5 N', 30, -24) + o(0, -1, 6, G, 'y', '6 N', 46, 22) + o(0, 1, 3, G, 'y', '3 N', 46, 4) +
    yz(706, cy + 9, 'doğu', GR, 24) + yz(170, cy + 9, 'batı', GR, 24) + yz(cx, 40, 'kuzey', GR, 24) + yz(cx, 352, 'güney', GR, 24) +
    k.ok({ x1: cx + 46, y1: cy - 46, x2: cx + 46 + 80, y2: cy - 46 - 60, renk: K, ad: 'R', etiket: 'R = 5 N', ex: 68, ey: 2, gizli: true }));

  // 9-2: parkın üç kenarı
  const ax = 90, ay = 350, bx = 650, dy = 90, kose = (x, y, h, a, b) => `<circle cx="${x}" cy="${y}" r="11" fill="${S}"/>${yz(x + a, y + b, h, S, 32)}`;
  const park = k.svg(740, 430, `<rect x="${ax}" y="${dy}" width="${bx - ax}" height="${ay - dy}" rx="6" fill="#dcead9" stroke="#a9b9af" stroke-width="5"/>` +
    [[210, 180], [330, 260], [470, 170], [540, 270]].map(([x, y]) => `<rect x="${x - 5}" y="${y}" width="10" height="26" fill="#a27b52"/><circle cx="${x}" cy="${y - 8}" r="26" fill="#8fbf9b"/>`).join('') +
    k.ok({ x1: ax, y1: ay, x2: bx - 12, y2: ay, renk: N, ad: 'y1' }) + k.ok({ x1: bx, y1: ay, x2: bx, y2: dy + 14, renk: N, ad: 'y2' }) + k.ok({ x1: bx, y1: dy, x2: ax + 14, y2: dy, renk: N, ad: 'y3' }) +
    k.ok({ x1: ax, y1: ay - 6, x2: ax, y2: dy + 16, renk: K, ad: 'dx', gizli: true }) +
    kose(ax, ay, 'A', -32, 14) + kose(bx, ay, 'B', 32, 14) + kose(bx, dy, 'C', 32, 6) + kose(ax, dy, 'D', -32, 6) +
    yz(370, ay + 44, '60 m', N, 28) + yz(bx + 12, 232, '30 m', N, 28, 'start') + yz(370, dy - 22, '60 m', N, 28) + k.ok({ x1: 28, y1: 270, x2: 28, y2: 190, renk: GR, kalin: 5 }) + yz(8, 170, 'kuzey', GR, 22, 'start'));

  // 10-1: alışveriş arabası
  const araba = k.svg(740, 330, zemin(20, 720, 236) + kisi(180, 234, 170, S) + `<path d="M186 126 L262 134" stroke="${S}" stroke-width="13" stroke-linecap="round"/>` +
    `<path d="M256 128 h30 l22 72 h132 l22 -72 h-172" fill="none" stroke="${T}" stroke-width="6" stroke-linejoin="round"/><path d="M296 140 h158 M301 158 h148 M306 178 h138" stroke="${T}" stroke-width="3"/><circle cx="326" cy="222" r="13" fill="${S}"/><circle cx="424" cy="222" r="13" fill="${S}"/><path d="M308 200 l12 10 M440 200 l-12 10" stroke="${T}" stroke-width="6"/>` +
    k.ok({ x1: 476, y1: 150, x2: 640, y2: 150, renk: N, ad: 'F', etiket: '40 N', ex: 46, ey: 10 }) + k.ok({ x1: 306, y1: 262, x2: 250, y2: 262, renk: K, kalin: 6, ad: 's', etiket: 'sürtünme 10 N', ex: -118, ey: 10 }) + olcu(326, 300, 690, 300, '5 m', T, 0, -10));

  // 10-2: su pompası ve depo
  const pompa = k.svg(620, 440, zemin(20, 600, 392) + `<rect x="330" y="150" width="14" height="242" fill="${GR}"/><rect x="456" y="150" width="14" height="242" fill="${GR}"/><rect x="310" y="60" width="180" height="96" rx="12" fill="#dfe7ef" stroke="${S}" stroke-width="4"/><path d="M314 98 q22 -12 44 0 t44 0 t44 0 t40 0 V144 q0 8 -8 8 H322 q-8 0 -8 -8z" fill="#8fb4e0"/>` +
    `<path d="M170 350 H232 V40 H350 V66" fill="none" stroke="${GR}" stroke-width="16" stroke-linejoin="round"/><path d="M170 350 H232 V40 H350 V66" fill="none" stroke="#8fb4e0" stroke-width="8" stroke-linejoin="round"/>` +
    `<rect x="70" y="316" width="106" height="70" rx="12" fill="#e9a774" stroke="${T}" stroke-width="4"/>${yz(123, 360, 'pompa', S, 26)}` + olcu(540, 392, 540, 108, '', T) + yz(552, 258, '10 m', T, 28, 'start') + k.ok({ x1: 200, y1: 260, x2: 200, y2: 150, renk: N, kalin: 6 }));

  // 10-3: yukarı atılan top (yükseklik m -> piksel)
  const Y = h => 392 - h * 16, top = (h, ad, t, r) => gr(ad, `<circle cx="250" cy="${Y(h)}" r="17" fill="#e9a774" stroke="${T}" stroke-width="3.5"/>`) + gr(ad + 't', yz(286, Y(h) + 9, t, r, 27, 'start'), true);
  const topS = k.svg(620, 450, zemin(60, 560, 410) + `<line x1="250" y1="${Y(20)}" x2="250" y2="${Y(0)}" stroke="${GR}" stroke-width="3" stroke-dasharray="9 8"/>` + top(20, 'u', 'durur: 0 J kinetik', K) + top(15, 'o', '50 J kinetik', K) + top(0, 'y', '200 J kinetik', K) +
    k.ok({ x1: 210, y1: Y(0), x2: 210, y2: Y(0) - 104, renk: N, ad: 'y', etiket: '', }) + gr('y', yz(196, Y(0) - 60, '20 m/s', N, 28, 'end')) + `<line x1="86" y1="${Y(15)}" x2="226" y2="${Y(15)}" stroke="${T}" stroke-width="3" stroke-dasharray="8 7"/>` + yz(90, Y(15) - 12, '15 m', T, 26, 'start'));

  // 10-4: su kaydırağı
  const kay = k.svg(740, 420, `<path d="M118 100 V372 M206 100 V372" stroke="${GR}" stroke-width="9"/>` + [150, 200, 250, 300, 345].map(y => `<path d="M118 ${y} H206" stroke="${GR}" stroke-width="5"/>`).join('') +
    `<path d="M100 96 H212 C330 96 330 230 420 280 C500 330 540 366 640 366" fill="none" stroke="#8fb4e0" stroke-width="22" stroke-linecap="round"/><path d="M100 96 H212 C330 96 330 230 420 280 C500 330 540 366 640 366" fill="none" stroke="${N}" stroke-width="5" stroke-linecap="round" transform="translate(0 12)"/>` +
    zemin(20, 720, 386) + gr('u', kisi(160, 86, 74, K)) + gr('a', kisi(610, 352, 74, G)) + olcu(56, 380, 56, 100, '', T) + yz(20, 74, '5 m', T, 28, 'start') + k.ok({ x1: 640, y1: 316, x2: 716, y2: 316, renk: G, kalin: 6, ad: 'a' }) + gr('a', yz(690, 290, '8 m/s', G, 28)));

  // 11-1: kayarak duran araba
  const oto = k.svg(740, 300, `<rect x="0" y="206" width="740" height="46" fill="#c9cfc9"/><path d="M20 206 H200" stroke="${S}" stroke-width="9" stroke-dasharray="26 8"/>` +
    `<path d="M214 190 v-34 q0 -10 12 -12 l40 -8 l34 -40 q6 -8 18 -8 h92 q12 0 20 9 l34 38 l40 8 q14 3 14 16 v31z" fill="#e9a774" stroke="${T}" stroke-width="4" stroke-linejoin="round"/><path d="M284 134 l26 -30 h44 v30z M366 104 h40 l28 30 h-68z" fill="#fff" stroke="${T}" stroke-width="3"/><circle cx="278" cy="188" r="25" fill="${S}"/><circle cx="278" cy="188" r="10" fill="#c9cfc9"/><circle cx="454" cy="188" r="25" fill="${S}"/><circle cx="454" cy="188" r="10" fill="#c9cfc9"/>` +
    k.ok({ x1: 534, y1: 130, x2: 676, y2: 130, renk: N, ad: 'v' }) + gr('v', yz(604, 104, '20 m/s', N, 28)) + k.ok({ x1: 360, y1: 230, x2: 220, y2: 230, renk: K, ad: 'f', gizli: true }) + gr('f', yz(290, 286, 'sürtünme', K, 28), true));

  // 11-2: ipin ucundaki cisim (kuş bakışı)
  const ox = 300, oy = 262, r = 150, a = -Math.PI / 5, px = ox + r * Math.cos(a), py = oy + r * Math.sin(a);
  const ipS = k.svg(640, 430, `<circle cx="${ox}" cy="${oy}" r="${r}" fill="none" stroke="${GR}" stroke-width="3" stroke-dasharray="9 8"/><line x1="${ox}" y1="${oy}" x2="${px}" y2="${py}" stroke="${S}" stroke-width="5"/><circle cx="${ox}" cy="${oy}" r="8" fill="${S}"/>${yz(ox - 24, oy + 10, 'O', S, 28)}${yz(ox + 78, oy - 6, '1 m', S, 26)}` +
    k.ok({ x1: px, y1: py, x2: px + 118 * Math.sin(a), y2: py - 118 * Math.cos(a), renk: N, ad: 'v', etiket: 'ϑ', ex: -20, ey: -12 }) + k.ok({ x1: px, y1: py, x2: px - 100 * Math.cos(a), y2: py - 100 * Math.sin(a), renk: K, ad: 'F', etiket: 'F', ex: -4, ey: -20, gizli: true }) +
    `<circle cx="${px}" cy="${py}" r="26" fill="#e9a774" stroke="${T}" stroke-width="3.5"/>${yz(px + 36, py + 10, '2 kg', S, 26, 'start')}`);

  // 11-3: üç yük
  const yuk = (x, t) => `<circle cx="${x}" cy="150" r="36" fill="#f6d6c4" stroke="${K}" stroke-width="3.5"/>${yz(x, 159, t, K, 27)}`;
  const yukS = k.svg(740, 290, `<line x1="100" y1="150" x2="650" y2="150" stroke="#c9cfc9" stroke-width="3"/>` + yuk(100, '+q') + yuk(283, '+q') + yuk(650, '+4q') + yz(100, 94, 'K', S, 30) + yz(283, 94, 'L', S, 30) + yz(650, 94, 'M', S, 30) + olcu(100, 222, 283, 222, 'd', GR, 0, 36) + olcu(283, 222, 650, 222, '2d', GR, 0, 36) +
    k.ok({ x1: 322, y1: 150, x2: 420, y2: 150, renk: N, ad: 'k', etiket: 'F', ex: 24, ey: 10, gizli: true }) + k.ok({ x1: 244, y1: 150, x2: 164, y2: 150, renk: G, ad: 'm', gizli: true }) + gr('m', yz(200, 134, 'F', G, 31), true));

  // 11-4: düz ve buruşturulmuş kâğıt
  const kag = k.svg(700, 400, gr('d', `<path d="M70 210 q60 -26 110 0 t110 0 l-24 26 q-52 22 -104 0 t-108 2z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/>` + yz(180, 372, '1. düz kâğıt', S, 27)) + gr('b', `<path d="M492 196 l26 -18 l30 8 l24 22 l-6 32 l-28 20 l-34 -6 l-20 -24z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M518 178 l8 30 l46 0 M526 208 l-28 24 M526 208 l20 50 M548 186 l4 22" fill="none" stroke="${GR}" stroke-width="3"/>` + yz(530, 372, '2. buruşturulmuş', S, 27)) +
    [180, 532].map(x => k.ok({ x1: x, y1: 254 + (x > 200 ? 12 : 0), x2: x, y2: 330, renk: N, kalin: 6 }) + yz(x + 40, 312, 'm g', N, 26) + k.ok({ x1: x, y1: x > 200 ? 172 : 194, x2: x, y2: x > 200 ? 108 : 130, renk: K, kalin: 6, ad: 'h', gizli: true })).join('') + gr('h', yz(356, 92, 'hava direnci = m g', K, 27), true));
  return { kuvvet, park, araba, pompa, topS, kay, oto, ipS, yukS, kag };
}

module.exports = (k) => {
  const s = sekiller(k);
  const sizden = (n) => k.konu({ etiket: 'SOHBETTEN', baslik: `${n}. sınıf: sizden gelen soru`, maddeler: [] });
  return [
    k.kapak({ etiket: 'CANLI YAYIN, 9-10-11. SINIF FİZİK', baslik: 'Sınav öncesi son tekrar.', vurgu: 'Birlikte çözüyoruz.', aciklama: '1. dönem 2. yazılıya son tekrar. Sorunu sohbete yaz, sınıfını da belirt.' }),
    k.konu({ etiket: 'BU AKŞAM', baslik: 'Hangi sınıf ne zaman?', maddeler: [
      { formul: '21.00 &nbsp; 9. sınıf', aciklama: 'Bileşke kuvvet, temel kuvvetler, yol ve yer değiştirme, hareket türleri' },
      { formul: '21.25 &nbsp; 10. sınıf', aciklama: 'İş, güç, enerji, mekanik enerji' },
      { formul: '21.50 &nbsp; 11. sınıf', aciklama: 'Sürtünme, limit hız, çembersel hareket, elektriksel kuvvet' },
      'Yayın bitince kayıt kanalda kalır. Kaçırdığın bölümü sonra izleyebilirsin.',
    ] }),

    k.bolum({ etiket: '21.00', baslik: '9. sınıf', aciklama: 'Dört soru, sonra sizin sorularınız.' }),
    k.soru({ etiket: '9. SINIF', kod: 'FİZ.9.2.3', baslik: 'Kutu hangi yöne gider?', sekil: s.kuvvet, baglam: 'Sürtünmesiz yatay düzlemde durmakta olan kutuya şekildeki dört kuvvet uygulanıyor. (Kuş bakışı)', maddeler: [
      { metin: 'Doğu-batı doğrultusundaki bileşke kaç N’dır?', adimlar: [{ metin: 'Zıt yönlü, çıkarırız: 9 − 5', vurgu: 'x' }], cevap: '4 N, doğu', cevapVurgu: 'x' },
      { metin: 'Kuzey-güney doğrultusundaki bileşke kaç N’dır?', adimlar: [{ metin: '6 − 3', vurgu: 'y' }], cevap: '3 N, kuzey', cevapVurgu: 'y' },
      { metin: 'Dört kuvvetin bileşkesi kaç N’dır? Kutu nereye gider?', adimlar: [{ metin: '4 N ve 3 N birbirine dik: 3-4-5 üçgeni', vurgu: 'x,y,R' }], cevap: '5 N. Kutu kuzey ile doğu arasına doğru gider.', cevapVurgu: 'R' },
    ] }),
    k.soru({ etiket: '9. SINIF', kod: 'FİZ.9.2.6', baslik: 'Parkın üç kenarını koşan öğrenci', sekil: s.park, baglam: 'Bir öğrenci dikdörtgen parkın çevresinde A’dan başlayıp B ve C’den geçerek D’ye koşuyor. Koşu 30 s sürüyor.', maddeler: [
      { metin: 'Aldığı yol ve ortalama sürati kaçtır?', adimlar: [{ metin: '60 + 30 + 60 = 150 m', vurgu: 'y1,y2,y3' }], cevap: 'Sürat: 150 / 30 = 5 m/s', cevapVurgu: 'y1,y2,y3' },
      { metin: 'Yer değiştirmesi ve ortalama hızı kaçtır?', adimlar: [{ metin: 'A’dan D’ye düz çizgi: 30 m, kuzey', vurgu: 'dx' }], cevap: 'Hız: 30 / 30 = 1 m/s, kuzey', cevapVurgu: 'dx' },
      { metin: 'D’den A’ya da koşup başladığı yere dönseydi yolu ve yer değiştirmesi ne olurdu?', cevap: 'Yol 180 m, yer değiştirme 0.', cevapVurgu: 'y1,y2,y3' },
    ] }),
    k.soru({ etiket: '9. SINIF', kod: 'FİZ.9.2.5', baslik: 'Kim doğru söylüyor?', tablo: { buyuk: true, basliklar: ['Öğrencinin sözü', 'D / Y'], doldur: 0, satirlar: [
      ['Ali: Kütle çekim kuvveti hem iter hem çeker.', 'Y'],
      ['Ece: İki cisim arasındaki sürtünme elektromanyetik kaynaklıdır.', 'D'],
      ['Can: Güçlü nükleer kuvvet yalnızca çekirdekte etkilidir.', 'D'],
      ['Elif: Zayıf nükleer kuvvet, dört kuvvetin en zayıfıdır.', 'Y'],
    ] }, maddeler: [
      { metin: 'Öğrencilerin sözlerini D ya da Y olarak işaretleyiniz.', cevap: 'Ece ve Can doğru söylüyor.' },
      { metin: 'Yanlışları düzeltiniz.', adimlar: ['Kütle çekim kuvveti yalnızca çeker.'], cevap: 'En zayıf olan kütle çekim kuvvetidir. Adı seni yanıltmasın!' },
      { metin: 'Dört kuvveti güçlüden zayıfa sıralayınız.', cevap: 'Güçlü nükleer, elektromanyetik, zayıf nükleer, kütle çekim' },
    ] }),
    k.soru({ etiket: '9. SINIF', kod: 'FİZ.9.2.7', baslik: 'Evin içindeki hareketler', tablo: { buyuk: true, basliklar: ['Hareket', 'Türü'], doldur: 0, satirlar: [
      ['Menteşesi çevresinde açılan kapı', 'Dönme'],
      ['Masanın kenarında titreşen cetvelin ucu', 'Titreşim'],
      ['Açılan çekmece', 'Öteleme'],
      ['Yerde yuvarlanan top', 'Öteleme ve dönme'],
    ] }, maddeler: [
      { metin: 'Her hareketin türünü yazınız.', cevap: 'Kendine sor: dönüyor mu, gidip geliyor mu, ilerliyor mu?' },
      { metin: 'Çekmece ile kapının hareketi arasındaki fark nedir?', adimlar: ['Çekmecenin bütün noktaları aynı yönde, aynı miktarda yer değiştirir.'], cevap: 'Kapının noktaları menteşenin çevresinde yay çizer.' },
      { metin: 'Titreşim hareketine bir örnek de sen yaz.', cevap: 'Sohbete yaz! Örnek: salıncak, saatin sarkacı' },
    ] }),
    sizden(9),

    k.bolum({ etiket: '21.25', baslik: '10. sınıf', aciklama: 'Dört soru, sonra sizin sorularınız.' }),
    k.soru({ etiket: '10. SINIF', kod: 'FİZ.10.2.1', baslik: 'Ece’nin işi nereye gitti?', sekil: s.araba, baglam: 'Ece, durmakta olan alışveriş arabasını yatay 40 N kuvvetle 5 m itiyor. Arabaya 10 N sürtünme kuvveti etki ediyor.', maddeler: [
      { metin: 'Ece’nin yaptığı iş kaç J’dür?', adimlar: [{ metin: 'W = F Δx = 40 × 5', vurgu: 'F' }], cevap: '200 J', cevapVurgu: 'F' },
      { metin: 'Sürtünme kuvvetinin yaptığı iş kaç J’dür?', adimlar: [{ metin: 'Harekete zıt yönde, iş eksi: −10 × 5', vurgu: 's' }], cevap: '−50 J', cevapVurgu: 's' },
      { metin: 'Arabanın 5 m sonunda kinetik enerjisi kaç J olur?', adimlar: [{ metin: 'Net iş: 200 − 50', vurgu: 'F,s' }], cevap: '150 J. Kalan 50 J ısıya dönüştü.', cevapVurgu: 'F,s' },
    ] }),
    k.soru({ etiket: '10. SINIF', kod: 'FİZ.10.2.2', baslik: 'Pompa ne kadar elektrik yakar?', sekil: s.pompa, baglam: 'Bir pompa, 1 dakikada 300 kg suyu 10 m yükseğe çıkarıyor. Enerji kaybı önemsizdir. (g = 10 m/s²)', maddeler: [
      { metin: 'Pompa 1 dakikada kaç J iş yapar?', adimlar: ['W = m g h = 300 × 10 × 10'], cevap: '30 000 J' },
      { metin: 'Pompanın gücü kaç W’tır?', adimlar: ['Önce birim: 1 dakika = 60 s', 'P = W / t = 30 000 / 60'], cevap: '500 W' },
      { metin: 'Pompa 2 saat çalışırsa kaç kWh enerji harcar?', adimlar: ['500 W = 0,5 kW'], cevap: '0,5 × 2 = 1 kWh' },
    ] }),
    k.soru({ etiket: '10. SINIF', kod: 'FİZ.10.2.4', baslik: 'Yukarı atılan top', sekil: s.topS, baglam: '1 kg kütleli top, yerden 20 m/s hızla yukarı atılıyor. Hava direnci önemsizdir. (g = 10 m/s²)', maddeler: [
      { metin: 'Topun atıldığı andaki kinetik enerjisi kaç J’dür?', adimlar: [{ metin: 'E<sub>K</sub> = (1/2) × 1 × 20²', vurgu: 'y' }], cevap: '200 J', cevapVurgu: 'y,yt' },
      { metin: 'Top en çok kaç m yükselir?', adimlar: [{ metin: 'En üstte hepsi potansiyel: 200 = 1 × 10 × h', vurgu: 'u,ut,yt' }], cevap: 'h = 20 m', cevapVurgu: 'u,ut,yt' },
      { metin: 'Yerden 15 m yükseklikte hızı kaç m/s’dir?', adimlar: [{ metin: 'Potansiyel: 1 × 10 × 15 = 150 J,  kinetik: 50 J', vurgu: 'o,ot,ut,yt' }, { metin: '50 = (1/2) × 1 × ϑ²', vurgu: 'o,ot,ut,yt' }], cevap: 'ϑ = 10 m/s', cevapVurgu: 'o,ot,ut,yt' },
    ] }),
    k.soru({ etiket: '10. SINIF', kod: 'FİZ.10.2.4', baslik: 'Kaydırakta kaybolan enerji', sekil: s.kay, baglam: '50 kg kütleli öğrenci, 5 m yükseklikteki su kaydırağının tepesinden ilk hızsız kayıyor. Yere 8 m/s hızla ulaşıyor. (g = 10 m/s²)', maddeler: [
      { metin: 'Tepedeki potansiyel enerjisi kaç J’dür?', adimlar: [{ metin: '50 × 10 × 5', vurgu: 'u' }], cevap: '2500 J', cevapVurgu: 'u' },
      { metin: 'Yere ulaştığında kinetik enerjisi kaç J’dür?', adimlar: [{ metin: '(1/2) × 50 × 8² = 25 × 64', vurgu: 'a' }], cevap: '1600 J', cevapVurgu: 'a' },
      { metin: 'Aradaki fark nereye gitti?', adimlar: [{ metin: '2500 − 1600 = 900 J', vurgu: 'u,a' }], cevap: 'Sürtünme nedeniyle ısıya dönüştü. Enerji yok olmaz!', cevapVurgu: 'u,a' },
    ] }),
    sizden(10),

    k.bolum({ etiket: '21.50', baslik: '11. sınıf', aciklama: 'Dört soru, sonra sizin sorularınız.' }),
    k.soru({ etiket: '11. SINIF', kod: 'FİZ.11.1.7', baslik: 'Araba kaç saniyede durur?', sekil: s.oto, baglam: 'Yatay yolda 20 m/s hızla giden 1000 kg kütleli arabanın tekerlekleri kilitleniyor ve araba kayarak duruyor. k<sub>k</sub> = 0,5  (g = 10 m/s²)', maddeler: [
      { metin: 'Arabaya etki eden sürtünme kuvveti kaç N’dır?', adimlar: [{ metin: 'f = k<sub>k</sub> m g = 0,5 × 1000 × 10', vurgu: 'f' }], cevap: '5000 N, harekete zıt yönde', cevapVurgu: 'f' },
      { metin: 'Araba kaç saniyede durur?', adimlar: [{ metin: 'a = 5000 / 1000 = 5 m/s², yavaşlatır', vurgu: 'f,v' }], cevap: 't = 20 / 5 = 4 s', cevapVurgu: 'f,v' },
      { metin: 'Yol ıslanır ve k<sub>k</sub> yarıya inerse durma süresi ne olur?', adimlar: ['Sürtünme yarıya iner, ivme de yarıya iner.'], cevap: 'Süre 2 katına çıkar: 8 s' },
    ] }),
    k.soru({ etiket: '11. SINIF', kod: 'FİZ.11.1.10', baslik: 'İp kopar mı?', sekil: s.ipS, baglam: 'Sürtünmesiz yatay düzlemdeki 2 kg kütleli cisim, 1 m uzunluğundaki ipin ucunda 3 saniyede bir tur atıyor. İp en çok 40 N gerilmeye dayanıyor. (π = 3)', maddeler: [
      { metin: 'Cismin sürati kaç m/s’dir?', adimlar: [{ metin: 'ϑ = 2 π r / T = 2 × 3 × 1 / 3', vurgu: 'v' }], cevap: '2 m/s', cevapVurgu: 'v' },
      { metin: 'İpteki gerilme kaç N’dır?', adimlar: [{ metin: 'a = ϑ² / r = 4 m/s²', vurgu: 'F' }], cevap: 'F = 2 × 4 = 8 N', cevapVurgu: 'F' },
      { metin: 'Sürat 2 katına çıkarsa ip kopar mı?', adimlar: [{ metin: 'Süratin karesi alınır: kuvvet 4 katı, 32 N', vurgu: 'v,F' }], cevap: 'Kopmaz. 32 N, 40 N’dan küçük.', cevapVurgu: 'v,F' },
    ] }),
    k.soru({ etiket: '11. SINIF', kod: 'FİZ.11.2.1', baslik: 'Ortadaki yük dengede mi?', sekil: s.yukS, baglam: 'K, L ve M noktalarına yüklü cisimler sabitlenmiştir. K’deki yükün L’deki yüke uyguladığı kuvvetin büyüklüğü F’dir.', maddeler: [
      { metin: 'K’deki yük, L’dekini hangi yöne iter?', adimlar: [{ metin: 'Aynı cins yükler birbirini iter.', vurgu: 'k' }], cevap: 'Sağa', cevapVurgu: 'k' },
      { metin: 'M’deki yükün L’dekine uyguladığı kuvvet kaç F’dir?', adimlar: [{ metin: 'Yük 4 kat, uzaklık 2 kat: 4 / 2² = 1', vurgu: 'k,m' }], cevap: 'F, sola. Net elektriksel kuvvet sıfır.', cevapVurgu: 'k,m' },
      { metin: 'M’deki yük −4q olsaydı L’ye etki eden net kuvvet ne olurdu?', adimlar: ['Zıt cins yükler çeker: M de sağa çeker.'], cevap: 'F + F = 2F, sağa' },
    ] }),
    k.soru({ etiket: '11. SINIF', kod: 'FİZ.11.1.8', baslik: 'Aynı kâğıt, iki farklı düşüş', sekil: s.kag, baglam: 'Özdeş iki kâğıttan biri düz, diğeri buruşturulmuş olarak aynı yükseklikten bırakılıyor. İkisi de limit hıza ulaşıyor. (Hava direnci: K&nbsp;A&nbsp;ϑ², K&nbsp;aynı)', maddeler: [
      { metin: 'Limit hızdayken hangisine daha büyük hava direnci etki eder?', adimlar: [{ metin: 'Limit hızda hava direnci = m g. Kütleler aynı.', vurgu: 'd,b,h' }], cevap: 'İkisine de eşit!', cevapVurgu: 'd,b,h' },
      { metin: 'Hangisinin limit hızı daha büyüktür?', adimlar: [{ metin: 'Kesit alanı küçükse aynı dirence daha büyük hızda ulaşır.', vurgu: 'b,h' }], cevap: 'Buruşturulmuş kâğıdın', cevapVurgu: 'b,h' },
      { metin: 'Düz kâğıdın kesit alanı 4 katı ise limit hızları oranı nedir?', adimlar: ['A 4 kat ise ϑ² 4’te 1 olur.'], cevap: 'Düz kâğıdın limit hızı diğerinin yarısıdır.' },
    ] }),
    sizden(11),
    k.kapanis({ baslik: 'Sınavında başarılar.', vurgu: 'Abone olmayı unutma.', aciklama: 'Yayının kaydı kanalda kalıyor. Takıldığın konu varsa sınıfının sıfırdan anlatım videosuna dön. Kısa notlar: benfizikyapamiyorum.com/ucretsiz/pdf' }),
  ];
};
