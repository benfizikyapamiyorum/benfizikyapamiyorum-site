/* BFY · Şahin Kuvvet Görevi — hareket, sürtünme, viraj ve 12 görev (SI birimleri, g = 10). Akış: sahin-oyun.js, 3B: sahin3d.js */
(function (kok) {
  'use strict';
  const G = 10, ATIS = 3, kis = (v, a, b) => Math.max(a, Math.min(b, v));
  const tr = (n, d = 1) => { const s = (Math.abs(n) < .5 * Math.pow(10, -d) ? 0 : n).toFixed(d).replace('-', '−'); return (d ? s.replace(/\.?0+$/, '') : s).replace('.', ','); };
  const bin = n => String(Math.round(n)).replace('-', '−').replace(/\B(?=(\d{3})+$)/g, '.');
  const N_ = v => bin(v) + ' N', kg = v => bin(v) + ' kg', ms = v => tr(v) + ' m/s', km = v => bin(v * 3.6) + ' km/sa', m_ = v => tr(v) + ' m';

  /* ---------- ayarlar ---------- */
  const KUV = (bas, max = 5000, o = {}) => Object.assign({ k: 'F', ad: 'Motor kuvveti', min: 500, max, step: 100, bas, yaz: N_ }, o);
  const YUK = bas => ({ k: 'yuk', ad: 'Bagajdaki yük', min: 0, max: 1000, step: 100, bas, yaz: kg });
  const MES = (bas, max = 80, o = {}) => Object.assign({ k: 'd', ad: 'Fren noktası', min: 4, max, step: 1, bas, yaz: v => 'son ' + v + ' m' }, o);
  const HIZ = (bas, max = 40, o = {}) => Object.assign({ k: 'v', ad: 'Hız', min: 4, max, step: 1, bas, yaz: ms }, o);

  /* ---------- parçalı sabit ivmeli hareket ----------
     parça: { a, bit: 'x' | 'v' | 't', deg, ... }  x: ön tampon, yol boyunca metre */
  function parcala(x, v, L) {
    let t = 0; const P = [];
    for (const p of L) {
      let s; if (p.bit === 't') s = p.deg; else if (p.bit === 'v') s = p.a ? (p.deg - v) / p.a : 0;
      else { const D = p.deg - x; s = Math.abs(p.a) < 1e-9 ? D / v : (-v + Math.sqrt(Math.max(0, v * v + 2 * p.a * D))) / p.a; }
      s = Math.max(0, s); P.push(Object.assign({}, p, { t0: t, s, x0: x, v0: v })); x += v * s + .5 * p.a * s * s; v = Math.max(0, v + p.a * s); t += s;
    }
    return { P, T: t, an(q) { q = kis(q, 0, t); let p = P[0]; for (const k of P) if (q >= k.t0 && k.s > 0) p = k; const e = q - p.t0; return { t: q, x: p.x0 + p.v0 * e + .5 * p.a * e * e, v: Math.max(0, p.v0 + p.a * e), a: q >= t && p.dur ? 0 : p.a, faz: p.faz, F: p.F || {}, p }; } };
  }
  const topYuk = (S, d) => S.m + (d.yuk !== undefined ? d.yuk : S.yuk || 0);

  /* ---------- görev türleri: her biri { ok, msj, h (hareket), ... } döndürür ---------- */
  const TUR = {
    /* durgun halden kalkış; hedef: çizgide V */
    hizlan(S, d) {
      const F = d.F !== undefined ? d.F : S.F, M = topYuk(S, d), c = S.ceki, egim = S.egim || 0, dir = S.dir || 0, ag = M * G * egim, top = M + (c ? c.m : 0), net = F - dir - ag - (c ? c.dir : 0), a = net / top, ip = c ? c.m * a + c.dir : 0;
      const kuv = { motor: F, dir: dir + (c ? c.dir : 0), ag, net };
      if (a <= .02) return { ok: false, a: 0, vD: 0, net, ip, msj: 'Şahin yerinden kalkamadı: motor kuvveti karşı koyan kuvvetleri yenemiyor', h: parcala(0, 0, [{ a: 0, bit: 't', deg: 2, faz: 'dur', F: { motor: F, dir: Math.max(0, F - ag), ag, net: 0 } }]) };
      if (c && c.ip && ip > c.ip + 1) { const a2 = (F - dir) / M; return { ok: false, a, ip, net, vD: 0, koptu: .7, msj: 'İp koptu: gerilme ' + N_(ip) + ' oldu, dayanımı ' + N_(c.ip), h: parcala(0, 0, [{ a, bit: 't', deg: .7, faz: 'hizlan', F: kuv }, { a: a2, bit: 't', deg: 2.6, faz: 'hizlan', kopuk: 1, F: { motor: F, dir, net: F - dir } }]) }; }
      const vD = Math.sqrt(2 * a * S.D), h = parcala(0, 0, [{ a, bit: 'x', deg: S.D, faz: 'hizlan', F: kuv }, { a: 0, bit: 't', deg: 1.1, faz: 'bitti', F: {} }]);
      if (c && c.ip) { const ok = ip > c.ip - 25; return { ok, a, vD, net, ip, h, msj: ok ? 'İp dayandı: gerilme ' + N_(ip) + ', ivme ' + tr(a) + ' m/s²' : 'İp sağlam ama daha hızlanabilirdin: gerilme yalnızca ' + N_(ip) }; }
      const f = vD - S.V, ok = Math.abs(f) <= .2; return { ok, a, vD, net, ip, h, msj: ok ? 'Tam isabet: çizgide ' + ms(vD) + ', ivme ' + tr(a, 2) + ' m/s²' : 'Çizgide hızın ' + ms(vD) + ' oldu, istenen ' + ms(S.V) + '. ' + (f > 0 ? 'Fazla hızlandın' : 'Az hızlandın') };
    },
    /* sabit hızla gitmek: net kuvvet sıfır */
    sabit(S, d) {
      const v = d.v !== undefined ? d.v : S.V, M = topYuk(S, d), hava = (S.k || 0) * v * v, ag = M * G * (S.egim || 0), F = d.fren !== undefined ? -d.fren : d.F !== undefined ? d.F : S.F, net = F - S.dir - hava - ag, a = net / M, ok = Math.abs(net) <= 16, T = 7;
      const h = parcala(0, v, [{ a, bit: a < 0 && v + a * T < .5 ? 'v' : 't', deg: a < 0 && v + a * T < .5 ? 0 : T, faz: 'surus', F: { motor: Math.max(0, F), fren: Math.max(0, -F), dir: S.dir + hava, ag, net: ok ? 0 : net } }]);
      return { ok, a: ok ? 0 : a, net, hava, h, vD: v + a * T, msj: ok ? 'Net kuvvet sıfır: hız ' + ms(v) + ' olarak kaldı' : 'Net kuvvet ' + N_(Math.abs(net)) + (net > 0 ? ' ileri' : ' geri') + ': hız ' + ms(v) + ' iken ' + ms(h.an(99).v) + ' oldu' };
    },
    /* çizgide durmak: d = çizgiye kaç metre kala fren, ya da sabit D'de tepki süresi */
    fren(S, d) {
      const v = d.v !== undefined ? d.v : S.v0, f = S.mu * G, M = topYuk(S, d), tr_ = S.tr || 0, ds = v * v / (2 * f), dt = v * tr_, uz = S.gor || d.d, bos = uz - ds - dt, ok = Math.abs(bos) <= .3, bas = S.D - (S.gor ? S.gor + v * .8 : S.yakin);
      const L = [{ a: 0, bit: 'x', deg: S.D - uz, faz: 'surus' }]; if (tr_) L.push({ a: 0, bit: 't', deg: tr_, faz: 'tepki' }); L.push({ a: -f, bit: 'v', deg: 0, faz: 'fren', F: { sur: f * M, net: -f * M } }, { a: 0, bit: 't', deg: .7, faz: 'dur' });
      return { ok, bos, ds, dt, h: parcala(bas, v, L), msj: ok ? 'Tam çizginin önünde durdun' : bos < 0 ? 'Çizgiyi ' + m_(-bos) + ' geçtin' : 'Çizgiye ' + m_(bos) + ' kala durdun' };
    },
    /* fren izinden hızı bulmak */
    iz(S, d) {
      const f = S.mu * G, ds = d.v * d.v / (2 * f), fark = ds - S.iz, ok = Math.abs(fark) <= .3; return { ok, ds, bos: -fark, h: parcala(S.D - S.iz - 14, d.v, [{ a: 0, bit: 'x', deg: S.D - S.iz, faz: 'surus' }, { a: -f, bit: 'v', deg: 0, faz: 'fren', F: { sur: f * S.m, net: -f * S.m } }, { a: 0, bit: 't', deg: .7, faz: 'dur' }]), msj: ok ? 'İzler çakıştı: araç ' + ms(d.v) + ' (' + km(d.v) + ') ile geliyordu' : ms(d.v) + ' ile iz ' + m_(ds) + ' olurdu, yoldaki iz ' + m_(S.iz) };
    },
    /* düz viraj: gereken merkezcil kuvvet en büyük statik sürtünmeyi aşarsa kayar */
    viraj(S, d) {
      const f = S.mu * G, vs = Math.sqrt(f * S.R), v0 = S.v0 || d.v, M = topYuk(S, d), v = S.v0 ? Math.sqrt(Math.max(0, v0 * v0 - 2 * f * d.d)) : d.v, kay = v > vs + .2, az = v < vs - .2, ger = M * v * v / S.R, en = f * M, YAY = S.R * S.aci * Math.PI / 180, F = { mer: Math.min(ger, en), net: Math.min(ger, en), yan: 1 }, L = [];
      if (S.v0) { L.push({ a: 0, bit: 'x', deg: S.D - d.d, faz: 'surus' }); L.push(v <= 0 ? { a: -f, bit: 'v', deg: 0, faz: 'fren', F: { sur: en, net: -en } } : { a: -f, bit: 'x', deg: S.D, faz: 'fren', F: { sur: en, net: -en } }); if (v <= 0) L.push({ a: 0, bit: 't', deg: .7, faz: 'dur' }); } else L.push({ a: 0, bit: 'x', deg: S.D, faz: 'surus' });
      if (v > 0) { if (kay) L.push({ a: 0, bit: 'x', deg: S.D + YAY * .62, faz: 'kay', F }, { a: -6.5, bit: 'v', deg: 0, faz: 'kay', F: {} }, { a: 0, bit: 't', deg: .5, faz: 'dur' }); else L.push({ a: 0, bit: 'x', deg: S.D + YAY, faz: 'viraj', F }, { a: 0, bit: 't', deg: 1, faz: 'bitti' }); }
      const h = parcala(S.D - (S.v0 ? S.yakin : 34), v0, L), msj = v <= 0 ? 'Viraja varmadan durdun' : kay ? (S.v0 ? 'Viraja ' + ms(v) + ' ile girdin. ' : '') + 'Kaydın: ' + N_(ger) + ' gerekiyordu, yol en çok ' + N_(en) + ' verebiliyor' : az ? (S.v0 ? 'Viraja ' + ms(v) + ' ile girdin. ' : '') + 'Güvenli ama yavaş: yolun ' + N_(en) + ' verebilecekken ' + N_(ger) + ' kullandın' : 'Sınırda ve kaymadan: ' + ms(v) + ' (' + km(v) + ')';
      return { ok: !kay && !az, kay: kay && v > 0, v, vs, ger, en, Rg: kay ? v * v / f : S.R, h, msj };
    },
    /* hızlan, sonra durakta dur */
    durak(S, d) {
      const M = topYuk(S, d), a = (d.F - S.dir) / M, f = S.mu * G, x1 = S.D - d.d; if (a <= .02) return { ok: false, a: 0, vT: 0, bos: S.D, h: parcala(0, 0, [{ a: 0, bit: 't', deg: 2, faz: 'dur' }]), msj: 'Şahin yerinden kalkamadı' };
      const vT = Math.sqrt(2 * a * x1), ds = vT * vT / (2 * f), bos = d.d - ds, hz = Math.abs(vT - S.V) <= .25, dr = Math.abs(bos) <= .5, h = parcala(0, 0, [{ a, bit: 'x', deg: x1, faz: 'hizlan', F: { motor: d.F, dir: S.dir, net: d.F - S.dir } }, { a: -f, bit: 'v', deg: 0, faz: 'fren', F: { sur: f * M, net: -f * M } }, { a: 0, bit: 't', deg: .7, faz: 'dur' }]);
      return { ok: hz && dr, a, vT, bos, h, msj: hz && dr ? 'En yüksek hız ' + ms(vT) + ', tam durakta durdun' : 'En yüksek hızın ' + ms(vT) + ' oldu' + (hz ? '' : ', istenen ' + ms(S.V)) + '. ' + (dr ? 'Durakta durdun' : bos < 0 ? 'Durağı ' + m_(-bos) + ' geçtin' : 'Durağa ' + m_(bos) + ' kala durdun') };
    }
  };
  const deger = (S, v) => { const o = {}; S.ayar.forEach((A, i) => { o[A.k] = v[i]; }); return o; };
  function dene(S, v) { const r = TUR[S.tur](S, deger(S, v)); r.v_ = v.slice(); r.T = r.h.T; r.hiz = Math.max(1, Math.round(r.T / 7 * 2) / 2); r.an = t => { const q = r.h.an(t); Object.assign(q, yer(S, q.x, r)); return q; }; r.v = v.slice(); return r; }
  /* yol üstündeki yer: düz kısım, sonra yay (merkez +z tarafında, sağa viraj), sonra düz */
  function yer(S, x, r) {
    if (!S.R || x <= S.D) return { X: x, Z: 0, yon: 0 }; const R = r && r.kay ? r.Rg : S.R, A = S.aci * Math.PI / 180, son = r && r.kay ? .62 * A * S.R / R : A, t = Math.min(son, (x - S.D) / R), e = x - S.D - t * R; return { X: S.D + R * Math.sin(t) + e * Math.cos(t), Z: R * (1 - Math.cos(t)) + e * Math.sin(t), yon: t };
  }

  /* ---------- sahne kurucular ---------- */
  const kok2 = (S, coz, acik) => Object.assign(S, { coz, acik });
  const dolu = S => S.yuk ? kg(S.m) + ' + ' + kg(S.yuk) + ' yük' : kg(S.m);
  const veri = (...L) => L.filter(Boolean);
  function H(o, coz, is, acik) { const S = Object.assign({ tur: 'hizlan', m: 1000, dir: 0 }, o), y = o.ayar[0].k === 'yuk'; S.is = is; S.veri = veri(['Şahin', y ? kg(S.m) + ' + yük' : dolu(S)], S.F && ['Motor kuvveti', N_(S.F)], ['Direnç', S.dir ? N_(S.dir) : 'yok'], S.egim && ['Eğim', '100 m’de ' + tr(S.egim * 100) + ' m'], S.ceki && ['Çekilen', kg(S.ceki.m) + ', direnç ' + N_(S.ceki.dir)], S.ceki && S.ceki.ip && ['İp', 'en çok ' + N_(S.ceki.ip)], ['Yol', m_(S.D)]); return kok2(S, coz, acik); }
  function F(o, coz, is, acik) { const S = Object.assign({ tur: 'fren', m: 1000, D: 110, yakin: 100 }, o); S.is = is; S.veri = veri(['Şahin', dolu(S)], S.v0 && ['Hız', ms(S.v0) + ' (' + km(S.v0) + ')'], ['Kinetik sürtünme', 'k = ' + tr(S.mu, 2)], S.tr && ['Tepki süresi', tr(S.tr) + ' s'], S.gor && ['Çizgiye uzaklık', m_(S.gor)]); return kok2(S, coz, acik); }
  function I(o, coz, is, acik) { const S = Object.assign({ tur: 'iz', m: 1000, D: 80 }, o); S.is = is; S.veri = veri(['Fren izi', m_(S.iz)], ['Kinetik sürtünme', 'k = ' + tr(S.mu, 2)]); return kok2(S, coz, acik); }
  function V(o, coz, is, acik) { const S = Object.assign({ tur: 'viraj', m: 1000, D: 60, aci: 80 }, o); S.is = is; S.veri = veri(['Şahin', dolu(S)], S.v0 && ['Gelen hız', ms(S.v0)], ['Viraj yarıçapı', m_(S.R)], ['Sürtünme katsayısı', tr(S.mu, 2)]); return kok2(S, coz, acik); }
  function C(o, coz, is, acik) { const S = Object.assign({ tur: 'sabit', m: 1000, dir: 0 }, o); S.is = is; S.veri = veri(['Şahin', dolu(S)], S.V && ['Hız', ms(S.V)], S.F && ['Motor kuvveti', N_(S.F)], ['Yuvarlanma direnci', N_(S.dir)], S.havaYaz && ['Hava direnci', S.havaYaz], S.egim && ['Eğim', '100 m’de ' + tr(Math.abs(S.egim) * 100) + ' m ' + (S.egim > 0 ? 'çıkış' : 'iniş')]); return kok2(S, coz, acik); }
  function U(o, coz, is, acik) { const S = Object.assign({ tur: 'durak', m: 1000 }, o); S.is = is; S.veri = veri(['Şahin', dolu(S)], ['Direnç', N_(S.dir)], ['Kinetik sürtünme', 'k = ' + tr(S.mu, 2)], ['Durağa yol', m_(S.D)]); return kok2(S, coz, acik); }

  const FREN = 'Frende yatay kuvvet yalnız sürtünmedir: k·m·g = m·a. Kütle sadeleşir, a = k·g. ';
  const fa = (v, mu, d) => FREN + 'Burada a = ' + tr(mu * G) + ' m/s² ve yol = v² / 2a = ' + (v * v) + ' / ' + tr(2 * mu * G) + ' = ' + tr(d) + ' m.';
  const GOREV = [
    { id: 1, tur: 'net', ad: 'İlk gaz', konu: 'Net kuvvet ve ivme', is: 'Şahin’i istenen ivmeyle kaldır. Yol düz, direnç yok sayılıyor.', fikir: 'Net kuvvet = kütle × ivme. Direnç yoksa net kuvvet motorun ittiği kuvvettir.',
      tah: { soru: 'Aynı motor kuvvetiyle kütlesi iki katına çıkan aracın ivmesi ne olur?', sec: ['İki katına çıkar', 'Yarıya iner', 'Değişmez'], d: 1, acik: 'a = F / m. Kuvvet aynıyken kütle iki katına çıkarsa ivme yarıya iner.' },
      sefer: () => [
        H({ D: 100, V: 20, ayar: [KUV(1000, 4000)] }, [2000], 'İvme 2 m/s² olsun. Motor kuvvetini ayarla.', 'F = m·a = 1.000 · 2 = 2.000 N.'),
        H({ m: 1200, D: 50, V: 10, ayar: [KUV(2000, 4000)] }, [1200], 'Duruştan 10 saniyede 10 m/s’ye çık. Motor kuvvetini ayarla.', 'a = 10 / 10 = 1 m/s². F = 1.200 · 1 = 1.200 N.'),
        H({ D: 48, V: 12, ayar: [KUV(2500, 4000)] }, [1500], 'Çizgiyi 12 m/s ile geç. Motor kuvvetini ayarla.', 'v² = 2·a·x → 144 = 96·a → a = 1,5 m/s². F = 1.000 · 1,5 = 1.500 N.')] },
    { id: 2, tur: 'net', ad: 'Bagaj dolu', konu: 'Direnç ve kütle', is: 'Bu kez direnç var ve bagaj dolu. İvmeyi yine sen tuttur.', fikir: 'Önce net kuvveti bul: motor kuvveti eksi direnç. Kütleye yükü de ekle.',
      tah: { soru: 'Motor kuvveti direnç kuvvetine eşitse Şahin ne yapar?', sec: ['Hızını korur', 'Yavaşlayıp durur', 'Hızlanır'], d: 0, acik: 'Net kuvvet sıfırsa ivme de sıfırdır. Hareket eden araç hızını korur, duran araç durmaya devam eder.' },
      sefer: () => [
        H({ yuk: 500, dir: 500, D: 100, V: 20, ayar: [KUV(2500)] }, [3500], 'İvme 2 m/s² olsun. Motor kuvvetini ayarla.', 'Net kuvvet = 1.500 · 2 = 3.000 N. Motor direnci de yenmeli: 3.000 + 500 = 3.500 N.'),
        H({ F: 3000, dir: 600, D: 75, V: 15, ayar: [YUK(200)] }, [600], 'İvme 1,5 m/s² olsun. Bagaja kaç kilogram yük koymalısın?', 'Net kuvvet = 3.000 − 600 = 2.400 N. Toplam kütle = 2.400 / 1,5 = 1.600 kg, yani 600 kg yük.'),
        H({ F: 2800, dir: 400, D: 100, V: 20, ayar: [YUK(700)] }, [200], 'Çizgiyi 20 m/s ile geç. Bagaja kaç kilogram yük koymalısın?', '400 = 2·a·100 → a = 2 m/s². Toplam kütle = 2.400 / 2 = 1.200 kg, yani 200 kg yük.')] },
    { id: 3, tur: 'net', ad: 'Sabit hız', konu: 'Dengelenmiş kuvvetler', is: 'Yolda hızını hiç değiştirmeden git. Hava direncini unutma.', fikir: 'Hız sabitse ivme sıfırdır; motor kuvveti dirençlerin toplamına eşittir. Hava direnci hızın karesiyle artar.',
      tah: { soru: 'Hız iki katına çıkınca hava direnci kaç katına çıkar?', sec: ['İki katına', 'Dört katına', 'Değişmez'], d: 1, acik: 'Hava direnci hızın karesiyle orantılıdır: 2² = 4 kat. Yüksek hızda yakıtın çabuk bitmesinin nedeni de budur.' },
      sefer: () => [
        C({ V: 20, dir: 250, k: .5, havaYaz: '200 N', ayar: [KUV(200, 2000, { min: 50, step: 50 })] }, [450], 'Hızın 20 m/s olarak kalsın. Motor kuvvetini ayarla.', 'Net kuvvet sıfır olmalı: 250 + 200 = 450 N.'),
        C({ V: 40, dir: 250, k: .5, havaYaz: '20 m/s’de 200 N', ayar: [KUV(450, 2000, { min: 50, step: 50 })] }, [1050], 'Kapalı pistte 40 m/s ile sabit git. Motor kuvvetini ayarla.', 'Hız iki kat, hava direnci dört kat: 800 N. Motor kuvveti = 800 + 250 = 1.050 N.'),
        C({ F: 700, dir: 250, k: .5, havaYaz: '20 m/s’de 200 N', ayar: [HIZ(20, 44, { min: 10, step: 2 })] }, [30], 'Motor 700 N ile itiyor. Hangi hızda sabit gidersin?', 'Hava direnci 700 − 250 = 450 N olmalı. 20 m/s’de 200 N ise 450 N, hızın 1,5 katında oluşur: 1,5² = 2,25. Hız 30 m/s.')] },
    { id: 4, tur: 'fren', ad: 'Kırmızı ışık', konu: 'Fren mesafesi', is: 'Işık kırmızı. Freni doğru yerde yap, tekerlekler kilitlensin, tam çizgide dur.', fikir: 'Kilitli tekerlekte yavaşlama k·g kadardır. Durma yolu v² / 2a ile bulunur.',
      tah: { soru: 'Hız iki katına çıkınca fren mesafesi kaç katına çıkar?', sec: ['İki katına', 'Dört katına', 'Aynı kalır'], d: 1, acik: 'Durma yolu v² / 2a’dır. Hız iki katına çıkınca yol dört katına çıkar.' },
      sefer: () => [
        F({ v0: 20, mu: .8, ayar: [MES(12)] }, [25], 'Çizgiye kaç metre kala fren yapmalısın?', fa(20, .8, 25)),
        F({ v0: 12, mu: .8, ayar: [MES(25)] }, [9], 'Daha yavaşsın. Çizgiye kaç metre kala fren yapmalısın?', fa(12, .8, 9)),
        F({ v0: 24, mu: .8, ayar: [MES(18)] }, [36], 'Hızın önceki sahnenin iki katı. Fren noktan neresi?', fa(24, .8, 36) + ' Hız iki kat, yol dört kat oldu.')] },
    { id: 5, tur: 'fren', ad: 'Islak yol', konu: 'Sürtünme katsayısı', is: 'Yağmur başladı. Yol tutuşu azaldı, fren noktan değişmeli.', fikir: 'Sürtünme katsayısı yarıya inerse yavaşlama da yarıya iner, fren mesafesi iki katına çıkar.',
      tah: { soru: 'Aynı hızla giden dolu Şahin, boş olana göre nasıl durur?', sec: ['Daha uzun yolda', 'Daha kısa yolda', 'Aynı yolda'], d: 2, acik: 'Kilitli tekerlekte sürtünme kuvveti de kütleyle artar. a = k·g kütleye bağlı değildir, durma yolu aynıdır.' },
      sefer: () => [
        F({ v0: 20, mu: .4, islak: 1, ayar: [MES(25)] }, [50], 'Yol ıslak. Çizgiye kaç metre kala fren yapmalısın?', fa(20, .4, 50)),
        F({ v0: 16, mu: .4, yuk: 400, islak: 1, ayar: [MES(48)] }, [32], 'Bagajda 400 kg yük var. Fren noktan neresi?', fa(16, .4, 32) + ' Yük sonucu değiştirmedi.'),
        F({ v0: 15, mu: .25, islak: 1, ayar: [MES(30)] }, [45], 'Yola çamur bulaşmış. Fren noktan neresi?', fa(15, .25, 45))] },
    { id: 6, tur: 'fren', ad: 'İz dedektifi', konu: 'Fren izinden hız', is: 'Yolda bir fren izi var. Aracın frene hangi hızla bastığını bul, Şahin’le aynı izi bırak.', fikir: 'v² = 2·a·x ve a = k·g. İzin boyu hızı ele verir.',
      tah: { soru: 'Aynı yolda dört kat uzun iz bırakan araç kaç kat hızlıydı?', sec: ['Dört kat', 'İki kat', 'On altı kat'], d: 1, acik: 'İz hızın karesiyle orantılıdır. Dört kat iz, iki kat hız demektir.' },
      sefer: () => [
        I({ iz: 16, mu: .8, ayar: [HIZ(24)] }, [16], 'Araç frene hangi hızla bastı?', 'a = 0,8 · 10 = 8 m/s². v² = 2 · 8 · 16 = 256, v = 16 m/s.'),
        I({ iz: 18, mu: .4, islak: 1, ayar: [HIZ(20)] }, [12], 'Yol ıslaktı. Araç frene hangi hızla bastı?', 'a = 0,4 · 10 = 4 m/s². v² = 2 · 4 · 18 = 144, v = 12 m/s.'),
        I({ iz: 40, mu: .5, ayar: [HIZ(13)] }, [20], 'Burada sınır 50 km/sa, yaklaşık 14 m/s. Araç hangi hızla geliyordu?', 'a = 5 m/s². v² = 2 · 5 · 40 = 400, v = 20 m/s = 72 km/sa. Sınır aşılmış.')] },
    { id: 7, tur: 'yol', ad: 'Viraj', konu: 'Merkezcil kuvvet', is: 'Virajı kaymadan alabileceğin en büyük hızı bul.', fikir: 'Aracı virajda tutan sürtünmedir: m·v² / r en çok k·m·g kadar olabilir. Kütle sadeleşir, v² = k·g·r.',
      tah: { soru: 'Şahin virajda fazla hızlıysa nereye doğru gider?', sec: ['Virajın içine', 'Yolun dışına', 'Dümdüz yukarı'], d: 1, acik: 'Sürtünme gereken merkezcil kuvveti veremeyince araç daha büyük yarıçaplı bir yol çizer, yani virajın dışına açılır.' },
      sefer: () => [
        V({ R: 50, mu: .8, ayar: [HIZ(14, 34)] }, [20], 'Kaymadan alabileceğin en büyük hız kaç?', 'v² = k·g·r = 0,8 · 10 · 50 = 400, v = 20 m/s.'),
        V({ R: 25, mu: .4, islak: 1, D: 50, ayar: [HIZ(15, 30)] }, [10], 'Viraj daha dar, yol ıslak. En büyük hız kaç?', 'v² = 0,4 · 10 · 25 = 100, v = 10 m/s.'),
        V({ R: 45, mu: .5, yuk: 400, ayar: [HIZ(11, 30)] }, [15], 'Bagajda 400 kg yük var. En büyük hız kaç?', 'v² = 0,5 · 10 · 45 = 225, v = 15 m/s. Yük hem gereken kuvveti hem sürtünmeyi aynı oranda artırdı.')] },
    { id: 8, tur: 'yol', ad: 'Yokuş', konu: 'Eğik düzlem', is: 'Yol eğimli. Ağırlığın yola paralel bileşeni de hesaba girer.', fikir: '100 metrede 10 m yükselen yolda sin θ = 0,1 olur. Ağırlığın yola paralel bileşeni m·g·sin θ kadardır.',
      tah: { soru: 'Yokuş yukarı sabit hızla çıkan araca etki eden net kuvvet için ne söylenir?', sec: ['İleri doğrudur', 'Geri doğrudur', 'Sıfırdır'], d: 2, acik: 'Hız sabitse yol yatay da olsa eğimli de olsa net kuvvet sıfırdır.' },
      sefer: () => [
        C({ V: 15, dir: 300, egim: .1, ayar: [KUV(500, 3000)] }, [1300], 'Yokuşu 15 m/s sabit hızla çık. Motor kuvvetini ayarla.', 'Ağırlığın yola paralel bileşeni 1.000 · 10 · 0,1 = 1.000 N. Motor kuvveti = 1.000 + 300 = 1.300 N.'),
        H({ m: 1200, dir: 300, egim: .1, D: 50, V: 10, ayar: [KUV(1500)] }, [2700], 'Yokuşta duruştan kalk, 1 m/s² ile hızlan. Motor kuvvetini ayarla.', 'Net kuvvet 1.200 · 1 = 1.200 N. Motor kuvveti = 1.200 + 1.200 (ağırlık bileşeni) + 300 = 2.700 N.'),
        C({ V: 15, dir: 300, egim: -.1, ayar: [{ k: 'fren', ad: 'Fren kuvveti', min: 100, max: 2000, step: 100, bas: 1000, yaz: N_ }] }, [700], 'Şimdi iniş. Gaz yok, 15 m/s sabit hızla in. Fren kuvvetini ayarla.', 'Ağırlık bileşeni 1.000 N ile aşağı çeker, direnç 300 N karşı koyar. Frene kalan 1.000 − 300 = 700 N.')] },
    { id: 9, tur: 'yol', ad: 'Tepki süresi', konu: 'Durma mesafesi', is: 'Işık birden kırmızıya döndü. Ayağın frene gidene kadar araç aynı hızla ilerler.', fikir: 'Toplam yol = v · tepki süresi + v² / 2a. İkisinin toplamı çizgiye olan uzaklığı geçmemeli.',
      tah: { soru: 'Telefona bakan sürücünün tepki süresi uzarsa hangisi uzar?', sec: ['Fren izi', 'Fren yapana kadar gidilen yol', 'İkisi de'], d: 1, acik: 'Tepki süresi yalnız frene kadar gidilen yolu uzatır. Hız aynıysa fren izi değişmez.' },
      sefer: () => [
        F({ gor: 32, tr: 1, mu: .8, ayar: [HIZ(22, 32)] }, [16], 'Çizgide durabileceğin en büyük hız kaç?', 'v = 16 m/s için tepki yolu 16 · 1 = 16 m, fren yolu 256 / 16 = 16 m. Toplam 32 m.'),
        F({ gor: 70, tr: 1.5, mu: .5, ayar: [HIZ(28, 36)] }, [20], 'Sürücü telefona bakıyordu, tepkisi 1,5 s. En büyük hız kaç?', 'v = 20 m/s için tepki yolu 30 m, fren yolu 400 / 10 = 40 m. Toplam 70 m.'),
        F({ gor: 48, tr: .5, mu: .8, ayar: [HIZ(16, 36)] }, [24], 'Bu kez gözün yolda, tepkin 0,5 s. En büyük hız kaç?', 'v = 24 m/s için tepki yolu 12 m, fren yolu 576 / 16 = 36 m. Toplam 48 m.')] },
    { id: 10, tur: 'usta', ad: 'Çekme halatı', konu: 'İp gerilmesi', is: 'Yolda kalan Şahin’i çekiyorsun. İki araç aynı ivmeyle hareket eder.', fikir: 'Bütün sistem için F = toplam kütle × ivme + dirençler. İpin gerilmesini yalnız arkadaki araç için yaz.',
      tah: { soru: 'İpteki gerilme kuvveti motor kuvvetine göre nasıldır?', sec: ['Eşittir', 'Daha küçüktür', 'Daha büyüktür'], d: 1, acik: 'Motor iki aracı birden hızlandırır, ip yalnız arkadakini. Bu yüzden gerilme motor kuvvetinden küçüktür.' },
      sefer: () => [
        H({ dir: 500, ceki: { m: 800, dir: 400 }, D: 75, V: 15, ayar: [KUV(2000, 6000)] }, [3600], 'İki araç 1,5 m/s² ile hızlansın. Motor kuvvetini ayarla.', 'Toplam kütle 1.800 kg. F = 1.800 · 1,5 + 500 + 400 = 3.600 N.'),
        H({ dir: 500, ceki: { m: 800, dir: 400, ip: 2000 }, D: 75, V: 0, ayar: [KUV(3500, 6000)] }, [4500], 'İpi koparmadan verebileceğin en büyük motor kuvveti kaç?', 'Arkadaki araç: 2.000 − 400 = 800·a → a = 2 m/s². Sistem: 1.800 · 2 + 900 = 4.500 N.'),
        H({ dir: 500, ceki: { m: 1000, dir: 500, ip: 1500 }, D: 60, V: 0, ayar: [KUV(4000, 6000)] }, [3000], 'İp daha zayıf, arkadaki araç daha ağır. En büyük motor kuvveti kaç?', 'Arkadaki araç: 1.500 − 500 = 1.000·a → a = 1 m/s². Sistem: 2.000 · 1 + 1.000 = 3.000 N.')] },
    { id: 11, tur: 'usta', ad: 'Virajdan önce', konu: 'Fren ve viraj birlikte', is: 'Viraja çok hızlı geliyorsun. Girişte tam sınır hıza inecek yerde fren yap.', fikir: 'Önce virajın sınır hızını bul: v² = k·g·r. Sonra o hıza inmek için gereken yolu: (v₀² − v²) / 2a.',
      tah: { soru: 'Viraja sınır hızdan yavaş girmek ne sağlar?', sec: ['Sürtünmenin bir kısmı boşta kalır', 'Araç kayar', 'Hiçbir şey değişmez'], d: 0, acik: 'Gereken merkezcil kuvvet azalır, yol verebileceğinden daha az kuvvet verir. Gerçek sürüşte bu pay güvenliktir.' },
      sefer: () => [
        V({ v0: 30, R: 80, mu: .5, D: 100, yakin: 95, aci: 60, ayar: [MES(70)] }, [50], 'Viraja kaç metre kala fren yapmalısın?', 'Sınır hız: v² = 0,5 · 10 · 80 = 400, v = 20 m/s. Fren yolu = (900 − 400) / 10 = 50 m.'),
        V({ v0: 25, R: 45, mu: .5, D: 100, yakin: 95, aci: 75, ayar: [MES(20)] }, [40], 'Viraj daha dar. Fren noktan neresi?', 'v² = 0,5 · 10 · 45 = 225, v = 15 m/s. Fren yolu = (625 − 225) / 10 = 40 m.'),
        V({ v0: 20, R: 20, mu: .5, D: 100, yakin: 90, ayar: [MES(42)] }, [30], 'Keskin viraj. Fren noktan neresi?', 'v² = 0,5 · 10 · 20 = 100, v = 10 m/s. Fren yolu = (400 − 100) / 10 = 30 m.')] },
    { id: 12, tur: 'usta', ad: 'Durakta tam dur', konu: 'Hızlan ve dur', is: 'Duruştan kalk, istenen hıza çık, sonra fren yapıp tam durakta dur. İki ayar da senin.', fikir: 'Önce fren yolunu bul, kalan yol hızlanma yoludur. Oradan ivmeyi ve motor kuvvetini hesapla.',
      tah: { soru: 'Hızlanma ivmen 2, yavaşlaman 8 m/s². Fren yolu hızlanma yolunun kaçta kaçıdır?', sec: ['Yarısı', 'Dörtte biri', 'Eşittir'], d: 1, acik: 'Aynı hız için yol = v² / 2a. İvme dört kat büyükse yol dörtte bire iner.' },
      sefer: () => [
        U({ m: 1200, dir: 600, mu: .8, D: 125, V: 20, ayar: [KUV(2000), MES(40, 60)] }, [3000, 25], 'En yüksek hızın 20 m/s olsun ve durakta dur.', 'Fren yolu 400 / 16 = 25 m. Hızlanma yolu 100 m: a = 400 / 200 = 2 m/s². F = 1.200 · 2 + 600 = 3.000 N.'),
        U({ m: 1000, yuk: 400, dir: 400, mu: .4, islak: 1, D: 90, V: 12, ayar: [KUV(3000), MES(30, 60)] }, [1800, 18], 'Yol ıslak, bagaj dolu. En yüksek hızın 12 m/s olsun ve durakta dur.', 'Fren yolu 144 / 8 = 18 m. Hızlanma yolu 72 m: a = 144 / 144 = 1 m/s². F = 1.400 · 1 + 400 = 1.800 N.'),
        U({ dir: 500, mu: .5, D: 60, V: 10, ayar: [KUV(2500), MES(25, 60)] }, [1500, 10], 'En yüksek hızın 10 m/s olsun ve durakta dur.', 'Fren yolu 100 / 10 = 10 m. Hızlanma yolu 50 m: a = 100 / 100 = 1 m/s². F = 1.000 · 1 + 500 = 1.500 N.')] }
  ];

  /* ---------- günün sürüşü: herkese aynı beş sahne ---------- */
  function gunluk(gun) {
    let h = 2166136261; for (const c of 'sahin' + gun) h = Math.imul(h ^ c.charCodeAt(0), 16777619); const R = () => { h = Math.imul(h ^ h >>> 15, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }, sec = L => L[Math.floor(R() * L.length)];
    const uzak = (A, c, k) => { let v; do v = A.min + Math.floor(R() * ((A.max - A.min) / A.step + 1)) * A.step; while (Math.abs(v - c) < k); A.bas = Math.round(v * 100) / 100; return A; };
    const [a, D, V_] = sec([[2, 100, 20], [1, 50, 10], [1.5, 75, 15], [2, 64, 16], [1.5, 48, 12], [1, 72, 12], [2.5, 80, 20]]), m = sec([1000, 1200]), yuk = sec([0, 200, 400, 600]), dir = sec([300, 400, 500, 600]), F1 = (m + yuk) * a + dir;
    const [v1, mu1, d1] = sec([[20, .8, 25], [16, .8, 16], [24, .8, 36], [20, .5, 40], [15, .5, 22.5], [10, .5, 10], [20, .4, 50], [12, .4, 18], [16, .4, 32], [15, .25, 45], [10, .25, 20], [18, .5, 32.4]].filter(x => x[2] % 1 === 0)), yk = sec([0, 300, 500]);
    const [v2, mu2, iz] = sec([[16, .8, 16], [12, .8, 9], [20, .8, 25], [24, .8, 36], [10, .5, 10], [20, .5, 40], [12, .4, 18], [16, .4, 32], [20, .4, 50]].filter(x => x[0] !== v1));
    const [v3, mu3, R3] = sec([[20, .8, 50], [10, .4, 25], [15, .5, 45], [10, .5, 20], [20, .5, 80], [12, .8, 18], [12, .4, 36], [16, .8, 32], [16, .4, 64]].filter(x => x[2] > 18));
    const S5 = R() < .5 ? (() => { const eg = sec([.05, .1, .1]), mm = sec([1000, 1200]), dd = sec([200, 300, 400]), F5 = mm * G * eg + dd; return C({ m: mm, V: sec([10, 15, 20]), dir: dd, egim: eg, ayar: [uzak(KUV(0, 3000), F5, 300)] }, [F5], 'Yokuşu sabit hızla çık. Motor kuvvetini ayarla.', 'Ağırlığın yola paralel bileşeni ' + bin(mm) + ' · 10 · ' + tr(eg, 2) + ' = ' + N_(mm * G * eg) + '. Motor kuvveti = ' + bin(mm * G * eg) + ' + ' + dd + ' = ' + N_(F5) + '.'); })()
      : (() => { const [v, t, mu, D5] = sec([[16, 1, .8, 32], [20, 1.5, .5, 70], [24, .5, .8, 48], [20, 1, .5, 60], [10, 1, .5, 20], [20, .5, .8, 35], [12, 1, .4, 30], [20, 1, .4, 70]]); return F({ gor: D5, tr: t, mu, islak: mu < .5, ayar: [uzak(HIZ(0, 36), v, 4)] }, [v], 'Işık kırmızıya döndü. Çizgide durabileceğin en büyük hız kaç?', 'v = ' + v + ' m/s için tepki yolu ' + tr(v * t) + ' m, fren yolu ' + v * v + ' / ' + tr(2 * mu * G) + ' = ' + tr(v * v / 2 / mu / G) + ' m. Toplam ' + D5 + ' m.'); })();
    const T = [H({ m, yuk, dir, D, V: V_, ayar: [uzak(KUV(0), F1, 400)] }, [F1], 'Çizgiyi ' + V_ + ' m/s ile geç. Motor kuvvetini ayarla.', 'a = ' + V_ * V_ + ' / ' + 2 * D + ' = ' + tr(a) + ' m/s². F = ' + bin(m + yuk) + ' · ' + tr(a) + ' + ' + dir + ' = ' + N_(F1) + '.'),
      F({ v0: v1, mu: mu1, yuk: yk, islak: mu1 < .5, ayar: [uzak(MES(0), d1, 6)] }, [d1], 'Çizgiye kaç metre kala fren yapmalısın?', fa(v1, mu1, d1)),
      I({ iz, mu: mu2, islak: mu2 < .5, ayar: [uzak(HIZ(0), v2, 4)] }, [v2], 'Araç frene hangi hızla bastı?', 'a = ' + tr(mu2 * G) + ' m/s². v² = 2 · ' + tr(mu2 * G) + ' · ' + iz + ' = ' + v2 * v2 + ', v = ' + v2 + ' m/s.'),
      V({ R: R3, mu: mu3, islak: mu3 < .5, ayar: [uzak(HIZ(0, 34), v3, 3)] }, [v3], 'Kaymadan alabileceğin en büyük hız kaç?', 'v² = ' + tr(mu3) + ' · 10 · ' + R3 + ' = ' + v3 * v3 + ', v = ' + v3 + ' m/s.'), S5];
    return { id: 0, gun, tur: 'gun', ad: 'Günün sürüşü', konu: 'Karışık', is: 'Bugün herkese aynı beş sahne. Her birinde ' + ATIS + ' denemen var.', fikir: 'Önce kuvvetleri yaz, sonra net kuvveti bul. Gerisi ivme ve yol.', tah: GOREV[Math.floor(R() * 12)].tah, sefer: () => T.map(S => Object.assign({}, S)) };
  }
  const API = { G, ATIS, GOREV, dene, deger, yer, gunluk, tr, bin, kis, N_, kg, ms, km, m_ };
  if (typeof module !== 'undefined') module.exports = API; kok.BFY_SAHIN = API;
})(typeof window !== 'undefined' ? window : globalThis);
