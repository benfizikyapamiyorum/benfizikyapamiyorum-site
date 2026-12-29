// BFY · Eğik atış (2B): yörüngeleri üst üste çiz, karşılaştır
import { sahne, harita, izgara, grafik, kalem, arac2, R, kis, DEG } from './iki.js?v=1';
import { denetimler, bildir, dugme, veri, tablo, defter, gorevler, kabuk, tr } from './lab-ortak.js?v=1';
const $ = id => document.getElementById(id);
const D = denetimler(), FZ = window.BFYPhysics, S = { v0: 20, ang: 45, h0: 0, yer: 9.8, drag: false, k: .02, vec: true, bil: false, iz: true, gk: 'y', t: 0, run: false, hiz: 1 }, goB = $('btn-go'), GK = kalem($('graph'));
const IZ = [], IZR = [R.mavi, R.yesil, R.mor, R.altin]; let izNo = 0, A = null, M = null, gor = null;
const hesap = () => { A = FZ.projectile({ v0: S.v0, ang: S.ang, h0: S.h0, g: S.yer, drag: S.drag, k: S.k, m: 1 }); S.t = 0; S.run = false; };
const an = (y, t) => { const P = y.pts, T = P[P.length - 1].t; if (t >= T) return P[P.length - 1]; const i = kis(Math.floor(t / T * (P.length - 1)), 0, P.length - 2); let j = i; while (j > 0 && P[j].t > t) j--; while (j < P.length - 2 && P[j + 1].t < t) j++; const a = P[j], b = P[j + 1], u = (t - a.t) / (b.t - a.t || 1), m = k => a[k] + (b[k] - a[k]) * u; return { t, x: m('x'), y: m('y'), vx: m('vx'), vy: m('vy'), v: Math.hypot(m('vx'), m('vy')) }; };
for (const [ad, k] of [['v0', 'v0'], ['ang', 'ang'], ['h0', 'h0'], ['k', 'k']]) D.sayi(ad, v => { S[k] = v; hesap(); });
D.secim('yer', v => { S.yer = +v; hesap(); });
D.kutu('drag', v => { S.drag = v; $('g-k').classList.toggle('gizli', !v); hesap(); });
for (const k of ['vec', 'bil', 'iz']) D.kutu(k, v => { S[k] = v; });
D.secim('gk', v => { S.gk = v; }); D.secim('hiz', v => { S.hiz = +v; });
const at = () => { S.t = 0; S.run = true; $('aimhint').hidden = true; };
goB.onclick = () => { if (S.run) S.run = false; else if (S.t > 0 && S.t < A.stats.flight) S.run = true; else at(); };
$('btn-adim').onclick = () => { S.run = false; S.t = Math.min(A.stats.flight, S.t + A.stats.flight / 20); if (S.t >= A.stats.flight) bitti(); };
$('btn-sil').onclick = () => { IZ.length = 0; };
function bitti() { S.t = A.stats.flight; S.run = false; const ad = `${tr(S.v0, 0)} m/s, ${tr(S.ang, 0)}°`, ay = [S.v0, S.ang, S.h0, S.yer, S.drag, S.k].join(); if (IZ.some(z => z.ay === ay)) return; IZ.push({ pts: A.pts, st: A.stats, ad, ay, renk: IZR[izNo++ % 4] }); if (IZ.length > 4) IZ.shift(); }
const n1 = v => tr(v, 1).replace('-', '−');
function ciz(K) {
  const L = [A.stats, ...(S.iz ? IZ.map(z => z.st) : [])], xm = Math.max(12, ...L.map(s => s.range)), ym = Math.max(6, ...L.map(s => s.apex)); // ölçek sakin değişsin: 1,25 katlık basamaklar
  const b = v => { const q = 1.25; return q ** Math.ceil(Math.log(v) / Math.log(q)); };
  M = harita(K, { x0: 0, x1: b(xm) * 1.04, y0: 0, y1: b(ym) * 1.12, pay: [46, 20, 24, 44], alt: true }); const g = K.g;
  izgara(K, { ...M, dip: M.dip }, { tam: false, x: 'x (m)', y: 'y (m)' }); g.fillStyle = '#e3eae1'; g.fillRect(0, M.dip + 22, K.w, K.h); K.cizgi([[0, M.dip], [K.w, M.dip]], R.ink, 2);
  if (S.iz) for (const z of IZ) { K.cizgi(z.pts.filter((_, i) => i % 3 === 0 || i === z.pts.length - 1).map(p => [M.X(p.x), M.Y(p.y)]), z.renk, 2); K.daire(M.X(z.st.range), M.dip, 4, z.renk); }
  const p = an(A, S.t), px = M.X(p.x), py = M.Y(p.y);
  if (!S.t) K.cizgi(A.pts.filter((_, i) => i % 4 === 0).map(q => [M.X(q.x), M.Y(q.y)]), '#b9c6bd', 2, [3, 7]);
  else { const Y = []; for (let i = 0; i <= 90; i++) { const q = an(A, S.t * i / 90); Y.push([M.X(q.x), M.Y(q.y)]); } K.cizgi(Y, R.kirmizi, 3); const ad = A.stats.flight > 12 ? 2 : A.stats.flight > 5 ? 1 : .5; for (let t = ad; t < S.t; t += ad) { const q = an(A, t); K.daire(M.X(q.x), M.Y(q.y), 3.500, '#fff', R.kirmizi, 2); } }
  if (S.h0) { K.kutu(M.X(0) - 12, M.Y(S.h0) + 7, 24, M.dip - M.Y(S.h0) - 7, 2, '#cfd9d2', R.gri); }
  if (!S.t) { const a = -S.ang * DEG, x = M.X(0), y = M.Y(S.h0), u = 74; K.cizgi([[x, y], [x + 62, y]], R.gri, 1.200, [4, 4]); K.yay(x, y, 40, 0, a, R.ink); K.yazi(tr(S.ang, 0) + '°', x + 56 * Math.cos(a / 2), y + 56 * Math.sin(a / 2)); g.save(); g.translate(x, y); g.rotate(a); K.kutu(-14, -9, 44, 18, 6, R.ink); g.restore(); const vx = x + Math.cos(a) * (u + S.v0 * 1.4), vy = y + Math.sin(a) * (u + S.v0 * 1.4); if (S.vec) { K.ok(x + Math.cos(a) * 34, y + Math.sin(a) * 34, vx, vy, R.altin, 5); K.tutamac(vx, vy, R.altin); } }
  K.top(px, py, 9, R.kirmizi);
  if (S.t && S.vec) { const k = 4; if (S.bil) { K.ok(px, py, px + p.vx * k, py, R.mavi, 3.500); K.ok(px, py, px, py - p.vy * k, R.yesil, 3.500); K.yazi('v_x', px + p.vx * k + 14, py, { renk: R.mavi }); K.yazi('v_y', px + 14, py - p.vy * k, { renk: R.yesil }); } K.ok(px, py, px + p.vx * k, py - p.vy * k, R.altin, 4.500); }
  if (S.t >= A.stats.flight) K.yazi(`${n1(A.stats.range)} m`, px, M.dip - 24, { zemin: true, kalin: 800 });
  veri([['t', tr(p.t, 2) + ' s'], ['x', n1(p.x) + ' m'], ['y', n1(p.y) + ' m'], ['Hız', n1(p.v) + ' m/s']]);
  if (KB.simdi === 'olc') tablo($('vals'), [['Uçuş süresi', tr(A.stats.flight, 2) + ' s'], ['En büyük yükseklik', n1(A.stats.apex) + ' m'], ['Menzil', n1(A.stats.range) + ' m'], ['Yatay hız', S.drag ? 'azalıyor' : n1(S.v0 * Math.cos(S.ang * DEG)) + ' m/s'], ['Yere çarpma hızı', n1(A.pts[A.pts.length - 1].v) + ' m/s']]);
  dugme(goB, S.run ? 'dur' : 'oynat', S.run ? 'Durdur' : S.t > 0 && S.t < A.stats.flight ? 'Devam' : 'At');
  if (GK.boyut()) { const T = Math.max(A.stats.flight, ...(S.iz ? IZ.map(z => z.st.flight) : [0])), k = S.gk, f = q => q[k], ek = { y: 'y (m)', x: 'x (m)', vy: 'v_y (m/s)', vx: 'v_x (m/s)' }[k], her = [...(S.iz ? IZ.map(z => ({ P: z.pts, r: z.renk })) : [])]; let a = 0, u = 1; for (const q of [A.pts, ...her.map(h => h.P)]) for (const s of q) { a = Math.min(a, f(s)); u = Math.max(u, f(s)); } const n = []; for (let i = 0; i <= 80; i++) { const q = an(A, S.t * i / 80); n.push([q.t, f(q)]); }
    grafik(GK, [0, 0, GK.w, GK.h], { x: [0, T * 1.05, 't (s)'], y: [a * 1.1, u * 1.1, ek], seri: [...her.map(h => ({ n: h.P.filter((_, i) => i % 4 === 0).map(s => [s.t, f(s)]), renk: h.r, kal: 1.600 })), { n, renk: R.kirmizi }], noktalar: [[S.t, f(p), R.kirmizi]] }); }
}
const W = sahne({ ciz, adim(dt) { const h = S.run ? dt * S.hiz : 0; if (h) { S.t += h; if (S.t >= A.stats.flight) bitti(); } arac.kare(h); return h > 0; }, tut: [{ r: 40, yer: () => { if (!M || S.t) return null; const a = -S.ang * DEG, u = 74 + S.v0 * 1.4; return [M.X(0) + Math.cos(a) * u, M.Y(S.h0) + Math.sin(a) * u]; }, tasi(px, py) { const dx = px - M.X(0), dy = M.Y(S.h0) - py; D.ayarla({ ang: kis(Math.round(Math.atan2(dy, dx) / DEG), 0, 90), v0: kis(Math.round((Math.hypot(dx, dy) - 74) / 1.4), 5, 40) }); } }] });
const arac = arac2(D, () => M, { ilk: { serit: [{ x: 0, y: 0 }, { x: 10, y: 0 }] }, taban: 0, noktalar: () => [{ x: 0, y: 0 }, { x: 0, y: S.h0 }, { x: A.stats.range, y: 0 }, ...IZ.map(z => ({ x: z.st.range, y: 0 }))] });
defter(['v₀', 'Açı', 'h₀ (m)', 'g', 'Süre (s)', 'Yük. (m)', 'Menzil (m)'], () => [tr(S.v0, 0), tr(S.ang, 0) + '°', tr(S.h0, 0), tr(S.yer, 1), tr(A.stats.flight, 2), n1(A.stats.apex), n1(A.stats.range)]);
function kurAyar(a = {}) { const { izler, git, ...k } = a; IZ.length = 0; izNo = 0; for (const z of izler || []) { D.bastan({ ...k, ...z }); hesap(); bitti(); } D.bastan(k); hesap(); if (git) S.run = true; W.kirli(); }
const G = gorevler([
  { m: '20 m/s ile atılan top <b>en uzağa</b> gitsin. Hava direnci yok.', kur: { ang: 20 }, bak: () => { if (S.v0 !== 20 || S.h0 || S.drag) return 'Hız 20 m/s, yükseklik 0, hava direnci kapalı kalmalı.'; return S.ang === 45 || 'Birkaç açı dene, yörüngeleri karşılaştır.'; }, neden: 'Aynı seviyeye düşen atışta menzil 45°’de en büyüktür.' },
  { m: '30° ile atılan top belli bir yere düştü. Aynı hızla, <b>başka bir açıyla</b> aynı yere düşür.', kur: { ang: 50, izler: [{ ang: 30 }] }, bak: () => { if (S.v0 !== 20 || S.h0 || S.drag || S.yer !== 9.8) return 'Yalnız açıyı değiştir.'; return S.ang === 60 || (S.ang === 30 ? 'Bu, ilk atışın kendisi.' : `Bu açıda menzil ${n1(A.stats.range)} m.`); }, neden: 'Toplamı 90° olan iki açı aynı menzili verir: 30° ve 60°.' },
  { m: 'Topu <b>yatay</b> at. Yere <b>2 saniyede</b> düşsün.', kur: { ang: 30, h0: 10 }, bak: () => { if (S.yer !== 9.8 || S.drag) return 'Dünya seçili, hava direnci kapalı kalmalı.'; if (S.ang) return 'Yatay atışta açı 0’dır.'; return Math.abs(A.stats.flight - 2) < .035 || `Bu yükseklikten ${tr(A.stats.flight, 2)} s sürüyor.`; }, neden: 'h = g · t² / 2 = 9,8 · 4 / 2, yaklaşık 20 m. Süre yatay hıza bağlı değildir.' },
  { m: 'Aynı atışı öyle bir yerde yap ki top <b>en uzun süre</b> havada kalsın.', kur: { ang: 45 }, bak: () => S.yer === 1.6 || 'Uçuş süresi g ile ters orantılıdır.', neden: 'Ay’da g yaklaşık altı kat küçüktür; süre ve menzil altı kat artar.' },
  { m: 'Uçuş süresi değişmeden top <b>daha uzağa</b> düşsün. Başlangıç: 20 m/s, 30°.', kur: { ang: 30, izler: [{ ang: 30 }] }, bak: () => { if (S.yer !== 9.8 || S.h0 || S.drag) return 'Yalnız hızı ve açıyı değiştir.'; const f = A.stats.flight, r = A.stats.range; if (Math.abs(f - 2.041) > .04) return `Uçuş süresi ${tr(f, 2)} s oldu, 2,04 s kalmalı.`; return r > 36 || 'Menzil artmadı.'; }, neden: 'Süreyi düşey hız belirler (10 m/s). Hızı artırıp açıyı küçültünce yatay hız büyür, süre aynı kalır.' },
], kurAyar);
const KB = kabuk(W, { kur: kurAyar, degis: ad => { W.kirli(); if (ad === 'gorev') G.ac(); else if (ad === 'kesfet') arac.kapat(); } });
$('btn-bastan').onclick = () => { if (KB.simdi === 'gorev') G.ac(); else { kurAyar(); arac.kapat(); } };
kurAyar(); W.basla(); window.__bfyLab = { W, S, IZ, get A() { return A; }, advance: W.ilerlet };
