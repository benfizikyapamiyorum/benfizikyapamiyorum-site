// Eğik Atış görevlerini çözücüyle dener: node araclar/oyun/nisan-dene.js
// Her hedefin en az bir çözümü, elle ayarlanabilir genişlikte bir payı olmalı; günlük görev de 30 gün için sınanır.
const N = require('../../oyun3d/nisan-fizik.js'); let hata = 0; const GUN = 30;
// sürtünmesiz çözüm formülle karşılaştırılır
{ const g = N.GOREV[0], r = N.dene({ ...g, hedef: [] , duvar: [] }, 40, 20), a = 40 * Math.PI / 180, vy = 20 * Math.sin(a), t = (vy + Math.sqrt(vy * vy + 2 * 9.8 * (N.NAMLU - N.TOP.gulle.r))) / 9.8, x = 20 * Math.cos(a) * t;
  const ok = Math.abs(r.x - x) < .1; if (!ok) hata++; console.log(ok ? 'TAMAM' : 'SORUN', 'formül', x.toFixed(2), 'oyun', r.x.toFixed(2)); }
for (const g of N.GOREV) g.hedef.forEach((h, i) => {
  const c = N.coz(g, i); let aciSay = 0, pay = 0;
  if (c) {
    const L = g.kilit && g.kilit.aci != null ? [g.kilit.aci] : Array.from({ length: 84 }, (_, k) => k * 4 + 2).filter(a => a < 86), vur = g.hedef.map((_, j) => j === i ? null : { merkez: 1 });
    for (const a of L) if (N.hizBul(g, i, a)) aciSay++;
    if (g.kilit && g.kilit.v) { for (let a = 1; a < 85; a++) if (N.hizBul(g, i, a)) pay++; } else for (let v = g.hiz[0]; v <= g.hiz[1]; v += .1) if (N.dene(g, c.aci, v, 0, vur).tur === 'isabet') pay += .1;
  }
  const r = c && N.dene(g, c.aci, c.v, 0, g.hedef.map((_, j) => j === i ? null : { merkez: 1 })), ok = c && c.sap < h.r * .4 && pay >= .6; if (!ok) hata++;
  console.log(ok ? 'TAMAM' : 'SORUN', g.id, g.ad, h.tur + (h.ek ? ' ' + h.ek : ''), c ? `${c.aci}° ${c.v.toFixed(1)} m/s sapma ${c.sap.toFixed(2)} uçuş ${r.t.toFixed(1)} s · açı ${aciSay} · pay ${pay.toFixed(1)}` : 'çözüm yok');
});
{ let bos = 0, t = Date.now(); for (let d = 0; d < GUN; d++) { const gun = new Date(Date.UTC(2026, 11, 25 + d)).toISOString().slice(0, 10); if (!N.gunluk(gun)) { bos++; console.log('SORUN günlük', gun); } } if (bos) hata++; console.log(bos ? 'SORUN' : 'TAMAM', 'günlük', GUN, 'gün, görev başına', ((Date.now() - t) / GUN).toFixed(0), 'ms'); }
process.exit(hata ? 1 : 0);
