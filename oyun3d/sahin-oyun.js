/* BFY · Şahin Kuvvet Görevi — oyun akışı, ayarlar, sürüş, sonuç paneli. Fizik: sahin-fizik.js, 3B çizim: sahin3d.js, ses: sahin-ses.mjs */
(function () {
  'use strict';
  const N = window.BFY_SAHIN, $ = id => document.getElementById(id), tr = N.tr, kis = N.kis;
  const cv = $('game'), ctx = cv.getContext('2d'), stage = $('stage'), oyun = $('oyun');
  const GRUP = [['Net kuvvet', [1, 2, 3]], ['Fren ve sürtünme', [4, 5, 6]], ['Yol koşulları', [7, 8, 9]], ['Usta sürücü', [10, 11, 12]]];

  /* ---------- kayıt, rütbe, rozet ---------- */
  const RUTBE = [[0, 'Çırak'], [3000, 'Ehliyetli'], [9000, 'Usta Sürücü'], [20000, 'Pist Mühendisi'], [40000, 'Şahin Efsanesi']];
  const ROZET = [['ilk', '🚗', 'İlk Gaz'], ['tahmin', '🔮', 'Doğru Tahmin'], ['hizli', '⚡', 'Üst Üste 5 İlk Deneme'], ['yildiz', '⭐', 'Bir Görevde 3 Yıldız'], ['denge', '⚖️', 'Sıfır Net Kuvvet'], ['fren', '🛑', 'Tam Çizgide'], ['iz', '🔎', 'İz Dedektifi'], ['viraj', '🏁', 'Viraj Ustası'], ['yari', '🧭', 'Yarı Yol: 6 görev'], ['halat', '🪢', 'Kopmayan Halat'], ['quiz', '🧠', 'Kuvvet Bilgini'], ['hepsi', '🎓', '12 Görev Tamam']];

  const st = { best: 0, total: 0, badges: [], yildiz: {}, deneme: {}, puan: {}, gun: null, gunSeri: 0, seri: 0 };
  try { const s = JSON.parse(localStorage.getItem('bfy_sahin_v1')); if (s) for (const k in st) if (s[k]) st[k] = s[k]; } catch (e) { }
  const kaydet = () => { try { localStorage.setItem('bfy_sahin_v1', JSON.stringify(st)); } catch (e) { } };
  const rutbe = t => RUTBE.filter(r => t >= r[0]).pop()[1], topla = o => Object.values(o).reduce((a, b) => a + b, 0);
  const acik = g => g.id === 1 || st.yildiz[g.id] || st.yildiz[g.id - 1] || (st.deneme[g.id - 1] || 0) >= 3;
  const yildizlar = (n, cls = '') => '<span class="yz ' + cls + '" aria-label="' + n + ' yıldız">' + [0, 1, 2].map(i => '<i class="' + (i < n ? 'dolu' : '') + '">★</i>').join('') + '</span>';
  const gunAd = (k = 0) => { const d = new Date(); d.setDate(d.getDate() - k); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };


  /* ---------- durum ---------- */
  let g = N.GOREV.find(x => acik(x) && !st.yildiz[x.id]) || N.GOREV[0], durum = 'start', sesli = true, son = 0, balon = '', balonT = 0, balonS = '', s;
  const kur = () => { s = { T: g.sefer(), i: 0, L: [], tahmin: null, basladi: false, yildiz: 0, r: null }; sahneKur(0); };
  function sahneKur(i) { const S = s.T[i]; Object.assign(s, { i, S, v: S.ayar.map(A => A.bas), sec: 0, faz: 'ayar', atis: 0, son: null, yeni: false, ac: 0, ilk: null, iz: [] }); s.on = N.dene(S, s.v); }
  kur();
  const olay3d = (t, a) => { for (const k of ['on', 'ses']) try { if (window.BFY_GAME[k]) window.BFY_GAME[k](t, a); } catch (e) { console.error(e); } };
  const suren = () => s.son && (s.faz !== 'ayar' || s.yeni) ? s.son : s.on, an = () => { const r = suren(); return r.an(r === s.son ? s.ac : 0); };   // yeni: son denemeden beri ayara dokunulmadı

  /* ---------- ses: kısa notalar; motor ve lastik kaydı sahin-ses.mjs'te ---------- */
  let ac = null;
  function sesKur() { if (ac) { if (ac.state === 'suspended') ac.resume(); return; } try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { ac = null; } }
  function nota(f, t0, sure, tip = 'sine', v = .14, f2) { if (!ac || !sesli) return; const o = ac.createOscillator(), a = ac.createGain(), t = ac.currentTime + t0; o.type = tip; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + sure); a.gain.setValueAtTime(v, t); a.gain.exponentialRampToValueAtTime(.001, t + sure); o.connect(a); a.connect(ac.destination); o.start(t); o.stop(t + sure + .02); }
  const tik = () => nota(760, 0, .025, 'square', .03);

  /* ---------- ayarlar ---------- */
  const aktif = () => durum === 'play' && s.faz === 'ayar', su = () => s.S.ayar[s.sec];
  function ayarla(v) { if (!aktif()) return; const A = su(); v = kis(Math.round((v - A.min) / A.step) * A.step + A.min, A.min, A.max); v = Math.round(v * 100) / 100; if (v === s.v[s.sec]) return; s.v[s.sec] = v; s.on = N.dene(s.S, s.v); s.yeni = false; s.ac = 0; if (balonS === 'kotu') balon = ''; tik(); ayarYaz(); }
  function ayarYaz() {
    const A = su(), v = s.v[s.sec], r = $('ayAra'); $('ayAd').textContent = A.ad; $('ayDeg').textContent = A.yaz(v); r.min = A.min; r.max = A.max; r.step = A.step; r.value = v; r.setAttribute('aria-label', A.ad); r.setAttribute('aria-valuetext', A.yaz(v)); r.disabled = $('ayEks').disabled = $('ayArt').disabled = !aktif();
    const c = s.S.ayar.length > 1; $('aySec').hidden = !c; if (c) $('aySec').innerHTML = s.S.ayar.map((a, i) => '<button type="button" class="ays' + (i === s.sec ? ' secili' : '') + '" data-s="' + i + '" aria-pressed="' + (i === s.sec) + '">' + a.ad + '<b>' + a.yaz(s.v[i]) + '</b></button>').join('');
  }
  const kay = k => ayarla(s.v[s.sec] + k * su().step);
  $('ayAra').addEventListener('input', e => ayarla(+e.target.value));
  $('aySec').addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (b && aktif()) { s.sec = +b.dataset.s; tik(); ayarYaz(); } });
  for (const [id, k] of [['ayEks', -1], ['ayArt', 1]]) { const b = $(id); let z = 0; const dur = () => { clearTimeout(z); z = 0; }, git = (ms) => { z = setTimeout(() => { if (!aktif()) return dur(); kay(k); git(70); }, ms); }; b.addEventListener('pointerdown', e => { e.preventDefault(); dur(); kay(k); git(380); }); for (const o of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(o, dur); b.addEventListener('contextmenu', e => e.preventDefault()); b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); kay(k); } }); }

  /* ---------- tahmin, veriler, düğme ---------- */
  function tahminYaz() {
    const q = !s.basladi && s.tahmin === null; $('thSoru').textContent = q ? 'Önce tahmin et: ' + g.tah.soru : s.S.is; $('veri').innerHTML = q ? '' : s.S.veri.map(x => '<span>' + x[0] + ' <b>' + x[1] + '</b></span>').join(''); $('veri').hidden = q;
    $('thSec').innerHTML = q ? g.tah.sec.map((x, i) => '<button type="button" class="th" data-t="' + i + '">' + x + '</button>').join('') : ''; $('tahmin').classList.toggle('soruda', q);
  }
  $('thSec').addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (!b || durum !== 'play' || s.basladi) return; s.tahmin = +b.dataset.t; nota(420, 0, .05, 'triangle', .1); tahminYaz(); });
  const FIIL = { hizlan: 'Gaza bas', durak: 'Yola çık', sabit: 'Sür', fren: 'Sür', iz: 'Karşılaştır', viraj: 'Viraja gir' };
  function dugme() { const b = $('bCal'), sonS = s.i === s.T.length - 1; b.textContent = s.faz === 'ara' ? sonS ? 'Sonucu gör' : 'Sıradaki sahne' : s.faz === 'sur' ? 'Yolda' : s.atis ? 'Yeniden dene' : FIIL[s.S.tur]; b.disabled = s.faz === 'sur' || s.faz === 'bit'; stage.classList.toggle('suruyor', s.basladi); }
  function soyle(x, t = 1.2, c = '') { balon = x; balonT = t; balonS = c; }
  const yenile = () => { tahminYaz(); dugme(); ayarYaz(); };

  /* ---------- sürüş ---------- */
  function calistir() {
    if (durum !== 'play') return; sesKur();
    if (s.faz === 'ayar') { if (!s.basladi) { s.basladi = true; if (g.id) { st.deneme[g.id] = (st.deneme[g.id] || 0) + 1; kaydet(); } } s.son = N.dene(s.S, s.v); s.yeni = true; s.ac = 0; s.faz = 'sur'; s.atis++; if (!s.ilk) s.ilk = s.son; balon = ''; olay3d('kalk', s.son); yenile(); }
    else if (s.faz === 'ara') { if (s.i < s.T.length - 1) { sahneKur(s.i + 1); balon = ''; olay3d('sahne'); yenile(); } else bitir(); }
  }
  const PUAN = [600, 380, 200];
  function vardi() {
    const r = s.son; s.iz.push(r);
    if (r.ok) { s.L.push({ ok: true, atis: s.atis, ilk: s.ilk, son: r }); st.seri = s.atis === 1 ? (st.seri || 0) + 1 : 0; if (st.seri >= 5) ver('hizli'); s.faz = 'ara'; soyle((s.atis === 1 ? 'İlk denemede! ' : '') + r.msj, 5, 'iyi'); [660, 880, 1320].forEach((f, i) => nota(f, i * .07, .2)); olay3d('vur', r); }
    else { st.seri = 0; nota(240, 0, .3, 'triangle', .13, 130); olay3d('iska', r); if (s.atis >= N.ATIS) { s.L.push({ ok: false, atis: s.atis, ilk: s.ilk, son: r }); s.v = s.S.coz.slice(); s.son = N.dene(s.S, s.v); s.ac = s.son.T; s.faz = 'ara'; soyle('Deneme hakkın bitti. Doğru ayar: ' + s.S.ayar.map((A, i) => A.yaz(s.v[i])).join(', '), 6, 'kotu'); } else { s.faz = 'ayar'; soyle(r.msj, 6, 'kotu'); } }
    yenile();
  }
  function adim(dt) { if (balonT > 0 && (balonT -= dt) <= 0) balon = ''; if (durum === 'play' && s.faz === 'sur') { s.ac += dt * s.son.hiz; if (s.ac >= s.son.T) { s.ac = s.son.T; vardi(); } } }

  /* ---------- görev listesi ve kısa bilgi ---------- */
  function kapat() { $('sonuc').hidden = true; $('bitis').hidden = true; oyun.classList.remove('sonuclu'); stage.classList.remove('bitti', 'oynuyor'); balon = ''; }
  function liste() {
    durum = 'start'; kapat(); kur(); $('ozet').innerHTML = '<b>' + topla(st.yildiz) + '</b> / 36 yıldız<span>' + rutbe(st.total) + '</span>'; const bug = st.gun && st.gun.gun === gunAd();
    let h = '<button type="button" class="gk gunluk" data-g="0"><span class="no">★</span><b>Günün sürüşü</b><span class="kilit">' + (bug ? 'Bugünkünü yaptın: ' + st.gun.puan + ' puan. ' : 'Herkese aynı beş sahne, her gün yenisi. ') + (st.gunSeri > 1 && st.gun && (bug || st.gun.gun === gunAd(1)) ? st.gunSeri + ' gündür üst üste oynuyorsun.' : '') + '</span></button>';
    for (const [ad, L] of GRUP) { h += '<div class="gz ust"><h3>' + ad + '</h3><div class="gl">'; for (const id of L) { const x = N.GOREV[id - 1], a = acik(x); h += '<button type="button" class="gk" data-g="' + id + '"' + (a ? '' : ' disabled') + '><span class="no">' + id + '</span><b>' + x.ad + '</b>' + (a ? yildizlar(st.yildiz[id] || 0) : '<span class="kilit">Kilitli</span>') + '</button>'; } h += '</div></div>'; }
    $('gorevler').innerHTML = h; $('ekranListe').hidden = false; $('ekranBilgi').hidden = true; $('menu').hidden = false; $('menu').scrollTop = 0; stage.classList.add('menude');
  }
  $('gorevler').addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (!b) return; const x = +b.dataset.g ? N.GOREV[b.dataset.g - 1] : N.gunluk(gunAd()); if (x) bilgi(x); });
  const adi = () => g.id ? 'Görev ' + g.id : 'Bugün';
  function hazirla(x) { g = x; kur(); yenile(); olay3d('sahne'); }
  function bilgi(x) {
    durum = 'start'; hazirla(x); kapat(); $('bNo').textContent = adi() + ' · ' + g.konu; $('bAd').textContent = g.ad; $('bIs').textContent = g.is; $('bFikir').textContent = g.fikir; const n = s.T.length;
    const L = [(n - 1) + ' / ' + n + ' sahneyi çöz <small>her birinde ' + N.ATIS + ' denemen var</small>', 'Hepsini ilk denemede çöz'];
    $('bHedef').innerHTML = L.concat('Soruyu önceden doğru bil <small>başlamadan önce seçersin</small>').map(x => '<li><i>★</i>' + x + '</li>').join('');
    $('ekranListe').hidden = true; $('ekranBilgi').hidden = false; $('menu').hidden = false; stage.classList.add('menude'); $('menu').scrollTop = 0;
  }
  function basla() {
    sesKur(); if (innerHeight < 480 && innerWidth > innerHeight && !tam()) $('dTam').click();   // yan tutulan telefonda sayfaya sığmaz
    hazirla(g); kapat(); durum = 'play'; $('menu').hidden = true; stage.classList.remove('menude'); stage.classList.add('oynuyor'); if (document.activeElement) document.activeElement.blur();
    if (!tam()) { const r = stage.getBoundingClientRect(), u = document.querySelector('.clarity-header'), a = u ? Math.max(0, u.getBoundingClientRect().bottom) : 0; if (r.bottom > innerHeight || r.top < a) scrollTo({ top: scrollY + r.top - (u ? u.offsetHeight : 0) - 10, behavior: 'smooth' }); }
    yenile();
  }

  /* ---------- neden böyle oldu? ---------- */
  function neden(r, th) {
    const A = [r.n + ' sahnenin <b>' + r.gecti + '</b> tanesini çözdün.' + (r.ince ? ' Hepsi ilk denemede.' : '')], k = s.L.map((x, i) => [x, i]).filter(x => x[0].atis > 1 || !x[0].ok).slice(0, 2);
    for (const [x, i] of k) A.push('<b>' + (i + 1) + '. sahne:</b> İlk denemende ' + s.T[i].ayar.map((a, j) => a.ad.toLocaleLowerCase('tr') + ' ' + a.yaz(x.ilk.v[j])).join(', ') + ' seçtin. ' + x.ilk.msj + '. <b>Çözüm:</b> ' + s.T[i].acik); if (!k.length) A.push(s.T[r.n - 1].acik);
    A.push((s.tahmin === null ? 'Soru: ' : th ? 'Tahminin doğruydu. ' : 'Tahminin yanlıştı. ') + (s.tahmin === null ? g.tah.soru + ' ' : '') + g.tah.acik); return A;
  }
  function cetvel() { return '<h3>Sahne sahne</h3><table class="ct"><tr><th>Sahne</th><th>Doğru ayar</th><th>İlk denemen</th><th>Deneme</th></tr>' + s.L.map((x, i) => { const A = s.T[i].ayar, y = v => A.map((a, j) => a.yaz(v[j])).join(', '); return '<tr><td>' + (i + 1) + (x.ok ? ' ✓' : ' ✗') + '</td><td>' + y(s.T[i].coz) + '</td><td>' + y(x.ilk.v) + '</td><td>' + x.atis + '</td></tr>'; }).join('') + '</table>'; }
  /* sonuç çizimi: hız–zaman ya da hız–konum grafiği, virajda kuş bakışı */
  const TAM = r => { const L = []; for (let i = 0; i <= 160; i++) L.push(r.an(r.T * i / 160)); return L; };
  function sema(S, r, ilk) {
    const f = v => v.toFixed(1), A = TAM(r), B = ilk ? TAM(ilk) : null;
    if (S.R) { /* yol kuş bakışı */
      const X0 = S.D - 34, U = A.concat(B || []).filter(q => q.x > X0), xs = U.map(q => q.X), zs = U.map(q => q.Z), a = Math.min(...xs) - 6, b = Math.max(...xs) + 8, c = Math.min(...zs) - 8, d = Math.max(...zs) + 8, k = Math.min(520 / (b - a), 330 / (d - c)), W = 560, H = (d - c) * k + 20, P = q => f((q.X - a) * k + (W - (b - a) * k) / 2) + ' ' + f((q.Z - c) * k + 10), yol = L => 'M' + L.filter(q => q.x > X0).map(P).join('L'), Y = []; for (let x = X0 - 10; x < S.D + S.R * S.aci * Math.PI / 180 + 30; x += 2) Y.push(Object.assign({ x: x + 11 }, N.yer(S, x)));
      return '<svg viewBox="0 0 ' + W + ' ' + f(H) + '" role="img" aria-label="Virajın kuş bakışı görünüşü ve izlenen yol"><path class="yl" stroke-width="' + f(8 * k) + '" d="' + yol(Y) + '"/>' + (B ? '<path class="he" d="' + yol(B) + '"/>' : '') + '<path class="se" d="' + yol(A) + '"/></svg>';
    }
    const kon = S.tur !== 'hizlan' && S.tur !== 'sabit', H = A.concat(B || []), X = q => kon ? q.x : q.t, x0 = Math.min(...H.map(X)), x1 = Math.max(...H.map(X), kon ? S.D : 0), vm = Math.max(...H.map(q => q.v)), W = 560, HH = 300, sx = 48, ax = 34, dx = (W - sx - 14) / (x1 - x0 || 1), gu = v => { const p = Math.pow(10, Math.floor(Math.log10(v))), m = v / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; }, dv = gu(vm / 4), vt = Math.ceil(vm / dv + .15) * dv, dy = (HH - ax - 26) / vt, P = q => f(sx + (X(q) - x0) * dx) + ' ' + f(HH - ax - q.v * dy), yol = L => 'M' + L.map(P).join('L'); let h = '<svg viewBox="0 0 ' + W + ' ' + HH + '" role="img" aria-label="' + (kon ? 'Hız konum' : 'Hız zaman') + ' grafiği">';
    for (let v = 0; v <= vt + 1e-6; v += dv) { const y = f(HH - ax - v * dy); h += '<path class="iz" d="M' + sx + ' ' + y + 'H' + (W - 14) + '"/><text x="' + (sx - 7) + '" y="' + (+y + 4) + '" text-anchor="end">' + tr(v) + '</text>'; }
    const st_ = gu((x1 - x0) / 6), sif = kon ? S.D : 0; for (let k = Math.ceil((x0 - sif) / st_); k * st_ + sif <= x1 + .01; k++) h += '<text x="' + f(sx + (k * st_ + sif - x0) * dx) + '" y="' + (HH - ax + 17) + '" text-anchor="middle">' + tr(k * st_) + '</text>';
    h += '<path class="ek" d="M' + sx + ' 14V' + (HH - ax) + 'H' + (W - 14) + '"/><text class="bs" x="' + sx + '" y="11">Hız (m/s)</text><text class="bs" x="' + (W - 14) + '" y="' + (HH - 2) + '" text-anchor="end">' + (kon ? S.tur === 'durak' ? 'Durağa göre konum (m)' : 'Çizgiye göre konum (m)' : 'Zaman (s)') + '</text>'; if (kon) h += '<path class="sn2" d="M' + f(sx + (S.D - x0) * dx) + ' 16V' + (HH - ax) + '"/>';
    return h + (B ? '<path class="he" d="' + yol(B) + '"/>' : '') + '<path class="se" d="' + yol(A) + '"/></svg>';
  }

  /* ---------- bitiş ---------- */
  let paylas = { ok: false, puan: 0 }, yeniRozet = [];
  const ver = id => { if (!st.badges.includes(id)) { st.badges.push(id); yeniRozet.push(ROZET.find(x => x[0] === id)); } };
  function bitir() {
    const c = s.L.filter(x => x.ok), m = s.T.length, r = { n: m, gecti: c.length, ok: c.length >= m - 1, ince: c.length === m && c.every(x => x.atis === 1), p: c.reduce((a, x) => a + PUAN[x.atis - 1], 0) * (g.id ? 3 / m : 1) };
    s.faz = 'bit'; s.r = r; yenile(); const ok = r.ok, th = s.tahmin === g.tah.d, n = ok ? 1 + r.ince + th : 0, gun = !g.id, puan = ok ? Math.round(r.p + (th ? 150 : 0) + (n === 3 ? 300 : 0)) : 0; let rekor = false, ilkGun = false; s.yildiz = n;
    if (ok) {
      ver('ilk'); if (th) ver('tahmin'); if (n === 3) ver('yildiz'); if (g.id === 3) ver('denge'); if (g.id === 4) ver('fren'); if (g.id === 6) ver('iz'); if (g.id === 7) ver('viraj'); if (g.id === 10) ver('halat');
      if (gun) { if (!st.gun || st.gun.gun !== g.gun) { ilkGun = true; st.gunSeri = st.gun && st.gun.gun === gunAd(1) ? (st.gunSeri || 1) + 1 : 1; st.gun = { gun: g.gun, puan }; } } else { rekor = puan > (st.puan[g.id] || 0); st.puan[g.id] = Math.max(puan, st.puan[g.id] || 0); st.yildiz[g.id] = Math.max(st.yildiz[g.id] || 0, n); const k = N.GOREV.filter(x => st.yildiz[x.id]).length; if (k >= 6) ver('yari'); if (k === 12) ver('hepsi'); }
      if (!gun || ilkGun) st.total += puan; st.best = Math.max(st.best, topla(st.puan)); [523, 659, 784].forEach((f, i) => nota(f, i * .09, .18));
    } else nota(300, 0, .4, 'triangle', .14, 120);
    kaydet(); paylas = { ok, puan }; const yeni = yeniRozet; yeniRozet = [];
    const bas = r.gecti + ' / ' + r.n + ' sahne' + (ok ? '' : ', ' + (r.n - 1) + ' gerekli'), aciklama = neden(r, th), sonraki = g.id ? N.GOREV[g.id] : null;
    durum = 'end'; balon = ''; stage.classList.remove('oynuyor'); stage.classList.add('bitti'); const ileri = sonraki && acik(sonraki);
      $('bitis').className = 'bitis ' + (ok ? 'iyi' : 'kotu'); $('btBas').textContent = bas; $('btYildiz').innerHTML = ok ? yildizlar(n, 'buyuk') : ''; $('btSonraki').hidden = !ileri; $('btSonraki').classList.toggle('alt', !ok); $('btTekrar').classList.toggle('alt', !!(ok && ileri)); $('bitis').hidden = false;
      $('snBas').textContent = bas; $('snAcik').innerHTML = aciklama.map(x => '<p>' + x + '</p>').join('');
      $('snPuan').innerHTML = ok ? '<b>+' + puan + '</b> puan' + (rekor ? ' <em>bu görevde rekorun</em>' : '') + '<span>' + (gun ? ilkGun ? st.gunSeri > 1 ? st.gunSeri + ' gündür üst üste oynuyorsun' : 'Yarın yeni sahneler var' : 'Bugünün puanı ilk başarındır: ' + st.gun.puan : 'Görev toplamın ' + topla(st.puan) + ' · ' + rutbe(st.total)) + '</span>' : g.id ? '<span>Bu görevde ' + st.deneme[g.id] + '. deneme</span>' : '';
    const kt = s.L.findIndex(x => x.atis > 1 || !x.ok), gi = kt < 0 ? s.L.length - 1 : kt, S = s.T[gi]; $('snGraf').innerHTML = '<p class="lej"><span class="d1"><i></i>' + (gi + 1) + '. sahnede doğru sürüş</span>' + (kt < 0 ? '' : '<span class="h"><i></i>İlk denemen</span>') + '</p>' + sema(S, N.dene(S, S.coz), kt < 0 ? null : s.L[gi].ilk); $('snCetvel').innerHTML = cetvel(); $('snNot').textContent = S.R ? 'Hız sınırı aşılınca araç daha büyük yarıçaplı bir yol çizer.' : S.tur === 'hizlan' || S.tur === 'sabit' ? 'Hız–zaman grafiğinin eğimi ivmedir. Alttaki alan alınan yoldur.' : 'Hız sabit ivmeyle azalırken hız–konum çizgisi eğri çıkar: v², yolla doğru orantılı azalır.';
      $('snYeni').innerHTML = yeni.length ? 'Yeni rozet: ' + yeni.map(x => x[1] + ' ' + x[2]).join(' · ') : ''; $('snYeni').hidden = !yeni.length; $('snRozet').innerHTML = ROZET.map(x => '<span title="' + x[2] + '" class="' + (st.badges.includes(x[0]) ? 'var' : '') + '">' + x[1] + '</span>').join('');
      $('snPaylas').hidden = !ok; soru(); $('paylasMenu').hidden = true; $('sonuc').hidden = false; $('sonuc').scrollTop = 0; oyun.classList.add('sonuclu');
  }

  /* ---------- göstergeler ---------- */
  const yaz = (el, v) => { if (el._v !== v) { el._v = v; el.textContent = v; } }, H = {}; ['h1', 'h2', 'h3', 'h4', 'hGorev', 'hGez', 'ipucu', 'gHiz', 'gKm', 'gIv', 'gYol', 'gYolA'].forEach(i => H[i] = $(i));
  function hud() {
    yaz(H.hGorev, adi()); yaz(H.hGez, g.ad); yaz(H.h1, (s.i + 1) + ' / ' + s.T.length); yaz(H.h2, Math.min(N.ATIS, s.atis + (s.faz === 'ayar' ? 1 : 0)) + ' / ' + N.ATIS); yaz(H.h3, s.L.filter(x => x.ok).length + ''); yaz(H.h4, Math.round(s.L.reduce((a, x) => a + (x.ok ? PUAN[x.atis - 1] : 0), 0) * (g.id ? 3 / s.T.length : 1)) + '');
    const q = an(), S = s.S, v1 = v => v.toFixed(1).replace('.', ',').replace('-', '−'), gizli = S.tur === 'iz' && s.faz === 'ayar' && !s.yeni; yaz(H.gHiz, gizli ? '?' : v1(q.v)); yaz(H.gKm, gizli ? 'km/sa' : Math.round(q.v * 3.6) + ' km/sa'); yaz(H.gIv, v1(s.faz !== 'sur' ? 0 : q.F && q.F.yan ? q.F.mer / (S.m + (S.yuk || 0)) : q.a)); const bz = S.tur === 'sabit' || q.F && q.F.yan; yaz(H.gYolA, bz ? 'Geçen süre' : 'Çizgiye'); yaz(H.gYol, bz ? v1(q.t) + ' s' : tr(Math.max(0, S.D - q.x), 0) + ' m');
    yaz(H.ipucu, balon); H.ipucu.hidden = !balon; stage.classList.toggle('mesaj', !!balon); H.ipucu.classList.toggle('kotu', balonS === 'kotu'); H.ipucu.classList.toggle('iyi', balonS === 'iyi');
  }
  let tzA = 0; const FONT = '"Plus Jakarta Sans",Arial';
  /* arabanın görüneceği boş alan; 3B kamera da bunu kullanır */
  function alan() { const w = stage.clientWidth || 1, h = stage.clientHeight || 1, z = $('tezgah').offsetHeight; if (z && z !== tzA) { tzA = z; stage.style.setProperty('--tz', z + 'px'); } const dar = innerWidth <= 760, alcak = h < 440; return { w, h, ust: alcak ? 50 : dar ? 140 : 84, alt: h - (tzA || 150) - (alcak ? 8 : 16), dar, alcak, gx: w / 2 }; }
  let dolu = [];
  function etiket(x, y, m, o = {}) { const c = ctx, p = o.p || 13, a = alan(); c.font = '800 ' + p + 'px ' + FONT; const w = c.measureText(m).width + 14, h = p + 10; x = kis(x, w / 2 + 3, a.w - w / 2 - 3); for (let k = 0; k < 6; k++) { const z = dolu.find(q => Math.abs(q[0] - x) < (q[2] + w) / 2 + 2 && Math.abs(q[1] - y) < (q[3] + h) / 2 + 1); if (!z) break; y = o.yukari ? z[1] - (z[3] + h) / 2 - 2 : z[1] + (z[3] + h) / 2 + 2; } y = kis(y, a.ust - 2, a.alt - 4); dolu.push([x, y, w, h]); c.fillStyle = 'rgba(8,14,18,.82)'; c.beginPath(); c.roundRect(x - w / 2, y - h / 2, w, h, 7); c.fill(); c.fillStyle = o.r || '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(m, x, y + 1); c.textBaseline = 'alphabetic'; }
  const cizgi = (a, b, r, k = 1.6, d) => { const c = ctx; c.strokeStyle = r; c.lineWidth = k; c.setLineDash(d || []); c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); c.setLineDash([]); };
  /* kuvvet oku: ekranda sabit ölçek, uzunluk en büyük kuvvete göre */
  function ok(x, y, dx, dy, r, ad, kp) { const c = ctx, L = Math.hypot(dx, dy); if (L < 3) return; const ux = dx / L, uy = dy / L, b = Math.min(13, L * .6); c.lineCap = 'round'; for (const [k, w] of [['rgba(6,12,12,.55)', 9], [r, 5.5]]) { c.strokeStyle = c.fillStyle = k; c.lineWidth = w; c.beginPath(); c.moveTo(x, y); c.lineTo(x + dx - ux * b, y + dy - uy * b); c.stroke(); const g = w > 6 ? 2 : 0; c.beginPath(); c.moveTo(x + dx + ux * g, y + dy + uy * g); c.lineTo(x + dx - ux * b - uy * (7 + g), y + dy - uy * b + ux * (7 + g)); c.lineTo(x + dx - ux * b + uy * (7 + g), y + dy - uy * b - ux * (7 + g)); c.fill(); } c.lineCap = 'butt'; etiket(x + dx * .55 + uy * 4, y + dy * .55 - 17, ad, { r, p: kp, yukari: 1 }); }
  const RKV = { motor: '#7fe3b4', sur: '#ff9d8f', dir: '#ffb98a', fren: '#ff9d8f', ag: '#9fd0ff', mer: '#7fe3b4' }, ADK = { motor: 'motor', sur: 'sürtünme', dir: 'direnç', fren: 'fren', ag: 'ağırlık bileşeni', mer: 'sürtünme' };
  function ciz() {
    const a = alan(), d = Math.min(devicePixelRatio || 1, 2), W = Math.round(a.w * d), Hh = Math.round(a.h * d), c = ctx; if (cv.width !== W || cv.height !== Hh) { cv.width = W; cv.height = Hh; } c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, a.w, a.h); dolu = [];
    const B = window.BFY_R3D && BFY_R3D.ready ? window.BFY_R3D : null, S = s.S, q = an(), kp = a.dar ? 12 : 13, D2 = B ? null : duz(a, S, q), P = B ? (x, y = 0, z = 0) => { const n = N.yer(S, x, suren()), e = S.egim || 0, k = Math.sqrt(1 - e * e), X = n.X - z * Math.sin(n.yon), Z = n.Z + z * Math.cos(n.yon); return B.proj(X * k - y * e, X * e + y * k, Z); } : D2.P;
    if (!B) D2.ciz(); if (S.islak) yagmur(a); if (durum === 'start') return;
    /* yol üstü işaretler */
    const son = suren(), dD = N.deger(S, s.v), et = (x, m, r, y = 2.7, z0 = 1, dy_ = -8, z = z0 ? s.faz === 'ayar' && !s.yeni ? -3.4 : 0 : 0) => { const t = P(x, y, z), b = P(x, 0, z); if (!t.ok || t.x < -60 || t.x > a.w + 60) return; cizgi(b, t, r, 1.6); etiket(t.x, t.y + dy_, m, { r, p: kp, yukari: dy_ < 0 }); };
    if (S.tur !== 'sabit' && !(S.tur === 'viraj' && (s.faz !== 'ayar' || s.yeni)) && !(S.ceki && S.ceki.ip)) et(S.D, S.tur === 'hizlan' ? 'çizgi: ' + N.ms(S.V) : S.tur === 'iz' ? 'izin sonu' : S.tur === 'viraj' ? 'viraj başı' : S.tur === 'durak' ? 'durak' : 'dur çizgisi', '#fff');
    if (S.tur === 'iz') et(S.D - S.iz, 'iz başı', '#fff', 1.2, 0); if (dD.d !== undefined) et(S.D - dD.d, 'fren: son ' + dD.d + ' m', '#f1ca75', s.faz === 'ayar' ? 1.6 : 3.4, 0, a.dar && s.faz === 'ayar' ? 26 : -8); if (S.gor) et(S.D - S.gor, 'ışık yandı', '#ff9d8f', 3.6);
    const es = s.iz.slice(-1)[0]; if (es && s.faz === 'ayar' && !s.yeni && /fren|durak|iz/.test(S.tur) && es.T) et(es.an(es.T).x, 'önceki', '#cfd8d4', 1.5);
    /* kuvvetler */
    if (s.faz === 'sur' && q.F) {
      const F = q.F, on = P(q.x + .15, .55, 0), ar = P(q.x - 4.35, .55, 0), ust = P(q.x - 2.1, 1.75, 0), M = Math.max(...['motor', 'sur', 'dir', 'fren', 'ag', 'mer'].map(k => Math.abs(F[k] || 0)), 1), u = Math.min(a.dar ? 74 : 150, a.w * .19), eg = Math.atan2(on.y - ar.y, on.x - ar.x), cs = Math.cos(eg), sn = Math.sin(eg), bo = v => Math.max(14, Math.abs(v) / M * u), yer_ = (k, x, y, i, v) => ok(x, y, bo(v) * i * cs, bo(v) * i * sn, RKV[k], ADK[k] + ' ' + N.N_(Math.abs(v)), kp);
      if (F.yan) { const m = P(q.x - 2.1, .5, 0), r = P(q.x - 2.1, .5, 5), L = Math.hypot(r.x - m.x, r.y - m.y) || 1; ok(m.x, m.y, (r.x - m.x) / L * u * .8, (r.y - m.y) / L * u * .8, RKV.mer, 'sürtünme ' + N.N_(F.mer), kp); }
      else { let g1 = 0, a1 = 0; if (F.motor) yer_('motor', on.x, on.y, 1, F.motor), g1++; for (const k of ['sur', 'fren', 'dir', 'ag']) if (F[k] > 0) { yer_(k, ar.x, ar.y - a1 * 34, -1, F[k]); a1++; } else if (F[k] < 0) { yer_(k, on.x, on.y - g1 * 34, 1, F[k]); g1++; } }
      if (F.net !== undefined) etiket(ust.x, Math.max(a.ust + 14, ust.y - (a.dar ? 30 : 46)), Math.abs(F.net) < 1 ? 'net kuvvet sıfır' : 'net kuvvet ' + N.N_(Math.abs(F.net)), { r: '#f1ca75', p: kp + 1, yukari: 1 });
      if (s.son.koptu && q.p.kopuk) etiket(ar.x, ar.y + 30, 'ip koptu', { r: '#ff9d8f', p: kp + 1 });
    }
    if (s.faz === 'sur' && s.son.hiz > 1) { c.font = '700 ' + kp + 'px ' + FONT; c.textAlign = 'right'; c.fillStyle = 'rgba(255,255,255,.85)'; c.fillText(tr(s.son.hiz) + '× hızlı gösterim', a.w - 14, a.alt - 34); }
    serit(a, S, q, dD, kp);
  }
  /* alttaki yol şeridi: arabanın, fren noktasının ve çizginin yeri ölçekli */
  function serit(a, S, q, dD, kp) {
    if (S.tur === 'sabit' || S.R && !S.v0 || a.alcak) return; const c = ctx, x0 = s.on.an(0).x, x1 = S.D + (S.R ? 0 : Math.max(8, S.D * .12)), L = 20, R = a.w - 20, y = a.alt - 12, X = x => kis(L + (x - x0) / (x1 - x0) * (R - L), L, R), nk = (x, r, b) => { c.fillStyle = r; c.beginPath(); c.arc(X(x), y, b, 0, 7); c.fill(); };
    c.lineCap = 'round'; cizgi({ x: L, y }, { x: R, y }, 'rgba(6,12,12,.6)', 9); cizgi({ x: L, y }, { x: R, y }, 'rgba(255,255,255,.75)', 3); c.lineCap = 'butt'; if (dD.d !== undefined) cizgi({ x: X(S.D - dD.d), y }, { x: X(S.D), y }, '#f1ca75', 4); if (S.tur === 'iz') cizgi({ x: X(S.D - S.iz), y }, { x: X(S.D), y }, '#2b2b2b', 5);
    cizgi({ x: X(S.D), y: y - 9 }, { x: X(S.D), y: y + 9 }, '#fff', 3); if (dD.d !== undefined) nk(S.D - dD.d, '#f1ca75', 6); for (const r of s.iz) if (/fren|durak|iz/.test(S.tur)) nk(r.an(r.T).x, 'rgba(255,157,143,.9)', 4); nk(q.x, '#fff', 7); nk(q.x, '#173f36', 4);
  }
  const DAM = Array.from({ length: 90 }, (_, i) => [(i * 137.5) % 97 / 97, (i * 61.8) % 89 / 89, .6 + (i * 29) % 10 / 14]);
  function yagmur(a) { const c = ctx, t = performance.now() / 1000, v = s.faz === 'sur' ? an().v : 0; c.strokeStyle = 'rgba(225,236,240,.3)'; c.lineWidth = 1.2; c.beginPath(); for (const [x, y, k] of DAM) { const X = a.w * (((x - t * v * .012 * k) % 1 + 1) % 1), Y = (a.h * ((y + t * 1.25 * k) % 1)); c.moveTo(X, Y); c.lineTo(X + 2 + v * .35 * k, Y - 17 * k); } c.stroke(); }
  /* 3B açılmayan cihazda: yandan (virajda üstten) sade çizim */
  function duz(a, S, q) {
    const c = ctx, ust = !!S.R, bos = a.alt - a.ust, k = ust ? Math.min(a.w, bos * 1.7) / 75 : Math.max(5, a.w / 46), gy = a.alt - 44, cx = a.w * (ust ? .5 : .46), cy = (a.ust + a.alt) / 2, P = ust ? (x, y = 0, z = 0) => { const n = N.yer(S, x, suren()); return { x: cx + (n.X - z * Math.sin(n.yon) - q.X) * k, y: cy + (n.Z + z * Math.cos(n.yon) - q.Z) * k, ok: true }; } : (x, y = 0) => ({ x: cx + (x - q.x + 2.1) * k, y: gy - y * k, ok: true });
    const boy = r => { c.fillStyle = r; c.fillRect(0, 0, a.w, a.h); };
    return { P, ciz() {
      if (ust) { boy('#5f7f4a'); for (const [w, r] of [[11, '#9a9384'], [8.4, S.islak ? '#34383c' : '#4b4f53']]) { c.strokeStyle = r; c.lineWidth = w * k; c.beginPath(); for (let x = q.x - 70; x < q.x + 90; x += 2) { const n = N.yer(S, x); c.lineTo(cx + (n.X - q.X) * k, cy + (n.Z - q.Z) * k); } c.stroke(); } const p = { x: cx, y: cy }; c.save(); c.translate(p.x, p.y); c.rotate(q.yon + (q.faz === 'kay' ? .35 : 0)); c.fillStyle = '#f1f0e9'; c.beginPath(); c.roundRect(-4.2 * k, -.85 * k, 4.2 * k, 1.7 * k, .35 * k); c.fill(); c.fillStyle = '#2f3d44'; c.fillRect(-1.75 * k, -.68 * k, .5 * k, 1.36 * k); c.fillRect(-3.6 * k, -.66 * k, .4 * k, 1.32 * k); c.restore(); return; }
      const e = S.egim || 0; c.save(); c.translate(cx, gy); c.rotate(-Math.asin(e)); c.translate(-cx, -gy); c.fillStyle = '#5f7f4a'; c.fillRect(-400, gy - 3, a.w + 800, a.h); c.fillStyle = S.islak ? '#34383c' : '#4b4f53'; c.fillRect(-400, gy, a.w + 800, 26); c.fillStyle = 'rgba(255,255,255,.8)'; for (let x = Math.floor((q.x - 40) / 4) * 4; x < q.x + 50; x += 4) c.fillRect(P(x).x, gy + 12, 2 * k, 2.4); if (S.tur !== 'sabit') { c.fillStyle = '#fff'; c.fillRect(P(S.D).x, gy, 5, 26); } if (S.tur === 'iz') { c.fillStyle = '#17191b'; c.fillRect(P(S.D - S.iz).x, gy + 1, S.iz * k, 4); }
      const ar = (x, r) => { const o = P(x).x, y = gy, b = L => { c.beginPath(); L.forEach(([u, w]) => c.lineTo(o - u * k, y - w * k)); c.fill(); }; c.fillStyle = r; b([[0, .4], [0, .82], [1.3, .92], [1.9, 1.4], [3.1, 1.4], [3.65, .95], [4.2, .9], [4.2, .4]]); c.fillStyle = '#2f3d44'; b([[1.5, .95], [2, 1.33], [2.45, 1.33], [2.45, .95]]); b([[2.6, .95], [2.6, 1.33], [3.05, 1.33], [3.45, .95]]); for (const u of [.85, 3.35]) { c.fillStyle = '#15181a'; c.beginPath(); c.arc(o - u * k, y - .3 * k, .3 * k, 0, 7); c.fill(); c.fillStyle = '#c9cfd2'; c.beginPath(); c.arc(o - u * k, y - .3 * k, .16 * k, 0, 7); c.fill(); } };
      if (S.ceki) { const x = cekilen(q); cizgi(P(q.x - 4.2, .5), P(x, .5), q.p.kopuk ? 'rgba(0,0,0,0)' : '#f1ca75', 2.5); ar(x, '#4c8090'); } ar(q.x, '#f1f0e9'); c.restore(); } };
  }
  /* halatın ucundaki aracın ön tamponu: ip koparsa yalnız direnciyle yavaşlar */
  const cekilen = q => { const c = s.S.ceki; if (!q.p.kopuk) return q.x - 4.2 - 5; const a = c.dir / c.m, v = q.p.v0, t = Math.min(q.t - q.p.t0, v / a); return q.p.x0 - 9.2 + v * t - .5 * a * t * t; };

  /* ---------- döngü ---------- */
  let hata3d = 0;
  function dongu(t) {
    requestAnimationFrame(dongu); const dt = Math.min(.05, (t - son) / 1000 || 0); son = t; try { adim(dt); hud(); } catch (e) { console.error(e); }
    const B = window.BFY_R3D; if (B && B.ready) { try { B.frame(dt || .016); hata3d = 0; } catch (e) { console.error(e); if (++hata3d >= 5) { B.ready = false; const c = $('g3d'); if (c) c.style.display = 'none'; } } } try { ciz(); } catch (e) { console.error(e); }
  }
  window.BFY_GAME = { get g() { return g; }, get s() { return s; }, get durum() { return durum; }, an, suren, cekilen, alan, calistir, on: null, ses: null, get sesli() { return sesli; } };

  /* ---------- düğmeler ve klavye ---------- */
  $('bBasla').onclick = basla; $('bCal').onclick = calistir; $('bGeri').onclick = liste; $('btTekrar').onclick = $('snTekrar').onclick = basla; $('btSonraki').onclick = () => bilgi(N.GOREV[g.id]); $('btMenu').onclick = $('dMenu').onclick = liste; $('dBas').onclick = () => { if (durum === 'play') { const t = s.tahmin; hazirla(g); s.tahmin = t; balon = ''; yenile(); } };
  $('dSes').onclick = function () { sesli = !sesli; this.setAttribute('aria-pressed', sesli); };
  addEventListener('keydown', e => {
    if (/TEXTAREA|SELECT/.test(e.target.tagName) || e.target.tagName === 'INPUT' && e.target.type !== 'range' || e.ctrlKey || e.metaKey || e.altKey) return; if (e.key === 'Escape') oyun.classList.remove('tam');
    if (durum === 'play') { const k = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (k) { e.preventDefault(); kay(k); return; } if (e.key === 'Tab' && !e.shiftKey && s.S.ayar.length > 1 && s.faz === 'ayar' && !/^(BUTTON|A)$/.test(e.target.tagName)) { e.preventDefault(); s.sec = (s.sec + 1) % s.S.ayar.length; ayarYaz(); return; } }
    if ((e.key === ' ' || e.key === 'Enter') && !/^(BUTTON|A)$/.test(e.target.tagName)) { if (durum === 'play') { e.preventDefault(); if (!e.repeat) calistir(); } else if (e.key === 'Enter' && !$('ekranBilgi').hidden && !$('menu').hidden) { e.preventDefault(); basla(); } }
  });
  const tam = () => !!(document.fullscreenElement || document.webkitFullscreenElement) || oyun.classList.contains('tam');
  $('dTam').onclick = () => { if (tam()) { oyun.classList.remove('tam'); if (document.fullscreenElement) document.exitFullscreen().catch(() => { }); else if (document.webkitFullscreenElement) document.webkitExitFullscreen(); } else { oyun.classList.add('tam'); const f = oyun.requestFullscreen || oyun.webkitRequestFullscreen; if (f) try { const p = f.call(oyun); if (p && p.catch) p.catch(() => { }); } catch (e) { } } };
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) oyun.classList.remove('tam'); });

  /* ---------- bonus soru ---------- */
  const SORU = window.BFY_SAHIN_SORU || []; let sirada = Math.floor(Math.random() * (SORU.length || 1));
  function soru() {
    const q = SORU[sirada++ % SORU.length]; if (!q) return; $('sqSoru').textContent = q.q; $('sqAcik').hidden = true; const kutu = $('sqSik'); kutu.innerHTML = ''; let bitti = false;
    q.opts.map((o, i) => [Math.random(), o, i]).sort((a, b) => a[0] - b[0]).forEach(([, o, i]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'sik'; b.textContent = o; b._d = i === q.a;
      b.onclick = () => { if (bitti) return; bitti = true; [...kutu.children].forEach(x => { x.disabled = true; if (x._d) x.classList.add('dogru'); else if (x === b) x.classList.add('yanlis'); }); if (b._d) { st.total += 150; if (!st.badges.includes('quiz')) st.badges.push('quiz'); kaydet(); nota(660, 0, .2); nota(880, .1, .3); } $('sqAcik').textContent = (b._d ? 'Doğru, +150 puan. ' : 'Doğru cevap: ' + q.opts[q.a] + '. ') + q.exp; $('sqAcik').hidden = false; }; kutu.appendChild(b); });
  }

  /* ---------- skor kartı ---------- */
  const metin = () => 'Şahin Kuvvet Görevi’nde ' + (g.id ? 'Görev ' + g.id + ': ' + paylas.puan + ' puan, ' + topla(st.yildiz) + '/36 yıldız' : 'günün sürüşünü yaptım: ' + paylas.puan + ' puan') + '. Sen de dene:';
  function kart() {
    const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; const x = c.getContext('2d'), F = (w, p) => x.font = w + ' ' + p + 'px "Plus Jakarta Sans",Arial,sans-serif', gr = x.createLinearGradient(0, 0, 0, 1920); gr.addColorStop(0, '#0c1f1a'); gr.addColorStop(1, '#173f36'); x.fillStyle = gr; x.fillRect(0, 0, 1080, 1920);
    const g3 = $('g3d'); x.save(); x.beginPath(); x.roundRect(60, 330, 960, 900, 44); x.clip(); try { if (g3 && window.BFY_R3D && BFY_R3D.ready) BFY_R3D.frame(.001); for (const k of window.BFY_R3D && BFY_R3D.ready ? [g3, cv] : [cv]) if (k && k.width) { const o = Math.max(960 / k.width, 900 / k.height), w = 960 / o, h = 900 / o; x.drawImage(k, kis(k.width * alan().gx / alan().w - w / 2, 0, k.width - w), (k.height - h) / 2, w, h, 60, 330, 960, 900); } } catch (e) { } x.restore();
    x.textAlign = 'center'; x.fillStyle = '#f1ca75'; F(800, 44); x.fillText('ŞAHİN KUVVET GÖREVİ', 540, 170); x.fillStyle = '#fff'; F(800, g.ad.length > 16 ? 58 : 72); x.fillText(g.id ? 'Görev ' + g.id + ': ' + g.ad : g.ad, 540, 262, 1000); F(800, 110); x.fillStyle = '#f1ca75'; for (let i = 0; i < 3; i++) { x.globalAlpha = i < s.yildiz ? 1 : .22; x.fillText('★', 420 + i * 120, 1370); } x.globalAlpha = 1; x.fillStyle = '#fff'; F(800, 150); x.fillText(paylas.puan + ' puan', 540, 1540);
    F(600, 42); x.fillStyle = '#cfe0d8'; x.fillText(s.r.gecti + ' / ' + s.r.n + ' sahne', 540, 1620); F(700, 42); x.fillStyle = '#f1ca75'; x.fillText('benfizikyapamiyorum.com/oyunlar.html', 540, 1780); return c;
  }
  $('snPaylas').onclick = async () => {
    const c = kart(), y = metin() + ' https://benfizikyapamiyorum.com/sahin-gorevi.html'; if (/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent) && navigator.canShare) { try { const b = await new Promise(r => c.toBlob(r, 'image/png')), f = new File([b], 'sahin-skor.png', { type: 'image/png' }); if (navigator.canShare({ files: [f] })) await navigator.share({ files: [f], text: y }); else await navigator.share({ text: y }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
    const a = document.createElement('a'); a.href = c.toDataURL('image/png'); a.download = 'sahin-skor.png'; a.click(); try { await navigator.clipboard.writeText(y); } catch (e) { } $('paylasMenu').hidden = false;
  };
  hazirla(g); liste(); requestAnimationFrame(dongu);
})();
