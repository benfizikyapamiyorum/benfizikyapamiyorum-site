// 1. dönem 2. yazılı "Son Gece Kâğıdı": sınıf başına tek A4 sayfa. Formüller, tablolar, tuzaklar.
// Kullanım: node songece.js 9  → out/songece-9/9-sinif-fizik-2-yazili-son-gece.pdf (+ .webp önizleme)
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const L = require('./lib');
const { kare } = L;
const G = parseInt(process.argv[2], 10);
const R = L.RENK[G];
const out = path.join(__dirname, 'out', 'songece-' + G);
fs.mkdirSync(out, { recursive: true });
const C = { m: '#2563eb', t: '#ea580c', y: '#0f766e' };
const t = (bas, sat, cls = '') => `<table class="st ${cls}"><tr>${bas.map(b => `<th>${b}</th>`).join('')}</tr>${sat.map(s => `<tr>${s.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const f = (s) => `<span class="fx">${s}</span>`;

const D = {
  9: {
    kapsam: 'Fizik bilimi · Nicelikler · Vektörler · Temel kuvvetler · Hareket',
    sol: [
      ['Fizik biliminin alt dalları', t(['Alt dal', 'Anahtar kelime'], [['Mekanik', 'kuvvet, hareket, denge'], ['Termodinamik', 'ısı, sıcaklık'], ['Optik', 'ışık, görüntü'], ['Elektromanyetizma', 'elektrik, mıknatıs'], ['Atom fiziği', 'atomun yapısı'], ['Nükleer fizik', 'çekirdek, ışıma'], ['Katıhâl fiziği', 'kristal yapılı katılar'], ['Yüksek enerji ve plazma', 'atom altı parçacıklar']]) +
        '<p class="k"><b>Kurumlar:</b> TÜBİTAK (araştırma), TENMAK (enerji, nükleer), TUA (uzay), ASELSAN (savunma), CERN (parçacık fiziği), NASA ve ESA (uzay).</p>'],
      ['Nicelikler', t(['7 temel nicelik', 'SI birimi'], [['Uzunluk', 'metre (m)'], ['Kütle', 'kilogram (kg)'], ['Zaman', 'saniye (s)'], ['Sıcaklık', 'kelvin (K)'], ['Elektrik akımı', 'amper (A)'], ['Madde miktarı', 'mol (mol)'], ['Işık şiddeti', 'kandela (cd)']]) +
        '<p class="k"><b>Türetilmiş:</b> hız (m/s), kuvvet (N), alan (m²), hacim (m³), yoğunluk (kg/m³). Temel olmayan her nicelik türetilmiştir.</p>' +
        '<p class="k"><b>Skaler</b> (yalnızca büyüklük): kütle, zaman, sıcaklık, yol, sürat, enerji. <b>Vektörel</b> (büyüklük ve yön): kuvvet, ağırlık, konum, yer değiştirme, hız, ivme.</p>'],
    ],
    sag: [
      ['Vektörler', `<div class="iki"><div><p class="k"><b>Aynı yön:</b> topla. ${f('6 N + 4 N = 10 N')}</p><p class="k"><b>Zıt yön:</b> çıkar, büyüğün yönü. ${f('6 N − 4 N = 2 N')}</p><p class="k"><b>−A:</b> aynı büyüklük, zıt yön. <b>2A:</b> aynı yön, iki kat.</p><p class="k"><b>A − B = A + (−B)</b></p><p class="k"><b>Dik iki vektör:</b> dik üçgen. ${f('3-4-5 · 6-8-10 · 5-12-13')}</p></div><div class="sk1">${kare({ cols: 5, rows: 4, s: 30, width: 34, vecs: [{ x: 0.5, y: 0.5, dx: 4, dy: 0, lab: '4', c: C.m, lp: 'd', it: false, size: 16 }, { x: 4.5, y: 0.5, dx: 0, dy: 3, lab: '3', c: C.y, lp: 'r', it: false, size: 16 }, { x: 0.5, y: 0.5, dx: 4, dy: 3, lab: '5', c: C.t, lp: 'u', it: false, size: 16 }] })}<span>Uç uca ekle, bileşkeyi baştan sona çiz.</span></div></div>` +
        '<p class="k"><b>Bileşenlerle toplama:</b> yataylar kendi arasında, düşeyler kendi arasında. Sola ve aşağı gidenler eksi.</p>'],
      ['Doğadaki dört temel kuvvet', t(['Kuvvet', 'Ne yapar?', 'Menzil'], [['Güçlü nükleer', 'çekirdeği bir arada tutar', 'çok kısa'], ['Elektromanyetik', 'yükler arasında; iter ve çeker', 'sonsuz'], ['Zayıf nükleer', 'çekirdek bozunması', 'çok kısa'], ['Kütle çekim', 'kütleler arasında; yalnızca çeker', 'sonsuz']], 'm') +
        '<p class="k"><b>Şiddet sırası</b> tablodaki sıradır: en şiddetlisi güçlü nükleer, en zayıfı kütle çekim. Sürtünme, ip gerilmesi, itme ve çekme <b>elektromanyetik</b> kökenlidir.</p>'],
      ['Hareket', `<p class="k"><b>Konum:</b> referans noktasına göre yer. Referans değişirse konum değişir.</p><p class="k"><b>Yol:</b> izlenen çizginin uzunluğu (skaler). <b>Yer değiştirme:</b> ilk konumdan son konuma ok (vektörel). ${f('Δx = x<sub>son</sub> − x<sub>ilk</sub>')}</p><p class="k">${f('ortalama sürat = yol / süre')} &nbsp; ${f('ortalama hız = yer değiştirme / süre')}</p><p class="k">${f('km/h → m/s: 3,6’ya böl')} &nbsp; ${f('72 km/h = 20 m/s')}</p><p class="k"><b>Hareket türleri:</b> öteleme (çekmece), dönme (çark), titreşim (gitar teli). Yuvarlanan tekerlek: dönme ve öteleme.</p>`],
    ],
    tuzak: ['Ortalama hız sorulur, yol süreye bölünür. Hız için <b>yer değiştirme</b> gerekir.', 'Başladığı yere dönen hareketlide yer değiştirme ve ortalama hız <b>sıfırdır</b>.', 'Bileşkenin büyüklüğü yazılır, <b>yönü unutulur</b>.', 'Dik bileşenler düz toplanır: 3 ile 4’ün bileşkesi 7 değil <b>5</b>’tir.', 'Sıcaklığa °C, hacme litre yazılır. SI: <b>K</b> ve <b>m³</b>.', 'Ağırlık kütle sanılır. Ağırlık <b>kuvvettir</b>, birimi N, türetilmiştir.'],
  },
};
const d = D[G];
if (!d) throw new Error('içerik yok: ' + G);
const CSS = `
@page{size:A4;margin:9mm 10mm 9mm}
html,body{font-size:__PT__pt;line-height:1.4}
.kap{background:linear-gradient(125deg,#141c47 0%,#27307a 48%,${R.ana} 100%);color:#fff;border-radius:12px;padding:11px 16px 10px;display:flex;justify-content:space-between;align-items:flex-end;gap:14px}
.kap .u{font-size:7.2pt;font-weight:800;letter-spacing:.16em;color:#c9d2ff}
.kap h1{font-size:24pt;line-height:1.05;font-weight:800;margin:3px 0 2px}.kap h1 em{font-style:normal;color:#fcd34d}
.kap p{font-size:8.8pt;color:#e4e8ff}.kap .sg{text-align:right;font-size:8pt;color:#dfe4ff;white-space:nowrap}.kap .sg b{display:block;font-size:10pt;color:#fff}
.g{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px;align-items:start}
.b{border:1.4px solid var(--line);border-radius:10px;padding:9px 12px 10px;margin-bottom:8px;break-inside:avoid}
.b h2{font-size:11.6pt;font-weight:800;color:var(--koyu);margin-bottom:4px;display:flex;align-items:center;gap:6px}
.b h2::before{content:"";width:8px;height:8px;border-radius:2px;background:var(--rozet)}
table.st{width:100%;border-collapse:collapse;font-size:.96em;margin:3px 0 5px}
table.st th{background:#1d2b53;color:#fff;text-align:left;padding:3.2px 7px;font-weight:700;font-size:.9em}
table.st td{padding:3.3px 7px;border-bottom:1px solid var(--line)}table.st td:first-child{font-weight:700}table.st.m td:last-child{white-space:nowrap}
p.k{margin:3.6px 0}
.fx{display:inline-block;background:var(--acik);color:var(--koyu);font-weight:800;border-radius:5px;padding:0 6px;white-space:nowrap}
.iki{display:grid;grid-template-columns:1fr 36mm;gap:8px;align-items:center}
.sk1{text-align:center;line-height:1.2}.sk1 span{display:block;font-size:8pt;color:var(--ink2);margin-top:1px}
.tz{border:1.6px solid #c0262d;border-radius:10px;padding:7px 11px 8px;background:#fff8f8}
.tz h2{font-size:11.6pt;font-weight:800;color:#c0262d;margin-bottom:3px}
.tz ol{display:grid;grid-template-columns:1fr 1fr;gap:2px 22px;margin-left:16px}
.son2{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:8px;background:#1d2b53;color:#fff;border-radius:10px;padding:8px 13px;font-size:8.6pt}
.son2 b{color:#fcd34d}.son2 .kt{white-space:nowrap}.son2 .kt span{display:inline-block;border:1px solid rgba(255,255,255,.45);border-radius:6px;padding:1px 8px;margin-left:5px;font-weight:700}
`;
const blok = ([b, h]) => `<div class="b"><h2>${b}</h2>${h}</div>`;
const html = L.head(`${G}. Sınıf Fizik 1. Dönem 2. Yazılı Son Gece Kâğıdı`, R, CSS) + `
<div class="kap"><div><div class="u">${G}. SINIF FİZİK · 1. DÖNEM 2. YAZILI · 2026–2027</div><h1>Son Gece <em>Kâğıdı</em></h1><p>${d.kapsam}</p></div><div class="sg"><b>Tek sayfa</b>Sınavdan önceki akşam bir kez oku.<br>@benfizikyapamiyorum</div></div>
<div class="g"><div>${d.sol.map(blok).join('')}</div><div>${d.sag.map(blok).join('')}</div></div>
<div class="tz"><h2>Sınavda en çok puan kaçıran ${d.tuzak.length} hata</h2><ol>${d.tuzak.map(x => `<li>${x}</li>`).join('')}</ol></div>
<div class="son2"><span>Senaryona göre iki yazılı provası ve çözümleri ücretsiz: <b>benfizikyapamiyorum.com/ucretsiz</b></span><span class="kt">Kâğıdı vermeden bak:<span>birim</span><span>yön</span><span>gerekçe</span></span></div>
</body></html>`;
(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage();
  const slug = `${G}-sinif-fizik-2-yazili-son-gece`;
  const hp = path.join(out, slug + '.html');
  const pdf = path.join(out, slug + '.pdf');
  // Tek sayfaya sığan en büyük yazı boyutunu bul
  let pt = 10.2, sayfa = 9;
  for (; pt >= 8.2 && sayfa !== 1; pt = +(pt - 0.1).toFixed(1)) {
    fs.writeFileSync(hp, html.replace('__PT__', pt).replace(/font-family="[^"]*"/g, m => /Source Sans/.test(m) ? m : `font-family="Source Sans 3, sans-serif"`));
    await pg.goto('file://' + hp, { waitUntil: 'networkidle' });
    await pg.evaluate('document.fonts.ready');
    await pg.pdf({ path: pdf, preferCSSPageSize: true, printBackground: true });
    sayfa = parseInt(execFileSync('pdfinfo', [pdf]).toString().match(/Pages:\s+(\d+)/)[1]);
    if (sayfa === 1) { console.log('yazı boyutu', pt); break; }
  }
  await b.close();
  if (sayfa !== 1) throw new Error('tek sayfaya sığmadı: ' + sayfa + ' sayfa');
  execFileSync('pdftoppm', ['-r', '110', '-png', '-singlefile', pdf, path.join(out, slug)]);
  console.log('OK', slug, sayfa, 'sayfa');
})();
