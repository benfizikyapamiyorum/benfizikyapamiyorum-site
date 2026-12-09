// 10. sınıf · Not #4 · Mekanik enerji: korunum problemleri · FİZ.10.2.4
// Kinetik ve çekim potansiyel enerjisi (kısa hatırlatma), sürtünmesiz ortamda mekanik enerjinin korunumu,
// yolun şekli değil yükseklik farkı, sürtünmeli ortamda mekanik enerjinin ısıya dönüşmesi.
const { txt, ok, bolum, kutu, sekil, hatalar, ornek, soru, cevaplar, sonraki } = require('../lib');

const R = { ep: '#2563eb', ek: '#0f766e', isi: '#c2410c', koyu: '#1d2b53', gri: '#64748b', zemin: '#e2e8f0', kar: '#bfdbfe' };

const svg = (w, h, b, mm) => `<svg class="sk" viewBox="0 0 ${w} ${h}" style="width:${mm || w * 0.22}mm;max-width:100%">${b}</svg>`;
const kesik = (x1, y1, x2, y2, c = '#94a3b8') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="1.6" stroke-dasharray="5 4"/>`;

// Monoton kübik ara değerleme (Fritsch–Carlson): yol profili verilen noktaların üstüne/altına taşmaz.
function monoton(P) {
  const n = P.length, d = [], m = [];
  for (let i = 0; i < n - 1; i++) d.push((P[i + 1][1] - P[i][1]) / (P[i + 1][0] - P[i][0]));
  m.push(d[0]);
  for (let i = 1; i < n - 1; i++) m.push(d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2);
  m.push(d[n - 2]);
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) { m[i] = 0; m[i + 1] = 0; continue; }
    const a = m[i] / d[i], b = m[i + 1] / d[i], t = a * a + b * b;
    if (t > 9) { const k = 3 / Math.sqrt(t); m[i] = k * a * d[i]; m[i + 1] = k * b * d[i]; }
  }
  const out = [];
  for (let i = 0; i < n - 1; i++) {
    const [x0, y0] = P[i], [x1, y1] = P[i + 1], h = x1 - x0;
    for (let s = 0; s < 24; s++) {
      const t = s / 24, h00 = 2 * t ** 3 - 3 * t ** 2 + 1, h10 = t ** 3 - 2 * t ** 2 + t, h01 = -2 * t ** 3 + 3 * t ** 2, h11 = t ** 3 - t ** 2;
      out.push([x0 + t * h, h00 * y0 + h10 * h * m[i] + h01 * y1 + h11 * h * m[i + 1]]);
    }
  }
  out.push(P[n - 1]);
  return out;
}

// Yol profili. Birimler metre (ya da h birimi). s = px / birim (yatay ve düşey aynı ölçek).
// f = { pts:[[x,y]], s, nok:[{x,y,t,c,dx,dy}], tik:[[y,'etiket']], bolge:[{x1,x2,c,t}], not:[{x,y,t,c,a,size}], width }
function yol(f) {
  const s = f.s, L = f.L || 64, T = f.T || 30, B = 18;
  const xmax = Math.max(...f.pts.map(p => p[0])), ymax = f.ymax || Math.max(...f.pts.map(p => p[1]));
  const X = x => L + x * s, Y = y => T + (ymax - y) * s;
  const ps = monoton(f.pts);
  let b = '';
  b += `<polygon points="${X(0)},${Y(0) + 10} ${ps.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')} ${X(xmax)},${Y(0) + 10}" fill="${R.zemin}"/>`;
  (f.bolge || []).forEach(z => {
    const seg = ps.filter(([x]) => x >= z.x1 - 1e-9 && x <= z.x2 + 1e-9);
    b += `<polyline points="${seg.map(([x, y]) => `${X(x)},${Y(y) - 4}`).join(' ')}" fill="none" stroke="${z.c}" stroke-width="9" stroke-linecap="round"/>`;
  });
  b += `<polyline points="${ps.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')}" fill="none" stroke="${R.koyu}" stroke-width="3.6" stroke-linejoin="round"/>`;
  b += `<line x1="${L}" y1="${Y(0)}" x2="${X(xmax) + 6}" y2="${Y(0)}" stroke="${R.gri}" stroke-width="1.4"/>`;
  b += `<line x1="${L}" y1="${Y(0)}" x2="${L}" y2="${T - 14}" stroke="${R.koyu}" stroke-width="1.6"/>`;
  b += `<polygon points="${L},${T - 20} ${L - 5},${T - 10} ${L + 5},${T - 10}" fill="${R.koyu}"/>`;
  (f.tik || []).forEach(([y, e, x]) => {
    b += `<line x1="${L - 5}" y1="${Y(y)}" x2="${L + 5}" y2="${Y(y)}" stroke="${R.koyu}" stroke-width="1.6"/>`;
    b += txt(L - 9, Y(y) + 5, e, { size: 14, w: 700, c: R.koyu, a: 'end', halo: false });
    if (x !== undefined) b += kesik(L, Y(y), X(x), Y(y));
  });
  (f.nok || []).forEach(p => {
    b += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="6" fill="${p.c || R.isi}" stroke="#fff" stroke-width="2"/>`;
    if (p.t) b += txt(X(p.x) + (p.dx || 0), Y(p.y) + (p.dy === undefined ? -13 : p.dy), p.t, { c: p.c || R.isi, size: p.size || 18 });
  });
  (f.not || []).forEach(n => { b += txt(X(n.x), Y(n.y), n.t, { c: n.c || '#334155', size: n.size || 13, w: 700, a: n.a || 'middle' }); });
  return { b, w: X(xmax) + (f.R || 16), h: Y(0) + B, X, Y };
}
const tekYol = f => { const r = yol(f); return svg(r.w, r.h, r.b, f.width); };

