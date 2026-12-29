// BFY · Hareket grafikleri (2B): düz yolda araba, x–t, v–t, a–t
import { sahne, harita, izgara, grafik, kalem, arac2, R, kis, DEG } from './iki.js?v=1';
import { denetimler, bildir, dugme, veri, tablo, defter, gorevler, kabuk, tr } from './lab-ortak.js?v=1';
const $ = id => document.getElementById(id);
const D = denetimler(), S = { x0: 0, v0: 4, a: 0, t: 0, run: false, hiz: 1, alan: false, teget: false, ok: true, iz: true }, TS = 12, goB = $('btn-go'), GK = kalem($('graph'));
let M = null, adimla = 0;
const X = t => S.x0 + S.v0 * t + S.a * t * t / 2, V = t => S.v0 + S.a * t, donus = () => S.a && -S.v0 / S.a > 0 ? -S.v0 / S.a : 0;
const yol = t => { const d = donus(); return d && d < t ? Math.abs(X(d) - S.x0) + Math.abs(X(t) - X(d)) : Math.abs(X(t) - S.x0); };
const sifirla = () => { S.t = 0; S.run = false; };
const HAZIR = { sabit: [0, 4, 0], hizlan: [0, 0, 1], don: [0, 12, -2], yavas: [0, 12, -1] };
D.secim('hazir', v => { const h = HAZIR[v]; D.ayarla({ x0: h[0], v0: h[1], a: h[2] }); });
for (const k of ['x0', 'v0', 'a']) D.sayi(k, v => { S[k] = v; sifirla(); });
for (const k of ['alan', 'teget', 'ok', 'iz']) D.kutu(k, v => { S[k] = v; });
D.secim('hiz', v => { S.hiz = +v; });
goB.onclick = () => { if (S.t >= TS) S.t = 0; S.run = !S.run; $('aimhint').hidden = true; };
$('btn-adim').onclick = () => { S.run = false; S.t = Math.min(TS, S.t + .25); adimla = .25; };
const n1 = v => tr(v, 1).replace('-', '−');
function araba(K, x, y, u, renk, yon) { const g = K.g; g.save(); g.translate(x, y); g.scale(u * yon, u); g.fillStyle = 'rgba(23,63,54,.12)'; g.beginPath(); g.ellipse(0, 3, 34, 4, 0, 0, 7); g.fill();
  g.fillStyle = renk; g.beginPath(); g.moveTo(-31, -4); g.quadraticCurveTo(-33, -15, -25, -17); g.lineTo(-17, -19); g.quadraticCurveTo(-11, -30, -3, -30); g.lineTo(8, -30); g.quadraticCurveTo(15, -29, 20, -18); g.quadraticCurveTo(31, -17, 32, -11); g.lineTo(32, -4); g.closePath(); g.fill();
  g.fillStyle = '#dcebf2'; g.beginPath(); g.moveTo(-11, -19); g.quadraticCurveTo(-7, -26, -2, -26); g.lineTo(1, -26); g.lineTo(1, -19); g.closePath(); g.fill(); g.beginPath(); g.moveTo(4, -26); g.lineTo(8, -26); g.quadraticCurveTo(12, -25, 15, -19); g.lineTo(4, -19); g.closePath(); g.fill();
  for (const d of [-18, 19]) { g.fillStyle = '#243b35'; g.beginPath(); g.arc(d, -3, 7, 0, 7); g.fill(); g.fillStyle = '#cfd9d2'; g.beginPath(); g.arc(d, -3, 3, 0, 7); g.fill(); } g.restore(); }
