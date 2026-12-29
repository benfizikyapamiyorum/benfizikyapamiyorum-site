// BFY · Elektrik devresi (2B): devre şeması, ampermetre ve voltmetre
import { sahne, harita, izgara, grafik, kalem, arac2, R, kis, DEG } from './iki.js?v=1';
import { denetimler, bildir, dugme, veri, tablo, defter, gorevler, kabuk, tr } from './lab-ortak.js?v=1';
const $ = id => document.getElementById(id);
const D = denetimler(), S = { mod: 'single', V: 12, R1: 12, R2: 12, ka: true, yuk: true, elek: false, volt: '1', gor: 'lamba', faz: 0 }, GK = kalem($('graph')), goB = $('btn-go');
let M = null;
const Q = () => { const r = S.mod === 'single' ? S.R1 : S.mod === 'series' ? S.R1 + S.R2 : S.R1 * S.R2 / (S.R1 + S.R2), I = S.ka ? S.V / r : 0, par = S.mod === 'parallel'; const I1 = par ? (S.ka ? S.V / S.R1 : 0) : I, I2 = S.mod === 'single' ? 0 : par ? (S.ka ? S.V / S.R2 : 0) : I; return { r, I, I1, I2, V1: I1 * S.R1, V2: I2 * S.R2, P1: I1 * I1 * S.R1, P2: I2 * I2 * S.R2 }; };
D.secim('mod', v => { S.mod = v; $('g-R2').classList.toggle('gizli', v === 'single'); }); for (const k of ['V', 'R1', 'R2']) D.sayi(k, v => { S[k] = v; });
D.kutu('yuk', v => { S.yuk = v; }); D.kutu('elek', v => { S.elek = v; }); D.secim('volt', v => { S.volt = v; }); D.secim('gor', v => { S.gor = v; });
goB.onclick = () => { S.ka = !S.ka; $('aimhint').hidden = true; };
const n1 = v => tr(v, 1).replace(',0', ''), n2 = v => tr(v, 2);
const DX = 1000, DY = 600; // çizim birimi
function lamba(K, x, y, P, ad, dik) { const g = K.g, X = M.X(x), Y = M.Y(y), k = M.kx, r = 34 * k, p = 1 - Math.exp(-P / 14); if (S.gor === 'direnc') { const w = 92 * k, h = 30 * k; g.save(); g.translate(X, Y); if (dik) g.rotate(Math.PI / 2); g.fillStyle = '#fbfcf8'; g.fillRect(-w / 2, -h / 2, w, h); K.cizgi([[-w / 2, 0], ...[0, 1, 2, 3, 4, 5].map(i => [-w / 2 + w * (i + .5) / 6, i % 2 ? h * .5 : -h * .5]), [w / 2, 0]], R.ink, 3); g.restore(); return; }
  if (p > .02) { const q = g.createRadialGradient(X, Y, r * .5, X, Y, r * (1.6 + p * 1.6)); q.addColorStop(0, `rgba(255,196,60,${.75 * p})`); q.addColorStop(1, 'rgba(255,196,60,0)'); g.fillStyle = q; g.beginPath(); g.arc(X, Y, r * (1.6 + p * 1.6), 0, 7); g.fill(); }
  K.daire(X, Y, r, p > .02 ? `rgb(255,${Math.round(250 - p * 25)},${Math.round(225 - p * 110)})` : '#fff', R.ink, 3); const u = r * .7; K.cizgi([[X - u, Y - u], [X + u, Y + u]], R.ink, 2.500); K.cizgi([[X - u, Y + u], [X + u, Y - u]], R.ink, 2.500); }