// --- Şekiller ---

// Bölüm 2: 2 kg top 45 m'den bırakılıyor; dört seviyede enerji çubukları (ölçekli: 0,4 px/J, 7 px/m)
function fDusme(mm) {
  const sy = 7, T = 56, H = 45 * sy, Y = h => T + H - h * sy, x0 = 196, pj = 0.4;
  const S = [[45, 900, 0, 0], [40, 800, 100, 10], [25, 500, 400, 20], [0, 0, 900, 30]];
  let b = '';
  b += `<rect x="${x0}" y="8" width="16" height="16" rx="3" fill="${R.ep}"/>` + txt(x0 + 22, 22, 'Potansiyel', { c: R.ep, size: 15, a: 'start', halo: false });
  b += `<rect x="${x0 + 130}" y="8" width="16" height="16" rx="3" fill="${R.ek}"/>` + txt(x0 + 152, 22, 'Kinetik', { c: R.ek, size: 15, a: 'start', halo: false });
  b += txt(x0 + 236, 22, '(çubuk boyu J ile orantılı)', { c: R.gri, size: 13, w: 600, a: 'start', halo: false });
  b += `<line x1="58" y1="${Y(0)}" x2="${x0 + 900 * pj + 150}" y2="${Y(0)}" stroke="${R.gri}" stroke-width="1.6"/>`;
  b += ok(104, Y(45) + 6, 104, Y(0) - 26, '#94a3b8', 2, 10, '5 5');
  S.forEach(([h, ep, k, v]) => {
    b += kesik(56, Y(h), x0 - 6, Y(h));
    b += txt(50, Y(h) + 5, `${h} m`, { size: 14, w: 700, a: 'end', halo: false });
    b += `<circle cx="84" cy="${Y(h) - 10}" r="10" fill="${R.isi}"/>`;
    let x = x0;
    [[ep, R.ep], [k, R.ek]].forEach(([J, c]) => {
      if (!J) return;
      b += `<rect x="${x}" y="${Y(h) - 26}" width="${J * pj}" height="26" fill="${c}" stroke="#fff" stroke-width="1.5"/>`;
      if (J * pj >= 40) b += txt(x + J * pj / 2, Y(h) - 7, J, { c: '#fff', size: 15, halo: false });
      x += J * pj;
    });
    b += txt(x0 + 900 * pj + 10, Y(h) - 7, `v = ${v} m/s`, { size: 15, a: 'start', halo: false, c: R.koyu });
  });
  return svg(x0 + 900 * pj + 108, Y(0) + 10, b, mm);
}

// Bölüm 3: aynı 20 m yükseklikten iki farklı sürtünmesiz yol
function fIkiYol(mm) {
  const a = yol({ s: 5, L: 56, T: 44, pts: [[0, 20], [3, 20], [14, 0], [22, 0]], ymax: 20, tik: [[20, '20 m']],
    nok: [{ x: 2, y: 20, c: R.ep }, { x: 19, y: 0, c: R.ek }],
    not: [{ x: 11, y: 25.5, t: 'Kısa, dik yol', c: R.ep, size: 16 }, { x: 19, y: 5, t: 'v = 20 m/s', c: R.ek, size: 15 }] });
  const b2 = yol({ s: 5, L: 56, T: 44, pts: [[0, 20], [3, 20], [14, 12], [22, 9], [32, 5], [44, 0], [50, 0]], ymax: 20, tik: [[20, '20 m']],
    nok: [{ x: 2, y: 20, c: R.ep }, { x: 47, y: 0, c: R.ek }],
    not: [{ x: 25, y: 25.5, t: 'Uzun, kıvrımlı yol', c: R.ep, size: 16 }, { x: 44, y: 5, t: 'v = 20 m/s', c: R.ek, size: 15 }] });
  const ox = a.w + 24;
  return svg(ox + b2.w, Math.max(a.h, b2.h), a.b + `<g transform="translate(${ox},0)">${b2.b}</g>`, mm);
}

// Bölüm 4 ve slayt: sürtünmeli inişte enerji dağılımı (ölçekli şerit)
function serit(f) {
  const s = f.s, L = f.L || 120, rh = 50, top = 12;
  let b = '', y = top, maxW = 0;
  f.rows.forEach(r => {
    b += txt(L - 12, y + rh / 2 + 7, r.lab, { c: R.koyu, size: 24, a: 'end', halo: false });
    let x = L;
    r.seg.forEach(sg => {
      const w = sg.J * s;
      b += `<rect x="${x}" y="${y}" width="${w}" height="${rh}" fill="${sg.c}" stroke="#fff" stroke-width="2"/>`;
      b += txt(x + w / 2, y + rh / 2 + 8, sg.et, { c: '#fff', size: 22, halo: false });
      x += w;
    });
    maxW = Math.max(maxW, x);
    y += rh + (f.ara || 16);
  });
  if (f.olcek) b += txt(maxW, y + 6, f.olcek, { size: 17, w: 600, c: R.gri, a: 'end', halo: false });
  return svg(maxW + 16, y + (f.olcek ? 12 : 0), b, f.width);
}
const fKizak = (w) => serit({ width: w, s: 0.26, L: 150, olcek: 'Uzunluklar enerjiyle orantılı', rows: [
  { lab: 'Tepede', seg: [{ J: 2000, et: 'Potansiyel 2000 J', c: R.ep }] },
  { lab: 'Aşağıda', seg: [{ J: 1280, et: 'Kinetik 1280 J', c: R.ek }, { J: 720, et: 'Isı 720 J', c: R.isi }] }] });

