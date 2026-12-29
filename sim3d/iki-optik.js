// BFY · Mercek ve aynalar (2B): ışınları çizerek görüntüyü bul
import { sahne, harita, izgara, grafik, kalem, arac2, R, kis, DEG } from './iki.js?v=1';
import { denetimler, bildir, dugme, veri, tablo, defter, gorevler, kabuk, tr } from './lab-ortak.js?v=1';
const $ = id => document.getElementById(id);
const D = denetimler(), S = { el: 'conv', f: 12, d: 30, h: 8, i1: true, i2: true, i3: true, odak: true, gor: true };
let M = null;
const ayna = () => S.el === 'concave' || S.el === 'convex', opt = () => { const f = S.el === 'conv' || S.el === 'concave' ? S.f : -S.f, dI = Math.abs(S.d - f) < 1e-9 ? Infinity : S.d * f / (S.d - f), m = -dI / S.d; return { f, dI, m, ger: dI > 0 && isFinite(dI), x: ayna() ? -dI : dI, h: m * S.h }; };
for (const [k, ad] of [['f', 'f'], ['d', 'd'], ['h', 'h']]) D.sayi(ad, v => { S[k] = v; });
D.secim('el', v => { S.el = v; }); for (const k of ['i1', 'i2', 'i3', 'odak', 'gor']) D.kutu(k, v => { S[k] = v; });
const n1 = v => tr(v, 1).replace('-', '−').replace(',0', '');
const durum = O => !isFinite(O.dI) ? 'oluşmaz' : `${O.ger ? 'gerçek' : 'sanal'}, ${O.m < 0 ? 'ters' : 'düz'}, ${Math.abs(Math.abs(O.m) - 1) < .015 ? 'eşit boyda' : Math.abs(O.m) > 1 ? 'büyük' : 'küçük'}`;
function mum(K, x, y0, h, saydam) { const g = K.g, X = M.X(x), Y = M.Y(y0), H = h * M.ky, s = Math.sign(H) || 1, b = Math.abs(H), w = Math.max(4, Math.min(11, b * .11)); g.save(); g.globalAlpha = saydam; g.translate(X, Y); g.scale(1, s); K.kutu(-w, -b * .68, w * 2, b * .68, 2, '#efe6d2', R.yazi, 1.300); K.cizgi([[0, -b * .68], [0, -b * .76]], R.yazi, 1.500); g.fillStyle = '#f0a020'; g.beginPath(); g.moveTo(0, -b); g.quadraticCurveTo(w * 1.1, -b * .82, 0, -b * .7); g.quadraticCurveTo(-w * 1.1, -b * .82, 0, -b); g.fill(); g.restore(); }
function eleman(K) { const g = K.g, x = M.X(0), y = M.Y(0), H = M.ky * 15, b = { conv: 13, div: 12, concave: 17, convex: -17 }[S.el]; g.fillStyle = '#bfe0ee99'; g.strokeStyle = '#3e7f9e'; g.lineWidth = 2;
  if (S.el === 'conv') { g.beginPath(); g.moveTo(x, y - H); g.quadraticCurveTo(x + b * 2, y, x, y + H); g.quadraticCurveTo(x - b * 2, y, x, y - H); g.fill(); g.stroke(); }
  else if (S.el === 'div') { g.beginPath(); g.moveTo(x - b, y - H); g.lineTo(x + b, y - H); g.quadraticCurveTo(x - b * .7, y, x + b, y + H); g.lineTo(x - b, y + H); g.quadraticCurveTo(x + b * .7, y, x - b, y - H); g.fill(); g.stroke(); }
  else { const yay = d => { g.beginPath(); g.moveTo(x - b + d, y - H); g.quadraticCurveTo(x + b + d, y, x - b + d, y + H); }; yay(0); g.strokeStyle = '#2f5f78'; g.lineWidth = 4; g.stroke(); g.lineWidth = 1.200; g.strokeStyle = R.gri; for (let i = -9; i <= 9; i++) { const t = (i + 10) / 20, q = 1 - t, px = q * q * (x - b) + 2 * q * t * (x + b) + t * t * (x - b), py = y - H + 2 * H * t; g.beginPath(); g.moveTo(px + 3, py); g.lineTo(px + 11, py + 7); g.stroke(); } } }
