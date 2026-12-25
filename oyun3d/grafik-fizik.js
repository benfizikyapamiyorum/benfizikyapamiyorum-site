/* BFY · Grafik Yarışı — hareket benzetimi (SI), 12 görev, günün grafiği, sürüş çözümlemesi. Akış: grafik-oyun.js, 3B: grafik3d-v2.js */
(function () {
  'use strict';
  const DT = 1 / 60, VUST = 30, HIZLI = 20;   // HIZLI: hız kolunda arabanın istenen hıza geçiş ivmesi
  const tr = (v, n = 1) => { const x = +(+v).toFixed(n); return (Object.is(x, -0) ? 0 : x).toString().replace('.', ',').replace('-', '−'); };
  /* plan: [[t, kol], ...]. mod 'v': kol = istenen hız (m/s), mod 'a': kol = ivme (m/s²). geri yoksa fren arabayı 0'da tutar. */
  function adim(d, k, g, dt = DT) {
    let a = k, v2;
    if (g.mod === 'v') { const f = k - d.v, m = HIZLI * dt; v2 = Math.abs(f) <= m ? k : d.v + Math.sign(f) * m; }
    else { v2 = d.v + a * dt; if (!g.geri && v2 < 1e-9) v2 = 0; v2 = Math.max(g.geri ? -VUST : 0, Math.min(VUST, v2)); if (Math.abs(v2) < 1e-9) v2 = 0; }
    a = (v2 - d.v) / dt; d.x += (d.v + v2) / 2 * dt; d.v = v2; d.a = a; return d;
  }
  const kolAt = (plan, t) => { let k = plan[0][1]; for (const p of plan) if (t >= p[0] - 1e-6) k = p[1]; return k; };
  function kos(g, plan, T = g.T) { const d = { x: 0, v: g.v0 || 0, a: 0 }, o = { x: [0], v: [d.v], k: [] }, n = Math.round(T / DT); for (let i = 0; i < n; i++) { const k = kolAt(plan, i * DT); adim(d, k, g); o.k.push(k); o.x.push(d.x); o.v.push(d.v); } return o; }

  const IV = [-4, -2, 0, 2, 4];
  const GOREV = [
    { id: 1, ad: 'Sabit hızla git', konu: 'Konum–zaman', tur: 'iz', graf: 'x', mod: 'v', kol: [0, 5, 10], v0: 0, T: 12, plan: [[0, 0], [3, 10], [9, 0]], tol: 6, ipucu: true,
      is: 'Ekranda bir konum–zaman grafiği var. Hız kolunu ayarla, arabanın çizgisini bu grafiğe oturt.', fikir: 'Çizgi yataysa araba durur. Çizgi yükseliyorsa araba ilerler; eğim hızı verir.',
      tah: { soru: 'Araba 12 saniyede kaç metre ilerler?', sec: ['60 m', '90 m', '120 m'], d: 0, acik: '3 ile 9. saniye arası 6 s sürer. Hız 10 m/s: 10 · 6 = 60 m.' } },
    { id: 2, ad: 'Dik mi, yatık mı?', konu: 'Konum–zaman', tur: 'iz', graf: 'x', mod: 'v', kol: [0, 5, 10, 15], v0: 5, T: 14, plan: [[0, 5], [4, 15], [8, 0], [10, 5]], tol: 7,
      is: 'Grafiğin eğimi üç kez değişiyor. Eğimi oku, hız kolunu tam köşede değiştir.', fikir: 'Eğim = konumdaki değişim / geçen süre. Dik çizgi büyük hız, yatık çizgi küçük hız demektir.',
      tah: { soru: 'Araba hangi aralıkta en hızlı?', sec: ['0–4 s', '4–8 s', '10–14 s'], d: 1, acik: 'En dik çizgi 4–8 s arasında. Orada araba 4 saniyede yaklaşık 60 m gider: 15 m/s.' } },
    { id: 3, ad: 'Geri dön', konu: 'Konum–zaman', tur: 'iz', graf: 'x', mod: 'v', kol: [-10, -5, 0, 5, 10], geri: true, v0: 0, T: 13, plan: [[0, 0], [1, 10], [6, 0], [8, -10], [11, 0]], tol: 6,
      is: 'Araba önce ilerliyor, duruyor, sonra geri geliyor. Grafiği sürerek çiz.', fikir: 'Aşağı inen çizginin eğimi eksidir: araba ters yönde gider. Hızın işareti yönü gösterir.',
      tah: { soru: 'Yolculuk sonunda yer değiştirme kaç metre?', sec: ['20 m', '50 m', '80 m'], d: 0, acik: 'Araba 50 m ileri, 30 m geri gider. Yer değiştirme 50 − 30 = 20 m, alınan yol 80 m olur.' } },
    { id: 4, ad: 'Düzgün hızlan', konu: 'Hız–zaman', tur: 'iz', graf: 'v', mod: 'a', kol: IV, v0: 0, T: 10, plan: [[0, 0], [1, 2], [6, 0]], tol: 2, ipucu: true,
      is: 'Artık grafik hız–zaman grafiği, elindeki de ivme kolu. Hız çizgini hedef grafiğe oturt.', fikir: 'Hız–zaman grafiğinde eğim ivmedir. Çizgi yataysa araba durmuyor olabilir: hızı değişmiyordur.',
      tah: { soru: '1 ile 6. saniye arasında ivme kaç m/s²?', sec: ['2', '5', '10'], d: 0, acik: 'Hız 5 saniyede 0’dan 10 m/s’ye çıkar: 10 / 5 = 2 m/s².' } },
    { id: 5, ad: 'Dur, kalk', konu: 'Hız–zaman', tur: 'iz', graf: 'v', mod: 'a', kol: IV, v0: 0, T: 15, plan: [[0, 0], [1, 4], [4, 0], [7, -4], [10, 0], [12, 2]], tol: 2.2,
      is: 'Şehir trafiği: hızlan, sabit git, dur, yeniden kalk. Hız çizgini grafikten ayırma.', fikir: 'Hız–zaman grafiğinin altında kalan alan, alınan yolu verir.',
      tah: { soru: '1 ile 7. saniye arasında kaç metre yol alınır?', sec: ['36 m', '54 m', '72 m'], d: 1, acik: 'Üçgenin alanı 3 · 12 / 2 = 18 m, dikdörtgenin alanı 3 · 12 = 36 m. Toplam 54 m.' } },
    { id: 6, ad: 'Eğimi oku', konu: 'Hız–zaman', tur: 'iz', graf: 'v', mod: 'a', kol: IV, v0: 6, T: 15, plan: [[0, 0], [1, 2], [4, 4], [6, 0], [8, -2], [11, -4], [13, 0]], tol: 2.2,
      is: 'Altı köşe, dört farklı eğim. Her köşeden önce sıradaki eğimi hesapla.', fikir: 'İki noktayı seç: hız farkını süre farkına böl. Hız azalıyorsa ivme eksidir.',
      tah: { soru: '4 ile 6. saniye arasında hız kaç m/s artar?', sec: ['4 m/s', '8 m/s', '20 m/s'], d: 1, acik: 'Hız 12’den 20 m/s’ye çıkar, yani 8 m/s artar. İvme 8 / 2 = 4 m/s² olur.' } },
    { id: 7, ad: 'Eksi hız', konu: 'Hız–zaman', tur: 'iz', graf: 'v', mod: 'a', kol: IV, geri: true, v0: 8, T: 12, plan: [[0, 0], [2, -4], [6, 0], [8, 4], [10, 0]], tol: 2.2,
      is: 'Çizgi zaman ekseninin altına iniyor. Araba yavaşlayacak, duracak ve geri gidecek.', fikir: 'Eksenin altındaki hız eksidir: araba ters yönde gider. Çizgi ekseni kestiği anda yön değişir.',
      tah: { soru: 'Araba hangi anda yön değiştirir?', sec: ['2. saniye', '4. saniye', '6. saniye'], d: 1, acik: 'Hız 8 m/s’den her saniye 4 m/s azalır, 2. saniyeden 2 s sonra sıfır olur: 4. saniye.' } },
    { id: 8, ad: 'Kırmızı ışık', konu: 'Alan = yol', tur: 'dur', graf: 'v', mod: 'a', kol: IV, v0: 20, T: 15, D: 100, tol: 4, ince: 1.5, tabela: 'isik',
      is: 'Hızın 20 m/s ve 100 m ileride kırmızı ışık var. Tam çizgide dur.', fikir: 'Durma mesafesi, frenleme sırasında hız–zaman grafiğinin altında kalan üçgenin alanıdır.',
      tah: { soru: '−4 m/s² ile frenlersen durana kadar kaç metre gidersin?', sec: ['25 m', '50 m', '100 m'], d: 1, acik: 'Araba 20 / 4 = 5 s’de durur. Üçgenin alanı 5 · 20 / 2 = 50 m. Frene çizgiden 50 m önce basmak gerekir.' }, cozum: [[0, 0], [2.5, -4]] },
    { id: 9, ad: 'Son durak', konu: 'Alan = yol', tur: 'dur', graf: 'v', mod: 'a', kol: IV, v0: 0, T: 13, D: 100, tol: 5, ince: 1.5, tabela: 'durak',
      is: 'Durak 100 m ileride ve 13 saniyen var. Hızlan, zamanında frenle, durakta dur.', fikir: 'Aynı büyüklükte ivmeyle hızlanıp yavaşlarsan iki üçgenin alanı eşit olur.',
      tah: { soru: '+4 ile hızlanıp −4 ile frenlersen, frene kaçıncı metrede basmalısın?', sec: ['25. metre', '50. metre', '75. metre'], d: 1, acik: 'Hızlanma ve yavaşlama üçgenleri eştir. Yolun yarısı hızlanarak, yarısı yavaşlayarak alınır: 50. metre.' }, cozum: [[0, 4], [5, -4]] },
    { id: 10, ad: 'Öndekine yetiş', konu: 'Alan = yol', tur: 'yakala', graf: 'x', mod: 'a', kol: IV, v0: 10, T: 15, ara: 36, vr: 10, tol: 4, hizli: 10,
      is: 'İkiniz de 10 m/s ile gidiyorsunuz, öndeki araç 36 m ileride. Yanına gel ve hızını onunkine eşitle.', fikir: 'Aradaki fark, iki hız grafiği arasında kalan alan kadar kapanır. Yanına gelince hızlar da eşit olmalı.',
      tah: { soru: 'Öndekine 6 saniyede yetişmek için kaç metre gitmelisin?', sec: ['36 m', '60 m', '96 m'], d: 2, acik: 'Öndeki 6 saniyede 60 m gider. 36 m de aradaki fark var: 60 + 36 = 96 m.' }, cozum: [[0, 4], [3, -4], [6, 0]] },
    { id: 11, ad: 'Eğri çizgi', konu: 'Usta grafik', tur: 'iz', graf: 'x', mod: 'a', kol: IV, v0: 0, T: 15, plan: [[0, 0], [1, 2], [6, 0], [9, -2], [14, 0]], tol: 7,
      is: 'Hedef yine konum–zaman grafiği, ama elinde ivme kolu var. Eğriyi çiz.', fikir: 'Eğim gittikçe dikleşiyorsa hız artıyordur. Düz parçada hız sabittir, yatıklaşan parçada azalır.',
      tah: { soru: '9 ile 14. saniye arasında hız nasıl değişir?', sec: ['Artar', 'Sabit kalır', 'Azalır'], d: 2, acik: 'Çizgi yükselmeye devam eder ama yatıklaşır. Eğim, yani hız azalır.' } },
    { id: 12, ad: 'Göstergesiz sürüş', konu: 'Usta grafik', tur: 'iz', graf: 'v', mod: 'a', kol: IV, v0: 0, T: 14, plan: [[0, 0], [1, 4], [5, 0], [7, -2], [10, 0], [12, -4]], tol: 2.5, kor: true,
      is: 'Kendi çizgin ve hız göstergen kapalı. Grafiği yalnızca eğimini okuyarak sür.', fikir: 'Doğru eğim, doğru anda: ivme kolunu köşelerde değiştirirsen hız kendiliğinden doğru çıkar.',
      tah: { soru: 'İlk 7 saniyede kaç metre yol alınır?', sec: ['32 m', '64 m', '96 m'], d: 1, acik: 'Üçgen 4 · 16 / 2 = 32 m, dikdörtgen 2 · 16 = 32 m. Toplam 64 m.' } }
  ];

  /* günün grafiği: tarihten üretilir, herkeste aynıdır */
  const tohum = t => { let h = 2166136261; for (const c of t) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = Math.imul(h ^ h >>> 15, h | 1); h ^= h + Math.imul(h ^ h >>> 7, h | 61); return ((h ^ h >>> 14) >>> 0) / 4294967296; }; };
  function gunluk(gun) {
    const r = tohum('grafik' + gun), geri = r() < .4;
    for (let dene = 0; dene < 4000; dene++) {
      let v = 2 * Math.floor(r() * (geri ? 5 : 6)), t = 1, k0 = 0, eksi = 0, buyuk = v; const v0 = v, plan = [[0, 0]], alt = geri ? -12 : 0; let ok = true;
      while (t < 13) { const L = IV.filter(k => k !== k0 && Math.abs(k - k0) <= 4), k = L[Math.floor(r() * L.length)], s = 2 + Math.floor(r() * 2), y = v + k * s; if (y < alt || y > 24 || (!geri && k === 0 && v === 0)) { ok = false; break; } plan.push([t, k]); t += s; v = y; k0 = k; eksi = Math.min(eksi, v); buyuk = Math.max(buyuk, v); }
      if (!ok || plan.length < 6 || t > 15 || (geri && eksi > -4) || buyuk < 10) continue;
      const g = { id: 0, gun, ad: 'Günün grafiği', konu: 'Hız–zaman', tur: 'iz', graf: 'v', mod: 'a', kol: IV, geri, v0, T: t, plan, tol: 2.6, is: 'Bugünün hız–zaman grafiği herkeste aynı. Eğimleri oku, ivme kolunu köşelerde değiştir.', fikir: geri ? 'Eksenin altındaki alan eksi sayılır: araba orada geri gider.' : 'Eğim ivmeyi, çizginin altındaki alan alınan yolu verir.' };
      const o = kos(g, plan), son = Math.round(o.x[o.x.length - 1]); let yol = 0; for (let i = 1; i < o.x.length; i++) yol += Math.abs(o.x[i] - o.x[i - 1]); yol = Math.round(yol);
      if (Math.abs(o.x[o.x.length - 1] - son) > .02 || (geri && (son < 5 || yol - son < 10)) || son < 40 && !geri) continue;
      const L = geri ? [son, yol, buyuk * t] : [son, Math.round(son * .6), buyuk * t]; if (new Set(L).size < 3 || Math.abs(L[1] - L[2]) < 8 || Math.abs(L[0] - L[2]) < 8) continue; const S = L.slice().sort((a, b) => a - b);
      g.tah = { soru: geri ? 'Sürüş sonunda yer değiştirme kaç metre?' : 'Sürüş boyunca kaç metre yol alınır?', sec: S.map(x => x + ' m'), d: S.indexOf(son), acik: geri ? 'Eksenin üstündeki alanlardan altındaki alan çıkarılır: ' + son + ' m. Alınan yol ise ' + yol + ' m olur.' : 'Çizginin altındaki alanların toplamı ' + son + ' m eder.' };
      return g;
    }
    return null;
  }

  /* ---------- sürüşü değerlendir ---------- */
  function hedefEgri(g) { return g.plan ? kos(g, g.plan) : null; }
  function bandaMi(g, H, i, d) { return Math.abs(d[g.graf] - H[g.graf][i]) <= g.tol; }
  /* iz: { x, v, k } örnekleri; H: hedef */
  function degerlendir(g, iz, H) {
    const n = iz.x.length - 1, r = { ok: false, ince: false, isabet: 0, x: iz.x[n], v: iz.v[n], t: n * DT };
    if (g.tur === 'iz') { let c = 0; for (let i = 1; i <= n; i++) if (bandaMi(g, H, i, { x: iz.x[i], v: iz.v[i] })) c++; r.isabet = n ? c / n : 0; r.ok = r.isabet >= .7; r.ince = r.isabet >= .9; }
    else if (g.tur === 'dur') { r.fark = r.x - g.D; r.durdu = r.v === 0; r.ok = r.durdu && Math.abs(r.fark) <= g.tol; r.ince = r.ok && Math.abs(r.fark) <= g.ince; r.isabet = r.ok ? 1 - Math.abs(r.fark) / g.tol * .5 : 0; }
    else { r.fark = r.x - (g.ara + g.vr * r.t); r.dv = r.v - g.vr; r.ok = Math.abs(r.fark) <= g.tol && Math.abs(r.dv) <= 1; r.ince = r.ok && r.t <= g.hizli; r.isabet = r.ok ? Math.max(.5, 1 - (r.t - 6) / 18) : 0; }
    return r;
  }
  /* en uzun bant dışı aralık ve o sıradaki kol */
  function kusur(g, iz, H) {
    let en = null, a = -1; const n = iz.x.length - 1, f = i => iz[g.graf][i] - H[g.graf][i];
    for (let i = 1; i <= n + 1; i++) { const d = i <= n && Math.abs(f(i)) > g.tol; if (d && a < 0) a = i; if (!d && a >= 0) { if (!en || i - a > en[1] - en[0]) en = [a, i - 1]; a = -1; } }
    if (!en || (en[1] - en[0]) * DT < .3) return null; const o = Math.round((en[0] + en[1]) / 2); let i = en[0] - 1, s = 0; for (; i >= 0 && s < 180; i--, s++) if (iz.k[i] !== H.k[i]) break;
    return { t0: en[0] * DT, t1: en[1] * DT, fark: f(o), sen: i >= 0 && s < 180 ? iz.k[i] : null, dogru: i >= 0 && s < 180 ? H.k[i] : null, tk: i * DT };
  }
  /* köşelerde kaç saniye geç ya da erken davranıldı (ortalama) */
  function gecikme(g, iz) { const L = []; for (let j = 1; j < g.plan.length; j++) { const [t, k] = g.plan[j]; let en = null; for (let i = Math.max(1, Math.round((t - 1.5) / DT)); i < Math.min(iz.k.length, (t + 2) / DT); i++) if (iz.k[i] === k && iz.k[i - 1] !== k) { const d = i * DT - t; if (en === null || Math.abs(d) < Math.abs(en)) en = d; } if (en !== null) L.push(en); } return L.length ? L.reduce((a, b) => a + b, 0) / L.length : null; }

  const API = { DT, VUST, GOREV, tr, adim, kos, kolAt, gunluk, hedefEgri, bandaMi, degerlendir, kusur, gecikme };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else window.BFY_GRAFIK = API;
})();
