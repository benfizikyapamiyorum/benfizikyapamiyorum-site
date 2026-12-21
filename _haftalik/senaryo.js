// 1. dönem 2. yazılı: MEB konu-soru dağılım senaryolarının her biri için ayrı çalışma kâğıdı.
// Kullanım: node senaryo.js 9   → out/senaryo-9/9-sinif-fizik-2-yazili-senaryo-<1..5>.pdf
// Soru bankası: aşağıdaki YENI sorular + <sınıf>-sinif-fizik-1-donem-2-yazili-sorulari.html sayfasındaki 4 soru.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const L = require('./lib');
const { ok, txt, kare } = L;
const { grafik } = require('./notlar/grafik');
const { promoHTML } = require('./promo');

const SITE = path.resolve(__dirname, '..');
const G = parseInt(process.argv[2], 10);
const R = L.RENK[G];
const out = path.join(__dirname, 'out', 'senaryo-' + G);
fs.mkdirSync(out, { recursive: true });
const svg = (b, w, h, mm) => `<svg class="sk" viewBox="0 0 ${w} ${h}" style="width:${mm}mm;max-width:100%">${b}</svg>`;
const tablo = (bas, sat) => `<table class="t" style="width:auto;margin:6px auto"><tr>${bas.map(b => `<th>${b}</th>`).join('')}</tr>${sat.map(s => `<tr>${s.map(c => `<td style="text-align:center;min-width:17mm">${c}</td>`).join('')}</tr>`).join('')}</table>`;

// MEB 2026-2027 fizik konu-soru dağılım tablosu, 1. dönem 2. ortak yazılı sütunları (ucretsiz/<sınıf>-Sinif-MEB-Senaryolari.pdf, s. 4)
const CIKTI = {
  9: { '9.1.2': 'Fizik biliminin alt dalları', '9.1.4': 'Fizik bilimi ve kariyer', '9.2.1': 'Temel ve türetilmiş nicelikler', '9.2.2': 'Skaler ve vektörel nicelikler', '9.2.3': 'Aynı doğrultudaki vektörler', '9.2.4': 'Vektörlerin toplanması ve bileşenleri', '9.2.5': 'Doğadaki temel kuvvetler', '9.2.6': 'Hareketin temel kavramları', '9.2.7': 'Hareket türleri' },
  10: { '10.1.1': 'Sabit hızlı hareket', '10.1.2': 'İvme ve hız değişimi', '10.1.3': 'Sabit ivmeli hareket grafikleri', '10.2.1': 'Kuvvet-yer değiştirme grafiği ve iş', '10.2.2': 'İş, enerji ve güç', '10.2.3': 'Enerji biçimleri', '10.2.4': 'Mekanik enerji', '10.2.5': 'Enerji kaynakları' },
  11: { '11.1.1': 'Serbest düşmede ivme', '11.1.2': 'Serbest düşmede kanıt kullanma', '11.1.3': 'İki boyutta sabit ivmeli hareket', '11.1.4': 'Newton’ın Hareket Yasaları', '11.1.5': 'Serbest cisim diyagramı', '11.1.6': 'Statik ve kinetik sürtünme', '11.1.7': 'Sürtünme kuvvetinin matematiksel modeli', '11.1.8': 'Limit hız', '11.1.9': 'Çembersel harekette yörünge ve hız vektörü', '11.1.10': 'Düzgün çembersel hareketin matematiksel modeli', '11.2.1': 'Elektriksel kuvvet', '11.2.2': 'Elektrik alan' },
};
const SEN = {
  9: [{ '9.1.2': 1, '9.2.3': 1, '9.2.4': 1, '9.2.5': 1, '9.2.6': 1, '9.2.7': 1 }, { '9.1.4': 1, '9.2.3': 1, '9.2.4': 1, '9.2.5': 1, '9.2.6': 2, '9.2.7': 1 }, { '9.1.2': 1, '9.2.1': 1, '9.2.2': 1, '9.2.3': 1, '9.2.4': 1, '9.2.5': 1, '9.2.6': 1 }, { '9.2.1': 1, '9.2.2': 1, '9.2.3': 1, '9.2.4': 1, '9.2.5': 1, '9.2.6': 2 }, { '9.1.4': 1, '9.2.1': 1, '9.2.3': 1, '9.2.4': 1, '9.2.5': 1, '9.2.6': 2, '9.2.7': 1 }],
  10: [{ '10.1.2': 1, '10.1.3': 1, '10.2.1': 1, '10.2.2': 1, '10.2.3': 1, '10.2.4': 1, '10.2.5': 1 }, { '10.1.1': 1, '10.2.1': 1, '10.2.2': 2, '10.2.3': 1, '10.2.4': 1, '10.2.5': 1 }, { '10.1.2': 1, '10.1.3': 1, '10.2.1': 2, '10.2.2': 2, '10.2.3': 1 }, { '10.2.1': 2, '10.2.2': 2, '10.2.3': 1, '10.2.4': 1, '10.2.5': 1 }, { '10.1.1': 1, '10.1.2': 1, '10.2.1': 2, '10.2.2': 2, '10.2.3': 1, '10.2.4': 1 }],
  11: [{ '11.1.4': 1, '11.1.6': 1, '11.1.7': 1, '11.1.8': 1, '11.1.9': 1, '11.1.10': 1, '11.2.1': 1, '11.2.2': 1 }, { '11.1.3': 1, '11.1.6': 1, '11.1.8': 1, '11.1.9': 1, '11.1.10': 2, '11.2.1': 1, '11.2.2': 1 }, { '11.1.2': 1, '11.1.5': 1, '11.1.7': 1, '11.1.8': 1, '11.1.9': 1, '11.1.10': 2, '11.2.1': 1 }, { '11.1.1': 1, '11.1.5': 1, '11.1.7': 1, '11.1.8': 1, '11.1.10': 1, '11.2.1': 1 }, { '11.1.3': 1, '11.1.4': 1, '11.1.7': 1, '11.1.9': 1, '11.1.10': 2, '11.2.1': 1 }],
};
// Sitedeki 4 çözümlü sorunun öğrenme çıktısı ve şık ağırlıkları (sayfadaki puanlama)
const SAYFA = {
  9: [['9.2.4', [8, 12, 10]], ['9.2.5', [4, 4, 4, 4, 9]], ['9.2.6', [8, 10, 7]], ['9.2.7', [5, 5, 5, 5]]],
  10: [['10.2.1', [15, 7, 8]], ['10.2.2', [8, 9, 8]], ['10.2.4', [7, 8, 10]], ['10.2.5', [8, 6, 6]]],
  11: [['11.1.7', [9, 9, 7]], ['11.1.10', [6, 9, 9, 6]], [null, [8, 11, 6]], ['11.1.8', [5, 5, 6, 4]]],
};