// Örnek 1: lunapark treni (ölçekli, 4 px/m)
const fLuna = (w) => tekYol({ width: w, s: 4.4, L: 58, pts: [[0, 45], [8, 45], [20, 35], [30, 25], [42, 8], [52, 0], [62, 0], [76, 24], [90, 50], [104, 50]], ymax: 50,
  tik: [[50, '50 m', 90], [45, '45 m', 6], [25, '25 m', 30]],
  nok: [{ x: 6, y: 45, t: 'A', dx: 0 }, { x: 30, y: 25, t: 'B', dx: 12, dy: -8 }, { x: 57, y: 0, t: 'C', dy: -14 }, { x: 97, y: 50, t: 'D' }] });

// Soru 2: sürtünmesiz yol, yükseklikler h cinsinden (h = 10 birim)
const fS2 = (w) => tekYol({ width: w, s: 4.2, L: 48, pts: [[0, 50], [6, 50], [16, 44], [22, 40], [34, 18], [42, 0], [50, 0], [60, 10], [70, 0], [84, 0]], ymax: 50,
  tik: [[50, '5h', 6], [40, '4h', 22], [10, 'h', 60]],
  nok: [{ x: 3, y: 50, t: 'K' }, { x: 22, y: 40, t: 'L', dx: 12, dy: -8 }, { x: 46, y: 0, t: 'M', dy: -14 }, { x: 60, y: 10, t: 'N' }] });

// Soru 4: K noktasında enerji sütunları
function fS4(mm) {
  const L = 70, T = 24, sy = 0.62, Y = J => T + (400 - J) * sy, bw = 70;
  let b = '';
  for (let J = 100; J <= 400; J += 100) {
    b += `<line x1="${L}" y1="${Y(J)}" x2="${L + 250}" y2="${Y(J)}" stroke="#e2e8f0" stroke-width="1"/>`;
    b += txt(L - 8, Y(J) + 5, J, { size: 14, w: 700, a: 'end', halo: false, c: '#475569' });
  }
  b += txt(L - 8, Y(0) + 5, 0, { size: 14, w: 700, a: 'end', halo: false, c: '#475569' });
  b += `<rect x="${L + 40}" y="${Y(100)}" width="${bw}" height="${100 * sy}" fill="${R.ep}"/>`;
  b += `<rect x="${L + 150}" y="${Y(300)}" width="${bw}" height="${300 * sy}" fill="${R.ek}"/>`;
  b += `<line x1="${L}" y1="${Y(0)}" x2="${L + 262}" y2="${Y(0)}" stroke="${R.koyu}" stroke-width="1.8"/><line x1="${L}" y1="${Y(0)}" x2="${L}" y2="${T - 10}" stroke="${R.koyu}" stroke-width="1.8"/>`;
  b += txt(L + 6, T - 10, 'Enerji (J)', { size: 14, a: 'start', halo: false });
  b += txt(L + 40 + bw / 2, Y(0) + 22, 'Potansiyel', { size: 15, c: R.ep, halo: false });
  b += txt(L + 150 + bw / 2, Y(0) + 22, 'Kinetik', { size: 15, c: R.ek, halo: false });
  return svg(L + 280, Y(0) + 32, b, mm);
}

// Soru 5: eğik yol, 8 m yükseklik, 15 m taban (ölçekli)
function fS5(mm) {
  const s = 16, L = 96, T = 40, X = x => L + x * s, Y = y => T + (8 - y) * s;
  let b = `<polygon points="${X(0)},${Y(0)} ${X(0)},${Y(8)} ${X(15)},${Y(0)}" fill="${R.zemin}" stroke="${R.koyu}" stroke-width="3"/>`;
  b += `<line x1="${X(-1)}" y1="${Y(0)}" x2="${X(18)}" y2="${Y(0)}" stroke="${R.gri}" stroke-width="1.6"/>`;
  const a = Math.atan2(8, 15), c = Math.cos(a), sn = Math.sin(a), bx = X(0.9), by = Y(8 - 0.9 * 8 / 15);
  b += `<g transform="translate(${bx},${by}) rotate(${(a * 180 / Math.PI).toFixed(2)})"><rect x="0" y="-26" width="34" height="26" rx="3" fill="${R.isi}"/></g>`;
  b += txt(X(0) - 10, Y(4) + 5, 'h = 8 m', { size: 16, a: 'end', halo: false });
  b += txt(bx + 50, by - 32, 'ilk hızsız', { size: 15, c: R.isi, a: 'start' });
  b += ok(X(15) + 4, Y(0) - 14, X(15) + 76, Y(0) - 14, R.ek, 3.4, 12);
  b += txt(X(15) + 40, Y(0) - 24, 'v = 10 m/s', { size: 15, c: R.ek });
  void c; void sn;
  return svg(X(18) + 30, Y(0) + 14, b, mm);
}

