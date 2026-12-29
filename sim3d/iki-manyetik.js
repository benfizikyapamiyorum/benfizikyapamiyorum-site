// BFY · Manyetik alan (2B): alan çizgileri, iğneler ve gezdirilen ölçer
import { sahne, harita, izgara, grafik, kalem, arac2, R, kis, DEG } from './iki.js?v=1';
import { denetimler, bildir, dugme, veri, tablo, defter, gorevler, kabuk, tr } from './lab-ortak.js?v=1';
const $ = id => document.getElementById(id);
const D = denetimler(), FZ = window.BFYPhysics, S = { src: 'wire', I: 10, d: 10, R: 6, N: 200, L: 20, ters: false, ters2: false, cizgi: true, igne: true, x: 5, y: 3 };
let M = null, anahtar = '', yollar = [];
const tel = (x, y, I) => { const r2 = Math.max(.25, x * x + y * y), k = 2e-7 * I / r2 * 100; return { x: -k * y, y: k * x }; };
const B = (x, y) => { const s = S.ters ? -1 : 1; if (S.src === 'wire') return tel(x, y, S.I * s); if (S.src === 'iki') { const a = tel(x + S.d / 2, y, S.I * s), b = tel(x - S.d / 2, y, S.I * (S.ters2 ? -s : s)); return { x: a.x + b.x, y: a.y + b.y }; } return FZ.field({ src: S.src === 'loop' ? 'loop' : 'solenoid', I: S.I, dir: s, R: S.R, N: S.N, L: S.L }, x, y); };
const bB = (x, y) => { const b = B(x, y); return Math.hypot(b.x, b.y); };
for (const k of ['I', 'd', 'R', 'N', 'L']) D.sayi(k, v => { S[k] = v; });
D.secim('src', v => { S.src = v; for (const [e, L] of [['g-iki', ['iki']], ['g-R', ['loop']], ['g-bob', ['bobin']]]) $(e).classList.toggle('gizli', !L.includes(v)); });
D.kutu('ters2', v => { S.ters2 = v; }); for (const k of ['cizgi', 'igne']) D.kutu(k, v => { S[k] = v; });
$('btn-go').onclick = () => { S.ters = !S.ters; };
const mt = b => b >= 1e-3 ? tr(b * 1e3, 2) + ' mT' : tr(b * 1e6, 1) + ' µT';
function yol(x0, y0, x1, y1) { // alan çizgisi: iki yöne de adım adım izlenir
  const iz = s => { let x = x0, y = y0; const L = [[x, y]]; for (let i = 0; i < 900; i++) { const a = B(x, y), n = Math.hypot(a.x, a.y); if (n < 1e-12) break; const h = .16 * s, mx = x + a.x / n * h / 2, my = y + a.y / n * h / 2, c = B(mx, my), m = Math.hypot(c.x, c.y) || 1; x += c.x / m * h; y += c.y / m * h; L.push([x, y]); if (Math.abs(x) > x1 + 3 || Math.abs(y) > y1 + 3) return [L, false]; if (i > 12 && Math.hypot(x - x0, y - y0) < .15) { L.push([x0, y0]); return [L, true]; } } return [L, false]; };
  const [a, kap] = iz(1); if (kap) return a; return iz(-1)[0].reverse().concat(a.slice(1));
}
function hesap(ex, ey) {
  const T = []; if (S.src === 'wire') for (const r of [1.5, 2.5, 3.8, 5.5, 7.6, 10.2, 13.4]) T.push([r, 0]); else if (S.src === 'iki') { const q = S.d / 2; if (S.ters2) for (const f of [.12, .28, .46, .66, .86, 1]) { T.push([-q + q * f, .001]); if (f < 1) T.push([q - q * f, .001]); } else { for (const r of [.16, .36, .62, .9]) { T.push([-q - q * r, 0]); T.push([q + q * r, 0]); } for (const r of [2.3, 4, 6.5]) T.push([q + r + q * .5, 0]); } }
  else { const Rk = S.src === 'loop' ? S.R : 5; for (const f of [0, .22, .44, .64, .82]) { T.push([0, Rk * f]); if (f) T.push([0, -Rk * f]); } }
  yollar = T.map(t => yol(t[0], t[1], ex, ey));
}
function kaynak(K) {
  const X = M.X, Y = M.Y, s = S.ters ? -1 : 1, uc = (x, y, disa, ad) => { K.daire(X(x), Y(y), 13, '#e9b48a', '#8f5128', 2.5); if (disa) K.daire(X(x), Y(y), 4, '#5b2f12'); else { K.cizgi([[X(x) - 6, Y(y) - 6], [X(x) + 6, Y(y) + 6]], '#5b2f12', 2.500); K.cizgi([[X(x) - 6, Y(y) + 6], [X(x) + 6, Y(y) - 6]], '#5b2f12', 2.500); } if (ad) K.yazi(ad, X(x), Y(y) - 24, { boy: 12 }); };
  if (S.src === 'wire') uc(0, 0, s > 0); else if (S.src === 'iki') { uc(-S.d / 2, 0, s > 0, '1. tel'); uc(S.d / 2, 0, (S.ters2 ? -s : s) > 0, '2. tel'); }
  else if (S.src === 'loop') { K.cizgi([[X(0), Y(S.R)], [X(0), Y(-S.R)]], '#c98a5677', 6); uc(0, S.R, s > 0); uc(0, -S.R, s < 0); }
  else { const n = Math.min(15, Math.max(7, Math.round(S.L / 1.6))); K.kutu(X(-S.L / 2), Y(5), S.L * M.kx, 10 * M.kx, 4, '#e9b48a22'); for (let i = 0; i < n; i++) { const x = -S.L / 2 + S.L * (i + .5) / n, r = Math.min(8, S.L * M.kx / n * .42); for (const q of [5, -5]) { const dis = (q > 0) === (s > 0); K.daire(X(x), Y(q), r, '#e9b48a', '#8f5128', 1.8); if (dis) K.daire(X(x), Y(q), r * .32, '#5b2f12'); else { const u = r * .5; K.cizgi([[X(x) - u, Y(q) - u], [X(x) + u, Y(q) + u]], '#5b2f12', 1.6); K.cizgi([[X(x) - u, Y(q) + u], [X(x) + u, Y(q) - u]], '#5b2f12', 1.6); } } } }
}
function igne(K, x, y, r, tamam) { const b = B(x, y), a = Math.atan2(-b.y, b.x), g = K.g; g.save(); g.translate(M.X(x), M.Y(y)); if (tamam) { K.daire(0, 0, r + 7, '#fff', R.ink, 2.5); for (let i = 0; i < 12; i++) { const q = i * Math.PI / 6; K.cizgi([[Math.cos(q) * (r + 4), Math.sin(q) * (r + 4)], [Math.cos(q) * (r + 1), Math.sin(q) * (r + 1)]], R.gri, 1); } } g.rotate(a); const w = r * .28; g.fillStyle = R.kirmizi; g.beginPath(); g.moveTo(r, 0); g.lineTo(0, w); g.lineTo(0, -w); g.fill(); g.fillStyle = tamam ? '#8b9a92' : '#a9b5ad'; g.beginPath(); g.moveTo(-r, 0); g.lineTo(0, w); g.lineTo(0, -w); g.fill(); g.restore(); }
function ciz(K) {
  M = harita(K, { x0: -14, x1: 14, y0: -9.5, y1: 9.5, pay: [0, 0, 0, 0] }); const ex = M.x1, ey = M.y1; izgara(K, M, { adim: 2, eksen: false });
  const a = [S.src, S.I, S.d, S.R, S.N, S.L, S.ters2, ex.toFixed(1), ey.toFixed(1)].join(); if (a !== anahtar) { anahtar = a; hesap(ex, ey); }
  if (S.igne) for (let x = Math.ceil(-ex / 2) * 2 + 1; x < ex; x += 2) for (let y = Math.ceil(-ey / 2) * 2 + 1; y < ey; y += 2) { const b = bB(x, y); if (b < 1e-9) continue; K.g.globalAlpha = kis(.25 + .75 * (Math.log10(b) + 6) / 2.5, .22, 1); igne(K, x, y, 11); K.g.globalAlpha = 1; }
  if (S.cizgi) for (const L of yollar) { K.cizgi(L.map(p => [M.X(p[0]), M.Y(p[1])]), R.mavi, 1.8); for (const f of [.28, .72]) { const i = Math.floor(L.length * f), p = L[i], q = L[i + 1]; if (!q) continue; const b = B(p[0], p[1]), n = Math.hypot(b.x, b.y) || 1, px = M.X(p[0]), py = M.Y(p[1]); K.ok(px - b.x / n * 7, py + b.y / n * 7, px + b.x / n * 7, py - b.y / n * 7, R.mavi, 2.200); } }
  kaynak(K); K.cizgi([[M.X(ex) - 24 - 5 * M.kx, K.h - 22], [M.X(ex) - 24, K.h - 22]], R.yazi, 2); K.yazi('5 cm', M.X(ex) - 24 - 2.5 * M.kx, K.h - 36, { boy: 11, zemin: true });
  igne(K, S.x, S.y, 17, true); const b = bB(S.x, S.y); K.yazi(mt(b), M.X(S.x), M.Y(S.y) - 42, { zemin: true, kalin: 700 });
  veri([['Ölçerin yerinde', mt(b)], ['Akım', tr(S.I, 0) + ' A']]);
  if (KB.simdi === 'olc') { const L = [['Ölçerin yeri', `${tr(S.x, 1).replace('-', '−')} ; ${tr(S.y, 1).replace('-', '−')} cm`], ['Manyetik alan', mt(b)]], uz = Math.hypot(S.x, S.y); if (S.src === 'wire') L.push(['Tele uzaklık', tr(uz, 1) + ' cm'], ['B × uzaklık', tr(b * 1e6 * uz, 0) + ' µT·cm']); if (S.src === 'iki') L.push(['1. telden', mt(Math.hypot(...Object.values(tel(S.x + S.d / 2, S.y, S.I))))], ['2. telden', mt(Math.hypot(...Object.values(tel(S.x - S.d / 2, S.y, S.I))))]); if (S.src === 'loop' || S.src === 'bobin') L.push(['Merkezde', mt(bB(0, 0))]); tablo($('vals'), L); }
}
const W = sahne({ ciz, adim: () => { arac.kare(0); return false; }, tut: [{ r: 26, yer: () => M && [M.X(S.x), M.Y(S.y)], tasi(px, py) { S.x = kis(Math.round(M.x(px) * 2) / 2, -M.x1 + 1, M.x1 - 1); S.y = kis(Math.round(M.y(py) * 2) / 2, -M.y1 + 1, M.y1 - 1); } }] });
const arac = arac2(D, () => M, { tut: ['serit'], birim: 'cm', ilk: { serit: [{ x: 0, y: 0 }, { x: 5, y: 3 }] }, noktalar: () => [{ x: 0, y: 0 }, { x: S.x, y: S.y }, { x: -S.d / 2, y: 0 }, { x: S.d / 2, y: 0 }] });
const AD = { wire: 'Düz tel', iki: 'İki tel', loop: 'Halka', bobin: 'Bobin' };
defter(['Kaynak', 'I (A)', 'x (cm)', 'y (cm)', 'B'], () => [AD[S.src], tr(S.I, 0), tr(S.x, 1).replace('-', '−'), tr(S.y, 1).replace('-', '−'), mt(bB(S.x, S.y))]);
function kurAyar({ yer = [5, 3], ters = false, ...a } = {}) { D.bastan(a); S.ters = ters; [S.x, S.y] = yer; W.kirli(); }
const G = gorevler([
  { m: 'Tek telde ölçeri gezdir, alanın <b>40 µT</b> olduğu bir yer bul. Akım 10 A.', kur: { yer: [2, 2] }, bak: () => { if (S.src !== 'wire' || S.I !== 10) return 'Tek tel ve 10 A kalmalı.'; const b = bB(S.x, S.y) * 1e6; return Math.abs(b - 40) < 1.6 || `Burada ${tr(b, 1)} µT.`; }, neden: 'Telden 5 cm uzaktaki bütün noktalarda alan 40 µT’dır; bu noktalar bir çember oluşturur.' },
  { m: 'Ölçeri oynatmadan alanı <b>üç katına</b> çıkar.', kur: { I: 5, yer: [4, 3] }, bak: () => { if (S.x !== 4 || S.y !== 3 || S.src !== 'wire') return 'Ölçer yerinde kalmalı.'; return S.I === 15 || `Akım ${tr(S.I, 0)} A.`; }, neden: 'Alan akımla doğru orantılıdır: 5 A’dan 15 A’ya.' },
  { m: 'Akımları <b>aynı yönde</b> olan iki telin oluşturduğu alanın <b>sıfır</b> olduğu noktayı bul.', kur: { src: 'iki', yer: [2, 4] }, bak: () => { if (S.src !== 'iki' || S.ters2) return 'İki telin akımı aynı yönde kalmalı.'; const b = bB(S.x, S.y) * 1e6; return b < 1 || `Burada ${tr(b, 1)} µT. Hangi noktada iki alan eşit ve zıt olur?`; }, neden: 'Tam ortada iki telin alanı eşit büyüklükte ve zıt yöndedir.' },
  { m: 'İki telin <b>tam ortasındaki</b> alan sıfır olmaktan çıksın.', kur: { src: 'iki', yer: [0, 0] }, bak: () => { if (S.x || S.y || S.src !== 'iki') return 'Ölçer ortada kalmalı.'; return S.ters2 || 'Aynı yönlü akımda ortada alan hep sıfırdır.'; }, neden: 'Akımlar zıt yönlü olunca ortada iki alan aynı yöne bakar ve toplanır.' },
  { m: 'Bobinin içindeki alanı, akımı değiştirmeden <b>iki katına</b> çıkar.', kur: { src: 'bobin', N: 100, L: 20, I: 5, yer: [0, 0] }, bak: () => { if (S.src !== 'bobin' || S.I !== 5) return 'Bobin ve 5 A kalmalı.'; if (Math.abs(S.x) > 2 || Math.abs(S.y) > 2) return 'Ölçer bobinin ortasında kalmalı.'; return S.N === 200 && S.L === 20 || 'Boyu aynı tutup sarım sayısını değiştir.'; }, neden: 'Bobinin içinde alan N / L ile doğru orantılıdır. Aynı boyda iki kat sarım, iki kat alan demektir.' },
], kurAyar);
const KB = kabuk(W, { kur: kurAyar, degis: ad => { W.kirli(); if (ad === 'gorev') G.ac(); else if (ad === 'kesfet') arac.kapat(); } });
$('btn-bastan').onclick = () => { if (KB.simdi === 'gorev') G.ac(); else { kurAyar(); arac.kapat(); } };
kurAyar(); W.basla(); window.__bfyLab = { W, S, bB, advance: W.ilerlet };
