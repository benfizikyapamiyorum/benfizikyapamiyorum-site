// Notun son sayfası: ürün tanıtımı (başlık/altbilgi yok, kendi bandı var)
const path = require('path');
const QR = require('qrcode');
const { head, RENK } = require('./lib');

// Ürün bilgileri sınıfa göre. Görseller site deposundan (SITE env ya da ../benfizikyapamiyorum-site).
const URUN = {
  9: { ad: 'Yapabilirim 9', ek: 'da', sayfa: '9-sinif-fizik-paketi.html', fiyat: '₺599', konu: 21, soru: 510, kart: 157, gorsel: ['img/fizik9/set.webp', 'img/fizik9/pdf-set.webp'] },
  10: { ad: 'Yapabilirim 10', ek: 'da', sayfa: '10-sinif-fizik-paketi.html', fiyat: '₺599', konu: 20, soru: 576, kart: 155, gorsel: ['img/fizik10/set.webp', 'img/fizik10/pdf-set.webp'] },
  11: { ad: 'Yapabilirim 11', ek: 'de', sayfa: '11-sinif-fizik-paketi.html', fiyat: '₺599', konu: 18, soru: 504, kart: 126, gorsel: ['img/fizik11/set.webp', 'img/fizik11/pdf-set.webp'] },
};

// WhatsApp kanalı şeridi: her notun son sayfasının en altında, küçük QR ile.
const KANAL = 'https://whatsapp.com/channel/0029Vb9d2s40wajrtEwstL2q';
const KANAL_CSS = `
.kanal{display:flex;align-items:center;gap:12px;background:#214e41;color:#fff;border-radius:10px;padding:9px 14px;margin-top:8px;text-decoration:none}
.kanal svg{width:19mm;height:19mm;flex:0 0 19mm;background:#fff;padding:1.5mm;border-radius:6px}
.kanal b{display:block;font-size:10.6pt;font-weight:800;color:#fff}.kanal span{display:block;font-size:8.6pt;color:#d6e5dd;line-height:1.35;margin-top:2px}
.kanal i{font-style:normal;margin-left:auto;background:#e9be64;color:#203d35;font-weight:800;font-size:9pt;padding:6px 10px;border-radius:7px;white-space:nowrap}`;
async function kanalSerit() {
  const qr = await QR.toString(KANAL, { type: 'svg', margin: 0, color: { dark: '#203d35', light: '#ffffff' } });
  return `<a class="kanal" href="${KANAL}">${qr}<div><b>Yeni notlar önce WhatsApp kanalında</b><span>Haftalık notlar, yazılı provaları ve yazılı öncesi son tekrarlar kanala düşer. QR’ı okut, kanala katıl. Numaran kimseye görünmez.</span></div><i>Kanala katıl</i></a>`;
}