// Soru 8: salıncak; ip 2 m, en alt noktadan 0,8 m yukarıdan bırakılıyor (ölçekli 80 px/m)
function fS8(mm) {
  const s = 80, ox = 100 + 1.6 * s, oy = 20, Lp = 2 * s;
  const bx = ox - 1.6 * s, by = oy + 1.2 * s, lx = ox, ly = oy + Lp;
  let b = `<line x1="${ox - 50}" y1="${oy}" x2="${ox + 50}" y2="${oy}" stroke="${R.koyu}" stroke-width="5"/>`;
  b += `<line x1="${ox}" y1="${oy}" x2="${lx}" y2="${ly}" stroke="#94a3b8" stroke-width="2.4" stroke-dasharray="6 5"/>`;
  b += `<line x1="${ox}" y1="${oy}" x2="${bx}" y2="${by}" stroke="${R.koyu}" stroke-width="2.6"/>`;
  b += `<path d="M ${bx} ${by} A ${Lp} ${Lp} 0 0 0 ${lx} ${ly}" fill="none" stroke="${R.ep}" stroke-width="2" stroke-dasharray="4 5"/>`;
  b += `<circle cx="${bx}" cy="${by}" r="13" fill="${R.isi}"/><circle cx="${lx}" cy="${ly}" r="13" fill="#fdba74" stroke="${R.isi}" stroke-width="2" stroke-dasharray="3 3"/>`;
  b += kesik(bx, by, lx + 90, by) + kesik(lx, ly, lx + 90, ly);
  b += ok(lx + 80, ly - 4, lx + 80, by + 4, R.koyu, 2, 9) + ok(lx + 80, by + 4, lx + 80, ly - 4, R.koyu, 2, 9);
  b += txt(lx + 92, (by + ly) / 2 + 6, '0,8 m', { size: 17, a: 'start' });
  b += txt(bx - 20, by + 5, 'ilk hızsız', { size: 15, c: R.isi, a: 'end' });
  b += txt(lx, ly + 34, 'en alt nokta', { size: 15, c: R.koyu });
  return svg(lx + 160, ly + 44, b, mm);
}

// Soru 10: buz ve kar kaplı tepe (ölçekli 5 px/m)
const fS10 = (w) => tekYol({ width: w, s: 5, L: 56, pts: [[0, 20], [6, 20], [18, 10], [30, 0], [62, 0], [76, 7], [90, 14]], ymax: 20,
  tik: [[20, '20 m', 3], [5, '5 m', 72.6]],
  bolge: [{ x1: 30, x2: 62, c: R.kar }],
  nok: [{ x: 3, y: 20, t: 'A' }, { x: 30, y: 0, t: 'B', dy: -14 }, { x: 62, y: 0, t: 'C', dy: -14 }, { x: 72.6, y: 5, t: 'D', dx: -14, dy: -10 }],
  not: [{ x: 46, y: 2, t: 'karlı (sürtünmeli)', c: '#1e40af', size: 14 }, { x: 21, y: 12, t: 'buz', c: R.gri, size: 14 }, { x: 83, y: 15, t: 'buz', c: R.gri, size: 14 }] });

