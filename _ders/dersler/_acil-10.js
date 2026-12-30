// 10. sınıf, 1. dönem 2. yazılı: Acil Sınav Çalışması. g = 10 m/s².
'use strict';
const { R, yz, alt, zemin, gr, kart, olcu, kisi, genis, kapak, kapanis, tur } = require('./_acil-ortak.js');
const { T, N, G, K, S, GR } = R;

function sekiller(k) {
  // Üç durum: aynı kuvvet, farklı iş
  const W = 380, cer = (i, ad, renk, ic) => gr('abc'[i], kart(10 + i * (W + 20), 8, W, 330, ad, renk) + `<g transform="translate(${10 + i * (W + 20)} 8)">${ic}</g>`);
  const isUc = k.svg(1200, 346,
    cer(0, 'A: yerdeki kutuyu çekiyor', N, zemin(24, 356, 236) + k.kutu(84, 193, 80) + k.ok({ x1: 126, y1: 193, x2: 226, y2: 193, renk: N, etiket: '20 N', ex: 44, ey: 10 }) + olcu(84, 274, 300, 274, '5 m', T, 0, 34)) +
    cer(1, 'B: kutuyu elinde taşıyor', G, zemin(24, 356, 236) + kisi(112, 234, 150, S) + `<path d="M118 118 L170 146" stroke="${S}" stroke-width="13" stroke-linecap="round"/>` + k.kutu(204, 134, 62) + k.ok({ x1: 204, y1: 101, x2: 204, y2: 62, renk: N, kalin: 6 }) + yz(256, 92, '20 N', N, 31) + olcu(84, 274, 300, 274, '5 m', T, 0, 34)) +
    cer(2, 'C: dolabı itiyor', K, zemin(24, 356, 236) + `<rect x="222" y="92" width="96" height="142" rx="6" fill="#e9a774" stroke="${T}" stroke-width="3"/><line x1="270" y1="92" x2="270" y2="234" stroke="${T}" stroke-width="3"/><circle cx="262" cy="166" r="4" fill="${T}"/><circle cx="278" cy="166" r="4" fill="${T}"/>` + k.ok({ x1: 90, y1: 166, x2: 216, y2: 166, renk: N }) + yz(140, 142, '20 N', N, 31) + yz(190, 296, 'dolap kıpırdamıyor', T, 26)));

  // Üç parçalı kuvvet-yer değiştirme grafiği
  const g = k.grafik({ x1: 8, y1: 30, xt: [0, 2, 4, 6, 8], yt: [0, 10, 20, 30], xad: 'x (m)', yad: 'F (N)' });
  const uc = k.svg(g.w, g.h, g.zemin + g.alan([[0, 0], [2, 20], [2, 0]], '#e9a774', 'A1', true) + g.alan([[2, 0], [2, 20], [6, 20], [6, 0]], '#8fb4e0', 'A2', true) + g.alan([[6, 0], [6, 20], [8, 0]], '#9ccbb0', 'A3', true) +
    g.yazi(1.42, 4, '20 J', S, 'A1', true, 20) + g.yazi(4, 9, '80 J', S, 'A2', true, 24) + g.yazi(6.6, 4, '20 J', S, 'A3', true, 20) + g.cizgi([[0, 0], [2, 20], [6, 20], [8, 0]], K));

  // Merdiven yarışı
  const bas = []; for (let i = 0; i < 8; i++) bas.push(`${130 + i * 44},${240 - i * 25} ${130 + i * 44},${215 - i * 25}`);
  const sat = (x, y, a, b, ad, giz) => yz(x + 22, y, a, GR, 24, 'start') + (giz ? gr(ad, yz(x + 258, y, b, T, 30, 'end'), true) : yz(x + 258, y, b, S, 26, 'end'));
  const kk = (x, ad, renk, agr, su, W1, P1, id) => gr(id, kart(x, 270, 280, 254, ad, renk) + sat(x, 356, 'ağırlık', agr) + sat(x, 396, 'süre', su)) + sat(x, 440, 'iş', W1, id + 'W', true) + sat(x, 490, 'güç', P1, id + 'P', true);
  const merdiven = k.svg(620, 532,
    `<polygon points="${bas.join(' ')} 530,40 530,240 130,240" fill="#e6ddcc" stroke="#b9b3a2" stroke-width="3" stroke-linejoin="round"/>` + zemin(40, 590, 240) + kisi(96, 238, 84, N) + kisi(204, 188, 84, G) + olcu(566, 44, 566, 236, '', T) + yz(566, 28, '4 m', T, 28) +
    kk(20, 'Ali', N, '600 N', '12 s', '2400 J', '200 W', 'a') + kk(320, 'Ece', G, '500 N', '8 s', '2000 J', '250 W', 'e'));

  // Su ısıtıcısı ve televizyon
  const isitici = (x, y) => `<path d="M${x} ${y} l10 -92 h62 l10 92z" fill="#dfe7ef" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M${x + 74} ${y - 78} q42 -4 36 34 q-3 22 -30 22" fill="none" stroke="${S}" stroke-width="8" stroke-linecap="round"/><path d="M${x + 10} ${y - 88} l-20 -6 l16 26" fill="#dfe7ef" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><rect x="${x + 20}" y="${y - 108}" width="42" height="14" rx="5" fill="${S}"/><rect x="${x - 8}" y="${y}" width="98" height="12" rx="5" fill="${S}"/>`;
  const tv = (x, y) => `<rect x="${x}" y="${y - 100}" width="152" height="92" rx="8" fill="${S}"/><rect x="${x + 8}" y="${y - 92}" width="136" height="76" rx="3" fill="#9db7e6"/><path d="M${x + 62} ${y - 72} l34 18 l-34 18z" fill="#fff"/><path d="M${x + 76} ${y - 8} v12 M${x + 42} ${y + 8} h68" stroke="${S}" stroke-width="8" stroke-linecap="round"/>`;
  const ck = (x, ad, renk, guc, su, id, ic) => gr(id, kart(x, 8, 290, 330, ad, renk) + ic + yz(x + 24, 232, 'güç', GR, 24, 'start') + yz(x + 266, 232, guc, S, 28, 'end') + yz(x + 24, 274, 'her gün', GR, 24, 'start') + yz(x + 266, 274, su, S, 28, 'end')) + gr(id + 'E', yz(x + 145, 322, '1 kWh', T, 34), true);
  const fatura = k.svg(620, 346, ck(10, 'Su ısıtıcısı', N, '2000 W', 'yarım saat', 'i', isitici(108, 180)) + ck(320, 'Televizyon', G, '100 W', '10 saat', 't', tv(388, 180)));

  // Enerji zinciri: barajdan telefona
  const X = [10, 312, 614, 916], ad = ['Barajda bekleyen su', 'Borudan akan su', 'Jeneratörün ürettiği', 'Telefonun bataryası'], cev = ['Potansiyel', 'Kinetik', 'Elektrik', 'Kimyasal'], renk = [N, G, T, K];
  const ikon = [
    x => `<path d="M${x + 30} 176 V96 q18 -12 36 0 t36 0 t36 0 V176z" fill="#8fb4e0" stroke="${N}" stroke-width="3"/><path d="M${x + 140} 176 V82 h30 l40 94z" fill="#c9c4b6" stroke="${GR}" stroke-width="3" stroke-linejoin="round"/>`,
    x => `<path d="M${x + 24} 84 L${x + 150} 146" stroke="${GR}" stroke-width="40"/><path d="M${x + 24} 84 L${x + 150} 146" stroke="#8fb4e0" stroke-width="28"/><g transform="translate(${x + 190} 146)"><circle r="34" fill="#fff" stroke="${S}" stroke-width="4"/>${[0, 45, 90, 135].map(a => `<path d="M-32 0 H32" transform="rotate(${a})" stroke="${S}" stroke-width="5"/>`).join('')}<circle r="8" fill="${S}"/></g>`,
    x => `<rect x="${x + 44}" y="92" width="112" height="78" rx="12" fill="#e9a774" stroke="${T}" stroke-width="3.5"/><path d="M${x + 156} 118 h44 M${x + 156} 144 h44" stroke="${S}" stroke-width="5"/><path d="M${x + 106} 100 l-24 34 h18 l-8 28 l28 -36 h-18 l12 -26z" fill="#fff"/>`,
    x => `<rect x="${x + 88}" y="72" width="66" height="112" rx="12" fill="${S}"/><rect x="${x + 95}" y="84" width="52" height="86" rx="3" fill="#fff"/><rect x="${x + 106}" y="106" width="30" height="48" rx="4" fill="none" stroke="${G}" stroke-width="3.5"/><rect x="${x + 115}" y="100" width="12" height="6" fill="${G}"/><rect x="${x + 110}" y="122" width="22" height="28" fill="#5aa77c"/>`];
  const zincir = k.svg(1176, 268, X.map((x, i) => gr('z' + i, `<rect x="${x}" y="8" width="250" height="252" rx="18" fill="#fff" stroke="${renk[i]}" stroke-width="3.5"/>${yz(x + 125, 46, ad[i], renk[i], 22)}${ikon[i](x)}<line x1="${x + 22}" y1="240" x2="${x + 228}" y2="240" stroke="#b3c1b7" stroke-width="2.5" stroke-dasharray="7 6"/>`) + gr('c' + i, yz(x + 125, 230, cev[i], T, 32), true) + (i < 3 ? k.ok({ x1: x + 256, y1: 134, x2: x + 298, y2: 134, renk: S, kalin: 6, ad: 'z' + i }) : '')).join(''));

  // Sürtünmesiz ray: K 20 m, L yer, M 15 m, N 25 m
  const Y = h => 330 - h * 11;
  const cis = (x, h, harf, dx = 0) => `<circle cx="${x}" cy="${Y(h) - 15}" r="15" fill="#e9a774" stroke="${T}" stroke-width="3.5"/>${yz(x + dx, Y(h) - 42, harf, S, 28)}`;
  const boy = (x, h) => `<line x1="${x}" y1="${Y(h) + 6}" x2="${x}" y2="${Y(0) - 4}" stroke="${T}" stroke-width="2.5" stroke-dasharray="8 7"/>${yz(x + 10, Y(h / 2) + 14, h + ' m', T, 26, 'start')}`;
  const ray = k.svg(740, 372,
    `<path d="M20 ${Y(20)} H80 C160 ${Y(20)} 170 ${Y(0)} 250 ${Y(0)} C330 ${Y(0)} 340 ${Y(15)} 410 ${Y(15)} C470 ${Y(15)} 470 ${Y(8)} 520 ${Y(8)} C575 ${Y(8)} 575 ${Y(25)} 640 ${Y(25)} H680" fill="none" stroke="${S}" stroke-width="7" stroke-linecap="round"/>` + `<line x1="10" y1="${Y(0) + 5}" x2="720" y2="${Y(0) + 5}" stroke="${GR}" stroke-width="3"/>${yz(720, Y(0) + 34, 'yer', GR, 22, 'end')}` +
    gr('K', boy(56, 20) + cis(56, 20, 'K')) + gr('L', cis(250, 0, 'L')) + gr('M', boy(410, 15) + cis(410, 15, 'M')) + gr('N', boy(640, 25) + yz(654, Y(25) - 18, 'N', S, 28)));

  // Kırmızı ışık: sabit hız, sonra yavaşlama
  const v = k.grafik({ x1: 6, y1: 25, xt: [0, 1, 2, 3, 4, 5, 6], yt: [0, 5, 10, 15, 20, 25], xad: 't (s)', yad: 'ϑ (m/s)' });
  const fren = k.svg(v.w, v.h, v.zemin + v.alan([[0, 0], [0, 20], [2, 20], [2, 0]], '#8fb4e0', 'V1', true, '40 m') + v.alan([[2, 0], [2, 20], [6, 0]], '#e9a774', 'V2', true, '40 m') + v.cizgi([[0, 20], [2, 20], [6, 0]], K));
  return { isUc, uc, merdiven, fatura, zincir, ray, fren };
}

