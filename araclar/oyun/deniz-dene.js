// Denizaltı görev denetimi: node araclar/oyun/deniz-dene.js
// Her görevi geç tepki veren iki bilgisayar kaptanıyla oynar, tahmin yanıtlarını denetler, 90 günün dalışını sınar.
const F = require('../../oyun3d/deniz-fizik.js'), { DT, tr } = F; let sorun = 0;
const yaz = (ok, ...m) => { if (!ok) sorun++; console.log(ok ? 'TAMAM' : 'SORUN', ...m); };
// kaptan: hedefe uzaklık ve hıza bakıp tankı ayarlar; gördüğü bilgi 'tepki' kadar eskidir
function dal(g, tepki, hesap = 0) {
  const d = F.bas(g), ek = F.yeniEk(), iz = { h: [d.h], v: [0], b: [d.b] }, gecmis = [], ge = Math.round(tepki / DT); let k = 0, enD = 0; if (g.tur === 'ayar') d.b = F.denge(g, 0) + hesap;
  for (let i = 0; i < 20000; i++) {
    gecmis.push({ ...d }); const e = gecmis[Math.max(0, i - ge)], hd = g.tur === 'rota' ? g.halka[Math.min(ek.gecis.length, g.halka.length - 1)].h : g.tur === 'dur' ? g.dur[Math.min(ek.dura.length, g.dur.length - 1)].h : 0;
    if (g.tur === 'ayar') k = 0; else if (i % 9 === 0) { const ist = F.denge(g, e.x + (g.hiz ? 4 : 0), e.yuk) + Math.max(-900, Math.min(900, 260 * (hd - e.h) - 750 * e.v)); k = ist - d.b > 45 ? 1 : ist - d.b < -45 ? -1 : 0; }
    F.adim(d, k, g); iz.h.push(d.h); iz.v.push(d.v); iz.b.push(d.b); enD = Math.max(enD, d.h); if (F.olay(g, d, ek, (i + 1) * DT) === 'son') break;
  }
  return Object.assign(F.degerlendir(g, iz, ek), { ek, enD });
}
const ozet = (g, r) => g.tur === 'rota' ? r.gecti + '/' + r.n + ' halka, en derin ' + tr(r.enD) + ' m' : g.tur === 'dur' ? tr(r.t) + ' s (sınır ' + g.hizli + '/' + g.T + ')' : 'kayma ' + tr(r.fark, 2) + ' m';
for (const g of F.GOREV) { const h = dal(g, .2), y = dal(g, .55); yaz(h.ok && h.ince && y.ok, g.id, g.ad, '| hızlı:', ozet(g, h), '| yavaş:', ozet(g, y)); }
const a3 = [50, -50, 100, -100].map(x => dal(F.GOREV[2], 0, x)); yaz(a3[0].ok && !a3[0].ince && a3[1].ok && !a3[2].ok && !a3[3].ok, 'tek ayar: 50 kg hata geçer, 100 kg kalır', a3.map(r => tr(r.fark, 2)).join(' '));
{ const G = i => F.GOREV[i - 1], yk = (a, b, m) => yaz(Math.abs(a - b) < 1e-6, 'tahmin', m, a);
  yk(F.denge(G(3), 0), 1000, 3); yk(F.basinc(G(4), { x: 0, h: 20 }), 200, 4); yk(F.basinc(G(5), { x: 0, h: 25 }) + F.P0, 350, 5); yk(F.basinc(G(6), { x: 0, h: 30 }), 300, 6); yk(F.denge(G(7), 150) - F.denge(G(7), 0), 300, 7);
  yk(F.denge(G(8), 160) + F.M0, 11000, 8); yk(F.denge(G(9), 0) + F.M0, 10600, 9); yk(F.denge(G(10), 0) - F.denge(G(10), 0, true), 300, 10); yk(F.basinc(G(11), { x: 160, h: 30 }), 309, 11); yk(F.basinc(G(12), { x: 0, h: 20 }) + F.P0, 306, 12);
  for (const g of F.GOREV) if (g.h0 < 2) { const q = F.kuvvet({ ...F.bas(g) }, g); yaz(Math.abs(q.F - q.G) < 300, g.id, 'başta yüzüyor', tr(q.f * 100) + '% batık'); } }
const gor = new Set(); let kotu = 0, enAz = 9;
for (let i = 0; i < 90; i++) { const gun = new Date(Date.UTC(2026, 11, 20 + i)).toISOString().slice(0, 10), g = F.gunluk(gun), h = dal(g, .2), y = dal(g, .55); gor.add(JSON.stringify(g.halka) + g.su); enAz = Math.min(enAz, y.gecti); if (!h.ince || !y.ok || g.tah.d < 0 || new Set(g.tah.sec).size !== 3 || JSON.stringify(g) !== JSON.stringify(F.gunluk(gun))) { kotu++; console.log('  ', gun, h.gecti, y.gecti, g.tah.sec.join('/'), JSON.stringify(g.su)); } }
yaz(!kotu && gor.size > 85, 'günün dalışı: 90 gün,', gor.size, 'farklı, yavaş kaptanın en azı', enAz + '/9');
console.log(sorun ? sorun + ' sorun var' : 'Hepsi tamam');
