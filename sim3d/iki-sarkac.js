// BFY · Basit sarkaç (2B): enerji çubukları ve zaman grafiği
import { sahne, harita, izgara, grafik, kalem, arac2, R, kis, DEG } from './iki.js?v=1';
import { denetimler, bildir, dugme, veri, tablo, defter, gorevler, kabuk, tr } from './lab-ortak.js?v=1';
const $ = id => document.getElementById(id);
const D = denetimler(), FZ = window.BFYPhysics, S = { L: 1, th0: 30, m: 1, g: 9.8, b: 0, th: 0, w: 0, t: 0, run: false, hiz: 1, cubuk: true, hizok: true, kuv: false, yay: true, gk: 'enerji' }, goB = $('btn-go'), GK = kalem($('graph')), KAY = [];
let M = null, P = { x: 0, y: 0 }, adimla = 0;
const sifirla = () => { S.th = S.th0 * DEG; S.w = 0; S.t = 0; S.run = false; KAY.length = 0; kaydet(); };
const E0 = () => S.m * S.g * S.L * (1 - Math.cos(S.th0 * DEG)), h = () => S.L * (1 - Math.cos(S.th)), v = () => S.L * S.w, KE = () => .5 * S.m * v() ** 2, PE = () => S.m * S.g * h(), T = () => FZ.period(S.L, S.g, Math.abs(S.th0) * DEG);
const kaydet = () => KAY.push({ t: S.t, th: S.th / DEG, v: v(), ke: KE(), pe: PE() });
D.sayi('L', n => { S.L = n / 100; sifirla(); }); D.sayi('th0', n => { S.th0 = n; sifirla(); }); D.sayi('m', n => { S.m = n; sifirla(); }); D.sayi('b', n => { S.b = n; sifirla(); });
D.secim('yer', n => { S.g = +n; sifirla(); });
for (const k of ['cubuk', 'hizok', 'kuv', 'yay']) D.kutu(k, n => { S[k] = n; });
D.secim('gk', n => { S.gk = n; }); D.secim('hiz', n => { S.hiz = +n; });
goB.onclick = () => { S.run = !S.run; $('aimhint').hidden = true; };
const ilerle = d => { let n = Math.max(1, Math.ceil(d / .004)), q = d / n; while (n--) { const r = FZ.pendulum(S.th, S.w, q, S.g, S.L, S.b); S.th = r.theta; S.w = r.omega; S.t += q; if (S.t - KAY[KAY.length - 1].t >= .025) { kaydet(); if (KAY.length > 1200) KAY.shift(); } } };
$('btn-adim').onclick = () => { S.run = false; ilerle(.05); adimla = .05; };
const n2 = n => tr(n, 2).replace('-', '−');
function ciz(K) {
  const genis = S.cubuk ? Math.min(170, K.w * .3) : 0; M = harita(K, { x0: -1.02, x1: 1.02, y0: -1.12, y1: .06, pay: [20, 30, 20 + genis, 26] });
  const X = M.X, Y = M.Y, px = X(0), py = Y(0), bx = X(S.L * Math.sin(S.th)), by = Y(-S.L * Math.cos(S.th)), r = 9 + 7 * Math.cbrt(S.m); P = { x: S.L * Math.sin(S.th), y: -S.L * Math.cos(S.th) };
  K.g.fillStyle = '#cfd9d2'; K.g.fillRect(px - 90, py - 14, 180, 14); for (let i = -90; i < 90; i += 12) K.cizgi([[px + i, py - 14], [px + i + 9, py - 23]], R.gri, 1.5); K.cizgi([[px - 90, py], [px + 90, py]], R.ink, 2.500);
  K.cizgi([[px, py], [px, Y(-S.L) + 20]], R.gri, 1.200, [5, 5]);
  if (S.yay) { const a = Math.max(Math.abs(S.th0) * DEG, .01); K.g.save(); K.g.setLineDash([3, 6]); K.yay(px, py, S.L * M.kx, Math.PI / 2 - a, Math.PI / 2 + a, '#d9452f88', 2); K.g.restore(); const yh = Y(-S.L * Math.cos(S.th0 * DEG)); K.cizgi([[X(-1), yh], [X(1), yh]], '#2d6fd255', 1.500, [6, 5]); K.cizgi([[X(-1), Y(-S.L)], [X(1), Y(-S.L)]], '#b9c6bd', 1.500); if (h() > .004) { const qx = X(-.92); K.ok(qx, Y(-S.L), qx, by, R.mavi, 2.500); K.yazi(`h = ${tr(h() * 100, 1)} cm`, qx + 46, (Y(-S.L) + by) / 2, { zemin: true, renk: R.mavi }); } }
  if (Math.abs(S.th) > .03) { K.yay(px, py, 46, Math.PI / 2, Math.PI / 2 - S.th, R.ink); K.yazi(tr(Math.abs(S.th) / DEG, 0) + '°', px + Math.sin(S.th / 2) * 64, py + Math.cos(S.th / 2) * 64); }
  K.cizgi([[px, py], [bx, by]], R.yazi, 2); K.daire(px, py, 4, R.ink);
  if (S.kuv) { const k = 60 / (S.m * S.g), mg = S.m * S.g, Tg = mg * Math.cos(S.th) + S.m * v() ** 2 / S.L; K.ok(bx, by, bx, by + mg * k, R.kirmizi, 4); K.yazi('mg', bx + 18, by + mg * k); const q = Tg * k; K.ok(bx, by, bx - Math.sin(S.th) * q, by - Math.cos(S.th) * q, R.yesil, 4); K.yazi('T', bx - Math.sin(S.th) * q + 15, by - Math.cos(S.th) * q); }
  if (S.hizok && Math.abs(v()) > .03) { const q = v() * 42, ex = bx + Math.cos(S.th) * q, ey = by - Math.sin(S.th) * q; K.ok(bx, by, ex, ey, R.altin, 4.500); K.yazi(`v = ${tr(Math.abs(v()), 2)} m/s`, ex + Math.sign(q) * 34, ey - 24, { zemin: true }); }
  K.top(bx, by, r, '#d99a16');
  if (S.cubuk) { const e = E0() || 1, B = [['Kinetik', KE(), R.kirmizi], ['Potansiyel', PE(), R.mavi], ...(S.b ? [['Isı', Math.max(0, e - KE() - PE()), R.gri]] : [])], w = genis / B.length, x0 = K.w - genis - 12, H = K.h * .56, dip = K.h - 66; B.forEach(([ad, q, renk], i) => { const x = x0 + i * w + w * .18, en = w * .64; K.kutu(x, dip - H, en, H, 4, '#eef3ec'); const y = H * kis(q / e, 0, 1); if (y > 1) K.kutu(x, dip - y, en, y, Math.min(4, y / 2), renk); K.yazi(ad, x + en / 2, dip + 14, { boy: 11 }); K.yazi(tr(q, 2) + ' J', x + en / 2, dip + 30, { boy: 11, renk: R.sonuk }); }); }
  veri([['Süre', tr(S.t, 2) + ' s'], ['Açı', tr(S.th / DEG, 0).replace('-', '−') + '°'], ['Periyot', tr(T(), 2) + ' s']]);
  if (KB.simdi === 'olc') tablo($('vals'), [['Periyot', tr(T(), 3) + ' s'], ['Frekans', tr(1 / T(), 2) + ' Hz'], ['En büyük yükseklik', tr(S.L * (1 - Math.cos(S.th0 * DEG)) * 100, 1) + ' cm'], ['En büyük hız', tr(Math.sqrt(2 * S.g * S.L * (1 - Math.cos(S.th0 * DEG))), 2) + ' m/s'], ['Toplam enerji', tr(E0(), 2) + ' J'], ['Şu anki mekanik enerji', tr(KE() + PE(), 2) + ' J']]);
  dugme(goB, S.run ? 'dur' : 'oynat', S.run ? 'Durdur' : S.t ? 'Devam' : 'Bırak');
  if (GK.boyut()) { const s = Math.max(6, S.t), t0 = s - 6, N = KAY.filter(q => q.t >= t0 - .05), e = E0() * 1.1 || 1, vm = Math.sqrt(2 * S.g * S.L * (1 - Math.cos(S.th0 * DEG))) * 1.15 || 1, B = [0, 0, GK.w, GK.h], x = [t0, s, 't (s)'];
    if (S.gk === 'enerji') grafik(GK, B, { x, y: [0, e, 'E (J)'], seri: [{ n: N.map(q => [q.t, q.ke + q.pe]), renk: R.ink }, { n: N.map(q => [q.t, q.ke]), renk: R.kirmizi }, { n: N.map(q => [q.t, q.pe]), renk: R.mavi }] }); else if (S.gk === 'aci') grafik(GK, B, { x, y: [-S.th0 * 1.15 || -1, S.th0 * 1.15 || 1, 'açı (°)'], seri: [{ n: N.map(q => [q.t, q.th]), renk: R.mor }] }); else grafik(GK, B, { x, y: [-vm, vm, 'v (m/s)'], seri: [{ n: N.map(q => [q.t, q.v]), renk: R.altin }] }); }
}
const W = sahne({ ciz, adim(dt) { const q = S.run ? dt * S.hiz : 0; if (q) ilerle(q); arac.kare(q || adimla); adimla = 0; return q > 0; }, tut: [{ r: 24, yer: () => M && [M.X(P.x), M.Y(P.y)], tasi(px, py) { const a = Math.atan2(px - M.X(0), py - M.Y(0)) / DEG; D.ayarla({ th0: kis(Math.round(Math.abs(a)), 0, 85) }); if (a < 0) S.th = -S.th; } }] });
const arac = arac2(D, () => M, { birim: 'cm', kat: 100, ilk: { serit: [{ x: 0, y: 0 }, { x: 0, y: -.5 }] }, noktalar: () => [{ x: 0, y: 0 }, P, { x: 0, y: -S.L }] });
const YER = { 9.8: 'Dünya', 1.6: 'Ay', 3.7: 'Mars', 24.8: 'Jüpiter' };
defter(['L (cm)', 'Açı', 'm (kg)', 'Yer', 'T (s)', 'En büyük hız (m/s)'], () => [tr(S.L * 100, 0), tr(S.th0, 0) + '°', tr(S.m, 1), YER[S.g], tr(T(), 2), n2(Math.sqrt(2 * S.g * S.L * (1 - Math.cos(S.th0 * DEG))))]);
function kurAyar(a = {}) { const { git, ...k } = a; D.bastan(k); sifirla(); if (git) S.run = true; W.kirli(); }
const G = gorevler([
  { m: 'Periyodu <b>1 saniye</b> olan bir sarkaç yap. Dünya’dasın, açı 10°.', kur: { th0: 10, L: 100 }, bak: () => { if (S.g !== 9.8 || S.th0 !== 10) return 'Dünya ve 10° kalmalı.'; return Math.abs(T() - 1) < .025 || `Şu an ${tr(T(), 2)} s.`; }, neden: '1 m’lik sarkacın periyodu 2 s’dir. Yarısı için ip dörtte birine, 25 cm’ye inmeli.' },
  { m: 'Kinetik ve potansiyel enerji <b>eşit</b> olduğu anda sarkacı durdur.', kur: { th0: 40, git: true }, bak: () => { if (S.run) return 'Önce durdur, sonra kontrol et.'; const e = E0(); return Math.abs(KE() - PE()) < e * .1 || `Kinetik enerji toplamın %${tr(KE() / e * 100, 0)} kadarı.`; }, neden: 'Bu anda yükseklik, bırakıldığı yüksekliğin yarısıdır. “Adım” düğmesiyle ince ayar yapabilirsin.' },
  { m: 'Kütleyi değiştir ve bak: periyot değişiyor mu? Periyodu değiştirmeden enerjiyi <b>iki katına</b> çıkar.', kur: { m: 1, th0: 20 }, bak: () => { if (S.L !== 1 || S.g !== 9.8 || S.th0 !== 20) return 'İp, açı ve gezegen aynı kalmalı.'; return S.m === 2 || `Kütle ${tr(S.m, 1)} kg.`; }, neden: 'Enerji kütleyle doğru orantılı, periyot kütleden bağımsızdır.' },
  { m: 'Sarkaç 10 saniye içinde enerjisinin <b>çoğunu ısıya</b> çevirsin.', kur: { b: 0, th0: 40 }, bak: () => { if (!S.b) return 'Sürtünme yokken mekanik enerji azalmaz.'; if (S.t < 1) return 'Şimdi bırak ve bekle.'; const e = (KE() + PE()) / E0(); return e < .5 || `Mekanik enerjinin %${tr(e * 100, 0)} kadarı duruyor.`; }, neden: 'Kaybolan mekanik enerji ısıya dönüşür; üç çubuğun toplamı hep aynıdır.' },
  { m: 'Bilyenin en alttaki hızı <b>2 m/s</b> olsun. İp 80 cm.', kur: { L: 80, th0: 20 }, bak: () => { if (S.L !== .8 || S.g !== 9.8) return 'İp 80 cm ve Dünya kalmalı.'; const q = Math.sqrt(2 * S.g * S.L * (1 - Math.cos(S.th0 * DEG))); return Math.abs(q - 2) < .05 || `Bu açıyla ${tr(q, 2)} m/s olur.`; }, neden: 'v² = 2gh’den h yaklaşık 20 cm çıkar. 80 cm’lik ipte bu 42° demektir.' },
], kurAyar);
const KB = kabuk(W, { kur: kurAyar, degis: ad => { W.kirli(); if (ad === 'gorev') G.ac(); else if (ad === 'kesfet') arac.kapat(); } });
$('btn-bastan').onclick = () => { if (KB.simdi === 'gorev') G.ac(); else { kurAyar(); arac.kapat(); } };
kurAyar(); W.basla(); window.__bfyLab = { W, S, T, KE, PE, E0, advance: W.ilerlet };
