/* BFY · Devre Ustası — devre çözücü, parçalar ve görevler. Akış: devre-oyun.js, 3B çizim: devre3d-v2.js
   Devre, düğüm gerilimleri yöntemiyle çözülür: her düğümde giren akım çıkan akıma eşittir. */
(function (kok) {
  'use strict';
  const KISA = 1e-5, SIGORTA = 10, AMPUL = { U: 6, R: 12, yan: 7.8 };   // ampul: 6 V, 0,5 A; 7,8 V'tan fazlasında teli kopar
  const tr = (n, d = 2) => { const s = (Math.abs(n) < .5 * Math.pow(10, -d) ? 0 : n).toFixed(d); return (d ? s.replace(/\.?0+$/, '') : s).replace('.', ',').replace('-', '−'); };

  /* ---------- parçalar ---------- */
  function parca(k) {
    if (k === 'tel') return { k, tip: 'tel', R: KISA, ad: 'Tel', kisa: 'tel' };
    if (k === 'plastik') return { k, tip: 'plastik', R: Infinity, ad: 'Plastik çubuk', kisa: 'plastik' };
    if (k === 'L') return { k, tip: 'ampul', R: AMPUL.R, ad: 'Ampul', kisa: 'ampul' };
    if (k === 'A') return { k, tip: 'ampermetre', R: KISA, ad: 'Ampermetre', kisa: 'ampermetre' };
    if (k === 'V') return { k, tip: 'voltmetre', R: 1e7, ad: 'Voltmetre', kisa: 'voltmetre' };
    if (k[0] === 'R') { const R = +k.slice(1); return { k, tip: 'direnc', R, ad: tr(R) + ' Ω direnç', kisa: tr(R) + ' Ω' }; }
    if (k[0] === 'X') return { k, tip: 'kutu', R: +k.slice(1), ad: 'Kapalı kutu', kisa: '?' };
    throw new Error('parça: ' + k);
  }

  /* ---------- devre tahtaları ----------
     x: 0 (artı uç tarafı) … 8 (eksi uç tarafı), y: 0 (arka) … 4,2 (öndeki ana hat). Bütün parçalar yataydır, boyları 1,8. */
  const ANA = 4.2, BOY = 1.8;
  const TAHTA = {
    tek: { yer: [[3.1, .9]], tel: [[0, .9, 3.1, .9], [4.9, .9, 8, .9]] },
    dizi: { yer: [[1.2, .9], [5, .9]], tel: [[0, .9, 1.2, .9], [3, .9, 5, .9], [6.8, .9, 8, .9]] },
    catal: { yer: [[.7, 1.4], [4.4, .3], [4.4, 2.5]], tel: [[0, 1.4, .7, 1.4], [2.5, 1.4, 3.4, 1.4], [3.4, .3, 3.4, 1.4], [3.4, 1.4, 3.4, 2.5], [3.4, .3, 4.4, .3], [3.4, 2.5, 4.4, 2.5], [6.2, .3, 7.2, .3], [6.2, 2.5, 7.2, 2.5], [7.2, .3, 7.2, 1.4], [7.2, 1.4, 7.2, 2.5], [7.2, 1.4, 8, 1.4]] },
    kopru: { yer: [[1.2, .4], [5, .4], [1.2, 2.3], [5, 2.3]], tel: [[0, .4, .5, .4], [.5, .4, 1.2, .4], [3, .4, 4, .4], [4, .4, 5, .4], [6.8, .4, 7.5, .4], [7.5, .4, 8, .4], [.5, .4, .5, 2.3], [.5, 2.3, 1.2, 2.3], [3, 2.3, 4, 2.3], [4, 2.3, 5, 2.3], [4, .4, 4, 2.3], [6.8, 2.3, 7.5, 2.3], [7.5, .4, 7.5, 2.3]] },
    ikikol: { yer: [[3.1, .5], [3.1, 2.3]], tel: [[0, .5, 3.1, .5], [4.9, .5, 8, .5], [0, 2.3, 3.1, 2.3], [4.9, 2.3, 8, 2.3]] },
    uckol: { yer: [[3.1, 0], [3.1, 1.4], [3.1, 2.8]], tel: [[0, 0, 3.1, 0], [4.9, 0, 8, 0], [0, 1.4, 3.1, 1.4], [4.9, 1.4, 8, 1.4], [0, 2.8, 3.1, 2.8], [4.9, 2.8, 8, 2.8]] },
    ev: { yer: [[.35, 1.4], [3, .3], [5.3, .3], [3, 2.5], [5.3, 2.5]], tel: [[0, 1.4, .35, 1.4], [2.15, 1.4, 2.6, 1.4], [2.6, .3, 2.6, 1.4], [2.6, 1.4, 2.6, 2.5], [2.6, .3, 3, .3], [2.6, 2.5, 3, 2.5], [4.8, .3, 5.3, .3], [4.8, 2.5, 5.3, 2.5], [7.1, .3, 7.5, .3], [7.1, 2.5, 7.5, 2.5], [7.5, .3, 7.5, 1.4], [7.5, 1.4, 7.5, 2.5], [7.5, 1.4, 8, 1.4]] },
    gun: { yer: [[.35, 1.4], [3, .3], [5.3, .3], [4.15, 2.5]], tel: [[0, 1.4, .35, 1.4], [2.15, 1.4, 2.6, 1.4], [2.6, .3, 2.6, 1.4], [2.6, 1.4, 2.6, 2.5], [2.6, .3, 3, .3], [2.6, 2.5, 4.15, 2.5], [4.8, .3, 5.3, .3], [5.95, 2.5, 7.5, 2.5], [7.1, .3, 7.5, .3], [7.5, .3, 7.5, 1.4], [7.5, 1.4, 7.5, 2.5], [7.5, 1.4, 8, 1.4]] }
  };
  // yan raylar ve ana hat: + uç (2,9; 4,2) → sigorta → sol ray … sağ ray → anahtar → − uç (5,1; 4,2)
  const HAT = { sigorta: [.6, ANA], anahtar: [5.6, ANA], arti: [2.9, ANA], eksi: [5.1, ANA] };
  function teller(t) {
    const T = TAHTA[t], sol = [...new Set(T.tel.filter(w => w[0] === 0).map(w => w[1]))].sort((a, b) => a - b), sag = [...new Set(T.tel.filter(w => w[2] === 8).map(w => w[3]))].sort((a, b) => a - b), L = T.tel.slice();
    const ray = (x, ys) => { const y = ys.concat(ANA); for (let i = 1; i < y.length; i++) L.push([x, y[i - 1], x, y[i]]); }; ray(0, sol); ray(8, sag);
    L.push([0, ANA, .6, ANA], [2.4, ANA, 2.9, ANA], [5.1, ANA, 5.6, ANA], [7.4, ANA, 8, ANA]); return L;
  }
  const no = (x, y) => x.toFixed(2) + ',' + y.toFixed(2);

  /* ---------- çözücü ---------- */
  function gerilim(kenar, arti, eksi, V) {
    const ad = {}; let n = 0; const im = k => k === eksi ? -1 : ad[k] ?? (ad[k] = n++); const L = kenar.filter(e => isFinite(e.R)).map(e => [im(e.a), im(e.b), 1 / e.R]); const p = im(arti);
    const M = Array.from({ length: n }, () => new Float64Array(n + 1)); for (let i = 0; i < n; i++) M[i][i] = 1e-9;
    for (const [a, b, g] of L) { if (a >= 0) M[a][a] += g; if (b >= 0) M[b][b] += g; if (a >= 0 && b >= 0) { M[a][b] -= g; M[b][a] -= g; } } M[p][p] += 1 / KISA; M[p][n] += V / KISA;
    for (let i = 0; i < n; i++) { let k = i; for (let j = i + 1; j < n; j++) if (Math.abs(M[j][i]) > Math.abs(M[k][i])) k = j; [M[i], M[k]] = [M[k], M[i]]; for (let j = i + 1; j < n; j++) { const f = M[j][i] / M[i][i]; if (f) for (let c = i; c <= n; c++) M[j][c] -= f * M[i][c]; } }
    const u = new Float64Array(n); for (let i = n - 1; i >= 0; i--) { let s = M[i][n]; for (let c = i + 1; c < n; c++) s -= M[i][c] * u[c]; u[i] = s / M[i][i]; }
    return { u: k => k === eksi ? 0 : ad[k] == null ? 0 : u[ad[k]], I: (V - u[p]) / KISA };
  }
  // yer: yuva sırasına göre parça kodları (boş yuva: null); çıkarılan: açık devre sayılan yuvalar
  function coz(g, yer, V, cikar = []) {
    const T = TAHTA[g.tahta], el = T.yer.map(([x, y], i) => { const k = (g.sabit && g.sabit[i]) || yer[i]; return { i, x, y, a: no(x, y), b: no(x + BOY, y), p: k ? parca(k) : null }; });
    const tel = teller(g.tahta).map(w => ({ w, a: no(w[0], w[1]), b: no(w[2], w[3]), R: KISA })), an = [['sigorta', HAT.sigorta], ['anahtar', HAT.anahtar]].map(([ad, [x, y]]) => ({ ad, w: [x, y, x + BOY, y], a: no(x, y), b: no(x + BOY, y), R: KISA }));
    const kenar = tel.concat(an, el.filter(e => e.p && !cikar.includes(e.i)).map(e => ({ a: e.a, b: e.b, R: e.p.R }))), s = gerilim(kenar, no(...HAT.arti), no(...HAT.eksi), V);
    const temiz = (v, e) => Math.abs(v) < e ? 0 : v;
    for (const e of el) { const var_ = e.p && !cikar.includes(e.i); e.U = var_ ? temiz(s.u(e.a) - s.u(e.b), 2e-3) : 0; e.I = var_ && isFinite(e.p.R) ? temiz((s.u(e.a) - s.u(e.b)) / e.p.R, 2e-5) : 0; e.P = e.U * e.I; }
    for (const e of tel.concat(an)) e.I = temiz((s.u(e.a) - s.u(e.b)) / e.R, 2e-5);
    return { V, I: temiz(s.I, 2e-5), el, tel: tel.concat(an) };
  }

  /* ---------- görev ölçütleri ---------- */
  const amp = r => r.el.filter(e => e.p && e.p.tip === 'ampul'), parlak = e => e.U > 5.4 && e.U < 6.6, yakin = (a, b, o = .02) => Math.abs(a - b) <= Math.max(1e-3, Math.abs(b) * o);
  const hepsi = n => ({ t: n === 1 ? 'Ampul tam parlaklıkta yansın' : (n === 2 ? 'İki ampul de' : 'Bütün ampuller') + ' tam parlaklıkta yansın', f: r => amp(r).length >= n && amp(r).every(parlak) });
  const akim = I => ({ t: 'Ana koldan ' + tr(I) + ' A geçsin', I, f: r => yakin(r.I, I) });

  const GOREV = [
    { id: 1, ad: 'İlk ışık', konu: 'Kapalı devre', tahta: 'dizi', V: 6, stok: ['L', 'tel', 'plastik'], hak: 5, iki: 1, hedef: [hepsi(1)],
      is: 'Devrede iki boşluk var. Parçaları yerleştir, anahtarı kapat ve ampulü yak.', fikir: 'Akım, ancak artı uçtan eksi uca kesintisiz bir iletken yol varsa geçer.', ipucu: 'Bir boşluğa ampulü, ötekine iletken bir parça koy.' },
    { id: 2, ad: 'Ohm’un kuralı', konu: 'Ohm yasası', tahta: 'tek', V: 12, stok: ['R6', 'R12', 'R24', 'R48'], hak: 4, iki: 1, tahmin: 'P', hedef: [akim(.5)],
      is: 'Kaynak 12 V. Öyle bir direnç seç ki devreden tam 0,5 A geçsin.', fikir: 'Gerilim aynıyken direnç büyürse akım azalır: I = V / R.', ipucu: 'R = V / I. Gerilimi istenen akıma böl.' },
    { id: 3, ad: 'Gerilimi ayarla', konu: 'Seri devrede gerilim', tahta: 'dizi', V: 4, Vs: [1, 20], sabit: { 0: 'R12' }, stok: ['L', 'tel'], hak: 4, iki: 1, hedef: [hepsi(1)],
      is: 'Ampulün önünde 12 Ω’luk bir direnç var. Ampulü tak, kaynağın gerilimini ayarla ve ampulü tam parlaklıkta yak.', fikir: 'Seri devrede kaynağın gerilimi, parçalar arasında dirençleriyle orantılı paylaşılır.', ipucu: 'Ampul 6 V ister ve direnci 12 Ω. Öndeki direnç de 12 Ω olduğuna göre o da 6 V alır.' },
    { id: 4, ad: 'Tek yol', konu: 'Seri bağlama', tahta: 'catal', V: 12, stok: ['L', 'L', 'tel', 'plastik'], hak: 5, iki: 1, hedef: [hepsi(2)],
      is: 'Kaynak 12 V, ampuller 6 V’luk. İkisini de yakmadan tam parlaklıkta çalıştır.', fikir: 'Seri bağlı parçalardan aynı akım geçer, gerilim ise paylaşılır.', ipucu: '12 V’u iki ampul paylaşmalı. Akım önce birinden, sonra ötekinden geçsin.' },
    { id: 5, ad: 'İki yol', konu: 'Paralel bağlama', tahta: 'catal', V: 6, stok: ['L', 'L', 'tel', 'plastik'], hak: 5, iki: 1, hedef: [hepsi(2)],
      is: 'Tahta aynı, ama kaynak bu kez 6 V. İki ampulü de tam parlaklıkta yak.', fikir: 'Paralel kolların uçlarındaki gerilim aynıdır, ana koldaki akım ise kol akımlarının toplamıdır.', ipucu: 'Her ampul 6 V’un tamamını almalı. Ampulleri ayrı kollara koy.' },
    { id: 6, ad: 'Ölç bakalım', konu: 'Ampermetre ve voltmetre', tahta: 'catal', V: 6, stok: ['L', 'A', 'V', 'tel'], hak: 4, iki: 1, gizle: true, hedef: [hepsi(1), { t: 'Ampermetre ampulün akımını göstersin', f: r => { const a = r.el.find(e => e.p && e.p.tip === 'ampermetre'), l = amp(r)[0]; return !!(a && l && l.I > .1 && yakin(Math.abs(a.I), l.I)); } }, { t: 'Voltmetre ampulün gerilimini göstersin', f: r => { const v = r.el.find(e => e.p && e.p.tip === 'voltmetre'), l = amp(r)[0]; return !!(v && l && l.U > 1 && yakin(Math.abs(v.U), l.U)); } }],
      is: 'Ampulü yak. Ampermetreyle akımını, voltmetreyle gerilimini ölç.', fikir: 'Ampermetrenin direnci çok küçüktür, seri bağlanır. Voltmetrenin direnci çok büyüktür, paralel bağlanır.', ipucu: 'Ampulün akımı ampermetrenin içinden de geçmeli. Voltmetre ise ampulün iki ucuna bağlanmalı.' },
    { id: 7, ad: 'Kestirme yol', konu: 'Kısa devre', tahta: 'kopru', V: 6, sabit: { 0: 'L', 1: 'L' }, stok: ['tel', 'tel', 'R12', 'plastik'], hak: 4, iki: 1, hedef: [{ t: 'Soldaki ampul sönsün', f: r => Math.abs(r.el[0].U) < .3 }, { t: 'Sağdaki ampul tam parlaklıkta yansın', f: r => parlak(r.el[1]) }],
      is: 'İki ampul seri bağlı ve ikisi de sönük yanıyor. Yerlerini değiştirmeden yalnızca sağdakini tam parlaklıkta yak.', fikir: 'Bir parçanın iki ucu telle birleştirilirse akım, direnci neredeyse sıfır olan telden geçer. Buna kısa devre denir.', ipucu: 'Soldaki ampulün iki ucunu telle birleştir.' },
    { id: 8, ad: 'Sigortayı attırma', konu: 'Elektrik güvenliği', tahta: 'uckol', V: 12, sigorta: 5, stok: ['R3', 'R4', 'R6', 'R12', 'R12'], hak: 5, iki: 2, hedef: [{ t: 'Üç kolda da akım olsun', f: r => r.el.every(e => e.I > .01) }, { t: 'Toplam güç en az 60 W olsun', f: r => r.V * r.I > 59.8 }],
      is: 'Dirençler, aynı kaynağa takılan ısıtıcılar gibi çalışır. Üç kolu da doldur ve en az 60 W güç al. Sigorta 5 A’dan fazlasında atar.', fikir: 'Paralel her yeni kol ana akımı artırır. Prize çok cihaz takılınca sigortanın atması bundandır.', ipucu: '12 V ile 60 W için tam 5 A gerekir. Her kolun akımını 12 V / R ile bul, toplamı 5 A yap.' },
    { id: 9, ad: 'Eşdeğer direnç', konu: 'Seri ve paralel birlikte', tahta: 'catal', V: 12, stok: ['R4', 'R6', 'R12', 'R12'], hak: 4, iki: 2, tahmin: 'U0', hedef: [akim(1.5)],
      is: 'Dirençleri yerleştir ve ana koldan tam 1,5 A geçir.', fikir: 'Paralel iki direncin eşdeğeri, küçük olanından da küçüktür. Seri direnç bunun üstüne eklenir.', ipucu: 'Toplam 12 / 1,5 = 8 Ω olmalı. Önce paralel kısmı hesapla: 6 Ω ile 12 Ω paralel bağlanınca 4 Ω eder.' },
    { id: 10, ad: 'Kapalı kutu', konu: 'Direnci ölçerek bulma', tahta: 'ikikol', V: 12, sabit: { 0: 'X' }, kutu: [6, 8, 10, 12], stok: ['R5', 'R6', 'R8', 'R10', 'R12'], hak: 4, iki: 2, gizle: true, hedef: [{ t: 'İki koldan eşit akım geçsin', f: r => r.el[1].I > .01 && yakin(r.el[0].I, r.el[1].I) }],
      is: 'Üst kolda, direnci bilinmeyen bir kutu var. Ölçüm yap, direncini bul ve alt kola aynı dirençten tak.', fikir: 'Gerilimi ve akımı ölçersen direnci bulursun: R = V / I.', ipucu: 'Önce alt kolu boş bırakıp anahtarı kapat. Kaynağın gösterdiği akım yalnızca kutunun akımıdır.' },
    { id: 11, ad: 'Biri parlak, ikisi sönük', konu: 'Akımın kollara ayrılması', tahta: 'catal', V: 5, Vs: [1, 20], stok: ['L', 'L', 'L', 'tel', 'R12'], hak: 5, iki: 2, hedef: [{ t: 'Bir ampul tam parlaklıkta yansın', f: r => amp(r).filter(parlak).length === 1 }, { t: 'İki ampul eşit ve sönük yansın', f: r => { const s = amp(r).filter(e => e.U > 1 && e.U < 4); return s.length === 2 && yakin(s[0].U, s[1].U); } }],
      is: 'Üç ampulü yerleştir, gerilimi ayarla: biri tam parlaklıkta, öteki ikisi eşit ve sönük yansın.', fikir: 'Ana koldaki ampulden bütün akım geçer. Akım kollarda ikiye bölününce oradaki ampuller sönük kalır.', ipucu: 'Ana koldaki ampul 6 V alırsa akımı 0,5 A’dir. Kollardan 0,25’er A geçer, oradaki ampuller 3’er V alır.' },
    { id: 12, ad: 'Evin tesisatı', konu: 'Son sınav', tahta: 'ev', V: 12, sigorta: 1.5, stok: ['L', 'L', 'R12', 'R12', 'R6', 'tel', 'tel'], hak: 5, iki: 2, bagimsiz: true, hedef: [hepsi(2), { t: 'Biri sökülünce öteki aynı yanmayı sürdürsün', bag: 1, f: (r, g, yer) => { const L = amp(r); return L.length === 2 && L.every(e => { const q = coz(g, yer, r.V, [e.i]); return amp(q).filter(x => x.i !== e.i).every(parlak); }); } }],
      is: 'Kaynak 12 V, ampuller 6 V’luk. İkisini de tam parlaklıkta yak; birini sökünce öteki etkilenmesin. Sigorta 1,5 A.', fikir: 'Evlerde lambalar paralel bağlanır; biri sönünce ötekiler yanmayı sürdürür.', ipucu: 'Her ampulü ayrı bir kola koy ve fazla 6 V’u alacak direnci aynı kola, ampulle seri bağla.' }
  ];

  /* ---------- devreyi çalıştır ---------- */
  function calistir(g, yer, V) {
    const r0 = coz(g, yer, V), sin = g.sigorta || SIGORTA; let r = r0; const yanan = [], sigorta = Math.abs(r0.I) > sin * 1.005;
    if (!sigorta) for (let k = 0; k < 6; k++) { const y = amp(r).filter(e => Math.abs(e.U) > AMPUL.yan && !yanan.includes(e.i)); if (!y.length) break; yanan.push(...y.map(e => e.i)); r = coz(g, yer, V, yanan); }
    const son = sigorta ? { V, I: 0, el: r0.el.map(e => ({ ...e, U: 0, I: 0, P: 0 })), tel: r0.tel.map(e => ({ ...e, I: 0 })) } : r, tamam = g.hedef.map(h => !sigorta && !yanan.length && h.f(r0, g, yer));
    return { ilk: r0, son, sigorta, sinir: sin, yanan, kisa: sigorta && V / Math.abs(r0.I) < .05, tamam, ok: tamam.every(Boolean), Req: r0.I ? V / r0.I : Infinity };
  }

  /* ---------- tahmin sorusu ---------- */
  function tahminDeger(g, r0) { const t = g.tahmin || 'I'; return t === 'P' ? { ad: 'Kaynağın verdiği güç kaç watt olur?', b: ' W', d: r0.V * r0.I } : t[0] === 'U' ? { ad: 'Soldaki dirence kaç volt düşer?', b: ' V', d: Math.abs(r0.el[+t[1]].U) } : { ad: 'Ana koldan kaç amper geçer?', b: ' A', d: Math.abs(r0.I) }; }
  function tahminler(g, yer, V) {
    const r = coz(g, yer, V), t = tahminDeger(g, r), R = r.el.filter(e => e.p && e.p.R > .01 && e.p.R < 1e6).map(e => e.p.R); if (!R.length) return null; const top = R.reduce((a, b) => a + b, 0), par = 1 / R.reduce((a, b) => a + 1 / b, 0), k = g.tahmin === 'P' ? V : 1;
    const A = t.b === ' V' ? [V / 2, V, V * R[0] / top, V / 4] : [V / top * k, V / par * k, V / Math.max(...R) * k, V / Math.min(...R) * k]; const d = t.d > .001 && t.d < 50 * k ? t.d : null, L = d == null ? [] : [d];
    for (const x of A.concat(A[0] * 2, A[0] / 2, A[0] * 3, A[0] * 1.5)) if (L.length < 3 && x > 0 && !L.some(y => Math.abs(x - y) < .13 * Math.max(x, y) || tr(x) === tr(y))) L.push(x);
    return { soru: t.ad, sec: L.sort((a, b) => a - b).map(x => ({ v: x, y: tr(x) + t.b })), dogru: d == null ? null : tr(d) + t.b };
  }

  /* ---------- günün devresi (herkese aynı) ---------- */
  function gunluk(gun) {
    let s = 7; for (const c of gun) s = (Math.imul(s, 31) + c.charCodeAt(0)) >>> 0; const R = () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ (s >>> 15), s | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const D = [2, 3, 4, 6, 8, 10, 12, 15, 20, 24, 30], req = (a, b, c, d) => a + (b + c) * d / (b + c + d);
    for (let k = 0; k < 4000; k++) {
      const V = [12, 18, 24][Math.floor(R() * 3)], st = Array.from({ length: 5 }, () => D[Math.floor(R() * D.length)]); if (new Set(st).size < 4) continue; const q = req(...st), I = V / q; if (Math.abs(q - Math.round(q)) > 1e-6 || Math.abs(I * 20 - Math.round(I * 20)) > 1e-6 || I < .3 || I > 4) continue;
      const iyi = new Set(); for (const a of [0, 1, 2, 3, 4]) for (const b of [0, 1, 2, 3, 4]) for (const c of [0, 1, 2, 3, 4]) for (const d of [0, 1, 2, 3, 4]) if (new Set([a, b, c, d]).size === 4 && yakin(V / req(st[a], st[b], st[c], st[d]), I)) iyi.add(st[a] + '|' + [st[b], st[c]].sort() + '|' + st[d]); if (iyi.size > 1) continue;
      return { id: 0, gun, ad: 'Günün devresi', konu: 'Herkese aynı devre', tahta: 'gun', V, stok: st.slice().sort((a, b) => a - b).map(x => 'R' + x), hak: 5, iki: 2, tahmin: 'U0', hedef: [akim(I)], cozum: [st[0], st[1], st[2], st[3]].map(x => 'R' + x),
        is: 'Kaynak ' + V + ' V. Dirençleri yerleştir ve ana koldan tam ' + tr(I) + ' A geçir. Bir direnç fazla.', fikir: 'Önce gereken eşdeğer direnci bul, sonra parçaları ona göre dene.', ipucu: 'Eşdeğer direnç ' + tr(q) + ' Ω olmalı. Ana koldaki dirençle başla.' };
    }
    return null;
  }
  const baslat = g => { const x = { ...g }; if (g.kutu) x.sabit = { 0: 'X' + g.kutu[Math.floor(Math.random() * g.kutu.length)] }; return x; };
  const N = { GOREV, TAHTA, HAT, ANA, BOY, AMPUL, SIGORTA, parca, teller, coz, calistir, tahminler, gunluk, baslat, amp, parlak, tr };
  if (typeof module !== 'undefined') module.exports = N; else kok.BFY_DEVRE = N;
})(this);
