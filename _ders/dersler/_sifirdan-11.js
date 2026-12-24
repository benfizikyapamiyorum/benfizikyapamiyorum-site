// 11. sınıf, 1. dönem 2. yazılı: "Sıfırdan Anlatım" sunumu.
// Hiç bilmeyen öğrenci için: her konuda kısa anlatım, birlikte çözülen kolay soru, "sen dene" sorusu.
// Kural: bir iki kısa işlem, kolay sayılar. Sorular uzun ve acil sunumdakilerle aynı değildir. g = 10 m/s², π = 3.
'use strict';
const T = '#b06a3b', N = '#1d3b8f', G = '#244f40', K = '#a33a2a', S = '#173430', GR = '#6b7d76';
const yz = (x, y, t, renk = S, boy = 24, a = 'middle', w = 800) => `<text x="${x}" y="${y}" font-size="${boy}" font-weight="${w}" fill="${renk}" text-anchor="${a}">${t}</text>`;
const zemin = (x1, x2, y) => `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${GR}" stroke-width="3"/>`;
const alt = (h, t) => `${h}<tspan font-size="0.68em" dy="0.3em">${t}</tspan><tspan dy="-0.2em"> </tspan>`;

function sekiller(k) {
  // Kutu, uygulanan kuvvet, sürtünme
  const surt = (m, F, f, notu, giz = true) => k.svg(620, 310,
    k.kutu(310, 140, 100, m) + zemin(20, 600, 191) +
    k.ok({ x1: 362, y1: 128, x2: 500, y2: 128, renk: N, ad: 'F', etiket: F, ex: 52, ey: 10 }) +
    k.ok({ x1: 258, y1: 172, x2: 140, y2: 172, renk: K, ad: 'f', etiket: f, ex: -50, ey: 10, gizli: giz }) +
    yz(310, 250, notu, S, 27));
  const sS0 = surt('', 'F', 'f', 'sürtünme, harekete zıt yönde', false);
  const sS1 = surt('4 kg', '30 N', '20 N', alt('k', 'k') + '= 0,5');
  const sS2 = surt('2 kg', '15 N', '10 N', alt('k', 'k') + '= 0,5');

  // Düşen cisim: ağırlık ve hava direnci
  const cisim = (x, y, d, id, ad, alt2) => `<g class="vek" data-ad="${id}"><circle cx="${x}" cy="${y}" r="26" fill="#e9a774" stroke="${T}" stroke-width="3"/><line x1="${x}" y1="${y + 26}" x2="${x}" y2="${y + 98}" stroke="${N}" stroke-width="7"/><polygon points="${x},${y + 118} ${x - 12},${y + 96} ${x + 12},${y + 96}" fill="${N}"/>${yz(x + 20, y + 98, 'G', N, 27, 'start')}` +
    (d ? `<line x1="${x}" y1="${y - 26}" x2="${x}" y2="${y - 26 - d + 20}" stroke="${K}" stroke-width="7"/><polygon points="${x},${y - 26 - d} ${x - 12},${y - 4 - d} ${x + 12},${y - 4 - d}" fill="${K}"/>${yz(x + 20, y - 8 - d, 'f', K, 27, 'start')}` : '') +
    `${yz(x, y + 164, ad, S, 24)}${yz(x, y + 194, alt2, GR, 20, 'middle', 700)}</g>`;
  const sL0 = k.svg(620, 370, cisim(105, 150, 0, 'l1', 'başta', 'hız sıfır') + cisim(310, 150, 46, 'l2', 'hızlanırken', 'f küçük, G büyük') + cisim(510, 150, 92, 'l3', 'limit hızda', 'f = G'));

  // Tek cisim: hava direnci çözümde açılır
  const dus = (m) => k.svg(620, 360, `<circle cx="310" cy="180" r="46" fill="#e9a774" stroke="${T}" stroke-width="3.5"/>${yz(310, 189, m, S, 26)}` +
    k.ok({ x1: 310, y1: 230, x2: 310, y2: 330, renk: N, ad: 'G', etiket: 'G', ex: 34, ey: -8 }) + k.ok({ x1: 310, y1: 130, x2: 310, y2: 30, renk: K, ad: 'f', etiket: 'f', ex: 30, ey: 24, gizli: true }));
  const sL1 = dus('60 kg'), sL2 = dus('2 kg');

  // Çember: konum, hız (teğet) ve ivme (merkeze)
  const cember = (rEt, giz) => {
    const cx = 270, cy = 190, r = 130;
    return k.svg(560, 380, `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${GR}" stroke-width="3" stroke-dasharray="9 8"/><circle cx="${cx}" cy="${cy}" r="6" fill="${S}"/>` +
      `<g class="vek" data-ad="r"><line x1="${cx}" y1="${cy}" x2="${cx - r}" y2="${cy}" stroke="${GR}" stroke-width="3.5"/>${yz(cx - r / 2, cy - 14, rEt, S, 26)}</g>` +
      `<circle cx="${cx}" cy="${cy - r}" r="18" fill="#e9a774" stroke="${T}" stroke-width="3"/>` +
      k.ok({ x1: cx + 20, y1: cy - r, x2: cx + 165, y2: cy - r, renk: N, ad: 'v', etiket: 'ϑ', ex: 26, ey: 10, gizli: giz }) +
      k.ok({ x1: cx, y1: cy - r + 22, x2: cx, y2: cy - 24, renk: K, ad: 'a', etiket: 'a', ex: 28, ey: -30, gizli: giz }) +
      `<g class="vek${giz ? ' gizli' : ''}" data-ad="v">${yz(cx + 95, cy - r - 24, 'teğet', N, 22)}</g><g class="vek${giz ? ' gizli' : ''}" data-ad="a">${yz(cx, cy + 40, 'merkeze doğru', K, 22)}</g>`);
  };
  const sC0 = cember('r', false), sC2 = cember('r = 2 m', true), sC1 = cember('r = 1 m', true);

  // Çembersel hareketin üç formülü yan yana
  const kf = (x, ad, f, birim, renk, id) => `<g class="vek" data-ad="${id}"><rect x="${x}" y="10" width="190" height="220" rx="16" fill="#fff" stroke="${renk}" stroke-width="3.5"/>${yz(x + 95, 56, ad, renk, 24)}${yz(x + 95, 128, f, S, 30)}${yz(x + 95, 196, birim, GR, 24)}</g>`;
  const sP0 = k.svg(620, 240, kf(8, 'periyot', 'T = t / n', 's', N, 'T') + kf(215, 'frekans', 'f = 1 / T', 's⁻¹', G, 'f') + kf(422, 'sürat', 'ϑ = 2πr / T', 'm/s', T, 'v'));

  // Elektrik yükleri
  const yuk = (x, y, q, id = '') => { const art = q[0] === '+'; return `<g class="vek" data-ad="${id}"><circle cx="${x}" cy="${y}" r="32" fill="${art ? '#f6d6c4' : '#d5e0f5'}" stroke="${art ? K : N}" stroke-width="3.5"/>${yz(x, y + 9, q, art ? K : N, 26)}</g>`; };
  const ara = (x1, x2, y, t) => `<path d="M${x1} ${y - 11} V${y + 11} M${x2} ${y - 11} V${y + 11} M${x1} ${y} H${x2}" stroke="${GR}" stroke-width="3" fill="none"/>${yz((x1 + x2) / 2, y + 36, t, GR, 26)}`;
  const kuv = (x1, x2, y, ad, giz = false, et = 'F') => k.ok({ x1, y1: y, x2, y2: y, renk: T, ad, etiket: et, ex: x2 > x1 ? -34 : 34, ey: -18, gizli: giz });
  const sQ0 = k.svg(620, 380, yz(20, 34, 'Aynı cins: iter', K, 26, 'start') + yuk(230, 100, '+') + yuk(390, 100, '+') + kuv(194, 90, 100, 'it') + kuv(426, 530, 100, 'it') +
    yz(20, 214, 'Zıt cins: çeker', N, 26, 'start') + yuk(130, 280, '+') + yuk(490, 280, '−') + kuv(166, 270, 280, 'cek') + kuv(454, 350, 280, 'cek') + ara(130, 490, 334, 'd'));
  const sQ1 = k.svg(620, 220, yuk(210, 90, '+q') + yuk(410, 90, '−q') + ara(210, 410, 156, 'd') + kuv(246, 300, 90, 'F', true, '') + kuv(374, 320, 90, 'F', true, '') + `<g class="vek gizli" data-ad="F">${yz(310, 60, 'çeker', T, 25)}</g>`);
  const sQ2 = k.svg(620, 220, yuk(210, 90, '−q') + yuk(410, 90, '−q') + ara(210, 410, 156, 'd') + kuv(174, 80, 90, 'F', true) + kuv(446, 540, 90, 'F', true));

  // Elektriksel alan: artıdan dışarı, eksiye doğru
  const alanYuk = (x, y, q, id, disari) => { let c = ''; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, i1 = disari ? 42 : 108, i2 = disari ? 108 : 42; c += k.ok({ x1: x + i1 * Math.cos(a), y1: y + i1 * Math.sin(a), x2: x + i2 * Math.cos(a), y2: y + i2 * Math.sin(a), renk: disari ? K : N, kalin: 5, ad: id }); } return c + yuk(x, y, q, id); };
  const sA0 = k.svg(620, 330, alanYuk(150, 140, '+', 'ar', true) + alanYuk(460, 140, '−', 'ek', false) + yz(150, 298, 'dışarı doğru', K, 26) + yz(460, 298, 'yüke doğru', N, 26));
  const nokta = (q, sag, ad, et) => k.svg(620, 220, yuk(170, 90, q) + `<circle cx="400" cy="90" r="8" fill="${S}"/>${yz(400, 62, 'P', S, 26)}` + ara(170, 400, 156, 'd') + k.ok({ x1: sag ? 414 : 386, y1: 90, x2: sag ? 520 : 280, y2: 90, renk: T, ad, etiket: et, ex: sag ? 24 : 10, ey: sag ? 10 : -16, gizli: true }));
  const sA1 = nokta('+q', true, 'E', 'E'), sA2 = nokta('−q', false, 'E', 'E');
  return { sS0, sS1, sS2, sL0, sL1, sL2, sC0, sC1, sC2, sP0, sQ0, sQ1, sQ2, sA0, sA1, sA2 };
}

