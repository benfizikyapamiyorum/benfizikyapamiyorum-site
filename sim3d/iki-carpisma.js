// BFY · Çarpışma (2B): raylı arabalar, momentum ve enerji çubukları
import { sahne, harita, izgara, grafik, kalem, arac2, R, kis, DEG } from './iki.js?v=1';
import { denetimler, bildir, dugme, veri, tablo, defter, gorevler, kabuk, tr } from './lab-ortak.js?v=1';
const $ = id => document.getElementById(id);
import { solve, sample } from '../bfy-collision-physics.mjs?v=20260927-duration';
const D = denetimler(), S = { m1: 2, m2: 2, u1: 4, u2: 0, e: 1, t: 0, run: false, hiz: 1, ok: true, yavas: true, mer: false }, goB = $('btn-go'), GK = kalem($('graph'));
let Z = null, M = null, adimla = 0;
const kur = () => { Z = { ...solve(S) }; if (isFinite(Z.impact)) Z.duration = Math.min(Z.duration, Z.impact + 2.2); S.t = 0; S.run = false; };
for (const k of ['m1', 'm2', 'u1', 'u2', 'e']) D.sayi(k, v => { S[k] = v; kur(); });
D.secim('hazir', v => { const h = { durgun: [2, 2, 4, 0], kafa: [2, 2, 4, -4], agir: [6, 1, 3, 0], hafif: [1, 6, 4, 0] }[v]; D.ayarla({ m1: h[0], m2: h[1], u1: h[2], u2: h[3] }); });
D.secim('hiz', v => { S.hiz = +v; }); for (const k of ['ok', 'yavas', 'mer']) D.kutu(k, v => { S[k] = v; });
goB.onclick = () => { if (S.t >= Z.duration) S.t = 0; S.run = !S.run; $('aimhint').hidden = true; };
$('btn-adim').onclick = () => { S.run = false; S.t = Math.min(Z.duration, S.t + .1); adimla = .1; };
$('btn-an').onclick = () => { if (!isFinite(Z.impact)) { bildir('Bu hızlarla arabalar çarpışmaz.'); return; } S.run = false; S.t = Z.impact; };
const n2 = v => tr(v, 2).replace('-', '−'), n1 = v => tr(v, 1).replace('-', '−');
function araba(K, x, renk, m, ad, yon, yy) { const k = M.kx, g = K.g, w = 1.8 * k, h = Math.min(.8 * k, 50), px = M.X(x); g.fillStyle = 'rgba(23,63,54,.12)'; g.beginPath(); g.ellipse(px, yy + 2, w * .5, 5, 0, 0, 7); g.fill(); const r = Math.max(5, h * .24);
  K.kutu(px - w * .46, yy - r * 1.3 - h, w * .92, h, 6, renk); K.kutu(px - w * .5, yy - r * 1.3 - h * .7, w * .06, h * .4, 2, '#8b9a92'); K.kutu(px + w * .44, yy - r * 1.3 - h * .7, w * .06, h * .4, 2, '#8b9a92'); for (const q of [-.28, .28]) { K.daire(px + w * q, yy - r, r, '#243b35'); K.daire(px + w * q, yy - r, r * .42, '#cfd9d2'); }
  const n = Math.round(m), a = Math.ceil(n / 2), yh = Math.min(9, h * .3); for (let i = 0; i < a; i++) { const tek = i === a - 1 && n % 2, en = w * (tek ? .3 : .58); K.kutu(px - en / 2, yy - r * 1.3 - h - (i + 1) * (yh + 1), en, yh, 2, '#7d8c84', '#55645c', 1); }
  K.yazi(ad, px, yy - r * 1.3 - h / 2, { renk: '#fff', boy: 15, kalin: 800 }); return yy - r * 1.3 - h - a * (yh + 1); }
