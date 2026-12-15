// 1. dönem 2. yazılı dosyası: kavram kartları sayfasındaki kısa notları yazdırılabilir PDF'e çevirir,
// 2. yazılı çözümlü sorularını ekler, haftalık notlara bağlantı verir.
// Kullanım: node dosya.js 9   → out/dosya-9/<slug>.pdf ve .webp
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const QR = require('qrcode');
const L = require('./lib');
const { promoHTML } = require('./promo');

const SITE = path.resolve(__dirname, '..');
const G = parseInt(process.argv[2], 10);
const R = L.RENK[G];
const slug = `${G}-sinif-fizik-2-yazili-dosyasi`;
const out = path.join(__dirname, 'out', 'dosya-' + G);
fs.mkdirSync(out, { recursive: true });

const NOTLAR = {
  9: [[1, 'Nicelikler: temel, türetilmiş, skaler ve vektörel', '9-fizik-notlari-1-nicelikler', 1], [2, 'Vektörler 1: eşit, zıt ve reel sayıyla çarpılmış vektörler', '9-fizik-notlari-2-vektorler-esit-zit-carpma', 2], [4, 'Vektörler 2: uç uca ekleme ve paralelkenar yöntemi', '9-fizik-notlari-4-vektorler-uc-uca-paralelkenar', 2], [5, 'Doğadaki temel kuvvetler', '9-fizik-notlari-5-dogadaki-temel-kuvvetler', 2], [6, 'Hareket kavramları: konum, yer değiştirme ve yol', '9-fizik-notlari-6-konum-yer-degistirme-yol', 2], [3, '1. yazılıya son tekrar', '9-fizik-notlari-3-1-yazili-son-tekrar', 1]],
  10: [[1, 'Sabit hızlı hareket ve grafik okuma', '10-fizik-notlari-1-sabit-hizli-hareket', 1], [3, 'Enerji biçimleri ve dönüşümleri', '10-fizik-notlari-3-enerji-bicimleri', 2], [4, 'Mekanik enerji: korunum problemleri', '10-fizik-notlari-4-mekanik-enerjinin-korunumu', 2], [2, '1. yazılıya son tekrar', '10-fizik-notlari-2-1-yazili-son-tekrar', 1]],
  11: [[1, 'Serbest düşme ve atışlar', '11-fizik-notlari-1-serbest-dusme-ve-atislar', 1], [2, 'Newton’ın hareket yasaları', '11-fizik-notlari-2-newton-hareket-yasalari', 1], [4, 'Serbest cisim diyagramı', '11-fizik-notlari-4-serbest-cisim-diyagrami', 1], [5, 'Statik ve kinetik sürtünme kuvvetleri', '11-fizik-notlari-5-statik-ve-kinetik-surtunme', 2], [6, 'Sürtünme kuvvetinin matematiksel modeli', '11-fizik-notlari-6-surtunme-matematiksel-model', 2], [7, 'Limit hız: hava direnci, paraşüt ve hız-zaman grafiği', '11-fizik-notlari-7-limit-hiz', 2], [8, 'Düzgün çembersel hareket: yörünge ve hız vektörleri', '11-fizik-notlari-8-duzgun-cembersel-hareket', 2], [3, '1. yazılıya son tekrar', '11-fizik-notlari-3-1-yazili-son-tekrar', 1]],
};