async function promoHTML(N, site) {
  if (N.yazili) return yaziliPromo(N, site);
  const R = RENK[N.sinif], U = URUN[N.sinif];
  const url = 'benfizikyapamiyorum.com/' + U.sayfa;
  const qr = await QR.toString('https://' + url, { type: 'svg', margin: 0, color: { dark: '#1d2b53', light: '#ffffff' } });
  const img = p => 'file://' + path.join(site, p);
  const extra = `
@page{size:A4;margin:12mm}
.pb{display:flex;justify-content:space-between;font-size:7.6pt;font-weight:800;letter-spacing:.06em;color:var(--ana);margin-bottom:6px}
.ph{background:linear-gradient(115deg,#1b2557 0%,#2b3480 45%,#5b3cc4 100%);color:#fff;border-radius:12px;padding:16px 20px}
.ph .e{font-size:7.6pt;font-weight:800;letter-spacing:.16em;color:#c9d2ff}
.ph h1{font-size:21pt;font-weight:800;margin:6px 0 4px;line-height:1.15}.ph p{color:#dfe4ff;font-size:10pt}
.gr{display:grid;grid-template-columns:1.1fr .9fr;gap:12px;margin-top:12px}
.kt{border:1.5px solid var(--line);border-radius:12px;padding:12px 14px}
.kt h3{font-size:13pt;font-weight:800;margin:8px 0 6px}
.kt ul{margin:4px 0 8px 16px;font-size:9.6pt}.kt li{margin:2px 0}
.fy{display:flex;align-items:center;gap:10px;margin-top:8px}.fy b{font-size:24pt;color:var(--ana);font-weight:800}.fy span{font-size:8.6pt;color:var(--ink2);line-height:1.3}
.gs{display:flex;gap:10px;justify-content:center;align-items:flex-start}
.gs img{border-radius:10px;box-shadow:0 6px 18px rgba(29,43,83,.18);border:1px solid #e2e8f0}
.st{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px}
.st div{background:var(--acik);border-radius:9px;padding:8px;text-align:center}.st b{display:block;font-size:15pt;color:var(--koyu);font-weight:800}.st span{font-size:8.2pt;color:var(--ink2)}
.alt3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-top:12px}
.alt3>div,.alt3>a{border:1.5px solid var(--line);border-radius:12px;padding:11px 13px;font-size:9.2pt}
.alt3 h4{font-size:10.4pt;font-weight:800;margin-bottom:4px}
.qr{text-align:center;border-color:var(--ana)!important}.qr svg{width:30mm;height:30mm}.qr p{font-size:8.4pt;font-weight:700;margin-top:4px}
.kod{display:inline-block;border:2px dashed var(--ana);color:var(--koyu);font-weight:800;font-size:13pt;letter-spacing:.08em;padding:3px 10px;border-radius:7px;margin-top:6px}
.bant{display:flex;justify-content:space-between;background:#1d2b53;color:#fff;border-radius:10px;padding:10px 14px;margin-top:12px;font-size:8.8pt}.bant b{color:#fcd34d}`+KANAL_CSS;
  return head(`${U.ad} tanıtım`, R, extra) + `
<div class="pb"><span>BEN FİZİK YAPAMIYORUM</span><span>BU NOTUN DEVAMI</span></div>
<div class="ph"><div class="e">ÇALIŞMAYA DEVAM · ${N.sinif}. SINIF</div><h1>Okudun. Şimdi kendini dene.</h1><p>${N.promoKonu || N.konuKisa} ve ${N.sinif}. sınıfın bütün konuları ${U.ad}'${U.ek}: konu notu, yeni nesil sorular, yanlışının nedenini söyleyen çözümler.</p></div>
<div class="gr">
 <div class="kt"><div class="gs"><img src="${img(U.gorsel[0])}" style="height:104mm"><img src="${img(U.gorsel[1])}" style="height:104mm;margin-top:14mm"></div></div>
 <div class="kt"><h3>${U.ad}</h3>
  <ul><li>Her konuda kısa konu notu ve kavram kartları</li><li>Sınavdaki gibi şekilli sorular, adım adım çözümler</li><li>Yanlış cevapta “neden yanlış?” açıklaması</li><li>Telefon, tablet ve yazdırılabilir PDF</li><li>Her konunun notu ve ilk 4 sorusu ücretsiz</li></ul>
  <div class="st"><div><b>${U.konu}</b><span>konu</span></div><div><b>${U.soru}</b><span>soru</span></div><div><b>${U.kart}</b><span>kavram kartı</span></div></div>
  <div class="fy"><b>${U.fiyat}</b><span>Tek ödeme, yıl boyu kullanım.<br>Ücretsiz sürümle önce dene.</span></div></div>
</div>
<div class="alt3">
 <a class="qr" href="https://${url}?utm_source=haftalik_not&utm_medium=pdf" style="color:inherit;text-decoration:none;display:block">${qr}<p>Okut ya da dokun:<br>${url.replace('.html', '')}</p></a>
 <a href="https://benfizikyapamiyorum.com/yazili-3-gun-kala.html?utm_source=haftalik_not&utm_medium=pdf#sinif-sec" style="color:inherit;text-decoration:none;display:block"><h4>Yazılıya 3 gün kala</h4>Yazılıdan önceki 3 gün için hazır plan: konuyu topla, çözerek öğren, son gün prova et. <b>Yazılıya 3 Gün Kala ${N.sinif}</b> kitapçığı sitede →</a>
 <div><h4>Bu PDF’yi okuyanlara %10</h4>${U.ad} ve Yazılıya 3 Gün Kala’da Shopier ödeme adımında yaz:<br><span class="kod">NOTLAR10</span></div>
</div>
<a class="bant" href="https://benfizikyapamiyorum.com/ucretsiz/pdf?utm_source=haftalik_not&utm_medium=pdf" style="text-decoration:none"><span>Her hafta yeni ücretsiz not: <b>Pazartesi 9 · Çarşamba 10 · Cuma 11. sınıf</b></span><span>benfizikyapamiyorum.com · @benfizikyapamiyorum</span></a>
${await kanalSerit()}
</body></html>`;
}

