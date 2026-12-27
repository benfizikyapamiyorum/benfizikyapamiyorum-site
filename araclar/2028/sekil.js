/* 2028 sayfalarının şekilleri. Hepsi ölçekli çizilir; metinler sayfanın yazı tipini kullanır. */
const SEKIL = (() => {
  const M = '#12241f', S = '#596a62', C = '#dfe6de', T = '#b8672f', Y = '#1f6b5a';
  const y = (x, yy, t, o = {}) => `<text x="${x}" y="${yy}" font-size="${o.b || 15}" font-weight="${o.w || 600}" fill="${o.r || S}" text-anchor="${o.a || 'middle'}">${t}</text>`;
  const sar = (h, ad, ic) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 ${h}" role="img" aria-label="${ad}">${ic}</svg>`;
  // Eksenler: x0,y0 sol alt köşe; X, Y = [en büyük değer, etiketlenecek değerler]
  function eksen(X, Yy, xad, yad, h) {
    const x0 = 52, x1 = 372, y1 = 44, y0 = h - 62, fx = v => x0 + (x1 - x0) * v / X[0], fy = v => y0 - (y0 - y1) * v / Yy[0], v = n => String(n).replace('.', ',');
    let s = '';
    X[1].forEach(a => { s += `<path d="M${fx(a)} ${y1}V${y0}" stroke="${C}"/>` + y(fx(a), y0 + 21, v(a)); });
    Yy[1].forEach(a => { s += (a ? `<path d="M${x0} ${fy(a)}H${x1}" stroke="${C}"/>` : '') + y(x0 - 9, fy(a) + 5, v(a), { a: 'end' }); });
    s += `<path d="M${x0} ${y1 - 12}V${y0}H${x1 + 12}" fill="none" stroke="${M}" stroke-width="1.8" stroke-linecap="round"/><path d="M${x0 - 5} ${y1 - 9}l5-9 5 9zM${x1 + 9} ${y0 - 5}l9 5-9 5z" fill="${M}"/>`;
    s += y(x0 - 40, 16, yad, { a: 'start', w: 700, r: M }) + y((x0 + x1) / 2, h - 12, xad, { w: 700, r: M });
    return { s, fx, fy };
  }
  const cizgi = (e, P, r) => `<path d="M${P.map(p => e.fx(p[0]) + ' ' + e.fy(p[1])).join('L')}" fill="none" stroke="${r}" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>`;
  const nokta = (e, a, b, r) => `<circle cx="${e.fx(a)}" cy="${e.fy(b)}" r="5.5" fill="#fff" stroke="${r}" stroke-width="2.8"/>`;
  const kesik = d => `<path d="${d}" fill="none" stroke="${S}" stroke-width="1.5" stroke-dasharray="5 5"/>`;
  return {
    fren() {
      const e = eksen([5, [0, .5, 1.5, 2.5, 3.5, 4.5]], [25, [0, 5, 10, 15, 20]], 'Zaman (s)', 'Hız (m/s)', 300);
      return sar(300, 'Hız–zaman grafiği: 0 ile 0,5 s arasında hız 20 m/s sabit; 0,5 s ile 4,5 s arasında 20 m/s’den sıfıra düzgün azalıyor.',
        e.s + kesik(`M${e.fx(.5)} ${e.fy(20)}V${e.fy(0)}`) + cizgi(e, [[0, 20], [.5, 20], [4.5, 0]], T) + nokta(e, .5, 20, T) + nokta(e, 4.5, 0, T) + y(e.fx(.62), e.fy(20) - 10, 'frene basılıyor', { a: 'start', r: M }));
    },
    bisiklet() {
      const e = eksen([32, [0, 10, 20, 30]], [160, [0, 20, 40, 60, 80, 100, 120, 140]], 'Zaman (s)', 'Konum (m)', 330);
      return sar(330, 'Konum–zaman grafiği: Ada 0 m’den, Bora 60 m’den başlıyor. Çizgiler 20. saniyede 100 m konumunda kesişiyor. 30. saniyede Ada 150 m’de, Bora 120 m’de.',
        e.s + kesik(`M${e.fx(20)} ${e.fy(0)}V${e.fy(100)}H${e.fx(0)}`) + cizgi(e, [[0, 60], [30, 120]], Y) + cizgi(e, [[0, 0], [30, 150]], T) + nokta(e, 20, 100, M)
        + y(e.fx(7.4), e.fy(18), 'Ada', { r: T, w: 800, b: 17, a: 'start' }) + y(e.fx(5), e.fy(82), 'Bora', { r: Y, w: 800, b: 17 }));
    },
    erime() {
      const e = eksen([16, [0, 4, 9, 13, 15]], [100, [0, 20, 40, 70, 90]], 'Zaman (dakika)', 'Sıcaklık (°C)', 320);
      return sar(320, 'Sıcaklık–zaman grafiği: sıcaklık ilk 4 dakikada 20 °C’den 70 °C’ye çıkıyor, 4. ile 13. dakika arasında 70 °C’de sabit kalıyor, 15. dakikada 90 °C’ye ulaşıyor.',
        e.s + kesik(`M${e.fx(4)} ${e.fy(0)}V${e.fy(70)}M${e.fx(13)} ${e.fy(0)}V${e.fy(70)}M${e.fx(15)} ${e.fy(0)}V${e.fy(90)}`) + cizgi(e, [[0, 20], [4, 70], [13, 70], [15, 90]], T));
    },
    kaplar() {
      const D = [['K', 'su', 20, 46], ['L', 'su', 20, 92], ['M', 'su', 40, 46], ['N', 'zeytinyağı', 20, 46], ['P', 'zeytinyağı', 40, 46]], R = { su: ['#cfe5ee', '#5d98ad'], 'zeytinyağı': ['#f0dd9a', '#b8902f'] };
      let x = 14, s = `<path d="M8 216H392" stroke="${M}" stroke-width="2.4" stroke-linecap="round"/>`;
      D.forEach(([ad, sv, h, w]) => {
        const t = 214, b = h * 3.7, c = x + w / 2, r = R[sv];
        s += `<rect x="${x}" y="${t - b}" width="${w}" height="${b}" fill="${r[0]}"/><path d="M${x} ${t - b}H${x + w}" stroke="${r[1]}" stroke-width="2.4"/><path d="M${x} 48V${t}H${x + w}V48" fill="none" stroke="${M}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>`;
        s += y(c, 32, ad, { b: 19, w: 800, r: M }) + `<path d="M${c} ${t - b + 5}V${t - 5}M${c - 4} ${t - b + 11}l4-7 4 7M${c - 4} ${t - 11}l4 7 4-7" fill="none" stroke="${M}" stroke-width="1.4"/>`;
        s += y(c, 238, h + ' cm', { r: M, w: 700, b: 14 }) + y(c, 257, sv, { b: 13 });
        x += w + 24;
      });
      return sar(266, 'Beş kap. K: dar kap, 20 cm su. L: geniş kap, 20 cm su. M: dar kap, 40 cm su. N: dar kap, 20 cm zeytinyağı. P: dar kap, 40 cm zeytinyağı.', s);
    },
    top() {
      const z = 236, k = 1.86, D = [[100, 60], [50, 30], [25, 15]];
      let s = `<defs><radialGradient id="tp" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#eeb07a"/><stop offset="1" stop-color="#a9561f"/></radialGradient></defs><rect x="8" y="${z}" width="384" height="12" rx="3" fill="#8d9a92"/>`;
      D.forEach(([a, b], i) => {
        const x = 54 + i * 128, r = 11, ya = z - r - a * k, yb = z - r - b * k, x2 = x + 44;
        s += `<path d="M${x} ${ya}V${z - r}Q${x + 6} ${yb} ${x2} ${yb}" fill="none" stroke="${S}" stroke-width="1.5" stroke-dasharray="4 5"/>`;
        s += `<circle cx="${x}" cy="${ya}" r="${r}" fill="none" stroke="${T}" stroke-width="2" stroke-dasharray="3 3"/><circle cx="${x2}" cy="${yb}" r="${r}" fill="url(#tp)"/>`;
        s += y(x, ya - 18, a + ' cm', { r: M, w: 700 }) + y(x2 + (i ? 4 : 6), yb - 18, b + ' cm', { r: T, w: 800 }) + y(x + 22, z + 34, (i + 1) + '. deneme', { b: 14 });
      });
      return sar(280, 'Üç deneme: 100 cm’den bırakılan top 60 cm’ye, 50 cm’den bırakılan 30 cm’ye, 25 cm’den bırakılan 15 cm’ye sıçrıyor.', s);
    }
  };
})();