const BIR = 'BİRLİKTE ÇÖZELİM', DENE = 'SEN DENE', DUR = 'Videoyu durdur, kendin çöz';

module.exports = (k) => {
  const s = sekiller(k);
  const birlikte = (o) => k.soru({ etiket: BIR, ...o }), dene = (o) => k.soru({ etiket: DENE, etiketRenk: 'B', baslik: DUR, ...o });
  return [
    k.kapak({ etiket: '11. SINIF FİZİK, 1. DÖNEM 2. YAZILI', baslik: 'Sıfırdan anlatım.', vurgu: 'Hiç bilmiyorsan buradan başla.', aciklama: 'Yedi konu. Her konuda önce kısa anlatım, sonra birlikte bir kolay soru, sonra sıra sende.' }),

    k.konu({ etiket: 'KONU 1', baslik: 'Sürtünme kuvveti', sekil: s.sS0, maddeler: [
      { metin: 'Sürtünme, kaymaya karşı koyan kuvvettir. Kayan cisimde <b>harekete zıt</b> yöndedir.', vurgu: 'f' },
      { metin: '<b>Statik:</b> cisim dururken. Yatay itme kuvvetine eşittir.', vurgu: 'F,f' },
      { metin: '<b>Kinetik:</b> cisim kayarken.', vurgu: 'f' },
      { formul: 'f<sub>k</sub> = k<sub>k</sub> × N', aciklama: 'k: sürtünme katsayısı. Yatay zeminde N = m g', vurgu: 'f' },
    ] }),
    birlikte({ baslik: 'Kayan kutu', sekil: s.sS1, baglam: 'Yatay zeminde 4 kg’lık kutu 30 N kuvvetle çekiliyor ve sağa doğru kayıyor. (g = 10 m/s²)', maddeler: [
      { metin: 'Zeminin tepki kuvveti N kaç newtondur?', adimlar: ['N = m g = 4 × 10'], cevap: '40 N' },
      { metin: 'Kinetik sürtünme kuvveti kaç N’dır, hangi yöndedir?', adimlar: [{ metin: '0,5 × 40', vurgu: 'f' }], cevap: '20 N, sola', cevapVurgu: 'f' },
    ] }),
    dene({ sekil: s.sS2, baglam: 'Yatay zeminde 2 kg’lık kutu 15 N kuvvetle çekiliyor ve sağa doğru kayıyor. (g = 10 m/s²)', maddeler: [
      { metin: 'Kinetik sürtünme kuvveti kaç N’dır?', adimlar: ['N = 2 × 10 = 20 N', { metin: '0,5 × 20', vurgu: 'f' }], cevap: '10 N', cevapVurgu: 'f' },
      { metin: 'Net kuvvet kaç N’dır?', adimlar: [{ metin: 'Zıt yönlü, çıkarırız: 15 − 10', vurgu: 'F,f' }], cevap: '5 N, sağa' },
      { metin: 'Duran bir dolabı 8 N ile itiyorsun, kıpırdamıyor. Sürtünme kaç N’dır?', cevap: '8 N. Dolap durduğu için itme kuvvetine eşit.' },
    ] }),

    k.konu({ etiket: 'KONU 2', baslik: 'Limit hız', sekil: s.sL0, maddeler: [
      { metin: 'Düşen cisme aşağı doğru ağırlık (G) etki eder.', vurgu: 'l1' },
      { metin: 'Hız arttıkça hava direnci (f) büyür.', vurgu: 'l2' },
      { metin: 'Hava direnci ağırlığa <b>eşit</b> olunca cisim artık hızlanmaz.', vurgu: 'l3' },
      { metin: 'Bu sabit hıza <b>limit hız</b> denir. Cisim durmaz, aynı hızla düşer.', vurgu: 'l3' },
    ] }),
    birlikte({ baslik: 'Paraşütçü', sekil: s.sL1, baglam: 'Kütlesi 60 kg olan bir paraşütçü limit hızla düşüyor. (g = 10 m/s²)', maddeler: [
      { metin: 'Paraşütçünün ağırlığı kaç N’dır?', adimlar: ['G = m g = 60 × 10'], cevap: '600 N' },
      { metin: 'Hava direnci kaç N’dır?', adimlar: [{ metin: 'Limit hızda f = G', vurgu: 'f,G' }], cevap: '600 N, yukarı', cevapVurgu: 'f,G' },
      { metin: 'İvmesi kaçtır?', cevap: '0. Net kuvvet sıfır, hız değişmiyor.' },
    ] }),
    dene({ sekil: s.sL2, baglam: 'Kütlesi 2 kg olan bir cisim havada düşüyor. (g = 10 m/s²)', maddeler: [
      { metin: 'Limit hızda hava direnci kaç N’dır?', adimlar: [{ metin: 'f = G = 2 × 10', vurgu: 'f,G' }], cevap: '20 N' },
      { metin: 'Doğru mu, yanlış mı: Limit hıza ulaşan cisim durur.', cevap: 'Yanlış. Sabit hızla düşmeye devam eder.' },
    ] }),

    k.konu({ etiket: 'KONU 3', baslik: 'Çembersel hareketin yönleri', sekil: s.sC0, maddeler: [
      'Çember üstünde sabit süratle dönen cisim <b>düzgün çembersel hareket</b> yapar.',
      { metin: 'Hız vektörü çembere <b>teğettir</b>.', vurgu: 'v' },
      { metin: 'Süratin değeri aynı kalır, ama yönü hep değişir.', vurgu: 'v' },
      { metin: 'Yön değiştiği için ivme vardır. İvme <b>merkeze</b> doğrudur.', vurgu: 'a' },
    ] }),
    birlikte({ baslik: 'Yönleri bul', sekil: s.sC2, baglam: 'Bir cisim 2 m yarıçaplı çemberde saat yönünde sabit süratle dönüyor. Şu an en üst noktada.', maddeler: [
      { metin: 'Cismin hızı hangi yöndedir?', adimlar: [{ metin: 'Çembere teğet, saat yönünde.', vurgu: 'v' }], cevap: 'Sağa doğru', cevapVurgu: 'v' },
      { metin: 'Cismin ivmesi hangi yöndedir?', adimlar: [{ metin: 'Merkeze doğru.', vurgu: 'a,v' }], cevap: 'Aşağı doğru', cevapVurgu: 'a,v' },
      { metin: '<b>Sen dene:</b> Aynı cisim en alt noktadayken ivmesi hangi yönde olur?', cevap: 'Yukarı doğru. Merkez artık yukarıda.' },
    ] }),

    k.konu({ etiket: 'KONU 4', baslik: 'Periyot, frekans, sürat', sekil: s.sP0, maddeler: [
      { metin: '<b>Periyot:</b> bir tur kaç saniye sürüyor? Süreyi tur sayısına böl.', vurgu: 'T' },
      { metin: '<b>Frekans:</b> bir saniyede kaç tur atıyor? Periyodun tersidir.', vurgu: 'f' },
      { metin: '<b>Çizgisel sürat:</b> bir turda alınan yolu (2πr) periyoda böl.', vurgu: 'v' },
      { formul: 'Açısal hız: ω = 2π / T', aciklama: 'Birimi rad/s. Soruda π = 3 verilirse 2π = 6 olur.' },
    ] }),
    birlikte({ baslik: 'Dönen top', sekil: s.sC1, baglam: 'Yarıçapı 1 m olan çemberde dönen bir top 6 saniyede 3 tur atıyor. (π = 3)', maddeler: [
      { metin: 'Periyodu kaç saniyedir?', adimlar: ['T = 6 / 3'], cevap: '2 s' },
      { metin: 'Çizgisel sürati kaç m/s’dir?', adimlar: ['2πr = 2 × 3 × 1 = 6 m', '6 / 2'], cevap: '3 m/s' },
      { metin: 'Açısal hızı kaç rad/s’dir?', adimlar: ['2π / T = 6 / 2'], cevap: '3 rad/s' },
    ] }),
    dene({ sekil: s.sC2, baglam: 'Yarıçapı 2 m olan çemberde dönen bir oyuncak 12 saniyede 4 tur atıyor. (π = 3)', maddeler: [
      { metin: 'Periyodu kaç saniyedir?', adimlar: ['12 / 4'], cevap: '3 s' },
      { metin: 'Çizgisel sürati kaç m/s’dir?', adimlar: ['2 × 3 × 2 = 12 m', '12 / 3'], cevap: '4 m/s' },
      { metin: 'Açısal hızı kaç rad/s’dir?', adimlar: ['6 / 3'], cevap: '2 rad/s' },
    ] }),

    k.konu({ etiket: 'KONU 5', baslik: 'Merkezcil ivme ve kuvvet', sekil: s.sC0, maddeler: [
      { formul: 'a = ϑ² / r', aciklama: 'Merkezcil ivme. Önce süratin karesini al, sonra yarıçapa böl.', vurgu: 'a,r' },
      { formul: 'F = m × a', aciklama: 'Merkezcil kuvvet. Kütle ile ivmeyi çarp.', vurgu: 'a' },
      { metin: 'İkisi de <b>merkeze</b> doğrudur.', vurgu: 'a' },
      'İpe bağlı cisimde bu kuvveti ip uygular.',
    ] }),
    birlikte({ baslik: 'İpin ucundaki cisim', sekil: s.sC2, baglam: '1 kg’lık cisim, yatay ve sürtünmesiz düzlemde 2 m’lik ipin ucunda 2 m/s süratle dönüyor.', maddeler: [
      { metin: 'Merkezcil ivmesi kaç m/s²’dir?', adimlar: ['2² = 4', '4 / 2'], cevap: '2 m/s², merkeze doğru', cevapVurgu: 'a' },
      { metin: 'İpteki gerilme kuvveti kaç N’dır?', adimlar: ['F = m a = 1 × 2'], cevap: '2 N' },
    ] }),
    dene({ sekil: s.sC2, baglam: '2 kg’lık cisim, yatay ve sürtünmesiz düzlemde 2 m’lik ipin ucunda 6 m/s süratle dönüyor.', maddeler: [
      { metin: 'Merkezcil ivmesi kaç m/s²’dir?', adimlar: ['6² = 36', '36 / 2'], cevap: '18 m/s²', cevapVurgu: 'a' },
      { metin: 'İpteki gerilme kuvveti kaç N’dır?', adimlar: ['2 × 18'], cevap: '36 N' },
    ] }),

    k.konu({ etiket: 'KONU 6', baslik: 'Elektriksel kuvvet', sekil: s.sQ0, maddeler: [
      { metin: 'Aynı cins yükler birbirini <b>iter</b>.', vurgu: 'it' },
      { metin: 'Zıt cins yükler birbirini <b>çeker</b>.', vurgu: 'cek' },
      { formul: 'F = k q<sub>1</sub> q<sub>2</sub> / d²', aciklama: 'Yük artarsa kuvvet artar. Uzaklık artarsa kuvvet azalır.' },
      'Uzaklık 2 katına çıkarsa 2² = 4, kuvvet <b>4’e bölünür</b>.',
    ] }),
    birlikte({ baslik: 'Kuvvet kaç F olur?', sekil: s.sQ1, baglam: '+q ve −q yükleri d uzaklığında. Aralarındaki kuvvetin büyüklüğü F.', maddeler: [
      { metin: 'Yükler birbirini iter mi, çeker mi?', cevap: 'Çeker. Zıt cins.', cevapVurgu: 'F' },
      { metin: 'Yüklerden birinin büyüklüğü 3 katına çıkarsa kuvvet kaç F olur?', cevap: '3F' },
      { metin: 'Yükler aynı kalıp uzaklık 3d olursa kuvvet kaç F olur?', adimlar: ['3² = 9'], cevap: 'F / 9' },
    ] }),
    dene({ sekil: s.sQ2, baglam: 'İki tane −q yükü d uzaklığında. Aralarındaki kuvvetin büyüklüğü F.', maddeler: [
      { metin: 'Yükler birbirini iter mi, çeker mi?', cevap: 'İter. Aynı cins.', cevapVurgu: 'F' },
      { metin: 'Yüklerden birinin büyüklüğü 5 katına çıkarsa kuvvet kaç F olur?', cevap: '5F' },
      { metin: 'Yükler aynı kalıp uzaklık yarıya inerse kuvvet kaç F olur?', adimlar: ['Uzaklık 2’ye bölündü, kuvvet 2² = 4 ile çarpılır.'], cevap: '4F' },
    ] }),

    k.konu({ etiket: 'KONU 7', baslik: 'Elektriksel alan', sekil: s.sA0, maddeler: [
      'Her yükün çevresinde bir <b>elektriksel alan</b> vardır. E ile gösterilir.',
      { metin: 'Artı yükün alanı yükten <b>dışarı</b> doğrudur.', vurgu: 'ar' },
      { metin: 'Eksi yükün alanı <b>yüke doğrudur</b>.', vurgu: 'ek' },
      { formul: 'E = k q / d²', aciklama: 'Kuvvetteki kural aynı: uzaklık 2 kat, alan 4’te 1.' },
    ] }),
    birlikte({ baslik: 'P noktasındaki alan', sekil: s.sA1, baglam: '+q yükünden d uzaklıktaki P noktasında elektriksel alanın büyüklüğü E.', maddeler: [
      { metin: 'P noktasındaki alan hangi yöndedir?', adimlar: ['Artı yükte dışarı doğru.'], cevap: 'Sağa', cevapVurgu: 'E' },
      { metin: 'Yük 3q olursa P noktasındaki alan kaç E olur?', cevap: '3E' },
    ] }),
    dene({ sekil: s.sA2, baglam: '−q yükünden d uzaklıktaki P noktasında elektriksel alanın büyüklüğü E.', maddeler: [
      { metin: 'P noktasındaki alan hangi yöndedir?', adimlar: ['Eksi yükte yüke doğru.'], cevap: 'Sola', cevapVurgu: 'E' },
      { metin: 'Aynı yükten 3d uzaklıkta alan kaç E olur?', adimlar: ['3² = 9'], cevap: 'E / 9' },
    ] }),

    k.soru({ etiket: 'SON KONTROL', baslik: 'Beş soruda öğrendin mi?', baglam: 'Hepsini bildiysen uzun sınav çalışması videosuna geçebilirsin.',
      tablo: { basliklar: ['Soru', 'Cevap'], doldur: 0, satirlar: [
        ['Limit hızdaki cismin ivmesi', '0'],
        ['20 saniyede 5 tur atan cismin periyodu', '4 s'],
        ['Çembersel harekette ivmenin yönü', 'Merkeze doğru'],
        ['+q ile +q birbirini iter mi, çeker mi?', 'İter'],
        ['Uzaklık 2 katına çıkınca kuvvet', '4’e bölünür']] },
      maddeler: [
        { metin: 'Cevapları defterine yaz, sonra karşılaştır.', cevap: 'Yanlışın varsa o konunun anlatımına geri dön, bir kez daha izle.' },
      ] }),
    k.kapanis({ baslik: 'Artık sıfırda değilsin.', vurgu: 'Abone olmayı unutma.', aciklama: 'Sıradaki video: 11. sınıf 2. yazılı sınav çalışması. Bu sunumun linki video açıklamasında.' }),
  ].map(h => h.replace(/class="sl (konu|soru)"/, 'class="sl $1 iri"'));
};