function cubuklar(K, q) { // momentum: sıfırın iki yanına; enerji: soldan sağa
  const g = K.g, y0 = K.h * .66, x0 = 24, w = K.w - 48, dar = K.w < 560, bas = dar ? 0 : 118, W0 = w - bas - 74, pm = Math.max(Math.abs(Z.m1 * Z.u1) + Math.abs(Z.m2 * Z.u2), Math.abs(Z.m1 * Z.v1) + Math.abs(Z.m2 * Z.v2), 1), cx = x0 + bas + W0 / 2, u = W0 / 2 / pm, h = Math.min(20, K.h * .042);
  const p1 = Z.m1 * q.v1, p2 = Z.m2 * q.v2, sat = (y, ad, L, son) => { K.yazi(ad, dar ? x0 : x0 + bas - 10, dar ? y - h * .5 - 8 : y + h / 2, { hiza: dar ? 'left' : 'right', boy: 12.500 }); K.kutu(x0 + bas, y, W0, h, 4, '#eef3ec'); for (const [a, b, r] of L) if (Math.abs(b - a) > .5) { g.fillStyle = r; g.fillRect(Math.min(a, b), y, Math.abs(b - a), h); } K.yazi(son, x0 + bas + W0 + 8, y + h / 2, { hiza: 'left', boy: 12, kalin: 700 }); };
  const st = dar ? h + 22 : h + 12; let a = cx, b = cx + p1 * u, c = (p1 * p2 >= 0 ? b : cx) + p2 * u, d = p1 * p2 >= 0 ? b : cx; sat(y0, 'Momentum', [[a, b, R.kirmizi], [d, c, R.mavi]], ''); sat(y0 + st, 'Toplam momentum', [[cx, cx + q.p * u, R.ink]], n1(q.p)); for (const i of [0, 1]) K.cizgi([[cx, y0 + i * st - 3], [cx, y0 + i * st + h + 3]], R.yazi, 1.500);
  const e = Z.energy || 1, k1 = .5 * Z.m1 * q.v1 ** 2, k2 = .5 * Z.m2 * q.v2 ** 2, X0 = x0 + bas, us = W0 / e; sat(y0 + 2 * st, 'Kinetik enerji', [[X0, X0 + k1 * us, R.kirmizi], [X0 + k1 * us, X0 + (k1 + k2) * us, R.mavi], [X0 + (k1 + k2) * us, X0 + W0, q.hit && Z.loss > .001 ? '#f1ca75' : '#eef3ec']], n1(q.ke) + ' J'); }
