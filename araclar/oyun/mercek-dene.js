// Mercek Keskin Nişancı görev denetimi: çözüm vuruyor mu, kaç ayar kabul ediliyor, başlangıç ayarı yanlış mı, 90 günün atışları
const N = require('../../oyun3d/mercek-fizik.js'); let hata = 0; const kotu = (...m) => { hata++; console.log('SORUN', ...m); };
const deger = A => { const L = []; for (let v = A.min; v <= A.max + 1e-6; v += A.step) L.push(v); return L; };
function sahne(ad, S, yaz) {
  const c = N.atesle(S, S.coz); if (!c.ok) kotu(ad, 'çözüm vurmuyor:', c.msj);
  S.ayar.forEach((A, i) => { const L = deger(A); if (!L.includes(S.coz[i])) kotu(ad, A.ad, 'çözüm kaydırıcıda yok', S.coz[i]); if (!L.includes(A.bas)) kotu(ad, A.ad, 'başlangıç kaydırıcıda yok', A.bas); });
  if (S.tur === 'olc') return; if (N.atesle(S, S.ayar.map(A => A.bas)).ok) kotu(ad, 'başlangıç ayarı zaten doğru');
  let T = [[]]; for (const A of S.ayar) T = T.flatMap(t => deger(A).map(v => [...t, v])); const ok = T.filter(v => N.atesle(S, v).ok); if (ok.length > (S.ayar.length > 1 ? 4 : 1)) kotu(ad, 'fazla ayar kabul:', ok.length, '/', T.length, ok.slice(0, 6).join(' | '));
  for (const v of T) { const m = N.atesle(S, v).msj; if (/NaN|undefined|Infinity/.test(m)) { kotu(ad, v, m); break; } } if (/NaN|undefined/.test(S.is + S.acik)) kotu(ad, 'metin', S.is, S.acik);
  const K = c.K; for (const p of [...K.parca, ...K.hedef, ...K.lazer]) if (p.x < 20 || p.x > N.EN - 20 || p.y < 20 || p.y > N.BOY - 20) kotu(ad, 'tabladan taşan parça', p.t, p.x, p.y);
  if (yaz) console.log(ad, '| kabul', ok.length + '/' + T.length, ok.slice(0, 5).map(v => v.join(',')).join(' | '), '|', c.msj, '| sonra:', N.atesle(S, S.ayar.map(A => A.bas)).msj);
}
for (const g of N.GOREV) { g.sefer().forEach((S, i) => sahne(g.id + '.' + (i + 1), S, process.argv[2])); if (g.tah.d >= g.tah.sec.length) kotu(g.id, 'tahmin'); }
{ const g = N.GOREV[4]; for (const [ad, n] of g.SIVI) for (const i of [30, 45, 60, 75]) { const S = g.sefer()[0]; S.parca[0].n = n; const r = N.atesle(S, [i]), b = Math.sin(r.i * N.D) / Math.sin(r.r * N.D); if (process.argv[2]) console.log(ad, i, r.r, b.toFixed(3)); if (i >= 60 && Math.abs(b - n) > .035) kotu(ad, i, b); } }
const gor = new Set(); for (let k = 0; k < 90; k++) { const d = new Date(Date.UTC(2026, 11, 25 + k)).toISOString().slice(0, 10), g = N.gunluk(d); g.sefer().forEach((S, i) => sahne(d + '.' + (i + 1), S)); gor.add(JSON.stringify(g.sefer().map(S => [S.is, S.coz]))); }
console.log(hata ? hata + ' sorun' : 'Hepsi tamam (' + gor.size + ' farklı gün)');