// ---------- şekiller ----------
const C = { m: '#2563eb', t: '#ea580c', y: '#0f766e', g: '#475569', k: '#1d2b53' };
const sek923 = () => kare({ cols: 8, rows: 6, s: 34, olcek: true, width: 78, vecs: [{ x: 1, y: 5, dx: 4, dy: 0, lab: 'K', c: C.m, lp: 'u' }, { x: 1, y: 3, dx: 2, dy: 0, lab: 'L', c: C.y, lp: 'u' }, { x: 6, y: 1, dx: -4, dy: 0, lab: 'M', c: C.t, lp: 'u' }], notes: [{ x: 7.4, y: 5.35, t: 'doğu →', size: 12 }] });
const sek926 = () => {
  const x0 = 70, y0 = 272, w = 320, h = 240;
  let b = `<rect x="${x0}" y="${y0 - h}" width="${w}" height="${h}" fill="#eef6ee" stroke="#94a3b8" stroke-width="2"/>`;
  b += ok(x0, y0, x0 + w, y0, C.m, 4.5, 15) + ok(x0 + w, y0, x0 + w, y0 - h, C.m, 4.5, 15);
  [['K', x0 - 16, y0 + 8], ['L', x0 + w + 16, y0 + 8], ['M', x0 + w + 16, y0 - h], ['N', x0 - 16, y0 - h]].forEach(([t, x, y]) => { b += txt(x, y, t, { size: 21 }); });
  [[x0, y0], [x0 + w, y0], [x0 + w, y0 - h], [x0, y0 - h]].forEach(([x, y]) => { b += `<circle cx="${x}" cy="${y}" r="5" fill="${C.k}"/>`; });
  b += txt(x0 + w / 2, y0 + 26, '80 m', { size: 18, c: C.g }) + txt(x0 + w + 44, y0 - h / 2 + 6, '60 m', { size: 18, c: C.g });
  b += txt(x0 + w / 2, y0 - h / 2 + 6, 'park', { size: 16, c: '#64748b', w: 600 });
  return svg(b, 470, 312, 82);
};
const sek1011 = () => grafik({ tmax: 10, dt: 2, sx: 30, ymax: 280, dy: 40, sy: 0.72, xlab: 't (s)', ylab: 'x (m)', cizgi: [{ pts: [[0, 40], [10, 240]], c: C.m }], kesik: [[10, 240]], width: 92 });
const sek1013 = () => grafik({ tmax: 10, dt: 2, sx: 30, ymax: 25, dy: 5, sy: 7, xlab: 't (s)', ylab: 'v (m/s)', cizgi: [{ pts: [[0, 0], [4, 20], [10, 20]], c: C.m }], kesik: [[4, 20]], width: 92 });
const sek1021 = () => grafik({ tmax: 10, dt: 2, sx: 30, ymax: 25, dy: 5, sy: 7, xlab: 'x (m)', ylab: 'F (N)', cizgi: [{ pts: [[0, 20], [6, 20], [10, 0]], c: C.m }], kesik: [[6, 20]], width: 92 });
const sek1113 = () => {
  let b = '<path d="M30 60 H110 V260 H500" fill="none" stroke="#64748b" stroke-width="3"/><path d="M30 60 H110 V260 H30 Z" fill="#eef1f6"/>';
  const X = t => 110 + 150 * t, Y = t => 60 + 50 * t * t;
  b += `<polyline points="${Array.from({ length: 41 }, (_, i) => `${X(i / 20)},${Y(i / 20)}`).join(' ')}" fill="none" stroke="${C.m}" stroke-width="3" stroke-dasharray="7 5"/>`;
  b += `<circle cx="110" cy="52" r="8" fill="${C.t}"/>` + ok(120, 52, 205, 52, C.t, 3.6, 13) + txt(170, 34, 'v₀ = 15 m/s', { size: 17, c: C.t });
  b += ok(86, 255, 86, 66, C.g, 1.8, 9) + ok(86, 66, 86, 256, C.g, 1.8, 9) + txt(60, 166, '20 m', { size: 17, c: C.g });
  b += txt(300, 284, 'yer', { size: 14, c: '#64748b', w: 600 });
  return svg(b, 520, 295, 88);
};
const sek1115 = (cozum) => {
  let b = '';
  if (!cozum) { b += '<line x1="130" y1="14" x2="130" y2="120" stroke="#475569" stroke-width="3"/><path d="M95 120 H165 L156 190 H104 Z" fill="#f1ecfd" stroke="#7c3aed" stroke-width="2.5"/>' + txt(130, 162, '2 kg', { size: 18 }) + ok(180, 110, 180, 40, C.m, 3.4, 13) + txt(192, 80, 'ipteki gerilme T = 26 N', { size: 16, c: C.m, a: 'start' }); return `<svg class="sk" viewBox="60 6 330 194" style="width:82mm;max-width:100%">${b}</svg>`; }
  const cy = 150, cx = 110, s = 4.2;
  b += `<rect x="${cx - 24}" y="${cy - 20}" width="48" height="40" rx="5" fill="#f1ecfd" stroke="#7c3aed" stroke-width="2"/>`;
  b += ok(cx, cy, cx, cy - 26 * s, C.m, 3.6, 13) + ok(cx, cy, cx, cy + 20 * s, C.t, 3.6, 13);
  b += txt(cx + 14, cy - 26 * s + 16, 'T = 26 N', { size: 17, c: C.m, a: 'start' }) + txt(cx + 14, cy + 20 * s - 4, 'G = mg = 20 N', { size: 17, c: C.t, a: 'start' });
  return svg(b, 300, 250, 52);
};
const sek1116 = () => grafik({ tmax: 40, dt: 10, sx: 7.5, ymax: 25, dy: 5, sy: 7, xlab: 'F (N)', ylab: 'f (N)', cizgi: [{ pts: [[0, 0], [20, 20]], c: C.m }, { pts: [[20, 15], [40, 15]], c: C.t }], kesik: [[20, 20], [20, 15]], notes: [{ t: 8, y: 17, s: 'sandık duruyor', c: C.m, size: 13 }, { t: 30, y: 16.6, s: 'sandık kayıyor', c: C.t, size: 13 }], width: 92 });
const sek1119 = () => {
  const cx = 200, cy = 150, r = 100;
  let b = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#94a3b8" stroke-width="2.2" stroke-dasharray="7 5"/><circle cx="${cx}" cy="${cy}" r="4.5" fill="${C.k}"/>` + txt(cx - 12, cy + 20, 'O', { size: 17 });
  b += `<line x1="${cx}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="#475569" stroke-width="2.4"/>` + txt(cx + 50, cy + 18, 'ip', { size: 14, c: C.g, w: 600 });
  [['K', cx + r, cy, 20, 6], ['L', cx, cy - r, 0, -14], ['M', cx - r, cy, -20, 6]].forEach(([t, x, y, dx, dy]) => { b += `<circle cx="${x}" cy="${y}" r="${t === 'K' ? 10 : 5}" fill="${t === 'K' ? C.t : C.k}"/>` + txt(x + dx, y + dy, t, { size: 19 }); });
  // dönme yönü: saat yönünün tersi (çemberin dışında yay)
  const RR = r + 20, P = d => [cx + RR * Math.cos(d * Math.PI / 180), cy - RR * Math.sin(d * Math.PI / 180)];
  const [sx, sy] = P(14), [ex, ey] = P(52), th = 52 * Math.PI / 180, tx = -Math.sin(th), ty = -Math.cos(th), nx = Math.cos(th), ny = -Math.sin(th);
  b += `<path d="M ${sx} ${sy} A ${RR} ${RR} 0 0 0 ${ex} ${ey}" fill="none" stroke="${C.y}" stroke-width="2.8"/><polygon points="${ex + tx * 13},${ey + ty * 13} ${ex + nx * 6.5},${ey + ny * 6.5} ${ex - nx * 6.5},${ey - ny * 6.5}" fill="${C.y}"/>`;
  b += txt(cx + RR + 4, cy - 78, 'dönme yönü', { size: 14, c: C.y, a: 'start' });
  return `<svg class="sk" viewBox="70 22 400 262" style="width:98mm;max-width:100%">${b}</svg>`;
};
const sek1121 = () => {
  let b = '<line x1="80" y1="80" x2="360" y2="80" stroke="#cbd5e1" stroke-width="1.6" stroke-dasharray="5 4"/>';
  [[80, 'q₁ = +3 µC', 'A'], [360, 'q₂ = +4 µC', 'B']].forEach(([x, t, n]) => { b += `<circle cx="${x}" cy="80" r="24" fill="#fdecec" stroke="#c0262d" stroke-width="2.5"/>` + txt(x, 88, '+', { size: 26, c: '#c0262d' }) + txt(x, 36, t, { size: 17, c: '#c0262d' }) + txt(x, 126, n, { size: 17 }); });
  b += ok(110, 148, 330, 148, C.g, 1.8, 9) + ok(330, 148, 110, 148, C.g, 1.8, 9) + txt(220, 172, '0,3 m', { size: 16, c: C.g });
  return svg(b, 440, 182, 98);
};
const sek1122 = () => {
  let b = '<line x1="80" y1="80" x2="360" y2="80" stroke="#cbd5e1" stroke-width="1.6" stroke-dasharray="5 4"/>';
  b += `<circle cx="80" cy="80" r="24" fill="#fdecec" stroke="#c0262d" stroke-width="2.5"/>` + txt(80, 88, '+', { size: 26, c: '#c0262d' }) + txt(80, 36, 'q = +4 µC', { size: 17, c: '#c0262d' });
  b += `<circle cx="360" cy="80" r="6" fill="${C.k}"/>` + txt(360, 58, 'P', { size: 19 });
  b += ok(110, 128, 354, 128, C.g, 1.8, 9) + ok(354, 128, 108, 128, C.g, 1.8, 9) + txt(232, 152, '0,2 m', { size: 16, c: C.g });
  return svg(b, 440, 165, 98);
};

