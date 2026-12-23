// 11. sınıf, 1. dönem 2. yazılı: "Sınav Çalışması" (tam) ve "Acil Sınav Çalışması" (acil) sunumlarının ortak içeriği.
// Kapsam: MEB konu-soru dağılım tablosu, 1. dönem 2. ortak yazılı, 5 senaryo (ucretsiz/11-Sinif-MEB-Senaryolari.pdf).
// Sorular MEB ders kitabı tipinde (elektrikte "kaç F", "kaç E" tabloları); sayılar bizim. g = 10 m/s², π = 3.
'use strict';
const T = '#b06a3b', N = '#1d3b8f', G = '#244f40', M = '#7a3b8f', K = '#a33a2a', S = '#173430', GR = '#6b7d76';
const yz = (x, y, t, renk = S, boy = 22, a = 'start', w = 800) => `<text x="${x}" y="${y}" font-size="${boy}" font-weight="${w}" fill="${renk}" text-anchor="${a}">${t}</text>`;
const harita = (bas, sat, top) => `<table class="harita"><thead><tr><th style="text-align:left">Konu</th>${bas.map(b => `<th>${b}</th>`).join('')}</tr></thead><tbody>${sat.map(r => `<tr class="${r[2] || ''}"><td style="text-align:left">${r[0]}</td>${r[1].map(c => `<td class="c">${c || '–'}</td>`).join('')}</tr>`).join('')}<tr class="h5"><td style="text-align:left"><b>Toplam soru</b></td>${top.map(c => `<td class="c">${c}</td>`).join('')}</tr></tbody></table>`;
const SEN = ['S1', 'S2', 'S3', 'S4', 'S5'];

