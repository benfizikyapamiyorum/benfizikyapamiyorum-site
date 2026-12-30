// 9. sınıf, 1. dönem 2. yazılı: Acil Sınav Çalışması.
'use strict';
const { R, yz, zemin, gr, kart, olcu, kisi, genis, kapak, kapanis, tur } = require('./_acil-ortak.js');
const { T, N, G, K, S, GR, M } = R;

function sekiller(k) {
  // Halat çekme: solda iki, sağda iki öğrenci
  const cek = (x, renk, yon) => `<g transform="translate(${x} 208) scale(${yon} 1) rotate(-14)"><g>${kisi(0, 0, 124, renk)}</g><path d="M6 -76 L50 -60" stroke="${renk}" stroke-width="11" stroke-linecap="round"/></g>`;
  const halat = k.svg(900, 330,
    zemin(20, 880, 210) + `<line x1="70" y1="138" x2="830" y2="138" stroke="#b08d57" stroke-width="9" stroke-linecap="round"/><rect x="444" y="128" width="12" height="46" rx="3" fill="${K}"/>` +
    cek(120, N, 1) + cek(290, N, 1) + cek(610, G, -1) + cek(780, G, -1) +
    k.ok({ x1: 175, y1: 60, x2: 75, y2: 60, renk: N, ad: 'b' }) + gr('b', yz(125, 30, '200 N', N, 28)) + k.ok({ x1: 355, y1: 60, x2: 305, y2: 60, renk: N, ad: 'b' }) + gr('b', yz(330, 30, '100 N', N, 28)) +
    k.ok({ x1: 585, y1: 60, x2: 660, y2: 60, renk: G, ad: 'd' }) + gr('d', yz(622, 30, '150 N', G, 28)) + k.ok({ x1: 765, y1: 60, x2: 865, y2: 60, renk: G, ad: 'd' }) + gr('d', yz(815, 30, '200 N', G, 28)) +
    yz(60, 250, 'batı', GR, 24) + yz(840, 250, 'doğu', GR, 24) +
    k.ok({ x1: 410, y1: 268, x2: 480, y2: 268, renk: K, ad: 'R', gizli: true }) + gr('R', yz(450, 316, 'R = 50 N', K, 30), true));

  // Üç vektör: K + L ile M eşit ve zıt
  const g = k.kare({ x0: 0, x1: 11, y0: 0, y1: 6, u: 62, eksen: false });
  const ucV = k.svg(g.w, g.h, g.zemin +
    g.v({ ad: 'K', from: [1, 1], to: [4, 1], renk: N, etiket: 'K', ex: -90, ey: 44 }) + g.v({ ad: 'L', from: [6, 1], to: [6, 5], renk: G, etiket: 'L', ex: 28, ey: 124 }) + g.v({ ad: 'M', from: [10, 5], to: [7, 1], renk: M, etiket: 'M', ex: 134, ey: -86 }) +
    g.v({ ad: 'L2', from: [4, 1], to: [4, 5], renk: G, kalin: 5, gizli: true }) + g.v({ ad: 'R', from: [1, 1], to: [4, 5], renk: K, etiket: 'R', ex: -136, ey: 92, gizli: true }));

  // Kurye: sayı doğrusu
  const X = m => 330 + m * 6.6, y = 190; let c = `<line x1="${X(-34)}" y1="${y}" x2="${X(72)}" y2="${y}" stroke="${S}" stroke-width="5"/>`;
  for (let m = -20; m <= 60; m += 20) c += `<line x1="${X(m)}" y1="${y - 10}" x2="${X(m)}" y2="${y + 10}" stroke="${S}" stroke-width="4"/>${yz(X(m), y + 42, String(m).replace('-', '−') + ' m', S, 25)}`;
  const nok = (m, h, r) => `<circle cx="${X(m)}" cy="${y}" r="10" fill="${r}"/>${yz(X(m), y - 24, h, r, 30)}`;
  const kurye = k.svg(920, 330, c + nok(-20, 'K', N) + nok(60, 'L', T) + nok(20, 'M', K) +
    k.ok({ x1: X(-20), y1: 104, x2: X(60), y2: 104, renk: N, ad: 'y1' }) + gr('y1', yz(X(20), 82, 'gidiş', N, 26)) +
    `<g class="vek" data-ad="y2"><path d="M${X(60) + 26} 104 q22 0 22 20" fill="none" stroke="${T}" stroke-width="0"/></g>` + k.ok({ x1: X(60), y1: 134, x2: X(28), y2: 134, renk: T, ad: 'y2' }) + gr('y2', yz(X(72), 143, 'dönüş', T, 26)) +
    k.ok({ x1: X(-20), y1: 270, x2: X(20), y2: 270, renk: K, ad: 'dx', gizli: true }) + gr('dx', yz(X(0), 312, 'yer değiştirme: 40 m, doğu', K, 26), true) + yz(856, y + 9, 'doğu', GR, 24));

  // Aynı okula iki yol
  const ev = (x, yy) => `<path d="M${x - 34} ${yy} v-40 l34 -30 l34 30 v40z" fill="#e9a774" stroke="${T}" stroke-width="3.5" stroke-linejoin="round"/><rect x="${x - 9}" y="${yy - 28}" width="18" height="28" fill="${T}"/>`;
  const okul = (x, yy) => `<rect x="${x - 46}" y="${yy - 54}" width="92" height="54" fill="#c9d9e8" stroke="${N}" stroke-width="3.5"/><path d="M${x - 54} ${yy - 54} L${x} ${yy - 84} L${x + 54} ${yy - 54}z" fill="${N}"/><rect x="${x - 10}" y="${yy - 28}" width="20" height="28" fill="${N}"/><rect x="${x - 36}" y="${yy - 40}" width="16" height="16" fill="#fff"/><rect x="${x + 20}" y="${yy - 40}" width="16" height="16" fill="#fff"/>`;
  const yollar = k.svg(800, 400,
    `<path d="M100 250 H700" stroke="#dcd6c8" stroke-width="34" stroke-linecap="round"/><path d="M100 250 V100 H700 V250" fill="none" stroke="#dcd6c8" stroke-width="34" stroke-linejoin="round"/>` +
    ev(100, 334) + yz(100, 372, 'ev', S, 26) + okul(700, 344) + yz(700, 382, 'okul', S, 26) +
    gr('A', `<path d="M128 250 H660" stroke="${N}" stroke-width="7"/><polygon points="684,250 658,237 658,263" fill="${N}"/>` + yz(400, 296, 'Ali: 400 m', N, 28)) +
    gr('E', `<path d="M100 226 V100 H700 V212" fill="none" stroke="${G}" stroke-width="7" stroke-linejoin="round"/><polygon points="700,236 687,210 713,210" fill="${G}"/>` + yz(400, 68, '400 m', G, 28) + yz(74, 180, '100 m', G, 23, 'end') + yz(726, 180, '100 m', G, 23, 'start') + yz(400, 146, 'Ece', G, 30)));

  // Lunapark: üç hareket
  const W = 380, cer = (i, ad, renk, ic) => gr('m' + i, kart(10 + i * (W + 20), 8, W, 300, ad, renk) + `<g transform="translate(${10 + i * (W + 20)} 8)">${ic}</g>`) + gr('h' + i, yz(10 + i * (W + 20) + W / 2, 294, ['Dönme', 'Titreşim', 'Öteleme'][i], T, 32), true);
  const dolap = (() => { let q = `<path d="M190 140 L140 250 M190 140 L240 250" stroke="${GR}" stroke-width="7" stroke-linecap="round"/><circle cx="190" cy="140" r="72" fill="none" stroke="${N}" stroke-width="6"/>`; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, px = 190 + 72 * Math.cos(a), py = 140 + 72 * Math.sin(a); q += `<line x1="190" y1="140" x2="${px}" y2="${py}" stroke="${N}" stroke-width="3"/><circle cx="${px}" cy="${py}" r="9" fill="#e9a774" stroke="${T}" stroke-width="2.5"/>`; } return q + `<circle cx="190" cy="140" r="8" fill="${S}"/>`; })();
  const gemi = `<path d="M190 72 L110 236 M190 72 L270 236" stroke="${GR}" stroke-width="7" stroke-linecap="round"/><path d="M92 176 q98 96 196 0" fill="none" stroke="${GR}" stroke-width="3" stroke-dasharray="8 7"/><g transform="rotate(24 190 72)"><line x1="190" y1="72" x2="150" y2="186" stroke="${G}" stroke-width="5"/><line x1="190" y1="72" x2="230" y2="186" stroke="${G}" stroke-width="5"/><path d="M116 178 q74 18 148 0 q-12 46 -40 46 h-68 q-28 0 -40 -46z" fill="#e9a774" stroke="${T}" stroke-width="3.5" stroke-linejoin="round"/></g><circle cx="190" cy="72" r="8" fill="${S}"/>`;
  const vagon = (x, r) => `<rect x="${x}" y="142" width="92" height="56" rx="10" fill="${r}" stroke="${S}" stroke-width="3.5"/><rect x="${x + 14}" y="152" width="26" height="22" rx="3" fill="#fff"/><rect x="${x + 52}" y="152" width="26" height="22" rx="3" fill="#fff"/><circle cx="${x + 24}" cy="206" r="12" fill="${S}"/><circle cx="${x + 68}" cy="206" r="12" fill="${S}"/>`;
  const tren = `<path d="M20 220 H360" stroke="${GR}" stroke-width="6"/>` + vagon(40, '#9ccbb0') + vagon(142, '#e9a774') + `<path d="M132 176 h10" stroke="${S}" stroke-width="6"/>` + k.ok({ x1: 250, y1: 170, x2: 344, y2: 170, renk: K });
  const luna = k.svg(1200, 316, cer(0, 'Dönme dolabın çarkı', N, dolap) + cer(1, 'Sallanan gemi', G, gemi) + cer(2, 'Düz raydaki tren', K, tren));
  return { halat, ucV, kurye, yollar, luna };
}

