// BFY · 2B laboratuvarların çizim çekirdeği. Kare yalnızca bir şey değişince ya da deney oynarken çizilir.
import { araclar } from './panel.js?v=2';
import { tr } from './lab-ortak.js?v=1';
const $ = id => document.getElementById(id), F = '"Plus Jakarta Sans",sans-serif';
export const R = { ink: '#173f36', yazi: '#253d35', sonuk: '#596a62', cizgi: '#dbe3da', kagit: '#fbfcf8', altin: '#d99a16', kirmizi: '#d9452f', mavi: '#2d6fd2', yesil: '#2b9150', mor: '#8a4fc7', gri: '#8b9a92' };
export const kis = (v, a, b) => Math.max(a, Math.min(b, v)), DEG = Math.PI / 180;

/* Bir <canvas> üzerinde çizim yardımcıları. boyut() her çizimden önce çağrılır. */
export function kalem(c) {
  const g = c.getContext('2d'); let w = 0, h = 0;
  const K = {
    g, get w() { return w; }, get h() { return h; },
    boyut() { const d = Math.min(devicePixelRatio || 1, 2); w = c.clientWidth; h = c.clientHeight; const W = Math.round(w * d), H = Math.round(h * d); if (c.width !== W || c.height !== H) { c.width = W; c.height = H; } g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return w > 0 && h > 0; },
    cizgi(n, renk = R.yazi, kal = 2, kesik) { g.save(); g.strokeStyle = renk; g.lineWidth = kal; g.lineJoin = g.lineCap = 'round'; if (kesik) { g.lineCap = 'butt'; g.setLineDash(kesik); } g.beginPath(); n.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); g.restore(); },
    ok(x1, y1, x2, y2, renk, kal = 4) { const L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return; const a = Math.atan2(y2 - y1, x2 - x1), u = Math.min(6 + kal * 2.200, L * .6), en = u * .42; const bx = x2 - Math.cos(a) * u * .8, by = y2 - Math.sin(a) * u * .8; K.cizgi([[x1, y1], [bx, by]], renk, kal); g.fillStyle = renk; g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - Math.cos(a) * u - Math.sin(a) * en, y2 - Math.sin(a) * u + Math.cos(a) * en); g.lineTo(x2 - Math.cos(a) * u + Math.sin(a) * en, y2 - Math.sin(a) * u - Math.cos(a) * en); g.closePath(); g.fill(); },
    /* yazı; zemin verilirse küçük beyaz etiket. "v_x" alt indis yazar. */
    yazi(t, x, y, { renk = R.yazi, boy = 13, kalin = 600, hiza = 'center', zemin = false, dik = 'middle' } = {}) {
      const P = String(t).split(/_(\w)/), f = i => `${kalin} ${i % 2 ? boy * .74 : boy}px ${F}`; let en = 0; const U = P.map((p, i) => { g.font = f(i); const u = g.measureText(p).width; en += u; return u; });
      let sx = hiza === 'center' ? x - en / 2 : hiza === 'right' ? x - en : x;
      if (zemin) { sx = kis(sx, 10, Math.max(10, w - en - 10)); y = kis(y, boy, h - boy); g.save(); g.fillStyle = 'rgba(255,255,255,.94)'; g.strokeStyle = R.cizgi; g.lineWidth = 1; g.beginPath(); g.roundRect(sx - 7, y - boy * .82, en + 14, boy * 1.64, 6); g.fill(); g.stroke(); g.restore(); }
      g.textAlign = 'left'; g.textBaseline = dik; g.fillStyle = renk; P.forEach((p, i) => { g.font = f(i); g.fillText(p, sx, y + (i % 2 ? boy * .28 : 0)); sx += U[i]; });
    },
    daire(x, y, r, dolgu, cizgi, kal = 2) { g.beginPath(); g.arc(x, y, r, 0, 7); if (dolgu) { g.fillStyle = dolgu; g.fill(); } if (cizgi) { g.strokeStyle = cizgi; g.lineWidth = kal; g.stroke(); } },
    kutu(x, y, en, boy, r, dolgu, cizgi, kal = 1.5) { g.beginPath(); g.roundRect(x, y, en, boy, r); if (dolgu) { g.fillStyle = dolgu; g.fill(); } if (cizgi) { g.strokeStyle = cizgi; g.lineWidth = kal; g.stroke(); } },
    top(x, y, r, renk) { const q = g.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r); q.addColorStop(0, '#fff'); q.addColorStop(.25, renk); q.addColorStop(1, koyu(renk)); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); },
    tutamac(x, y, renk) { g.save(); g.shadowColor = 'rgba(23,63,54,.3)'; g.shadowBlur = 5; g.shadowOffsetY = 1; K.daire(x, y, 9, '#fff'); g.restore(); K.daire(x, y, 9, null, renk, 3); },
    yay(x, y, r, a1, a2, renk, kal = 1.8) { g.strokeStyle = renk; g.lineWidth = kal; g.beginPath(); g.arc(x, y, r, a1, a2, a2 < a1); g.stroke(); },
  };
  return K;
}
const koyu = h => { const n = parseInt(h.slice(1), 16), f = v => Math.round(v * .62); return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`; };
export const adimSec = (acik, n = 8) => { const h = acik / n, p = 10 ** Math.floor(Math.log10(h)), m = h / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p; };
const sayiYaz = (v, a) => tr(v, a >= 1 ? 0 : Math.ceil(-Math.log10(a) - 1e-9)).replace('-', '−');

/* Dünya ölçüsü <-> ekran. esit: x ve y aynı ölçekte; aralık ekrana sığacak biçimde genişler. */
export function harita(K, { x0, x1, y0, y1, pay = [40, 40, 40, 40], esit = true, alt = false }) {
  const [l, t, r, b] = pay, W = K.w - l - r, H = K.h - t - b; let kx = W / (x1 - x0), ky = H / (y1 - y0);
  if (esit) { const k = Math.min(kx, ky); if (kx > k) { const m = (x0 + x1) / 2, y = W / k / 2; x0 = m - y; x1 = m + y; } if (ky > k) { const y = H / k; if (alt) y1 = y0 + y; else { const m = (y0 + y1) / 2; y0 = m - y / 2; y1 = m + y / 2; } } kx = ky = k; }
  return { x0, x1, y0, y1, kx, ky, k: kx, X: x => l + (x - x0) * kx, Y: y => t + (y1 - y) * ky, x: p => x0 + (p - l) / kx, y: p => y1 - (p - t) / ky, sol: l, sag: l + W, ust: t, dip: t + H };
}

export function izgara(K, M, { adim, tam = true, sayilar = true, x = '', y = '', eksen = true } = {}) {
  const a = adim || adimSec(M.x1 - M.x0, K.w > 640 ? 10 : 6), sol = tam ? 0 : M.sol, sag = tam ? K.w : M.sag, ust = tam ? 0 : M.ust, dip = tam ? K.h : M.dip;
  for (let i = Math.ceil(M.x(sol) / a); i * a <= M.x(sag) + 1e-9; i++) K.cizgi([[M.X(i * a), ust], [M.X(i * a), dip]], '#e6ece4', 1);
  for (let i = Math.ceil(M.y(dip) / a); i * a <= M.y(ust) + 1e-9; i++) K.cizgi([[sol, M.Y(i * a)], [sag, M.Y(i * a)]], '#e6ece4', 1);
  if (!eksen) return a;
  const ex = kis(M.X(0), sol, sag), ey = kis(M.Y(0), ust, dip);
  K.ok(sol, ey, sag - 6, ey, R.gri, 1.5); K.ok(ex, dip, ex, ust + 6, R.gri, 1.5);
  if (sayilar) { for (let i = Math.ceil(M.x(sol + 24) / a); i * a <= M.x(sag - 40); i++) if (i) K.yazi(sayiYaz(i * a, a), M.X(i * a), ey + 13, { boy: 11, renk: R.sonuk, kalin: 500 }); for (let i = Math.ceil(M.y(dip - 14) / a); i * a <= M.y(ust + 30); i++) if (i) K.yazi(sayiYaz(i * a, a), ex - 7, M.Y(i * a), { boy: 11, renk: R.sonuk, kalin: 500, hiza: 'right' }); }
  if (x) K.yazi(x, sag - 10, ey - 13, { hiza: 'right', boy: 12 }); if (y) K.yazi(y, ex + 10, ust + 14, { hiza: 'left', boy: 12 });
  return a;
}

/* Küçük grafik: {x:[en az, en çok, ad], y:[...], seri:[{n:[[x,y]...], renk, kesik}], nokta:[x,y,renk], cizgi:x} */
export function grafik(K, B, { x, y, seri = [], im, noktalar = [], dolgu }) {
  const [bx, by, bw, bh] = B, l = 44, b = 24, t = 20, r = 12, W = bw - l - r, H = bh - t - b, X = v => bx + l + (v - x[0]) / (x[1] - x[0]) * W, Y = v => by + t + (y[1] - v) / (y[1] - y[0]) * H, g = K.g;
  const ax = adimSec(x[1] - x[0], Math.max(3, W / 60)), ay = adimSec(y[1] - y[0], Math.max(2, H / 34));
  for (let i = Math.ceil(x[0] / ax - 1e-9); i * ax <= x[1] + 1e-9; i++) { K.cizgi([[X(i * ax), by + t], [X(i * ax), by + t + H]], '#e6ece4', 1); K.yazi(sayiYaz(i * ax, ax), X(i * ax), by + t + H + 12, { boy: 10.500, renk: R.sonuk, kalin: 500 }); }
  for (let i = Math.ceil(y[0] / ay - 1e-9); i * ay <= y[1] + 1e-9; i++) { K.cizgi([[bx + l, Y(i * ay)], [bx + l + W, Y(i * ay)]], '#e6ece4', 1); K.yazi(sayiYaz(i * ay, ay), bx + l - 6, Y(i * ay), { boy: 10.500, renk: R.sonuk, kalin: 500, hiza: 'right' }); }
  g.save(); g.beginPath(); g.rect(bx + l - 1, by + t - 2, W + 3, H + 4); g.clip();
  if (dolgu && dolgu.n.length > 1) { g.fillStyle = dolgu.renk; g.beginPath(); g.moveTo(X(dolgu.n[0][0]), Y(0)); dolgu.n.forEach(p => g.lineTo(X(p[0]), Y(p[1]))); g.lineTo(X(dolgu.n[dolgu.n.length - 1][0]), Y(0)); g.fill(); }
  if (im != null) K.cizgi([[X(im), by + t], [X(im), by + t + H]], R.gri, 1, [4, 4]);
  for (const s of seri) if (s.n.length > 1) K.cizgi(s.n.map(p => [X(p[0]), Y(p[1])]), s.renk, s.kal || 2.400, s.kesik);
  g.restore();
  K.cizgi([[bx + l, by + t], [bx + l, by + t + H]], R.yazi, 1.400); K.cizgi([[bx + l, Y(kis(0, y[0], y[1]))], [bx + l + W, Y(kis(0, y[0], y[1]))]], R.yazi, 1.400);
  for (const p of noktalar) if (p[0] >= x[0] - 1e-9 && p[0] <= x[1] + 1e-9) K.daire(X(p[0]), Y(kis(p[1], y[0], y[1])), 4.500, p[2]);
  K.yazi(y[2], bx + 4, by + 8, { hiza: 'left', boy: 12, kalin: 700 }); K.yazi(x[2], bx + bw - r, by + t + H - 9, { hiza: 'right', boy: 11, kalin: 700 });
  return { X, Y };
}

/* Sahne: ciz(K) çizer, adim(dt) true dönerse kare yenilenir. tut: [{ad, r, yer():[px,py], tasi(px,py), bitir()}] */
export function sahne({ ciz, adim, tut = [] }) {
  const kap = $('stage'), c = $('c2d'), K = kalem(c), fs = $('a3-wrap'); let kirli = 2, son = 0, el = null, dx = 0, dy = 0, w = 0, h = 0, cizim = 0;
  const S = { K, kirli() { kirli = 2; }, get cizim() { return cizim; }, ciz: () => { if (K.boyut() && K.w > 80 && K.h > 80) { ciz(K); cizim++; } },
    bindFullscreen(b) { b.addEventListener('click', () => { if (document.fullscreenElement || fs.classList.contains('pseudo-full')) { if (document.fullscreenElement) document.exitFullscreen(); fs.classList.remove('pseudo-full'); return; } if (fs.requestFullscreen) fs.requestFullscreen().catch(() => fs.classList.add('pseudo-full')); else fs.classList.add('pseudo-full'); }); },
    ilerlet(sn) { for (let t = 0; t < sn - 1e-9; t += 1 / 60) adim && adim(1 / 60); kirli = 2; } };
  for (const o of ['input', 'change', 'click', 'keydown', 'pointermove', 'pointerup']) document.addEventListener(o, e => { if (o !== 'pointermove' || e.buttons) kirli = 2; }, { capture: true, passive: true });
  window.addEventListener('keydown', e => { if (e.key === 'Escape') fs.classList.remove('pseudo-full'); });
  const bul = (x, y, ek) => { let iyi = null, m = 1e9; for (const t of tut) { const p = t.yer(); if (!p) continue; const u = t.ic ? (t.ic(x, y) ? 0 : 1e9) : Math.hypot(p[0] - x, p[1] - y); if (u < (t.r || 16) + ek && u < m) { m = u; iyi = t; } } return iyi; };
  const yer = e => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  c.addEventListener('pointerdown', e => { const [x, y] = yer(e); el = bul(x, y, e.pointerType === 'mouse' ? 4 : 16); if (!el) return; const p = el.yer(); dx = p[0] - x; dy = p[1] - y; c.setPointerCapture(e.pointerId); e.preventDefault(); c.style.cursor = 'grabbing'; $('aimhint').hidden = true; });
  c.addEventListener('pointermove', e => { const [x, y] = yer(e); if (el) { el.tasi(kis(x, 0, K.w) + dx, kis(y, 0, K.h) + dy); kirli = 2; } else c.style.cursor = bul(x, y, 4) ? 'grab' : ''; });
  for (const o of ['pointerup', 'pointercancel']) c.addEventListener(o, () => { if (el) { el.bitir && el.bitir(); el = null; c.style.cursor = ''; kirli = 2; } });
  c.addEventListener('touchstart', e => { const r = c.getBoundingClientRect(), t = e.touches[0]; if (el || bul(t.clientX - r.left, t.clientY - r.top, 16)) e.preventDefault(); }, { passive: false }); // tutamaç dışında sayfa kayar
  if (document.fonts) document.fonts.ready.then(() => { kirli = 2; });
  function kare(t) { requestAnimationFrame(kare); if (document.hidden) { son = 0; return; } const dt = son ? Math.min(.05, (t - son) / 1000) : 0; son = t; if (kap.clientWidth !== w || kap.clientHeight !== h) { w = kap.clientWidth; h = kap.clientHeight; kirli = 2; } if ((adim && adim(dt)) || kirli > 0) { kirli--; S.ciz(); } }
  S.basla = () => requestAnimationFrame(kare);
  return S;
}

/* Şerit metre ve kronometre. M(): o anki harita */
export function arac2(D, M, { tut = ['serit', 'saat'], ...o }) {
  const kap = $('stage'), a = araclar(kap, { taban: -1e4, noktalar: () => [], yol: () => [], ...o, ekran: (x, y) => { const m = M(); return m ? { x: m.X(x), y: m.Y(y), ok: true } : { x: 0, y: 0, ok: false }; }, dunya: (px, py) => { const m = M(); return m ? { x: m.x(px), y: m.y(py) } : null; } });
  for (const k of tut) D.kutu(k, v => a.ac(k, v));
  return { kare: a.kare, kapat() { a.kapat(); tut.forEach(k => D.goster(k, false)); } };
}