function sekiller(k) {
  // Sandık: uygulanan kuvvet ve sürtünme
  const sSurt = k.svg(560, 240,
    `<line x1="20" y1="170" x2="540" y2="170" stroke="${GR}" stroke-width="4"/>` + k.kutu(260, 122, 92) + yz(260, 130, '10 kg', S, 22, 'middle') +
    k.ok({ x1: 310, y1: 122, x2: 470, y2: 122, renk: N, ad: 'F', etiket: 'F', ex: 22, ey: 10 }) +
    k.ok({ x1: 214, y1: 150, x2: 94, y2: 150, renk: K, ad: 'f', etiket: 'f', ex: -22, ey: 10, gizli: true }) +
    yz(180, 214, 'k<tspan font-size="15" dy="6">s</tspan><tspan dy="-6"> = 0,5</tspan>', S, 21, 'middle') + yz(380, 214, 'k<tspan font-size="15" dy="6">k</tspan><tspan dy="-6"> = 0,4</tspan>', S, 21, 'middle'));
  // Limit hız: hız-zaman grafiği (nitel)
  const g1 = k.grafik({ x1: 10, y1: 70, xt: [], yt: [], xad: 't', yad: 'ϑ' });
  const pts = []; for (let i = 0; i <= 60; i++) { const t = i / 6; pts.push(g1.p(t, 60 * (1 - Math.exp(-t / 1.8))).join(',')); }
  const sLimit = k.svg(g1.w, g1.h, g1.zemin +
    `<polyline points="${pts.join(' ')}" fill="none" stroke="${K}" stroke-width="4.5" stroke-linecap="round"/>` +
    `<g class="vek gizli" data-ad="lim"><line x1="${g1.p(0, 60)[0]}" y1="${g1.p(0, 60)[1]}" x2="${g1.p(10, 60)[0]}" y2="${g1.p(10, 60)[1]}" stroke="${GR}" stroke-width="3" stroke-dasharray="10 8"/>${yz(g1.p(7.6, 60)[0], g1.p(0, 60)[1] - 12, 'limit hız', N, 22, 'middle')}</g>` +
    `<g class="vek gizli" data-ad="ivme">${yz(g1.p(3.6, 20)[0], g1.p(0, 20)[1], 'hızlanıyor, ivme azalıyor', T, 20, 'middle')}</g>`);
  // Çember: hız vektörleri ve merkeze yönelen ivme
  const cx = 250, cy = 195, r = 130;
  const sCember = k.svg(540, 390,
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${GR}" stroke-width="3" stroke-dasharray="9 8"/><circle cx="${cx}" cy="${cy}" r="6" fill="${S}"/>${yz(cx - 14, cy + 30, 'O', S, 22, 'end')}` +
    `<line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - r}" stroke="${GR}" stroke-width="3"/>${yz(cx - 12, cy - 24, 'r', GR, 22, 'end')}` +
    `<circle cx="${cx}" cy="${cy - r}" r="16" fill="#e9a774" stroke="${T}" stroke-width="3"/>${yz(cx, cy - r - 26, 'K', S, 22, 'middle')}` +
    `<circle cx="${cx + r}" cy="${cy}" r="16" fill="#e9a774" stroke="${T}" stroke-width="3" fill-opacity=".55"/>${yz(cx + r + 28, cy - 14, 'L', S, 22)}` +
    k.ok({ x1: cx + 18, y1: cy - r, x2: cx + 150, y2: cy - r, renk: N, ad: 'vK', etiket: 'ϑ', ex: 18, ey: -14, gizli: true }) +
    k.ok({ x1: cx + r, y1: cy + 18, x2: cx + r, y2: cy + 150, renk: N, ad: 'vL', etiket: 'ϑ', ex: 26, ey: 4, gizli: true }) +
    k.ok({ x1: cx, y1: cy - r + 20, x2: cx, y2: cy - 44, renk: K, ad: 'a', etiket: 'a', ex: 26, ey: -8, kalin: 6, gizli: true }));
  // Platform: iki çocuk
  const px = 250, py = 195;
  const sPlatform = k.svg(540, 390,
    `<circle cx="${px}" cy="${py}" r="168" fill="#f3ece2" stroke="${T}" stroke-width="3"/><circle cx="${px}" cy="${py}" r="84" fill="none" stroke="${GR}" stroke-width="2" stroke-dasharray="7 7"/><circle cx="${px}" cy="${py}" r="6" fill="${S}"/>` +
    `<line x1="${px}" y1="${py}" x2="${px + 168}" y2="${py}" stroke="${GR}" stroke-width="2.5"/>` +
    `<circle cx="${px + 84}" cy="${py}" r="15" fill="${N}"/>${yz(px + 100, py + 44, 'Ece, 2 m', N, 20, 'end')}` +
    `<circle cx="${px + 168}" cy="${py}" r="15" fill="${G}"/>${yz(px + 150, py + 44, 'Can, 4 m', G, 20, 'start')}` +
    k.ok({ x1: px + 84, y1: py - 18, x2: px + 84, y2: py - 78, renk: N, ad: 'vE', kalin: 6, etiket: '2 m/s', ex: -52, ey: 6, gizli: true }) +
    k.ok({ x1: px + 168, y1: py - 18, x2: px + 168, y2: py - 138, renk: G, ad: 'vC', kalin: 6, etiket: '4 m/s', ex: 56, ey: 6, gizli: true }));
  // İki yük ve kuvvetler
  const sYuk = k.svg(560, 210,
    `<line x1="170" y1="150" x2="390" y2="150" stroke="${GR}" stroke-width="2.5"/><line x1="170" y1="140" x2="170" y2="160" stroke="${GR}" stroke-width="2.5"/><line x1="390" y1="140" x2="390" y2="160" stroke="${GR}" stroke-width="2.5"/>${yz(280, 184, 'd', GR, 22, 'middle')}` +
    `<circle cx="170" cy="90" r="26" fill="#f6d6c4" stroke="${K}" stroke-width="3"/>${yz(170, 98, '+q', K, 22, 'middle')}` +
    `<circle cx="390" cy="90" r="26" fill="#f6d6c4" stroke="${K}" stroke-width="3"/>${yz(390, 98, '+q', K, 22, 'middle')}` +
    k.ok({ x1: 140, y1: 90, x2: 40, y2: 90, renk: N, ad: 'F1', etiket: 'F', ex: 10, ey: -18 }) +
    k.ok({ x1: 420, y1: 90, x2: 520, y2: 90, renk: N, ad: 'F2', etiket: 'F', ex: -10, ey: -18 }));
  // Artı yükün elektriksel alanı
  const ax = 200, ay = 195; let al = '';
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; al += k.ok({ x1: ax + 40 * Math.cos(a), y1: ay + 40 * Math.sin(a), x2: ax + 120 * Math.cos(a), y2: ay + 120 * Math.sin(a), renk: N, kalin: 5, ad: 'E' }); }
  const sAlan = k.svg(540, 390, al +
    `<circle cx="${ax}" cy="${ay}" r="28" fill="#f6d6c4" stroke="${K}" stroke-width="3"/>${yz(ax, ay + 8, '+q', K, 22, 'middle')}` +
    `<g class="vek" data-ad="P"><circle cx="420" cy="${ay}" r="7" fill="${S}"/>${yz(420, ay - 18, 'P', S, 22, 'middle')}<line x1="${ax + 130}" y1="${ay + 40}" x2="420" y2="${ay + 40}" stroke="${GR}" stroke-width="2.5"/>${yz(375, ay + 70, 'd', GR, 22, 'middle')}</g>`);
  // Soru için küçük alan şekli
  const bx = 150, by = 125; let bl = '';
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; bl += k.ok({ x1: bx + 36 * Math.cos(a), y1: by + 36 * Math.sin(a), x2: bx + 92 * Math.cos(a), y2: by + 92 * Math.sin(a), renk: N, kalin: 5, ad: 'E' }); }
  const sAlanK = k.svg(520, 250, bl +
    `<circle cx="${bx}" cy="${by}" r="25" fill="#f6d6c4" stroke="${K}" stroke-width="3"/>${yz(bx, by + 8, '+q', K, 21, 'middle')}` +
    `<g class="vek" data-ad="P"><circle cx="400" cy="${by}" r="7" fill="${S}"/>${yz(400, by - 18, 'P', S, 22, 'middle')}<line x1="${bx + 104}" y1="${by + 36}" x2="400" y2="${by + 36}" stroke="${GR}" stroke-width="2.5"/>${yz(330, by + 66, 'd', GR, 22, 'middle')}</g>`);
  // Makara: sürtünmesiz masada 4 kg, ipin ucunda sarkan 1 kg
  const ip = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${S}" stroke-width="3.5"/>`;
  const sMakara = k.svg(500, 400,
    `<rect x="10" y="170" width="320" height="16" fill="#b9b3a2"/><rect x="26" y="186" width="12" height="200" fill="#b9b3a2"/><rect x="302" y="186" width="12" height="200" fill="#b9b3a2"/>` +
    `<line x1="342" y1="152" x2="322" y2="172" stroke="${GR}" stroke-width="5"/>` + ip(177, 134, 342, 134) + ip(360, 152, 360, 270) +
    `<circle cx="342" cy="152" r="18" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="342" cy="152" r="4" fill="${S}"/>` +
    k.kutu(140, 132, 74, '4 kg') + k.kutu(360, 300, 60, '1 kg') +
    k.ok({ x1: 179, y1: 112, x2: 240, y2: 112, renk: T, kalin: 5, ad: 'TA', etiket: 'T', ex: 18, ey: 2, gizli: true }) +
    k.ok({ x1: 100, y1: 66, x2: 185, y2: 66, renk: N, kalin: 5, ad: 'a', etiket: 'a', ex: 18, ey: 8, gizli: true }) +
    k.ok({ x1: 382, y1: 268, x2: 382, y2: 208, renk: T, kalin: 5, ad: 'TB', etiket: 'T', ex: 22, ey: 14, gizli: true }) +
    k.ok({ x1: 360, y1: 332, x2: 360, y2: 388, renk: K, kalin: 5, ad: 'G', etiket: '10 N', ex: 46, ey: -14, gizli: true }) +
    k.ok({ x1: 460, y1: 230, x2: 460, y2: 312, renk: N, kalin: 5, ad: 'a', etiket: 'a', ex: 20, ey: -34, gizli: true }));
  // Sabit hızla çekilen kutu; c şıkkında üstüne ikinci kutu gelir
  const sSabit = k.svg(560, 300,
    `<line x1="20" y1="240" x2="540" y2="240" stroke="${GR}" stroke-width="4"/>` + k.kutu(270, 192, 92, '5 kg') +
    `<g class="vek gizli" data-ad="ust">${k.kutu(270, 98, 92, '5 kg')}</g>` +
    k.ok({ x1: 320, y1: 192, x2: 440, y2: 192, renk: N, ad: 'F', etiket: '20 N', ex: 40, ey: 9 }) +
    k.ok({ x1: 222, y1: 224, x2: 112, y2: 224, renk: K, ad: 'f', etiket: 'f<tspan font-size="17" dy="6">k</tspan><tspan dy="-6"> = 20 N</tspan>', ex: 10, ey: -18, gizli: true }));
  return { sSabit, sMakara, sSurt, sLimit, sCember, sPlatform, sYuk, sAlan, sAlanK };
}