// ---------- yeni sorular ----------
// p: 2 = hesap ağırlıklı (yüksek puan), 1 = bilgi ağırlıklı. s: [soru şıkkı, çözüm, ağırlık]
const YENI = {
  9: {
    '9.1.2': [{ b: 'Hangi alt dal inceler?', p: 1, g: 'Aşağıdaki çalışmaların her birinin fizik biliminin en çok hangi alt dalıyla ilgili olduğunu yazınız.', s: [
      ['Bir asma köprünün taşıyabileceği yükün ve dengesinin hesaplanması.', '<b>Mekanik.</b> Kuvvet, hareket ve denge konularını inceler.', 1],
      ['Termosun içindeki çayı saatlerce sıcak tutması.', '<b>Termodinamik.</b> Isı, sıcaklık ve enerji aktarımını inceler.', 1],
      ['Gözlük camının ışığı kırarak görüntüyü netleştirmesi.', '<b>Optik.</b> Işığın davranışını inceler.', 1],
      ['Elektrik motorunun mıknatıs ve akım yardımıyla dönmesi.', '<b>Elektromanyetizma.</b> Elektrik yükleri, akım ve manyetik etkileri inceler.', 1],
      ['Güneş’in merkezinde hidrojen çekirdeklerinin birleşerek enerji açığa çıkarması.', '<b>Nükleer fizik.</b> Atom çekirdeğinin yapısını ve çekirdek tepkimelerini inceler.', 1]] }],
    '9.1.4': [{ b: 'Üç öğrenci, üç kurum', p: 1, g: 'Fizik alanında kariyer düşünen üç öğrencinin ilgi alanları şöyledir. <b>Deniz:</b> uydular ve uzay araçları. <b>Elif:</b> parçacık hızlandırıcıları ve maddenin temel yapısı. <b>Mert:</b> radar ve haberleşme sistemleri.', s: [
      ['Her öğrenci için ilgi alanına uygun, bilim ve teknoloji alanında çalışan bir kurum ya da kuruluş yazınız.', 'Örnek cevap. Deniz: <b>Türkiye Uzay Ajansı (TUA)</b> ya da TÜBİTAK UZAY. Elif: <b>CERN</b> (Avrupa Nükleer Araştırma Merkezi). Mert: <b>ASELSAN</b>.', 3],
      ['Her öğrencinin çalışacağı konu fizik biliminin en çok hangi alt dalıyla ilgilidir?', 'Deniz: <b>mekanik</b> (yörünge ve hareket hesapları). Elif: <b>yüksek enerji ve plazma fiziği</b>. Mert: <b>elektromanyetizma</b>.', 3],
      ['Bu kurumlarda fizikçiler mühendisler, yazılımcılar ve matematikçilerle birlikte çalışır. Bu durum fizik bilimi hakkında ne söyler?', 'Örnek cevap. Fizik başka bilim ve mühendislik alanlarıyla birlikte çalışır. Fizik eğitimi alan biri araştırma, tasarım, ölçme ve veri analizi gibi çok farklı işlerde görev alabilir.', 2]] }],
    '9.2.1': [{ b: 'Temel mi, türetilmiş mi?', p: 1, g: 'Bir laboratuvar raporunda şu nicelikler ölçülmüştür: <b>kütle, hız, zaman, kuvvet, sıcaklık, hacim</b>. Aşağıdaki tabloyu bu niceliklere göre doldurunuz.' + tablo(['Nicelik', 'Temel mi, türetilmiş mi?', 'SI birimi'], [['kütle', '', ''], ['hız', '', ''], ['zaman', '', ''], ['kuvvet', '', ''], ['sıcaklık', '', ''], ['hacim', '', '']]), s: [
      ['Tablodaki temel nicelikleri ve SI birimlerini yazınız.', 'Temel nicelikler: <b>kütle (kilogram, kg), zaman (saniye, s), sıcaklık (kelvin, K)</b>.', 3],
      ['Tablodaki türetilmiş nicelikleri ve SI birimlerini yazınız.', 'Türetilmiş nicelikler: <b>hız (m/s), kuvvet (newton, N), hacim (m³)</b>.', 3],
      ['Yoğunluğun birimi kg/m³’tür. Yoğunluk neden türetilmiş bir niceliktir?', 'Yoğunluk tek başına ölçülmez. İki temel nicelikten, <b>kütle ve uzunluktan</b> (hacim uzunluğun küpüdür) elde edilir. Temel niceliklerden elde edilen niceliklere türetilmiş nicelik denir.', 2]] }],
    '9.2.2': [{ b: 'Büyüklük yeter mi?', p: 1, g: 'Bir deney defterinde şu ölçümler yazılıdır: <b>sıcaklık 25 °C</b>, <b>kuvvet 40 N doğu</b>, <b>kütle 3 kg</b>, <b>yer değiştirme 12 m kuzey</b>, <b>süre 8 s</b>, <b>hız 5 m/s batı</b>.', s: [
      ['Bu nicelikleri skaler ve vektörel olarak sınıflandırınız.', 'Skaler: <b>sıcaklık, kütle, süre</b>. Vektörel: <b>kuvvet, yer değiştirme, hız</b>.', 3],
      ['Skaler ve vektörel nicelik arasındaki farkı bir cümleyle yazınız.', 'Skaler nicelik yalnızca büyüklük (sayı ve birim) ile ifade edilir. Vektörel nicelik büyüklüğün yanında <b>yön</b> ile ifade edilir.', 2],
      ['“Araç 20 m/s süratle gidiyor.” ve “Araç 20 m/s hızla kuzeye gidiyor.” cümlelerinden hangisi vektörel bir niceliği anlatır? Nedenini yazınız.', '<b>İkinci cümle.</b> Hız vektöreldir, büyüklüğü ile birlikte yönü de verilmiştir. Sürat skalerdir, yalnızca büyüklüğü söylenir.', 2]] }],
    '9.2.3': [{ b: 'Aynı doğrultudaki üç vektör', p: 2, g: 'Kareli düzlemde K, L ve M vektörleri verilmiştir. Vektörlerin üçü de doğu-batı doğrultusundadır.', sekil: sek923, s: [
      ['Hangi iki vektör birbirinin zıt vektörüdür? Gerekçenizi yazınız.', '<b>K ile M.</b> Büyüklükleri eşittir (4 birim), yönleri zıttır. M = −K.', 3],
      ['K ve M vektörlerini L vektörü cinsinden yazınız.', 'L doğuya 2 birimdir. K doğuya 4 birim olduğundan <b>K = 2L</b>. M batıya 4 birim olduğundan <b>M = −2L</b>.', 4],
      ['K + L ve K + M bileşke vektörlerini büyüklük ve yönleriyle bulunuz.', 'K + L: aynı yönlü, 4 + 2 = <b>6 birim, doğu</b>. K + M: zıt yönlü ve eşit büyüklükte, 4 − 4 = <b>0</b> (sıfır vektörü).', 4]] }],
    '9.2.6': [{ b: 'Parkın çevresinde yürüyüş', p: 2, g: 'Kenar uzunlukları 80 m ve 60 m olan dikdörtgen biçimli bir parkın köşeleri K, L, M ve N’dir. Zeynep K köşesinden yürümeye başlıyor, önce L’ye sonra M’ye varıyor. Yürüyüş 50 s sürüyor.', sekil: sek926, s: [
      ['Zeynep’in aldığı yol kaç metredir?', 'Yol = 80 + 60 = <b>140 m</b>.', 2],
      ['Yer değiştirmesinin büyüklüğü kaç metredir?', 'Yer değiştirme K’den M’ye çizilen oktur. Kenarlar diktir: 60, 80, 100 üçgeninden <b>100 m</b>.', 3],
      ['Ortalama süratini ve ortalama hızının büyüklüğünü bulunuz.', 'Ortalama sürat = 140 / 50 = <b>2,8 m/s</b>. Ortalama hızın büyüklüğü = 100 / 50 = <b>2 m/s</b>.', 3],
      ['Zeynep aynı süratle yürümeyi sürdürüp parkın çevresinde tam bir tur atarak K’ye dönseydi yer değiştirmesi ve ortalama hızı ne olurdu?', 'Başladığı yere döndüğü için yer değiştirme <b>sıfır</b>, ortalama hız da <b>sıfır</b> olurdu. Aldığı yol ise 280 m olurdu.', 2]] }],
  },
  10: {
    '10.1.1': [{ b: 'Düz raydaki tren', p: 2, g: 'Düz bir rayda ilerleyen trenin konum-zaman grafiği şekildeki gibidir.', sekil: sek1011, s: [
      ['Trenin hızını bulunuz.', 'Konum-zaman grafiğinin eğimi hızı verir: v = (240 − 40) / 10 = <b>20 m/s</b>.', 3],
      ['Trenin konum-zaman denklemini yazınız ve t = 25 s anındaki konumunu bulunuz.', 'x = x₀ + v t = <b>40 + 20 t</b>. t = 25 s için x = 40 + 20 × 25 = <b>540 m</b>.', 4],
      ['Trenin hız-zaman grafiği nasıl bir çizgidir? 0–25 s aralığındaki yer değiştirmeyi bu grafikten nasıl bulursunuz?', 'Hız sabit olduğundan grafik zaman eksenine <b>paralel bir doğrudur</b> (v = 20 m/s). Doğrunun altındaki alan yer değiştirmeyi verir: 20 × 25 = <b>500 m</b>.', 3]] }],
    '10.1.2': [{ b: 'Hızlanan bisikletli', p: 2, g: 'Düz yolda hızlanan bir bisikletlinin hızı 2 saniye aralıklarla ölçülmüştür.' + tablo(['t (s)', '0', '2', '4', '6'], [['v (m/s)', '4', '10', '16', '22']]), s: [
      ['Bisikletlinin ivmesini bulunuz. İvmenin sabit olduğunu verilerle gösteriniz.', 'Her 2 s’de hız 6 m/s artıyor: 10 − 4 = 16 − 10 = 22 − 16 = 6 m/s. Hız değişimi eşit sürelerde eşit olduğundan ivme sabittir. a = Δv / Δt = 6 / 2 = <b>3 m/s²</b>.', 4],
      ['Aynı ivmeyle hızlanmayı sürdürürse t = 10 s anındaki hızı kaç m/s olur?', 'v = v₀ + a t = 4 + 3 × 10 = <b>34 m/s</b>.', 3],
      ['30 m/s hızla giden bir otomobil frene basıyor ve 5 s’de duruyor. Otomobilin ivmesini bulunuz ve işaretini yorumlayınız.', 'a = (0 − 30) / 5 = <b>−6 m/s²</b>. Eksi işaret, ivmenin hareket yönüne zıt olduğunu gösterir. Hız her saniye 6 m/s azalır.', 3]] }],
    '10.1.3': [{ b: 'Kalkıştan sonra sabit hız', p: 2, g: 'Duruştan harekete geçen bir otomobilin hız-zaman grafiği şekildeki gibidir.', sekil: sek1013, s: [
      ['0–4 s aralığında otomobilin ivmesini bulunuz.', 'Hız-zaman grafiğinin eğimi ivmeyi verir: a = 20 / 4 = <b>5 m/s²</b>.', 3],
      ['0–10 s aralığındaki yer değiştirmeyi bulunuz.', 'Grafiğin altındaki alan yer değiştirmeyi verir. 0–4 s: üçgen, 4 × 20 / 2 = 40 m. 4–10 s: dikdörtgen, 6 × 20 = 120 m. Toplam <b>160 m</b>.', 4],
      ['Otomobilin konum-zaman grafiği 0–4 s ve 4–10 s aralıklarında nasıl bir çizgidir?', '0–4 s: hız arttığı için eğimi giderek artan bir <b>eğri (parabol)</b>. 4–10 s: hız sabit olduğu için eğimi sabit bir <b>doğru</b>.', 3]] }],
    '10.2.1': [{ b: 'Kızağı çeken çocuk', p: 2, g: 'Bir çocuk, karla kaplı düz yolda kızağını hareket yönünde çekiyor. Çocuğun kızağa uyguladığı kuvvetin yer değiştirmeye bağlı grafiği şekildeki gibidir.', sekil: sek1021, s: [
      ['0–6 m ve 6–10 m aralıklarında çocuğun yaptığı işi bulunuz.', 'İş, grafiğin altındaki alandır. 0–6 m: dikdörtgen, 20 × 6 = <b>120 J</b>. 6–10 m: üçgen, 4 × 20 / 2 = <b>40 J</b>.', 4],
      ['10 m boyunca yapılan toplam iş kaç joule’dür?', '120 + 40 = <b>160 J</b>.', 2],
      ['Aynı toplam işi 10 m boyunca sabit bir kuvvetle yapmak için kaç newtonluk kuvvet gerekir?', 'W = F Δx olduğundan F = 160 / 10 = <b>16 N</b>.', 4]] }],
    '10.2.2': [{ b: 'Evdeki iki cihaz', p: 2, g: 'Bir evde gücü 2000 W olan su ısıtıcısı günde 15 dakika, gücü 100 W olan televizyon günde 5 saat çalışıyor.', s: [
      ['Her cihazın bir günde tükettiği enerjiyi kWh cinsinden bulunuz.', 'Isıtıcı: 2 kW × 0,25 h = <b>0,5 kWh</b>. Televizyon: 0,1 kW × 5 h = <b>0,5 kWh</b>.', 4],
      ['İki cihazın 30 günde tükettiği toplam enerji kaç kWh’tir? 1 kWh enerjinin bedeli 3 TL ise faturaya kaç TL yansır?', 'Günde toplam 1 kWh, 30 günde <b>30 kWh</b>. Tutar: 30 × 3 = <b>90 TL</b>.', 3],
      ['“Gücü büyük olan cihaz her zaman daha çok enerji tüketir.” ifadesi doğru mudur? Bu sorudaki verilerle açıklayınız.', '<b>Doğru değildir.</b> Tüketilen enerji güç ile sürenin çarpımıdır. Isıtıcının gücü televizyonun 20 katıdır ama süresi 20’de biridir, ikisi de günde 0,5 kWh tüketir.', 3]] }],
    '10.2.3': [{ b: 'Enerji hangi biçime dönüşür?', p: 1, g: 'Aşağıdaki olayların her birinde gerçekleşen enerji dönüşümünü sırasıyla ve okla yazınız. Örnek: ütü için “elektrik enerjisi → ısı enerjisi”.', s: [
      ['Pedal çevirmeden yokuş aşağı inen bisikletli.', '<b>Yer çekimi potansiyel enerjisi → kinetik enerji.</b> Sürtünme nedeniyle bir kısmı ısıya dönüşür.', 1],
      ['Pille çalışan el feneri.', '<b>Kimyasal enerji → elektrik enerjisi → ışık enerjisi</b> (bir kısmı ısı).', 1],
      ['Elektrik üreten rüzgâr türbini.', '<b>Havanın kinetik enerjisi → türbinin kinetik (dönme) enerjisi → elektrik enerjisi.</b>', 1],
      ['Benzinle çalışan otomobil.', '<b>Yakıtın kimyasal enerjisi → ısı enerjisi → kinetik enerji.</b>', 1]] }],
  },
  11: {
    '11.1.1': [{ b: 'Balkondan bırakılan top', p: 2, g: 'Bir top, yerden 45 m yükseklikten ilk hızsız serbest bırakılıyor. Hava direnci ihmal ediliyor. (g = 10 m/s² alınız.)', s: [
      ['Topun yere ulaşma süresini bulunuz.', 'h = ½ g t² olduğundan 45 = 5 t², t² = 9, <b>t = 3 s</b>.', 3],
      ['Topun yere çarpmadan hemen önceki süratini bulunuz.', 'v = g t = 10 × 3 = <b>30 m/s</b>.', 3],
      ['Kütlesi bu topun 2 katı olan başka bir top aynı yükseklikten bırakılsaydı düşme süresi nasıl değişirdi? Nedenini yazınız.', '<b>Değişmezdi.</b> Hava direnci yokken serbest düşen bütün cisimlerin ivmesi g’dir ve kütleye bağlı değildir.', 4]] }],
    '11.1.2': [{ b: 'Videodan ölçülen düşüş', p: 2, g: 'Bir öğrenci grubu, ilk hızsız bırakılan çelik bilyenin düşüşünü videoya çekip bilyenin aldığı yolu ölçüyor. Hava direnci ihmal edilebilir düzeydedir.' + tablo(['t (s)', '0', '0,2', '0,4', '0,6'], [['Alınan yol (m)', '0', '0,2', '0,8', '1,8']]), s: [
      ['Alınan yolun zamanın karesiyle doğru orantılı olduğunu verilerle gösteriniz.', 'h / t² oranı her ölçümde aynıdır: 0,2 / 0,04 = 5, 0,8 / 0,16 = 5, 1,8 / 0,36 = 5. Oran sabit olduğundan yol t² ile doğru orantılıdır: <b>h = 5 t²</b>.', 4],
      ['Bu verilerden bilyenin ivmesini bulunuz.', 'h = ½ a t² ile karşılaştırılırsa ½ a = 5, <b>a = 10 m/s²</b>.', 3],
      ['Grup, “Ağır cisimler daha büyük ivmeyle düşer.” iddiasını sınamak istiyor. Bu deneyi nasıl kullanabilir, hangi sonuç iddiayı çürütür?', 'Deney, kütlesi farklı bir bilyeyle aynı yükseklikten tekrarlanır. Aynı sürelerde <b>aynı yollar</b> ölçülürse ivme kütleye bağlı değildir ve iddia çürütülmüş olur.', 3]] }],
    '11.1.3': [{ b: 'Yatay fırlatılan taş', p: 2, g: 'Bir taş, yerden 20 m yükseklikteki düzlükten 15 m/s hızla yatay doğrultuda fırlatılıyor. Hava direnci ihmal ediliyor. (g = 10 m/s² alınız.)', sekil: sek1113, s: [
      ['Taşın havada kalma süresini bulunuz.', 'Düşeyde ilk hız sıfırdır: 20 = 5 t², <b>t = 2 s</b>.', 3],
      ['Taş, fırlatıldığı noktanın düşeyinden kaç metre uzağa düşer?', 'Yatayda hız sabittir: x = 15 × 2 = <b>30 m</b>.', 3],
      ['Taşın yere çarpmadan hemen önceki hızının yatay ve düşey bileşenlerini, sonra hızının büyüklüğünü bulunuz.', 'Yatay bileşen <b>15 m/s</b> (değişmez). Düşey bileşen g t = <b>20 m/s aşağı</b>. Büyüklük: 15, 20, 25 üçgeninden <b>25 m/s</b>.', 4]] }],
    '11.1.4': [{ b: 'İki kuvvetin etkisindeki sandık', p: 2, g: 'Sürtünmesiz yatay düzlemde duran 5 kg kütleli sandığa sağa doğru 30 N, sola doğru 10 N büyüklüğünde yatay kuvvetler aynı anda uygulanıyor.', s: [
      ['Sandığa etki eden net kuvveti ve sandığın ivmesini yönleriyle bulunuz.', 'F<sub>net</sub> = 30 − 10 = <b>20 N sağa</b>. a = F<sub>net</sub> / m = 20 / 5 = <b>4 m/s² sağa</b>.', 4],
      ['Sandığın 3 s sonundaki hızını bulunuz.', 'v = a t = 4 × 3 = <b>12 m/s sağa</b>.', 3],
      ['3. saniyenin sonunda iki kuvvet de kaldırılıyor. Sandığın bundan sonraki hareketini Newton’ın yasalarıyla açıklayınız.', 'Net kuvvet sıfır olur. Newton’ın I. Hareket Yasası’na göre sandık hızını korur: <b>12 m/s sabit hızla sağa doğru</b> hareketini sürdürür.', 3]] }],
    '11.1.5': [{ b: 'İple çekilen kova', p: 2, g: 'Kütlesi 2 kg olan bir kova, iple düşey doğrultuda yukarı doğru çekiliyor. İpteki gerilme kuvveti 26 N’dır. Hava direnci ihmal ediliyor. (g = 10 m/s² alınız.)', sekil: () => sek1115(false), s: [
      ['Kovanın serbest cisim diyagramını çiziniz. Kuvvetlerin adını ve büyüklüğünü yazınız.', 'Kovaya iki kuvvet etki eder: ip gerilmesi <b>T = 26 N yukarı</b>, ağırlık <b>G = m g = 20 N aşağı</b>. Diyagramda T oku G okundan uzun çizilir.', 4, () => sek1115(true)],
      ['Kovanın ivmesini yönüyle bulunuz.', 'F<sub>net</sub> = 26 − 20 = 6 N yukarı. a = 6 / 2 = <b>3 m/s² yukarı</b>.', 3],
      ['Kova sabit hızla yukarı çekilseydi ipteki gerilme kaç newton olurdu?', 'Sabit hızda net kuvvet sıfırdır: T = G = <b>20 N</b>.', 3]] }],
    '11.1.6': [{ b: 'Sürtünme kuvveti grafiği', p: 2, g: 'Yatay zeminde duran 5 kg kütleli sandığa uygulanan yatay F kuvveti sıfırdan başlayarak yavaşça artırılıyor. Sandığa etki eden sürtünme kuvvetinin (f) uygulanan kuvvete bağlı grafiği şekildeki gibidir. (g = 10 m/s² alınız.)', sekil: sek1116, s: [
      ['F = 12 N iken sandık hareket eder mi? Bu anda sürtünme kuvveti kaç newtondur ve türü nedir?', '<b>Hareket etmez.</b> Sandık dururken etki eden <b>statik sürtünme</b> uygulanan kuvvete eşittir: <b>12 N</b>.', 3],
      ['En büyük statik sürtünme kuvvetini ve kinetik sürtünme kuvvetini grafikten okuyunuz.', 'En büyük statik sürtünme <b>20 N</b>, kinetik sürtünme <b>15 N</b>.', 3],
      ['Statik ve kinetik sürtünme katsayılarını bulunuz.', 'N = m g = 50 N. k<sub>s</sub> = 20 / 50 = <b>0,4</b>. k<sub>k</sub> = 15 / 50 = <b>0,3</b>.', 4]] }],
    '11.1.9': [{ b: 'İpe bağlı diskin hızı', p: 1, g: 'Sürtünmesiz yatay masada, bir ucu O noktasına bağlı ipin diğer ucundaki disk düzgün çembersel hareket yapıyor. Şekil masaya üstten bakışı gösteriyor. Disk ok yönünde dönmektedir.', sekil: sek1119, s: [
      ['Diskin K, L ve M noktalarından geçerken hız vektörünün yönünü yazınız.', 'Hız vektörü her noktada çembere <b>teğettir</b> ve dönme yönündedir. K’de şeklin <b>yukarısına</b>, L’de <b>sola</b>, M’de <b>aşağısına</b> doğrudur.', 4],
      ['Diskin sürati sabittir. Hızı da sabit midir? Nedenini yazınız.', '<b>Sabit değildir.</b> Hız vektöreldir. Büyüklüğü değişmese de yönü sürekli değiştiği için hız değişir, bu yüzden diskin ivmesi vardır.', 3],
      ['Disk L noktasından geçerken ip kopuyor. Diskin bundan sonraki hareketini tarif ediniz.', 'İp kopunca merkeze doğru kuvvet kalmaz. Disk, L’deki hız vektörü doğrultusunda, yani <b>çembere teğet doğrultuda (sola doğru) sabit hızla düz bir çizgide</b> ilerler.', 3]] }],
    '11.1.10': [{ b: 'Atlıkarıncadaki çocuk', p: 2, g: 'Lunaparktaki atlıkarıncada 40 kg kütleli bir çocuk, dönme ekseninden 4 m uzakta oturuyor. Atlıkarınca sabit süratle dönüyor ve bir turu 8 s’de tamamlıyor. (π = 3 alınız.)', s: [
      ['Hareketin periyodunu ve frekansını yazınız.', 'Periyot bir tur için geçen süredir: <b>T = 8 s</b>. Frekans f = 1 / T = <b>1/8 s⁻¹</b> (0,125 s⁻¹).', 2],
      ['Çocuğun çizgisel süratini bulunuz.', 'v = 2 π r / T = 2 × 3 × 4 / 8 = <b>3 m/s</b>.', 3],
      ['Çocuğun merkezcil ivmesini bulunuz.', 'a = v² / r = 9 / 4 = <b>2,25 m/s²</b>, merkeze doğru.', 3],
      ['Çocuğa etki eden merkezcil kuvvet kaç newtondur?', 'F = m a = 40 × 2,25 = <b>90 N</b>, merkeze doğru.', 2]] }],
    '11.2.1': [{ b: 'İki artı yük arasındaki kuvvet', p: 2, g: 'Havada, aralarında 0,3 m uzaklık bulunan A ve B noktalarına q₁ = +3 µC ve q₂ = +4 µC yüklü noktasal cisimler sabitleniyor. (k = 9 · 10⁹ N · m²/C², 1 µC = 10⁻⁶ C alınız.)', sekil: sek1121, s: [
      ['Yükler arasındaki elektriksel kuvvetin büyüklüğünü bulunuz. Kuvvet itme midir, çekme midir?', 'F = k q₁ q₂ / d² = 9 · 10⁹ × 3 · 10⁻⁶ × 4 · 10⁻⁶ / (0,3)² = 0,108 / 0,09 = <b>1,2 N</b>. Yükler aynı cins olduğundan kuvvet <b>itmedir</b>.', 4],
      ['q₁ yüküne ve q₂ yüküne etki eden kuvvetleri büyüklük ve yön bakımından karşılaştırınız.', 'Büyüklükleri <b>eşittir</b> (ikisi de 1,2 N), yönleri <b>zıttır</b>. q₁’e etki eden kuvvet B’den uzağa, q₂’ye etki eden kuvvet A’dan uzağa doğrudur. Yüklerin farklı büyüklükte olması bunu değiştirmez.', 3],
      ['Yükler arasındaki uzaklık 0,6 m yapılırsa kuvvet kaç newton olur?', 'Kuvvet uzaklığın karesiyle ters orantılıdır. Uzaklık 2 katına çıkınca kuvvet dörtte birine iner: 1,2 / 4 = <b>0,3 N</b>.', 3]] }],
    '11.2.2': [{ b: 'Noktasal yükün elektrik alanı', p: 2, g: 'Havada sabit duran q = +4 µC yüklü noktasal cisimden 0,2 m uzakta P noktası bulunuyor. (k = 9 · 10⁹ N · m²/C², 1 µC = 10⁻⁶ C alınız.)', sekil: sek1122, s: [
      ['P noktasındaki elektrik alanın büyüklüğünü ve yönünü bulunuz.', 'E = k q / d² = 9 · 10⁹ × 4 · 10⁻⁶ / (0,2)² = 36 000 / 0,04 = <b>9 · 10⁵ N/C</b>. Yük artı olduğundan alan <b>yükten dışarı</b>, yani q’dan P’ye doğrudur.', 4],
      ['P noktasına −2 µC yüklü bir cisim konuluyor. Bu cisme etki eden elektriksel kuvvetin büyüklüğünü ve yönünü bulunuz.', 'F = q E = 2 · 10⁻⁶ × 9 · 10⁵ = <b>1,8 N</b>. Eksi yüke etki eden kuvvet alana zıt yöndedir: <b>q yüküne doğru</b> (çekme).', 3],
      ['q yükünden 0,4 m uzaktaki bir noktada elektrik alanın büyüklüğü kaç N/C olur?', 'Alan uzaklığın karesiyle ters orantılıdır. Uzaklık 2 katına çıkınca alan dörtte birine iner: 9 · 10⁵ / 4 = <b>2,25 · 10⁵ N/C</b>.', 3]] }],
  },
};

