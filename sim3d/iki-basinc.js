// BFY · Kaldırma kuvveti (2B): kuvvet, cismin altındaki ve üstündeki basınç farkından gelir
import { sahne, harita, izgara, grafik, kalem, arac2, R, kis, DEG } from './iki.js?v=1';
import { denetimler, bildir, dugme, veri, tablo, defter, gorevler, kabuk, tr } from './lab-ortak.js?v=1';
const $ = id => document.getElementById(id);
const D = denetimler(), S = { ro: 600, a: 20, rs: 1000, g: 9.8, tut: true, kuv: true, bas: true, deg: true, y: -.12, v: 0, el: false }, goB = $('btn-go'), H = .8, GEN = .8; // y: cismin alt yüzü (0 = su yüzeyi), metre
let M = null, dinlen = 0;
const A = () => S.a / 100, batan = () => kis(-S.y, 0, A()), Vb = () => A() ** 2 * batan(), Fk = () => S.rs * S.g * Vb(), Gg = () => S.ro * S.g * A() ** 3, P = d => S.rs * S.g * Math.max(0, d);
const denge = () => S.ro <= S.rs ? -A() * S.ro / S.rs : -H;
for (const k of ['ro', 'rs']) D.sayi(k, v => { S[k] = v; }); D.sayi('a', v => { S.a = v; S.y = Math.max(S.y, -H); });
D.secim('cisim', v => D.ayarla({ ro: +v })); D.secim('sivi', v => D.ayarla({ rs: +v })); D.secim('yer', v => { S.g = +v; });
for (const k of ['kuv', 'bas', 'deg']) D.kutu(k, v => { S[k] = v; });
D.sayi('der', v => { S.tut = true; S.y = -v / 100; S.v = 0; });
goB.onclick = () => { if (S.tut) { S.tut = false; S.v = 0; dinlen = 0; } else { S.tut = true; S.v = 0; } $('aimhint').hidden = true; };
const n1 = v => tr(v, 1).replace('-', '−');
function ciz(K) {
  const g = K.g; M = harita(K, { x0: -.62, x1: .62, y0: -H - .05, y1: .36, pay: [10, 20, 10, 24] }); const X = M.X, Y = M.Y, a = A(), k = M.kx, su = { 920: '#efe3ad', 1000: '#cfe6f3', 1030: '#c3e2e6', 1200: '#c9dbe9' }, renk = su[S.rs] || (S.rs < 960 ? '#efe3ad' : '#cfe0ec');
  const sg = g.createLinearGradient(0, Y(0), 0, Y(-H)); sg.addColorStop(0, renk); sg.addColorStop(1, S.rs < 960 ? '#dfcd80' : '#9cc3dc'); g.fillStyle = sg; g.fillRect(X(-GEN / 2), Y(0), GEN * k, H * k); K.cizgi([[X(-GEN / 2), Y(0)], [X(GEN / 2), Y(0)]], '#5f9fc4', 2);
  K.cizgi([[X(-GEN / 2), Y(.14)], [X(-GEN / 2), Y(-H)], [X(GEN / 2), Y(-H)], [X(GEN / 2), Y(.14)]], R.ink, 5);
  for (let d = 0; d <= 80; d += 10) { const y = Y(-d / 100), x = X(-GEN / 2); K.cizgi([[x, y], [x - (d % 20 ? 7 : 12), y]], R.yazi, 1.500); if (d % 20 === 0) K.yazi(d + (d ? '' : ' cm'), x - 17, y, { hiza: 'right', boy: 11, renk: R.sonuk, kalin: 500 }); }
  const x = X(-a / 2), y = Y(S.y + a), e = a * k, renkC = S.ro < 400 ? '#d9b98a' : S.ro < 850 ? '#c08a4e' : S.ro < 1000 ? '#bfe0ee' : S.ro < 1500 ? '#a8795a' : '#aab6bd';
  K.kutu(x, y, e, e, 3, renkC, R.yazi, 1.5); if (S.ro >= 400 && S.ro < 850) for (let i = 1; i < 5; i++) K.cizgi([[x + 4, y + e * i / 5], [x + e * .4, y + e * i / 5 - 3], [x + e - 4, y + e * i / 5]], '#7a4f2455', 1.200);
  if (S.y < 0) { g.fillStyle = renk + '66'; const yu = Math.max(Y(0), y); g.fillRect(x, yu, e, y + e - yu); }
  if (S.bas) { const u = 1 / (1200 * 9.8 * .8) * .16 * k * (9.8 / S.g), alt = P(-S.y), ust = P(-S.y - a); for (let i = 0; i < 5; i++) { const px = x + e * (i + .5) / 5; if (alt > 20) K.ok(px, y + e + 4 + alt * u, px, y + e + 2, R.mavi, 2.500); if (ust > 20) K.ok(px, y - 4 - ust * u, px, y - 2, R.mavi, 2.500); } for (let i = 0; i < 4; i++) { const d = -S.y - a * (i + .5) / 4; if (d <= 0) continue; const q = P(d) * u, py = Y(-d); if (q > 3) { K.ok(x - 3 - q, py, x - 2, py, '#7fa9e0', 2); K.ok(x + e + 3 + q, py, x + e + 2, py, '#7fa9e0', 2); } }
    if (S.deg && alt > 20) { K.yazi(`alt ${tr(alt / 1000, 2)} kPa`, x + e + 62, y + e + 12, { zemin: true, renk: R.mavi, boy: 12 }); if (ust > 20) K.yazi(`üst ${tr(ust / 1000, 2)} kPa`, x + e + 62, y - 12, { zemin: true, renk: R.mavi, boy: 12 }); } }
  if (S.kuv) { const m = Math.max(Gg(), S.rs * S.g * a ** 3, 1), u = Math.min(150, K.h * .26) / m, cx = X(0), cy = y + e / 2, w = Gg() * u, f = Fk() * u; K.ok(cx - 7, cy, cx - 7, cy + w, R.kirmizi, 5); if (f > 2) { const by = Y(S.y + batan() / 2); K.ok(cx + 7, by, cx + 7, by - f, R.yesil, 5); if (S.deg) K.yazi(`F_k ${n1(Fk())} N`, cx + 7, by - f - 16, { zemin: true, renk: R.yesil }); } if (S.deg) K.yazi(`G ${n1(Gg())} N`, cx - 7, cy + w + 16, { zemin: true, renk: R.kirmizi }); }
  const fark = Fk() - Gg(), durum = S.tut ? 'Elinde' : Math.abs(S.v) > .004 ? (S.v > 0 ? 'Yükseliyor' : 'Batıyor') : S.y <= -H + .001 && S.ro > S.rs ? 'Dipte' : Math.abs(S.ro - S.rs) < 1 ? 'Askıda' : 'Yüzüyor';
  veri([['Durum', durum], ['Batan kısım', '%' + tr(batan() / a * 100, 0)], ['Kaldırma', n1(Fk()) + ' N']]);
  if (KB.simdi === 'olc') tablo($('vals'), [['Kütle', n1(S.ro * a ** 3) + ' kg'], ['Hacim', n1(a ** 3 * 1000) + ' dm³'], ['Ağırlık', n1(Gg()) + ' N'], ['Alt yüzdeki basınç', tr(P(-S.y) / 1000, 2) + ' kPa'], ['Üst yüzdeki basınç', tr(P(-S.y - a) / 1000, 2) + ' kPa'], ['Fark × yüzey alanı', n1((P(-S.y) - P(-S.y - a)) * a * a) + ' N'], ['Taşan sıvının ağırlığı', n1(Fk()) + ' N'], ...(S.tut ? [['Elinin uyguladığı', n1(Math.abs(fark)) + ' N ' + (fark < 0 ? 'yukarı' : 'aşağı')]] : [])]);
  dugme(goB, S.tut ? 'birak' : 'dur', S.tut ? 'Bırak' : 'Tut');
}
const W = sahne({ ciz, adim(dt) {
  arac.kare(0); if (S.tut || dinlen > .6) return false; let n = Math.ceil(dt / .002), h = dt / n || 0;
  while (n-- > 0) { const m = S.ro * A() ** 3, F = Fk() - Gg() - 14 * S.rs * A() ** 2 * batan() / A() * Math.abs(S.v) * S.v * .1 - 3.2 * Math.sqrt(S.rs * S.g) * A() ** 2 * S.v * (batan() > 0 ? 1 : 0) * Math.sqrt(m / 8 + .1); S.v += F / (m + .5 * S.rs * Vb()) * h; S.y += S.v * h; if (S.y < -H) { S.y = -H; if (S.v < 0) S.v = 0; } }
  D.goster('der', Math.round(kis(-S.y * 100, -15, 80))); dinlen = Math.abs(S.v) < .003 && Math.abs(Fk() - Gg()) < Gg() * .004 || S.y <= -H && S.ro > S.rs ? dinlen + dt : 0; if (dinlen > .6) { S.v = 0; if (S.ro < S.rs) S.y = denge(); } return true; },
  tut: [{ r: 1, ic: (px, py) => M && Math.abs(px - M.X(0)) < A() * M.kx / 2 + 6 && py > M.Y(S.y + A()) - 6 && py < M.Y(S.y) + 6, yer: () => M && [M.X(0), M.Y(S.y)], tasi(px, py) { S.tut = true; S.v = 0; const d = kis(Math.round(-M.y(py) * 100), -15, 80); S.y = -d / 100; D.goster('der', d); } }] });
