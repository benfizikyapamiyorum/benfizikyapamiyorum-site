/* BFY · Düşüş Görevi — düşey hareket benzetimi (SI), 12 görev, günün teslimatı. Akış: dusus-oyun.js, 3B: dusus3d-v2.js */
(function () {
  'use strict';
  /* y: yükseklik (kasa, tabla ya da kuyu ağzı 0), v: hız (yukarı artı), x: hedefin bırakma hizasına uzaklığı (sağdan gelir, azalır) */
  const DT = 1 / 60, YER = 10, KASA = 3, CEMBER = 2.4, ACILMA = 2.5;
  const tr = (v, n = 1) => { const x = +(+v).toFixed(n); return (Object.is(x, -0) ? 0 : x).toString().replace('.', ',').replace('-', '−'); };
  const kis = (v, a, b) => Math.max(a, Math.min(b, v)), kok = Math.sqrt;
  const sure = (h, v0 = 0, G = YER) => (-v0 + kok(v0 * v0 + 2 * G * h)) / G;   // h metreyi v0 ile aşağı atılarak düşme süresi
  const S = (h, hiz, a = 0) => ({ h, hiz, a });                                 // a: aşağı doğru ilk hız
  const GOREV = [
    { id: 1, ad: 'İlk teslimat', konu: 'Serbest düşme', tur: 'kargo', yer: 'Dünya', ikiz: true, ipucu: true, sefer: [S(20, 5), S(20, 5), S(20, 10)],
      is: 'Dronda 1 kg ve 10 kg’lık iki paket var. Kamyon alttan geçerken ikisini aynı anda kasaya düşür.', fikir: 'Paketler düşerken kamyon ilerlemeye devam eder. Paketi kamyon tam altındayken değil, daha gelmeden bırakmalısın.',
      tah: { soru: 'İki paket aynı anda bırakılıyor. Hangisi önce iner?', sec: ['1 kg', '10 kg', 'Aynı anda'], d: 2, acik: 'Hava direnci yoksa bütün cisimler aynı ivmeyle düşer. Düşme süresi kütleye bağlı değildir.' } },
    { id: 2, ad: 'Hızlı kamyonlar', konu: 'Serbest düşme', tur: 'kargo', yer: 'Dünya', sefer: [S(20, 10), S(45, 10), S(45, 15)],
      is: 'Dron yükseliyor, kamyonlar hızlanıyor. Her seferde bırakma uzaklığını yeniden hesapla.', fikir: 'Önce düşme süresini bul: h = g · t² / 2. Sonra kamyonun bu sürede aldığı yolu hesapla.',
      tah: { soru: '45 metreden serbest düşme kaç saniye sürer?', sec: ['3 s', '4,5 s', '9 s'], d: 0, acik: '45 = 10 · t² / 2 eşitliğinden t² = 9, t = 3 s.' } },
    { id: 3, ad: 'Çarpma hızı', konu: 'Serbest düşme', tur: 'ayar', ne: 'h', yer: 'Dünya', birim: 'm', ad2: 'Yükseklik', alt: 1, ust: 60, ilk: 30, sefer: [{ hedef: 10 }, { hedef: 20 }, { hedef: 30 }], hedefAd: 'Çarpma hızı', hedefBirim: 'm/s', tol: 1, ince: .3,
      is: 'Paketin yere istenen hızla çarpması gerekiyor. Doğru yüksekliği ayarla ve bırak.', fikir: 'Hız her saniye 10 m/s artar. İstenen hızdan süreyi, süreden yüksekliği bulabilirsin.',
      tah: { soru: 'Çarpma hızının iki katına çıkması için yükseklik kaç katına çıkmalı?', sec: ['2', '4', '8'], d: 1, acik: 'v² = 2 · g · h olduğundan hız 2 katına çıkarsa yükseklik 4 katına çıkar: 10 m/s için 5 m, 20 m/s için 20 m.' } },
    { id: 4, ad: 'Tepe noktası', konu: 'Atışlar', tur: 'ayar', ne: 'v', yer: 'Dünya', birim: 'm/s', ad2: 'İlk hız', alt: 1, ust: 35, ilk: 15, sefer: [{ hedef: 5 }, { hedef: 20 }, { hedef: 45 }], hedefAd: 'Tepe noktası', hedefBirim: 'm', tol: 1.6, ince: .3,
      is: 'Topu yukarı fırlat. En fazla istenen yüksekliğe kadar çıkıp geri dönsün.', fikir: 'Top yükselirken hızı her saniye 10 m/s azalır. Tepe noktasında hızı bir an için sıfır olur.',
      tah: { soru: 'Top tepe noktasındayken ivmesi kaç m/s²’dir?', sec: ['0', '5', '10'], d: 2, acik: 'Tepede hız sıfırdır ama yer çekimi sürdüğü için ivme yine aşağı doğru 10 m/s²’dir.' } },
    { id: 5, ad: 'Çemberin içinden', konu: 'Atışlar', tur: 'cember', yer: 'Dünya', v0: 30, sefer: [{ H: 45, hiz: 10 }, { H: 40, hiz: 10 }, { H: 25, hiz: 10 }],
      is: 'Top hep 30 m/s ile yukarı çıkıyor. Dronun taşıdığı çember tepeden geçerken top da orada olsun.', fikir: 'Top aynı yükseklikten iki kez geçer: çıkarken ve inerken. İkisi de sayılır.',
      tah: { soru: '30 m/s ile yukarı atılan top 40 m yükseklikten hangi saniyelerde geçer?', sec: ['1 ve 5', '2 ve 4', 'yalnız 3'], d: 1, acik: '40 = 30t − 5t² eşitliğinin iki çözümü vardır: t = 2 s (çıkarken) ve t = 4 s (inerken).' } },
    { id: 6, ad: 'Aşağı fırlat', konu: 'Atışlar', tur: 'kargo', yer: 'Dünya', sakla: true, sefer: [S(15, 10, 10), S(30, 10, 5), S(40, 15, 10)],
      is: 'Dron paketi bu kez aşağı doğru hızla atıyor. Uzaklık göstergesi kapalı: yoldaki metre çizgilerine bak.', fikir: 'İlk hız varsa h = v₀ · t + g · t² / 2. Paket daha kısa sürede iner.',
      tah: { soru: 'Paket 5 m/s ilk hızla aşağı atılıyor. 30 metreyi kaç saniyede iner?', sec: ['1 s', '2 s', '3 s'], d: 1, acik: '30 = 5t + 5t² eşitliğini t = 2 sağlar: 10 + 20 = 30.' } },
    { id: 7, ad: 'Derin kuyu', konu: 'Ölçüm', tur: 'olc', ne: 'h', yer: 'Dünya', kuyu: true, tekrar: 3, birim: 'm', ad2: 'Derinlik', alt: 5, ust: 80, adim: 1, ilk: 10, tol: .25, ince: .1,
      is: 'Kuyuya taş bırak, suya çarpınca kronometreyi durdur. Üç ölçümden kuyunun derinliğini bul.', fikir: 'Tepki süren ölçüme karışır. Ölçümü yinelemek hatayı azaltır. Sesin yukarı çıkma süresini yok sayıyoruz.',
      tah: { soru: 'Taş 3 saniyede suya çarpıyor. Kuyu kaç metre derindir?', sec: ['15 m', '30 m', '45 m'], d: 2, acik: 'h = 10 · 3² / 2 = 45 m.' } },
    { id: 8, ad: 'Kızıl gezegen', konu: 'Gezegenler', tur: 'olc', ne: 'g', yer: 'Mars', tekrar: 3, g: 3.7, h: 30, birim: 'm/s²', ad2: 'g', alt: 1, ust: 12, adim: .1, ilk: 6, tol: .15, ince: .05,
      is: 'Bu gezegende yer çekimi ivmesini bilmiyorsun. Paketi 30 metreden bırak, süreyi ölç, g’yi hesapla.', fikir: 'h = g · t² / 2 eşitliğinden g = 2h / t² bulunur.',
      tah: { soru: 'Aynı yükseklikten düşme daha uzun sürüyorsa g nasıldır?', sec: ['Daha küçük', 'Aynı', 'Daha büyük'], d: 0, acik: 'g = 2h / t² olduğundan süre uzadıkça g küçülür.' } },
    { id: 9, ad: 'Ay’da teslimat', konu: 'Gezegenler', tur: 'kargo', yer: 'Ay', g: 1.6, sefer: [S(20, 4), S(5, 6), S(20, 6)],
      is: 'Ay’dasın: g = 1,6 m/s². Hava olmadığı için dron uçamaz, paketi vinç tutuyor. Araca yetiştir.', fikir: 'Bağıntı aynı, yalnızca g değişti. Düşme çok daha yavaş olacak.',
      tah: { soru: 'Ay’da çekiç ile tüy aynı anda bırakılırsa ne olur?', sec: ['Çekiç önce iner', 'Birlikte iner', 'Tüy asılı kalır'], d: 1, acik: 'Ay’da hava direnci olmadığı için ikisi birlikte iner. Apollo 15 ekibi bu deneyi 1971’de Ay’da yaptı.' } },
    { id: 10, ad: 'Limit hız', konu: 'Hava direnci', tur: 'ayar', ne: 'm', yer: 'Dünya', k: .5, birim: 'kg', ad2: 'Kütle', alt: 1, ust: 60, ilk: 10, sefer: [{ hedef: 10, h: 60 }, { hedef: 20, h: 100 }, { hedef: 30, h: 150 }], hedefAd: 'Limit hız', hedefBirim: 'm/s', tol: 1.2, ince: .7,
      is: 'Bu kez hava var. Direnç kuvveti 0,5 · v². Paketin kütlesini öyle seç ki istenen limit hızla insin.', fikir: 'Hız arttıkça direnç büyür. Direnç ağırlığa eşit olunca paket artık hızlanmaz.',
      tah: { soru: 'Paket limit hızla düşerken ivmesi kaçtır?', sec: ['0', '5 m/s²', '10 m/s²'], d: 0, acik: 'Limit hızda direnç ağırlığa eşittir. Net kuvvet ve ivme sıfırdır, hız sabit kalır.' } },
    { id: 11, ad: 'Paraşüt', konu: 'Hava direnci', tur: 'parasut', yer: 'Dünya', h: 400, vl: 50, vp: 5, vMax: 6, T: 36, hizli: 21,
      is: 'Paketi 400 metreden bırak. Paraşütü öyle bir anda aç ki yere en çok 6 m/s ile insin, ama vakit de kaybetmesin.', fikir: 'Paraşüt direnci bir anda büyütür: direnç ağırlığı aşar ve paket yavaşlar. Yavaşlamak için de yol gerekir.',
      tah: { soru: 'Paraşüt açılıp paket yavaşlarken net kuvvet hangi yöndedir?', sec: ['Aşağı', 'Yukarı', 'Sıfırdır'], d: 1, acik: 'Paket aşağı giderken yavaşlıyorsa ivmesi ve net kuvvet yukarı doğrudur: direnç ağırlıktan büyüktür.' } },
    { id: 12, ad: 'Hareketli platform', konu: 'Hava direnci', tur: 'parasut', yer: 'Dünya', h: 300, vl: 50, vp: 5, vMax: 6, T: 60, plat: { hiz: 5, x0: 130, yari: 15, orta: 5 },
      is: 'Uzun bir taşıyıcı 5 m/s ile yaklaşıyor. Paketi 300 metreden bırak, paraşütle yavaşlat ve platformun üstüne indir.', fikir: 'Paraşütsüz hızlı, paraşütle yavaş inersin. Paraşütü ne zaman açacağın toplam süreyi belirler.',
      tah: { soru: 'Paraşüt açıkken paket 5 m/s sabit hızla iniyor. 50 metreyi kaç saniyede iner?', sec: ['5 s', '10 s', '25 s'], d: 1, acik: 'Hız sabitse süre = yol / hız = 50 / 5 = 10 s.' } }
  ];
  const seferN = g => g.sefer ? g.sefer.length : g.tekrar || 1, gez = g => g.g || YER;

  /* bir seferin kurulumu. ay: kaydırıcının değeri, gizli: ölçülecek derinlik */
  function kur(g, i, ay, gizli) {
    const q = g.sefer ? g.sefer[i] : {}, d = { y: 0, v: 0, x: null, t: 0, ta: null, uc: false, tepe: 0, taban: 0, hiz: 0 };
    if (g.tur === 'kargo') { d.y = q.h; d.v = -q.a; d.hiz = q.hiz; d.x = q.hiz * (sure(q.h, q.a, gez(g)) + 3.4); }
    else if (g.tur === 'cember') { d.v = g.v0; d.hiz = q.hiz; const D = g.v0 * g.v0 - 2 * YER * q.H; d.x = q.hiz * ((g.v0 + kok(Math.max(0, D))) / YER + 2.8); }
    else if (g.tur === 'ayar') { d.y = g.ne === 'h' ? ay : q.h || 0; d.v = g.ne === 'v' ? ay : 0; }
    else if (g.tur === 'olc') { d.y = g.h || 0; if (g.kuyu) d.taban = -gizli; }
    else { d.y = g.h; if (g.plat) { d.hiz = g.plat.hiz; d.x = g.plat.x0; } }
    d.y0 = d.y; d.v0 = d.v; return d;
  }
  /* havanın yavaşlatma ivmesinin büyüklüğü */
  function direnc(d, g, ay) {
    if (g.k) return g.k * d.v * d.v / ay; if (!g.vl) return 0; const s = d.ta === null ? 0 : kis((d.t - d.ta) / ACILMA, 0, 1);
    return YER * d.v * d.v * (1 / (g.vl * g.vl) + s * s * s * (1 / (g.vp * g.vp) - 1 / (g.vl * g.vl)));
  }
  const ivme = (d, g, ay) => -gez(g) - Math.sign(d.v) * direnc(d, g, ay);
  /* bir adım; sefer bittiyse sonucu döndürür */
  function adim(d, g, i, ay, dt = DT) {
    const e = { y: d.y, v: d.v, x: d.x, t: d.t }, q = g.sefer ? g.sefer[i] : null;
    if (d.x !== null) d.x -= d.hiz * dt;
    if (!d.uc) return d.x !== null && d.x < -(g.plat ? g.plat.yari : 4) - 1 ? { ok: false, kacti: true, x: d.x, t: 0, v: 0 } : null;
    const a = ivme(d, g, ay); d.y += d.v * dt + a * dt * dt / 2; d.v += a * dt; d.t += dt; if (d.y > d.tepe) d.tepe = d.y;
    if (g.tur === 'cember') {
      const w = q.H, tepe = g.v0 * g.v0 / (2 * YER); let f = null; if (tepe - w < .5) { if (e.v > 0 && d.v <= 0) f = e.v / (e.v - d.v); } else if ((e.y - w) * (d.y - w) <= 0 && e.y !== d.y) f = (w - e.y) / (d.y - e.y);
      if (f !== null) { const x = e.x + (d.x - e.x) * f, r = { ok: Math.abs(x) <= CEMBER, orta: Math.abs(x) <= .9, x, t: e.t + dt * f, v: e.v + (d.v - e.v) * f, cik: e.v > 0 }; if (r.ok) d.gec = r; else if (!d.gec && (!d.iska || Math.abs(x) < Math.abs(d.iska.x))) d.iska = r; }
      return d.y <= 0 ? d.gec || d.iska : null;
    }
    if (d.y > d.taban) return g.T && d.t > g.T ? { ok: false, gec: true, t: d.t, v: d.v, x: d.x } : null;
    const f = (e.y - d.taban) / (e.y - d.y), r = { t: e.t + dt * f, v: Math.abs(e.v + (d.v - e.v) * f), x: d.x === null ? null : e.x + (d.x - e.x) * f }; d.y = d.taban;
    if (g.tur === 'kargo') { r.ok = Math.abs(r.x) <= KASA; r.orta = Math.abs(r.x) <= .9; }
    else if (g.tur === 'ayar') { r.olcum = g.ne === 'v' ? d.v0 * d.v0 / (2 * YER) : r.v; r.fark = r.olcum - q.hedef; r.ok = Math.abs(r.fark) <= g.tol; r.orta = Math.abs(r.fark) <= g.ince; }
    else if (g.tur === 'parasut') { r.yavas = r.v <= g.vMax; r.ustunde = !g.plat || Math.abs(r.x) <= g.plat.yari; r.ok = r.yavas && r.ustunde; r.orta = r.ok && (g.plat ? Math.abs(r.x) <= g.plat.orta : r.t <= g.hizli); }
    return r;
  }
  /* bırakma uzaklığı: doğru an hedefin kaç metre uzakta olduğu an */
  function dogruX(g, i) { const q = g.sefer[i]; if (g.tur === 'kargo') return [q.hiz * sure(q.h, q.a, gez(g))]; const D = Math.max(0, g.v0 * g.v0 - 2 * YER * q.H), a = [(g.v0 - kok(D)) / YER, (g.v0 + kok(D)) / YER]; return (D < 1e-6 ? [a[0]] : a).map(t => t * q.hiz); }
  const gerek = g => g.tur === 'olc' ? 1 : Math.ceil(seferN(g) * .6);
  function degerlendir(g, L, cevap, gercek) {
    if (g.tur === 'olc') { const f = cevap / gercek - 1; return { fark: f, ok: Math.abs(f) <= g.tol, ince: Math.abs(f) <= g.ince, isabet: Math.abs(f) <= g.tol ? 1 - Math.abs(f) / g.tol * .5 : 0, cevap, gercek }; }
    const n = seferN(g), k = L.filter(x => x.ok).length, ok = k >= gerek(g), o = L.filter(x => x.orta).length; return { gecti: k, n, orta: o, ok, ince: g.tur === 'kargo' || g.tur === 'cember' ? k === n : o === n, isabet: ok ? (k + o) / (2 * n) : 0 };
  }

  /* günün teslimatı: tarihten üretilir, herkeste aynıdır */
  const tohum = t => { let h = 2166136261; for (const c of t) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = Math.imul(h ^ h >>> 15, h | 1); h ^= h + Math.imul(h ^ h >>> 7, h | 61); return ((h ^ h >>> 14) >>> 0) / 4294967296; }; };
  const HAVUZ = [[5, 0, 1], [20, 0, 2], [45, 0, 3], [15, 10, 1], [30, 5, 2], [40, 10, 2], [60, 5, 3]];
  function gunluk(gun) {
    const r = tohum('dusus' + gun), L = []; let e = ''; while (L.length < 5) { const p = HAVUZ[Math.floor(r() * HAVUZ.length)], v = [5, 10, 15][Math.floor(r() * 3)], k = p[0] + '/' + v; if (k === e || L.some(x => x.h + '/' + x.hiz === k)) continue; L.push(S(p[0], v, p[1])); e = k; }
    const g = { id: 0, gun, ad: 'Günün teslimatı', konu: 'Beş kamyon', tur: 'kargo', yer: 'Dünya', sefer: L, is: 'Bugünün beş kamyonu herkeste aynı. Her seferde yükseklik, hız ya da paketin ilk hızı değişiyor.', fikir: 'Önce düşme süresi, sonra kamyonun yolu. İlk hız varsa süre kısalır.' };
    const q = L[Math.floor(r() * 5)], t = Math.round(sure(q.h, q.a)), D = q.hiz * t, F = [...new Set([D, D + q.hiz, D > q.hiz ? D - q.hiz : D + 2 * q.hiz])].sort((a, b) => a - b);
    g.tah = { soru: q.h + ' m yükseklikten' + (q.a ? ' ' + q.a + ' m/s ile aşağı atılan' : ' serbest bırakılan') + ' paket inerken ' + q.hiz + ' m/s hızlı kamyon kaç metre yol alır?', sec: F.map(x => x + ' m'), d: F.indexOf(D), acik: 'Paket ' + t + ' s’de iner' + (q.a ? ' (' + q.h + ' = ' + q.a + ' · ' + t + ' + 5 · ' + t * t + ')' : ' (' + q.h + ' = 5 · ' + t * t + ')') + '. Kamyon ' + q.hiz + ' · ' + t + ' = ' + D + ' m yol alır.' };
    return g;
  }
  const derinlik = r => 20 + 5 * Math.floor(r * 9);   // kuyu: 20–60 m
  const API = { DT, YER, KASA, CEMBER, GOREV, tr, kis, sure, kur, adim, ivme, direnc, dogruX, degerlendir, gerek, seferN, gez, gunluk, derinlik };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else window.BFY_DUSUS = API;
})();