function ciz(K) {
  const O = opt(), sag = O.ger && !ayna() ? kis(O.dI + 6, 34, 78) : 34, sol = Math.max(S.d + 6, O.ger && ayna() ? kis(O.dI + 6, 34, 78) : 34, !O.ger && isFinite(O.dI) && !ayna() ? kis(-O.dI + 6, 34, 78) : 34);
  M = harita(K, { x0: -sol, x1: ayna() ? Math.max(20, !O.ger && isFinite(O.dI) ? kis(-O.dI + 6, 20, 78) : 20) : sag, y0: -18, y1: 18, pay: [12, 20, 12, 20] }); const X = M.X, Y = M.Y;
  izgara(K, M, { adim: 5, eksen: false }); K.cizgi([[0, Y(0)], [K.w, Y(0)]], R.gri, 1.500); eleman(K);
  if (S.odak) { const L = ayna() ? [[(S.el === 'concave' ? -1 : 1) * S.f, 'F'], [(S.el === 'concave' ? -2 : 2) * S.f, 'M']] : [[-S.f, 'F'], [S.f, 'F'], [-2 * S.f, '2F'], [2 * S.f, '2F']]; for (const [x, ad] of L) { K.daire(X(x), Y(0), 4, R.mavi); K.yazi(ad, X(x), Y(0) + 17, { renk: R.mavi }); } }
  // üç ana ışın: asal eksene paralel, merkezden (tepe), odaktan
  const p = [-S.d, S.h], uz = 200, isin = (y0, renk, nereye) => { // y0: elemana çarptığı yükseklik
    K.cizgi([[X(p[0]), Y(p[1])], [X(0), Y(y0)]], renk, 2.400); const e = nereye, yon = ayna() ? -1 : 1; K.cizgi([[X(0), Y(y0)], [X(yon * uz), Y(y0 + e * uz)]], renk, 2.400);
    if (S.gor && isFinite(O.dI) && !O.ger) K.cizgi([[X(0), Y(y0)], [X(O.x), Y(O.h)]], renk, 1.600, [6, 5]); };
  const egim = y0 => isFinite(O.dI) ? (O.h - y0) / (O.ger ? O.dI : -Math.abs(O.dI)) : -S.h / O.f; // çıkan ışının, uzaklaştıkça yükseklik değişimi
  if (S.i1) isin(S.h, R.kirmizi, egim(S.h)); if (S.i2) isin(0, R.yesil, egim(0)); if (S.i3 && Math.abs(S.d - O.f) > .2) { const y3 = isFinite(O.h) ? O.h : 0; if (Math.abs(y3) < 40) isin(y3, R.altin, egim(y3)); }
  mum(K, -S.d, 0, S.h, 1); K.tutamac(X(-S.d), Y(S.h) - 16, R.ink);
  if (S.gor && isFinite(O.dI)) { mum(K, O.x, 0, O.h, O.ger ? .75 : .4); if (Math.abs(O.x) < 78) K.yazi(O.ger ? 'gerçek görüntü' : 'sanal görüntü', X(O.x), O.h > 0 ? Y(O.h) - 16 : Y(O.h) + 16, { zemin: true, boy: 12 }); }
  veri([['Görüntü', durum(O)], ...(isFinite(O.dI) ? [['Uzaklığı', n1(Math.abs(O.dI)) + ' cm'], ['Boyu', n1(Math.abs(O.h)) + ' cm']] : [])]);
  if (KB.simdi === 'olc') tablo($('vals'), [['Odak uzaklığı, f', n1(O.f) + ' cm'], ['Cismin uzaklığı, d<sub>c</sub>', n1(S.d) + ' cm'], ['Görüntünün uzaklığı, d<sub>g</sub>', isFinite(O.dI) ? n1(O.dI) + ' cm' : '∞'], ['Büyütme', isFinite(O.m) ? tr(Math.abs(O.m), 2) : '∞'], ['1/d<sub>c</sub> + 1/d<sub>g</sub>', tr(1 / S.d + (isFinite(O.dI) ? 1 / O.dI : 0), 4).replace('-', '−')], ['1/f', tr(1 / O.f, 4).replace('-', '−')]]);
}
const W = sahne({ ciz, adim: () => { arac.kare(0); return false; }, tut: [{ r: 30, ic: (x, y) => M && Math.abs(x - M.X(-S.d)) < 22 && y > M.Y(S.h) - 34 && y < M.Y(0) + 8, yer: () => M && [M.X(-S.d), M.Y(S.h) - 16], tasi(px, py) { D.ayarla({ d: kis(Math.round(-M.x(px)), 3, 60), h: kis(Math.round((M.y(py + 16)) * 2) / 2, 2, 12) }); } }] });
const arac = arac2(D, () => M, { tut: ['serit'], birim: 'cm', ilk: { serit: [{ x: -30, y: 0 }, { x: 0, y: 0 }] }, noktalar: () => { const O = opt(); return [{ x: 0, y: 0 }, { x: -S.d, y: 0 }, { x: S.f, y: 0 }, { x: -S.f, y: 0 }, ...(isFinite(O.dI) ? [{ x: O.x, y: 0 }] : [])]; } });
const AD = { conv: 'İnce kenarlı', div: 'Kalın kenarlı', concave: 'Çukur ayna', convex: 'Tümsek ayna' };
defter(['Eleman', 'f', 'd<sub>c</sub> (cm)', 'd<sub>g</sub> (cm)', 'Büyütme', 'Görüntü'], () => { const O = opt(); return [AD[S.el], n1(O.f), n1(S.d), isFinite(O.dI) ? n1(O.dI) : '∞', isFinite(O.m) ? tr(Math.abs(O.m), 2) : '∞', durum(O)]; });
function kurAyar(a = {}) { D.bastan(a); W.kirli(); }
const G = gorevler([
  { m: 'İnce kenarlı mercek, f = 12 cm. Görüntü mumun <b>iki katı</b> ve <b>ters</b> olsun.', kur: { d: 30 }, bak: () => { if (S.el !== 'conv' || S.f !== 12) return 'Mercek ve odak uzaklığı aynı kalmalı.'; const O = opt(); return Math.abs(O.m + 2) < .02 || (O.m > 0 ? 'Görüntü düz. Mum odağın dışında olmalı.' : `Şu an ${tr(Math.abs(O.m), 2)} katı.`); }, neden: 'Mum 18 cm’de (F ile 2F arasında) olunca görüntü 36 cm’de ve iki kat büyük oluşur.' },
  { m: 'Aynı mercekte görüntü mumun <b>iki katı</b> ama bu kez <b>düz</b> olsun.', kur: { d: 30 }, bak: () => { if (S.el !== 'conv' || S.f !== 12) return 'Mercek ve odak uzaklığı aynı kalmalı.'; const O = opt(); return Math.abs(O.m - 2) < .02 || (O.m < 0 ? 'Görüntü ters. Mumu odağın içine al.' : `Şu an ${tr(O.m, 2)} katı.`); }, neden: 'Mum 6 cm’de olunca görüntü sanaldır, 12 cm’de ve iki kat büyüktür. Büyüteç böyle çalışır.' },
  { m: 'Öyle bir yer bul ki <b>görüntü oluşmasın</b>.', kur: { d: 30 }, bak: () => !isFinite(opt().dI) || 'Mercekten çıkan ışınlar birbirine paralel olmalı.', neden: 'Mum tam odaktayken ışınlar paralel çıkar ve hiç kesişmez.' },
  { m: 'Araçların yan aynası gibi her uzaklıkta <b>düz ve küçük</b> görüntü veren aynayı seç.', kur: { el: 'concave', d: 30 }, bak: () => S.el === 'convex' || (S.el === 'concave' ? 'Çukur aynada görüntü bazen ters, bazen büyüktür.' : 'Bir ayna seçmelisin.'), neden: 'Tümsek ayna ışınları dağıtır; görüntü hep aynanın arkasında, düz ve küçüktür.' },
  { m: 'Mum 24 cm uzakta. Çukur aynada görüntü <b>mumun üstüne</b> düşsün.', kur: { el: 'concave', d: 24, f: 8 }, bak: () => { if (S.el !== 'concave' || S.d !== 24) return 'Çukur ayna ve 24 cm kalmalı.'; return S.f === 12 || `Görüntü şu an ${n1(opt().dI)} cm’de.`; }, neden: 'Cisim merkezdeyken (2f) görüntü de merkezde, ters ve eşit boyda oluşur: 2f = 24 cm.' },
], kurAyar);
const KB = kabuk(W, { kur: kurAyar, degis: ad => { W.kirli(); if (ad === 'gorev') G.ac(); else if (ad === 'kesfet') arac.kapat(); } });
$('btn-bastan').onclick = () => { if (KB.simdi === 'gorev') G.ac(); else { const e = S.el; kurAyar({ el: e }); arac.kapat(); } };
kurAyar(); W.basla(); window.__bfyLab = { W, S, opt, advance: W.ilerlet };