const CSS = `
.kap{background:linear-gradient(125deg,#141c47 0%,#27307a 48%,${R.ana} 100%);color:#fff;border-radius:14px;padding:26px 26px 22px;margin-bottom:14px}
.kap .ust{display:flex;justify-content:space-between;font-size:7.8pt;font-weight:800;letter-spacing:.16em;color:#c9d2ff}
.kap .ust span:last-child{letter-spacing:.02em;color:#fff}
.kap h1{font-size:31pt;line-height:1.06;font-weight:800;margin:16px 0 8px}
.kap h1 em{font-style:normal;color:#fcd34d}
.kap p{font-size:11.4pt;color:#e4e8ff;max-width:150mm}
.say{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:18px}
.say div{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.2);border-radius:10px;padding:9px 8px;text-align:center}
.say b{display:block;font-size:19pt;font-weight:800;line-height:1.1}.say span{font-size:8.4pt;color:#dfe4ff}
.plan{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;margin:8px 0 4px}
.plan div{border:1.5px solid var(--line);border-radius:10px;padding:10px 12px;font-size:9.6pt;break-inside:avoid}
.plan b.g{display:block;font-size:7.8pt;letter-spacing:.14em;color:var(--koyu);font-weight:800;margin-bottom:2px}
.plan h4{font-size:11.2pt;font-weight:800;margin-bottom:3px}
table.ic{width:100%;border-collapse:collapse;font-size:10pt;margin:6px 0}
table.ic td{padding:5.5px 6px;border-bottom:1px solid var(--line)}
table.ic td:first-child{width:24px;font-weight:800;color:var(--koyu)}
table.ic td:last-child{text-align:right;font-weight:700;white-space:nowrap;color:var(--ink2)}
table.ic tr.b td{background:var(--acik);font-weight:800;border-bottom:0}
.konu{margin-top:18px}.konu.yeni{break-before:page}.iki{break-inside:avoid}.kh{break-inside:avoid;break-after:avoid}
.kh{background:var(--acik);border-left:5px solid var(--ana);border-radius:10px;padding:10px 14px;margin-bottom:10px}
.kh .u{font-size:7.8pt;font-weight:800;letter-spacing:.14em;color:var(--koyu)}
.kh h2{font-size:18pt;font-weight:800;line-height:1.15;margin:2px 0}
.kh .s{font-size:9.2pt;color:var(--ink2);font-weight:600}
.iki{display:grid;grid-template-columns:1.25fr .75fr;gap:10px;align-items:start}
.kt{border:1.5px solid var(--line);border-radius:10px;padding:9px 12px;break-inside:avoid}
.kt h3{font-size:8pt;letter-spacing:.14em;text-transform:uppercase;font-weight:800;color:var(--koyu);margin-bottom:3px}
.kt.dk{background:#fff7e0;border-color:#edd28a}.kt.dk h3{color:#9a6a06}
.kt.or{border-color:var(--rozet);margin-top:9px}
.kt ul,.kt ol{margin:2px 0 2px 15px}.kt li{margin:2.5px 0}
.sek{display:flex;gap:10px;justify-content:center;align-items:flex-end;margin:9px 0 2px;break-inside:avoid}
.sek figure{flex:1;text-align:center;max-width:120mm}.sek figure.genis{flex:1.5}
.sek svg{width:100%;height:auto;max-height:58mm;overflow:visible}.sek figure{padding:0 6mm}
.sek figcaption{font-size:8.6pt;color:#5b6684;margin-top:2px}
h3.ab{font-size:11.4pt;font-weight:800;margin:11px 0 2px;break-after:avoid}
p.ip{font-size:8.8pt;color:var(--ink2);margin:0 0 4px}
table.kk{width:100%;border-collapse:collapse;font-size:9.5pt}
table.kk tr{break-inside:avoid}
table.kk td{padding:5px 8px;border-bottom:1px solid var(--line);vertical-align:top}
table.kk td:first-child{width:20px;font-weight:800;color:var(--koyu)}
table.kk td:nth-child(2){width:52%;font-weight:600}
table.kk td:nth-child(3){background:#f4f6fa}
table.kk th{background:#1d2b53;color:#fff;text-align:left;padding:4.5px 8px;font-size:8.6pt;font-weight:700}
.dn{border:1.5px dashed var(--rozet);border-radius:10px;padding:8px 12px;margin:5px 0;font-size:9.6pt;break-inside:avoid}
.dn .c{margin-top:3px;color:var(--ink2);font-size:9pt}.dn .c b{color:#14804a}
.ek{break-inside:avoid;margin-top:12px}
table.nt{width:100%;border-collapse:collapse;font-size:9.8pt;margin:6px 0}
table.nt td{padding:6px 8px;border-bottom:1px solid var(--line)}
table.nt td:first-child{width:52px;font-weight:800;color:var(--koyu);white-space:nowrap}
table.nt a{color:var(--ana);font-weight:700;text-decoration:none;white-space:nowrap}
table.nt tr.h td{background:var(--acik);font-weight:800;font-size:8.4pt;letter-spacing:.1em;color:var(--koyu);border-bottom:0}
.sek.tek figure{max-width:128mm}.sek.tek svg{max-height:84mm}
.b2{break-before:page;background:linear-gradient(125deg,#141c47 0%,#27307a 55%,${R.ana} 100%);color:#fff;border-radius:12px;padding:14px 18px;margin-bottom:10px}
.b2 .u{font-size:7.8pt;font-weight:800;letter-spacing:.16em;color:#c9d2ff}.b2 h2{font-size:19pt;font-weight:800;margin:3px 0}.b2 p{color:#e4e8ff;font-size:9.8pt}
.sq{border:1.5px solid var(--line);border-radius:11px;padding:10px 14px;margin:10px 0;break-inside:avoid}
.sq .h{display:flex;align-items:baseline;gap:10px;border-bottom:1px solid var(--line);padding-bottom:5px;margin-bottom:5px}
.sq .h b.n{font-size:8pt;letter-spacing:.14em;color:var(--koyu);font-weight:800;white-space:nowrap}
.sq .h h3{font-size:12.4pt;font-weight:800;flex:1}.sq .h i{font-style:normal;font-weight:800;font-size:9pt;background:var(--acik);color:var(--koyu);border-radius:6px;padding:2px 8px;white-space:nowrap}
.sq.c{background:#f7f9fc}.sq .rb{margin-top:5px;font-size:8.8pt;color:var(--ink2);border-top:1px dashed var(--line);padding-top:4px}
.qrk{display:grid;grid-template-columns:30mm 1fr;gap:14px;align-items:center;border:1.5px solid var(--ana);border-radius:12px;padding:11px 14px;margin-top:12px;break-inside:avoid}
.qrk svg{width:30mm;height:30mm}
.qrk h4{font-size:12pt;font-weight:800;margin-bottom:3px}
a{color:inherit}
`;

