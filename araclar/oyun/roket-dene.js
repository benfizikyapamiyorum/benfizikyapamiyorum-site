// Roket İnişi görevlerini otomatik pilotla dener: node araclar/oyun/roket-dene.js
// "usta" geç frenler, "acemi" yüksekte yavaşlayıp dengeyle iner ve 0,25 s geç tepki verir. Her görev ikisiyle de inilebilir olmalı.
const R = require('../../oyun3d/roket-fizik.js');
function uc(g, { pay, gecikme, hedefV, taban = 0 }) {
  const s = R.baslat(g), kuyruk = []; let up = false;
  while (!s.bitti && s.t < 90) {
    const m = R.kutle(s), v = -s.vy, a = R.itki(g) / m - R.GEZEGEN[g.gez].g;
    const dur = Math.max(0, (v * v - hedefV * hedefV) / (2 * a));
    if (v > hedefV * 1.3 && dur * pay + v * (.15 + gecikme) >= s.h - taban) up = true; else if (v < hedefV + a * gecikme) up = false;
    const den = !up && v >= hedefV * .6 && v <= hedefV * 1.8 && s.h < hedefV * 3 + taban * 1.3;
    const kalan = s.pistX - s.x, istenen = s.pistV + Math.max(-5, Math.min(6, kalan * .3)), e = istenen - s.vx;
    kuyruk.push({ up, den, right: e > .3, left: e < -.3 }); const n = Math.round(gecikme * 120);
    R.adim(s, g, kuyruk.length > n ? kuyruk[kuyruk.length - 1 - n] : {}, 1 / 120);
  }
  return s;
}
module.exports = { uc };
if (require.main === module) {
  let hata = 0;
  for (const g of R.GOREV) {
    const G = R.GEZEGEN[g.gez], tw = R.itki(g) / ((R.KURU + g.yakit) * G.g);
    const yaz = s => s.bitti ? `${s.bitti.tur} ★${s.bitti.yildiz || 0} ${s.t.toFixed(1)} s · düşey ${(s.bitti.vy || 0).toFixed(1)} yatay ${(s.bitti.vx || 0).toFixed(1)} · yakıt %${(s.bitti.yuzde || 0).toFixed(0)}` : 'süre doldu';
    const u = uc(g, { pay: 1.1, gecikme: .05, hedefV: 2.4, taban: 1.5 }), c = uc(g, { pay: 1.5, gecikme: .25, hedefV: 3.5, taban: g.h * .1 });
    const bos = R.baslat(g); while (!bos.bitti && bos.t < 90) R.adim(bos, g, {}, 1 / 120);
    // son fren noktası doğru mu: motorsuz düşüşte bulunan andan itibaren tam fren güvenli inmeli
    const sf = R.sonFren(g, bos.kayit), d = R.baslat(g); let k = 0; while (!d.bitti && d.t < 90) { if (sf && d.t >= sf.t) k = 1; R.adim(d, g, { up: k && d.vy < -2 }, 1 / 120); }
    const ok = u.bitti && u.bitti.yildiz >= 2 && u.bitti.tasarruf && c.bitti && c.bitti.yildiz >= 1 && (!sf || d.bitti.vy <= R.GUVENLI_VY + .3); if (!ok) hata++;
    console.log(`${ok ? 'TAMAM' : 'SORUN'} ${g.id} ${g.gez} ${g.ad} · itki/ağırlık ${tw.toFixed(2)}\n   usta  ${yaz(u)}\n   acemi ${yaz(c)}\n   motorsuz ${yaz(bos)} · son fren ${sf ? sf.h.toFixed(0) + ' m, ' + sf.v.toFixed(1) + ' m/s → ' + d.bitti.vy.toFixed(1) + ' m/s' : 'yok'}`);
  }
  process.exit(hata ? 1 : 0);
}
