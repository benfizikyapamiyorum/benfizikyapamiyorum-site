/* BFY · Roket İnişi — fizik ve görevler. SI birimleri: m, s, kg, N. Çizim ve ekran burada yoktur.
   Tarayıcıda window.BFY_ROKET, Node'da require ile aynı kod (araclar/oyun/roket-dene.js görevleri otomatik pilotla dener). */
(function (kok) {
  'use strict';
  const KURU = 900;          // yakıtsız kütle (kg)
  const DEPO = 600;          // dolu deponun yakıtı (kg)
  const GUVENLI_VY = 6, GUVENLI_VX = 3, YUMUSAK_VY = 3;   // m/s
  const EGIM = 0.21;         // ◀ ▶ basılıyken en büyük yatma (≈ 12°)
  // F: ana motor itkisi (N), sure: dolu deponun yanma süresi (s), k: hava direnci katsayısı (F = k·v²), yan: yan itici (N)
  const GEZEGEN = {
    Ay:        { g: 1.6,  F: 6600,  sure: 26, k: 0,   yan: 1500 },
    Titan:     { g: 1.35, F: 6000,  sure: 26, k: 14,  yan: 1700 },
    Mars:      { g: 3.7,  F: 12600, sure: 22, k: .05, yan: 2100 },
    'Dünya':   { g: 9.8,  F: 28500, sure: 20, k: 3.2, yan: 3000 },
    'Jüpiter': { g: 24.8, F: 57000, sure: 18, k: .6,  yan: 4200 },
  };
  // h: ayakların yüksekliği, x: yatay konum, vy yukarı pozitif, pist: merkez / genişlik / hız, yakit: başlangıç yakıtı (kg), yak: 3. yıldız için kalması gereken yüzde
  const GOREV = [
    { id: 1, gez: 'Ay', ad: 'İlk iniş', h: 45, x: 0, vx: 0, vy: 0, pist: { x: 0, w: 26 }, yakit: 120, yak: 45, yardim: true,
      is: 'Pistin tam üstündesin. Roketi yavaşlatarak indir.',
      fikir: 'Ay’da hava yok. Motor kapalıyken hızın her saniye 1,6 m/s artar; seni yavaşlatabilecek tek şey itki.' },
    { id: 2, gez: 'Ay', ad: 'Yana kayıyorsun', h: 60, x: -34, vx: 5, vy: 0, pist: { x: 14, w: 24 }, yakit: 170, yak: 45, yardim: true,
      is: 'Roket sağa doğru 5 m/s ile kayıyor. Pistin üstünde durdur ve in.',
      fikir: 'Yatayda kuvvet yoksa yatay hız değişmez. Durmak için ters yöne itmen gerekir (eylemsizlik).' },
    { id: 3, gez: 'Ay', ad: 'Az yakıt', h: 80, x: -8, vx: 0, vy: -4, pist: { x: 0, w: 22 }, yakit: 130, yak: 35,
      is: 'Depoda az yakıt var. Önce düş, sonra tek ve kararlı bir frenle in.',
      fikir: 'Havada asılı kalmak da yakıt yakar. En az yakıt, geç başlayan tek bir frenle harcanır.' },
    { id: 4, gez: 'Titan', ad: 'Limit hız', h: 90, x: 0, vx: 0, vy: 0, pist: { x: 0, w: 22 }, yakit: 120, yak: 40,
      is: 'Motoru hemen açma. Hızın bir süre sonra artmayı bıraktığını izle, en sonda frenle.',
      fikir: 'Titan’ın havası çok yoğun. Hava direnci ağırlığa eşitlenince hız sabit kalır: limit hız.' },
    { id: 5, gez: 'Titan', ad: 'Yan rüzgâr', h: 80, x: -30, vx: 0, vy: 0, pist: { x: 0, w: 22 }, ruzgar: 6, yakit: 160, yak: 40,
      is: 'Sağa doğru 6 m/s rüzgâr esiyor. Sürüklenmeyi hesaba kat.',
      fikir: 'Hava direnci, roketin havaya göre hızına bağlıdır. Rüzgâr seni kendi hızına doğru sürükler.' },
    { id: 6, gez: 'Mars', ad: 'Dar pist', h: 100, x: -30, vx: 3, vy: -3, pist: { x: 20, w: 15 }, yakit: 200, yak: 35,
      is: 'Pist küçük. Önce hizalan, sonra alçal.',
      fikir: 'Yatay ve düşey hareket birbirinden bağımsızdır; ikisini ayrı ayrı planlayabilirsin.' },
    { id: 7, gez: 'Mars', ad: 'Toz fırtınası', h: 90, x: 24, vx: -2, vy: -4, pist: { x: -10, w: 22 }, ruzgar: 20, sis: 1, yakit: 200, yak: 35,
      is: 'Görüş çok az. Göstergelere güven.',
      fikir: 'Mars’ın havası çok ince. 20 m/s rüzgâr bile roketi neredeyse hiç itmez.' },
    { id: 8, gez: 'Dünya', ad: 'Eve dönüş', h: 130, x: 0, vx: 0, vy: 0, pist: { x: 0, w: 26 }, yakit: 260, yak: 45, yardim: true,
      is: 'Yerçekimi Ay’dakinin altı katı. Freni erken düşün.',
      fikir: 'Durma mesafesi hızın karesiyle artar: hızın iki katına çıkarsa dört kat yol gerekir.' },
    { id: 9, gez: 'Dünya', ad: 'Hareketli platform', h: 130, x: -10, vx: 0, vy: 0, pist: { x: -30, w: 26, v: 2.5 }, yakit: 280, yak: 45,
      is: 'Platform sağa 2,5 m/s ile gidiyor. Onunla aynı hızda in.',
      fikir: 'Önemli olan yere göre değil, platforma göre hızın: bağıl hız sıfıra yakın olmalı.' },
    { id: 10, gez: 'Dünya', ad: 'Motor arızası', h: 130, x: -12, vx: 0, vy: -5, pist: { x: 0, w: 24 }, guc: .68, yakit: 300, yak: 35,
      is: 'Motorun gücü %68’e düştü. Freni her zamankinden erken başlat.',
      fikir: 'a = F / m: yakıt yandıkça kütle azalır, aynı itki roketi daha çok ivmelendirir.' },
    { id: 11, gez: 'Jüpiter', ad: 'Bulut istasyonu', h: 170, x: 0, vx: 0, vy: 0, pist: { x: 0, w: 30 }, yakit: 260, yak: 45,
      is: 'Jüpiter’in yüzeyi yok, yüzen istasyona iniyorsun. Hızın saniyede 24,8 m/s artar.',
      fikir: 'g büyüdükçe karar vermek için kalan süre kısalır. Net kuvvetin küçük olduğunu unutma.' },
    { id: 12, gez: 'Jüpiter', ad: 'Son sınav', h: 180, x: -14, vx: 2, vy: -6, pist: { x: 4, w: 24, v: -1.5 }, ruzgar: 8, yakit: 300, yak: 40,
      is: 'İstasyon kayıyor, rüzgâr esiyor, yerçekimi çok büyük. Öğrendiğin her şey burada.',
      fikir: 'Kuvvetleri tek tek düşün: ağırlık, itki, hava direnci. Hareketi net kuvvet belirler.' },
  ];

  const itki = g => GEZEGEN[g.gez].F * (g.guc || 1);
  function baslat(g) {
    return { t: 0, x: g.x, h: g.h, vx: g.vx, vy: g.vy, aci: 0, yakit: g.yakit, guc: 0, pistX: g.pist.x, pistV: g.pist.v || 0, bitti: null, motorSure: 0, F: 0, Fd: 0, a: -GEZEGEN[g.gez].g, kayit: [] };
  }
  const kutle = s => KURU + s.yakit;
  function adim(s, g, tus, dt) {
    if (s.bitti) return s;
    const G = GEZEGEN[g.gez], m = kutle(s), var_ = s.yakit > 0;
    // tam itki ▲ ya da denge ▬ (itki = ağırlık: net kuvvet sıfır, hız sabit)
    const hedef = !var_ ? 0 : tus.up ? 1 : tus.den ? Math.min(1, m * G.g / itki(g)) : 0;
    s.guc += (hedef - s.guc) * Math.min(1, dt * 18); if (!var_) s.guc = 0; if (s.guc < .01) s.guc = 0;
    const yon = var_ ? (tus.right ? 1 : 0) - (tus.left ? 1 : 0) : 0;
    s.aci += (yon * EGIM - s.aci) * Math.min(1, dt * 5);
    const F = itki(g) * s.guc;
    // hava direnci: havaya göre hız (rüzgâr yalnızca yatay)
    const ux = s.vx - (g.ruzgar || 0), uy = s.vy, u = Math.hypot(ux, uy), dx = -G.k * u * ux, dy = -G.k * u * uy;
    const ax = (F * Math.sin(s.aci) + yon * G.yan + dx) / m, ay = (F * Math.cos(s.aci) + dy) / m - G.g;
    s.vx += ax * dt; s.vy += ay * dt; s.x += s.vx * dt; s.h += s.vy * dt; s.pistX += s.pistV * dt; s.t += dt;
    s.yakit = Math.max(0, s.yakit - DEPO / G.sure * (s.guc + (yon ? .12 : 0)) * dt); if (s.guc > .1) s.motorSure += dt;
    s.F = F; s.Fd = dy; s.Fdx = dx; s.a = ay; s.ax = ax; s.yon = yon;
    const son = s.kayit[s.kayit.length - 1];
    if (!son || s.t - son.t >= .1 || s.h <= 0) s.kayit.push({ t: s.t, h: Math.max(0, s.h), v: -s.vy, vx: s.vx - s.pistV, on: s.guc > .1, tam: !!tus.up && s.guc > .1, m: m, yakit: s.yakit });
    if (Math.abs(s.x) > 85) { s.bitti = { tur: 'alan' }; return s; }
    if (s.h <= 0) {
      s.h = 0; const vy = Math.abs(s.vy), vx = Math.abs(s.vx - s.pistV), ustunde = Math.abs(s.x - s.pistX) < g.pist.w / 2;
      const saglam = vy <= GUVENLI_VY && vx <= GUVENLI_VX;
      const yuzde = s.yakit / g.yakit * 100;
      s.bitti = { tur: !saglam ? 'kaza' : ustunde ? 'inis' : 'disari', vy, vx, uzak: s.x - s.pistX, ustunde, yuzde,
        yildiz: saglam && ustunde ? 1 + (vy <= YUMUSAK_VY ? 1 : 0) + (yuzde >= g.yak ? 1 : 0) : 0, yumusak: vy <= YUMUSAK_VY, tasarruf: yuzde >= g.yak };
    }
    return s;
  }
  // bu hızdan güvenli hıza inmek için gereken yol (motor sürekli açık, hava direnci hesaba katılmaz)
  function frenYolu(g, v, m) { const a = itki(g) / m - GEZEGEN[g.gez].g; return v <= GUVENLI_VY ? 0 : a <= 0 ? Infinity : (v * v - GUVENLI_VY * GUVENLI_VY) / (2 * a); }
  // kayıtta tam frenin hâlâ yettiği son an
  function sonFren(g, kayit) { let e = null; for (const k of kayit) if (k.v > GUVENLI_VY && frenYolu(g, k.v, k.m) + k.v * .12 <= k.h) e = k; return e; }

  const API = { KURU, DEPO, GUVENLI_VY, GUVENLI_VX, YUMUSAK_VY, GEZEGEN, GOREV, baslat, adim, kutle, itki, frenYolu, sonFren };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else kok.BFY_ROKET = API;
})(typeof window !== 'undefined' ? window : this);