const CSS = `
.kap{background:linear-gradient(125deg,#141c47 0%,#27307a 48%,${R.ana} 100%);color:#fff;border-radius:14px;padding:18px 22px 16px;margin-bottom:10px}
.kap .ust{display:flex;justify-content:space-between;font-size:7.8pt;font-weight:800;letter-spacing:.16em;color:#c9d2ff}
.kap .ust span:last-child{letter-spacing:.02em;color:#fff}
.kap h1{font-size:25pt;line-height:1.08;font-weight:800;margin:10px 0 5px}.kap h1 em{font-style:normal;color:#fcd34d}
.kap p{font-size:10.4pt;color:#e4e8ff}
.say{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px}
.say div{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.2);border-radius:10px;padding:6px 8px;text-align:center}
.say b{display:block;font-size:16pt;font-weight:800;line-height:1.1}.say span{font-size:8.2pt;color:#dfe4ff}
.ad{display:grid;grid-template-columns:1.6fr .8fr .6fr;gap:10px;margin:8px 0;font-size:9.4pt;font-weight:700;color:var(--ink2)}
.ad span{border-bottom:1.2px solid #9aa5bd;padding-bottom:3px}
table.dg{width:100%;border-collapse:collapse;font-size:9.4pt;margin:6px 0}
table.dg th{background:#1d2b53;color:#fff;text-align:left;padding:4.5px 8px;font-weight:700;font-size:8.6pt}
table.dg td{padding:4.5px 8px;border-bottom:1px solid var(--line)}
table.dg td:first-child{font-weight:800;color:var(--koyu);white-space:nowrap}
table.dg td:nth-child(3),table.dg td:nth-child(4),table.dg th:nth-child(3),table.dg th:nth-child(4){text-align:center}
.sq{border:1.5px solid var(--line);border-radius:11px;padding:9px 14px;margin:9px 0;break-inside:avoid}
.sq .h{display:flex;align-items:baseline;gap:10px;border-bottom:1px solid var(--line);padding-bottom:5px;margin-bottom:5px}
.sq .h b.n{font-size:8pt;letter-spacing:.14em;color:var(--koyu);font-weight:800;white-space:nowrap}
.sq .h h3{font-size:12pt;font-weight:800;flex:1}.sq .h i{font-style:normal;font-weight:800;font-size:9pt;background:var(--acik);color:var(--koyu);border-radius:6px;padding:2px 8px;white-space:nowrap}
.sq .h u{text-decoration:none;font-size:7.8pt;font-weight:700;color:var(--ink2);white-space:nowrap}
.sq p{margin:3px 0}.sq.ilk{break-inside:auto}.sq.ilk .h{break-after:avoid}.sq.ilk p{break-inside:avoid}
.sq.c{background:#f7f9fc}.sq .rb{margin-top:5px;font-size:8.8pt;color:var(--ink2);border-top:1px dashed var(--line);padding-top:4px}
.alan{height:12.5mm;margin-top:6px;border-radius:7px;background:repeating-linear-gradient(#fff,#fff 4.6mm,#e3e8f1 4.6mm,#e3e8f1 4.85mm)}
.sek{display:flex;justify-content:center;margin:7px 0 3px;break-inside:avoid}
.sek figure{text-align:center;max-width:128mm}.sek svg{max-width:100%;height:auto;max-height:64mm}
.sek figure svg:not(.sk){width:100mm}
.sek figcaption{font-size:8.6pt;color:#5b6684;margin-top:2px}
.b2{break-before:page;background:linear-gradient(125deg,#141c47 0%,#27307a 55%,${R.ana} 100%);color:#fff;border-radius:12px;padding:13px 18px;margin-bottom:10px}
.b2 .u{font-size:7.8pt;font-weight:800;letter-spacing:.16em;color:#c9d2ff}.b2 h2{font-size:18pt;font-weight:800;margin:3px 0}.b2 p{color:#e4e8ff;font-size:9.8pt}
.dip{display:flex;justify-content:space-between;gap:12px;align-items:center;background:#1d2b53;color:#fff;border-radius:10px;padding:10px 14px;margin-top:12px;font-size:9.4pt;break-inside:avoid;text-decoration:none}
.dip b{color:#fcd34d}
.icd{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:8px 0 4px;font-size:8.8pt;font-weight:700;color:var(--ink2)}
.icd span{border:1.2px solid var(--line);border-radius:8px;padding:5px 8px;display:flex;gap:6px;align-items:center}
.icd b{display:inline-grid;place-items:center;min-width:17px;height:17px;border-radius:5px;background:var(--rozet);color:#fff;font-size:8.4pt}
.pn{border:1.5px solid #1d2b53;border-radius:11px;padding:9px 14px;margin:9px 0;break-inside:avoid}
.pn .et{font-size:7.8pt;font-weight:800;letter-spacing:.14em;color:#1d2b53;margin-bottom:2px}
.pn ol{margin:4px 0 0 18px}.pn li{margin:2px 0}
h2.bb{display:flex;align-items:center;gap:9px;font-size:15pt;font-weight:800;margin:14px 0 2px;break-after:avoid}
h2.bb span{display:inline-grid;place-items:center;width:23px;height:23px;border-radius:6px;background:var(--rozet);color:#fff;font-size:10.5pt}
.bba{color:var(--ink2);font-size:9.6pt;margin-bottom:6px;break-after:avoid}
.ck{border:1.5px solid var(--line);border-radius:11px;padding:9px 14px 10px;margin:9px 0;break-inside:avoid}
.ckh{display:flex;align-items:baseline;gap:10px;border-bottom:1px solid var(--line);padding-bottom:5px;margin-bottom:5px}
.ckh b{font-size:8pt;letter-spacing:.1em;color:var(--koyu);font-weight:800;white-space:nowrap}
.ckh h3{font-size:12pt;font-weight:800;flex:1}.ckh i{font-style:normal;font-weight:800;font-size:9pt;background:var(--acik);color:var(--koyu);border-radius:6px;padding:2px 8px;white-space:nowrap}
.ck .nasil{background:var(--acik);border-radius:7px;padding:5px 9px;margin:4px 0}
.ck ul{margin:3px 0 3px 17px}.ck li{margin:1.5px 0}
.ck .mini{border-left:3px solid var(--rozet);padding:2px 0 2px 10px;margin:6px 0}.ck .mini p{margin:1.5px 0}.ck .mc{color:#14532d}
.ck .kacir{background:#fdecec;border-radius:7px;padding:5px 9px;margin-top:5px;font-size:9.6pt}.ck .kacir>b{color:#c0262d;font-size:7.8pt;letter-spacing:.12em;text-transform:uppercase}
.isn{border:1.5px solid var(--rozet);border-radius:11px;padding:4px 14px 10px;margin:12px 0;break-inside:avoid}
.isn ol{margin:4px 0 0 20px}.isn li{margin:4px 0;padding-left:3px}
.isn.c{padding:8px 14px;background:var(--acik);border-color:transparent;font-size:9.6pt}.isn.c span{margin-right:10px}
`;
const dagit = (toplam, w) => { const s = w.reduce((a, b) => a + b, 0); const r = w.map(x => Math.round(toplam * x / s)); let f = toplam - r.reduce((a, b) => a + b, 0); const sira = w.map((x, i) => i).sort((a, b) => w[b] - w[a]); const tek = w.filter(x => x === w[sira[0]]).length === 1; for (let i = 0; f !== 0; i++) { r[sira[tek ? 0 : i % r.length]] += Math.sign(f); f -= Math.sign(f); } return r; };
const PUAN = { 6: [20, 20, 15, 15, 15, 15], 7: [15, 15, 15, 15, 15, 15, 10], 8: [15, 15, 15, 15, 10, 10, 10, 10] };

