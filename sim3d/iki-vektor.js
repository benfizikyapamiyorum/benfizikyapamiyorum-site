// BFY · Vektörler (2B): okları uçlarından tutup topla, bileşenlerine ayır
import { sahne, harita, izgara, grafik, kalem, arac2, R, kis, DEG } from './iki.js?v=1';
import { denetimler, bildir, dugme, veri, tablo, defter, gorevler, kabuk, tr } from './lab-ortak.js?v=1';
const $ = id => document.getElementById(id);
const D = denetimler(), AD = ['a', 'b', 'c'], RENK = [R.kirmizi, R.mavi, R.altin];
const S = { V: [{ x: 4, y: 0 }, { x: 0, y: 3 }, { x: -2, y: 2 }], c: false, yon: 'uc', bil: false, aci: true, yap: true };
let M = null;
const say = () => S.c ? 3 : 2, boy = v => Math.hypot(v.x, v.y), aci = v => boy(v) < 1e-6 ? 0 : (Math.atan2(v.y, v.x) / DEG + 360) % 360;
const top = () => { let x = 0, y = 0; for (let i = 0; i < say(); i++) { x += S.V[i].x; y += S.V[i].y; } return { x: Math.abs(x) < 1e-9 ? 0 : x, y: Math.abs(y) < 1e-9 ? 0 : y }; };
const bas = i => { if (S.yon === 'par' || !i) return { x: 0, y: 0 }; let x = 0, y = 0; for (let k = 0; k < i; k++) { x += S.V[k].x; y += S.V[k].y; } return { x, y }; };
const goster = i => { D.goster('m' + AD[i], +boy(S.V[i]).toFixed(1)); D.goster('t' + AD[i], Math.round(aci(S.V[i])) % 360); };
AD.forEach((k, i) => {
  const yaz = () => { const m = D.oku('m' + k), t = D.oku('t' + k) * DEG; S.V[i] = { x: +(m * Math.cos(t)).toFixed(6), y: +(m * Math.sin(t)).toFixed(6) }; };
  D.sayi('m' + k, yaz); D.sayi('t' + k, yaz);
});
D.kutu('c', v => { S.c = v; $('g-c').classList.toggle('gizli', !v); });
D.secim('yon', v => { S.yon = v; });
for (const k of ['bil', 'aci', 'yap']) D.kutu(k, v => { S[k] = v; });
const n1 = v => tr(v, 1).replace('-', '−').replace(',0', '');
function ciz(K) {
  const e = K.w < 520 ? 7 : 9, pts = [{ x: 0, y: 0 }]; M = harita(K, { x0: -e, x1: e, y0: -7, y1: 7, pay: [16, 16, 16, 16] });
  izgara(K, M, { adim: 1, sayilar: false }); const Q = (p, q, r, k, ks) => K.ok(M.X(p.x), M.Y(p.y), M.X(q.x), M.Y(q.y), r, k);
  for (let i = -20; i <= 20; i += 2) if (i) { if (M.X(i) > 10 && M.X(i) < K.w - 24) K.yazi(String(i).replace('-', '−'), M.X(i), M.Y(0) + 13, { boy: 11, renk: R.sonuk, kalin: 500 }); if (M.Y(i) > 14 && M.Y(i) < K.h - 10) K.yazi(String(i).replace('-', '−'), M.X(0) - 8, M.Y(i), { boy: 11, renk: R.sonuk, kalin: 500, hiza: 'right' }); }
  const T = top();
  if (S.yon === 'par') { // paralelkenar: ikişer ikişer
    let p = S.V[0]; for (let i = 1; i < say(); i++) { const v = S.V[i], q = { x: p.x + v.x, y: p.y + v.y }; for (const u of [p, v]) K.cizgi([[M.X(u.x), M.Y(u.y)], [M.X(q.x), M.Y(q.y)]], R.gri, 1.5, [6, 5]); p = q; }
  }
  const bilesen = (b, v, r) => { const x = { x: b.x + v.x, y: b.y }; K.cizgi([[M.X(b.x), M.Y(b.y)], [M.X(x.x), M.Y(x.y)]], r, 2, [3, 4]); K.cizgi([[M.X(x.x), M.Y(x.y)], [M.X(b.x + v.x), M.Y(b.y + v.y)]], r, 2, [3, 4]); };
  if (S.bil) bilesen({ x: 0, y: 0 }, T, R.ink);
  Q({ x: 0, y: 0 }, T, R.ink, 6);
  for (let i = 0; i < say(); i++) { const b = bas(i), v = S.V[i], u = { x: b.x + v.x, y: b.y + v.y }; if (S.bil) bilesen(b, v, RENK[i]); Q(b, u, RENK[i], 4.500);
    if (S.aci && boy(v) > .8 && S.yon === 'par') { const t = aci(v); K.yay(M.X(b.x), M.Y(b.y), 22 + i * 9, 0, -t * DEG, RENK[i]); }
  }
  for (let i = 0; i < say(); i++) { const b = bas(i), v = S.V[i], L = boy(v) || 1, u = { x: b.x + v.x, y: b.y + v.y }; K.tutamac(M.X(u.x), M.Y(u.y), RENK[i]); K.yazi(`${'ABC'[i]} = ${n1(boy(v))}`, M.X((b.x + u.x) / 2) - v.y / L * -24, M.Y((b.y + u.y) / 2) - v.x / L * -20, { zemin: true, renk: RENK[i], kalin: 700 }); }
  const L = boy(T); if (S.aci && L > .8) K.yay(0 + M.X(0), M.Y(0), 48, 0, -aci(T) * DEG, R.ink);
  K.yazi(L < .05 ? 'Bileşke sıfır' : `R = ${n1(L)}`, M.X(T.x / 2) + (L < .05 ? 0 : T.y / L * -30), M.Y(T.y / 2) - (L < .05 ? 26 : T.x / L * 24), { zemin: true, kalin: 800, boy: 14 });
  veri([['Bileşke', n1(L) + ' br'], ['Açısı', L < .05 ? 'yok' : Math.round(aci(T)) + '°']]);
  if (KB.simdi === 'olc') tablo($('vals'), [...AD.slice(0, say()).map((_, i) => ['ABC'[i], `(${n1(S.V[i].x)} ; ${n1(S.V[i].y)})`]), ['x bileşenlerinin toplamı', n1(T.x)], ['y bileşenlerinin toplamı', n1(T.y)], ['Boyların toplamı', n1(S.V.slice(0, say()).reduce((a, v) => a + boy(v), 0))], ['Bileşke, √(R<sub>x</sub>² + R<sub>y</sub>²)', tr(L, 2)]]);
}
const W = sahne({ ciz, tut: AD.map((_, i) => ({ yer: () => { if (!M || i >= say()) return null; const b = bas(i), v = S.V[i]; return [M.X(b.x + v.x), M.Y(b.y + v.y)]; }, tasi(px, py) { const b = bas(i); let x = M.x(px) - b.x, y = M.y(py) - b.y; const L = Math.hypot(x, y); if (L > 10) { x *= 10 / L; y *= 10 / L; } if (S.yap) { x = Math.round(x); y = Math.round(y); } S.V[i] = { x, y }; goster(i); } })) });
defter(['A', 'B', 'C', 'R', 'R’nin açısı'], () => { const T = top(), f = i => `${n1(boy(S.V[i]))} / ${Math.round(aci(S.V[i]))}°`; return [f(0), f(1), S.c ? f(2) : '', tr(boy(T), 2), boy(T) < .05 ? 'yok' : Math.round(aci(T)) + '°']; });
function kurAyar({ v, ...a } = {}) { D.bastan(a); const W0 = v || [[4, 0], [0, 3], [-2, 2]]; W0.forEach((p, i) => { S.V[i] = { x: p[0], y: p[1] }; goster(i); }); W.kirli(); }
const es = (a, b) => Math.abs(a - b) < .06;
const G = gorevler([
  { m: 'A ve B’nin boyları <b>5 ve 5</b> kalsın, bileşke <b>sıfır</b> olsun.', kur: { v: [[5, 0], [3, 4]] }, bak: () => { if (!es(boy(S.V[0]), 5) || !es(boy(S.V[1]), 5) || S.c) return 'İki ok olmalı, boyları 5 kalmalı.'; const L = boy(top()); return L < .1 || `Bileşke şu an ${n1(L)}. Oklar birbirine göre nasıl durmalı?`; }, neden: 'Boyları eşit iki vektör zıt yönlüyse bileşke sıfırdır.' },
  { m: 'Boyları <b>6 ve 8</b> olan iki okun bileşkesi <b>10</b> olsun.', kur: { v: [[6, 0], [8, 0]] }, bak: () => { if (S.c || !es(boy(S.V[0]), 6) || !es(boy(S.V[1]), 8)) return 'Boylar 6 ve 8 kalmalı; yalnız açıyı değiştir.'; const L = boy(top()); return Math.abs(L - 10) < .1 || `Bileşke şu an ${n1(L)}.`; }, neden: 'Oklar birbirine dik olunca 6-8-10 üçgeni oluşur.' },
  { m: 'A değişmesin. B’yi ayarla, bileşke <b>(2 ; 5)</b> olsun.', kur: { v: [[4, 1], [1, 1]] }, bak: () => { if (!es(S.V[0].x, 4) || !es(S.V[0].y, 1) || S.c) return 'A (4 ; 1) kalmalı.'; const T = top(); return es(T.x, 2) && es(T.y, 5) || `Bileşke şu an (${n1(T.x)} ; ${n1(T.y)}).`; }, neden: 'B = R − A = (2 − 4 ; 5 − 1) = (−2 ; 4).' },
  { m: 'Üçüncü vektörü öyle yerleştir ki üç okun bileşkesi <b>sıfır</b> olsun. A ve B yerinde kalsın.', kur: { c: true, v: [[4, 0], [0, 3], [1, 1]] }, bak: () => { if (!S.c || !es(S.V[0].x, 4) || !es(S.V[1].y, 3) || !es(S.V[0].y, 0) || !es(S.V[1].x, 0)) return 'A ve B yerinde kalmalı, C açık olmalı.'; const L = boy(top()); return L < .1 || 'Uç uca eklenen üç ok kapalı bir üçgen oluşturmalı.'; }, neden: 'C, A ile B’nin bileşkesinin tam tersidir: (−4 ; −3).' },
  { m: 'İki okun boyu da <b>4</b>. Bileşkenin boyu da <b>4</b> olsun.', kur: { v: [[4, 0], [0, 4]] }, bak: () => { if (S.c || !es(boy(S.V[0]), 4) || !es(boy(S.V[1]), 4)) return 'Boylar 4 kalmalı. Izgaraya yapışmayı kapatıp açıyı sağdan ayarla.'; const L = boy(top()); return Math.abs(L - 4) < .08 || `Bileşke şu an ${n1(L)}. Aradaki açı 90°’den büyük olmalı.`; }, neden: 'Aralarındaki açı 120° olunca bileşke okların boyuna eşit olur.' },
], kurAyar);
const KB = kabuk(W, { kur: kurAyar, degis: ad => { W.kirli(); if (ad === 'gorev') G.ac(); } });
$('btn-bastan').onclick = () => KB.simdi === 'gorev' ? G.ac() : kurAyar();
$('btn-ters').onclick = () => { S.V[1] = { x: -S.V[1].x, y: -S.V[1].y }; goster(1); };
kurAyar(); W.basla(); window.__bfyLab = { W, S, top, boy, aci };