module.exports = (k) => {
  const s = sekiller(k), V = k.V;
  return [
    kapak(k, 9, 'yedi'),
    k.konu({ etiket: 'SON BAKIŞ', baslik: 'Sınava girerken aklında olsun', maddeler: [
      { formul: 'Aynı yön topla, zıt yön çıkar', aciklama: 'Bileşkenin yönü, büyük kuvvetin yönüdür. Yönü yazmayı unutma.' },
      { formul: 'Sürat = alınan yol / süre', aciklama: 'Skalerdir. Yürünen bütün yolu topla.' },
      { formul: 'Hız = yer değiştirme / süre', aciklama: 'Vektöreldir. Yalnızca ilk ve son konuma bak, yönünü yaz.' },
      { formul: 'Güçlü nükleer tutar, zayıf nükleer değiştirir', aciklama: 'İkisi de yalnızca atom çekirdeğinde etkilidir.' },
    ] }),
    k.soru({ etiket: 'GÜNLÜK HAYAT', kod: 'FİZ.9.2.3', baslik: 'Halatı kim çeker?', sekil: s.halat, baglam: 'Dört öğrenci, durmakta olan halata şekildeki yatay kuvvetleri uyguluyor.', maddeler: [
      { metin: 'Her takımın uyguladığı toplam kuvvet kaç N’dır?', adimlar: [{ metin: 'Batı: 200 + 100 = 300 N', vurgu: 'b' }], cevap: 'Doğu: 150 + 200 = 350 N', cevapVurgu: 'd' },
      { metin: 'Bileşke kuvvet kaç N, hangi yöndedir?', adimlar: ['Zıt yönlü, çıkarırız: 350 − 300'], cevap: '50 N, doğu. Halatı doğudaki takım çeker.', cevapVurgu: 'R,d' },
      { metin: 'Halatın dengede kalması için hangi takıma, kaç N’lık kuvvet eklenmelidir?', adimlar: [{ metin: 'Bileşkeyi sıfırlamalıyız.', vurgu: 'R' }], cevap: 'Batı takımına 50 N', cevapVurgu: 'b,R' },
    ] }),
    k.soru({ etiket: 'KARELİ DÜZLEM', kod: 'FİZ.9.2.4', baslik: 'Üç vektörün sürprizi', sekil: s.ucV, baglam: `${V('K')}, ${V('L')} ve ${V('M')} vektörleri verilmiştir. Her kare 1 birimdir.`, maddeler: [
      { metin: `${V('K')} + ${V('L')} vektörünü çiziniz.`, adimlar: [{ metin: `${V('L')}, ${V('K')} vektörünün ucuna taşınır.`, vurgu: 'K,L2' }], cevap: `En baştan en uca ok çizilir: ${V('R')}`, cevapVurgu: 'K,L2,R' },
      { metin: 'Bu bileşkenin büyüklüğü kaç birimdir?', adimlar: [{ metin: '3 birim sağa, 4 birim yukarı. 3-4-5 üçgeni.', vurgu: 'K,L2,R' }], cevap: '5 birim. Sakın 3 + 4 = 7 yazma!', cevapVurgu: 'R' },
      { metin: `${V('K')} + ${V('L')} + ${V('M')} kaç birimdir?`, adimlar: [{ metin: `${V('M')}: 3 birim sola, 4 birim aşağı.`, vurgu: 'M,R' }], cevap: 'Sıfır. Eşit büyüklükte ve zıt yönlüler, birbirini yok eder.', cevapVurgu: 'M,R' },
    ] }),
    k.soru({ etiket: 'BEN KİMİM?', kod: 'FİZ.9.2.5', baslik: 'Dört temel kuvvet kendini anlatıyor', tablo: { buyuk: true, basliklar: ['İpucu', 'Ben kimim?'], doldur: 0, satirlar: [
      ['Ay’ı Dünya’nın çevresinde ben tutarım. Yalnızca çekerim.', 'Kütle çekim'],
      ['Hem iterim hem çekerim. Şimşeğin nedeni benim.', 'Elektromanyetik'],
      ['Protonlar birbirini iter ama ben onları çekirdekte tutarım.', 'Güçlü nükleer'],
      ['Çekirdekteki bir nötronu protona dönüştürebilirim.', 'Zayıf nükleer'],
    ] }, maddeler: [
      { metin: 'Her ipucunun karşısına temel kuvvetin adını yazınız.', cevap: 'Anahtar sözcükler: çekerim, iterim, tutarım, dönüştürürüm.' },
      { metin: 'Çekirdekteki protonlar aynı yüklüdür ve birbirini iter. Çekirdek neden dağılmaz?', cevap: 'Güçlü nükleer kuvvet, çekirdekte bu itmeden daha büyüktür.' },
      { metin: 'Bu dört kuvvetten en güçlüsü ve en zayıfı hangisidir?', cevap: 'En güçlü: güçlü nükleer. En zayıf: kütle çekim.' },
    ] }),
    k.soru({ etiket: 'DERS KİTABI TİPİ', kod: 'FİZ.9.2.6', baslik: 'Eksiden başlayan kurye', sekil: s.kurye, baglam: 'Kurye K noktasından yola çıkıyor, L’ye gidip geri dönüyor ve M’de duruyor. Hareket 20 s sürüyor.', maddeler: [
      { metin: 'Kuryenin aldığı yol kaç metredir?', adimlar: [{ metin: 'K’den L’ye: 60 − (−20) = 80 m', vurgu: 'y1' }, { metin: 'L’den M’ye: 40 m', vurgu: 'y1,y2' }], cevap: '80 + 40 = 120 m', cevapVurgu: 'y1,y2' },
      { metin: 'Yer değiştirmesi kaç metredir, hangi yöndedir?', adimlar: [{ metin: 'Son konum − ilk konum = 20 − (−20)', vurgu: 'dx' }], cevap: '40 m, doğu. Başlangıç 0 değil, −20 m!', cevapVurgu: 'dx' },
      { metin: 'Ortalama sürati ve ortalama hızı kaç m/s’dir?', adimlar: [{ metin: 'Sürat: 120 / 20 = 6 m/s', vurgu: 'y1,y2,dx' }], cevap: 'Hız: 40 / 20 = 2 m/s, doğu', cevapVurgu: 'dx' },
    ] }),
    k.soru({ etiket: 'KARŞILAŞTIR', kod: 'FİZ.9.2.6', baslik: 'Aynı okula iki farklı yol', sekil: s.yollar, baglam: 'Ali ve Ece aynı evden aynı anda çıkıyor, 200 s sonra aynı anda okula varıyor.', maddeler: [
      { metin: 'Kim daha çok yol alır?', adimlar: [{ metin: 'Ali: 400 m', vurgu: 'A' }], cevap: 'Ece: 100 + 400 + 100 = 600 m', cevapVurgu: 'E' },
      { metin: 'Yer değiştirmelerini karşılaştırınız.', adimlar: [{ metin: 'İlk ve son konumları aynı.', vurgu: 'A,E' }], cevap: 'İkisi de eşit: 400 m, okul yönünde' },
      { metin: 'Ortalama hızlarını ve süratlerini karşılaştırınız.', adimlar: ['Hız: ikisi de 400 / 200 = 2 m/s', 'Sürat: Ali 400 / 200 = 2 m/s,  Ece 600 / 200 = 3 m/s'], cevap: 'Hızları eşit. Ece’nin sürati daha büyük.' },
    ] }),
    k.soru({ etiket: 'EŞLEŞTİR', kod: 'FİZ.9.2.7', baslik: 'Lunaparkta üç hareket', sekil: genis(s.luna), yatay: true, maddeler: [
      { metin: 'Her birinin hareket türünü yazınız.', adimlar: [{ metin: 'Kendine sor: dönüyor mu, gidip geliyor mu, ilerliyor mu?', vurgu: 'm0,m1,m2' }], cevap: 'Dönme, titreşim, öteleme', cevapVurgu: 'm0,m1,m2,h0,h1,h2' },
      { metin: 'Sallanan gemi neden dönme hareketi yapmaz?', cevap: 'Tam tur atmaz. Denge konumunun iki yanında gidip gelir.', cevapVurgu: 'm1,h0,h1,h2' },
      { metin: 'Yolda ilerleyen bir bisikletin tekerleği hangi hareketleri yapar?', cevap: 'İkisini birden: hem döner hem ilerler. Dönme ve öteleme.', cevapVurgu: 'm0,m2,h0,h1,h2' },
    ] }),
    k.soru({ etiket: 'BAZI SENARYOLARDA', etiketRenk: 'C', kod: 'FİZ.9.2.1, FİZ.9.2.2', baslik: 'Birime bak, niceliği bul', tablo: { buyuk: true, basliklar: ['Ölçüm', 'Nicelik ve türü'], doldur: 0, satirlar: [
      ['60 kg', 'Kütle: temel, skaler'],
      ['5 m/s, kuzey', 'Hız: türetilmiş, vektörel'],
      ['20 °C', 'Sıcaklık: temel, skaler'],
      ['10 N, aşağı', 'Kuvvet: türetilmiş, vektörel'],
      ['12 m²', 'Alan: türetilmiş, skaler'],
    ] }, maddeler: [
      { metin: 'Her ölçümün niceliğini yazınız. Temel mi türetilmiş mi, skaler mi vektörel mi?', cevap: 'Yön varsa vektörel, yön yoksa skaler.' },
      { metin: '“5 m/s, kuzey” yerine yalnızca “5 m/s” yazsaydı nicelik ne olurdu?', cevap: 'Sürat. Yönü yok, skalerdir.' },
      { metin: 'Yedi temel niceliği yazınız.', cevap: 'Uzunluk, kütle, zaman, sıcaklık, elektrik akımı, madde miktarı, ışık şiddeti' },
    ] }),
    tur(k, { baslik: 'Doğru mu, yanlış mı?', tablo: { buyuk: true, basliklar: ['İfade', 'D / Y'], doldur: 0, satirlar: [
      ['Zıt yönlü 7 N ve 3 N’lık kuvvetlerin bileşkesi 10 N’dır.', 'Y'],
      ['Yer değiştirme sıfırsa cisim hiç hareket etmemiştir.', 'Y'],
      ['Yer değiştirmenin büyüklüğü, alınan yoldan büyük olamaz.', 'D'],
      ['Mıknatısın çiviyi çekmesi elektromanyetik kuvvetle açıklanır.', 'D'],
      ['Sürat vektörel niceliktir.', 'Y'],
    ] }, maddeler: [
      { metin: 'İfadelerin karşısına D ya da Y yazınız.', cevap: 'Üç yanlış var: 1, 2 ve 5. ifade.' },
      { metin: 'Yanlışları düzeltiniz.', adimlar: ['Zıt yönlü kuvvetler çıkarılır: 7 − 3 = 4 N', 'Gidip başladığı yere dönmüş de olabilir.'], cevap: 'Sürat skalerdir. Hız vektöreldir.' },
    ] }),
    kapanis(k),
  ];
};
