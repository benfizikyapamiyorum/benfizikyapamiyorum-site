    /* 2028 Soru Koçu şekilleri. uret.py bunları araclar/2028/sekil.js içindeki ortak çizim araçlarıyla (eksen, cizgi, nokta, y, sar) birleştirir. */
    katman() {
      const e = eksen([24, [0, 5, 10, 15, 20]], [2300, [0, 400, 800, 1000, 1600, 2000]], 'Derinlik (cm)', 'Sıvı basıncı (Pa)', 330);
      return sar(330, 'Sıvı basıncı–derinlik grafiği. X doğrusu 10 cm’de 1000 Pa, 20 cm’de 2000 Pa noktalarından; Y doğrusu 10 cm’de 800 Pa, 20 cm’de 1600 Pa noktalarından geçiyor.',
        e.s + cizgi(e, [[0, 0], [20, 1600]], Y) + cizgi(e, [[0, 0], [20, 2000]], T) + nokta(e, 10, 1000, T) + nokta(e, 20, 2000, T) + nokta(e, 10, 800, Y) + nokta(e, 20, 1600, Y)
        + y(e.fx(21.4), e.fy(2000) + 6, 'X', { r: T, w: 800, b: 18 }) + y(e.fx(21.4), e.fy(1600) + 6, 'Y', { r: Y, w: 800, b: 18 }));
    },
    gemi() {
      const su = 172;
      const s = `<defs><linearGradient id="gsu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe5ee"/><stop offset="1" stop-color="#9cc4d3"/></linearGradient></defs>
      <path d="M70 124H330L306 196Q302 206 290 206H112Q98 206 92 196Z" fill="#8c4a2b"/><path d="M70 124H330L322 148H79Z" fill="#33453d"/>
      <rect x="270" y="74" width="40" height="50" fill="#f4f2ea" stroke="${M}" stroke-width="1.6"/><path d="M276 84h28v9h-28z" fill="#8fb3c0"/><rect x="284" y="54" width="13" height="20" fill="#d59a3a"/>
      ${[[100, 98, '#d59a3a'], [146, 98, '#1f6b5a'], [192, 98, '#b8672f'], [100, 72, '#5d98ad'], [146, 72, '#d59a3a'], [192, 72, '#1f6b5a']].map(k => `<rect x="${k[0]}" y="${k[1]}" width="44" height="25" fill="${k[2]}" stroke="#fff"/><path d="M${k[0] + 11} ${k[1] + 4}v17m11-17v17m11-17v17" stroke="#fff" stroke-opacity=".45"/>`).join('')}
      <path d="M8 ${su}H392V240H8Z" fill="url(#gsu)" fill-opacity=".78"/><path d="M8 ${su}H392" stroke="#5d98ad" stroke-width="2.4"/>
      <path d="M86 ${su}H314" stroke="#fff" stroke-width="4"/><path d="M314 ${su - 2}L352 146" stroke="${M}" stroke-width="1.4"/>`;
      return sar(250, 'Nehirde yüzen yük gemisi. Su yüzeyi, gövdeye boyanmış K çizgisinin tam üstünde.', s + y(360, 140, 'K çizgisi', { r: M, w: 800, a: 'middle' }) + y(200, 230, 'nehir suyu', { r: '#33596a', w: 700 }));
    },
    boru() {
      const D = [['K', 82, 118], ['L', 200, 46], ['M', 318, 86]], ust = 168, alt = 222;
      let s = `<rect x="14" y="${ust}" width="372" height="${alt - ust}" rx="6" fill="#c9cfc6" stroke="${M}" stroke-width="2"/>${Array.from({ length: 23 }, (_, i) => `<path d="M${24 + i * 16} ${ust + 2}l-7 ${alt - ust - 4}" stroke="#aeb8ae" stroke-width="2"/>`).join('')}`;
      D.forEach(([ad, x, h]) => {
        s += `<rect x="${x - 7}" y="${ust - h}" width="14" height="${h}" fill="#8fc3d6"/><path d="M${x - 7} ${ust - 142}V${ust}M${x + 7} ${ust - 142}V${ust}" stroke="${M}" stroke-width="2"/><path d="M${x - 7} ${ust - h}h14" stroke="#3f7f97" stroke-width="2.4"/>`;
        s += `<circle cx="${x}" cy="195" r="14" fill="#fff"/>` + y(x, 201, ad, { r: M, w: 800, b: 17 });
      });
      s += y(200, 249, 'yalıtımla kaplı yatay boru', { b: 14 });
      return sar(258, 'Yatay boruya takılı üç düşey tüp. Su en yüksek K’nin üstündeki tüpte, sonra M’nin üstündekinde, en alçak L’nin üstündekinde.', s);
    },
    denge() {
      const e = eksen([11, [0, 2, 4, 6, 8, 10]], [90, [0, 20, 40, 60, 80]], 'Zaman (dakika)', 'Sıcaklık (°C)', 320);
      const eg = (a, r) => { const P = []; for (let t = 0; t <= 6; t += .25) P.push([t, 40 + a * Math.pow(1 - t / 6, 2)]); P.push([10, 40]); return cizgi(e, P, r); };
      return sar(320, 'Sıcaklık–zaman grafiği. X 80 °C’den, Y 20 °C’den başlıyor. İkisi 6. dakikada 40 °C’de buluşuyor ve sonra sabit kalıyor.',
        e.s + kesik(`M${e.fx(6)} ${e.fy(0)}V${e.fy(40)}H${e.fx(0)}`) + eg(-20, Y) + eg(40, T) + nokta(e, 6, 40, M) + y(e.fx(1.9), e.fy(66), 'X', { r: T, w: 800, b: 18 }) + y(e.fx(1.9), e.fy(18), 'Y', { r: Y, w: 800, b: 18 }));
    },
    kizak() {
      const x0 = 56, fx = v => x0 + 50 * v, fy = v => 172 - 4 * v;
      let s = '';
      [10, 20, 30, -10].forEach(v => { s += `<path d="M${x0} ${fy(v)}H372" stroke="${C}"/>` + y(x0 - 9, fy(v) + 5, String(v).replace('-', '−'), { a: 'end' }); });
      s += y(x0 - 9, fy(0) + 5, '0', { a: 'end' });
      s += `<path d="M${fx(0)} ${fy(0)}V${fy(30)}H${fx(4)}V${fy(0)}Z" fill="${T}" fill-opacity=".13"/><path d="M${fx(4)} ${fy(0)}V${fy(-10)}H${fx(6)}V${fy(0)}Z" fill="${Y}" fill-opacity=".16"/>`;
      s += `<path d="M${x0} 34V232M${x0} ${fy(0)}H384" stroke="${M}" stroke-width="1.8" fill="none"/><path d="M${x0 - 5} 37l5-9 5 9zM381 ${fy(0) - 5}l9 5-9 5z" fill="${M}"/>`;
      s += kesik(`M${fx(4)} ${fy(30)}V${fy(-10)}`) + `<path d="M${fx(0)} ${fy(30)}H${fx(4)}M${fx(4)} ${fy(-10)}H${fx(6)}" stroke="${T}" stroke-width="3.6" stroke-linecap="round"/>`;
      s += y(fx(2), fy(0) + 20, '2') + y(fx(4) - 10, fy(0) + 20, '4') + y(fx(6), fy(0) - 9, '6') + y(12, 16, 'Net kuvvet (N)', { a: 'start', w: 700, r: M }) + y(214, 254, 'Yer değiştirme (m)', { w: 700, r: M });
      return sar(262, 'Net kuvvet–yer değiştirme grafiği: 0 ile 4 m arasında +30 N, 4 m ile 6 m arasında −10 N.', s);
    },
    pist() {
      const z = 196, k = 27, P = [['K', 34, 5], ['L', 122, 0], ['M', 206, 3.2], ['N', 290, 0], ['P', 366, 1.4]], yy = h => z - h * k;
      let d = `M${P[0][1]} ${yy(P[0][2])}`;
      for (let i = 1; i < 5; i++) { const a = P[i - 1], b = P[i], m = (a[1] + b[1]) / 2; d += `C${m} ${yy(a[2])} ${m} ${yy(b[2])} ${b[1]} ${yy(b[2])}`; }
      let s = `<path d="${d}V216H34Z" fill="#dfe3da"/><path d="${d}" fill="none" stroke="${M}" stroke-width="4" stroke-linecap="round"/><path d="M14 216H390" stroke="${S}" stroke-width="1.4"/>`;
      P.forEach(([ad, x, h], i) => { s += `<circle cx="${x}" cy="${yy(h)}" r="5" fill="#fff" stroke="${T}" stroke-width="2.6"/>` + y(x, yy(h) - (i ? 14 : 0) + (i ? 0 : 26), ad, { r: M, w: 800, b: 17 }); });
      s += `<g transform="translate(40 ${yy(5) - 4})"><path d="M-12 -3H14" stroke="${T}" stroke-width="4" stroke-linecap="round"/><circle cx="-7" cy="1" r="3" fill="${M}"/><circle cx="9" cy="1" r="3" fill="${M}"/><path d="M-5 -5l5-11 7 11M0 -16l3-15M3 -29l11 8M3 -29l-9 9" fill="none" stroke="${M}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="5" cy="-39" r="6" fill="${M}"/></g>`;
      return sar(226, 'Pistin yandan görünüşü: K en yüksek nokta, L çukur, M tepe, N çukur, P daha alçak bir tepe.', s);
    },
    fener() {
      const pil = (x, yy) => `<rect x="${x}" y="${yy - 9}" width="34" height="18" rx="2.5" fill="#d59a3a" stroke="${M}" stroke-width="1.6"/><rect x="${x}" y="${yy - 9}" width="11" height="18" rx="2.5" fill="${M}"/><rect x="${x + 34}" y="${yy - 4}" width="4" height="8" fill="${M}"/>`;
      const lamba = (x, yy) => `<circle cx="${x}" cy="${yy}" r="13" fill="#fff6d8" stroke="${M}" stroke-width="2"/><path d="M${x - 9} ${yy - 9}l18 18m0-18l-18 18" stroke="${M}" stroke-width="1.8"/>`;
      const tel = d => `<path d="${d}" fill="none" stroke="${M}" stroke-width="2" stroke-linejoin="round"/>`;
      let s = '';
      s += tel('M16 70H112V150H16Z') + pil(45, 150) + lamba(64, 70);
      s += tel('M144 70H256V150H144Z') + pil(158, 150) + pil(204, 150) + lamba(200, 70);
      s += tel('M288 70H384V176H288ZM288 138H384') + pil(317, 138) + pil(317, 176) + lamba(336, 70);
      ['K', 'L', 'M'].forEach((a, i) => { s += y([64, 200, 336][i], 34, a, { r: M, w: 800, b: 18 }); });
      return sar(200, 'Üç devre. K: bir pil ve bir lamba. L: art arda bağlı iki pil ve bir lamba. M: yan yana iki kolda birer pil ve bir lamba. Kutupların yönü aynı.', s);
    },
    sandik() {
      const e = eksen([26, [0, 4, 8, 12, 16, 20, 24]], [14, [0, 4, 8, 12]], 'Çekme kuvveti (N)', 'Sürtünme kuvveti (N)', 310);
      return sar(310, 'Sürtünme kuvveti–çekme kuvveti grafiği: 12 N’a kadar sürtünme çekme kuvvetine eşit artıyor, 12 N’da 8 N’a iniyor ve sonra 8 N’da sabit kalıyor.',
        e.s + cizgi(e, [[0, 0], [12, 12]], T) + kesik(`M${e.fx(12)} ${e.fy(12)}V${e.fy(8)}`) + cizgi(e, [[12, 8], [24, 8]], T) + nokta(e, 12, 12, T) + nokta(e, 12, 8, T));
    },
    legen() {
      const cm = 14, x0 = 32, ust = 36, alt = 176, sinir = x0 + 12 * cm;
      const t1 = [0, 4, 8, 12], t2 = [14, 16, 18, 20, 22, 24];
      let s = `<rect x="${x0 - 14}" y="${ust}" width="${sinir - x0 + 14}" height="${alt - ust}" fill="#a9cfdd"/><rect x="${sinir}" y="${ust}" width="${12 * cm + 14}" height="${alt - ust}" fill="#dceef3"/><rect x="${x0 - 14}" y="${ust}" width="${24 * cm + 28}" height="${alt - ust}" fill="none" stroke="${M}" stroke-width="2.4"/>`;
      s += t1.concat(t2).map(c => `<path d="M${x0 + c * cm} ${ust + 2}V${alt - 2}" stroke="#2f6d85" stroke-width="3"/>`).join('');
      s += y(x0 + 6 * cm, 24, 'derin bölge', { r: M, w: 700 }) + y(x0 + 18 * cm, 24, 'sığ bölge', { r: M, w: 700 });
      s += `<rect x="${x0 - 14}" y="184" width="${24 * cm + 28}" height="42" rx="3" fill="#f3e3b3" stroke="#b8902f"/>`;
      for (let c = 0; c <= 24; c++) s += `<path d="M${x0 + c * cm} 184v${c % 4 ? 8 : 14}" stroke="${M}" stroke-width="1.3"/>` + (c % 4 ? '' : y(x0 + c * cm, 216, c, { r: M, b: 14 }));
      return sar(250, 'Dalga leğeninin üstten görünüşü ve santimetre cetveli. Derin bölgede tepeler 0, 4, 8 ve 12 cm’de; sığ bölgede 14, 16, 18, 20, 22 ve 24 cm’de.', s + y(200, 245, 'cetvel (cm)', { b: 14 }));
    },
    donme() {
      const cx = 200, cy = 136, b = 48;
      const kisi = (x, yy, r) => `<ellipse cx="${x}" cy="${yy}" rx="15" ry="8.5" fill="${r}"/><circle cx="${x}" cy="${yy}" r="7" fill="#4a3426"/>`;
      let s = `<circle cx="${cx}" cy="${cy}" r="124" fill="#e9ece4" stroke="${M}" stroke-width="2.4"/>${[0, 45, 90, 135].map(a => `<path d="M${cx - 124} ${cy}H${cx + 124}" transform="rotate(${a + 22} ${cx} ${cy})" stroke="#d3d9cf" stroke-width="2"/>`).join('')}`;
      s += `<circle cx="${cx}" cy="${cy}" r="${b}" fill="none" stroke="${T}" stroke-width="1.8" stroke-dasharray="6 5"/><circle cx="${cx}" cy="${cy}" r="${2 * b}" fill="none" stroke="${Y}" stroke-width="1.8" stroke-dasharray="6 5"/>`;
      s += `<path d="M${cx} ${cy}V${cy - b}M${cx} ${cy}H${cx + 2 * b}" stroke="${M}" stroke-width="1.8"/><circle cx="${cx}" cy="${cy}" r="6" fill="${M}"/>` + kisi(cx, cy - b, T) + kisi(cx + 2 * b, cy, Y);
      s += y(cx - 8, cy - 20, '1 m', { a: 'end', r: M, w: 700 }) + y(cx + b + 4, cy + 21, '2 m', { r: M, w: 700 }) + y(cx, cy - b - 15, 'Ali', { r: T, w: 800, b: 16 }) + y(cx + 2 * b - 10, cy - 17, 'Zehra', { r: Y, w: 800, b: 16 });
      return sar(272, 'Dönen platformun üstten görünüşü. Ali merkezden 1 m, Zehra 2 m uzakta.', s);
    },
    mum() {
      const o = 122, x = c => 24 + c * 3.9, X1 = x(0), L = x(60), P = x(90);
      let s = `<rect x="14" y="190" width="372" height="13" rx="2" fill="#a8b2aa" stroke="${M}" stroke-width="1.4"/><path d="M14 ${o}H386" stroke="${S}" stroke-width="1.2" stroke-dasharray="8 5"/>`;
      s += `<path d="M${X1} 190V${o + 0}M${L} 190V${o + 46}M${P} 190V${o + 40}" stroke="${M}" stroke-width="3"/>`;
      s += `<rect x="${X1 - 6}" y="${o - 34}" width="12" height="34" fill="#f2ead2" stroke="#b9a872"/><path d="M${X1} ${o - 34}v-5" stroke="${M}" stroke-width="1.6"/><path d="M${X1} ${o - 58}q9 12 0 19q-9-7 0-19z" fill="#e8932f"/>`;
      s += `<path d="M${L} ${o - 48}q15 48 0 96q-15-48 0-96z" fill="#bfe0ea" stroke="#3f7f97" stroke-width="2"/><rect x="${P - 3}" y="${o - 42}" width="6" height="84" fill="#fff" stroke="${M}" stroke-width="1.8"/>`;
      s += `<path d="M${P - 6} ${o + 2}v17" stroke="#d9cfa9" stroke-width="5"/><path d="M${P - 6} ${o + 20}q5 5 0 10q-5-5 0-10z" fill="#e8932f"/>`;
      s += y(X1 + 4, 50, 'mum', { r: M, w: 700 }) + y(L, 60, 'mercek', { r: M, w: 700 }) + y(P - 4, 68, 'perde', { r: M, w: 700 });
      const ok = (a, b, t) => `<path d="M${a} 220H${b}" stroke="${M}" stroke-width="1.5"/><path d="M${a} 214v12M${b} 214v12" stroke="${M}" stroke-width="1.5"/>` + y((a + b) / 2, 240, t, { r: M, w: 700 });
      return sar(250, 'Optik ray: mum mercekten 60 cm, perde merceğin öbür yanında 30 cm uzakta. Perdede ters ve küçük görüntü var.', s + ok(X1, L, '60 cm') + ok(L, P, '30 cm'));
    }