// Yazılı haftası notları için son sayfa: Yazılıya 3 Gün Kala öne çıkar
async function yaziliPromo(N, site) {
  const R = RENK[N.sinif];
  const url = 'benfizikyapamiyorum.com/yazili-3-gun-kala.html';
  const utm = '?utm_source=haftalik_not&utm_medium=pdf';
  const qr = await QR.toString('https://' + url + utm + '#sinif-sec', { type: 'svg', margin: 0, color: { dark: '#1d2b53', light: '#ffffff' } });
  const img = p => 'file://' + path.join(site, p);
  const k = N.yaziliNo || 1;
  const extra = `
@page{size:A4;margin:12mm}
.pb{display:flex;justify-content:space-between;font-size:7.6pt;font-weight:800;letter-spacing:.06em;color:var(--ana);margin-bottom:6px}
.ph{background:linear-gradient(115deg,#1b2557 0%,#2b3480 45%,#5b3cc4 100%);color:#fff;border-radius:12px;padding:16px 20px}
.ph .e{font-size:7.6pt;font-weight:800;letter-spacing:.16em;color:#c9d2ff}
.ph h1{font-size:21pt;font-weight:800;margin:6px 0 4px;line-height:1.15}.ph p{color:#dfe4ff;font-size:10pt}
.gr{display:grid;grid-template-columns:.95fr 1.05fr;gap:12px;margin-top:12px}
.kt{border:1.5px solid var(--line);border-radius:12px;padding:12px 14px}
.kt h3{font-size:13pt;font-weight:800;margin:4px 0 6px}
.gun{display:grid;grid-template-columns:30px 1fr;gap:8px;margin:7px 0;font-size:9.6pt}.gun b.n{display:grid;place-items:center;width:26px;height:26px;border-radius:7px;background:var(--rozet);color:#fff}
.fy{display:flex;gap:10px;margin-top:10px}.fy div{flex:1;background:var(--acik);border-radius:10px;padding:8px 10px;text-align:center}.fy b{display:block;font-size:18pt;color:var(--koyu);font-weight:800}.fy span{font-size:8.4pt;color:var(--ink2)}
.gs{display:flex;gap:10px;justify-content:center}.gs img{border-radius:8px;box-shadow:0 6px 18px rgba(29,43,83,.18);border:1px solid #e2e8f0;height:92mm}
.alt3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-top:12px}
.alt3>div,.alt3>a{border:1.5px solid var(--line);border-radius:12px;padding:11px 13px;font-size:9.2pt;color:inherit;text-decoration:none;display:block}
.alt3 h4{font-size:10.4pt;font-weight:800;margin-bottom:4px}
.qr{text-align:center;border-color:var(--ana)!important}.qr svg{width:30mm;height:30mm}.qr p{font-size:8.4pt;font-weight:700;margin-top:4px}
.kod{display:inline-block;border:2px dashed var(--ana);color:var(--koyu);font-weight:800;font-size:13pt;letter-spacing:.08em;padding:3px 10px;border-radius:7px;margin-top:6px}
.bant{display:flex;justify-content:space-between;background:#1d2b53;color:#fff;border-radius:10px;padding:10px 14px;margin-top:12px;font-size:8.8pt;text-decoration:none}.bant b{color:#fcd34d}`+KANAL_CSS;
  return head('Yazılıya 3 Gün Kala tanıtım', R, extra) + `
<div class="pb"><span>BEN FİZİK YAPAMIYORUM</span><span>YAZILI HAFTASI</span></div>
<div class="ph"><div class="e">YAZILIYA HAZIRLIK · ${N.sinif}. SINIF</div><h1>Yazılıya 3 gün mü kaldı? Plan hazır.</h1><p>Bu not son tekrar içindi. Yazılıya 3 Gün Kala ${N.sinif} kitapçığı seni üç günde sınava hazır eder: konuyu topla, çözerek öğren, son gün prova et.</p></div>
<div class="gr">
 <div class="kt"><div class="gs"><img src="${img(`img/yazili3gun/kapak-${N.sinif}-${k}.webp`)}"></div></div>
 <div class="kt"><h3>Yazılıya 3 Gün Kala · ${N.sinif}. sınıf</h3>
  <div class="gun"><b class="n">1</b><div><b>Topla:</b> yazılının bütün konuları kısa özet ve kavram haritasıyla.</div></div>
  <div class="gun"><b class="n">2</b><div><b>Çözerek öğren:</b> MEB yazılı biçiminde açık uçlu sorular, adım adım çözüm.</div></div>
  <div class="gun"><b class="n">3</b><div><b>Prova et:</b> süreli deneme yazılısı ve puanlama anahtarı.</div></div>
  <div class="fy"><div><b>₺199</b><span>tek yazılı</span></div><div><b>₺299</b><span>1. + 2. yazılı paketi</span></div></div></div>
</div>
<div class="alt3">
 <a class="qr" href="https://${url}${utm}#sinif-sec">${qr}<p>Okut ya da dokun:<br>${url.replace('.html', '')}</p></a>
 <a href="https://benfizikyapamiyorum.com/ucretsiz/pdf${utm}#sinif-${N.sinif}"><h4>Ücretsiz MEB senaryoları</h4>Okulunun seçtiği konu-soru dağılım senaryosunu ve ${N.sinif}. sınıfın ücretsiz PDF’lerini sitede bul →</a>
 <div><h4>Bu PDF’yi okuyanlara %10</h4>Yazılıya 3 Gün Kala ve Yapabilirim’de Shopier ödeme adımında yaz:<br><span class="kod">NOTLAR10</span></div>
</div>
<a class="bant" href="https://benfizikyapamiyorum.com/ucretsiz/pdf${utm}"><span>Her hafta yeni ücretsiz not: <b>Pazartesi 9 · Çarşamba 10 · Cuma 11. sınıf</b></span><span>benfizikyapamiyorum.com · @benfizikyapamiyorum</span></a>
${await kanalSerit()}
</body></html>`;
}
module.exports = { promoHTML, URUN };