// --- PDF gövdesi ---
const govde = [
  bolum(1, 'Kısa hatırlatma: kinetik ve potansiyel enerji', `
<table class="t"><tr><th>Enerji</th><th>Nereden gelir?</th><th>Bağıntı</th><th>Örnek (2 kg top)</th></tr>
<tr><td><b>Kinetik</b></td><td>Cismin hareketinden</td><td style="white-space:nowrap">$E_k = \\tfrac12 m v^2$</td><td>10 m/s hızla: $\\tfrac12 \\cdot 2 \\cdot 10^2 = 100$ J</td></tr>
<tr><td><b>Çekim potansiyel</b></td><td>Referans seviyesine göre yüksekliğinden</td><td style="white-space:nowrap">$E_p = m g h$</td><td>45 m yüksekte: $2 \\cdot 10 \\cdot 45 = 900$ J</td></tr>
<tr><td><b>Mekanik</b></td><td>İkisinin toplamı</td><td style="white-space:nowrap">$E_{mek} = E_k + E_p$</td><td>40 m’de, 10 m/s hızla: $800 + 100 = 900$ J</td></tr></table>
${kutu('sari', 'İki ince nokta', 'Hız 2 katına çıkarsa kinetik enerji <b>4 katına</b> çıkar ($v^2$). Potansiyel enerji, seçtiğin <b>referans seviyesine</b> göre hesaplanır; korunum problemlerinde önemli olan iki nokta arasındaki <b>yükseklik farkıdır</b>.')}`),

  bolum(2, 'Sürtünme yoksa mekanik enerji korunur', `
${sekil(fDusme(150), '2 kg’lık top 45 m’den ilk hızsız bırakılıyor. Her seviyede toplam 900 J.')}
<div class="ikili">
${kutu('ana', 'Korunum', 'Hava direnci ve sürtünme yoksa potansiyel enerjideki azalma, kinetik enerjideki artışa eşittir: $E_{k1} + E_{p1} = E_{k2} + E_{p2}$.')}
<table class="t"><tr><th>Düşme yüksekliği</th><td>5 m</td><td>20 m</td><td>45 m</td><td>80 m</td></tr>
<tr><th>Yere çarpma hızı</th><td>10 m/s</td><td>20 m/s</td><td>30 m/s</td><td>40 m/s</td></tr></table>
</div>
<p>Serbest bırakılan cisimde $m g h = \\tfrac12 m v^2$ olur, $m$ sadeleşir: $v^2 = 2 g h$. Sürtünme yoksa <b>yere çarpma hızı kütleye bağlı değildir</b>. Yükseklik 4 katına çıkınca hız 2 katına çıkar.</p>`),

  bolum(3, 'Yolun şekli değil, yükseklik farkı önemli', `
${sekil(fIkiYol(128), 'İki sürtünmesiz yol da 20 m yükseklikten başlıyor. Cisimler aşağıya aynı hızla varır.')}
<p>Sürtünmesiz bir yolda cismin bir noktadaki hızını yolun uzunluğu ya da eğimi değil, başlangıçla o nokta arasındaki <b>yükseklik farkı</b> belirler. Yol uzunsa cisim aşağıya daha geç varır, ama aynı hızla varır.</p>
<div class="ikili">
${kutu('ana', 'Yukarı atılan cisim', 'Çıkarken kinetik enerji potansiyel enerjiye dönüşür. En yüksek noktada hız sıfırdır, kinetik enerji sıfırdır; mekanik enerji ise sıfır değildir, tamamı potansiyel enerjidir.')}
<table class="t"><tr><th>Atılma hızı</th><th>Çıkabileceği yükseklik</th></tr>
<tr><td>10 m/s</td><td>5 m</td></tr><tr><td>20 m/s</td><td>20 m</td></tr><tr><td>30 m/s</td><td>45 m</td></tr></table>
</div>`),

  bolum(4, 'Sürtünme varsa mekanik enerji ısıya dönüşür', `
<div class="ikili s"><div>${sekil(fKizak(88), '40 kg’lık kızak 5 m yükseklikten ilk hızsız kayıyor, aşağıya 8 m/s hızla varıyor.')}</div><div>
<p>Tepede: $E_p = 40 \\cdot 10 \\cdot 5 = 2000$ J.</p><p>Aşağıda: $E_k = \\tfrac12 \\cdot 40 \\cdot 8^2 = 1280$ J.</p>
<p>Aradaki $2000 - 1280 = 720$ J <b>ısıya</b> dönüşmüştür: kızak, kar ve hava biraz ısınır.</p></div></div>
${kutu('sari', 'Sürtünmeli yolda denge', '$E_{mek,\\,ilk} = E_{mek,\\,son} + Q$. Mekanik enerji azalır, ama <b>toplam enerji korunur</b>: eksilen mekanik enerji kadar <span style="white-space:nowrap">ısı ($Q$)</span> açığa çıkar.')}`),

  hatalar([
    ['Hız 2 katına çıkınca kinetik enerji de 2 katına çıkar.', '$E_k$, $v^2$ ile orantılıdır: hız 2 katına çıkınca kinetik enerji 4 katına çıkar.'],
    ['Sürtünme yoksa ağır cisim yere daha hızlı çarpar.', '$m g h = \\tfrac12 m v^2$ eşitliğinde kütle sadeleşir. Aynı yükseklikten bırakılan cisimler yere aynı hızla çarpar.'],
    ['Uzun ve kıvrımlı yoldan inen cisim aşağıya daha hızlı varır.', 'Sürtünmesiz yolda hızı yalnız yükseklik farkı belirler. Yolun şekli varış süresini değiştirir, hızı değiştirmez.'],
    ['Yukarı atılan cismin en yüksek noktada mekanik enerjisi sıfırdır.', 'Orada yalnız kinetik enerji sıfırdır. Mekanik enerjinin tamamı potansiyel enerjidir.'],
    ['Sürtünmeli yolda enerji yok olur.', 'Mekanik enerji azalır ama yok olmaz; azalan kısım ısıya dönüşür. Toplam enerji korunur.'],
  ]),

  ornek(1, 'LUNAPARK TRENİ', `
${sekil(fLuna(118))}
<p>Yolcularıyla birlikte 500 kg olan vagon, sürtünmesiz kabul edilen rayda A noktasında (45 m) duruyor ve hafifçe itilerek harekete geçiyor. A’daki hızını sıfır kabul edelim.</p>
<p><b>Mekanik enerji:</b> $E = 500 \\cdot 10 \\cdot 45 = 225\\,000$ J. Bu değer yolculuk boyunca değişmez.</p>
<p><b>B (25 m):</b> düşülen yükseklik $45 - 25 = 20$ m. $\\tfrac12 v^2 = 10 \\cdot 20$ ise $v^2 = 400$, $v = 20$ m/s.</p>
<p><b>C (yer):</b> düşülen yükseklik 45 m, $v^2 = 2 \\cdot 10 \\cdot 45 = 900$, $v = 30$ m/s.</p>
<p><b>D (50 m) aşılır mı?</b> D’ye çıkmak için $500 \\cdot 10 \\cdot 50 = 250\\,000$ J gerekir; vagonda 225 000 J var. <b>Aşamaz:</b> 45 m’ye kadar çıkar, durur ve geri döner. Bu yüzden lunapark trenlerinde ilk tepe en yüksek tepedir.</p>`),

  ornek(2, 'KAYAKÇI', `
<p>60 kg’lık bir kayakçı, 45 m yükseklik farkı olan pistin tepesinden ilk hızsız kaymaya başlıyor ve pistin altına 20 m/s hızla varıyor.</p>
<p><b>Başta:</b> $E_p = 60 \\cdot 10 \\cdot 45 = 27\\,000$ J. <b>Altta:</b> $E_k = \\tfrac12 \\cdot 60 \\cdot 20^2 = 12\\,000$ J.</p>
<p><b>Isıya dönüşen:</b> $27\\,000 - 12\\,000 = 15\\,000$ J. Sürtünme ve hava direnci olmasaydı kayakçı aşağıya $v^2 = 2 \\cdot 10 \\cdot 45 = 900$, yani <b>30 m/s</b> hızla varırdı. Gerçek hız daha küçüktür çünkü mekanik enerjinin bir kısmı kar, kayak ve havayı ısıtır.</p>`),

  `<h2 class="b"><span class="n">?</span>Sorular</h2>`,
  soru(1, { metin: 'K cisminin kütlesi $m$, hızı $2v$; L cisminin kütlesi $2m$, hızı $v$’dir.', kok: 'K’nin kinetik enerjisi L’ninkinin kaç katıdır?',
    siklar: ['$\\tfrac14$', '$\\tfrac12$', '$1$', '$2$', '$4$'], k: 5 }),
  soru(2, { metin: 'Sürtünmesiz yolun K noktasından bir cisim ilk hızsız bırakılıyor. Noktaların yerden yükseklikleri şekilde verilmiştir.', sekil: fS2(100),
    kok: 'Cismin L ve N noktalarındaki hızlarının büyüklükleri $v_L$ ve $v_N$ ise $\\dfrac{v_L}{v_N}$ oranı kaçtır?', siklar: ['$\\tfrac14$', '$\\tfrac12$', '$1$', '$2$', '$4$'], k: 5 }),
  soru(3, { metin: 'Kütlesi $m$ olan bir cisim $h$ yüksekliğinden serbest bırakılınca yere $v$ hızıyla çarpıyor. Sürtünmeler önemsizdir.', kok: 'Kütlesi $2m$ olan başka bir cisim $4h$ yüksekliğinden serbest bırakılırsa yere kaç $v$ hızıyla çarpar?',
    siklar: ['$v$', '$2v$', '$4v$', '$8v$', '$16v$'], k: 5 }),
  soru(4, { metin: 'Bir cisim belli bir yükseklikten ilk hızsız bırakılıyor. Hava direnci önemsizdir. Cismin düşerken geçtiği K noktasındaki potansiyel ve kinetik enerjileri grafikte verilmiştir (referans: yer).', sekil: fS4(64),
    kok: 'Cismin bırakıldığı yükseklik, K noktasının yerden yüksekliğinin kaç katıdır?', siklar: ['2', '3', '4', '6', '8'], k: 5 }),
  soru(5, { metin: '5 kg’lık bir kutu, 8 m yüksekliğindeki eğik yolun tepesinden ilk hızsız bırakılıyor ve yolun sonuna 10 m/s hızla varıyor.', sekil: fS5(84),
    kok: 'Bu sırada kaç J enerji ısıya dönüşmüştür?', siklar: ['150', '200', '250', '400', '650'], k: 5 }),
  soru(6, { metin: 'Sürtünmesiz ortamda yerden düşey yukarı atılan bir cisim için şu yargılar veriliyor (referans seviyesi: yer):<br>I. En yüksek noktada kinetik enerjisi sıfırdır.<br>II. En yüksek noktada mekanik enerjisi sıfırdır.<br>III. Çıkarken kinetik enerjisindeki azalma, potansiyel enerjisindeki artışa eşittir.', kok: 'Yargılarından hangileri doğrudur?',
    siklar: ['Yalnız I', 'Yalnız III', 'I ve II', 'II ve III', 'I ve III'], k: 5 }),
  soru(7, { metin: 'Bir top yerden 30 m/s hızla düşey yukarı atılıyor. Hava direnci önemsizdir.', kok: 'Topun hızı, atıldığı noktadan kaç m yukarıda 10 m/s olur?',
    siklar: ['10', '20', '35', '40', '45'], k: 5 }),
  soru(8, { metin: 'Salıncaktaki bir çocuk, en alt noktadan 0,8 m yukarıdaki noktadan ilk hızsız bırakılıyor. Sürtünmeler önemsizdir.', sekil: fS8(64),
    kok: 'Çocuğun en alt noktadaki hızı kaç m/s’dir?', siklar: ['4', '8', '10', '16', '20'], k: 5 }),
  soru(9, { metin: '4 kg’lık bir cisim yerden 10 m yükseklikteki K noktasından ilk hızsız bırakılıyor ve sürtünmesiz bir yoldan, yerden 6 m yükseklikteki L noktasına iniyor.<br>I. Yere göre cismin K’deki potansiyel enerjisi 400 J’dir.<br>II. L seviyesi referans alınırsa cismin K’deki potansiyel enerjisi 160 J’dir.<br>III. Cismin L’deki kinetik enerjisi, seçilen referans seviyesine bağlıdır.', kok: 'Yargılarından hangileri doğrudur?',
    siklar: ['Yalnız I', 'Yalnız III', 'I ve II', 'I ve III', 'I, II ve III'], k: 5 }),
  soru(10, { metin: '<b>Açık uçlu.</b> Çocuğuyla birlikte 40 kg olan bir kızak, 20 m yükseklikteki A noktasından ilk hızsız kaymaya başlıyor. Yamaçlar buz kaplıdır (sürtünmesiz), aradaki yatay BC bölümü karla kaplıdır (sürtünmeli). Kızak karşı yamaçta en fazla 5 m yükseklikteki D noktasına çıkabiliyor.', sekil: fS10(140),
    kok: 'a) Kızağın B noktasındaki hızı kaç m/s’dir? b) BC bölümünde kaç J enerji ısıya dönüşür? c) Kızağın C noktasındaki hızı kaç m/s’dir? d) Kızak D’den geri döner. Kızak karlı bölümü her geçişinde aynı miktarda enerji kaybederse, bu bölümü tamamen geçip B’ye ulaşabilir mi? Açıklayınız.' }),

  cevaplar([
    ['D', '$E_K = \\tfrac12 m (2v)^2 = 2 m v^2$, $E_L = \\tfrac12 (2m) v^2 = m v^2$. Oran $2$.'],
    ['B', 'L’ye kadar düşülen yükseklik $5h - 4h = h$, N’ye kadar $5h - h = 4h$. $v^2 = 2 g \\Delta h$ olduğundan $v_L^2 / v_N^2 = 1/4$, oran $\\tfrac12$.'],
    ['B', 'Çarpma hızı kütleye bağlı değildir: $v^2 = 2 g h$. Yükseklik 4 katına çıkınca $v^2$ 4 katına, $v$ 2 katına çıkar: $2v$.'],
    ['C', 'Mekanik enerji $100 + 300 = 400$ J ve korunur. Başta hepsi potansiyeldir: $m g h_0 = 400$, K’de $m g h_K = 100$. Oran $4$.'],
    ['A', 'Başta $E_p = 5 \\cdot 10 \\cdot 8 = 400$ J. Sonda $E_k = \\tfrac12 \\cdot 5 \\cdot 10^2 = 250$ J. Isı: $400 - 250 = 150$ J.'],
    ['E', 'En yüksek noktada hız sıfırdır (I doğru), ama cisim yüksektedir; mekanik enerjinin tamamı potansiyeldir (II yanlış). Sürtünme yoksa azalan kinetik enerji kadar potansiyel enerji artar (III doğru).'],
    ['D', '$\\tfrac12 m \\cdot 30^2 = \\tfrac12 m \\cdot 10^2 + m \\cdot 10 \\cdot h$, buradan $450 = 50 + 10h$, $h = 40$ m. (45 m, en yüksek noktadır; orada hız sıfırdır.)'],
    ['A', '$v^2 = 2 \\cdot 10 \\cdot 0{,}8 = 16$, $v = 4$ m/s. Çocuğun kütlesi gerekmez.'],
    ['C', 'I: $4 \\cdot 10 \\cdot 10 = 400$ J. II: K, L’den 4 m yukarıda: $4 \\cdot 10 \\cdot 4 = 160$ J. III yanlış: L’deki kinetik enerji, potansiyel enerjideki azalmaya ($160$ J) eşittir ve hangi referans seçilirse seçilsin aynıdır.'],
    ['–', 'a) Buz sürtünmesiz: $v_B^2 = 2 \\cdot 10 \\cdot 20 = 400$, $v_B = 20$ m/s. b) Başta $E = 40 \\cdot 10 \\cdot 20 = 8000$ J, D’de $40 \\cdot 10 \\cdot 5 = 2000$ J. Isı: $8000 - 2000 = 6000$ J. c) CD yamacı sürtünmesiz: $v_C^2 = 2 \\cdot 10 \\cdot 5 = 100$, $v_C = 10$ m/s ($E_k = 2000$ J). d) Hayır. Kızak C’ye 2000 J kinetik enerjiyle döner; karlı bölümü geçmek için 6000 J harcaması gerekir. Enerjisi yetmez, karlı bölümün yaklaşık üçte birini geçip durur.'],
  ]),
  sonraki('Atölye: mekanik enerji problemleri'),
].join('\n');

