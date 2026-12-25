// Grafik Yarışı görev denetimi: node araclar/oyun/grafik-dene.js
// Her görevi gecikmeli bilgisayar sürücüleriyle oynar, tahmin yanıtlarını benzetimle karşılaştırır, 90 günün grafiğini sınar.
const F = require('../../oyun3d/grafik-fizik.js'), { DT, tr } = F; let sorun = 0;
const yaz = (ok, ...m) => { if (!ok) sorun++; console.log(ok ? 'TAMAM' : 'SORUN', ...m); };
// tepki süresi kadar geç gören, 0,2 saniyede bir karar veren sürücü (kör: yalnızca köşeleri geç uygular)
function surucu(g, tepki, kor) {
  const H = F.hedefEgri(g), d = { x: 0, v: g.v0, a: 0 }, iz = { x: [0], v: [g.v0], k: [] }, n = Math.round(g.T / DT), ge = Math.round(tepki / DT); let k = 0;
  for (let i = 0; i < n; i++) {
    if (kor) k = F.kolAt(g.plan, i * DT - tepki); else if (i % 12 === 0) { const j = Math.max(0, i - ge), u = Math.min(n, j + 36); let en = 1e9; for (const q of g.kol) { const e = { x: iz.x[j], v: iz.v[j] }; let c = 0; for (let m = j; m < u; m++) { F.adim(e, q, g); if (m % 6 === 0) c += Math.abs(e[g.graf] - H[g.graf][m + 1]) + (g.graf === 'x' ? .9 * Math.abs(e.v - H.v[m + 1]) : 0); } if (c < en - 1e-6) { en = c; k = q; } } }
    F.adim(d, k, g); iz.k.push(k); iz.x.push(d.x); iz.v.push(d.v);
  }
  return F.degerlendir(g, iz, H).isabet;
}
const at = (g, a, v) => F.hedefEgri(g)[v][Math.round(a / DT)];
for (const g of F.GOREV) {
  if (g.tur === 'iz') { const h = surucu(g, .2, g.kor), y = surucu(g, .5, g.kor); yaz(h >= .9 && y >= .7, g.id, g.ad, 'hızlı sürücü %' + Math.round(h * 100), 'yavaş sürücü %' + Math.round(y * 100)); }
  else { const iz = F.kos(g, g.cozum, g.id === 8 ? 7.5 : g.id === 9 ? 10 : 6.6), r = F.degerlendir(g, iz); yaz(r.ok && r.ince, g.id, g.ad, 'çözüm: konum ' + tr(r.x) + ' m, hız ' + tr(r.v) + ', fark ' + tr(r.fark)); const o = F.degerlendir(g, F.kos(g, g.cozum.map(([t, k]) => [t ? t + .15 : 0, k]), g.id === 8 ? 7.7 : g.id === 9 ? 10.4 : 6.6)); console.log('      0,15 s geç kalırsa fark', tr(o.fark), 'm', o.ok ? 'geçer' : 'kalır'); }
}
const G = i => F.GOREV[i - 1], yakin = (a, b) => Math.abs(a - b) < .05;
yaz(yakin(at(G(1), 12, 'x'), 60), 'tahmin 1'); yaz(yakin(at(G(3), 13, 'x'), 20), 'tahmin 3'); yaz(yakin(at(G(4), 6, 'v'), 10), 'tahmin 4'); yaz(yakin(at(G(5), 7, 'x') - at(G(5), 1, 'x'), 54), 'tahmin 5');
yaz(yakin(at(G(6), 6, 'v') - at(G(6), 4, 'v'), 8), 'tahmin 6'); yaz(yakin(at(G(7), 4, 'v'), 0), 'tahmin 7'); yaz(yakin(at(G(12), 7, 'x'), 64), 'tahmin 12'); yaz(yakin(at(G(2), 8, 'x') - at(G(2), 4, 'x'), 60) || Math.abs(at(G(2), 8, 'x') - at(G(2), 4, 'x') - 60) < 3, 'tahmin 2', tr(at(G(2), 8, 'x') - at(G(2), 4, 'x')));
const gorulen = new Set(); let kotu = 0, geri = 0, enAz = 1;
for (let i = 0; i < 90; i++) { const d = new Date(Date.UTC(2026, 11, 20 + i)).toISOString().slice(0, 10), g = F.gunluk(d); if (!g) { kotu++; console.log('yok', d); continue; } gorulen.add(JSON.stringify([g.v0, g.plan])); geri += g.geri ? 1 : 0; const y = surucu(g, .5), h = surucu(g, .2); enAz = Math.min(enAz, y); if (y < .7 || h < .9) { kotu++; console.log('zor', d, h, y); } if (JSON.stringify(g) !== JSON.stringify(F.gunluk(d))) kotu++; }
yaz(!kotu && gorulen.size > 85, 'günün grafiği: 90 gün,', gorulen.size, 'farklı,', geri, 'gün geri vitesli, yavaş sürücünün en düşüğü %' + Math.round(enAz * 100));
console.log(sorun ? sorun + ' sorun var' : 'Hepsi tamam');
