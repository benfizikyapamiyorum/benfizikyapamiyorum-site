// BFY · İpte dalga (2B): iki dalganın toplamı ve bir noktanın titreşimi
import { sahne, harita, izgara, grafik, kalem, arac2, R, kis, DEG } from './iki.js?v=1';
import { denetimler, bildir, dugme, veri, tablo, defter, gorevler, kabuk, tr } from './lab-ortak.js?v=1';
const $ = id => document.getElementById(id);
const D = denetimler(), S = { A1: 1, L1: 3, f1: .5, y1: 1, iki: false, A2: 1, L2: 3, f2: .5, y2: -1, t: 0, run: true, hiz: 1, bil: true, et: true, px: 2 }, goB = $('btn-go'), GK = kalem($('graph')), EN = 12, PI2 = Math.PI * 2;
let M = null, adimla = 0;
const y1 = (x, t) => S.A1 * Math.sin(PI2 * (x / S.L1 - S.y1 * S.f1 * t)), y2 = (x, t) => S.iki ? S.A2 * Math.sin(PI2 * (x / S.L2 - S.y2 * S.f2 * t)) : 0, Yt = (x, t) => y1(x, t) + y2(x, t);
for (const k of ['A1', 'L1', 'f1', 'A2', 'L2', 'f2']) D.sayi(k, v => { S[k] = v; });
D.secim('y1', v => { S.y1 = +v; }); D.secim('y2', v => { S.y2 = +v; });
D.kutu('iki', v => { S.iki = v; $('g-2').classList.toggle('gizli', !v); });
for (const k of ['bil', 'et']) D.kutu(k, v => { S[k] = v; });
D.secim('hiz', v => { S.hiz = +v; });
goB.onclick = () => { S.run = !S.run; }; $('btn-adim').onclick = () => { S.run = false; S.t += .05; adimla = .05; };
const duran = () => S.iki && S.L1 === S.L2 && S.f1 === S.f2 && S.y1 !== S.y2 && S.A1 === S.A2;
function ciz(K) {
  const um = S.iki ? Math.max(2.4, S.A1 + S.A2 + .5) : 2.4; M = harita(K, { x0: 0, x1: EN, y0: -um, y1: um, pay: [44, 40, 24, 34], esit: false });
  izgara(K, M, { adim: 1, tam: false, x: 'x (m)', y: 'y (m)' });
  const N = f => { const L = []; for (let i = 0; i <= 300; i++) { const x = EN * i / 300; L.push([M.X(x), M.Y(f(x))]); } return L; };
  if (S.iki && S.bil) { K.cizgi(N(x => y1(x, S.t)), '#d9452f88', 1.800); K.cizgi(N(x => y2(x, S.t)), '#2d6fd288', 1.800); }
  K.cizgi(N(x => Yt(x, S.t)), S.iki ? R.ink : R.kirmizi, 4);
  if (duran() && S.et) for (let i = 0; i * S.L1 / 2 <= EN; i++) { const q = i * S.L1 / 2; K.daire(M.X(q), M.Y(0), 5, '#fff', R.ink, 2); }
  if (S.et && !S.iki) { // tepe ve bir dalga boyu
    const faz = ((S.y1 * S.f1 * S.t + .25) % 1 + 1) % 1; let xt = faz * S.L1; if (xt < .25) xt += S.L1; if (xt + S.L1 <= EN) { const y = M.Y(S.A1) - 16; K.cizgi([[M.X(xt), y - 6], [M.X(xt), y + 8]], R.mavi, 1.500); K.cizgi([[M.X(xt + S.L1), y - 6], [M.X(xt + S.L1), y + 8]], R.mavi, 1.500); K.ok(M.X(xt + S.L1 / 2), y, M.X(xt + S.L1), y, R.mavi, 2); K.ok(M.X(xt + S.L1 / 2), y, M.X(xt), y, R.mavi, 2); K.yazi(`λ = ${tr(S.L1, 1)} m`, M.X(xt + S.L1 / 2), y - 15, { zemin: true, renk: R.mavi }); }
    K.ok(M.X(xt), M.Y(0), M.X(xt), M.Y(S.A1) + 3, R.yesil, 2.500); K.yazi(`A = ${tr(S.A1, 1)} m`, M.X(xt) + 40, M.Y(S.A1 / 2), { zemin: true, renk: R.yesil });
  }
  const sx = M.X(S.px), sy = M.Y(Yt(S.px, S.t)); K.cizgi([[sx, M.ust], [sx, M.dip]], R.altin, 1.500, [5, 5]); K.daire(sx, sy, 8, R.altin, '#fff', 2.500); K.tutamac(sx, M.dip - 4, R.altin);
  const v = S.L1 * S.f1; veri([['Dalganın hızı', tr(v, 2) + ' m/s'], ['Periyot', tr(1 / S.f1, 2) + ' s'], ['Sarı nokta', tr(Yt(S.px, S.t), 2).replace('-', '−') + ' m']]);
  if (KB.simdi === 'olc') tablo($('vals'), [['1. dalganın hızı, λ · f', tr(v, 2) + ' m/s'], ['1. dalganın periyodu', tr(1 / S.f1, 2) + ' s'], ...(S.iki ? [['2. dalganın hızı', tr(S.L2 * S.f2, 2) + ' m/s'], ['2. dalganın periyodu', tr(1 / S.f2, 2) + ' s']] : []), ['Noktanın yeri', tr(S.px, 1) + ' m'], ...(duran() ? [['Düğümler arası', tr(S.L1 / 2, 1) + ' m']] : [])]);
  dugme(goB, S.run ? 'dur' : 'oynat', S.run ? 'Durdur' : 'Devam');
  if (GK.boyut()) { const s = Math.max(6, S.t), t0 = s - 6, n = []; for (let i = 0; i <= 240; i++) { const q = t0 + (Math.min(S.t, s) - t0) * i / 240; n.push([q, Yt(S.px, q)]); } grafik(GK, [0, 0, GK.w, GK.h], { x: [t0, s, 't (s)'], y: [-um, um, 'y (m)'], seri: [{ n, renk: R.altin }], noktalar: [[S.t, Yt(S.px, S.t), R.altin]] }); }
}
const W = sahne({ ciz, adim(dt) { const q = S.run ? dt * S.hiz : 0; S.t += q; arac.kare(q || adimla); adimla = 0; return q > 0; }, tut: [{ r: 40, ic: (x, y) => M && Math.abs(x - M.X(S.px)) < 18 && y > M.ust - 10, yer: () => M && [M.X(S.px), M.dip], tasi(px) { S.px = kis(Math.round(M.x(px) * 10) / 10, 0, EN); } }] });
const arac = arac2(D, () => M, { ilk: { serit: [{ x: 1, y: 0 }, { x: 4, y: 0 }] } });
defter(['A (m)', 'λ (m)', 'f (Hz)', 'T (s)', 'v (m/s)', 'İkinci dalga'], () => [tr(S.A1, 1), tr(S.L1, 1), tr(S.f1, 2), tr(1 / S.f1, 2), tr(S.L1 * S.f1, 2), !S.iki ? 'yok' : duran() ? 'duran dalga' : 'var']);
function kurAyar(a = {}) { const { px = 2, ...k } = a; S.t = 0; S.px = px; S.run = true; D.bastan(k); W.kirli(); }
const G = gorevler([
  { m: 'Dalga boyu 2 m. Dalganın hızı <b>3 m/s</b> olsun.', kur: { L1: 2, f1: .5 }, bak: () => { if (S.L1 !== 2) return 'Dalga boyu 2 m kalmalı.'; return Math.abs(S.f1 - 1.5) < .001 || `Hız şu an ${tr(S.L1 * S.f1, 2)} m/s.`; }, neden: 'v = λ · f, 3 = 2 · 1,5.' },
  { m: 'İpteki her nokta bir titreşimini <b>4 saniyede</b> tamamlasın.', kur: { f1: 1 }, bak: () => Math.abs(S.f1 - .25) < .001 || `Periyot şu an ${tr(1 / S.f1, 2)} s.`, neden: 'f = 1 / T = 1 / 4 = 0,25 Hz.' },
  { m: 'İki dalga aynı yöne gidiyor. İpin en büyük yüksekliği <b>3 m</b> olsun. Birinci dalga aynı kalsın.', kur: { iki: true, A1: 1, A2: 1, y2: '1' }, bak: () => { if (!S.iki || S.A1 !== 1 || S.y1 !== S.y2 || S.L1 !== S.L2 || S.f1 !== S.f2) return 'Birinci dalga ve yönler aynı kalmalı, dalga boyları eşit olmalı.'; return S.A2 === 2 || `Tepe şu an ${tr(S.A1 + S.A2, 1)} m.`; }, neden: 'Tepeler üst üste gelince yükseklikler toplanır: 1 + 2 = 3 m.' },
  { m: '<b>Duran dalga</b> oluştur: bazı noktalar hiç kıpırdamasın.', kur: { iki: true, L2: 2, y2: '1' }, bak: () => { if (!S.iki) return 'İkinci dalga açık olmalı.'; if (S.y1 === S.y2) return 'Dalgalar aynı yöne gidiyor.'; if (S.L1 !== S.L2) return 'Dalga boyları farklı.'; if (S.f1 !== S.f2) return 'Frekanslar farklı.'; return S.A1 === S.A2 || 'Genlikler farklı olunca düğümler tam durmaz.'; }, neden: 'Aynı dalga zıt yönde ilerleyince toplamları duran dalga olur. Düğümler yarım dalga boyu aralıklıdır.' },
  { m: 'Duran dalgada düğümler arası <b>2 m</b> olsun.', kur: { iki: true, L1: 3, L2: 3 }, bak: () => { if (!duran()) return 'İki dalga aynı kalmalı, zıt yönde ilerlemeli.'; return S.L1 === 4 || `Düğümler arası şu an ${tr(S.L1 / 2, 1)} m.`; }, neden: 'Düğümler arası uzaklık λ / 2’dir, λ = 4 m olmalı.' },
], kurAyar);
const KB = kabuk(W, { kur: kurAyar, degis: ad => { W.kirli(); if (ad === 'gorev') G.ac(); else if (ad === 'kesfet') arac.kapat(); } });
$('btn-bastan').onclick = () => { if (KB.simdi === 'gorev') G.ac(); else { kurAyar(); arac.kapat(); } };
kurAyar(); W.basla(); window.__bfyLab = { W, S, Yt, duran, advance: W.ilerlet };