// --- Instagram slaytları (kapak ve son CTA otomatik) ---
const slaytlar = [
  { pill: 'HATIRLA', h: 'Mekanik enerji = <em>kinetik + potansiyel</em>', lst: ['<b>Kinetik:</b> $E_k = \\tfrac12 m v^2$ (hareketten)', '<b>Potansiyel:</b> $E_p = m g h$ (yükseklikten)', '<b>Mekanik:</b> $E_{mek} = E_k + E_p$', 'Hız <b>2 katı</b> → kinetik enerji <b>4 katı</b>'] },
  { pill: 'KORUNUM', h: 'Düşerken enerji <em>nereye gider?</em>', svg: fDusme(), bd: 'Potansiyel enerji azalır, kinetik enerji <b>aynı miktarda</b> artar. Toplam hep <b>900 J</b>.' },
  { pill: 'KÜTLE FARK ETMEZ', h: 'Ağır cisim <em>daha hızlı</em> mı çarpar?', lst: ['$m g h = \\tfrac12 m v^2$ → kütle sadeleşir: $v^2 = 2 g h$', '5 m → <b>10 m/s</b> &nbsp; 20 m → <b>20 m/s</b>', '45 m → <b>30 m/s</b> &nbsp; 80 m → <b>40 m/s</b>', 'Yükseklik <b>4 katı</b> → hız <b>2 katı</b>'] },
  { pill: 'YOL DEĞİL, YÜKSEKLİK', h: 'Uzun yol <em>daha hızlı</em> mı?', svg: fIkiYol(), bd: 'Sürtünme yoksa ikisi de aşağıya <b>20 m/s</b> ile varır. Hızı yalnız <b>yükseklik farkı</b> belirler.' },
  { pill: 'SÜRTÜNME', h: 'Kaybolan enerji <em>nereye gitti?</em>', svg: fKizak(), bd: 'Mekanik enerji azalır, <b>toplam enerji korunur</b>. Eksilen 720 J kızağı, karı ve havayı ısıtır.' },
  { pill: 'DİKKAT', h: 'En sık 3 <em>hata</em>', lst: ['<span class="x">✗</span> Hız 2 katı, enerji 2 katı. <span class="v">✓</span> Enerji 4 katı.', '<span class="x">✗</span> Ağır cisim daha hızlı çarpar. <span class="v">✓</span> Sürtünme yoksa aynı hız.', '<span class="x">✗</span> Tepede mekanik enerji sıfır. <span class="v">✓</span> Sadece kinetik sıfır.'] },
  { pill: 'SIRA SENDE', h: '$v_L / v_N$ <em>kaçtır?</em>', svg: fS2(), bd: 'Sürtünmesiz yol, cisim K’den ilk hızsız bırakılıyor.', html: '<div style="display:flex;justify-content:space-between;margin-top:22px;font-size:34px;font-weight:700"><span><b style="color:#e9a400">A)</b> ¼</span><span><b style="color:#e9a400">B)</b> ½</span><span><b style="color:#e9a400">C)</b> 1</span><span><b style="color:#e9a400">D)</b> 2</span><span><b style="color:#e9a400">E)</b> 4</span></div>', bant: ['Cevabını yorumlara yaz 👇', 'Çözüm PDF’te'] },
  { pill: 'GÜNLÜK HAYATTA', h: 'Lunapark treni <em>D tepesini</em> aşar mı?', svg: fLuna(), bd: 'A’da 45 m, D’de 50 m. Trenin enerjisi <b>45 m</b>’ye yeter, 50 m’ye yetmez. Bu yüzden <b>ilk tepe en yüksek tepedir</b>.' },
];