function ciz(K) {
  // görüş alanı bütün yolculuğu kapsar; başlangıçta seçilir, oynarken kaymaz
  const xs = [0, S.x0, X(TS), donus() && donus() < TS ? X(donus()) : S.x0]; let x0 = Math.min(...xs), x1 = Math.max(...xs); const g0 = Math.max(30, x1 - x0); x0 -= g0 * .1; x1 += g0 * .1;
  M = harita(K, { x0, x1, y0: 0, y1: 1, pay: [30, 0, 30, 0], esit: false }); const yy = K.h * .6;
  K.g.fillStyle = '#eef3ec'; K.g.fillRect(0, yy, K.w, K.h - yy); K.g.fillStyle = '#d5ddd3'; K.g.fillRect(0, yy - 2, K.w, 16); K.cizgi([[0, yy - 2], [K.w, yy - 2]], R.gri, 1.5);
  const a = [5, 10, 20, 50, 100, 200].find(q => (x1 - x0) / q < K.w / 58) || 500; for (let i = Math.ceil(x0 / a); i * a <= x1; i++) { const p = M.X(i * a); K.cizgi([[p, yy + 14], [p, yy + (i ? 22 : 30)]], R.yazi, i ? 1.500 : 2.500); K.yazi(String(i * a).replace('-', '−'), p, yy + (i ? 34 : 42), { boy: 12, kalin: i ? 500 : 800 }); } K.yazi('konum (m)', K.w - 12, yy + 58, { hiza: 'right', boy: 12, renk: R.sonuk });
  if (S.iz) for (let t = 0; t <= S.t + 1e-9; t += 1) { const p = M.X(X(t)); K.daire(p, yy + 6, 3.500, R.kirmizi); if (t < S.t - .4 || t === 0) K.cizgi([[p, yy - 2], [p, yy - 10]], '#d9452f55', 1.5); }
  const px = M.X(X(S.t)), v = V(S.t), u = K.w < 520 ? 1 : 1.35; araba(K, px, yy - 4, u, R.kirmizi, v < 0 ? -1 : 1);
  if (S.ok) { const k = 7, ust = yy - 34 * u - 22; if (Math.abs(v) > .05) { const L = kis(v * k, -K.w * .3, K.w * .3); K.ok(px, ust, px + L, ust, R.altin, 5); K.yazi(`v = ${n1(v)} m/s`, px + L / 2, ust - 18, { zemin: true }); } if (S.a) { const L = S.a * 26; K.ok(px, ust + 16, px + L, ust + 16, R.mor, 4); } }
  veri([['t', tr(S.t, 1) + ' s'], ['x', n1(X(S.t)) + ' m'], ['v', n1(v) + ' m/s'], ['a', n1(S.a) + ' m/s²']]);
  if (KB.simdi === 'olc') tablo($('vals'), [['Yer değiştirme', n1(X(S.t) - S.x0) + ' m'], ['Alınan yol', n1(yol(S.t)) + ' m'], ['Ortalama hız', S.t ? n1((X(S.t) - S.x0) / S.t) + ' m/s' : ''], ['Ortalama sürat', S.t ? n1(yol(S.t) / S.t) + ' m/s' : ''], ['Durduğu an', donus() ? tr(donus(), 1) + ' s' : 'durmaz']]);
  dugme(goB, S.run ? 'dur' : S.t >= TS ? 'bastan' : 'oynat', S.run ? 'Durdur' : S.t >= TS ? 'Yeniden' : S.t ? 'Devam' : 'Başlat');
  if (GK.boyut()) grafikler();
}
function ara(f, sifir) { let a = Infinity, b = -Infinity; for (let i = 0; i <= 60; i++) { const y = f(i / 60 * TS); a = Math.min(a, y); b = Math.max(b, y); } if (sifir) { a = Math.min(a, 0); b = Math.max(b, 0); } if (b - a < 2) { a -= 1; b += 1; } const p = (b - a) * .08; return [a - (a < 0 ? p : 0), b + p]; }
function grafikler() {
  const K = GK, dik = K.w < 560, n = 3, w = dik ? K.w : K.w / n, h = dik ? K.h / n : K.h, t = S.t, nk = f => { const L = []; for (let i = 0; i <= 80; i++) L.push([t * i / 80, f(t * i / 80)]); return L; };
  const B = i => dik ? [0, h * i, w, h - 6] : [w * i, 0, w - 6, h], ortak = { im: t };
  const G1 = grafik(K, B(0), { ...ortak, x: [0, TS, 't (s)'], y: [...ara(X, true), 'x (m)'], seri: [{ n: nk(X), renk: R.kirmizi }], noktalar: [[t, X(t), R.kirmizi]] });
  if (S.teget) { const d = 1.8, v = V(t); K.cizgi([[G1.X(Math.max(0, t - d)), G1.Y(X(t) - v * Math.min(t, d))], [G1.X(Math.min(TS, t + d)), G1.Y(X(t) + v * Math.min(TS - t, d))]], R.altin, 2.500); }
  grafik(K, B(1), { ...ortak, x: [0, TS, 't (s)'], y: [...ara(V, true), 'v (m/s)'], seri: [{ n: nk(V), renk: R.altin }], noktalar: [[t, V(t), R.altin]], dolgu: S.alan ? { n: nk(V), renk: '#f1ca7577' } : null });
  grafik(K, B(2), { ...ortak, x: [0, TS, 't (s)'], y: [Math.min(-1, S.a * 1.3), Math.max(1, S.a * 1.3), 'a (m/s²)'], seri: [{ n: nk(() => S.a), renk: R.mor }], noktalar: [[t, S.a, R.mor]] });
}
const W = sahne({ ciz, adim(dt) { const h = S.run ? dt * S.hiz : 0; if (h) { S.t = Math.min(TS, S.t + h); if (S.t >= TS) S.run = false; } arac.kare(h || adimla); adimla = 0; return h > 0; }, tut: [{ r: 34, yer: () => M && [M.X(X(S.t)), W.K.h * .6 - 20], tasi(px) { if (S.t) sifirla(); const v = kis(Math.round(M.x(px)), -40, 40); D.ayarla({ x0: v }); } }] });
const arac = arac2(D, () => M, { tut: ['saat'] });
defter(['t (s)', 'x (m)', 'v (m/s)', 'a (m/s²)', 'Yer değ. (m)', 'Yol (m)'], () => [tr(S.t, 1), n1(X(S.t)), n1(V(S.t)), n1(S.a), n1(X(S.t) - S.x0), n1(yol(S.t))]);
function kurAyar(a = {}) { const { git, ...k } = a, h = HAZIR[k.hazir || 'sabit']; D.bastan({ hazir: 'sabit', x0: h[0], v0: h[1], a: h[2], ...k }); sifirla(); if (git) S.run = true; W.kirli(); }
const G = gorevler([
  { m: 'Araba <b>4. saniyede</b> duracak biçimde yavaşlasın. İlk hız 12 m/s.', kur: { v0: 12, x0: 0, a: 0 }, bak: () => { if (S.v0 !== 12) return 'İlk hız 12 m/s kalmalı.'; return S.a === -3 || (S.a >= 0 ? 'Yavaşlaması için ivme hıza zıt olmalı.' : `Bu ivmeyle ${tr(donus(), 1)}. saniyede durur.`); }, neden: '12 + a · 4 = 0, a = −3 m/s².' },
  { m: 'Araba başladığı yere <b>8. saniyede</b> geri dönsün. İlk hızı 8 m/s.', kur: { v0: 8, x0: 0, a: 0 }, bak: () => { if (S.v0 !== 8) return 'İlk hız 8 m/s kalmalı.'; return S.a === -2 || (S.a < 0 ? `Şu an ${tr(-2 * S.v0 / S.a, 1)}. saniyede dönüyor.` : 'Dönebilmesi için önce yavaşlayıp durmalı.'); }, neden: 'Gidiş 4 s, dönüş 4 s sürer. 8 + a · 4 = 0, a = −2 m/s².' },
  { m: 'Konum grafiği <b>eksi taraftan başlayıp yukarı çıkan düz bir doğru</b> olsun.', kur: { x0: 10, v0: 0, a: 1 }, bak: () => { if (S.a) return 'İvme varken konum grafiği eğri olur.'; if (S.x0 >= 0) return 'Grafiğin başladığı yer ilk konumdur.'; return S.v0 > 0 || 'Yukarı çıkması için hız artı olmalı.'; }, neden: 'Düz doğru sabit hız demektir. Eğim hızı, başladığı nokta ilk konumu gösterir.' },
  { m: '12 saniye sonunda <b>yer değiştirme sıfır</b>, alınan yol <b>72 m</b> olsun.', kur: { x0: 0, v0: 6, a: 0 }, bak: () => { if (Math.abs(X(TS) - S.x0) > .01) return `12 s sonunda yer değiştirme ${n1(X(TS) - S.x0)} m.`; return Math.abs(yol(TS) - 72) < .1 || `Yol ${n1(yol(TS))} m oldu.`; }, neden: '6. saniyede durup dönmeli ve gidişi 36 m olmalı. Hız 12 m/s, ivme −2 m/s² (ya da ikisinin tersi).' },
  { m: 'Araba <b>eksi yönde giderken hızlansın</b>.', kur: { x0: 0, v0: 5, a: 1 }, bak: () => { if (S.v0 > 0) return 'Hız eksi olmalı.'; return S.a < 0 && S.v0 <= 0 || 'Hız eksi, ivme artıysa araba yavaşlar.'; }, neden: 'Hız ve ivme aynı işaretliyse araba hızlanır. Burada ikisi de eksi.' },
], kurAyar);
const KB = kabuk(W, { kur: kurAyar, degis: ad => { W.kirli(); if (ad === 'gorev') G.ac(); else if (ad === 'kesfet') arac.kapat(); } });
$('btn-bastan').onclick = () => { if (KB.simdi === 'gorev') G.ac(); else { kurAyar(); arac.kapat(); } };
kurAyar(); W.basla(); window.__bfyLab = { W, S, X, V, yol, advance: W.ilerlet };