const HARITA = harita(SEN, [
  ['Elektriksel kuvvet', [1, 1, 1, 1, 1], 'h5'],
  ['Çembersel hareket: periyot, frekans, hız', [1, 2, 2, 1, 2], 'h5'],
  ['Çembersel hareket: yörünge ve hız vektörü', [1, 1, 1, 0, 1], 'h5'],
  ['Limit hız', [1, 1, 1, 1, 0], 'h5'],
  ['Sürtünmenin matematiksel modeli', [1, 0, 1, 1, 1], 'h5'],
  ['Statik ve kinetik sürtünme', [1, 1, 0, 0, 0], 'h4'],
  ['Elektriksel alan', [1, 1, 0, 0, 0], 'h4'],
  ['Newton’ın Hareket Yasaları', [1, 0, 1, 1, 1], 'h3'],
  ['İki boyutta sabit ivmeli hareket', [0, 1, 0, 0, 1], 'h3'],
  ['Serbest düşme', [0, 0, 1, 1, 0], 'h3'],
], [8, 8, 8, 6, 7]);

const sorular = (k, s) => ({
  statik: () => k.soru({
    etiket: 'DERS KİTABI TİPİ', kod: 'FİZ.11.1.6', baslik: 'Sandık ne zaman kayar?', sekil: s.sSurt,
    baglam: 'Yatay zeminde duran 10 kg kütleli sandığa yatay F kuvveti uygulanıyor. Sürtünme katsayıları şekildeki gibidir. (g = 10 m/s²)',
    maddeler: [
      { metin: 'En büyük statik sürtünme kuvveti kaç N’dır?', puan: '3 puan', adimlar: ['N = m g = 100 N', { metin: 'f<sub>s, maks</sub> = k<sub>s</sub> N = 0,5 × 100', vurgu: 'f' }], cevap: '50 N', cevapVurgu: 'f' },
      { metin: 'F = 30 N iken sandık hareket eder mi? Sürtünme kaç N’dır?', puan: '3 puan', adimlar: ['30 N, 50 N’dan küçük.'], cevap: 'Hareket etmez. Statik sürtünme uygulanan kuvvete eşittir: 30 N.', cevapVurgu: 'f' },
      { metin: 'F = 60 N iken sandığın ivmesi kaç m/s²’dir?', puan: '4 puan', adimlar: ['60 N, 50 N’dan büyük. Sandık kayar.', 'f<sub>k</sub> = k<sub>k</sub> N = 0,4 × 100 = 40 N', 'F − f<sub>k</sub> = m a,  60 − 40 = 10 × a'], cevap: 'a = 2 m/s²', cevapVurgu: 'f' },
    ],
  }),
  model: () => k.soru({
    etiket: 'DERS KİTABI TİPİ', kod: 'FİZ.11.1.7', baslik: 'Sabit hızla çekilen kutu', sekil: s.sSabit,
    baglam: 'Yatay zemindeki 5 kg kütleli kutu, yatay 20 N büyüklüğündeki kuvvetle sabit hızla çekiliyor. (g = 10 m/s²)',
    maddeler: [
      { metin: 'Kutuya etki eden kinetik sürtünme kuvveti kaç N’dır?', puan: '3 puan', adimlar: ['Hız sabitse ivme sıfırdır. Net kuvvet de sıfırdır.'], cevap: 'f<sub>k</sub> = 20 N, harekete zıt yönde', cevapVurgu: 'f' },
      { metin: 'Kutu ile zemin arasındaki kinetik sürtünme katsayısı kaçtır?', puan: '4 puan', adimlar: ['N = m g = 5 × 10 = 50 N', 'f<sub>k</sub> = k<sub>k</sub> N,  20 = k<sub>k</sub> × 50'], cevap: 'k<sub>k</sub> = 0,4. Katsayının birimi yoktur.' },
      { metin: 'Kutunun üstüne 5 kg’lık bir kutu daha konuluyor. İki kutuyu birlikte sabit hızla çekmek için kaç N gerekir?', puan: '3 puan', adimlar: [{ metin: 'N = 10 × 10 = 100 N,  f<sub>k</sub> = 0,4 × 100', vurgu: 'ust' }], cevap: '40 N. N 2 katına çıktı, sürtünme kuvveti de 2 katına çıktı.', cevapVurgu: 'ust' },
    ],
  }),
  limit: () => k.soru({
    etiket: 'YORUM', kod: 'FİZ.11.1.8', baslik: 'Paraşütçünün hızı', sekil: s.sLimit,
    baglam: 'Kütlesi 80 kg olan bir paraşütçü uçaktan atlıyor. Hız-zaman grafiği şekildeki gibidir. (g = 10 m/s²)',
    maddeler: [
      { metin: 'Paraşütçü hızlanırken ivmesi nasıl değişir? Nedenini açıklayınız.', puan: '4 puan', adimlar: [{ metin: 'Hız arttıkça hava direnci büyür, bileşke kuvvet küçülür.', vurgu: 'ivme' }], cevap: 'İvme azalır. Grafiğin eğimi gittikçe küçülür.', cevapVurgu: 'ivme' },
      { metin: 'Limit hıza ulaşıldığında hava direnci kaç N’dır?', puan: '3 puan', adimlar: [{ metin: 'Bileşke kuvvet sıfırdır: hava direnci = ağırlık = 80 × 10', vurgu: 'lim' }], cevap: '800 N', cevapVurgu: 'lim,ivme' },
      { metin: 'Paraşütün kesit alanı 4 katına çıkarılırsa limit hız nasıl değişir?', puan: '3 puan', adimlar: ['Limit hızda m g = k A ϑ².'], cevap: 'Yarıya iner. Limit hız, kesit alanının kareköküyle ters orantılıdır.', cevapVurgu: 'lim,ivme' },
    ],
  }),
  hizVek: () => k.soru({
    etiket: 'ÇİZİM', kod: 'FİZ.11.1.9', baslik: 'Hız vektörü nereye bakar?', sekil: s.sCember,
    baglam: 'İpe bağlı bir cisim, yatay düzlemde O merkezli yörüngede saat yönünde sabit süratle dönüyor. Cisim önce K, sonra L noktasından geçiyor.',
    maddeler: [
      { metin: 'Cismin K ve L noktalarındaki hız vektörlerini çiziniz.', puan: '4 puan', adimlar: [{ metin: 'Hız vektörü yörüngeye teğet, yarıçapa diktir.', vurgu: 'vK' }], cevap: 'İki vektörün büyüklüğü eşit, yönü farklıdır.', cevapVurgu: 'vK,vL' },
      { metin: 'Sürat sabit olduğu hâlde hareket neden ivmelidir?', puan: '3 puan', adimlar: [{ metin: 'Hızın yönü sürekli değişir.', vurgu: 'a' }], cevap: 'Hız vektörü değiştiği için ivme vardır. İvme merkeze yöneliktir.', cevapVurgu: 'vK,vL,a' },
      { metin: 'İp K noktasında koparsa cisim hangi yönde hareket eder?', puan: '3 puan', cevap: 'O andaki hızı doğrultusunda, yani teğet yönde gider. Merkeze ya da dışarı doğru gitmez.', cevapVurgu: 'vK' },
    ],
  }),
  periyot: () => k.soru({
    etiket: 'DERS KİTABI TİPİ', kod: 'FİZ.11.1.10', baslik: 'Periyot, frekans, hız',
    baglam: 'Yarıçapı 2 m olan yörüngede düzgün çembersel hareket yapan bir cisim 10 saniyede 5 tur atıyor. (π = 3)',
    maddeler: [
      { metin: 'Cismin periyodu ve frekansı nedir?', puan: '3 puan', adimlar: ['T = süre / tur sayısı = 10 / 5', 'f = 1 / T'], cevap: 'T = 2 s,  f = 1/2 s⁻¹' },
      { metin: 'Çizgisel sürati kaç m/s’dir?', puan: '4 puan', adimlar: ['ϑ = 2 π r / T = 2 × 3 × 2 / 2'], cevap: 'ϑ = 6 m/s' },
      { metin: 'Açısal hızı kaç rad/s’dir?', puan: '3 puan', adimlar: ['ω = 2 π / T = 2 × 3 / 2'], cevap: 'ω = 3 rad/s. Kontrol: ϑ = ω r = 3 × 2 = 6 m/s.' },
    ],
  }),
  platform: () => k.soru({
    etiket: 'KARŞILAŞTIR', kod: 'FİZ.11.1.10', baslik: 'Dönen platform', sekil: s.sPlatform,
    baglam: 'Bir turunu 6 saniyede tamamlayan platformda Ece merkezden 2 m, Can 4 m uzakta oturuyor. (π = 3)',
    maddeler: [
      { metin: 'Ece ve Can’ın periyotlarını ve açısal hızlarını karşılaştırınız.', puan: '3 puan', adimlar: ['İkisi de bir turu aynı sürede tamamlar.', 'ω = 2 π / T = 2 × 3 / 6'], cevap: 'Periyotları eşit: 6 s. Açısal hızları eşit: 1 rad/s.' },
      { metin: 'Çizgisel süratlerini bulunuz.', puan: '4 puan', adimlar: [{ metin: 'Ece: ϑ = ω r = 1 × 2', vurgu: 'vE' }, { metin: 'Can: ϑ = ω r = 1 × 4', vurgu: 'vC' }], cevap: 'Ece 2 m/s, Can 4 m/s', cevapVurgu: 'vE,vC' },
      { metin: 'Sonucu yorumlayınız.', puan: '3 puan', cevap: 'Aynı platformda açısal hız eşittir. Çizgisel sürat yarıçapla doğru orantılıdır.', cevapVurgu: 'vE,vC' },
    ],
  }),
  merkezcil: () => k.soru({
    etiket: 'DERS KİTABI TİPİ', kod: 'FİZ.11.1.10', baslik: 'İpteki gerilme', sekil: s.sCember,
    baglam: 'Kütlesi 3 kg olan cisim, yatay ve sürtünmesiz düzlemde 2 m uzunluğundaki ipin ucunda 4 m/s süratle dönüyor.',
    maddeler: [
      { metin: 'Cismin merkezcil ivmesi kaç m/s²’dir?', puan: '3 puan', adimlar: [{ metin: 'a = ϑ² / r = 4² / 2', vurgu: 'a' }], cevap: 'a = 8 m/s², merkeze doğru', cevapVurgu: 'a' },
      { metin: 'İpteki gerilme kuvveti kaç N’dır?', puan: '4 puan', adimlar: ['Merkezcil kuvvet görevini ip gerilmesi yapar.', 'F = m a = 3 × 8'], cevap: '24 N', cevapVurgu: 'a' },
      { metin: 'Sürat 2 katına çıkarılırsa ipteki gerilme kaç N olur?', puan: '3 puan', adimlar: ['Kuvvet, süratin karesiyle orantılıdır.'], cevap: '4 katına çıkar: 96 N', cevapVurgu: 'a' },
    ],
  }),
  kuvvet: () => k.soru({
    etiket: 'DERS KİTABI TİPİ', kod: 'FİZ.11.2.1', baslik: 'Elektriksel kuvvet kaç F?', sekil: s.sYuk,
    baglam: 'Aralarında d uzaklığı bulunan +q yüklü iki cisim birbirine F büyüklüğünde kuvvet uyguluyor. Ortamın Coulomb sabiti k’dir.',
    tablo: { basliklar: ['Değişiklik', 'Kuvvet'], doldur: 0, satirlar: [
      ['Yüklerden biri 2q yapılıyor.', '2F'],
      ['Uzaklık 2d yapılıyor.', 'F / 4'],
      ['Yükler 2q ve 3q yapılıyor.', '6F'],
      ['Yükler 2q ve 2q, uzaklık 2d yapılıyor.', 'F'],
      ['Ortamın Coulomb sabiti k / 2 oluyor.', 'F / 2'],
    ] },
    maddeler: [
      { metin: 'Her değişiklikten sonra kuvvetin büyüklüğü kaç F olur?', puan: '5 puan', adimlar: ['F = k q<sub>1</sub> q<sub>2</sub> / d²'], cevap: 'Kuvvet; yüklerin çarpımıyla ve k ile doğru, uzaklığın karesiyle ters orantılıdır.' },
      { metin: 'Yükler +q ve +3q olsaydı hangisine etki eden kuvvet daha büyük olurdu?', puan: '3 puan', cevap: 'İkisine etki eden kuvvet eşit büyüklükte ve zıt yönlüdür.' },
      { metin: 'Cisimlerden biri −q yüklü olsaydı ne değişirdi?', puan: '2 puan', cevap: 'Kuvvetin büyüklüğü değişmez. Cisimler birbirini iter yerine çeker.' },
    ],
  }),
  alan: () => k.soru({
    etiket: 'DERS KİTABI TİPİ', kod: 'FİZ.11.2.2', baslik: 'Elektriksel alan kaç E?', sekil: s.sAlanK,
    baglam: '+q yüklü cisimden d uzaklıktaki P noktasında elektriksel alanın büyüklüğü E’dir.',
    tablo: { basliklar: ['Durum', 'Alan'], doldur: 0, satirlar: [
      ['Yük 2q, uzaklık d', '2E'],
      ['Yük q, uzaklık 2d', 'E / 4'],
      ['Yük 4q, uzaklık 2d', 'E'],
    ] },
    maddeler: [
      { metin: 'Her durumda elektriksel alanın büyüklüğü kaç E olur?', puan: '4 puan', adimlar: [{ metin: 'E = k q / d²', vurgu: 'P' }], cevap: 'Alan, yükle doğru; uzaklığın karesiyle ters orantılıdır.' },
      { metin: 'P noktasındaki elektriksel alanın yönü nedir?', puan: '3 puan', adimlar: [{ metin: 'Artı yükün alanı yükten dışarı doğrudur.', vurgu: 'E' }], cevap: 'Yükten uzaklaşan yönde.' },
      { metin: 'P noktasına −q yükü konursa bu yüke etki eden kuvvet hangi yöndedir?', puan: '3 puan', cevap: 'Elektriksel alana zıt yönde, yani +q yüküne doğru. Büyüklüğü F = q E’dir.' },
    ],
  }),
  makara: () => k.soru({
    etiket: '1. YAZILI KONUSU', kod: 'FİZ.11.1.5', baslik: 'Makara, ivme ve ip gerilmesi', sekil: s.sMakara,
    baglam: 'Sürtünmesiz yatay masadaki 4 kg kütleli kutu, sürtünmesiz makaradan geçen iple 1 kg kütleli cisme bağlıdır. Sistem serbest bırakılıyor. (g = 10 m/s²)',
    maddeler: [
      { metin: 'Sistemi hareket ettiren kuvvet kaç N’dır?', puan: '3 puan', adimlar: [{ metin: 'Asılı cismin ağırlığı: G = m g = 1 × 10', vurgu: 'G' }], cevap: '10 N', cevapVurgu: 'G' },
      { metin: 'Sistemin ivmesi kaç m/s²’dir?', puan: '3 puan', adimlar: ['F<sub>net</sub> = m<sub>toplam</sub> a,  10 = (4 + 1) × a'], cevap: 'a = 2 m/s²', cevapVurgu: 'a' },
      { metin: 'İpteki gerilme kuvveti kaç N’dır?', puan: '4 puan', adimlar: [{ metin: 'Masadaki kutuyu yalnızca ip çeker: T = m a = 4 × 2', vurgu: 'TA,a' }], cevap: 'T = 8 N. Asılı cisim aşağı doğru hızlandığı için T, 10 N’dan küçüktür.', cevapVurgu: 'TA,TB,G' },
    ],
  }),
  ek: () => k.soru({
    etiket: '1. YAZILI KONUSU', kod: 'FİZ.11.1.1, FİZ.11.1.4', baslik: 'Serbest düşme ve Newton’ın II. Yasası',
    baglam: 'Bazı senaryolarda 1. yazılı konularından da soru vardır. Hava direnci önemsizdir. (g = 10 m/s²)',
    maddeler: [
      { metin: '45 m yükseklikten serbest bırakılan cisim yere kaç saniyede ulaşır?', puan: '3 puan', adimlar: ['h = (1/2) g t²,  45 = 5 t²'], cevap: 't = 3 s' },
      { metin: 'Cisim yere kaç m/s hızla çarpar?', puan: '3 puan', adimlar: ['ϑ = g t = 10 × 3'], cevap: 'ϑ = 30 m/s' },
      { metin: 'Kütlesi 2 kg olan cisme etki eden net kuvvet 10 N ise ivmesi kaç m/s²’dir?', puan: '4 puan', adimlar: ['F<sub>net</sub> = m a,  10 = 2 × a'], cevap: 'a = 5 m/s², net kuvvet yönünde' },
    ],
  }),
});

