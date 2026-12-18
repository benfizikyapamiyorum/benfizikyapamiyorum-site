#!/usr/bin/env node
/* Yorumla gelen lisans kodunu yayından önce doğrular.
   Kullanım: node araclar/yorum/dogrula.js "<e-postadaki lisans_kodu>"
   Çıktı: ürün, lisans türü ve numarası. Geçerliyse çıkış kodu 0, değilse 1.
   Açık anahtarlar dijital kitaplardaki (BFY_LISANS_PUB) ile aynıdır. Lisans sahibinin adı ekrana tam yazılmaz. */
'use strict';
const { webcrypto } = require('crypto');
const PUB = [
  { kty: 'EC', crv: 'P-256', x: '_TaTTBflkNhET_aI5hsfW9UGRrxkG8CSUZ6NuZht-TQ', y: 'qBWA-eJwvUagRLMiCF_HbuHx-L_uPfA1FRcHd0hwDUU' },
  { kty: 'EC', crv: 'P-256', x: 'vmG6TPdeE0BDMUH0-KXeZpGziz15ZXnV4HluaZ1R8a4', y: 'nAUayVW3k26LUy5pjX9EcNgqKx0-jNVwF9F1qx6-H0g' },
  { kty: 'EC', crv: 'P-256', x: 'A8g56joCkHa8ofk4AssLijcRWEl_n1s9hvi15ytbigA', y: 'mZ1-1ultGhMPqNZcnqsf0vP63Fhhd_I_mZy60SXlIgM' }
];
const URUN = { 9: 'Yapabilirim 9', 10: 'Yapabilirim 10', 11: 'Yapabilirim 11', 12: 'Yapabilirim 12', 20: 'Yapabilirim TYT (Maarif)', 21: 'Yapabilirim AYT (Maarif)', 22: 'YKS 2027 TYT', 23: 'YKS 2027 AYT', 24: 'YKS 2027 TYT Deneme Paketi', 25: 'YKS 2027 AYT Deneme Paketi', 26: 'TYT Deneme Paketi' };
const SAYFA = { 9: 'y9', 10: 'y10', 11: 'y11', 20: 'tyt', 26: 'tyt', 22: 'yks2027', 23: 'yks2027', 24: 'yks2027', 25: 'yks2027' };
const b64u = t => Buffer.from(t.replace(/-/g, '+').replace(/_/g, '/'), 'base64');
async function coz(metin, anahtarlar) {
  const m = String(metin || '').match(/([A-Za-z0-9_-]{8,})\.([A-Za-z0-9_-]{80,90})/);
  if (!m) return { hata: 'Kod biçimi tanınmadı.' };
  const veri = b64u(m[1]), imza = b64u(m[2]);
  let p = veri.toString('utf8').split('|'), sinif;
  if (p[0] === 'B1' && p.length >= 4) sinif = 11;
  else if (p[0] === 'B2' && p.length >= 5 && URUN[p[1]]) { sinif = +p[1]; p = p.slice(1); }
  else return { hata: 'Kod biçimi tanınmadı.' };
  for (const jwk of anahtarlar || PUB) {
    const k = await webcrypto.subtle.importKey('jwk', jwk, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
    if (await webcrypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, k, imza, veri)) {
      const ad = p.slice(3).join('|').trim();
      return { sinif, urun: URUN[sinif], tur: p[1] === '2' ? 'öğretmen lisansı' : 'öğrenci lisansı', no: p[2], adBas: ad.split(/\s+/).filter(Boolean).map(w => [...w][0] + '.').join(' '), sayfa: SAYFA[sinif] || '' };
    }
  }
  return { hata: 'İmza geçersiz: bu kod BFY tarafından verilmiş bir lisans değil.' };
}
module.exports = { coz };
if (require.main === module) coz(process.argv.slice(2).join(' ')).then(r => {
  if (r.hata) { console.log('GEÇERSİZ · ' + r.hata); process.exit(1); }
  console.log('GEÇERLİ · ' + r.urun + ' · ' + r.tur + ' · lisans no ' + r.no + ' · lisans sahibi baş harfleri ' + r.adBas + (r.sayfa ? ' · önerilen sayfa etiketi: ' + r.sayfa : ''));
});
