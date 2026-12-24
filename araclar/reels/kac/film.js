// THE FILM — kare t. Her şey score.js'ten okunur; telefondaki ekranlar sitenin gerçek ekranlarıdır.
(function () {
  const U = globalThis.U, G = globalThis.G, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { ev, T, BEAT, clock } = S, { clamp, lerp, ease, keys } = U, W = G.W, H = G.H;
  const Y = '#173f36', KOYU = '#10241f', A = '#f1ca75', KG = '#f7f8f3', AC = '#d6e5dd';
  const im = {};
  const e3 = (x) => 1 - Math.pow(1 - clamp(x), 3), back = (x) => ease.outBack(clamp(x), 1.6);
  const ara = (t, a, d) => clamp((t - a) / d);
  function yaz(c, s, x, y, o = {}) {
    const { b = 80, w = 800, r = Y, al = 'left', a = 1, ls = -0.035 } = o;
    c.save(); c.globalAlpha *= a; c.font = `${w} ${b}px PJS`; c.letterSpacing = `${(b * ls).toFixed(1)}px`; c.textAlign = al; c.textBaseline = 'alphabetic'; c.fillStyle = r; c.fillText(s, x, y); c.restore();
  }
  function kutu(c, x, y, w, h, r, f, golge) { c.save(); if (golge) { c.shadowColor = 'rgba(16,36,31,.32)'; c.shadowBlur = 60; c.shadowOffsetY = 26; } c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); c.restore(); }
  function zemin(c, renk, t, isik) {
    c.fillStyle = renk; c.fillRect(0, 0, W, H);
    const g = c.createRadialGradient(W * (0.75 + 0.06 * Math.sin(t * 0.7)), H * 0.2, 0, W * 0.75, H * 0.2, H * 0.75);
    g.addColorStop(0, isik); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  }
  // satır satır yükselen başlık
  function baslik(c, t, t0, satir, x, y, o = {}) {
    satir.forEach((s, i) => { const k = o.hazir ? 1 : e3(ara(t, t0 + i * 0.09, 0.32)); if (k <= 0) return; yaz(c, s, x, y + i * (o.b || 80) * 1.1 + (1 - k) * 46, { ...o, a: k }); });
  }

  // ---------- 1) yazılı kâğıdı ----------
  function kagit(c, t) {
    c.save(); const nab = Math.exp(-Math.max(0, t - ev.damga) * 7) * (t >= ev.damga ? 1 : 0);
    c.translate(W / 2 - 20, 1120); c.rotate(-0.045 + 0.01 * Math.sin(t * 1.6)); c.scale(1 + 0.035 * nab, 1 + 0.035 * nab);
    kutu(c, -390, -400, 780, 960, 26, '#fffefa', true);
    yaz(c, 'FİZİK', -330, -300, { b: 52 }); yaz(c, '1. dönem 2. yazılı', -330, -248, { b: 34, w: 600, r: '#596a62', ls: -0.02 });
    c.strokeStyle = '#dbe3da'; c.lineWidth = 3; c.beginPath(); c.moveTo(-330, -205); c.lineTo(90, -205); c.stroke();
    // 1. soru: hız-zaman grafiği
    yaz(c, '1', -330, -100, { b: 40 });
    c.save(); c.translate(-250, 90); c.strokeStyle = '#dbe3da'; c.lineWidth = 2.5; for (let i = 1; i < 5; i++) { c.beginPath(); c.moveTo(i * 75, 0); c.lineTo(i * 75, -190); c.moveTo(0, -i * 45); c.lineTo(330, -i * 45); c.stroke(); }
    c.strokeStyle = KOYU; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -215); c.lineTo(0, 0); c.lineTo(355, 0); c.stroke();
    c.strokeStyle = '#1f7a58'; c.lineWidth = 8; c.lineJoin = 'round'; c.beginPath(); c.moveTo(0, 0); c.lineTo(150, -135); c.lineTo(300, -135); c.stroke();
    yaz(c, 'v (m/s)', 16, -205, { b: 27, w: 700, ls: 0 }); yaz(c, 't (s)', 300, 40, { b: 27, w: 700, ls: 0 }); c.restore();
    c.fillStyle = '#e6ebe3'; for (const [y, w] of [[-70, 170], [-30, 130], [10, 160]]) { c.beginPath(); c.roundRect(150, y, w, 16, 8); c.fill(); }
    yaz(c, '2', -330, 230, { b: 40 }); c.fillStyle = '#e6ebe3'; for (const [y, w] of [[205, 560], [250, 500], [295, 540]]) { c.beginPath(); c.roundRect(-250, y, w, 16, 8); c.fill(); }
    yaz(c, '3', -330, 415, { b: 40 }); for (const [y, w] of [[390, 520], [435, 560], [480, 380]]) { c.fillStyle = '#e6ebe3'; c.beginPath(); c.roundRect(-250, y, w, 16, 8); c.fill(); }
    // not dairesi
    let n = '?', sek = 1;
    if (t < ev.damga) { const k = S.tik.filter((q) => q.t <= t).pop(); n = k ? String(k.n) : '85'; sek = k ? 1 + 0.08 * Math.exp(-(t - k.t) * 25) : 1; } else sek = 1 + 0.55 * Math.exp(-(t - ev.damga) * 9);
    c.translate(255, -265); c.scale(sek, sek); c.strokeStyle = '#c2461d'; c.lineWidth = 11; c.beginPath(); c.ellipse(0, 0, 112, 100, -0.1, 0.25, Math.PI * 2 + 0.05); c.stroke();
    yaz(c, n, 0, n === '?' ? 48 : 35, { b: n === '?' ? 132 : 98, r: '#c2461d', al: 'center' }); c.restore();
  }
  function kanca(c, t) {
    zemin(c, A, t, 'rgba(255,244,214,.75)');
    ['Fizik yazılısından', 'kaç alırsın?'].forEach((s, i) => { const k = 0.9 + 0.1 * e3(ara(t, -0.1 + i * 0.12, 0.35)); c.save(); c.translate(70, 360 + i * 124); c.scale(k, k); yaz(c, s, 0, 0, { b: i ? 128 : 98, r: KOYU }); c.restore(); });
    kagit(c, t);
  }

  // ---------- 2) telefon ----------
  const PW = 748, PX = 150, PY = 560, k = PW / 390, UST = 66;
  function ekran(c, img, off, a = 1) { if (!im[img] || a <= 0) return; c.save(); c.globalAlpha *= a; c.drawImage(im[img], 0, -off * k, PW, im[img].height * PW / im[img].width); c.restore(); }
  function telefon(c, y, cizim, off) {
    kutu(c, PX - 18, y - 18, PW + 36, 1700, 84, '#0b1714', true);
    c.save(); c.beginPath(); c.roundRect(PX, y, PW, 1660, 68); c.clip(); c.translate(PX, y); c.fillStyle = KG; c.fillRect(0, 0, PW, 1660);
    c.save(); c.translate(0, UST * k); cizim(c); c.restore();
    c.save(); c.beginPath(); c.rect(0, 0, PW, UST * k); c.clip(); c.drawImage(im.a0, 0, 0, PW, im.a0.height * PW / im.a0.width); c.restore(); c.restore();
  }
  function parmak(c, t, off, bas = 0) {
    for (const d of S.dokun) { if (d.t < bas) continue;
      const u = t - d.t; if (u < -0.28 || u > 0.4) continue; const x = d.x * k, y = (d.y - off) * k, g = u < 0 ? ara(u, -0.28, 0.28) : 1 - ara(u, 0.12, 0.28), s = u < 0 ? lerp(1.5, 1, ease.inQuad(ara(u, -0.28, 0.28))) : 1;
      c.save(); c.globalAlpha = g * 0.9; c.fillStyle = 'rgba(241,202,117,.78)'; c.strokeStyle = KOYU; c.lineWidth = 5; c.beginPath(); c.arc(x, y, 40 * s, 0, 7); c.fill(); c.stroke(); c.restore();
      if (u >= 0) { c.save(); c.globalAlpha = 1 - ara(u, 0, 0.4); c.strokeStyle = A; c.lineWidth = 9; c.beginPath(); c.arc(x, y, 40 + 110 * e3(u / 0.4), 0, 7); c.stroke(); c.restore(); }
    }
  }
  const offSecim = (t) => keys(t, [[T(2), 118], [T(2, 1.4), 118], [T(2, 2.2), 345], [T(9), 345]], ease.inOutCubic);
  function secim(c, t) {
    const off = offSecim(t), giris = back(ara(t, ev.telefon - 0.02, 0.5));
    const cap = t < T(3, 0.5) ? [T(2, 0.2), ['Sınıfını seç']] : t < T(4) ? [T(3, 0.5), ['Okulunun', 'senaryosunu seç']] : [T(4), ['Ve başla']];
    baslik(c, t, cap[0], cap[1], 76, cap[1].length > 1 ? 345 : 400, { b: 98, r: KG });
    telefon(c, lerp(H + 40, PY, giris), (c) => {
      ekran(c, 'a0', off); S.dokun.slice(0, 2).forEach((d) => { if (t >= d.t) ekran(c, d.img, off, ara(t, d.t, 0.08)); }); parmak(c, t, off);
    });
  }
  function sorular(c, t) {
    const i = S.soru.filter((q) => q.t <= t).length - 1, q = S.soru[i], off = i === 2 ? 285 : 120, u = ara(t, q.t, i > 2 ? 0.1 : 0.2);
    baslik(c, t, T(5), ['10 soru çöz'], 76, 370, { b: 98, r: KG });
    for (let j = 0; j < 10; j++) { const dolu = j <= i, pop = j === i ? 1 + 0.5 * Math.exp(-(t - q.t) * 12) : 1; c.fillStyle = dolu ? A : 'rgba(255,255,255,.2)'; c.save(); c.translate(76 + 33 + j * 82, 445); c.scale(pop, pop); c.beginPath(); c.roundRect(-33, -10, 66, 20, 10); c.fill(); c.restore(); }
    telefon(c, PY, (c) => {
      const once = i > 0 ? S.soru[i - 1] : null, x = (1 - e3(u)) * PW;
      if (once && u < 1) { c.save(); c.translate(x - PW, 0); ekran(c, once.img + (i <= 3 ? 's' : ''), i === 3 ? 285 : 120); c.restore(); }
      c.save(); c.translate(i ? x : 0, 0); ekran(c, q.img, off); const d = S.dokun[3 + i]; if (i < 3 && t >= d.t) ekran(c, d.img, off, ara(t, d.t, 0.08)); c.restore(); parmak(c, t, off, q.t);
    });
  }

  // ---------- 3) tahmini not ----------
  function notu(c, t) {
    const indi = t >= ev.drop, u = t - ev.drop;
    if (indi) zemin(c, A, t, 'rgba(255,244,214,.8)'); else { c.fillStyle = KOYU; c.fillRect(0, 0, W, H); }
    if (indi) { c.save(); c.translate(W / 2, 860); c.rotate(u * 0.12); c.fillStyle = 'rgba(255,255,255,.22)'; for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 1900, a, a + 0.19); c.fill(); } c.restore(); }
    const s = indi ? 1 + 0.12 * Math.exp(-u * 8) : 0.96; c.save(); c.translate(W / 2, 860); c.scale(s, s);
    kutu(c, -440, -330, 880, 640, 56, indi ? KOYU : '#173029', indi);
    yaz(c, 'Tahmini notun', -370, -215, { b: 58, w: 600, r: AC });
    if (indi) yaz(c, 'örnek sonuç', 370, -217, { b: 34, w: 600, r: '#a9bdb3', al: 'right', ls: -0.01 });
    let n = '50–65'; if (!indi) { const a = 5 * Math.floor(U.hash(Math.floor(t * 15), 3) * 17); n = `${a}–${a + 15}`; }
    yaz(c, n, -376, 35, { b: 236, r: indi ? A : 'rgba(241,202,117,.45)', ls: -0.05 });
    const by = 165, bw = 740; c.fillStyle = 'rgba(255,255,255,.16)'; c.beginPath(); c.roundRect(-370, by, bw, 26, 13); c.fill();
    if (indi) { const g = e3(ara(t, ev.drop + 0.1, 0.6)); c.fillStyle = A; c.beginPath(); c.roundRect(-370 + bw * 0.5, by, bw * 0.15 * g, 26, 13); c.fill(); }
    yaz(c, '0', -370, by + 82, { b: 38, w: 600, r: '#a9bdb3', ls: 0 }); yaz(c, '100', 370, by + 82, { b: 38, w: 600, r: '#a9bdb3', al: 'right', ls: 0 }); c.restore();
    if (indi) for (let i = 0; i < 46; i++) { const h = (j) => U.hash(i, j + 5), a = -Math.PI / 2 + (h(1) - 0.5) * 2.6, v = 900 + h(2) * 900, x = W / 2 + Math.cos(a) * v * u * 0.8, y = 760 + Math.sin(a) * v * u + 1100 * u * u; if (y > H + 40) continue; c.save(); c.translate(x, y); c.rotate(h(3) * 6 + u * (h(4) - 0.5) * 14); c.fillStyle = [Y, '#fffefa', '#c2461d', '#1f7a58'][i % 4]; c.fillRect(-13, -8, 26, 16); c.restore(); }
    const f = indi ? 0.85 * Math.exp(-u * 13) : 0; if (f > 0.01) { c.fillStyle = `rgba(255,253,244,${f})`; c.fillRect(0, 0, W, H); }
  }
  function sonuc(c, t) {
    zemin(c, Y, t, 'rgba(120,190,150,.28)');
    const plan = t >= ev.plan, off = keys(t, [[ev.konu, 520], [ev.plan - 0.12, 530], [ev.plan + 0.3, 1240], [ev.son, 1262]], ease.inOutCubic);
    baslik(c, t, plan ? ev.plan : ev.konu, plan ? ['Önce neye', 'çalışacaksın?'] : ['Hangi konuda', 'eksiğin var?'], 76, 335, { b: 98, r: KG });
    telefon(c, lerp(H * 0.8, PY, e3(ara(t, ev.konu - 0.05, 0.4))), (c) => { ekran(c, 'c', off);
      if (!plan) for (let i = 0; i < 2; i++) { const g = e3(ara(t, ev.konu + 0.75 + i * 0.25, 0.3)); if (g <= 0) continue; c.save(); c.globalAlpha = g; c.strokeStyle = '#c2461d'; c.lineWidth = 6; c.beginPath(); c.roundRect(24 * k, (573 + i * 48 - off) * k, 342 * k, 46 * k, 18); c.stroke(); c.restore(); }
    });
  }

  // ---------- 4) kapanış ----------
  function son(c, t) {
    zemin(c, A, t, 'rgba(255,244,214,.8)');
    const g = back(ara(t, ev.son, 0.4)); c.save(); c.translate(180, 390); c.scale(0.6 + 0.4 * g, 0.6 + 0.4 * g); c.rotate(0.05 * Math.sin(t * Math.PI / BEAT / 2)); c.beginPath(); c.arc(0, 0, 108, 0, 7); c.save(); c.clip(); c.drawImage(im.logo, -112, -112, 224, 224); c.restore(); c.restore();
    baslik(c, t, ev.son - 0.12, ['Sen kaç', 'alırsın?'], 70, 680, { b: 176, r: KOYU, ls: -0.045 });
    baslik(c, t, ev.son + 0.5, ['10 soru, yaklaşık 8 dakika. Ücretsiz.', '9, 10 ve 11. sınıf · 2. yazılı'], 76, 1010, { b: 45, w: 600, r: '#2b4a40', ls: -0.02 });
    const p = back(ara(t, ev.pil - 0.03, 0.35)); if (t >= ev.pil - 0.03) { const nab = 1 + 0.025 * Math.exp(-clock.phase(t) * 5); c.save(); c.translate(500, 1220); c.scale(p * nab, p * nab); kutu(c, -424, -78, 848, 156, 40, KOYU, true); yaz(c, 'Bağlantı profilimde', 0, 23, { b: 68, r: A, al: 'center' }); c.restore(); }
    baslik(c, t, ev.pil + 0.25, ['benfizikyapamiyorum.com'], 500, 1395, { b: 46, w: 700, r: KOYU, al: 'center', ls: -0.02 });
  }

  Studio.film({
    async init() {
      await Studio.loadFont('PJS', 'img/pjs.ttf', '200 800');
      const ad = ['a0', 'a1', 'a2', 'c', 'b0s', 'b1s', 'b2s']; for (let i = 0; i < 10; i++) ad.push('b' + i);
      await Promise.all(ad.map(async (n) => { im[n] = await Studio.loadImage(`img/${n}.png`); })); im.logo = await Studio.loadImage('img/logo.webp');
    },
    draw(c, t) {
      if (t < ev.telefon) return kanca(c, t);
      if (t < ev.nefes) { zemin(c, Y, t, 'rgba(120,190,150,.28)'); (t < T(5) ? secim : sorular)(c, t);
        const f = 1 - e3((t - ev.telefon) / 0.3); if (f > 0) { c.save(); c.fillStyle = A; c.fillRect(0, 0, W, H * f); c.restore(); } return; }
      if (t < ev.konu) return notu(c, t);
      if (t < ev.son) return sonuc(c, t);
      son(c, t);
    },
    fadeOut: 0, post: { paper: 0, vignette: 0, grain: 0 },
  });
})();