module.exports = {
  sinif: 10, no: 4, gun: 'Çarşamba',
  slug: '10-fizik-notlari-4-mekanik-enerjinin-korunumu',
  konuKisa: 'Mekanik enerjinin korunumu',
  pdfBaslik: 'Mekanik Enerjinin Korunumu',
  baslik: 'Mekanik Enerji: Korunum Problemleri',
  alt: 'Kinetik ve potansiyel enerji hatırlatması, sürtünmesiz ortamda korunum, yükseklik farkı ve hız, sürtünmeli ortamda ısıya dönüşen enerji. Konu özeti, sık yapılan 5 hata, 2 çözümlü örnek, 10 soru ve çözümleri.',
  slaytBaslik: 'Mekanik enerji: <span style="color:#e9a400">korunum</span> problemleri',
  slaytAlt: 'Düşen top, rampa, lunapark treni: enerji nereye gider?',
  promoKonu: 'Enerji',
  pdfOzet: 'Özet, 5 sık hata, 2 çözümlü örnek, <b>10 soru ve çözümleri.</b>',
  govde, slaytlar,
  aciklama: `
Aynı yükseklikten bırakılan ağır top mu yere daha hızlı çarpar, hafif top mu? 🤔 Kaydır, 30 saniyede öğren.

Kaydırınca: kinetik ve potansiyel enerji, düşen topta enerjinin yolculuğu, kütlenin neden fark etmediği, yolun şekli değil yüksekliğin önemi, sürtünmede kaybolan enerji, en sık 3 hata, bir mini soru ve lunapark treninin sırrı.

Notun tamamı ücretsiz PDF: özet, 5 sık hata, 2 çözümlü örnek, 10 soru ve çözümleri.
1) Takip et
2) Profildeki linke dokun
3) 10. sınıf bölümünden notu indir (üyelik yok)

7. slayttaki sorunun cevabını yorumlara yaz 👇
Her Çarşamba 10. sınıf için yeni not.

#10sınıf #10sınıffizik #maarifmodeli #fizik #fiziknotları #enerji #mekanikenerji #enerjininkorunumu #benfizikyapamiyorum`,
  ilkYorum: '📌 PDF profildeki linkte: benfizikyapamiyorum.com/ucretsiz/pdf · 7. slaytın cevabı PDF’in çözüm sayfasında. Gelecek hafta: mekanik enerji atölyesi, karışık problemler.',
  hub: {
    etiket: '10. SINIF · MAARİF MODELİ · NOT #4',
    baslik: 'Mekanik enerji: korunum problemleri',
    aciklama: 'Kinetik ve potansiyel enerji, sürtünmesiz ortamda korunum, sürtünmeli ortamda ısıya dönüşen enerji. Sık yapılan 5 hata, 2 çözümlü örnek, 10 soru ve çözümleri.',
    takvimLink: 'Not #4 · Mekanik enerjinin korunumu ↓',
    tarih: '2026-12-09',
    devam: { href: '/10-sinif-fizik-paketi.html', img: '/img/fizik10/set.webp', lab: 'not10_yap', b: 'Devamı: Yapabilirim 10 · Enerji', span: 'Konu notu, kavram kartları, yeni nesil sorular, adım adım çözümler', em: '₺599 →' },
  },
};