const arac = arac2(D, () => M, { tut: ['serit'], birim: 'cm', kat: 100, ilk: { serit: [{ x: .28, y: 0 }, { x: .28, y: -.3 }] }, noktalar: () => [{ x: .28, y: 0 }, { x: .28, y: S.y }] });
defter(['Cisim (kg/m³)', 'Sıvı (kg/m³)', 'Derinlik (cm)', 'Batan', 'G (N)', 'F<sub>k</sub> (N)'], () => [tr(S.ro, 0), tr(S.rs, 0), tr(Math.max(0, -S.y * 100), 0), '%' + tr(batan() / A() * 100, 0), n1(Gg()), n1(Fk())]);
function kurAyar(a = {}) { const { git, ...k } = a; D.bastan({ ...k }); if (k.ro) D.ayarla({ ro: k.ro }); if (k.rs) D.ayarla({ rs: k.rs }); D.ayarla({ der: k.der ?? 12 }); if (git) { S.tut = false; dinlen = 0; } W.kirli(); }
const G = gorevler([
  { m: 'Tahta küpü öyle bir derinlikte tut ki elin <b>hiç kuvvet uygulamasın</b>.', kur: { der: 2 }, bak: () => { if (S.ro !== 600 || S.rs !== 1000) return 'Tahta ve su seçili kalmalı.'; const f = Fk() - Gg(); return Math.abs(f) < 2.5 || (f < 0 ? 'Küp hâlâ aşağı çekiyor, biraz daha daldır.' : 'Küp yukarı itiyor, biraz yukarı al.'); }, neden: 'Batan kısım %60 olunca kaldırma kuvveti ağırlığa eşitlenir. Bırakırsan küp tam bu yerde kalır.' },
  { m: 'Tamamen batmış küpte alt ve üst yüz arasındaki <b>basınç farkını iki katına</b> çıkar. Sıvı ve yer aynı kalsın.', kur: { ro: 2700, a: 15, der: 50 }, bak: () => { if (S.rs !== 1000 || S.g !== 9.8) return 'Sıvı ve yer aynı kalmalı.'; if (batan() < A() - .001) return 'Küp tamamen batmış olmalı.'; return S.a === 30 || `Kenar ${tr(S.a, 0)} cm. Daha derine indirmek iki basıncı da aynı kadar artırır.`; }, neden: 'Fark, küpün yüksekliğine bağlıdır: Δp = d · g · a. Derinlik değişince fark değişmez.' },
  { m: 'Aynı küpün <b>dörtte biri</b> suyun dışında kalsın.', kur: { ro: 400, git: true }, bak: () => { if (S.rs !== 1000) return 'Sıvı su kalmalı.'; return S.ro === 750 || `Bu özkütleyle %${tr(Math.min(100, S.ro / 10), 0)} kadarı batar.`; }, neden: 'Batan oran = cismin özkütlesi / sıvının özkütlesi = 750 / 1000.' },
  { m: 'Alüminyum küp dibe batıyor. Kaldırma kuvvetini <b>artır</b>, ama küpü değiştirme.', kur: { ro: 2700, der: 40 }, bak: () => { if (S.ro !== 2700 || S.a !== 20) return 'Küp aynı kalmalı.'; if (S.g !== 9.8) return 'Yeri değiştirmeden dene.'; if (batan() < A() - .001) return 'Küp tamamen batmış olmalı.'; return S.rs > 1000 || 'Derine indirmek bir şey değiştirmedi. Başka ne kaldı?'; }, neden: 'Batan hacim aynı kaldığına göre kuvveti yalnız sıvının özkütlesi artırabilir.' },
  { m: 'Küp suyun içinde <b>nereye bırakılırsa orada kalsın</b>.', kur: { ro: 900, der: 40 }, bak: () => S.ro === S.rs || 'Kaldırma kuvveti ile ağırlık eşit olmalı.', neden: 'Özkütleler eşitse tamamen batmış cisim askıda kalır.' },
], kurAyar);
const KB = kabuk(W, { kur: kurAyar, degis: ad => { W.kirli(); if (ad === 'gorev') G.ac(); else if (ad === 'kesfet') arac.kapat(); } });
$('btn-bastan').onclick = () => { if (KB.simdi === 'gorev') G.ac(); else { kurAyar(); arac.kapat(); } };
kurAyar(); W.basla(); window.__bfyLab = { W, S, Fk, Gg, advance: W.ilerlet };