(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage();
  await pg.goto('file://' + path.join(SITE, `${G}-sinif-fizik-1-donem-2-yazili-sorulari.html`), { waitUntil: 'domcontentloaded' });
  const Q = await pg.evaluate(() => [...document.querySelectorAll('article.yz-q')].map(a => {
    const sol = a.querySelector('details.yz-sol').cloneNode(true); sol.querySelector('summary').remove();
    const rub = sol.querySelector('.yz-rubric'); if (rub) rub.remove();
    const govde = [...a.children].filter(c => !c.matches('header,details')).map(c => c.matches('figure') ? `<div class="sek"><figure>${c.querySelector('svg').outerHTML}<figcaption>${c.querySelector('figcaption') ? c.querySelector('figcaption').innerHTML : ''}</figcaption></figure></div>` : c.outerHTML).join('');
    return { b: a.querySelector('h3').textContent, govde, cozum: sol.innerHTML };
  }));
  if (Q.length !== 4) throw new Error('soru sayfası okunamadı');
  // banka: çıktı kodu → soru listesi
  const BANK = {};
  SAYFA[G].forEach(([kod, w], i) => { if (kod) (BANK[kod] = BANK[kod] || []).push({ ...Q[i], w, p: 2, hazir: true }); });
  Object.entries(YENI[G]).forEach(([kod, l]) => { BANK[kod] = (BANK[kod] || []).concat(l); });
  const EK = require('./banka-ek')({ kare, grafik, tablo, C });
  Object.entries(EK[G]).forEach(([kod, l]) => { BANK[kod] = (BANK[kod] || []).concat(l); });
  const kul = {}; // senaryolar arasında soru tekrarı olmasın: her soru bir kez kullanılır
  // Senaryo Dosyası (zengin sürüm): 2. prova bankası (banka-b.js) ve öğrenme çıktısı notları (cikti-not.js) varsa
  const BANKB = require('./banka-b')({ kare, grafik, tablo, C })[G] || null;
  const NOT = require('./cikti-not')[G] || null;
  const ISINMA = require('./isinma');
  const ZENGIN = !!(BANKB && NOT);
  const kulB = {};

  const harf = 'abcdefg';
  const meta = [];
  for (let k = 1; k <= SEN[G].length; k++) {
    const S = SEN[G][k - 1];
    const sec = (banka, sayac, ad) => { const l = []; Object.keys(CIKTI[G]).forEach(kod => { for (let j = 0; j < (S[kod] || 0); j++) { const n = sayac[kod] = (sayac[kod] || 0) + 1; if (!banka[kod] || !banka[kod][n - 1]) throw new Error(ad + ' bankasında soru yok: ' + kod + ' #' + n); l.push({ kod, q: banka[kod][n - 1] }); } }); return l; };
    const puanla = (l) => {
      const puanlar = PUAN[l.length];
      if (!puanlar) throw new Error('puan dağılımı yok: ' + l.length);
      const sira = l.map((x, i) => i).sort((a, c) => l[c].q.p - l[a].q.p || a - c);
      sira.forEach((idx, r) => { l[idx].puan = puanlar[r]; });
      if (l.reduce((a, x) => a + x.puan, 0) !== 100) throw new Error('toplam 100 değil');
      l.forEach(x => { x.pp = dagit(x.puan, x.q.hazir ? x.q.w : x.q.s.map(s => s[2])); });
      return l;
    };
    const liste = puanla(sec(BANK, kul, 'A'));
    const listeB = ZENGIN ? puanla(sec(BANKB, kulB, 'B')) : null;
    const n = liste.length;
    const no = (i, j) => `${i + 1}.${j + 1}`;
    const madde = (h, i) => h.replace(/<strong>([a-g])\)<\/strong>/g, (m, c) => `<strong>${no(i, harf.indexOf(c))}</strong>`);
    const rub = (x, i) => 'Puanlama: ' + x.pp.map((p, j) => `${no(i, j)}: ${p} puan`).join(', ') + '.';
    const soruHTML = (x, i) => `<div class="sq${i === 0 ? ' ilk' : ''}"><div class="h"><b class="n">SORU ${i + 1}</b><h3>${x.q.b}</h3><u>FİZ.${x.kod}</u><i>${x.puan} puan</i></div>${x.q.hazir ? madde(x.q.govde, i) : `<p>${x.q.g}</p>${x.q.sekil ? `<div class="sek"><figure>${x.q.sekil()}</figure></div>` : ''}${x.q.s.map((s, j) => `<p><b>${no(i, j)}</b> ${s[0]} <span style="color:var(--ink2);font-size:8.6pt">(${x.pp[j]} puan)</span></p>`).join('')}`}<div class="alan"></div></div>`;
    const cozHTML = (x, i) => `<div class="sq c"><div class="h"><b class="n">ÇÖZÜM ${i + 1}</b><h3>${x.q.b}</h3><i>${x.puan} puan</i></div>${x.q.hazir ? madde(x.q.cozum, i) : x.q.s.map((s, j) => `<p><b>${no(i, j)}</b> ${s[1]}</p>${s[3] ? `<div class="sek"><figure>${s[3]()}</figure></div>` : ''}`).join('')}<div class="rb">${rub(x, i)}</div></div>`;
    const slug = `${G}-sinif-fizik-2-yazili-senaryo-${k}` + (ZENGIN ? '-dosyasi' : '');
    const isinma = kodlar => kodlar.map(kod => { if (!ISINMA[kod]) throw new Error('ısınma sorusu yok: ' + kod); return ISINMA[kod]; });
    const kodlar = Object.keys(CIKTI[G]).filter(kod => S[kod]);
    const BASLIK = ZENGIN ? `${G}. Sınıf Fizik 1. Dönem 2. Yazılı Senaryo ${k} Dosyası` : `${G}. Sınıf Fizik 1. Dönem 2. Yazılı Senaryo ${k} Çalışma Soruları`;
    const harita = `<table class="dg"><tr><th>Öğrenme çıktısı</th><th>Konu</th><th>Senaryo ${k}’de soru</th><th>${ZENGIN ? 'Provalarda' : 'Bu kâğıtta'}</th></tr>
${kodlar.map(kod => `<tr><td>FİZ.${kod}</td><td>${CIKTI[G][kod]}</td><td>${S[kod]}</td><td>${liste.map((x, i) => x.kod === kod ? i + 1 : 0).filter(Boolean).map(i => i + '. soru').join(', ')}</td></tr>`).join('')}
<tr><td></td><td><b>Toplam</b></td><td><b>${n}</b></td><td><b>100 puan</b></td></tr></table>`;
    const dip = `<a class="dip" href="https://benfizikyapamiyorum.com/ucretsiz/?utm_source=senaryo&utm_medium=pdf#sinif-${G}"><span>Takıldığın konu mu var? Kısa notlar ve kavram kartları <b>${G}. sınıf 2. Yazılı Dosyası</b>’nda, ücretsiz.</span><span style="white-space:nowrap"><b>benfizikyapamiyorum.com/ucretsiz</b></span></a>
<p style="font-size:7.8pt;color:#6b7590;margin-top:8px">Kapsam kaynağı: MEB 2026-2027 ${G}. sınıf fizik konu-soru dağılım tablosu, 1. dönem 2. ortak yazılı, ${k}. senaryo. Sorular Ben Fizik Yapamıyorum için özgün hazırlanmıştır. Bu çalışma resmî sınav sorusu değildir.</p>`;
    const cozBant = (et) => `<div class="b2"><div class="u">SENARYO ${k} · ${et}</div><h2>Adım adım çözümler ve puanlama</h2><p>Kendi çözümünü satır satır karşılaştır. Tam puan: doğru bağıntı, doğru işlem, doğru sonuç ve birim. Bağıntı ve işlem doğru, sonuç yanlışsa o maddenin yarısı. Birim ya da yön eksikse 1 puan düşülür.</p></div>`;
    const kart = (kod) => { const c = NOT[kod]; if (!c) throw new Error('çıktı notu yok: ' + kod); return `<div class="ck"><div class="ckh"><b>FİZ.${kod}</b><h3>${CIKTI[G][kod]}</h3><i>${S[kod]} soru</i></div>
<p class="nasil"><b>Nasıl soru gelir?</b> ${c.n}</p>
<ul class="oz">${c.o.map(x => `<li>${x}</li>`).join('')}</ul>
<div class="mini"><p><b>Mini örnek.</b> ${c.e[0]}</p><p class="mc"><b>Çözüm.</b> ${c.e[1]}</p></div>
<div class="kacir"><b>Puan burada gider</b><ul>${c.p.map(x => `<li>${x}</li>`).join('')}</ul></div></div>`; };
    const html = L.head(BASLIK, R, CSS) + (ZENGIN ? `
<div class="kap"><div class="ust"><span>${G}. SINIF FİZİK · 1. DÖNEM 2. YAZILI · 2026–2027</span><span>@benfizikyapamiyorum</span></div>
<h1>Senaryo ${k}<br><em>Dosyası</em></h1>
<p>MEB konu-soru dağılım tablosundaki ${k}. senaryoya göre hazırlandı. Önce her öğrenme çıktısından nasıl soru geldiğini gör, sonra aynı dağılımda iki ayrı yazılı provası çöz.</p>
<div class="say"><div><b>${kodlar.length}</b><span>öğrenme çıktısı notu</span></div><div><b>2</b><span>yazılı provası</span></div><div><b>${2 * n + kodlar.length}</b><span>soru ve çözümü</span></div></div></div>
<div class="icd"><span><b>1</b> Bu senaryoda ne çıkar?</span><span><b>2</b> Isınma soruları</span><span><b>3</b> İki yazılı provası</span><span><b>4</b> Çözümler ve puanlama</span></div>
${harita}
${L.kutu('sari', 'Önce bunu kontrol et', `Okulunun hangi senaryoyu seçtiğini fizik öğretmenine sor. Okulun başka bir senaryo seçtiyse ${G}. sınıfın beş senaryosunun dosyaları da sitede: <b>benfizikyapamiyorum.com/ucretsiz</b>.`)}
<div class="pn"><div class="et">AÇIK UÇLU SORUDA PUAN NEREDE GİDER?</div><p>Açık uçlu soruda puan yalnızca sonuca verilmez, adım adım verilir. Her maddede şu dördünü yaz:</p>
<ol><li><b>Bağıntı ya da kural.</b> Hangi bilgiyi kullandığını yaz. Yazmazsan sonuç yanlış çıktığında o maddeden puan alamazsın.</li><li><b>İşlem.</b> Sayıları yerine koy, ara adımı göster.</li><li><b>Sonuç ve birim.</b> Birimsiz sonuç eksik sayılır.</li><li><b>Yön ya da gerekçe.</b> Vektörel nicelikte yönü, “nedenini yazınız” denen yerde gerekçeyi yaz.</li></ol></div>
<h2 class="bb"><span>1</span>Bu senaryoda ne çıkar?</h2>
<p class="bba">Senaryo ${k}’deki ${kodlar.length} öğrenme çıktısının her biri için: sorunun nasıl geldiği, bilmen gereken kısa not, bir mini örnek ve en sık puan kaçıran hatalar.</p>
${kodlar.map(kart).join('\n')}
<div class="isn"><h2 class="bb"><span>2</span>Isınma: önce kolay sorular</h2>
<p class="bba">Provalara geçmeden önce her öğrenme çıktısından tek satırlık birer soru. Cevapları çözümler bölümünün başında.</p>
<ol>${isinma(kodlar).map(x => `<li>${x[0]}</li>`).join('')}</ol></div>
<div class="b2"><div class="u">SENARYO ${k} · 1. PROVA</div><h2>1. Prova: ${n} soru, 100 puan, 40 dakika</h2><p>Yazılıdaki gibi çöz: süre tut, notlara bakma. Çözümlere iki provayı da bitirince bak.</p></div>
<div class="ad"><span>Ad Soyad:</span><span>Sınıf / No:</span><span>Puan:</span></div>
${liste.map(soruHTML).join('\n')}
<div class="b2"><div class="u">SENARYO ${k} · 2. PROVA</div><h2>2. Prova: aynı dağılım, yeni sorular</h2><p>1. provada kaçırdığın puanları burada geri al. Soru dağılımı aynı, soruların hepsi farklı. Süre yine 40 dakika.</p></div>
<div class="ad"><span>Ad Soyad:</span><span>Sınıf / No:</span><span>Puan:</span></div>
${listeB.map(soruHTML).join('\n')}
${cozBant('1. PROVA ÇÖZÜMLERİ')}
<div class="isn c"><b>Isınma cevapları.</b> ${isinma(kodlar).map((x, i) => `<span><b>${i + 1}.</b> ${x[1]}</span>`).join(' ')}</div>
${liste.map(cozHTML).join('\n')}
${cozBant('2. PROVA ÇÖZÜMLERİ')}
${listeB.map(cozHTML).join('\n')}
${dip}
</body></html>` : `
<div class="kap"><div class="ust"><span>${G}. SINIF FİZİK · 1. DÖNEM 2. YAZILI · 2026–2027</span><span>@benfizikyapamiyorum</span></div>
<h1>Senaryo ${k}<br><em>Çalışma Soruları</em></h1>
<p>MEB konu-soru dağılım tablosundaki ${k}. senaryoya göre hazırlandı: hangi öğrenme çıktısından kaç soru varsa bu kâğıtta da o kadar soru var.</p>
<div class="say"><div><b>${n}</b><span>açık uçlu soru</span></div><div><b>100</b><span>puan</span></div><div><b>40 dk</b><span>önerilen süre</span></div></div></div>
<div class="ad"><span>Ad Soyad:</span><span>Sınıf / No:</span><span>Puan:</span></div>
${harita}
${L.kutu('sari', 'Önce bunu kontrol et', `Okulunun hangi senaryoyu seçtiğini fizik öğretmenine sor. Okulun başka bir senaryo seçtiyse ${G}. sınıfın beş senaryosunun çalışma soruları da sitede: <b>benfizikyapamiyorum.com/ucretsiz</b>. Soruları yazılıdaki gibi çöz: bağıntıyı, işlemi, birimi ve gerekiyorsa yönü yaz. Çözümlere bütün soruları bitirince bak.`)}
${liste.map(soruHTML).join('\n')}
${cozBant('ÇÖZÜMLER')}
${liste.map(cozHTML).join('\n')}
${dip}
</body></html>`);
    const hp = path.join(out, slug + '.html');
    fs.writeFileSync(hp, html.replace(/font-family="[^"]*"/g, m => /Source Sans/.test(m) ? m : `font-family="Source Sans 3, sans-serif"`));
    await pg.goto('file://' + hp, { waitUntil: 'networkidle' });
    await pg.evaluate('document.fonts.ready');
    const HEAD = `<div style="width:100%;font-family:Arial,sans-serif;font-size:7.4pt;font-weight:700;color:${R.ana};padding:0 14mm;display:flex;justify-content:space-between;letter-spacing:.05em"><span>BEN FİZİK YAPAMIYORUM</span><span>${G}. SINIF · 2. YAZILI · SENARYO ${k} ${ZENGIN ? 'DOSYASI' : 'ÇALIŞMA SORULARI'}</span></div>`;
    const FOOT = `<div style="width:100%;font-family:Arial,sans-serif;font-size:7.2pt;color:#6b7590;padding:0 14mm;display:flex;justify-content:space-between"><span>Ben Fizik Yapamıyorum | Timur Hoca</span><span>benfizikyapamiyorum.com/ucretsiz</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`;
    await pg.pdf({ path: path.join(out, 'on.pdf'), preferCSSPageSize: true, printBackground: true, displayHeaderFooter: true, headerTemplate: HEAD, footerTemplate: FOOT });
    if (k === 1) { fs.writeFileSync(path.join(out, 'promo.html'), await promoHTML({ sinif: G, yazili: true, yaziliNo: 2 }, SITE)); await pg.goto('file://' + path.join(out, 'promo.html'), { waitUntil: 'networkidle' }); await pg.evaluate('document.fonts.ready'); await pg.pdf({ path: path.join(out, 'promo.pdf'), preferCSSPageSize: true, printBackground: true }); }
    const pdf = path.join(out, slug + '.pdf');
    execFileSync('python3', ['-c', `
import sys
from pypdf import PdfWriter, PdfReader
w = PdfWriter()
for f in sys.argv[1:3]:
    for p in PdfReader(f).pages: w.add_page(p)
w.add_metadata({'/Title': sys.argv[4], '/Author': 'Timur Yıldırım · Ben Fizik Yapamıyorum'})
w.compress_identical_objects()
w.write(sys.argv[3])
`, path.join(out, 'on.pdf'), path.join(out, 'promo.pdf'), pdf, BASLIK]);
    const sayfa = parseInt(execFileSync('pdfinfo', [pdf]).toString().match(/Pages:\s+(\d+)/)[1]);
    meta.push({ k, slug, soru: n, zengin: ZENGIN, cikti: kodlar.length, sayfa: sayfa - 1, konular: Object.keys(S).map(kod => CIKTI[G][kod]) });
    console.log('OK', slug, 'soru', n, 'sayfa', sayfa, liste.map(x => x.kod + ':' + x.puan).join(' '));
  }
  if (ZENGIN) Object.keys(BANKB).forEach(kod => { if ((kulB[kod] || 0) !== BANKB[kod].length) console.log('UYARI kullanılmayan B sorusu', kod, kulB[kod] || 0, '/', BANKB[kod].length); });
  Object.keys(BANK).forEach(kod => { if ((kul[kod] || 0) !== BANK[kod].length) console.log('UYARI kullanılmayan soru', kod, kul[kod] || 0, '/', BANK[kod].length); });
  await b.close();
  fs.writeFileSync(path.join(out, 'meta.json'), JSON.stringify({ sinif: G, senaryolar: meta }, null, 1));
  if (ZENGIN) { // site sayfası (araclar/ucretsiz/uret.py) bu dosyayı okur; "yayinda" bayrağı yayın anında elle true yapılır ve korunur
    const mp = path.join(SITE, 'araclar', 'ucretsiz', `senaryo-${G}.json`);
    let yayinda = false; try { yayinda = !!JSON.parse(fs.readFileSync(mp, 'utf8')).yayinda; } catch (e) { }
    fs.writeFileSync(mp, JSON.stringify({ sinif: G, yayinda, senaryolar: meta.map(({ k, slug, soru, cikti, sayfa }) => ({ k, slug, soru, cikti, sayfa })) }, null, 1) + '\n');
  }
})();
