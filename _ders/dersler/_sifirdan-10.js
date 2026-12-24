// 10. sınıf, 1. dönem 2. yazılı: "Sıfırdan Anlatım" sunumu.
// Hiç bilmeyen öğrenci için: her konuda kısa anlatım, birlikte çözülen kolay soru, "sen dene" sorusu.
// Kural: bir iki kısa işlem, tam sayı. Sorular uzun ve acil sunumdakilerle aynı değildir. g = 10 m/s².
'use strict';
const T = '#b06a3b', N = '#1d3b8f', G = '#244f40', K = '#a33a2a', S = '#173430', GR = '#6b7d76', M = '#7a3b8f';
const yz = (x, y, t, renk = S, boy = 24, a = 'middle', w = 800) => `<text x="${x}" y="${y}" font-size="${boy}" font-weight="${w}" fill="${renk}" text-anchor="${a}">${t}</text>`;
const zemin = (x1, x2, y) => `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${GR}" stroke-width="3"/>`;
const alt = (h, t) => `${h}<tspan font-size="0.68em" dy="0.3em">${t}</tspan><tspan dy="-0.2em"> </tspan>`;

function sekiller(k) {
  // Kutu, kuvvet ve yer değiştirme
  const is = (F, dx) => k.svg(620, 300,
    `<g opacity=".35">${k.kutu(450, 150, 90)}</g>` + k.kutu(100, 150, 90) + zemin(20, 600, 196) +
    k.ok({ x1: 147, y1: 150, x2: 270, y2: 150, renk: N, ad: 'F', etiket: F, ex: -56, ey: -20 }) +
    `<g class="vek" data-ad="dx"><path d="M100 214 V240 M450 214 V240 M100 227 H450" fill="none" stroke="${T}" stroke-width="3.5"/>${yz(275, 272, dx, T, 28)}</g>`);

  // Kuvvet-yer değiştirme grafikleri
  const gr = (o) => k.grafik({ xad: 'x (m)', yad: 'F (N)', ...o });
  const g0 = gr({ x1: 6, y1: 30, xt: [0, 2, 4, 6], yt: [0, 10, 20, 30] });
  const sG0 = k.svg(g0.w, g0.h, g0.zemin + g0.alan([[0, 0], [0, 20], [2, 20], [2, 0]], '#8fb4e0', 'A1', true, '40 J') +
    g0.alan([[2, 0], [2, 20], [6, 0]], '#e9a774', 'A2', true, '40 J') + g0.cizgi([[0, 20], [2, 20], [6, 0]], K));
  const g1 = gr({ x1: 4, y1: 30, xt: [0, 1, 2, 3, 4], yt: [0, 10, 20, 30] });
  const sG1 = k.svg(g1.w, g1.h, g1.zemin + g1.alan([[0, 0], [0, 20], [3, 20], [3, 0]], '#8fb4e0', 'A1', true, '60 J') + g1.cizgi([[0, 20], [3, 20]], K) +
    g1.cizgi([[3, 20], [3, 0]], K, '', false, 2.5));
  const g2 = gr({ x1: 4, y1: 15, xt: [0, 1, 2, 3, 4], yt: [0, 5, 10, 15] });
  const sG2 = k.svg(g2.w, g2.h, g2.zemin + g2.alan([[0, 0], [0, 10], [4, 0]], '#e9a774', 'A1', true, '20 J') + g2.cizgi([[0, 10], [4, 0]], K));

  // Aynı iş, farklı süre
  const kisi = (x, ad, sure, P, renk, id, W = '300 J') => `<g class="vek" data-ad="${id}"><rect x="${x}" y="10" width="280" height="250" rx="16" fill="#fff" stroke="${renk}" stroke-width="3.5"/>${yz(x + 140, 56, ad, renk, 32)}${yz(x + 24, 112, 'iş', GR, 24, 'start')}${yz(x + 256, 112, W, S, 28, 'end')}${yz(x + 24, 162, 'süre', GR, 24, 'start')}${yz(x + 256, 162, sure, S, 28, 'end')}<line x1="${x + 24}" y1="184" x2="${x + 256}" y2="184" stroke="#d9e2da" stroke-width="3"/>${yz(x + 24, 230, 'güç', GR, 24, 'start')}</g><g class="vek gizli" data-ad="${id}P">${yz(x + 256, 230, P, T, 34, 'end')}</g>`;
  const sGuc = k.svg(600, 270, kisi(10, 'Ali', '10 s', '30 W', N, 'a') + kisi(310, 'Ece', '5 s', '60 W', G, 'e'));

  const sGuc1 = k.svg(600, 270, kisi(10, '1. motor', '10 s', '20 W', N, 'a', '200 J') + kisi(310, '2. motor', '5 s', '40 W', G, 'e', '200 J'));

  // Fatura: güç x süre = enerji
  const kk = (x, w, ad, b, renk, id) => `<g class="vek" data-ad="${id}"><rect x="${x}" y="60" width="${w}" height="130" rx="16" fill="#fff" stroke="${renk}" stroke-width="3.5"/>${yz(x + w / 2, 114, ad, renk, 30)}${yz(x + w / 2, 160, b, S, 28)}</g>`;
  const sKwh = k.svg(620, 250, kk(10, 150, 'güç', 'kW', N, 'p') + yz(185, 140, '×', S, 44) + kk(210, 150, 'süre', 'h', G, 't') + yz(386, 140, '=', S, 44) + kk(412, 198, 'enerji', 'kWh', T, 'e') + yz(285, 232, 'h: saat', GR, 24));

  // Kinetik ve potansiyel enerji
  const araba = (x, y) => `<path d="M${x} ${y} h170 v-34 q0 -10 -12 -12 l-30 -5 -26 -34 h-62 l-24 36 -10 3 q-6 2 -6 12z" fill="#9db7e6" stroke="${N}" stroke-width="3.5" stroke-linejoin="round"/><path d="M${x + 42} ${y - 52} l17 -24 h18 v24z M${x + 86} ${y - 76} h12 l18 24 h-30z" fill="#fff"/><circle cx="${x + 40}" cy="${y}" r="18" fill="${S}"/><circle cx="${x + 40}" cy="${y}" r="7" fill="#fff"/><circle cx="${x + 130}" cy="${y}" r="18" fill="${S}"/><circle cx="${x + 130}" cy="${y}" r="7" fill="#fff"/>`;
  const raf = (x, y, h, m, et, id) => `<rect x="${x}" y="${y}" width="150" height="12" fill="#b9b3a2"/><rect x="${x + 136}" y="${y}" width="14" height="${h}" fill="#b9b3a2"/>${k.kutu(x + 62, y - 36, 72, m)}<g class="vek" data-ad="${id}"><path d="M${x + 30} ${y + 16} V${y + h - 4}" stroke="${T}" stroke-width="4"/><polygon points="${x + 30},${y + 14} ${x + 23},${y + 28} ${x + 37},${y + 28}" fill="${T}"/><polygon points="${x + 30},${y + h - 2} ${x + 23},${y + h - 16} ${x + 37},${y + h - 16}" fill="${T}"/>${yz(x + 46, y + h / 2 + 12, et, T, 28, 'start')}</g>`;
  const enerji = (m1, v, m2, h) => k.svg(620, 340,
    zemin(10, 330, 270) + zemin(370, 612, 270) + `<g class="vek" data-ad="ek">${araba(30, 250)}${m1 ? yz(115, 318, m1, S, 26) : ''}</g>` +
    k.ok({ x1: 208, y1: 226, x2: 300, y2: 226, renk: N, ad: 'ek', etiket: v, ex: -44, ey: -22 }) +
    `<g class="vek" data-ad="ep">${raf(410, 130, 140, m2, h, 'ep')}</g>`);
  const sE0 = enerji('', 'ϑ', 'm', 'h'), sE1 = enerji('2 kg', '4 m/s', '2 kg', '5 m'), sE2 = enerji('4 kg', '2 m/s', '1 kg', '3 m');

  // Mekanik enerji: her yükseklikte aynı boyda çubuk (mavi: potansiyel, turuncu: kinetik)
  const mek = (E, ep, acik) => {
    const W = 330, x0 = 230, sat = (y, p, id, giz) => {
      const pw = W * p / E, kw = W - pw;
      return `<g class="vek${giz ? ' gizli' : ''}" data-ad="${id}">` + (pw ? `<rect x="${x0}" y="${y - 26}" width="${pw}" height="52" fill="#8fb4e0" stroke="${N}" stroke-width="2.5"/>${yz(x0 + pw / 2, y + 9, alt('E', 'P') + '= ' + p + ' J', S, pw < 130 ? 20 : 24)}` : '') +
        (kw ? `<rect x="${x0 + pw}" y="${y - 26}" width="${kw}" height="52" fill="#e9a774" stroke="${T}" stroke-width="2.5"/>${yz(x0 + pw + kw / 2, y + 9, alt('E', 'K') + '= ' + (E - p) + ' J', S, kw < 130 ? 20 : 24)}` : '') + `</g>`;
    };
    const top = (y, o) => `<circle cx="110" cy="${y}" r="24" fill="#e9a774" fill-opacity="${o}" stroke="${T}" stroke-width="3"/>`;
    return k.svg(620, 400, `<line x1="110" y1="60" x2="110" y2="330" stroke="${GR}" stroke-width="2.5" stroke-dasharray="8 7"/>` + top(60, 1) + top(195, .55) + top(330, .55) + zemin(20, 600, 356) + yz(24, 390, 'yer', GR, 22, 'start') +
      yz(160, 68, 'üst', GR, 22, 'start') + yz(150, 203, 'yolda', GR, 22, 'start') + yz(150, 338, 'yerde', GR, 22, 'start') + sat(60, E, 'ust', false) + sat(195, ep, 'orta', !acik) + sat(330, 0, 'alt', !acik));
  };
  const sM0 = mek(100, 50, false), sM1 = mek(80, 50, false), sM2 = mek(60, 20, false);

  // Enerji kaynakları
  const grup = (x, ad, liste, renk, id) => `<g class="vek" data-ad="${id}"><rect x="${x}" y="8" width="292" height="${74 + liste.length * 46}" rx="16" fill="#fff" stroke="${renk}" stroke-width="3.5"/><path d="M${x} 62 V24 q0 -16 16 -16 h260 q16 0 16 16 V62z" fill="${renk}"/>${yz(x + 146, 46, ad, '#fff', 27)}${liste.map((t, i) => yz(x + 24, 104 + i * 46, t, S, 26, 'start', 700)).join('')}</g>`;
  const sKay = k.svg(620, 370, grup(8, 'Yenilenebilen', ['Güneş', 'Rüzgâr', 'Su (hidrolik)', 'Jeotermal', 'Dalga', 'Biyokütle'], G, 'y') + grup(320, 'Yenilenemeyen', ['Kömür', 'Petrol', 'Doğal gaz', 'Nükleer'], K, 'n'));
  return { sI0: is('F', 'Δx'), sI1: is('10 N', '4 m'), sI2: is('5 N', '6 m'), sG0, sG1, sG2, sGuc, sGuc1, sKwh, sE0, sE1, sE2, sM0, sM1, sM2, sKay };
}