function ciz(K) {
  const q = sample(Z, S.t), a = sample(Z, 0), b = sample(Z, Z.duration), x0 = Math.min(a.x1, b.x1, b.x2) - 2, x1 = Math.max(a.x2, b.x2, b.x1) + 2; const yy = K.h * .5; M = harita(K, { x0: Math.max(x0, -26), x1: Math.min(x1, 26), y0: 0, y1: 1, pay: [16, 0, 16, 0], esit: false });
  K.kutu(-4, yy, K.w + 8, 9, 0, '#cfd9d2'); K.cizgi([[0, yy], [K.w, yy]], R.gri, 1.500); const ad = M.kx > 28 ? 1 : M.kx > 12 ? 2 : 5; for (let i = Math.ceil(M.x0 / ad); i * ad <= M.x1; i++) { const p = M.X(i * ad); K.cizgi([[p, yy + 9], [p, yy + 15]], R.gri, 1.200); if (i % 2 === 0) K.yazi(String(i * ad).replace('-', '−'), p, yy + 25, { boy: 11, renk: R.sonuk, kalin: 500 }); }
  const u1 = araba(K, q.x1, R.kirmizi, S.m1, 'A', 1, yy), u2 = araba(K, q.x2, R.mavi, S.m2, 'B', -1, yy);
  if (S.ok) for (const [x, v, r, y] of [[q.x1, q.v1, R.kirmizi, u1], [q.x2, q.v2, R.mavi, u2]]) { const px = M.X(x), L = kis(v * 15, -K.w * .25, K.w * .25); if (Math.abs(v) > .02) K.ok(px, y - 14, px + L, y - 14, R.altin, 4.500); K.yazi(n2(v) + ' m/s', px, y - 34, { zemin: true, renk: r, kalin: 700 }); }
  if (S.mer) { const xm = (Z.m1 * q.x1 + Z.m2 * q.x2) / (Z.m1 + Z.m2); K.cizgi([[M.X(xm), yy - 8], [M.X(xm), yy + 34]], R.mor, 2.500); K.yazi('kütle merkezi', M.X(xm), yy + 46, { zemin: true, renk: R.mor, boy: 11 }); }
  cubuklar(K, q); veri([['Süre', tr(S.t, 2) + ' s'], [!isFinite(Z.impact) ? 'Çarpışma' : 'An', !isFinite(Z.impact) ? 'olmaz' : q.hit ? 'çarpışmadan sonra' : 'çarpışmadan önce']]);
  if (KB.simdi === 'olc') tablo($('vals'), [['Önce, A', n1(Z.m1 * Z.u1) + ' kg·m/s'], ['Önce, B', n1(Z.m2 * Z.u2) + ' kg·m/s'], ['Sonra, A', n1(Z.m1 * Z.v1) + ' kg·m/s'], ['Sonra, B', n1(Z.m2 * Z.v2) + ' kg·m/s'], ['Toplam', n1(Z.momentum) + ' kg·m/s'], ['Isıya ve şekil değişimine giden', n1(isFinite(Z.impact) ? Z.loss : 0) + ' J']]);
  dugme(goB, S.run ? 'dur' : S.t >= Z.duration ? 'bastan' : 'oynat', S.run ? 'Durdur' : S.t >= Z.duration ? 'Yeniden' : S.t ? 'Devam' : 'Başlat');
  if (GK.boyut()) { const v = [Z.u1, Z.u2, ...(isFinite(Z.impact) ? [Z.v1, Z.v2] : [])], lo = Math.min(0, ...v), hi = Math.max(1, ...v), c = Math.min(S.t, Z.impact), dz = (u, w) => S.t < Z.impact ? [[0, u], [S.t, u]] : [[0, u], [c, u], [c, w], [S.t, w]]; grafik(GK, [0, 0, GK.w, GK.h], { x: [0, Z.duration, 't (s)'], y: [lo * 1.15, hi * 1.15, 'v (m/s)'], seri: [{ n: dz(Z.u1, Z.v1), renk: R.kirmizi }, { n: dz(Z.u2, Z.v2), renk: R.mavi }], noktalar: [[S.t, q.v1, R.kirmizi], [S.t, q.v2, R.mavi]] }); }
}
const W = sahne({ ciz, adim(dt) { let h = S.run ? dt * S.hiz : 0; if (h && S.yavas && Math.abs(S.t - Z.impact) < .25) h *= .25; if (h) { S.t = Math.min(Z.duration, S.t + h); if (S.t >= Z.duration) S.run = false; } arac.kare(h || adimla); adimla = 0; return h > 0; } });
const arac = arac2(D, () => M, { tut: ['saat'] });
defter(['m<sub>A</sub>', 'm<sub>B</sub>', 'v<sub>A</sub> önce / sonra', 'v<sub>B</sub> önce / sonra', 'Toplam p', 'Kayıp (J)'], () => isFinite(Z.impact) ? [n1(S.m1), n1(S.m2), `${n1(Z.u1)} / ${n2(Z.v1)}`, `${n1(Z.u2)} / ${n2(Z.v2)}`, n1(Z.momentum), n1(Z.loss)] : (bildir('Bu hızlarla arabalar çarpışmaz.'), null));
function kurAyar(a = {}) { const { git, ...k } = a, t = { m1: 2, m2: 2, u1: 4, u2: 0, e: 1, ...k }; D.bastan(t); D.ayarla(t); kur(); if (git) S.run = true; W.kirli(); }
const G = gorevler([
  { m: 'A arabası çarptıktan sonra <b>dursun</b>, B onun hızıyla gitsin.', kur: { m1: 2, m2: 4, e: 1 }, bak: () => { if (S.u2 !== 0 || S.u1 <= 0) return 'B durgun, A ona doğru gelmeli.'; return Math.abs(Z.v1) < .01 || `Çarpışmadan sonra A ${n2(Z.v1)} m/s ile gidiyor.`; }, neden: 'Kütleler eşit ve çarpışma tam esnekse arabalar hızlarını değiştirir.' },
  { m: 'Arabalar yapışsın, çarpışmadan sonra <b>ikisi de dursun</b>. A 3 kg ve 2 m/s.', kur: { m1: 3, u1: 2, m2: 2, u2: -1, e: .5 }, bak: () => { if (S.m1 !== 3 || S.u1 !== 2) return 'A 3 kg ve 2 m/s kalmalı.'; if (S.e) return 'Yapışmaları için esneklik 0 olmalı.'; return Math.abs(Z.momentum) < .01 || `Toplam momentum ${n1(Z.momentum)} kg·m/s, sıfır olmalı.`; }, neden: 'Toplam momentum sıfırsa birlikte dururlar: örneğin B 2 kg ve −3 m/s.' },
  { m: 'Hafif araba ağır arabaya çarpıp <b>geri dönsün</b>.', kur: { m1: 2, m2: 2, e: 1 }, bak: () => { if (S.u1 <= 0 || S.u2 !== 0) return 'A sağa gitmeli, B durgun olmalı.'; if (S.m1 >= S.m2) return 'A, B’den hafif olmalı.'; return Z.v1 < -.01 || 'Yeterince esnek değil; geri dönmedi.'; }, neden: 'Kütlesi küçük olan araba momentumunun yönünü değiştirir; ağır araba fazlasını alır.' },
  { m: 'Kinetik enerjinin <b>tam yarısı</b> kaybolsun. B durgun.', kur: { m1: 2, m2: 4, e: 0 }, bak: () => { if (S.u2 !== 0) return 'B durgun olmalı.'; const r = Z.loss / Z.energy; return Math.abs(r - .5) < .005 || `Şu an %${tr(r * 100, 0)} kadarı kayboluyor.`; }, neden: 'Eşit kütleli iki araba yapışırsa hız yarıya iner; kinetik enerjinin yarısı kalır.' },
  { m: 'Yapışan arabaların ortak hızı <b>1 m/s</b> olsun. A 1 kg ve 6 m/s, B durgun.', kur: { m1: 1, u1: 6, m2: 2, e: 0 }, bak: () => { if (S.m1 !== 1 || S.u1 !== 6 || S.u2 || S.e) return 'A 1 kg ve 6 m/s, B durgun, esneklik 0 kalmalı.'; return S.m2 === 5 || `Ortak hız ${n2(Z.v1)} m/s.`; }, neden: '1 · 6 = (1 + 5) · 1.' },
], kurAyar);
const KB = kabuk(W, { kur: kurAyar, degis: ad => { W.kirli(); if (ad === 'gorev') G.ac(); else if (ad === 'kesfet') arac.kapat(); } });
$('btn-bastan').onclick = () => { if (KB.simdi === 'gorev') G.ac(); else { kurAyar(); arac.kapat(); } };
kurAyar(); W.basla(); window.__bfyLab = { W, S, get Z() { return Z; }, advance: W.ilerlet };
window.BFYGrowthLab = { prepare() { KB.ac('kesfet'); kurAyar({ e: 0 }); }, read() { const q = sample(Z, S.t); return { m1: Z.m1, m2: Z.m2, u1: Z.u1, u2: Z.u2, e: Z.e, hit: q.hit, v1: q.v1, v2: q.v2 }; } };