const HEAD = `<div style="width:100%;font-family:Arial,sans-serif;font-size:7.4pt;font-weight:700;color:${R.ana};padding:0 14mm;display:flex;justify-content:space-between;letter-spacing:.05em"><span>BEN FİZİK YAPAMIYORUM</span><span>${G}. SINIF · 1. DÖNEM 2. YAZILI DOSYASI</span></div>`;
const FOOT = `<div style="width:100%;font-family:Arial,sans-serif;font-size:7.2pt;color:#6b7590;padding:0 14mm;display:flex;justify-content:space-between"><span>Ben Fizik Yapamıyorum | Timur Hoca</span><span>benfizikyapamiyorum.com/ucretsiz</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`;

(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage();
  await pg.goto('file://' + path.join(SITE, `${G}-sinif-fizik-2-yazili-kavram-kartlari.html`), { waitUntil: 'domcontentloaded' });
  const D = await pg.evaluate(() => {
    const H = el => el ? el.innerHTML : '';
    const konular = [...document.querySelectorAll('section.kk-konu:not(.kk-ek)')].map(s => {
      const kutular = [...s.querySelectorAll('.kk-iki > .kk-kutu')];
      kutular.forEach(k => k.querySelectorAll('.kk-video').forEach(v => v.remove()));
      const govde = k => { const c = k.cloneNode(true); const h = c.querySelector('h3'); if (h) h.remove(); return c.innerHTML; };
      const orn = s.querySelector('.kk-ornek');
      return {
        ust: s.querySelector('.kk-ust') ? s.querySelector('.kk-ust').textContent : '',
        baslik: s.querySelector('h2').textContent,
        sik: s.querySelector('.kk-sik') ? s.querySelector('.kk-sik').textContent : '',
        not: kutular[0] ? govde(kutular[0]) : '', dikkat: kutular[1] ? govde(kutular[1]) : '',
        sekiller: [...s.querySelectorAll('.kk-sekiller figure')].map(f => ({ genis: f.classList.contains('genis'), svg: f.querySelector('svg').outerHTML, alt: f.querySelector('figcaption') ? f.querySelector('figcaption').innerHTML : '' })),
        ornek: orn ? govde(orn) : '',
        kartlar: [...s.querySelectorAll('.kk-kart')].map(k => [H(k.querySelector('.kk-on')), H(k.querySelector('.kk-arka'))]),
        dene: [...s.querySelectorAll('.kk-dene details')].map(d => [H(d.querySelector('summary')), H(d.querySelector('p'))]),
      };
    });
    const ek = document.querySelector('section.kk-ek');
    return { konular, ek: ek ? { baslik: ek.querySelector('h2').textContent, sik: ek.querySelector('.kk-sik').textContent, ul: ek.querySelector('ul').outerHTML } : null };
  });
  await pg.goto('file://' + path.join(SITE, `${G}-sinif-fizik-1-donem-2-yazili-sorulari.html`), { waitUntil: 'domcontentloaded' });
  const Q = await pg.evaluate(() => ({
    sorular: [...document.querySelectorAll('article.yz-q')].map(a => {
      const sol = a.querySelector('details.yz-sol').cloneNode(true); sol.querySelector('summary').remove();
      const rub = sol.querySelector('.yz-rubric'); const puan = rub ? rub.innerHTML : ''; if (rub) rub.remove();
      const govde = [...a.children].filter(c => !c.matches('header,details')).map(c => c.matches('figure') ? `<div class="sek tek"><figure>${c.querySelector('svg').outerHTML}<figcaption>${c.querySelector('figcaption') ? c.querySelector('figcaption').innerHTML : ''}</figcaption></figure></div>` : c.outerHTML).join('');
      return { baslik: a.querySelector('h3').textContent, puan: a.querySelector('.yz-q-pts').textContent, govde, cozum: sol.innerHTML, rubrik: puan };
    }),
    hatalar: [...document.querySelectorAll('.yz-traps li')].map(l => l.innerHTML),
  }));
  if (Q.sorular.length !== 4 || !Q.hatalar.length) throw new Error('soru sayfası okunamadı');
  const fix = s => s.replace(/font-family="[^"]*"/g, `font-family="Source Sans 3, sans-serif"`);
  const nK = D.konular.length, nKart = D.konular.reduce((a, k) => a + k.kartlar.length, 0), nDene = D.konular.reduce((a, k) => a + k.dene.length, 0);
  const utm = '?utm_source=yazili_dosyasi&utm_medium=pdf';
  const qr = await QR.toString(`https://benfizikyapamiyorum.com/ucretsiz/${utm}#sinif-${G}`, { type: 'svg', margin: 0, color: { dark: '#1d2b53', light: '#ffffff' } });

  const konuHTML = (k, i) => `<section class="konu${i === 0 ? ' yeni' : ''}"><div class="kh"><div class="u">KONU ${i + 1} / ${nK}${k.ust ? ' · ' + k.ust : ''}</div><h2>${k.baslik}</h2><div class="s">${k.sik}</div></div>
<div class="iki"><div class="kt"><h3>Kısa not</h3>${k.not}</div><div class="kt dk"><h3>Sınavda dikkat</h3>${k.dikkat}</div></div>
${k.sekiller.length ? `<div class="sek">${k.sekiller.map(f => `<figure class="${f.genis ? 'genis' : ''}">${fix(f.svg)}<figcaption>${f.alt}</figcaption></figure>`).join('')}</div>` : ''}
${k.ornek ? `<div class="kt or"><h3>Çözümlü örnek</h3>${k.ornek}</div>` : ''}
<div style="break-inside:avoid"><h3 class="ab">Kavram kartları</h3><p class="ip">Sağ sütunu elinle kapat, cevabı içinden söyle, sonra kontrol et.</p>
<table class="kk"><tr><th></th><th>Soru</th><th>Cevap</th></tr>${k.kartlar.slice(0, 2).map((c, j) => `<tr><td>${j + 1}</td><td>${c[0]}</td><td>${c[1]}</td></tr>`).join('')}</table></div>
<table class="kk">${k.kartlar.slice(2).map((c, j) => `<tr><td>${j + 3}</td><td>${c[0]}</td><td>${c[1]}</td></tr>`).join('')}</table>
${k.dene.length ? `${k.dene.map((d, j) => (j ? "" : `<div style="break-inside:avoid"><h3 class="ab">Kendini dene</h3>`) + `<div class="dn"><b>${d[0]}</b><div class="c"><b>Çözüm:</b> ${d[1]}</div></div>` + (j ? "" : "</div>")).join('')}` : ''}</section>`;

  const notSatir = n => `<tr><td>Not #${n[0]}</td><td>${n[1]}</td><td style="text-align:right"><a href="https://benfizikyapamiyorum.com/notlar/${n[2]}.pdf">PDF’i aç →</a></td></tr>`;
  const N1 = NOTLAR[G].filter(n => n[3] === 2), N0 = NOTLAR[G].filter(n => n[3] === 1);

  const build = (P) => L.head(`${G}. Sınıf Fizik 1. Dönem 2. Yazılı Dosyası`, R, CSS) + `
<div class="kap"><div class="ust"><span>${G}. SINIF FİZİK · MAARİF MODELİ · 2026–2027</span><span>@benfizikyapamiyorum</span></div>
<h1>1. Dönem<br><em>2. Yazılı Dosyası</em></h1>
<p>Dönem boyunca işlenen ve 2. yazılıda lazım olacak her şey tek dosyada: kısa notlar, sınavda dikkat edilecekler, şekiller, kavram kartları ve adım adım çözülmüş yazılı soruları.</p>
<div class="say"><div><b>${nK}</b><span>konu özeti</span></div><div><b>${nKart}</b><span>kavram kartı</span></div><div><b>${nDene + 4}</b><span>çözümlü soru</span></div><div><b>${P.toplam}</b><span>sayfa</span></div></div></div>
<h2 class="b"><span class="n">1</span>Bu dosyayla nasıl çalışılır?</h2>
<div class="plan"><div><b class="g">1. ADIM</b><h4>Oku</h4>Her konunun kısa notunu ve “Sınavda dikkat” kutusunu oku. Şekle bakarak notu kendi cümlenle tekrar et.</div><div><b class="g">2. ADIM</b><h4>Yokla</h4>Kavram kartlarında cevap sütununu kapat. Cevabı söyle, sonra aç. Takıldığın kartı işaretle.</div><div><b class="g">3. ADIM</b><h4>Yaz</h4>Bölüm 2’deki yazılı sorularını kâğıda çöz. Bağıntıyı, işlemi, birimi ve yönü yaz, sonra çözümle karşılaştır.</div></div>
<h2 class="b"><span class="n">2</span>İçindekiler</h2>
<table class="ic"><tr class="b"><td></td><td>Bölüm 1 · Kısa notlar ve kavram kartları</td><td>sayfa</td></tr>
${D.konular.map((k, i) => `<tr><td>${i + 1}</td><td>${k.baslik}</td><td>${P.konu[i]}</td></tr>`).join('')}
${D.ek ? `<tr><td>+</td><td>${D.ek.baslik}: 1. yazılı konuları</td><td>${P.ek}</td></tr>` : ''}
<tr><td>↗</td><td>Derinleşmek için: dönemin haftalık notları</td><td>${P.notlar}</td></tr>
<tr class="b"><td></td><td>Bölüm 2 · Yazılı provası ve çözümler</td><td></td></tr>
<tr><td>✎</td><td>Yazılı provası: 4 açık uçlu soru, 100 puan</td><td>${P.soru}</td></tr><tr><td>✓</td><td>Çözümler, puanlama ve puan kaybettiren hatalar</td><td>${P.cozum}</td></tr></table>
${L.kutu('sari', 'Önce bunu öğren', 'MEB her yazılı için birkaç konu-soru dağılım senaryosu yayımlar. Hangi konudan kaç soru geleceği okulunun seçtiği senaryoya göre değişir. Senaryoyu fizik öğretmenine sor. Bu dosya senaryoların tamamındaki konuları kapsar.')}
${D.konular.map(konuHTML).join('\n')}
<section class="konu" id="son">
${D.ek ? `<div id="ekb" class="kh"><div class="u">EK</div><h2>${D.ek.baslik}</h2><div class="s">${D.ek.sik}</div></div><div class="kt">${D.ek.ul}</div>` : ''}
<div class="kt dk" style="margin-top:12px;break-inside:avoid"><h3>Yazılıda puan kaybettiren hatalar</h3><ul>${Q.hatalar.map(h => `<li>${h}</li>`).join('')}</ul></div>
<div id="notb" class="ek"><h2 class="b"><span class="n">↗</span>Derinleşmek için: dönemin haftalık notları</h2>
<p>Her notta konu özeti, sık yapılan 5 hata, 2 çözümlü örnek, 10 soru ve çözümleri var. Bağlantıya dokun, PDF açılır. Hepsi ücretsiz.</p>
<table class="nt"><tr class="h"><td colspan="3">2. YAZILI KONULARI</td></tr>${N1.map(notSatir).join('')}<tr class="h"><td colspan="3">DÖNEMİN BAŞI (1. YAZILI KONULARI)</td></tr>${N0.map(notSatir).join('')}</table>
<a class="qrk" href="https://benfizikyapamiyorum.com/ucretsiz/${utm}#sinif-${G}" style="text-decoration:none">${qr}<div><h4>Bütün ücretsiz notlar tek sayfada</h4>Yeni haftalık notlar, kavram kartlarının dokunmalı sürümü, MEB senaryoları ve yazılı provası: <b>benfizikyapamiyorum.com/ucretsiz</b><br>QR’ı okut ya da dokun.</div></a></div>
</section>
<div class="b2"><div class="u">BÖLÜM 2 · YAZILI PROVASI</div><h2>4 açık uçlu soru, 100 puan</h2><p>Yazılıdaki gibi çalış: her soruyu önce kâğıda çöz. Bağıntıyı, işlemi, birimi ve gerekiyorsa yönü yaz. Çözümlere bütün soruları bitirince bak.</p></div>
${Q.sorular.map((q, i) => `<div class="sq"><div class="h"><b class="n">SORU ${i + 1}</b><h3>${q.baslik}</h3><i>${q.puan}</i></div>${fix(q.govde)}</div>`).join('')}
<div class="b2"><div class="u">BÖLÜM 2 · ÇÖZÜMLER</div><h2>Adım adım çözümler ve puanlama</h2><p>Kendi çözümünü satır satır karşılaştır. Puanlamaya bakarak kaç puan alacağını hesapla.</p></div>
${Q.sorular.map((q, i) => `<div class="sq c"><div class="h"><b class="n">ÇÖZÜM ${i + 1}</b><h3>${q.baslik}</h3><i>${q.puan}</i></div>${q.cozum}${q.rubrik ? `<div class="rb">${q.rubrik}</div>` : ''}</div>`).join('')}
</body></html>`;

  const render = async (P) => {
    fs.writeFileSync(path.join(out, 'on.html'), build(P));
    await pg.goto('file://' + path.join(out, 'on.html'), { waitUntil: 'networkidle' });
    await pg.evaluate('document.fonts.ready');
    await pg.pdf({ path: path.join(out, 'on.pdf'), preferCSSPageSize: true, printBackground: true, displayHeaderFooter: true, headerTemplate: HEAD, footerTemplate: FOOT });
    const n = parseInt(execFileSync('pdfinfo', [path.join(out, 'on.pdf')]).toString().match(/Pages:\s+(\d+)/)[1]);
    // konu başlıklarının sayfa numarası: pdftotext ile sayfa sayfa ara
    const sayfalar = []; for (let i = 1; i <= n; i++) sayfalar.push(execFileSync('pdftotext', ['-f', String(i), '-l', String(i), '-layout', path.join(out, 'on.pdf'), '-']).toString());
    const bul = (t, bas = 1) => { for (let i = bas; i < n; i++) if (sayfalar[i].includes(t)) return i + 1; return 0; };
    const konu = D.konular.map((k, i) => bul(`KONU ${i + 1} / ${nK}`));
    return { n, konu, ek: bul('EK\n') || n, notlar: bul('Derinleşmek için: dönemin haftalık notları', 1), soru: bul('4 açık uçlu soru, 100 puan'), cozum: bul('Adım adım çözümler ve puanlama') };
  };
  let P = { toplam: '00', konu: D.konular.map(() => '0'), ek: '0', notlar: '0', soru: '0', cozum: '0' };
  let r = await render(P);
  for (let i = 0; i < 2; i++) { P = { toplam: r.n, konu: r.konu, ek: r.notlar, notlar: r.notlar, soru: r.soru, cozum: r.cozum }; r = await render(P); }
  if (r.konu.includes(0) || !r.notlar || !r.soru || !r.cozum) throw new Error('sayfa bulunamadı ' + JSON.stringify(r));

  fs.writeFileSync(path.join(out, 'promo.html'), await promoHTML({ sinif: G, yazili: true, yaziliNo: 2 }, SITE));
  await pg.goto('file://' + path.join(out, 'promo.html'), { waitUntil: 'networkidle' });
  await pg.evaluate('document.fonts.ready');
  await pg.pdf({ path: path.join(out, 'promo.pdf'), preferCSSPageSize: true, printBackground: true });
  await b.close();

  const pdf = path.join(out, slug + '.pdf');
  execFileSync('python3', ['-c', `
import sys, json
from pypdf import PdfWriter, PdfReader
w = PdfWriter(); n = 0
marks = json.loads(sys.argv[4])
for f in sys.argv[1:3]:
    for p in PdfReader(f).pages: w.add_page(p)
for t, s in marks: w.add_outline_item(t, s - 1)
w.add_metadata({'/Title': sys.argv[5], '/Author': 'Timur Yıldırım · Ben Fizik Yapamıyorum'})
w.compress_identical_objects()
w.write(sys.argv[3])
`, path.join(out, 'on.pdf'), path.join(out, 'promo.pdf'), pdf,
    JSON.stringify([['Nasıl çalışılır, içindekiler', 1], ...D.konular.map((k, i) => [k.baslik, r.konu[i]]), ['Haftalık notlar', r.notlar], ['Yazılı provası', r.soru], ['Çözümler ve puanlama', r.cozum]]),
    `${G}. Sınıf Fizik 1. Dönem 2. Yazılı Dosyası`]);
  execFileSync('pdftoppm', ['-r', '136', '-png', '-f', '1', '-l', '1', '-singlefile', pdf, path.join(out, 'p1')]);
  execFileSync('python3', ['-c', `
from PIL import Image
im=Image.open('${path.join(out, 'p1.png')}'); w=im.width
im.crop((0,int(w*0.04),w,int(w*0.04)+int(w*347/560))).resize((560,347),Image.LANCZOS).save('${path.join(out, slug + '.webp')}','WEBP',quality=86)
`]);
  const toplam = r.n + 1;
  fs.writeFileSync(path.join(out, 'meta.json'), JSON.stringify({ sinif: G, slug, sayfa: toplam - 1, konu: nK, kart: nKart, cozumlu: nDene + 4, konular: D.konular.map(k => k.baslik) }, null, 1));
  console.log('OK', pdf, 'sayfa', toplam, JSON.stringify(r));
})();
