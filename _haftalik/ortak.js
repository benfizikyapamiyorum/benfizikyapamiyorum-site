// Ortak haftalık Instagram carousel'i: birden fazla sınıfın notlarını tek gönderide toplar.
// Kullanım: node ortak.js <klasör adı> notlar/9-06.js notlar/11-07.js ...
// Her not için: kendi kapağı + "Sıra sende" slaytı. Başta genel kapak, sonda "tamamı sitede" slaytı.
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const S = require('./slides');

(async () => {
  const [ad, ...dosyalar] = process.argv.slice(2);
  const notlar = dosyalar.map(f => {
    const N = require(path.resolve(f));
    N.onizleme = path.join(__dirname, 'out', N.slug, 'p1.png');
    return N;
  });
  const ilk = notlar[notlar.length - 1];
  const genel = { ...ilk };
  // içerik: [N, slayt tanımı, alt bilgi] ; kapaklar ayrı
  const plan = [];
  plan.push(['icerik', genel, {
    pill: 'BU HAFTANIN ÜCRETSİZ NOTLARI',
    h: `Bu hafta <em>${notlar.length} yeni</em> fizik notu`,
    lst: notlar.map(N => `<b>${N.sinif}. sınıf · Not #${N.no}</b><br>${N.konuKisa}`),
    bant: ['Kaydır, sınıfını bul →', 'PDF’ler profildeki linkte'],
  }, 'Bu haftanın notları']);
  notlar.forEach(N => {
    plan.push(['kapak', N]);
    plan.push(['icerik', N, N.slaytlar.find(s => s.pill === 'SIRA SENDE'), `${N.sinif}. sınıf · Not #${N.no}`]);
  });
  const siniflar = [...new Set(notlar.map(N => N.sinif))].join(' ve ');
  plan.push(['icerik', genel, {
    pill: '● ÜCRETSİZ PDF',
    h: 'Notların tamamı <em>sitede</em>',
    lst: ['Her notta özet, 5 sık hata, 2 çözümlü örnek, <b>10 soru ve çözümleri</b>.', 'Mini soruların cevapları PDF’lerin çözüm sayfasında.', '<b>Profildeki linke dokun</b> → benfizikyapamiyorum.com/ucretsiz/pdf → sınıfını seç. Üyelik yok.'],
    bant: ['Takip et, her hafta yeni not', `${siniflar}. sınıf`],
  }, 'Bu haftanın notları']);
  const T = plan.length;
  const list = plan.map(([tur, N, sl, alt], k) => {
    if (tur === 'kapak') return S.kapak(N);
    let h = S.icerik(N, sl, 1, 2); // 1/2: alt bilgide "kaydır" yok
    h = h.replace('<span class="sy">1 / 2</span>', k ? `<span class="sy">${k + 1} / ${T}</span>` : '');
    h = h.replace(`<span>${N.sinif}. sınıf · Not #${N.no}</span>`, `<span>${alt}${k < T - 1 ? ' · kaydır →' : ''}</span>`);
    return h;
  });

  const out = path.join(__dirname, 'instagram', ad);
  fs.mkdirSync(out, { recursive: true });
  const tmp = path.join(__dirname, 'out', 'ortak-' + ad);
  fs.mkdirSync(tmp, { recursive: true });
  const b = await chromium.launch();
  const sp = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  for (let k = 0; k < list.length; k++) {
    const h = path.join(tmp, `s${k}.html`);
    fs.writeFileSync(h, list[k]);
    await sp.goto('file://' + h, { waitUntil: 'networkidle' });
    await sp.evaluate('document.fonts.ready');
    const name = `ortak_slayt_${String(k).padStart(2, '0')}`;
    await sp.screenshot({ path: path.join(tmp, name + '.png') });
    await sp.screenshot({ path: path.join(out, name + '.jpg'), type: 'jpeg', quality: 92 });
    const over = await sp.evaluate(() => { const w = document.querySelector('.w'); return w.scrollHeight > 1351 ? w.scrollHeight : 0; });
    if (over) console.log('UYARI taşma slayt', k, over);
  }
  await b.close();
  console.log('OK', out, list.length, 'slayt');
})();
