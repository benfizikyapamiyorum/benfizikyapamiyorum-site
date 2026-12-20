// 10. sınıf, 1. dönem 2. yazılı: "Sınav Çalışması" (tam) ve "Acil Sınav Çalışması" (acil) sunumlarının ortak içeriği.
// Kapsam: MEB konu-soru dağılım tablosu, 1. dönem 2. ortak yazılı, 5 senaryo (ucretsiz/10-Sinif-MEB-Senaryolari.pdf).
// Sorular MEB ders kitabı tipinde; sayılar bizim, sonuçlar tam sayı. g = 10 m/s².
'use strict';
const T = '#b06a3b', N = '#1d3b8f', G = '#244f40', M = '#7a3b8f', K = '#a33a2a', S = '#173430', GR = '#6b7d76';
const yz = (x, y, t, renk = S, boy = 22, a = 'start', w = 800) => `<text x="${x}" y="${y}" font-size="${boy}" font-weight="${w}" fill="${renk}" text-anchor="${a}">${t}</text>`;
const harita = (bas, sat, top) => `<table class="harita"><thead><tr><th style="text-align:left">Konu</th>${bas.map(b => `<th>${b}</th>`).join('')}</tr></thead><tbody>${sat.map(r => `<tr class="${r[2] || ''}"><td style="text-align:left">${r[0]}</td>${r[1].map(c => `<td class="c">${c || '–'}</td>`).join('')}</tr>`).join('')}<tr class="h5"><td style="text-align:left"><b>Toplam soru</b></td>${top.map(c => `<td class="c">${c}</td>`).join('')}</tr></tbody></table>`;
const SEN = ['S1', 'S2', 'S3', 'S4', 'S5'];