function yuk(K, L, I) { if (!S.yuk || I < .001) return; const P = L.map(p => [M.X(p[0]), M.Y(p[1])]), U = P.slice(1).map((p, i) => Math.hypot(p[0] - P[i][0], p[1] - P[i][1])), top = U.reduce((a, b) => a + b, 0), ara = 30, n = Math.floor(top / ara), kay = (((S.elek ? -1 : 1) * S.faz * Math.min(I, 6) * 26) % ara + ara) % ara; for (let j = 0; j < n; j++) { let d = j * ara + kay; if (d >= top) continue; for (let i = 0; i < U.length; i++) { if (d > U[i]) { d -= U[i]; continue; } const f = d / U[i], x = P[i][0] + (P[i + 1][0] - P[i][0]) * f, y = P[i][1] + (P[i + 1][1] - P[i][1]) * f; K.daire(x, y, S.elek ? 4 : 3.500, S.elek ? R.mavi : R.altin, '#fff', 1); break; } } }
function sayac(K, x, y, harf, deger, renk) { const X = M.X(x), Y = M.Y(y), r = Math.max(17, 27 * M.kx); K.daire(X, Y, r, '#fff', renk, 3); K.yazi(harf, X, Y, { boy: r * .95, kalin: 800, renk }); if (deger) K.yazi(deger, X, Y - r - 16, { zemin: true, kalin: 700, renk }); }
function ciz(K) {
  const q = Q(); M = harita(K, { x0: 20, x1: DX, y0: 0, y1: DY, pay: [14, 14, 14, 14] }); const X = M.X, Y = M.Y, t = (L, r = R.ink, k = 3) => K.cizgi(L.map(p => [X(p[0]), Y(p[1])]), r, k), pil = [150, 300], ust = 500, alt = 110, sag = 850, par = S.mod === 'parallel', ser = S.mod === 'series', o = 620;
  t([[150, 340], [150, ust], [sag, ust], [sag, alt], [470, alt]]); t([[380, alt], [150, alt], [150, 260]]); if (par) t([[o, ust], [o, alt]]);
  const l1 = par ? [o, 305] : [sag, ser ? 390 : 305], l2 = par ? [sag, 305] : [sag, 215];
  if (par) { yuk(K, [[150, 340], [150, ust], [o, ust]], q.I); yuk(K, [[o, ust], [o, alt]], q.I1); yuk(K, [[o, ust], [sag, ust], [sag, alt], [o, alt]], q.I2); yuk(K, [[o, alt], [470, alt]], q.I); yuk(K, [[380, alt], [150, alt], [150, 260]], q.I); for (const y of [ust, alt]) K.daire(X(o), Y(y), 5, R.ink); } else { yuk(K, [[150, 340], [150, ust], [sag, ust], [sag, alt], [470, alt]], q.I); yuk(K, [[380, alt], [150, alt], [150, 260]], q.I); }
  // pil: uzun çizgi artı uç
  K.g.fillStyle = '#fbfcf8'; K.g.fillRect(X(pil[0]) - 50 * M.kx, Y(322), 100 * M.kx, 44 * M.ky); t([[150, 260], [150, 285]]); t([[150, 315], [150, 340]]); t([[105, 315], [195, 315]], R.ink, 3.500); t([[126, 285], [174, 285]], R.ink, 7); K.yazi('+', X(205), Y(338), { boy: 18, kalin: 800, renk: R.kirmizi }); K.yazi('−', X(205), Y(262), { boy: 18, kalin: 800, renk: R.mavi }); K.yazi(n1(S.V) + ' V', X(150) - 50 * M.kx - 5, Y(300), { hiza: 'right', boy: 15, kalin: 800 });
  // anahtar
  const a = S.ka ? [470, alt] : [456, alt + 62]; K.daire(X(380), Y(alt), 5, '#fff', R.ink, 2.500); K.daire(X(470), Y(alt), 5, '#fff', R.ink, 2.500); t([[384, alt + 2], a], R.ink, 4); K.yazi(S.ka ? 'anahtar kapalı' : 'anahtar açık', X(425), Y(alt) + 26, { boy: 12, renk: R.sonuk });
  lamba(K, l1[0], l1[1], q.P1, 'R₁', true); if (S.mod !== 'single') lamba(K, l2[0], l2[1], q.P2, 'R₂', true);
  const et = (p, n, r, P, sx) => { K.yazi(`R_${n}  ${n1(r)} Ω`, X(p[0] + sx), Y(p[1]) - 9, { hiza: sx > 0 ? 'left' : 'right', kalin: 700 }); K.yazi(`${n1(P)} W`, X(p[0] + sx), Y(p[1]) + 9, { hiza: sx > 0 ? 'left' : 'right', renk: R.sonuk, boy: 12 }); }; et(l1, 1, S.R1, q.P1, 50); if (S.mod !== 'single') et(l2, 2, S.R2, q.P2, 50);
  // ampermetre ana kolda, voltmetre seçilen elemana paralel
  sayac(K, 390, ust, 'A', n2(q.I) + ' A', R.kirmizi); if (par) { sayac(K, o, 420, 'A', '', R.kirmizi); K.yazi(n2(q.I1) + ' A', X(o) + 66, Y(420), { zemin: true, renk: R.kirmizi, kalin: 700 }); sayac(K, sag, 420, 'A', '', R.kirmizi); K.yazi(n2(q.I2) + ' A', X(sag) + 58, Y(420), { zemin: true, renk: R.kirmizi, kalin: 700 }); }
  const hv = S.volt === 'k' ? [[150, 300], S.V, 270] : S.volt === '2' && S.mod !== 'single' ? [l2, q.V2, l2[0] - 110] : [l1, q.V1, l1[0] - 110], [vp, vv, vx] = hv, yb = 64; t([[vp[0], vp[1] + yb], [vx, vp[1] + yb], [vx, vp[1] - yb], [vp[0], vp[1] - yb]], R.mavi, 2); sayac(K, vx, vp[1], 'V', '', R.mavi); K.yazi(n2(vv) + ' V', X(vx) + (S.volt === 'k' ? 52 : -52), Y(vp[1]), { zemin: true, renk: R.mavi, kalin: 700 });
  if (S.yuk && q.I > .001) K.yazi(S.elek ? 'elektronlar' : 'akımın yönü', X(390) + 36, Y(ust) - 18, { hiza: 'left', boy: 12, renk: S.elek ? R.mavi : '#a8740c' });
  veri([['Eşdeğer direnç', n1(q.r) + ' Ω'], ['Ana akım', n2(q.I) + ' A'], ['Toplam güç', n1(q.I * S.V * (S.ka ? 1 : 0)) + ' W']]);
  if (KB.simdi === 'olc') tablo($('vals'), [['R<sub>1</sub>: gerilim', n2(q.V1) + ' V'], ['R<sub>1</sub>: akım', n2(q.I1) + ' A'], ...(S.mod === 'single' ? [] : [['R<sub>2</sub>: gerilim', n2(q.V2) + ' V'], ['R<sub>2</sub>: akım', n2(q.I2) + ' A']]), ['Eşdeğer direnç', n2(q.r) + ' Ω'], ['V / I', q.I ? n2(S.V / q.I) + ' Ω' : 'akım yok']]);
  dugme(goB, 'guc', S.ka ? 'Anahtarı aç' : 'Anahtarı kapat');
  if (GK.boyut()) { const im = 24 / Math.min(q.r, 24); grafik(GK, [0, 0, GK.w, GK.h], { x: [0, 24, 'V (V)'], y: [0, Math.max(1, im) * 1.1, 'I (A)'], seri: [{ n: [[0, 0], [24, 24 / q.r]], renk: R.kirmizi }], noktalar: [[S.V, q.I, S.ka ? R.kirmizi : R.gri]] }); }
}
const W = sahne({ ciz, adim(dt) { if (!S.yuk || !S.ka || !S.V || matchMedia('(prefers-reduced-motion:reduce)').matches) return false; S.faz += dt; return true; }, tut: [{ r: 1, ic: (x, y) => M && Math.abs(x - M.X(425)) < 70 * M.kx + 8 && Math.abs(y - M.Y(130)) < 60 * M.ky, yer: () => M && [M.X(425), M.Y(110)], tasi() { }, bitir() { S.ka = !S.ka; } }] });
defter(['Bağlantı', 'V', 'R₁', 'R₂', 'R<sub>eş</sub> (Ω)', 'I (A)'], () => { const q = Q(); return [{ single: 'tek', series: 'seri', parallel: 'paralel' }[S.mod], n1(S.V), n1(S.R1), S.mod === 'single' ? '' : n1(S.R2), n1(q.r), n2(q.I)]; });
function kurAyar({ acik, ...a } = {}) { D.bastan(a); S.ka = !acik; W.kirli(); }
const es = (a, b) => Math.abs(a - b) < .006;
const G = gorevler([
  { m: 'Tek ampulden <b>1,5 A</b> geçsin. Direnç 12 Ω.', kur: {}, bak: () => { if (S.mod !== 'single' || S.R1 !== 12) return 'Tek ampul ve 12 Ω kalmalı.'; return es(Q().I, 1.5) || `Şu an ${n2(Q().I)} A.`; }, neden: 'V = I · R = 1,5 · 12 = 18 V.' },
  { m: 'İki ampulü bağla; biri sönünce <b>öteki yanmaya devam etsin</b>. Hangi bağlantı?', kur: { mod: 'series' }, bak: () => S.mod === 'parallel' || (S.mod === 'series' ? 'Seri bağlıda akımın tek yolu vardır; biri kopunca devre açılır.' : 'İki ampul olmalı.'), neden: 'Paralel bağlıda her kolun kendi yolu vardır. Evdeki lambalar böyle bağlanır.' },
  { m: 'Seri bağlı iki dirençten <b>R₁’in gerilimi 9 V</b>, R₂’ninki 3 V olsun. Kaynak 12 V.', kur: { mod: 'series', R1: 12, R2: 12 }, bak: () => { if (S.mod !== 'series' || S.V !== 12) return 'Seri bağlantı ve 12 V kalmalı.'; const q = Q(); return Math.abs(q.V1 - 9) < .02 || `R₁’in gerilimi ${n2(q.V1)} V.`; }, neden: 'Seride akım aynıdır, gerilim dirençle orantılı paylaşılır: R₁, R₂’nin 3 katı olmalı.' },
  { m: 'Paralel bağlı iki direncin eşdeğeri <b>4 Ω</b> olsun. R₁ = 12 Ω.', kur: { mod: 'parallel', R1: 12, R2: 12 }, bak: () => { if (S.mod !== 'parallel' || S.R1 !== 12) return 'Paralel bağlantı ve R₁ = 12 Ω kalmalı.'; return es(Q().r, 4) || `Eşdeğer direnç ${n2(Q().r)} Ω.`; }, neden: '1/4 = 1/12 + 1/6, R₂ = 6 Ω.' },
  { m: 'Tek ampulün gücünü <b>dört katına</b> çıkar. Direnç 12 Ω, başlangıç 6 V.', kur: { V: 6 }, bak: () => { if (S.mod !== 'single' || S.R1 !== 12) return 'Tek ampul ve 12 Ω kalmalı.'; return Math.abs(Q().P1 - 12) < .05 || `Güç 3 W idi, şu an ${n1(Q().P1)} W.`; }, neden: 'P = V² / R. Gerilim iki katına çıkınca akım da iki katına çıkar, güç dört katına.' },
], kurAyar);
const KB = kabuk(W, { kur: kurAyar, degis: ad => { W.kirli(); if (ad === 'gorev') G.ac(); } });
$('btn-bastan').onclick = () => KB.simdi === 'gorev' ? G.ac() : kurAyar();
kurAyar(); W.basla(); window.__bfyLab = { W, S, Q, advance: W.ilerlet };
window.BFYGrowthLab = { prepare() { KB.ac('kesfet'); kurAyar(); }, read() { return { mode: S.mod, closed: S.ka, V: S.V, R: S.mod !== 'single' && S.R1 !== S.R2 ? NaN : S.R1, I: Q().I }; } };
