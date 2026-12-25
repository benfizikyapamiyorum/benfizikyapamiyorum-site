/* BFY · Denizaltı Kaptanı — dalış benzetimi (SI), 12 görev, günün dalışı, çözümleme. Akış: deniz-oyun.js, 3B: deniz3d-v2.js */
(function () {
  'use strict';
  /* Gemi: hacim 10 m³, tank boşken 9000 kg. Derinlik h geminin ortasından ölçülür, aşağısı artı. g = 10 N/kg. */
  const DT = 1 / 60, YER = 10, V = 10, M0 = 9000, TANK = 2400, ADIM = 50, ARA = .1, BOY = 2.4, UZUN = 4.5, P0 = 100, K1 = 800, K2 = 1200;
  const tr = (v, n = 1) => { const x = +(+v).toFixed(n); return (Object.is(x, -0) ? 0 : x).toString().replace('.', ',').replace('-', '−'); };
  const bin = v => Math.abs(v) < 9999.5 ? tr(v, 0) : Math.round(v).toString().replace(/\B(?=(\d{3})+$)/g, '.'), kis = (v, a, b) => Math.max(a, Math.min(b, v));
  /* suyun özkütlesi: gemi sınırdan geçerken gövdenin ne kadarı yeni sudaysa o oranda değişir */
  function rho(g, x) { let r = g.su[0][1]; for (let i = 1; i < g.su.length; i++) r += (g.su[i][1] - g.su[i - 1][1]) * kis((x - g.su[i][0]) / UZUN + .5, 0, 1); return r; }
  const kutle = (d, g) => M0 + d.b + (d.yuk ? g.yuk.m : 0), hacim = (d, g) => V + (d.yuk ? g.yuk.V : 0);
  function kuvvet(d, g) { const f = kis((d.h + BOY / 2) / BOY, 0, 1); return { G: kutle(d, g) * YER, F: rho(g, d.x) * hacim(d, g) * f * YER, f }; }
  const denge = (g, x, yuk) => rho(g, x) * (V + (yuk ? g.yuk.V : 0)) - M0 - (yuk ? g.yuk.m : 0);
  const basinc = (g, d) => rho(g, d.x) * YER * Math.max(0, d.h) / 1000;   // sıvı basıncı, kPa
  const bas = g => ({ x: 0, h: g.h0, v: 0, b: g.b0, yuk: false, pz: 0 });
  /* k: 1 su al, −1 su bas, 0 pompa kapalı. Basar basmaz bir adım, sonra 0,1 saniyede bir adım. */
  function pompa(d, k, dt) { if (!k) { d.pz = 0; return; } d.pz -= dt; if (d.pz <= 0) { d.b = kis(d.b + k * ADIM, 0, TANK); d.pz += ARA; } }
  function adim(d, k, g, dt = DT) {
    pompa(d, k, dt); const q = kuvvet(d, g), a = (q.G - q.F - K1 * d.v - K2 * d.v * Math.abs(d.v)) / kutle(d, g);
    d.v += a * dt; d.h += d.v * dt; d.x += (g.hiz || 0) * dt; const alt = g.dip - 1.35 - (d.yuk ? .75 : 0); if (d.h > alt) { d.h = alt; if (d.v > 0) d.v = 0; } return d;
  }

  const H = (L, x0 = 45, ara = 40, r = 3) => L.map((h, i) => ({ x: x0 + i * ara, h, r }));
  const TATLI = 1000, DENIZ = 1030, TUZ = 1100;
  const GOREV = [
    { id: 1, ad: 'Dal ve dur', konu: 'Yüzme, batma', tur: 'dur', su: [[0, TATLI]], h0: .96, b0: 0, dip: 20, T: 60, hizli: 26, tol: 1.5, dur: [{ h: 10 }], ipucu: true,
      is: 'Tanka su al, 10 metreye in ve orada askıda kal.', fikir: 'Ağırlık kaldırma kuvvetinden büyükse batarsın, küçükse yükselirsin. İkisi eşitse gemi askıda kalır.',
      tah: { soru: 'Gemi suyun içinde hareketsiz duruyorsa kuvvetler nasıldır?', sec: ['Fk > G', 'Fk = G', 'Fk < G'], d: 1, acik: 'Hareketsiz gemide yukarı ve aşağı kuvvetler dengededir: Fk = G.' } },
    { id: 2, ad: 'Halkaların içinden', konu: 'Yüzme, batma', tur: 'rota', su: [[0, TATLI]], h0: 8, b0: 1000, dip: 26, hiz: 5, sakla: true, halka: H([8, 11, 14, 11, 7, 10]),
      is: 'Gemi 5 m/s ile kendiliğinden ilerliyor. Tankı kullanarak halkaların içinden geç.', fikir: 'Dengeden çıkınca gemi hemen değil, yavaş yavaş hızlanır. Hedefe varmadan tankı dengeye geri getir.',
      tah: { soru: 'Kütlesi 10.000 kg, hacmi 10 m³ olan geminin özkütlesi kaç kg/m³?', sec: ['100', '1000', '10.000'], d: 1, acik: 'Özkütle = kütle / hacim = 10.000 / 10 = 1000 kg/m³. Tatlı suyla aynı: gemi askıda kalır.' } },
    { id: 3, ad: 'Tek ayar', konu: 'Yüzme, batma', tur: 'ayar', su: [[0, TATLI]], h0: 12, b0: 0, dip: 24, T: 8, tol: 1.5, ince: .2, gizli: ['F', 'ro'],
      is: 'Gemi 12 metrede halatla bağlı. Tanktaki suyu ayarla, sonra halatı çöz. Pompa bir daha çalışmayacak.', fikir: 'Boş gemi 9000 kg, hacmi 10 m³, suyun özkütlesi 1000 kg/m³. Gemi kendi hacmi kadar suyun kütlesine eşit olmalı.',
      tah: { soru: 'Askıda kalmak için tankta kaç kg su olmalı?', sec: ['900 kg', '1000 kg', '1900 kg'], d: 1, acik: 'Geminin yerini aldığı suyun kütlesi 1000 · 10 = 10.000 kg. Boş gemi 9000 kg olduğuna göre tankta 1000 kg su gerekir.' } },
    { id: 4, ad: 'Basınçtan derinlik', konu: 'Sıvı basıncı', tur: 'dur', su: [[0, TATLI]], h0: .96, b0: 0, dip: 32, T: 75, hizli: 38, tol: 1.5, dur: [{ h: 20 }], gizli: ['h'],
      is: 'Derinlik göstergesi bozuk, yalnızca basınç göstergen çalışıyor. 20 metre derinliği bul ve orada dur.', fikir: 'Sıvı basıncı = derinlik · özkütle · g. Tatlı suda her metrede 10 kPa artar.',
      tah: { soru: 'Tatlı suda 20 m derinlikte sıvı basıncı kaç kPa’dır?', sec: ['20 kPa', '200 kPa', '2000 kPa'], d: 1, acik: '20 · 1000 · 10 = 200.000 Pa = 200 kPa.' } },
    { id: 5, ad: 'Hava da basıyor', konu: 'Sıvı basıncı', tur: 'dur', su: [[0, TATLI]], h0: .96, b0: 0, dip: 36, T: 85, hizli: 46, tol: 1.5, dur: [{ h: 25 }], gizli: ['h'], toplam: true,
      is: 'Bu gösterge toplam basıncı ölçüyor: açık hava basıncı artı sıvı basıncı. 25 metre derinliği bul.', fikir: 'Deniz düzeyinde açık hava basıncını 100 kPa alıyoruz. Gösterge su yüzeyinde bile 100 kPa gösterir.',
      tah: { soru: '25 m derinlikte toplam basınç kaç kPa’dır?', sec: ['250 kPa', '350 kPa', '2600 kPa'], d: 1, acik: 'Sıvı basıncı 25 · 10 = 250 kPa. Açık hava basıncı eklenince 250 + 100 = 350 kPa.' } },
    { id: 6, ad: 'Gövde sınırı', konu: 'Sıvı basıncı', tur: 'rota', su: [[0, TATLI]], h0: 16, b0: 1000, dip: 38, hiz: 5, sinir: 300, halka: H([16, 20, 25, 27, 26, 21, 17]),
      is: 'Gövden en çok 300 kPa sıvı basıncına dayanıyor. Halkalar sınıra yakın: daha derine kaçma.', fikir: 'Basınç yalnızca derinliğe ve suyun özkütlesine bağlıdır. Geminin büyüklüğü sonucu değiştirmez.',
      tah: { soru: 'Tatlı suda en çok kaç metreye inebilirsin?', sec: ['3 m', '30 m', '300 m'], d: 1, acik: 'Her metrede sıvı basıncı 10 kPa artar: 300 / 10 = 30 m.' } },
    { id: 7, ad: 'Nehirden denize', konu: 'Suyun özkütlesi', tur: 'rota', su: [[0, TATLI], [95, DENIZ]], h0: 12, b0: 1000, dip: 26, hiz: 5, halka: H([12, 12, 12, 12, 12, 12]),
      is: 'Halkaların hepsi 12 metrede. Ama yolun yarısında nehir bitiyor, deniz başlıyor.', fikir: 'Fk = suyun özkütlesi · batan hacim · g. Su değişince kaldırma kuvveti de değişir, geminin ağırlığı değişmez.',
      tah: { soru: 'Denize geçince kaldırma kuvveti ne olur?', sec: ['Azalır', 'Değişmez', 'Artar'], d: 2, acik: 'Deniz suyunun özkütlesi daha büyüktür. Fk 100 kN’den 1030 · 10 · 10 = 103.000 N = 103 kN’ye çıkar. Askıda kalmak için 300 kg su almak gerekir.' } },
    { id: 8, ad: 'Tuz gölü', konu: 'Suyun özkütlesi', tur: 'rota', su: [[0, DENIZ], [95, TUZ], [215, TATLI]], h0: 12, b0: 1300, dip: 28, hiz: 5, halka: H([12, 14, 14, 12, 12, 14, 14, 12]),
      is: 'Önce deniz, sonra çok tuzlu su, sonunda tatlı su. Her sınırda tankını yeni suya göre ayarla.', fikir: 'Askıda kalan geminin özkütlesi, içinde bulunduğu suyun özkütlesine eşittir.',
      tah: { soru: 'Özkütlesi 1100 kg/m³ olan suda askıda kalan geminin toplam kütlesi kaç kg’dır?', sec: ['10.000 kg', '11.000 kg', '12.100 kg'], d: 1, acik: 'Hacim 10 m³: 1100 · 10 = 11.000 kg. Boş gemi 9000 kg, demek ki tankta 2000 kg su olmalı.' } },
    { id: 9, ad: 'Bilinmeyen su', konu: 'Suyun özkütlesi', tur: 'dur', su: [[0, 1060]], h0: .84, b0: 0, dip: 26, T: 70, hizli: 32, tol: 1.5, dur: [{ h: 14 }], gizli: ['F', 'su'],
      is: 'Bu gölün özkütlesi bilinmiyor, Fk göstergesi de kapalı. 14 metrede askıda kal, suyun özkütlesini geminden oku.', fikir: 'Askıda kalabildiğin anda geminin özkütlesi suyunkine eşittir. Gemi böylece bir ölçü aletine dönüşür.',
      tah: { soru: '10 m³’lük gemi bu suda 10.600 kg iken askıda kalıyor. Suyun özkütlesi kaç kg/m³?', sec: ['1000', '1060', '1160'], d: 1, acik: 'Askıda kalan geminin özkütlesi suyunkine eşittir: 10.600 / 10 = 1060 kg/m³.' } },
    { id: 10, ad: 'Batıktaki sandık', konu: 'Derin görev', tur: 'dur', su: [[0, TATLI]], h0: 12, b0: 1000, dip: 24, T: 85, hizli: 45, tol: 1.5, yuk: { m: 400, V: .1 }, dur: [{ h: 21.6, tol: .9, tut: 1, al: true }, { h: 8 }],
      is: 'Dibe in, 400 kg’lık sandığı kancaya al. Sonra 8 metreye çıkıp askıda kal.', fikir: 'Sandık gemiyi ağırlaştırır, ama kendisi de su içinde yer kapladığı için bir miktar kaldırma kuvveti ekler.',
      tah: { soru: 'Sandık 400 kg ve 0,1 m³. Askıda kalmak için tanktan kaç kg su basmalısın?', sec: ['100 kg', '300 kg', '400 kg'], d: 1, acik: 'Sandığın yerini aldığı su 1000 · 0,1 = 100 kg. Fazlalık 400 − 100 = 300 kg’dır; o kadar su basılır.' } },
    { id: 11, ad: 'Dar geçit', konu: 'Derin görev', tur: 'rota', su: [[0, TATLI], [95, DENIZ], [215, TUZ]], h0: 14, b0: 1000, dip: 38, hiz: 5, sinir: 309, halka: H([14, 18, 21, 24, 21, 17, 21, 24], 45, 40, 2.6),
      is: 'Üç farklı su, dar halkalar ve basınç sınırı aynı dalışta. Sınır 309 kPa.', fikir: 'Özkütle büyüdükçe aynı derinlikte sıvı basıncı da büyür. Sınır derinliği sudan suya değişir.',
      tah: { soru: 'Özkütlesi 1030 kg/m³ olan denizde 309 kPa hangi derinliktedir?', sec: ['27 m', '30 m', '31 m'], d: 1, acik: 'Her metrede 10,3 kPa artar: 309 / 10,3 = 30 m. Daha tuzlu suda aynı basınca daha sığda ulaşılır.' } },
    { id: 12, ad: 'Karanlık dalış', konu: 'Derin görev', tur: 'dur', su: [[0, DENIZ]], h0: .9, b0: 0, dip: 34, T: 110, hizli: 62, tol: 1.5, dur: [{ h: 20 }, { h: 10 }], gizli: ['h', 'F', 'G', 'ro'], toplam: true,
      is: 'Denizdesin. Yalnızca toplam basınç göstergesi çalışıyor. Önce 20 metrede, sonra 10 metrede dur.', fikir: 'Toplam basınçtan açık hava basıncını çıkar, kalanı metre başına düşen basınca böl.',
      tah: { soru: 'Denizde 20 m derinlikte toplam basınç kaç kPa’dır?', sec: ['206 kPa', '306 kPa', '2160 kPa'], d: 1, acik: 'Sıvı basıncı 20 · 1030 · 10 = 206.000 Pa = 206 kPa. Açık hava basıncıyla birlikte 306 kPa.' } }
  ];
  const sonX = g => g.halka[g.halka.length - 1].x + 4;
  for (const g of GOREV) if (g.tur === 'rota') g.T = sonX(g) / g.hiz;

  /* günün dalışı: tarihten üretilir, herkeste aynıdır */
  const tohum = t => { let h = 2166136261; for (const c of t) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = Math.imul(h ^ h >>> 15, h | 1); h ^= h + Math.imul(h ^ h >>> 7, h | 61); return ((h ^ h >>> 14) >>> 0) / 4294967296; }; };
  const SULAR = [[TATLI, 'tatlı su'], [DENIZ, 'deniz suyu'], [TUZ, 'çok tuzlu su']];
  function gunluk(gun) {
    const r = tohum('deniz' + gun), sec = L => L[Math.floor(r() * L.length)], i0 = Math.floor(r() * 3), i1 = (i0 + 1 + Math.floor(r() * 2)) % 3, a = SULAR[i0][0], b = SULAR[i1][0], L = [10 + Math.floor(r() * 7)];
    while (L.length < 9) { const y = L[L.length - 1] + sec([-5, -4, -3, 3, 4, 5]); if (y >= 7 && y <= 25) L.push(y); }
    const sx = 95 + 40 * Math.floor(r() * 4), j = Math.round((sx - 55) / 40); L[j + 1] = L[j]; for (let i = j + 2; i < 9; i++) { const f = L[i] - L[i - 1]; if (Math.abs(f) > 5) L[i] = L[i - 1] + 5 * Math.sign(f); }   // sınırın iki yanındaki halkalar aynı derinlikte
    const g = { id: 0, gun, ad: 'Günün dalışı', konu: 'Rota', tur: 'rota', su: [[0, a], [sx, b]], h0: L[0], b0: a * V - M0, dip: 34, hiz: 5, halka: H(L, 45, 40, 2.8), is: 'Bugünün rotası herkeste aynı. Yolda su değişiyor: tankını yeni suya göre ayarla.', fikir: 'Suyun özkütlesi büyüyorsa su al, küçülüyorsa su bas.' };
    g.T = sonX(g) / g.hiz; const D = b * V - M0, S = [...new Set([D, Math.abs(b - a) * V, D + 300])].sort((x, y) => x - y); while (S.length < 3) S.push(S[S.length - 1] + 400);
    g.tah = { soru: 'Rota ' + SULAR[i1][1] + 'da bitiyor (' + b + ' kg/m³). Orada askıda kalmak için tankta kaç kg su olmalı?', sec: S.map(x => bin(x) + ' kg'), d: S.indexOf(D), acik: 'Yeni suda geminin kütlesi ' + b + ' · 10 = ' + bin(b * V) + ' kg olmalı. Boş gemi 9000 kg: tankta ' + bin(D) + ' kg su gerekir.' };
    return g;
  }

  /* dalışı değerlendir. iz: { h, v, b, G, F }; gecis: halka farkları; dura: tamamlanan durak anları */
  function degerlendir(g, iz, ek) {
    const n = iz.h.length - 1, r = { ok: false, ince: false, isabet: 0, t: n * DT, h: iz.h[n], v: iz.v[n], patladi: !!ek.patladi };
    if (g.tur === 'rota') { r.gecti = ek.gecis.filter(x => x.ok).length; r.n = g.halka.length; r.isabet = r.gecti / r.n; r.ok = !r.patladi && r.isabet >= .7; r.ince = r.ok && r.gecti === r.n; }
    else if (g.tur === 'dur') { r.biten = ek.dura.length; r.n = g.dur.length; r.ok = !r.patladi && r.biten === r.n; r.ince = r.ok && r.t <= g.hizli; r.isabet = r.ok ? kis(1 - .5 * (r.t - g.hizli) / (g.T - g.hizli), .5, 1) : 0; }
    else { r.fark = r.h - g.h0; r.ok = Math.abs(r.fark) <= g.tol; r.ince = Math.abs(r.fark) <= g.ince; r.isabet = r.ok ? 1 - Math.abs(r.fark) / g.tol * .5 : 0; }
    return r;
  }
  /* bir adım sonrasının olayları; oyun ve denetleyici aynı kuralı kullanır. ek: { gecis, dura, tut } */
  const yeniEk = () => ({ gecis: [], dura: [], tut: 0, patladi: false });
  function olay(g, d, ek, t) {
    if (g.sinir && basinc(g, d) > g.sinir) { ek.patladi = true; return 'son'; }
    if (g.tur === 'rota') { const q = g.halka[ek.gecis.length]; if (q && d.x >= q.x) { const f = d.h - q.h; ek.gecis.push({ f, h: d.h, v: d.v, t, ok: Math.abs(f) <= q.r - .9, orta: Math.abs(f) <= .7 }); return 'halka'; } return d.x >= sonX(g) ? 'son' : ''; }
    if (g.tur === 'dur') { const q = g.dur[ek.dura.length]; if (Math.abs(d.h - q.h) <= (q.tol || g.tol) && Math.abs(d.v) < .5) ek.tut += DT; else ek.tut = 0; if (ek.tut >= (q.tut || 3)) { ek.dura.push({ t, h: d.h, b: d.b }); ek.tut = 0; if (q.al) d.yuk = true; return ek.dura.length === g.dur.length ? 'son' : 'durak'; } }
    return t >= g.T - 1e-6 ? 'son' : '';
  }
  const API = { DT, V, M0, TANK, ADIM, P0, YER, BOY, GOREV, SULAR, tr, bin, rho, kutle, hacim, kuvvet, denge, basinc, bas, pompa, adim, gunluk, degerlendir, yeniEk, olay };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else window.BFY_DENIZ = API;
})();