module.exports = (k) => {
  const s = sekiller(k);
  return [
    kapak(k, 10, 'yedi'),
    k.konu({ etiket: 'SON BAKIŞ', baslik: 'Sınava girerken aklında olsun', maddeler: [
      { formul: 'W = F Δx', aciklama: 'İş. Grafikte: çizginin altındaki alan.' },
      { formul: 'P = W / t', aciklama: 'Güç. Aynı işi kısa sürede yapan daha güçlü.' },
      { formul: 'Enerji (kWh) = güç (kW) × süre (saat)', aciklama: 'Önce birimi çevir: 1000 W = 1 kW.' },
      { formul: 'E<sub>P</sub> = m g h &nbsp;&nbsp;&nbsp; E<sub>K</sub> = (1/2) m ϑ²', aciklama: 'Sürtünme yoksa toplamları hep aynı kalır.' },
    ] }),
    k.soru({ etiket: 'YORUM', kod: 'FİZ.10.2.1', baslik: 'Üçü de 20 N uyguluyor. Kim iş yapıyor?', sekil: genis(s.isUc, 1300), yatay: true, maddeler: [
      { metin: 'A, B ve C’nin yaptığı iş kaç J’dür?', adimlar: [{ metin: 'A: kuvvet ve hareket aynı yönde. 20 × 5 = 100 J', vurgu: 'a' }, { metin: 'B: kuvvet yukarı, hareket yatay. İş 0', vurgu: 'b' }, { metin: 'C: yer değiştirme yok. İş 0', vurgu: 'c' }], cevap: 'Yalnızca A iş yapar: 100 J' },
      { metin: 'A, kutuyu 10 N ile 10 m çekseydi kaç J iş yapardı?', adimlar: [{ metin: '10 × 10', vurgu: 'a' }], cevap: 'Yine 100 J. Kuvvet yarıya indi, yol iki katına çıktı.' },
      { metin: 'Tuzak nerede?', cevap: 'Yorulmak iş değildir. İki şeye bak: hareket var mı, kuvvetle aynı doğrultuda mı?' },
    ] }),
    k.soru({ etiket: 'GRAFİK', kod: 'FİZ.10.2.1', baslik: 'Üç parça, tek iş', sekil: s.uc, baglam: 'Yatay düzlemde durmakta olan bir cisme etki eden <b>net kuvvetin</b> yer değiştirmeye bağlı grafiği verilmiştir.', maddeler: [
      { metin: '0 ile 2 m arasında yapılan iş kaç J’dür?', adimlar: [{ metin: 'Üçgen: 2 × 20 / 2', vurgu: 'A1' }], cevap: '20 J', cevapVurgu: 'A1' },
      { metin: '8 m boyunca yapılan toplam iş kaç J’dür?', adimlar: [{ metin: 'Dikdörtgen: 4 × 20 = 80 J', vurgu: 'A1,A2' }, { metin: 'Son üçgen: 2 × 20 / 2 = 20 J', vurgu: 'A1,A2,A3' }], cevap: '20 + 80 + 20 = 120 J', cevapVurgu: 'A1,A2,A3' },
      { metin: 'Cismin 8. metredeki kinetik enerjisi kaç J’dür?', adimlar: [{ metin: 'Net kuvvetin yaptığı iş = kinetik enerjideki değişim', vurgu: 'A1,A2,A3' }], cevap: '120 J. Başta duruyordu, ilk kinetik enerjisi 0.', cevapVurgu: 'A1,A2,A3' },
    ] }),
    k.soru({ etiket: 'KARŞILAŞTIR', kod: 'FİZ.10.2.2', baslik: 'Çok iş yapan mı, hızlı yapan mı güçlü?', sekil: s.merdiven, baglam: 'Ali ve Ece aynı merdiveni çıkıyor.', maddeler: [
      { metin: 'Ağırlıklarına karşı yaptıkları işi bulunuz.', adimlar: [{ metin: 'W = ağırlık × yükseklik', vurgu: 'a,e' }, { metin: 'Ali: 600 × 4 = 2400 J', vurgu: 'a,aW' }], cevap: 'Ece: 500 × 4 = 2000 J. Ali daha çok iş yaptı.', cevapVurgu: 'a,e,aW,eW' },
      { metin: 'Güçlerini bulunuz.', adimlar: [{ metin: 'P = W / t', vurgu: 'a,e,aW,eW' }, { metin: 'Ali: 2400 / 12 = 200 W', vurgu: 'a,aW,eW,aP' }], cevap: 'Ece: 2000 / 8 = 250 W', cevapVurgu: 'a,e,aW,eW,aP,eP' },
      { metin: 'Kim daha güçlü?', cevap: 'Ece. Az iş yaptı ama çok daha kısa sürede. Güç için süreye de bak.', cevapVurgu: 'e,eW,eP' },
    ] }),
    k.soru({ etiket: 'GÜNLÜK HAYAT', kod: 'FİZ.10.2.2', baslik: 'Faturayı hangisi daha çok artırır?', sekil: s.fatura, baglam: 'İki cihazın gücü ve her gün çalıştığı süre verilmiştir. 1 kWh elektrik 3 TL’dir.', maddeler: [
      { metin: 'Su ısıtıcısı bir günde kaç kWh enerji tüketir?', adimlar: [{ metin: '2000 W = 2 kW,  yarım saat = 1/2 saat', vurgu: 'i' }, { metin: '2 × 1/2', vurgu: 'i' }], cevap: '1 kWh', cevapVurgu: 'i,iE' },
      { metin: 'Televizyon bir günde kaç kWh enerji tüketir?', adimlar: [{ metin: '100 × 10 = 1000 Wh', vurgu: 't,iE' }], cevap: '1 kWh. İkisi de aynı!', cevapVurgu: 'i,t,iE,tE' },
      { metin: 'İkisi birlikte 30 günde faturaya kaç TL ekler?', adimlar: ['Günde 2 kWh,  30 günde 60 kWh'], cevap: '60 × 3 = 180 TL', cevapVurgu: 'i,t,iE,tE' },
    ] }),
    k.soru({ etiket: 'SIRALA', kod: 'FİZ.10.2.3, FİZ.10.2.5', baslik: 'Barajdan telefonuna', sekil: genis(s.zincir, 1400), yatay: true, maddeler: [
      { metin: 'Her basamaktaki enerji biçimini yazınız.', adimlar: [{ metin: 'Yüksekte bekleyen: potansiyel. Hareket eden: kinetik.', vurgu: 'z0,z1,c0,c1' }, { metin: 'Batarya, enerjiyi kimyasal olarak depolar.', vurgu: 'z2,z3,c0,c1,c2,c3' }], cevap: 'Potansiyel → kinetik → elektrik → kimyasal', cevapVurgu: 'z0,z1,z2,z3,c0,c1,c2,c3' },
      { metin: 'Şarj olurken telefon neden ısınır?', cevap: 'Elektrik enerjisinin bir kısmı ısı enerjisine dönüşür.', cevapVurgu: 'z3,c0,c1,c2,c3' },
      { metin: 'Elektrik baraj yerine kömür santralinden gelseydi kaynak hangi grupta olurdu?', adimlar: ['Su (hidrolik): yenilenebilen'], cevap: 'Kömür: yenilenemeyen. Kullanıldıkça tükenir.', cevapVurgu: 'z0,c0,c1,c2,c3' },
    ] }),
    k.soru({ etiket: 'DERS KİTABI TİPİ', kod: 'FİZ.10.2.4', baslik: 'Son tepeyi aşabilir mi?', sekil: s.ray, baglam: '2 kg kütleli cisim, sürtünmesiz rayın K noktasından serbest bırakılıyor. (g = 10 m/s²)', maddeler: [
      { metin: 'Cisim L noktasından kaç m/s hızla geçer?', adimlar: [{ metin: 'K’de: m g h = 2 × 10 × 20 = 400 J', vurgu: 'K' }, { metin: 'L’de hepsi kinetik: 400 = (1/2) × 2 × ϑ²', vurgu: 'L' }], cevap: 'ϑ = 20 m/s', cevapVurgu: 'L' },
      { metin: 'M noktasında kinetik enerjisi kaç J’dür?', adimlar: [{ metin: 'Potansiyel: 2 × 10 × 15 = 300 J', vurgu: 'M' }], cevap: '400 − 300 = 100 J', cevapVurgu: 'M' },
      { metin: 'Cisim 25 m yüksekteki N noktasına çıkabilir mi?', adimlar: [{ metin: 'N için gereken: 2 × 10 × 25 = 500 J', vurgu: 'N' }], cevap: 'Çıkamaz. Yalnızca 400 J’ü var. Bırakıldığı yükseklikten yukarı çıkamaz.', cevapVurgu: 'K,N' },
    ] }),
    k.soru({ etiket: 'BAZI SENARYOLARDA', etiketRenk: 'C', kod: 'FİZ.10.1.2, FİZ.10.1.3', baslik: 'Kırmızı ışıkta duran araç', sekil: s.fren, baglam: 'Doğrusal yolda giden sürücü 2. saniyede frene basıyor ve ışıkta duruyor. Hız-zaman grafiği verilmiştir.', maddeler: [
      { metin: 'Fren sırasında ivme kaç m/s²’dir?', adimlar: ['a = Δϑ / Δt = (0 − 20) / 4'], cevap: '−5 m/s². Eksi işareti: ivme harekete zıt yönde, araç yavaşlıyor.' },
      { metin: 'Araç frene bastıktan sonra kaç m ilerler?', adimlar: [{ metin: 'Üçgenin alanı: 4 × 20 / 2', vurgu: 'V2' }], cevap: '40 m', cevapVurgu: 'V2' },
      { metin: 'Araç 6 saniyede toplam kaç m ilerler?', adimlar: [{ metin: 'İlk 2 s: 2 × 20 = 40 m', vurgu: 'V1,V2' }], cevap: '40 + 40 = 80 m', cevapVurgu: 'V1,V2' },
    ] }),
    tur(k, { baslik: 'Doğru mu, yanlış mı?', tablo: { buyuk: true, basliklar: ['İfade', 'D / Y'], doldur: 0, satirlar: [
      ['Duvarı iten ama kıpırdatamayan kişi duvar üzerinde iş yapmaz.', 'D'],
      ['kWh güç birimidir.', 'Y'],
      ['Hız 2 katına çıkarsa kinetik enerji de 2 katına çıkar.', 'Y'],
      ['Sürtünme varsa mekanik enerji azalır.', 'D'],
      ['Nükleer enerji yenilenebilen kaynaktır.', 'Y'],
    ] }, maddeler: [
      { metin: 'İfadelerin karşısına D ya da Y yazınız.', cevap: 'Üç yanlış var: 2, 3 ve 5. ifade.' },
      { metin: 'Yanlışları düzeltiniz.', adimlar: ['kWh enerji birimidir. Güç birimi W ve kW’tır.', 'Hız 2 katına çıkarsa kinetik enerji 4 katına çıkar. Çünkü hızın karesi alınır.'], cevap: 'Nükleer enerji yenilenemeyen kaynaktır.' },
    ] }),
    kapanis(k),
  ];
};