const BIR = 'BİRLİKTE ÇÖZELİM', DENE = 'SEN DENE', DUR = 'Videoyu durdur, kendin çöz';

module.exports = (k) => {
  const s = sekiller(k);
  const birlikte = (o) => k.soru({ etiket: BIR, ...o }), dene = (o) => k.soru({ etiket: DENE, etiketRenk: 'B', baslik: DUR, ...o });
  return [
    k.kapak({ etiket: '10. SINIF FİZİK, 1. DÖNEM 2. YAZILI', baslik: 'Sıfırdan anlatım.', vurgu: 'Hiç bilmiyorsan buradan başla.', aciklama: 'Yedi konu. Her konuda önce kısa anlatım, sonra birlikte bir kolay soru, sonra sıra sende.' }),

    k.konu({ etiket: 'KONU 1', baslik: 'İş nedir?', sekil: s.sI0, maddeler: [
      { metin: 'Bir kuvvet cismi <b>kendi doğrultusunda</b> hareket ettiriyorsa iş yapar.', vurgu: 'F,dx' },
      { formul: 'W = F × Δx', aciklama: 'İş = kuvvet × yer değiştirme. Birimi joule (J).', vurgu: 'F,dx' },
      'Cisim yer değiştirmiyorsa iş <b>sıfırdır</b>.',
      'Kuvvet harekete dikse de iş <b>sıfırdır</b>.',
    ] }),
    birlikte({ baslik: 'Kutuyu çek', sekil: s.sI1, baglam: 'Bir çocuk, kutuyu yatay 10 N kuvvetle 4 m çekiyor.', maddeler: [
      { metin: 'Çocuğun yaptığı iş kaç J’dür?', adimlar: [{ metin: 'W = F × Δx = 10 × 4', vurgu: 'F,dx' }], cevap: '40 J' },
      { metin: 'Çocuk aynı kuvvetle itse de kutu kıpırdamasaydı kaç J iş yapardı?', adimlar: ['Yer değiştirme 0.'], cevap: '0' },
    ] }),
    dene({ sekil: s.sI2, baglam: 'Bir oyuncak, yatay 5 N kuvvetle 6 m çekiliyor.', maddeler: [
      { metin: 'Yapılan iş kaç J’dür?', adimlar: [{ metin: '5 × 6', vurgu: 'F,dx' }], cevap: '30 J' },
      { metin: 'Halteri başının üstünde hareketsiz tutan sporcu, halter üzerinde iş yapar mı?', cevap: 'Yapmaz. Yer değiştirme yok.' },
    ] }),

    k.konu({ etiket: 'KONU 2', baslik: 'Kuvvet-yer değiştirme grafiği', sekil: s.sG0, maddeler: [
      'Bu grafikte iş, çizginin <b>altındaki alandır</b>.',
      { metin: '<b>Dikdörtgen:</b> iki kenarı çarp. 2 × 20 = 40 J', vurgu: 'A1' },
      { metin: '<b>Üçgen:</b> çarp, ikiye böl. 4 × 20 / 2 = 40 J', vurgu: 'A2' },
      { metin: 'Toplam iş: 40 + 40 = 80 J', vurgu: 'A1,A2' },
    ] }),
    birlikte({ baslik: 'Alanı bul', sekil: s.sG1, baglam: 'Bir cisme hareket yönünde uygulanan kuvvetin grafiği verilmiştir.', maddeler: [
      { metin: 'Kuvvet kaç N’dır?', cevap: '20 N. Dikey eksenden okuruz.' },
      { metin: 'Kuvvetin 3 m boyunca yaptığı iş kaç J’dür?', adimlar: [{ metin: 'Dikdörtgenin alanı: 3 × 20', vurgu: 'A1' }], cevap: '60 J', cevapVurgu: 'A1' },
    ] }),
    dene({ sekil: s.sG2, baglam: 'Bir cisme hareket yönünde uygulanan kuvvetin grafiği verilmiştir.', maddeler: [
      { metin: 'Çizginin altındaki şekil hangisidir?', cevap: 'Üçgen', cevapVurgu: 'A1' },
      { metin: 'Kuvvetin 4 m boyunca yaptığı iş kaç J’dür?', adimlar: [{ metin: 'Üçgenin alanı: 4 × 10 / 2', vurgu: 'A1' }], cevap: '20 J', cevapVurgu: 'A1' },
    ] }),

    k.konu({ etiket: 'KONU 3', baslik: 'Güç nedir?', sekil: s.sGuc, maddeler: [
      { metin: 'Ali ve Ece aynı işi yapıyor. Ece daha kısa sürede bitiriyor.', vurgu: 'a,e' },
      { formul: 'P = W / t', aciklama: 'Güç = iş / süre. Birimi watt (W).', vurgu: 'a,e' },
      { metin: 'Ali: 300 / 10 = 30 W<br>Ece: 300 / 5 = 60 W', vurgu: 'a,e,aP,eP' },
      'Aynı işi <b>daha kısa sürede</b> yapan daha güçlüdür.',
    ] }),
    birlikte({ baslik: 'Güç kaç watt?', sekil: s.sGuc1, baglam: 'İki motor da 200 J iş yapıyor. Birinci motor 10 saniyede, ikinci motor 5 saniyede bitiriyor.', maddeler: [
      { metin: 'Birinci motorun gücü kaç W’tır?', adimlar: [{ metin: 'P = W / t = 200 / 10', vurgu: 'a' }], cevap: '20 W', cevapVurgu: 'a,aP' },
      { metin: 'İkinci motorun gücü kaç W’tır?', adimlar: [{ metin: '200 / 5', vurgu: 'e,aP' }], cevap: '40 W. Süre yarıya indi, güç iki katına çıktı.', cevapVurgu: 'e,eP,aP' },
    ] }),
    dene({ baglam: 'Bir öğrenci merdiven çıkarken 20 saniyede 1000 J iş yapıyor.', maddeler: [
      { metin: 'Öğrencinin gücü kaç W’tır?', adimlar: ['1000 / 20'], cevap: '50 W' },
      { metin: 'Aynı merdiveni koşarak çıksaydı gücü artar mıydı, azalır mıydı?', cevap: 'Artardı. Aynı işi daha kısa sürede yapardı.' },
    ] }),

    k.konu({ etiket: 'KONU 4', baslik: 'Elektrik faturası ve kWh', sekil: s.sKwh, maddeler: [
      { formul: 'Enerji = güç × süre', aciklama: 'Güç kW, süre saat ise enerji kWh çıkar.', vurgu: 'p,t,e' },
      { metin: 'Önce birimi çevir: 1000 W = 1 kW, 2000 W = 2 kW', vurgu: 'p' },
      { metin: '<b>kW</b> güç birimidir. <b>kWh</b> enerji birimidir.', vurgu: 'p,e' },
      { metin: 'Faturada kWh için para öderiz.', vurgu: 'e' },
    ] }),
    birlikte({ baslik: 'Ütü ne kadar yakar?', sekil: s.sKwh, baglam: 'Gücü 1000 W olan bir ütü 2 saat çalışıyor. Elektriğin 1 kWh’i 3 TL’dir.', maddeler: [
      { metin: 'Ütü kaç kWh enerji harcar?', adimlar: ['1000 W = 1 kW', '1 × 2'], cevap: '2 kWh' },
      { metin: 'Kaç TL öderiz?', adimlar: ['2 × 3'], cevap: '6 TL' },
    ] }),
    dene({ sekil: s.sKwh, baglam: 'Gücü 3000 W olan bir fırın 2 saat çalışıyor. Elektriğin 1 kWh’i 3 TL’dir.', maddeler: [
      { metin: 'Fırın kaç kWh enerji harcar?', adimlar: ['3000 W = 3 kW', '3 × 2'], cevap: '6 kWh' },
      { metin: 'Kaç TL öderiz?', adimlar: ['6 × 3'], cevap: '18 TL' },
    ] }),

    k.konu({ etiket: 'KONU 5', baslik: 'Kinetik ve potansiyel enerji', sekil: s.sE0, maddeler: [
      { metin: 'Hareket eden her cismin <b>kinetik</b> enerjisi vardır.', vurgu: 'ek' },
      { formul: 'E<sub>K</sub> = (1/2) m ϑ²', aciklama: 'm: kütle (kg), ϑ: hız (m/s). Önce hızın karesini al.', vurgu: 'ek' },
      { metin: 'Yüksekte duran her cismin <b>potansiyel</b> enerjisi vardır.', vurgu: 'ep' },
      { formul: 'E<sub>P</sub> = m g h', aciklama: 'g = 10 m/s², h: yükseklik (m)', vurgu: 'ep' },
    ] }),
    birlikte({ baslik: 'Yerine yaz, hesapla', sekil: s.sE1, baglam: '2 kg’lık oyuncak araba 4 m/s hızla gidiyor. 2 kg’lık kutu 5 m yükseklikte duruyor. (g = 10 m/s²)', maddeler: [
      { metin: 'Arabanın kinetik enerjisi kaç J’dür?', adimlar: [{ metin: '4² = 16', vurgu: 'ek' }, { metin: '(1/2) × 2 × 16', vurgu: 'ek' }], cevap: '16 J' },
      { metin: 'Kutunun potansiyel enerjisi kaç J’dür?', adimlar: [{ metin: 'm g h = 2 × 10 × 5', vurgu: 'ep' }], cevap: '100 J' },
    ] }),
    dene({ sekil: s.sE2, baglam: '4 kg’lık oyuncak araba 2 m/s hızla gidiyor. 1 kg’lık kutu 3 m yükseklikte duruyor. (g = 10 m/s²)', maddeler: [
      { metin: 'Arabanın kinetik enerjisi kaç J’dür?', adimlar: [{ metin: '2² = 4', vurgu: 'ek' }, { metin: '(1/2) × 4 × 4', vurgu: 'ek' }], cevap: '8 J' },
      { metin: 'Kutunun potansiyel enerjisi kaç J’dür?', adimlar: [{ metin: '1 × 10 × 3', vurgu: 'ep' }], cevap: '30 J' },
    ] }),

    k.konu({ etiket: 'KONU 6', baslik: 'Mekanik enerji', sekil: s.sM0, maddeler: [
      { formul: 'Mekanik enerji = E<sub>K</sub> + E<sub>P</sub>', aciklama: 'Kinetik ve potansiyel enerjinin toplamı.' },
      { metin: 'Elimizden bıraktığımız topun başta yalnızca potansiyel enerjisi var.', vurgu: 'ust' },
      { metin: 'Düştükçe potansiyel azalır, kinetik artar.', vurgu: 'ust,orta' },
      { metin: 'Sürtünme yoksa <b>toplam hiç değişmez</b>. Çubukların boyu hep aynı.', vurgu: 'ust,orta,alt' },
    ] }),
    birlikte({ baslik: 'Toplam hep aynı', sekil: s.sM1, baglam: 'Durgun bırakılan bir topun en üstte potansiyel enerjisi 80 J’dür. Sürtünme yok.', maddeler: [
      { metin: 'Yolda potansiyel enerjisi 50 J iken kinetik enerjisi kaç J’dür?', adimlar: [{ metin: 'Toplam 80 J kalır: 80 − 50', vurgu: 'ust,orta' }], cevap: '30 J', cevapVurgu: 'orta' },
      { metin: 'Yere çarparken kinetik enerjisi kaç J’dür?', adimlar: [{ metin: 'Yükseklik 0, potansiyel enerji 0.', vurgu: 'alt' }], cevap: '80 J', cevapVurgu: 'orta,alt' },
    ] }),
    dene({ sekil: s.sM2, baglam: 'Durgun bırakılan bir elmanın en üstte potansiyel enerjisi 60 J’dür. Sürtünme yok.', maddeler: [
      { metin: 'Yolda potansiyel enerjisi 20 J iken kinetik enerjisi kaç J’dür?', adimlar: [{ metin: '60 − 20', vurgu: 'ust,orta' }], cevap: '40 J', cevapVurgu: 'orta' },
      { metin: 'Yere çarparken kinetik enerjisi kaç J’dür?', cevap: '60 J', cevapVurgu: 'orta,alt' },
    ] }),

    k.konu({ etiket: 'KONU 7', baslik: 'Enerji dönüşümleri ve kaynakları', sekil: s.sKay, maddeler: [
      'Enerji yok olmaz, <b>biçim değiştirir</b>. Ütü: elektrik → ısı',
      { metin: '<b>Yenilenebilen</b> kaynak tükenmez, doğa onu yeniler.', vurgu: 'y' },
      { metin: '<b>Yenilenemeyen</b> kaynak kullandıkça tükenir.', vurgu: 'n' },
      { metin: 'Dikkat: nükleer enerji yenilenemeyendir.', vurgu: 'n' },
    ] }),
    birlikte({ baslik: 'Hangi enerji neye dönüşür?', baglam: 'Kendine sor: ne veriyorum, ne alıyorum?',
      tablo: { basliklar: ['Araç', 'Enerji dönüşümü'], doldur: 0, satirlar: [
        ['Elektrikli soba', 'Elektrik → ısı'], ['Vantilatör', 'Elektrik → kinetik'],
        ['Rüzgâr türbini', 'Kinetik → elektrik'], ['Güneş paneli', 'Işık → elektrik']] },
      maddeler: [
        { metin: 'Her araçtaki enerji dönüşümünü yazınız.', cevap: 'Soldaki verdiğimiz, sağdaki aldığımız enerjidir.' },
        { metin: '<b>Sen dene:</b> Zil çalınca elektrik enerjisi hangi enerjiye dönüşür?', cevap: 'Ses enerjisine' },
      ] }),
    dene({ baslik: 'Tükenir mi, tükenmez mi?', baglam: 'Videoyu durdur, tabloyu defterinde doldur.',
      tablo: { basliklar: ['Kaynak', 'Grup'], doldur: 0, satirlar: [
        ['Güneş', 'Yenilenebilen'], ['Petrol', 'Yenilenemeyen'], ['Dalga', 'Yenilenebilen'], ['Uranyum (nükleer)', 'Yenilenemeyen']] },
      maddeler: [
        { metin: 'Kaynakların grubunu yazınız.', cevap: 'Yakılan fosil yakıtlar ve nükleer: yenilenemeyen.' },
      ] }),

    k.soru({ etiket: 'SON KONTROL', baslik: 'Beş soruda öğrendin mi?', baglam: 'Hepsini bildiysen uzun sınav çalışması videosuna geçebilirsin.',
      tablo: { basliklar: ['Soru', 'Cevap'], doldur: 0, satirlar: [
        ['6 N kuvvet, 2 m yer değiştirme: iş', '12 J'],
        ['100 J iş, 5 s süre: güç', '20 W'],
        ['2 kW ısıtıcı, 4 saat: enerji', '8 kWh'],
        ['1 kg cisim, 2 m yükseklik: potansiyel enerji', '20 J'],
        ['Jeotermal enerjinin grubu', 'Yenilenebilen']] },
      maddeler: [
        { metin: 'Cevapları defterine yaz, sonra karşılaştır.', cevap: 'Yanlışın varsa o konunun anlatımına geri dön, bir kez daha izle.' },
      ] }),
    k.kapanis({ baslik: 'Artık sıfırda değilsin.', vurgu: 'Abone olmayı unutma.', aciklama: 'Sıradaki video: 10. sınıf 2. yazılı sınav çalışması. Bu sunumun linki video açıklamasında.' }),
  ].map(h => h.replace(/class="sl (konu|soru)"/, 'class="sl $1 iri"'));
};