const KAPANIS = (k) => k.kapanis({ baslik: 'Sınavında başarılar.', vurgu: 'Abone olmayı unutma.', aciklama: 'Bu sunumun linki video açıklamasında. Kısa notlar ve kavram kartları: benfizikyapamiyorum.com/ucretsiz/pdf' });

module.exports = {
  tam: (k) => {
    const s = sekiller(k), q = sorular(k, s);
    return [
      k.kapak({ etiket: '11. SINIF FİZİK, 1. DÖNEM 2. YAZILI', baslik: 'Sınav çalışması.', vurgu: 'MEB senaryolarındaki her konudan soru.', aciklama: 'Sürtünme kuvveti, limit hız, düzgün çembersel hareket, elektriksel kuvvet ve elektriksel alan. Sorular ders kitabı tipinde, cevaplar adım adım.' }),
      k.konu({
        etiket: 'SINAV HARİTASI', kod: 'MEB konu-soru dağılım tablosu', baslik: 'Hangi konudan kaç soru?', sekil: HARITA,
        maddeler: [
          'MEB bu sınav için beş senaryo yayımladı. Okulun bunlardan birini seçer. Senaryonu fizik öğretmenine sor.',
          'Elektriksel kuvvet ve çembersel hareket her senaryoda var. Çembersel hareketten 2 ya da 3 soru gelir.',
          'Bazı senaryolarda 1. yazılı konularından da soru var.',
          'Sınavda 6 ile 8 arasında açık uçlu soru olur.',
        ],
      }),
      q.statik(), q.model(), q.limit(), q.hizVek(), q.periyot(), q.platform(),
      k.konu({
        etiket: 'HATIRLA', kod: 'FİZ.11.1.10', baslik: 'Merkezcil ivme ve merkezcil kuvvet', sekil: s.sCember,
        maddeler: [
          { metin: 'Hızın yönü değiştiği için cismin ivmesi vardır. Bu ivme merkeze yöneliktir.', vurgu: 'vK,a' },
          { formul: 'a = ϑ² / r = ω² r', aciklama: 'Merkezcil ivme. Birimi m/s².', vurgu: 'a' },
          { formul: 'F = m ϑ² / r', aciklama: 'Merkezcil kuvvet: cisme etki eden, merkeze yönelmiş net kuvvet.', vurgu: 'a' },
          'Merkezcil kuvvet yeni bir kuvvet değildir. Bu görevi ip gerilmesi, sürtünme ya da kütle çekim kuvveti yapar.',
        ],
      }),
      q.merkezcil(),
      k.konu({
        etiket: 'HATIRLA', kod: 'FİZ.11.2.1', baslik: 'Elektriksel kuvvet', sekil: s.sYuk,
        maddeler: [
          'Aynı cins yükler birbirini iter, zıt cins yükler birbirini çeker.',
          { formul: 'F = k q<sub>1</sub> q<sub>2</sub> / d²', aciklama: 'Coulomb Yasası. k, ortama bağlı Coulomb sabitidir.' },
          { metin: 'İki yükün birbirine uyguladığı kuvvetler eşit büyüklükte ve zıt yönlüdür.', vurgu: 'F1,F2' },
        ],
      }),
      q.kuvvet(), q.alan(), q.makara(), q.ek(),
      k.konu({
        etiket: 'SON KONTROL', baslik: 'Puan kaybettiren beş yer',
        maddeler: [
          'Statik sürtünme her zaman k<sub>s</sub> N değildir. Cisim duruyorsa uygulanan kuvvete eşittir.',
          'Limit hızda cisim durmaz. Hızı sabittir, ivmesi sıfırdır.',
          'Düzgün çembersel harekette sürat sabit, hız değişkendir. Hız vektörü teğettir.',
          'Uzaklık 2 katına çıkarsa elektriksel kuvvet ve elektriksel alan dörtte birine iner.',
          'Birimi yaz: N, m/s, m/s², rad/s, s.',
        ],
      }),
      KAPANIS(k),
    ];
  },
  acil: (k) => {
    const s = sekiller(k), q = sorular(k, s);
    return [
      k.kapak({ etiket: '11. SINIF FİZİK, 1. DÖNEM 2. YAZILI', baslik: 'Acil sınav çalışması.', vurgu: 'Sınavdan önce son tekrar.', aciklama: 'En çok soru gelen konular: çembersel hareket, elektriksel kuvvet, sürtünme ve limit hız. Kısa not, hemen ardından soru.' }),
      k.konu({
        etiket: 'KISA NOT 1', kod: 'FİZ.11.1.6, FİZ.11.1.7, FİZ.11.1.8', baslik: 'Sürtünme ve limit hız', sekil: s.sLimit,
        maddeler: [
          'Duran cisimde statik sürtünme uygulanan kuvvete eşittir, en çok k<sub>s</sub> N olur.',
          { formul: 'f<sub>k</sub> = k<sub>k</sub> N', aciklama: 'Kayan cisimde sürtünme sabittir.' },
          { metin: 'Düşen cisimde hız arttıkça hava direnci büyür, ivme azalır.', vurgu: 'ivme' },
          { metin: 'Hava direnci ağırlığa eşit olunca hız sabit kalır: limit hız.', vurgu: 'lim,ivme' },
        ],
      }),
      q.statik(),
      k.konu({
        etiket: 'KISA NOT 2', kod: 'FİZ.11.1.9, FİZ.11.1.10', baslik: 'Düzgün çembersel hareket', sekil: s.sCember,
        maddeler: [
          { metin: 'Hız vektörü yörüngeye teğettir. Sürat sabit, hızın yönü değişkendir.', vurgu: 'vK,vL' },
          { formul: 'ϑ = 2 π r / T', aciklama: 'Periyot ile frekans: T f = 1.' },
          { formul: 'ϑ = ω r', aciklama: 'Açısal hız: ω = 2 π / T.' },
          { formul: 'a = ϑ² / r', aciklama: 'Merkezcil kuvvet: F = m ϑ² / r. İkisi de merkeze yöneliktir.', vurgu: 'a' },
        ],
      }),
      q.periyot(), q.merkezcil(),
      k.konu({
        etiket: 'KISA NOT 3', kod: 'FİZ.11.2.1, FİZ.11.2.2', baslik: 'Elektriksel kuvvet ve elektriksel alan', sekil: s.sAlan,
        maddeler: [
          { formul: 'F = k q<sub>1</sub> q<sub>2</sub> / d²', aciklama: 'Yükler birbirine eşit büyüklükte, zıt yönlü kuvvet uygular.' },
          { formul: 'E = k q / d²', aciklama: 'Alanın yönü artı yükten dışarı, eksi yüke doğrudur. Alandaki yüke etki eden kuvvet: F = q E.', vurgu: 'E' },
          'Uzaklık 2 katına çıkarsa kuvvet de alan da dörtte birine iner.',
        ],
      }),
      q.kuvvet(), q.alan(),
      k.konu({
        etiket: 'SON KONTROL', baslik: 'Sınav kâğıdında unutma',
        maddeler: [
          'Önce uygulanan kuvveti en büyük statik sürtünmeyle karşılaştır, sonra ivmeyi hesapla.',
          'Limit hızda hava direnci ağırlığa eşittir.',
          'Aynı platformdaki noktaların periyodu ve açısal hızı eşittir.',
          'Zamanın varsa uzun sınav çalışması videosunu da izle.',
        ],
      }),
      KAPANIS(k),
    ];
  },
};