function sekiller(k) {
  const cz = (g, pts) => `<polyline points="${pts.map(q => g.p(...q).join(',')).join(' ')}" fill="none" stroke="${K}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  // F-x grafiği 1: 0-4 m sabit 30 N, 4-8 m düzgün azalır
  const g1 = k.grafik({ x1: 8, y1: 40, xt: [0, 2, 4, 6, 8], yt: [0, 10, 20, 30, 40], xad: 'x (m)', yad: 'F (N)' });
  const sFx1 = k.svg(g1.w, g1.h, g1.zemin +
    g1.alan([[0, 0], [0, 30], [4, 30], [4, 0]], '#8fb4e0', 'A1', true, '120 J') +
    g1.alan([[4, 0], [4, 30], [8, 0]], '#e9a774', 'A2', true, '60 J') +
    cz(g1, [[0, 30], [4, 30], [8, 0]]));
  // F-x grafiği 2: 0-2 m +40 N, 2-6 m -10 N
  const g2 = k.grafik({ x1: 6, y0: -20, y1: 40, xt: [0, 2, 4, 6], yt: [-20, -10, 0, 10, 20, 30, 40], xad: 'x (m)', yad: 'F (N)' });
  const sFx2 = k.svg(g2.w, g2.h, g2.zemin +
    g2.alan([[0, 0], [0, 40], [2, 40], [2, 0]], '#8fb4e0', 'B1', true, '+80 J') +
    g2.alan([[2, 0], [2, -10], [6, -10], [6, 0]], '#e9a774', 'B2', true, '−40 J') +
    cz(g2, [[0, 40], [2, 40]]) + cz(g2, [[2, -10], [6, -10]]) +
    `<line x1="${g2.p(2, 40)[0]}" y1="${g2.p(2, 40)[1]}" x2="${g2.p(2, -10)[0]}" y2="${g2.p(2, -10)[1]}" stroke="${K}" stroke-width="3" stroke-dasharray="8 7"/>`);
  // Serbest bırakılan cisim: 20 m, 10 m, yer
  const Y = h => 330 - h * 14;
  const sDus = k.svg(520, 380,
    `<line x1="60" y1="${Y(0)}" x2="480" y2="${Y(0)}" stroke="${GR}" stroke-width="4"/>${yz(470, Y(0) + 30, 'yer', GR, 20, 'end')}` +
    `<line x1="150" y1="${Y(20)}" x2="150" y2="${Y(0)}" stroke="${GR}" stroke-width="2.5" stroke-dasharray="8 7"/>` +
    `<g class="vek" data-ad="ust"><circle cx="150" cy="${Y(20)}" r="20" fill="#e9a774" stroke="${T}" stroke-width="3"/>${yz(190, Y(20) - 6, 'h = 20 m', S, 22)}${yz(190, Y(20) + 22, 'E<tspan font-size="15" dy="6">P</tspan><tspan dy="-6"> = 800 J</tspan>', N, 21)}</g>` +
    `<g class="vek gizli" data-ad="orta"><circle cx="150" cy="${Y(10)}" r="20" fill="#e9a774" fill-opacity=".55" stroke="${T}" stroke-width="3"/>${yz(190, Y(10) - 6, 'h = 10 m', S, 22)}${yz(190, Y(10) + 22, 'E<tspan font-size="15" dy="6">P</tspan><tspan dy="-6"> = 400 J,  E</tspan><tspan font-size="15" dy="6">K</tspan><tspan dy="-6"> = 400 J</tspan>', N, 21)}</g>` +
    `<g class="vek gizli" data-ad="alt"><circle cx="150" cy="${Y(0) - 22}" r="20" fill="#e9a774" fill-opacity=".55" stroke="${T}" stroke-width="3"/>${yz(190, Y(0) - 16, 'E<tspan font-size="15" dy="6">K</tspan><tspan dy="-6"> = 800 J</tspan>', N, 21)}</g>`);
  // Hız-zaman grafiği
  const g3 = k.grafik({ x1: 8, y1: 25, xt: [0, 2, 4, 6, 8], yt: [0, 5, 10, 15, 20, 25], xad: 't (s)', yad: 'ϑ (m/s)' });
  const sVt = k.svg(g3.w, g3.h, g3.zemin +
    g3.alan([[0, 0], [4, 20], [4, 0]], '#8fb4e0', 'C1', true, '40 m') +
    g3.alan([[4, 0], [4, 20], [8, 20], [8, 0]], '#e9a774', 'C2', true, '80 m') +
    cz(g3, [[0, 0], [4, 20], [8, 20]]));
  // Enerji kaynakları kartları
  const kart = (x, y, w, ad, alt, renk, id) => `<g class="vek" data-ad="${id}"><rect x="${x}" y="${y}" width="${w}" height="170" rx="12" fill="#fff" stroke="${renk}" stroke-width="3"/><rect x="${x}" y="${y}" width="${w}" height="12" rx="6" fill="${renk}"/>${yz(x + w / 2, y + 48, ad, renk, 23, 'middle')}${alt.map((t, i) => yz(x + w / 2, y + 82 + i * 26, t, S, 18, 'middle', 700)).join('')}</g>`;
  const sKaynak = k.svg(560, 190,
    kart(6, 8, 266, 'Yenilenebilen', ['güneş, rüzgâr, hidrolik,', 'jeotermal, biyokütle,', 'hidrojen, dalga'], G, 'yen') +
    kart(288, 8, 266, 'Yenilenemeyen', ['kömür, petrol,', 'doğal gaz,', 'nükleer'], K, 'yme'));
  return { sFx1, sFx2, sDus, sVt, sKaynak };
}

const HARITA = harita(SEN, [
  ['İş ve kuvvet-yer değiştirme grafiği', [1, 1, 2, 2, 2], 'h5'],
  ['İş, enerji ve güç', [1, 2, 2, 2, 2], 'h5'],
  ['Enerji biçimleri', [1, 1, 1, 1, 1], 'h5'],
  ['Mekanik enerji', [1, 1, 0, 1, 1], 'h4'],
  ['Enerji kaynakları', [1, 1, 0, 1, 0], 'h4'],
  ['Sabit hızlı hareket', [0, 1, 0, 0, 1], 'h3'],
  ['İvme ve hız değişimi', [1, 0, 1, 0, 1], 'h3'],
  ['Sabit ivmeli hareket grafikleri', [1, 0, 1, 0, 0], 'h3'],
], [7, 7, 7, 7, 8]);

const sorular = (k, s) => ({
  fx1: () => k.soru({
    etiket: 'GRAFİK', kod: 'FİZ.10.2.1', baslik: 'Grafiğin altındaki alan', sekil: s.sFx1,
    baglam: 'Yatay zeminde duran bir sandığa hareket yönünde uygulanan kuvvetin yer değiştirmeye bağlı grafiği verilmiştir.',
    maddeler: [
      { metin: '0 ile 4 m arasında yapılan iş kaç J’dür?', puan: '3 puan', adimlar: [{ metin: 'Dikdörtgenin alanı: 30 × 4', vurgu: 'A1' }], cevap: '120 J', cevapVurgu: 'A1' },
      { metin: '4 m ile 8 m arasında yapılan iş kaç J’dür?', puan: '4 puan', adimlar: [{ metin: 'Üçgenin alanı: 4 × 30 / 2', vurgu: 'A2' }], cevap: '60 J', cevapVurgu: 'A1,A2' },
      { metin: 'Kuvvetin yaptığı toplam iş kaç J’dür?', puan: '3 puan', adimlar: ['120 + 60'], cevap: '180 J. Grafikle yer değiştirme ekseni arasındaki alan işi verir.', cevapVurgu: 'A1,A2' },
    ],
  }),
  fx2: () => k.soru({
    etiket: 'GRAFİK', kod: 'FİZ.10.2.1', baslik: 'Eksenin altındaki alan', sekil: s.sFx2,
    baglam: 'Doğrusal yolda hareket eden bir cisme etki eden net kuvvetin yer değiştirmeye bağlı grafiği verilmiştir.',
    maddeler: [
      { metin: '0 ile 2 m arasında yapılan iş kaç J’dür?', puan: '3 puan', adimlar: [{ metin: '40 × 2', vurgu: 'B1' }], cevap: '+80 J. Kuvvet hareket yönünde.', cevapVurgu: 'B1' },
      { metin: '2 m ile 6 m arasında yapılan iş kaç J’dür?', puan: '4 puan', adimlar: [{ metin: '−10 × 4', vurgu: 'B2' }], cevap: '−40 J. Kuvvet harekete zıt yönde.', cevapVurgu: 'B1,B2' },
      { metin: 'Toplam iş kaç J’dür?', puan: '3 puan', adimlar: ['80 − 40'], cevap: '40 J. Eksenin altındaki alan çıkarılır.', cevapVurgu: 'B1,B2' },
    ],
  }),
  isVarMi: () => k.soru({
    etiket: 'DERS KİTABI TİPİ', kod: 'FİZ.10.2.1', baslik: 'Fizikte iş yapılır mı?',
    baglam: 'İş yapılması için cisim, kuvvet doğrultusunda yer değiştirmelidir.',
    tablo: { basliklar: ['Durum', 'İş'], doldur: 0, satirlar: [
      ['Market arabasını iterek ilerleten müşteri', 'Yapılır'],
      ['Duvarı iten ama hareket ettiremeyen öğrenci', 'Yapılmaz'],
      ['Çantasını elinde tutarak durakta bekleyen öğrenci', 'Yapılmaz'],
      ['Yerdeki koliyi rafa kaldıran görevli', 'Yapılır'],
      ['Elindeki tepsiyi yatay yolda sabit hızla taşıyan garson', 'Yapılmaz'],
    ] },
    maddeler: [
      { metin: 'Her durumda kişinin uyguladığı kuvvet cisim üzerinde iş yapar mı?', puan: '5 puan', cevap: 'Yer değiştirme var mı ve kuvvetle aynı doğrultuda mı, buna bakılır.' },
      { metin: 'Garsonun tepsi üzerinde iş yapmamasının nedeni nedir?', puan: '3 puan', cevap: 'Tepsiye uyguladığı kuvvet yukarı, yer değiştirme yataydır. Kuvvet harekete diktir.' },
      { metin: 'Bir kutuyu 20 N’lık yatay kuvvetle 5 m çeken çocuk kaç J iş yapar?', puan: '2 puan', cevap: 'W = F Δx = 20 × 5 = 100 J' },
    ],
  }),
  guc: () => k.soru({
    etiket: 'DERS KİTABI TİPİ', kod: 'FİZ.10.2.2', baslik: 'Hangi vinç daha güçlü?',
    baglam: 'İki vinç, 600 N ağırlığındaki özdeş yükleri sabit hızla 10 m yükseğe çıkarıyor. A vinci bunu 12 s’de, B vinci 20 s’de yapıyor.',
    tablo: { basliklar: ['Vinç', 'İş (J)', 'Süre (s)', 'Güç (W)'], doldur: 1, satirlar: [['A', '6000', '12', '500'], ['B', '6000', '20', '300']] },
    maddeler: [
      { metin: 'Vinçlerin yük üzerinde yaptığı iş kaç J’dür?', puan: '3 puan', adimlar: ['W = F Δx = 600 × 10'], cevap: 'İkisi de 6000 J iş yapar.' },
      { metin: 'Vinçlerin güçlerini bulunuz.', puan: '4 puan', adimlar: ['P = W / t'], cevap: 'A: 6000 / 12 = 500 W.  B: 6000 / 20 = 300 W.' },
      { metin: 'Sonucu yorumlayınız.', puan: '3 puan', cevap: 'Aynı işi daha kısa sürede yapan A vinci daha güçlüdür.' },
    ],
  }),
  kwh: () => k.soru({
    etiket: 'GÜNLÜK HAYAT', kod: 'FİZ.10.2.2', baslik: 'Elektrik faturası',
    baglam: 'Gücü 2000 W olan bir ısıtıcı her gün 3 saat çalıştırılıyor. Elektriğin 1 kWh’i 3 TL’dir.',
    maddeler: [
      { metin: 'Isıtıcı bir günde kaç kWh enerji tüketir?', puan: '3 puan', adimlar: ['2000 W = 2 kW', 'Enerji = güç × süre = 2 × 3'], cevap: '6 kWh' },
      { metin: '30 günde kaç kWh enerji tüketir?', puan: '3 puan', adimlar: ['6 × 30'], cevap: '180 kWh' },
      { metin: 'Bu tüketim faturaya kaç TL yansır?', puan: '2 puan', adimlar: ['180 × 3'], cevap: '540 TL' },
      { metin: 'kW ile kWh arasındaki fark nedir?', puan: '2 puan', cevap: 'kW güç birimidir. kWh enerji birimidir, faturada ödenen enerjidir.' },
    ],
  }),
  donusum: () => k.soru({
    etiket: 'EŞLEŞTİR', kod: 'FİZ.10.2.3', baslik: 'Enerji dönüşümleri',
    baglam: 'Enerji bir biçimden başka bir biçime dönüşür.',
    tablo: { basliklar: ['Araç', 'Enerji dönüşümü'], doldur: 0, satirlar: [
      ['El feneri', 'Kimyasal → elektrik → ışık'],
      ['Ütü', 'Elektrik → ısı'],
      ['Baraj (hidroelektrik santral)', 'Potansiyel → kinetik → elektrik'],
      ['Pilli oyuncak araba', 'Kimyasal → elektrik → kinetik'],
      ['Hoparlör', 'Elektrik → ses'],
    ] },
    maddeler: [
      { metin: 'Her araçtaki enerji dönüşümünü sırasıyla yazınız.', puan: '5 puan', cevap: 'Zinciri sırayla ve okla yaz. Pil ve akü enerji üretmez, kimyasal enerjiyi dönüştürür.' },
      { metin: 'Bu dönüşümlerin hepsinde ortak olan kayıp nedir?', puan: '3 puan', cevap: 'Enerjinin bir kısmı ısıya dönüşür.' },
      { metin: 'Bütün enerji biçimlerinin ortak birimi nedir?', puan: '2 puan', cevap: 'Joule (J)' },
    ],
  }),
  mekanik: () => k.soru({
    etiket: 'DERS KİTABI TİPİ', kod: 'FİZ.10.2.4', baslik: 'Serbest bırakılan cisim', sekil: s.sDus,
    baglam: 'Kütlesi 4 kg olan cisim, sürtünmelerin önemsiz olduğu ortamda yerden 20 m yükseklikten serbest bırakılıyor. (g = 10 m/s²)',
    maddeler: [
      { metin: 'Cismin başlangıçtaki mekanik enerjisi kaç J’dür?', puan: '3 puan', adimlar: [{ metin: 'Hızı sıfır, yalnızca potansiyel enerjisi var: m g h = 4 × 10 × 20', vurgu: 'ust' }], cevap: '800 J' },
      { metin: 'Yerden 10 m yüksekteyken kinetik enerjisi kaç J’dür?', puan: '4 puan', adimlar: [{ metin: 'Potansiyel enerji: 4 × 10 × 10 = 400 J', vurgu: 'orta' }, 'Mekanik enerji korunur: 800 − 400'], cevap: '400 J', cevapVurgu: 'orta' },
      { metin: 'Cisim yere kaç m/s hızla çarpar?', puan: '3 puan', adimlar: [{ metin: 'Yerde bütün enerji kinetiktir: 800 = (1/2) × 4 × ϑ²', vurgu: 'alt' }, 'ϑ² = 400'], cevap: 'ϑ = 20 m/s', cevapVurgu: 'orta,alt' },
    ],
  }),
  kinetik: () => k.soru({
    etiket: 'YORUM', kod: 'FİZ.10.2.2, FİZ.10.2.4', baslik: 'Hız iki katına çıkarsa',
    baglam: 'Kütlesi 2 kg olan bir cisim yatay ve sürtünmesiz yolda 3 m/s hızla hareket ediyor. Cisme hareket yönünde bir kuvvet uygulanıyor ve hızı 6 m/s oluyor.',
    tablo: { basliklar: ['Hız (m/s)', 'Kinetik enerji (J)'], doldur: 0, satirlar: [['3', '9'], ['6', '36']] },
    maddeler: [
      { metin: 'Cismin ilk ve son kinetik enerjisini bulunuz.', puan: '4 puan', adimlar: ['İlk: (1/2) × 2 × 3² = 9 J', 'Son: (1/2) × 2 × 6² = 36 J'], cevap: 'Hız 2 katına çıkınca kinetik enerji 4 katına çıkar.' },
      { metin: 'Kuvvetin cisim üzerinde yaptığı iş kaç J’dür?', puan: '4 puan', adimlar: ['Net kuvvetin yaptığı iş, kinetik enerjideki değişime eşittir: 36 − 9'], cevap: '27 J' },
      { metin: 'Bu sonuç hangi ilkeyle açıklanır?', puan: '2 puan', cevap: 'İş-kinetik enerji teoremi' },
    ],
  }),
  kaynak: () => k.soru({
    etiket: 'SINIFLANDIR', kod: 'FİZ.10.2.5', baslik: 'Yenilenebilen mi, yenilenemeyen mi?',
    baglam: 'Enerji kaynakları, tükenip tükenmemelerine göre iki gruba ayrılır.',
    tablo: { basliklar: ['Kaynak', 'Grup'], doldur: 0, satirlar: [
      ['Rüzgâr', 'Yenilenebilen'],
      ['Doğal gaz', 'Yenilenemeyen'],
      ['Hidrolik (su)', 'Yenilenebilen'],
      ['Nükleer', 'Yenilenemeyen'],
      ['Jeotermal', 'Yenilenebilen'],
      ['Kömür', 'Yenilenemeyen'],
    ] },
    maddeler: [
      { metin: 'Kaynakların karşısına grubunu yazınız.', puan: '6 puan', cevap: 'Fosil yakıtlar (kömür, petrol, doğal gaz) ve nükleer enerji yenilenemeyendir.' },
      { metin: 'Güneş enerjisi ile kömürü bir üstün, bir zayıf yanıyla karşılaştırınız.', puan: '4 puan', cevap: 'Güneş: tükenmez ve çevreyi kirletmez, ama geceleri ve bulutlu havada üretim düşer. Kömür: her an üretim yapılabilir, ama tükenir ve havayı kirletir.' },
    ],
  }),
  vt: () => k.soru({
    etiket: '1. YAZILI KONUSU', kod: 'FİZ.10.1.2, FİZ.10.1.3', baslik: 'Hız-zaman grafiği', sekil: s.sVt,
    baglam: 'Durgun hâlden harekete geçen bir aracın hız-zaman grafiği verilmiştir. Bazı senaryolarda bu konudan da soru vardır.',
    maddeler: [
      { metin: 'Aracın 0 ile 4 s arasındaki ivmesi kaç m/s²’dir?', puan: '3 puan', adimlar: ['a = Δϑ / Δt = 20 / 4'], cevap: '5 m/s²' },
      { metin: 'Araç 0 ile 4 s arasında kaç metre yer değiştirir?', puan: '3 puan', adimlar: [{ metin: 'Üçgenin alanı: 4 × 20 / 2', vurgu: 'C1' }], cevap: '40 m', cevapVurgu: 'C1' },
      { metin: 'Araç 8 saniyede toplam kaç metre yer değiştirir?', puan: '4 puan', adimlar: [{ metin: '4 ile 8 s arası sabit hız: 20 × 4 = 80 m', vurgu: 'C2' }, '40 + 80'], cevap: '120 m', cevapVurgu: 'C1,C2' },
    ],
  }),
});

const KAPANIS = (k) => k.kapanis({ baslik: 'Sınavında başarılar.', vurgu: 'Abone olmayı unutma.', aciklama: 'Bu sunumun linki video açıklamasında. Kısa notlar ve kavram kartları: benfizikyapamiyorum.com/ucretsiz/pdf' });

module.exports = {
  tam: (k) => {
    const s = sekiller(k), q = sorular(k, s);
    return [
      k.kapak({ etiket: '10. SINIF FİZİK, 1. DÖNEM 2. YAZILI', baslik: 'Sınav çalışması.', vurgu: 'MEB senaryolarındaki her konudan soru.', aciklama: 'İş ve kuvvet-yer değiştirme grafiği, güç ve kWh, enerji biçimleri, mekanik enerji ve enerji kaynakları. Sorular ders kitabı tipinde, cevaplar adım adım.' }),
      k.konu({
        etiket: 'SINAV HARİTASI', kod: 'MEB konu-soru dağılım tablosu', baslik: 'Hangi konudan kaç soru?', sekil: HARITA,
        maddeler: [
          'MEB bu sınav için beş senaryo yayımladı. Okulun bunlardan birini seçer. Senaryonu fizik öğretmenine sor.',
          'İş, güç ve enerji biçimleri her senaryoda var. İş ve güçten çoğunlukla ikişer soru gelir.',
          'Bazı senaryolarda 1. yazılı konularından da soru var: sabit hızlı ve sabit ivmeli hareket.',
          'Sınavda 7 ya da 8 açık uçlu soru olur.',
        ],
      }),
      q.fx1(), q.fx2(), q.isVarMi(), q.guc(), q.kwh(), q.donusum(),
      k.konu({
        etiket: 'HATIRLA', kod: 'FİZ.10.2.4', baslik: 'Mekanik enerji', sekil: s.sDus,
        maddeler: [
          { formul: 'E<sub>K</sub> = (1/2) m ϑ²', aciklama: 'Kinetik enerji: cismin hareketi nedeniyle sahip olduğu enerji.' },
          { formul: 'E<sub>P</sub> = m g h', aciklama: 'Yer çekimi potansiyel enerjisi: cismin konumu nedeniyle sahip olduğu enerji.', vurgu: 'ust' },
          { metin: '<b>Mekanik enerji</b> ikisinin toplamıdır. Sürtünme yoksa korunur: biri azalırken diğeri aynı miktarda artar.', vurgu: 'orta,alt' },
        ],
      }),
      q.mekanik(), q.kinetik(), q.kaynak(), q.vt(),
      k.konu({
        etiket: 'SON KONTROL', baslik: 'Puan kaybettiren beş yer',
        maddeler: [
          'Grafikte toplam işi bulurken eksenin altındaki alanı çıkar.',
          'Önce birimi çevir: 2000 W = 2 kW, 30 dakika = yarım saat.',
          'kW güç, kWh enerji birimidir. İkisini karıştırma.',
          'Kinetik enerjide hızın karesi var. Hız 2 katına çıkarsa enerji 4 katına çıkar.',
          'Nükleer enerji yenilenemeyen, hidrolik enerji yenilenebilen kaynaktır.',
        ],
      }),
      KAPANIS(k),
    ];
  },
  acil: (k) => {
    const s = sekiller(k), q = sorular(k, s);
    return [
      k.kapak({ etiket: '10. SINIF FİZİK, 1. DÖNEM 2. YAZILI', baslik: 'Acil sınav çalışması.', vurgu: 'Sınavdan önce son tekrar.', aciklama: 'En çok soru gelen konular: iş, güç, kWh ve mekanik enerji. Kısa not, hemen ardından soru.' }),
      k.konu({
        etiket: 'KISA NOT 1', kod: 'FİZ.10.2.1', baslik: 'İş', sekil: s.sFx2,
        maddeler: [
          { formul: 'W = F Δx', aciklama: 'Birimi joule (J). Cisim kuvvet doğrultusunda yer değiştirmelidir.' },
          'Yer değiştirme yoksa ya da kuvvet harekete dikse iş yapılmaz.',
          { metin: 'Kuvvet-yer değiştirme grafiğinde alan işi verir.', vurgu: 'B1' },
          { metin: 'Eksenin altındaki alan negatif iştir, toplamdan çıkarılır.', vurgu: 'B1,B2' },
        ],
      }),
      q.fx1(),
      k.konu({
        etiket: 'KISA NOT 2', kod: 'FİZ.10.2.2', baslik: 'Güç ve kWh',
        maddeler: [
          { formul: 'P = W / t', aciklama: 'Birimi watt (W). 1 kW = 1000 W. Aynı işi kısa sürede yapan daha güçlüdür.' },
          { formul: 'Tüketilen enerji = güç × süre', aciklama: 'Güç kW, süre saat alınırsa sonuç kWh çıkar.' },
          'Fatura tutarı = tüketim (kWh) × birim fiyat.',
        ],
      }),
      q.guc(), q.kwh(),
      k.konu({
        etiket: 'KISA NOT 3', kod: 'FİZ.10.2.3, FİZ.10.2.4', baslik: 'Enerji biçimleri ve mekanik enerji', sekil: s.sDus,
        maddeler: [
          'Enerji dönüşümünü okla yaz: kimyasal → elektrik → ışık. Her dönüşümde bir miktar ısı açığa çıkar.',
          { formul: 'E<sub>K</sub> = (1/2) m ϑ²', aciklama: 'Kinetik enerji.' },
          { formul: 'E<sub>P</sub> = m g h', aciklama: 'Yer çekimi potansiyel enerjisi.', vurgu: 'ust' },
          { metin: 'Sürtünme yoksa mekanik enerji korunur.', vurgu: 'orta,alt' },
        ],
      }),
      q.mekanik(), q.kaynak(),
      k.konu({
        etiket: 'SON KONTROL', baslik: 'Sınav kâğıdında unutma',
        maddeler: [
          'Her sonucun yanına birimini yaz: J, W, kWh, m/s.',
          'Grafikte alanı hesaplarken şekli parçalara ayır: dikdörtgen ve üçgen.',
          'Bazı senaryolarda 1. yazılı konuları da var: sabit hızlı hareket, ivme ve hız-zaman grafiği.',
          'Zamanın varsa uzun sınav çalışması videosunu da izle.',
        ],
      }),
      KAPANIS(k),
    ];
  },
};
