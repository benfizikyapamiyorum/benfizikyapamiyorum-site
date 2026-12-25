// Şahin Kuvvet Görevi denetimi: çözüm tutuyor mu, yalnız doğru ayar mı kabul ediliyor, hareket sürekli mi, 90 günün sürüşü
const N = require('../../oyun3d/sahin-fizik.js'); let hata = 0; const kotu = (...m) => { hata++; console.log('SORUN', ...m); };
const deger = A => { const L = []; for (let v = A.min; v <= A.max + 1e-6; v += A.step) L.push(Math.round(v * 100) / 100); return L; };
function hareket(ad, S, v) { // konum ve hız sıçramıyor mu, konumun türevi hız mı, hızın türevi ivme mi
  const r = N.dene(S, v), dt = .001; let o = r.an(0); if (!(r.T > .6 && r.T / r.hiz < 10)) kotu(ad, v, 'süre', r.T, r.hiz);
  for (let t = dt; t <= r.T; t += dt) { const q = r.an(t); if (Math.abs((q.x - o.x) / dt - (q.v + o.v) / 2) > .02 || Math.abs(q.v - o.v) > .02) { kotu(ad, v, 't=' + t.toFixed(2), 'sıçrama', o.x, q.x, o.v, q.v); break; } if (Math.abs(Math.hypot(q.X - o.X, q.Z - o.Z) - (q.x - o.x)) > .002) { kotu(ad, v, 'yol kopuk', t); break; } if (q.F.net !== undefined && !q.F.yan && !q.p.kopuk && S.tur !== 'sabit') { const M = S.m + (N.deger(S, v).yuk ?? S.yuk ?? 0) + (S.ceki ? S.ceki.m : 0); if (Math.abs(q.F.net / M - q.p.a) > 1e-6) { kotu(ad, v, 'F=ma tutmuyor', q.F.net, M, q.p.a); break; } } o = q; }
}
function sahne(ad, S, yaz) {
  const c = N.dene(S, S.coz); if (!c.ok) kotu(ad, 'çözüm tutmuyor:', c.msj); S.ayar.forEach((A, i) => { const L = deger(A); if (!L.includes(S.coz[i])) kotu(ad, 'çözüm kaydırıcıda yok', S.coz[i]); if (!L.includes(A.bas)) kotu(ad, 'başlangıç kaydırıcıda yok', A.bas); });
  if (N.dene(S, S.ayar.map(A => A.bas)).ok) kotu(ad, 'başlangıç zaten doğru'); let T = [[]]; for (const A of S.ayar) T = T.flatMap(t => deger(A).map(v => [...t, v]));
  const ok = T.filter(v => N.dene(S, v).ok); if (ok.length !== 1) kotu(ad, 'kabul edilen ayar', ok.length, ok.slice(0, 6).join(' | ')); for (const v of T) { const m = N.dene(S, v).msj; if (/NaN|undefined|Infinity/.test(m)) { kotu(ad, v, m); break; } } if (/NaN|undefined/.test(S.is + S.acik + S.veri)) kotu(ad, 'metin', S.veri);
  hareket(ad, S, S.coz); hareket(ad, S, S.ayar.map(A => A.bas)); hareket(ad, S, S.ayar.map(A => A.max)); hareket(ad, S, S.ayar.map(A => A.min));
  if (yaz) console.log(ad, S.coz.join(','), '/' + T.length, '|', S.veri.map(x => x.join(' ')).join(' · '), '|', c.msj, c.T.toFixed(1) + ' s | başlangıç:', N.dene(S, S.ayar.map(A => A.bas)).msj);
}
for (const g of N.GOREV) { g.sefer().forEach((S, i) => sahne(g.id + '.' + (i + 1), S, process.argv[2])); if (g.tah.d >= g.tah.sec.length) kotu(g.id, 'tahmin'); }
const gor = new Set(); for (let k = 0; k < 90; k++) { const d = new Date(Date.UTC(2026, 11, 25 + k)).toISOString().slice(0, 10), T = N.gunluk(d).sefer(); T.forEach((S, i) => sahne(d + '.' + (i + 1), S)); gor.add(JSON.stringify(T.map(S => S.coz))); }
console.log(hata ? hata + ' sorun' : 'Hepsi tamam (' + gor.size + ' farklı gün)');
