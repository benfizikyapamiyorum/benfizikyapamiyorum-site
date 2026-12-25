/* BFY · Mercek Keskin Nişancı — oyun akışı, ayarlar, atış, ses, sonuç paneli. Fizik: mercek-fizik.js, 3B çizim: mercek3d-v2.js */
(function () {
  'use strict';
  const N = window.BFY_MERCEK, $ = id => document.getElementById(id), tr = N.tr, kis = N.kis, D = N.D;
  const cv = $('game'), ctx = cv.getContext('2d'), stage = $('stage'), oyun = $('oyun');
  const DENEME = /\/onizleme\//.test(location.pathname);   // önizlemede skor ve form gönderilmez
  const GRUP = [['Yansıma', [1, 2, 3]], ['Kırılma', [4, 5, 6]], ['Mercekler', [7, 8, 9]], ['Düzenekler', [10, 11, 12]]];

  /* ---------- kayıt, rütbe, rozet (eski oyunun kaydı sürer) ---------- */
  const RUTBE = [[0, 'Işık Çırağı'], [3000, 'Ayna Ustası'], [9000, 'Mercek Uzmanı'], [20000, 'Optik Profesörü'], [40000, 'Işık Efsanesi']];
  const ROZET = [['ilk', '🔴', 'İlk Işın'], ['tahmin', '🔮', 'Doğru Tahmin'], ['hizli', '⚡', 'Üst Üste 5 İlk Atış'], ['yildiz', '⭐', 'Bir Görevde 3 Yıldız'], ['tam', '🔺', 'Tam Yansıma'], ['olcum', '🧪', 'Sıvı Dedektifi'], ['mercek', '🔍', 'Odak Avcısı'], ['net', '🖼️', 'Net Görüntü'], ['kristal', '🌈', 'Renk Avcısı'], ['yari', '🧭', 'Yarı Yol: 6 görev'], ['quiz', '🧠', 'Işık Bilgini'], ['hepsi', '🎓', '12 Görev Tamam']];
  const st = { best: 0, total: 0, badges: [], yildiz: {}, deneme: {}, puan: {}, gun: null, gunSeri: 0, seri: 0 };
  try { const s = JSON.parse(localStorage.getItem('bfy_mercek_v1')); if (s) for (const k in st) if (s[k]) st[k] = s[k]; } catch (e) { }
  const kaydet = () => { try { localStorage.setItem('bfy_mercek_v1', JSON.stringify(st)); } catch (e) { } };
  const rutbe = t => RUTBE.filter(r => t >= r[0]).pop()[1], topla = o => Object.values(o).reduce((a, b) => a + b, 0);
  const acik = g => g.id === 1 || st.yildiz[g.id] || st.yildiz[g.id - 1] || (st.deneme[g.id - 1] || 0) >= 3;
  const yildizlar = (n, cls = '') => '<span class="yz ' + cls + '" aria-label="' + n + ' yıldız">' + [0, 1, 2].map(i => '<i class="' + (i < n ? 'dolu' : '') + '">★</i>').join('') + '</span>';
  const gunAd = (k = 0) => { const d = new Date(); d.setDate(d.getDate() - k); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

  /* ---------- durum ---------- */
  let g = N.GOREV.find(x => acik(x) && !st.yildiz[x.id]) || N.GOREV[0], durum = 'start', sesli = true, son = 0, balon = '', balonT = 0, balonS = '', s;
  const kur = () => { const T = g.sefer(); s = { T, i: 0, L: [], olc: [], tahmin: null, basladi: false, yildiz: 0, r: null }; if (g.tur === 'olc') { const q = g.SIVI[Math.floor(Math.random() * g.SIVI.length)]; s.sivi = q; T[0].parca[0].n = q[1]; } sahneKur(0); };
  function sahneKur(i) { const S = s.T[i]; Object.assign(s, { i, S, v: S.ayar.map(A => A.bas), sec: 0, faz: 'ayar', atis: 0, son: null, eski: null, ac: 0, sonra: 0, ilk: null, cev: 1.5 }); s.K = N.koy(S, s.v); }
  kur();
  const olay3d = (t, a) => { try { if (window.BFY_GAME.on) window.BFY_GAME.on(t, a); } catch (e) { console.error(e); } };
  const olc = () => g.tur === 'olc', acikIsin = () => s.son && s.faz !== 'ayar' || s.son && s.yeni;   // yeni: son atıştan beri ayara dokunulmadı

  /* ---------- ses ---------- */
  let ac = null, gurultu = null, motor = null;
  function sesKur() {
    if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
    try { ac = new (window.AudioContext || window.webkitAudioContext)(); gurultu = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = gurultu.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const o = ac.createOscillator(), f = ac.createBiquadFilter(), a = ac.createGain(); o.type = 'sawtooth'; o.frequency.value = 96; f.type = 'lowpass'; f.frequency.value = 380; a.gain.value = 0; o.connect(f); f.connect(a); a.connect(ac.destination); o.start(); motor = a.gain; } catch (e) { ac = null; }
  }
  function nota(f, t0, sure, tip = 'sine', v = .14, f2) { if (!ac || !sesli) return; const o = ac.createOscillator(), a = ac.createGain(), t = ac.currentTime + t0; o.type = tip; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + sure); a.gain.setValueAtTime(v, t); a.gain.exponentialRampToValueAtTime(.001, t + sure); o.connect(a); a.connect(ac.destination); o.start(t); o.stop(t + sure + .02); }
  function motorSes() { if (ac && motor) motor.setTargetAtTime(durum === 'play' && sesli && s.faz === 'isin' ? .05 : 0, ac.currentTime, .05); }
  const tik = () => nota(760, 0, .025, 'square', .03);

  /* ---------- ayarlar ---------- */
  const aktif = () => durum === 'play' && (s.faz === 'ayar' || s.faz === 'cevap'), CEV = { ad: 'Kırma indisi', min: 1.2, max: 1.8, step: .01, yaz: v => 'n = ' + v.toFixed(2).replace('.', ',') }, su = () => s.faz === 'cevap' ? CEV : s.S.ayar[s.sec];
  function ayarla(v) { if (!aktif()) return; const A = su(); v = kis(Math.round((v - A.min) / A.step) * A.step + A.min, A.min, A.max); v = Math.round(v * 100) / 100; if (s.faz === 'cevap') { if (v === s.cev) return; s.cev = v; } else { if (v === s.v[s.sec]) return; s.v[s.sec] = v; s.K = N.koy(s.S, s.v); if (s.son) { s.eski = s.son; s.son = null; s.yeni = false; } } tik(); ayarYaz(); }
  function ayarYaz() {
    const A = su(), v = s.faz === 'cevap' ? s.cev : s.v[s.sec], r = $('ayAra'), ters = A.ters; $('ayAd').textContent = A.ad; $('ayDeg').textContent = A.yaz(v); r.min = ters ? -A.max : A.min; r.max = ters ? -A.min : A.max; r.step = A.step; r.value = ters ? -v : v; r.setAttribute('aria-label', A.ad); r.setAttribute('aria-valuetext', A.yaz(v)); const k = !aktif(); r.disabled = $('ayEks').disabled = $('ayArt').disabled = k;
    const c = s.S.ayar.length > 1 && s.faz !== 'cevap'; $('aySec').hidden = !c; if (c) $('aySec').innerHTML = s.S.ayar.map((a, i) => '<button type="button" class="ays' + (i === s.sec ? ' secili' : '') + '" data-s="' + i + '" aria-pressed="' + (i === s.sec) + '">' + a.ad + '<b>' + a.yaz(s.v[i]) + '</b></button>').join('');
  }
  const kay = k => { const A = su(), v = s.faz === 'cevap' ? s.cev : s.v[s.sec]; ayarla(v + k * A.step * (A.ters ? -1 : 1)); };
  $('ayAra').addEventListener('input', e => ayarla(su().ters ? -e.target.value : +e.target.value));
  $('aySec').addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (b && aktif()) { s.sec = +b.dataset.s; tik(); ayarYaz(); } });
  for (const [id, k] of [['ayEks', -1], ['ayArt', 1]]) { const b = $(id); let z = 0; const dur = () => { clearTimeout(z); z = 0; }, git = (ms) => { z = setTimeout(() => { if (!aktif()) return dur(); kay(k); git(70); }, ms); }; b.addEventListener('pointerdown', e => { e.preventDefault(); dur(); kay(k); git(380); }); for (const o of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(o, dur); b.addEventListener('contextmenu', e => e.preventDefault()); b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); kay(k); } }); }
  /* parçayı doğrudan tahtadan sürükle ya da çevir */
  const parcaYer = A => A.p === 'lazer' ? s.K.lazer[0] : A.p === 'hedef' ? s.K.hedef[0] : A.p === 'perde' ? s.K.perde : s.K.parca[A.p]; let tut = null;
  const nokta = e => { const B = window.BFY_R3D, r = stage.getBoundingClientRect(); return B && B.ready ? B.pick(e.clientX, e.clientY) || { x: -999, y: -999 } : geri(e.clientX - r.left, e.clientY - r.top); };
  const acisi = (q, m) => Math.atan2(m.y - q.y, q.x - m.x) / D;
  cv.addEventListener('pointerdown', e => {
    if (durum !== 'play' || s.faz !== 'ayar') return; const q = nokta(e); let en = -1, u = 1e9; s.S.ayar.forEach((A, i) => { const p = parcaYer(A), d = Math.hypot(q.x - p.x, q.y - p.y); if (d < u - .5 || Math.abs(d - u) < 1 && i === s.sec) { u = d; en = i; } });
    if (u > (e.pointerType === 'touch' ? 80 : 62)) return; s.sec = en; const A = su(), p = parcaYer(A); tut = { id: e.pointerId, A, v: s.v[en], q, a: acisi(q, p), t: 0 }; try { cv.setPointerCapture(e.pointerId); } catch (x) { } ayarYaz();
  });
  cv.addEventListener('pointermove', e => {
    if (!tut || e.pointerId !== tut.id) return; const q = nokta(e), A = tut.A; if (q.x < -900) return; if (A.tip === 'x') ayarla(tut.v + q.x - tut.q.x); else if (A.tip === 'y') ayarla(tut.v + q.y - tut.q.y);
    else if (A.tip === 'gel') { const c = s.S.normal; ayarla(Math.abs(N.mod(acisi(q, { x: c[0], y: c[1] }) - c[2], 360) - 180)); }
    else { const a = acisi(q, parcaYer(A)); tut.t += N.mod(a - tut.a + 180, 360) - 180; tut.a = a; const tm = A.max + A.step; ayarla(N.mod(Math.round((tut.v + tut.t) / A.step) * A.step, tm)); }
  });
  for (const o of ['pointerup', 'pointercancel']) cv.addEventListener(o, () => { tut = null; });
  cv.addEventListener('touchstart', e => { if (tut) e.preventDefault(); }, { passive: false });

  /* ---------- tahmin, düğme ---------- */
  const olcYaz = () => s.olc.map((o, i) => (i + 1) + '. ölçüm: ' + o.i + '° → ' + o.r + '°, sin ' + sin2(o.i) + ' / ' + sin2(o.r)).join('  ·  '), sin2 = a => Math.sin(a * D).toFixed(3).replace('.', ',');
  function tahminYaz() {
    const q = !s.basladi && s.tahmin === null; $('thSoru').textContent = q ? 'Önce tahmin et: ' + g.tah.soru : s.faz === 'cevap' ? olcYaz() + '. Kırma indisi kaç?' : olc() && s.olc.length ? olcYaz() + '. ' + (3 - s.olc.length) + ' ölçüm kaldı.' : s.S.is;
    $('thSec').innerHTML = q ? g.tah.sec.map((x, i) => '<button type="button" class="th" data-t="' + i + '">' + x + '</button>').join('') : ''; $('tahmin').classList.toggle('soruda', q);
  }
  $('thSec').addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (!b || durum !== 'play' || s.basladi) return; s.tahmin = +b.dataset.t; nota(420, 0, .05, 'triangle', .1); soyle('Tahminin kaydedildi', 1.2); tahminYaz(); });
  function dugme() { const b = $('bCal'), sonS = s.i === s.T.length - 1; b.textContent = s.faz === 'ara' ? sonS ? 'Sonucu gör' : 'Sıradaki sahne' : s.faz === 'cevap' ? 'Cevabı ver' : s.faz === 'isin' ? 'Işın yolda' : s.S.tur === 'goruntu' ? 'Işığı yak' : 'Lazeri ateşle'; b.disabled = s.faz === 'isin' || s.faz === 'bit'; stage.classList.toggle('suruyor', s.basladi); }
  function soyle(x, t = 1.2, c = '') { balon = x; balonT = t; balonS = c; }
  const yenile = () => { tahminYaz(); dugme(); ayarYaz(); };

  /* ---------- atış ---------- */
  function calistir() {
    if (durum !== 'play') return; sesKur();
    if (s.faz === 'ayar') { if (!s.basladi) { s.basladi = true; if (g.id) { st.deneme[g.id] = (st.deneme[g.id] || 0) + 1; kaydet(); } } s.son = N.atesle(s.S, s.v); s.K = s.son.K; s.yeni = true; s.eski = null; s.ac = 0; s.faz = 'isin'; s.uzun = Math.max(...s.son.L.map(r => r.yol)); s.atis++; if (!s.ilk) s.ilk = s.son; balon = ''; nota(1500, 0, .16, 'sawtooth', .05, 240); olay3d('ates'); yenile(); }
    else if (s.faz === 'ara') { if (s.i < s.T.length - 1) { sahneKur(s.i + 1); balon = ''; olay3d('sahne'); yenile(); } else bitir(); }
    else if (s.faz === 'cevap') bitir();
  }
  const PUAN = [600, 380, 200, 100];
  function vardi() {
    const r = s.son; if (olc()) { s.olc.push({ i: r.i, r: r.r }); nota(660, 0, .16); soyle(r.msj, 2.2, 'iyi'); s.faz = s.olc.length >= 3 ? 'cevap' : 'ayar'; olay3d('olctu'); return yenile(); }
    if (r.ok) { s.L.push({ ok: true, atis: s.atis, ilk: s.ilk, son: r }); st.seri = s.atis === 1 ? (st.seri || 0) + 1 : 0; if (st.seri >= 5) ver('hizli'); s.faz = 'ara'; soyle(s.atis === 1 ? 'İlk atışta! ' + r.msj : r.msj, 2.6, 'iyi'); [660, 880, 1320].forEach((f, i) => nota(f, i * .07, .2)); olay3d('vur', r); }
    else { st.seri = 0; nota(240, 0, .3, 'triangle', .13, 130); olay3d('iska', r); if (s.atis >= N.ATIS) { s.L.push({ ok: false, atis: s.atis, ilk: s.ilk, son: r }); s.v = s.S.coz.slice(); s.son = N.atesle(s.S, s.v); s.K = s.son.K; s.faz = 'ara'; soyle('Atış hakkın bitti. Doğru ayar şimdi masada', 4, 'kotu'); } else { s.faz = 'ayar'; soyle(r.msj, 3.6, 'kotu'); } }
    yenile();
  }
  const HIZ = 1050;   // mm/s: ışın gözle izlenecek kadar yavaşlatılır
  function adim(dt) { if (balonT > 0 && (balonT -= dt) <= 0) balon = ''; s.sonra += dt; if (durum === 'play' && s.faz === 'isin') { s.ac += dt * HIZ; if (s.ac > s.uzun + 160) { s.ac = 1e6; vardi(); } } }

  /* ---------- görev listesi ve kısa bilgi ---------- */
  function kapat() { $('sonuc').hidden = true; $('bitis').hidden = true; oyun.classList.remove('sonuclu'); stage.classList.remove('bitti', 'oynuyor'); balon = ''; tut = null; }
  function liste() {
    durum = 'start'; kapat(); kur(); $('ozet').innerHTML = '<b>' + topla(st.yildiz) + '</b> / 36 yıldız<span>' + rutbe(st.total) + '</span>'; const bug = st.gun && st.gun.gun === gunAd();
    let h = '<button type="button" class="gk gunluk" data-g="0"><span class="no">★</span><b>Günün atışları</b><span class="kilit">' + (bug ? 'Bugünkünü yaptın: ' + st.gun.puan + ' puan. ' : 'Herkese aynı beş sahne, her gün yenisi. ') + (st.gunSeri > 1 && st.gun && (bug || st.gun.gun === gunAd(1)) ? st.gunSeri + ' gündür üst üste oynuyorsun.' : '') + '</span></button>';
    for (const [ad, L] of GRUP) { h += '<div class="gz ust"><h3>' + ad + '</h3><div class="gl">'; for (const id of L) { const x = N.GOREV[id - 1], a = acik(x); h += '<button type="button" class="gk" data-g="' + id + '"' + (a ? '' : ' disabled') + '><span class="no">' + id + '</span><b>' + x.ad + '</b>' + (a ? yildizlar(st.yildiz[id] || 0) : '<span class="kilit">Kilitli</span>') + '</button>'; } h += '</div></div>'; }
    $('gorevler').innerHTML = h; $('ekranListe').hidden = false; $('ekranBilgi').hidden = true; $('menu').hidden = false; $('menu').scrollTop = 0; stage.classList.add('menude');
  }
  $('gorevler').addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (!b) return; const x = +b.dataset.g ? N.GOREV[b.dataset.g - 1] : N.gunluk(gunAd()); if (x) bilgi(x); });
  const adi = () => g.id ? 'Görev ' + g.id : 'Bugün';
  function hazirla(x) { g = x; kur(); yenile(); olay3d('sahne'); }
  function bilgi(x) {
    durum = 'start'; hazirla(x); kapat(); $('bNo').textContent = adi() + ' · ' + g.konu; $('bAd').textContent = g.ad; $('bIs').textContent = g.is; $('bFikir').textContent = g.fikir; const n = s.T.length;
    const L = olc() ? ['Kırma indisini en çok 0,06 hatayla bul', 'Hatan 0,03’ü geçmesin'] : [(n - 1) + ' / ' + n + ' sahneyi çöz <small>her birinde ' + N.ATIS + ' atışın var</small>', 'Hepsini ilk atışta vur'];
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
    const A = [];
    if (olc()) { const [ad, n] = s.sivi, B = s.olc.map(o => Math.sin(o.i * D) / Math.sin(o.r * D)), or = B.reduce((a, b) => a + b, 0) / 3; A.push('Kaptaki sıvı <b>' + ad.toLocaleLowerCase('tr') + '</b> idi, kırma indisi ' + tr(n, 2) + '. Senin cevabın ' + tr(s.cev, 2) + '.'); A.push('Üç ölçümünün ortalaması ' + tr(or, 2) + ' veriyor.' + (Math.abs(s.cev - or) > .05 ? ' Cevabın bu değerden uzak: sinüsleri böldüğün işlemi gözden geçir.' : '')); if (s.olc.some(o => o.i < 40)) A.push('Küçük gelme açısında kırılma açısındaki yarım derecelik okuma hatası sonucu daha çok değiştirir. 60° ve üstünü dene.'); }
    else { A.push(r.n + ' sahnenin <b>' + r.gecti + '</b> tanesini çözdün.' + (r.ince ? ' Hepsi ilk atışta.' : '')); const k = s.L.map((x, i) => [x, i]).filter(x => x[0].atis > 1 || !x[0].ok).slice(0, 2); for (const [x, i] of k) A.push('<b>' + (i + 1) + '. sahne:</b> İlk atışında ' + s.T[i].ayar.map((a, j) => (s.T[i].ayar.length > 1 ? a.ad.toLocaleLowerCase('tr') + ' ' : '') + a.yaz(x.ilk.v[j])).join(', ') + ' seçtin. ' + x.ilk.msj + '. ' + s.T[i].acik); if (!k.length) A.push(s.T[r.n - 1].acik); }
    A.push((s.tahmin === null ? 'Soru: ' : th ? 'Tahminin doğruydu. ' : 'Tahminin yanlıştı. ') + (s.tahmin === null ? g.tah.soru + ' ' : '') + g.tah.acik); return A;
  }
  function cetvel() {
    if (olc()) return '<h3>Ölçümlerin</h3><table class="ct"><tr><th>Gelme</th><th>Kırılma</th><th>sin / sin</th><th>n</th></tr>' + s.olc.map(o => '<tr><td>' + o.i + '°</td><td>' + o.r + '°</td><td>' + sin2(o.i) + ' / ' + sin2(o.r) + '</td><td>' + tr(Math.sin(o.i * D) / Math.sin(o.r * D), 2) + '</td></tr>').join('') + '</table>';
    return '<h3>Sahne sahne</h3><table class="ct"><tr><th>Sahne</th><th>Doğru ayar</th><th>İlk atışın</th><th>Atış</th></tr>' + s.L.map((x, i) => { const A = s.T[i].ayar, y = v => A.map((a, j) => a.yaz(v[j])).join(', '); return '<tr><td>' + (i + 1) + (x.ok ? ' ✓' : ' ✗') + '</td><td>' + y(s.T[i].coz) + '</td><td>' + y(x.ilk.v) + '</td><td>' + x.atis + '</td></tr>'; }).join('') + '</table>';
  }
  /* ışın çizimi: sonuç panelinde şema */
  const RK = q => q === 'isik' ? '#d79a2b' : q ? N.RENK[q].c : '#d8343f';
  function sema(r, soluk) {
    const K = r.K, f = v => v.toFixed(1); let h = '<svg viewBox="0 0 720 440" role="img" aria-label="Işının izlediği yol"><rect class="tb0" width="720" height="440" rx="14"/>'; for (const w of K.duvar || []) h += '<rect class="dv" x="' + w[0] + '" y="' + w[1] + '" width="' + (w[2] - w[0]) + '" height="' + (w[3] - w[1]) + '"/>'; if (K.eksen) h += '<path class="ex" d="M20 ' + K.eksen + 'H700"/>';
    for (const p of K.parca) { if (p.t === 'ayna' || p.t === 'mercek') { const u = N.parcaUc(p).map(f); h += '<path class="' + (p.t === 'ayna' ? 'ay' : 'mr') + '" d="M' + u[0] + ' ' + u[1] + 'L' + u[2] + ' ' + u[3] + '"/>'; } else if (p.t === 'yarim') { const a = p.a * D, c = Math.cos(a), i = Math.sin(a); h += '<path class="cm" d="M' + f(p.x - i * p.r) + ' ' + f(p.y - c * p.r) + 'A' + p.r + ' ' + p.r + ' 0 0 0 ' + f(p.x + i * p.r) + ' ' + f(p.y + c * p.r) + 'Z"/>'; } else h += '<path class="cm" d="M' + N.sekil(p).map(q => q.map(f).join(' ')).join('L') + 'Z"/>'; }
    if (K.perde) h += '<path class="ay" d="M' + K.perde.x + ' ' + (K.perde.y - K.perde.r) + 'V' + (K.perde.y + K.perde.r) + '"/>'; for (const e of r.L[0].ev) if (e.nx !== undefined) h += '<path class="nr" d="M' + f(e.x - e.nx * 45) + ' ' + f(e.y - e.ny * 45) + 'L' + f(e.x + e.nx * 45) + ' ' + f(e.y + e.ny * 45) + '"/>';
    for (const L of [soluk, r]) if (L) for (const q of L.L) h += '<path fill="none" stroke-width="' + (L === r ? 3.2 : 2) + '" stroke="' + (L === r ? RK(q.renk) : '#9aa79f') + '"' + (L === r ? '' : ' stroke-dasharray="7 7"') + ' d="' + q.seg.map(z => 'M' + f(z[0]) + ' ' + f(z[1]) + 'L' + f(z[2]) + ' ' + f(z[3])).join('') + '"/>';
    for (const p of K.hedef || []) h += '<circle class="hd" cx="' + p.x + '" cy="' + p.y + '" r="' + p.r + '"/>'; return h + '</svg>';
  }

  /* ---------- bitiş ---------- */
  let paylas = { ok: false, puan: 0 }, yeniRozet = [];
  const ver = id => { if (!st.badges.includes(id)) { st.badges.push(id); yeniRozet.push(ROZET.find(x => x[0] === id)); } };
  function bitir() {
    let r; if (olc()) { const f = Math.abs(s.cev - s.sivi[1]); r = { ok: f <= .0601, ince: f <= .0301, p: f <= .0301 ? 1800 : f <= .0601 ? 1100 : 0, n: 1, gecti: 1 }; } else { const n = s.T.length, c = s.L.filter(x => x.ok); r = { n, gecti: c.length, ok: c.length >= n - 1, ince: c.length === n && c.every(x => x.atis === 1), p: c.reduce((a, x) => a + PUAN[x.atis - 1], 0) * (g.id ? 3 / n : 1) }; }
    s.faz = 'bit'; s.r = r; yenile(); const ok = r.ok, th = s.tahmin === g.tah.d, n = ok ? 1 + r.ince + th : 0, gun = !g.id, puan = ok ? Math.round(r.p + (th ? 150 : 0) + (n === 3 ? 300 : 0)) : 0; let rekor = false, ilkGun = false; s.yildiz = n;
    if (ok) {
      ver('ilk'); if (th) ver('tahmin'); if (n === 3) ver('yildiz'); if (g.id === 6) ver('tam'); if (g.id === 5 && r.ince) ver('olcum'); if (g.id === 7) ver('mercek'); if (g.id === 8) ver('net'); if (g.id === 11) ver('kristal');
      if (gun) { if (!st.gun || st.gun.gun !== g.gun) { ilkGun = true; st.gunSeri = st.gun && st.gun.gun === gunAd(1) ? (st.gunSeri || 1) + 1 : 1; st.gun = { gun: g.gun, puan }; } } else { rekor = puan > (st.puan[g.id] || 0); st.puan[g.id] = Math.max(puan, st.puan[g.id] || 0); st.yildiz[g.id] = Math.max(st.yildiz[g.id] || 0, n); const k = N.GOREV.filter(x => st.yildiz[x.id]).length; if (k >= 6) ver('yari'); if (k === 12) ver('hepsi'); }
      if (!gun || ilkGun) st.total += puan; st.best = Math.max(st.best, topla(st.puan)); [523, 659, 784].forEach((f, i) => nota(f, i * .09, .18));
    } else nota(300, 0, .4, 'triangle', .14, 120);
    kaydet(); paylas = { ok, puan }; const yeni = yeniRozet; yeniRozet = [];
    const bas = olc() ? r.ince ? 'Sıvıyı buldun: ' + s.sivi[0].toLocaleLowerCase('tr') : ok ? 'Yaklaştın' : 'Sonuç uzak kaldı' : r.gecti + ' / ' + r.n + ' sahne' + (ok ? '' : ', ' + (r.n - 1) + ' gerekli'), aciklama = neden(r, th), sonraki = g.id ? N.GOREV[g.id] : null;
    durum = 'end'; balon = ''; stage.classList.remove('oynuyor'); stage.classList.add('bitti'); const ileri = sonraki && acik(sonraki);
      $('bitis').className = 'bitis ' + (ok ? 'iyi' : 'kotu'); $('btBas').textContent = bas; $('btYildiz').innerHTML = ok ? yildizlar(n, 'buyuk') : ''; $('btSonraki').hidden = !ileri; $('btSonraki').classList.toggle('alt', !ok); $('btTekrar').classList.toggle('alt', !!(ok && ileri)); $('bitis').hidden = false;
      $('snBas').textContent = bas; $('snAcik').innerHTML = aciklama.map(x => '<p>' + x + '</p>').join('');
      $('snPuan').innerHTML = ok ? '<b>+' + puan + '</b> puan' + (rekor ? ' <em>bu görevde rekorun</em>' : '') + '<span>' + (gun ? ilkGun ? st.gunSeri > 1 ? st.gunSeri + ' gündür üst üste oynuyorsun' : 'Yarın yeni sahneler var' : 'Bugünün puanı ilk başarındır: ' + st.gun.puan : 'Görev toplamın ' + topla(st.puan) + ' · ' + rutbe(st.total)) + '</span>' : g.id ? '<span>Bu görevde ' + st.deneme[g.id] + '. deneme</span>' : '';
    const kt = s.L.findIndex(x => x.atis > 1 || !x.ok), gi = kt < 0 ? s.L.length - 1 : kt, G = olc() ? s.son || s.eski : N.atesle(s.T[gi], s.T[gi].coz), E = kt < 0 || olc() ? null : s.L[gi].ilk; $('snGraf').innerHTML = '<p class="lej"><span class="d1"><i></i>' + (olc() ? 'Son ölçümün' : (gi + 1) + '. sahnede doğru yol') + '</span>' + (E ? '<span class="h"><i></i>İlk atışın</span>' : '') + '</p>' + sema(G, E); $('snCetvel').innerHTML = cetvel(); $('snNot').textContent = 'Kesikli kısa çizgiler normaldir: gelme, yansıma ve kırılma açıları normalden ölçülür.';
      $('snYeni').innerHTML = yeni.length ? 'Yeni rozet: ' + yeni.map(x => x[1] + ' ' + x[2]).join(' · ') : ''; $('snYeni').hidden = !yeni.length; $('snRozet').innerHTML = ROZET.map(x => '<span title="' + x[2] + '" class="' + (st.badges.includes(x[0]) ? 'var' : '') + '">' + x[1] + '</span>').join('');
      $('snPaylas').hidden = !ok; $('snSkor').hidden = !ok || gun; $('skBaslik').textContent = 'Görev toplamını tabloya yaz: ' + topla(st.puan); $('skDurum').textContent = ''; $('skGonder').disabled = false; soru(); $('paylasMenu').hidden = true; $('sonuc').hidden = false; $('sonuc').scrollTop = 0; oyun.classList.add('sonuclu');
  }

  /* ---------- göstergeler ---------- */
  const yaz = (el, v) => { if (el._v !== v) { el._v = v; el.textContent = v; } }, H = {}; ['h1', 'h2', 'h2a', 'h3', 'h4', 'hGorev', 'hGez', 'ipucu'].forEach(i => H[i] = $(i));
  function hud() {
    yaz(H.hGorev, adi() + ' · ' + g.konu); yaz(H.hGez, g.ad); const o = olc(); yaz(H.h2a, o ? 'Ölçüm' : 'Atış'); yaz(H.h1, (s.i + 1) + ' / ' + s.T.length); yaz(H.h2, o ? s.olc.length + ' / 3' : Math.min(N.ATIS, s.atis + (s.faz === 'ayar' ? 1 : 0)) + ' / ' + N.ATIS); yaz(H.h3, o ? '–' : s.L.filter(x => x.ok).length + ''); yaz(H.h4, o ? '–' : Math.round(s.L.reduce((a, x) => a + (x.ok ? PUAN[x.atis - 1] : 0), 0) * (g.id ? 3 / s.T.length : 1)) + '');
    yaz(H.ipucu, balon); H.ipucu.hidden = !balon; stage.classList.toggle('mesaj', !!balon); H.ipucu.classList.toggle('kotu', balonS === 'kotu'); H.ipucu.classList.toggle('iyi', balonS === 'iyi');
  }
  let tzA = 0; const FONT = '"Plus Jakarta Sans",Arial';
  /* tahtanın sığacağı boş alan; 3B kamera da bunu kullanır */
  function alan() { const w = stage.clientWidth || 1, h = stage.clientHeight || 1, z = $('tezgah').offsetHeight; if (z && z !== tzA) { tzA = z; stage.style.setProperty('--tz', z + 'px'); } const dar = innerWidth <= 760, alcak = h < 440; return { w, h, ust: alcak ? 46 : dar ? 132 : 78, alt: h - (tzA || 150) - (alcak ? 8 : 16), dar, gx: w / 2, sol: alcak || dar ? 8 : 26, sag: w - (alcak ? 8 : dar ? 8 : 26) }; }
  const olcek = a => { const m = Math.min((a.sag - a.sol) / N.EN, (a.alt - a.ust) / (N.BOY + 22)); return { m, x: (a.w - m * N.EN) / 2, y: (a.ust + a.alt - m * (N.BOY + 22)) / 2 }; };
  const geri = (x, y) => { const o = olcek(alan()); return { x: (x - o.x) / o.m, y: (y - o.y) / o.m }; };
  let dolu = [];
  function etiket(x, y, m, o = {}) { const c = ctx, p = o.p || 13, a = alan(); c.font = '800 ' + p + 'px ' + FONT; const w = c.measureText(m).width + 14, h = p + 10; x = kis(x, w / 2 + 3, a.w - w / 2 - 3); for (let k = 0; k < 6; k++) { const z = dolu.find(q => Math.abs(q[0] - x) < (q[2] + w) / 2 + 2 && Math.abs(q[1] - y) < (q[3] + h) / 2 + 1); if (!z) break; y = o.yukari ? z[1] - (z[3] + h) / 2 - 2 : z[1] + (z[3] + h) / 2 + 2; } y = kis(y, a.ust - 2, a.alt - 4); dolu.push([x, y, w, h]); c.fillStyle = 'rgba(8,14,18,.82)'; c.beginPath(); c.roundRect(x - w / 2, y - h / 2, w, h, 7); c.fill(); c.fillStyle = o.r || '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(m, x, y + 1); c.textBaseline = 'alphabetic'; }
  const cizgi = (a, b, r, k = 1.6, d) => { const c = ctx; c.strokeStyle = r; c.lineWidth = k; c.setLineDash(d || []); c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); c.setLineDash([]); };
  /* ışının s.ac uzunluğuna kadar açılmış parçaları: 3B ve 2B ortak */
  function parcala(r, ac) { const o = []; let k = ac; for (const z of r.seg) { const L = Math.hypot(z[2] - z[0], z[3] - z[1]); if (k <= 0) break; const t = L ? Math.min(1, k / L) : 1; o.push([z[0], z[1], z[0] + (z[2] - z[0]) * t, z[1] + (z[3] - z[1]) * t, z[4]]); k -= L; } return o; }
  const isinlar = () => s.son && (s.faz !== 'ayar' || s.yeni) ? { L: s.son.L.map(r => ({ renk: r.renk, beyaz: s.S.tur === 'renk', seg: parcala(r, s.ac), ev: r.ev.filter(e => r.seg.slice(0, e.k).reduce((a, z) => a + Math.hypot(z[2] - z[0], z[3] - z[1]), 0) <= s.ac) })), bitti: s.ac >= s.uzun, ok: s.son.ok } : null;
  function harf(c, x, y, b, ters, bul, r) { const u = b / 5, d = Math.min(devicePixelRatio || 1, 2), k = bul > .5 ? 4000 : 0; c.save(); c.translate(x - k, y); if (ters) c.rotate(Math.PI); c.fillStyle = r; if (k) { c.shadowColor = r; c.shadowBlur = bul * 1.7 * d; c.shadowOffsetX = k * d; } c.beginPath(); for (const q of [[-1.5, -2.5], [1.5, -2.5], [1.5, -1.5], [-.5, -1.5], [-.5, -.6], [.9, -.6], [.9, .4], [-.5, .4], [-.5, 2.5], [-1.5, 2.5]]) c.lineTo(q[0] * u, q[1] * u); c.fill(); c.restore(); }
  /* normal ile ışın arasındaki açı yayı ve değeri */
  function yay(P, e, a, b, R, r, kp) { let f = N.mod(b - a + 180, 360) - 180; if (Math.abs(f) < 2) return; const c = ctx; c.strokeStyle = r; c.lineWidth = 2.2; c.beginPath(); for (let i = 0; i <= 16; i++) { const q = P(...N.git(e.x, e.y, a + f * i / 16, R)); i ? c.lineTo(q.x, q.y) : c.moveTo(q.x, q.y); } c.stroke(); const q = P(...N.git(e.x, e.y, a + f / 2, R + (kp < 12 ? 34 : 24))); etiket(q.x, q.y, Math.round(Math.abs(f)) + '°', { r, p: kp }); }
  function ciz() {
    const a = alan(), d = Math.min(devicePixelRatio || 1, 2), W = Math.round(a.w * d), Hh = Math.round(a.h * d), c = ctx; if (cv.width !== W || cv.height !== Hh) { cv.width = W; cv.height = Hh; } c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, a.w, a.h); dolu = [];
    const B = window.BFY_R3D && BFY_R3D.ready ? window.BFY_R3D : null, o = olcek(a), P = B ? (x, y, h = 50) => B.proj(x, y, h) : (x, y) => ({ x: o.x + x * o.m, y: o.y + y * o.m }), m = B ? Math.hypot(P(460, 220).x - P(260, 220).x, 0) / 200 : o.m, K = s.K, S = s.S, I = isinlar(), kp = a.dar ? 12 : 13; if (!B) yedek(P, m, K, I); if (durum === 'start') return; eskiCiz(P);
    /* cetvel, asal eksen, ölçüler */
    c.font = '700 ' + kp + 'px ' + FONT; c.fillStyle = 'rgba(255,255,255,.86)';
    if (S.cetvel) for (let x = 0; x <= 720; x += 20) { const u = P(x, 440, 0), b = x % 100 === 0; cizgi(P(x, 432 - (b ? 10 : 0), 0), u, 'rgba(255,255,255,' + (b ? .9 : .45) + ')', b ? 2 : 1); if (b) { c.textAlign = 'center'; c.fillText(x / 10 + (x === 700 && m > .45 ? ' cm' : ''), u.x, u.y + kp + 4); } }
    if (S.cetvelY || S.tur === 'renk') { const X = S.tur === 'renk' ? S.ray + 34 : 690; for (let y = 40; y <= 440; y += 20) { const b = y % 100 === 40, u = P(X, y, 0); cizgi(P(X - (b ? 14 : 7), y, 0), u, 'rgba(255,255,255,' + (b ? .9 : .45) + ')', b ? 2 : 1); if (b) { c.textAlign = 'left'; c.fillText((440 - y) / 10 + '', u.x + 5, u.y + 4); } } }
    if (S.eksen) cizgi(P(20, S.eksen), P(700, S.eksen), 'rgba(255,255,255,.4)', 1.4, [10, 7]); if (S.eksenY) cizgi(P(S.eksenY, 20), P(S.eksenY, 420), 'rgba(255,255,255,.4)', 1.4, [10, 7]);
    for (const q of (S.olcu || []).concat((S.ek || []).map(e => e))) { const u = P(q[0], q[1]), v = P(q[2], q[3]); cizgi(u, v, '#9fe6ff', 2); for (const z of [u, v]) { c.fillStyle = '#9fe6ff'; c.beginPath(); c.arc(z.x, z.y, 3, 0, 7); c.fill(); } const yan = Math.abs(u.x - v.x) < 8; etiket((u.x + v.x) / 2 + (yan ? 26 : 0), (u.y + v.y) / 2 + (yan ? 0 : 14), q[4], { r: '#9fe6ff', p: kp }); }
    /* seçili açı ayarının açıölçeri */
    const A = s.faz === 'ayar' ? S.ayar[s.sec] : null, oy = durum === 'play';
    if (oy && A && A.tip === 'aci') { const p = K.parca[A.p], R = 74, L = []; for (let t = 0; t < 360; t += 15) { const e = t % 45 === 0 || t % 30 === 0 && !a.dar, u = N.git(p.x, p.y, t, R), v = N.git(p.x, p.y, t, R - (t % 30 && t % 45 ? 5 : 10)); cizgi(P(...u), P(...v), 'rgba(241,202,117,.75)', 1.6); if (e && t % (a.dar ? 90 : 30) === 0 && !I && m > .45) L.push([t, N.git(p.x, p.y, t, R + 15)]); } c.fillStyle = '#f7dfa6'; c.textAlign = 'center'; c.font = '700 ' + (kp - 1) + 'px ' + FONT; for (const [t, u] of L) { const q = P(...u); c.fillText(t + '°', q.x, q.y + 4); } }
    if (S.normal) { const [x, y, t] = S.normal; cizgi(P(...N.git(x, y, t, 150)), P(...N.git(x, y, t + 180, 150)), 'rgba(255,255,255,.7)', 1.5, [7, 6]); const q = P(...N.git(x, y, 180, 128)); c.font = '700 ' + kp + 'px ' + FONT; c.fillStyle = 'rgba(255,255,255,.85)'; c.textAlign = 'center'; c.fillText('normal', q.x, q.y - 6); }
    if (oy && A) { const p = parcaYer(A), q = P(p.x, p.y), nab = 1 + Math.sin(performance.now() / 260) * .04, R = (A.tip === 'aci' ? 52 : 30) * m * nab; c.strokeStyle = '#f1ca75'; c.lineWidth = 2; c.setLineDash([6, 5]); c.beginPath(); c.arc(q.x, q.y, Math.max(16, R), 0, 7); c.stroke(); c.setLineDash([]); if (A.tip === 'x' || A.tip === 'y') { const k = Math.max(24, R + 10), yx = A.tip === 'x'; c.fillStyle = '#f1ca75'; for (const i of [-1, 1]) { c.beginPath(); if (yx) { c.moveTo(q.x + i * (k + 9), q.y); c.lineTo(q.x + i * k, q.y - 7); c.lineTo(q.x + i * k, q.y + 7); } else { c.moveTo(q.x, q.y + i * (k + 9)); c.lineTo(q.x - 7, q.y + i * k); c.lineTo(q.x + 7, q.y + i * k); } c.fill(); } const u = yx ? P(p.x, 440, 0) : P(S.tur === 'renk' ? S.ray + 34 : 690, p.y, 0); cizgi(q, u, 'rgba(241,202,117,.65)', 1.4, [4, 5]); } }
    /* adlar */
    for (const p of K.parca) if (p.et && !(I && p.t === 'prizma')) { const q = P(p.x + (p.t === 'yarim' ? -Math.cos(p.a * D) * 34 : p.a === 0 && p.t === 'mercek' ? 70 : 0), p.y + (p.t === 'yarim' ? p.r + 16 : p.t === 'mercek' ? p.a === 0 ? 0 : -p.r - 14 : p.t === 'ucgen' ? 8 : (p.b || 40) + 16)); etiket(q.x, q.y, p.et, { r: '#bfeaff', p: kp, yukari: p.t === 'mercek' }); }
    for (const p of K.hedef) if (p.et) { const q = P(p.x, p.y); etiket(q.x + (p.x > 560 ? -30 : 34), q.y - 18, p.et, { r: '#ffd9a0', p: kp, yukari: 1 }); }
    /* atıştan sonra okunan açılar */
    if (I && oy && S.tur !== 'renk') for (const r of I.L.slice(0, 1)) for (const e of r.ev) {
      if (e.nx === undefined) continue; if (!S.normal || e.tur === 'yansi') cizgi(P(e.x - e.nx * 40, e.y - e.ny * 40), P(e.x + e.nx * 40, e.y + e.ny * 40), 'rgba(255,255,255,.8)', 1.4, [5, 4]); if (e.i < 1) continue;
      const Y = (x, y) => Math.atan2(-y, x) / D, g0 = r.seg[e.k - 1], gel = Y(g0[0] - g0[2], g0[1] - g0[3]), n = Y(e.nx, e.ny), cik = s.son.L[0].seg[e.k], c2 = cik && Y(cik[2] - cik[0], cik[3] - cik[1]), pr = e.p.t === 'prizma', kk = a.dar ? 11 : 13;
      if (pr) { const q = P(e.x - e.nx * 62, e.y - e.ny * 62); etiket(q.x, q.y, 'tam yansıma, ' + Math.round(e.i) + '°', { r: '#ffb3d6', p: kk }); continue; }
      yay(P, e, n, gel, 34, '#f1ca75', kk); if (cik) yay(P, e, e.tur === 'kiril' ? n + 180 : n, c2, 34, e.tur === 'kiril' ? '#7fe0ff' : e.tur === 'tam' ? '#ffb3d6' : '#f1ca75', kk);
    }
    if (S.tur === 'goruntu') { /* karşıdan görünüş: cisim ve perde aynı ölçekte */
      const b = 112 * m, k = 1.5 * m, r = s.son && (s.faz !== 'ayar' || s.yeni) && s.ac >= s.uzun ? s.son : null; for (const [X, ad] of [[90, 'Cisim'], [K.perde.x, 'Perdede']]) { const q = P(X, 78); q.x = kis(q.x, b / 2 + 4, a.w - b / 2 - 4); const y = Math.max(a.ust + b / 2 + (a.dar ? 14 : 24), q.y); c.fillStyle = ad === 'Cisim' ? '#10161a' : '#e9ece8'; c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 1.5; c.beginPath(); c.roundRect(q.x - b / 2, y - b / 2, b, b, 8); c.fill(); c.stroke(); c.save(); c.clip(); if (ad === 'Cisim') harf(c, q.x, y, K.cisim.h * k, false, 0, '#ffcf6b'); else if (r) { const bl = r.gercek ? Math.min(26, 55 * r.bulanik) * m : 40 * m; harf(c, q.x, y, Math.min(110, K.cisim.h * (r.gercek ? r.buyut : 2)) * k, true, bl < 1.6 * m ? 0 : bl, '#c26a00'); } c.restore(); dolu.push([q.x, y, b, b]); c.font = '700 ' + (kp - 1) + 'px ' + FONT; c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText(ad, q.x, y - b / 2 - 5); }
    }
  }
  /* 3B açılmayan cihazda: üstten sade çizim */
  function yedek(P, m, K, I) {
    const c = ctx, k = (r, w) => { c.strokeStyle = r; c.lineWidth = w; }, yol = L => { c.beginPath(); L.forEach((q, i) => { const p = P(...q); i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y); }); }; const t = P(0, 0), u = P(720, 440); c.fillStyle = '#1b2429'; c.beginPath(); c.roundRect(t.x, t.y, u.x - t.x, u.y - t.y, 10); c.fill(); c.fillStyle = 'rgba(255,255,255,.09)'; for (let x = 20; x < 720; x += 40) for (let y = 20; y < 440; y += 40) { const q = P(x, y); c.fillRect(q.x - 1, q.y - 1, 2, 2); }
    for (const w of K.duvar || []) { yol([[w[0], w[1]], [w[2], w[1]], [w[2], w[3]], [w[0], w[3]]]); c.closePath(); c.fillStyle = '#4b5a61'; c.fill(); } c.lineCap = 'round';
    for (const p of K.parca) { if (p.t === 'ayna' || p.t === 'mercek') { const e = N.parcaUc(p); k(p.t === 'ayna' ? '#e8eef2' : p.f > 0 ? '#8fe0ff' : '#c9b0ff', p.t === 'ayna' ? 5 : 7); yol([[e[0], e[1]], [e[2], e[3]]]); c.stroke(); if (p.t === 'mercek') { for (const i of [0, 2]) { const q = P(e[i], e[i + 1]); const z = p.f > 0 ? 1 : -1; c.beginPath(); c.arc(q.x, q.y, 3 + z, 0, 7); c.stroke(); } } } else { if (p.t === 'yarim') { const L = []; for (let i = 0; i <= 30; i++) L.push(N.git(p.x, p.y, p.a + 90 + i * 6, p.r)); yol(L); } else yol(N.sekil(p)); c.closePath(); c.fillStyle = p.sivi ? 'rgba(96,170,230,.4)' : 'rgba(160,220,255,.26)'; c.fill(); k('#bfe9ff', 1.8); c.stroke(); } }
    if (K.perde) { k('#eef1ee', 6); yol([[K.perde.x, K.perde.y - K.perde.r], [K.perde.x, K.perde.y + K.perde.r]]); c.stroke(); } if (K.cisim) { k('#ffcf6b', 7); yol([[K.cisim.x, 220], [K.cisim.x, 220 - K.cisim.h]]); c.stroke(); }
    for (const h of K.hedef) { const q = P(h.x, h.y); for (const [r, w] of [[1, '#ff6a55'], [.62, '#fff'], [.3, '#ff6a55']]) { c.fillStyle = I && I.bitti && I.ok ? '#5fe0a0' : w; c.beginPath(); c.arc(q.x, q.y, Math.max(3, h.r * r * m * 1.1), 0, 7); c.fill(); } }
    if (!K.cisim) for (const q of K.lazer.filter((x, i) => !x.renk || i === 1)) { const p = P(q.x, q.y); c.save(); c.translate(p.x, p.y); c.rotate(-q.a * D); c.fillStyle = q.renk ? '#e9edf0' : '#c8323e'; c.beginPath(); c.roundRect(-44 * m, -9 * m, 44 * m, 18 * m, 3); c.fill(); c.restore(); }
    c.lineCap = 'butt'; if (I) for (const r of I.L) for (const [w, o] of [[7, .22], [2.4, 1]]) { c.globalAlpha = o; k(r.renk === 'isik' ? '#ffc65c' : r.renk ? N.RENK[r.renk].c : '#ff4a57', w); c.beginPath(); r.seg.forEach((z, i) => { if (r.beyaz && !i) return; const p = P(z[0], z[1]), q = P(z[2], z[3]); c.moveTo(p.x, p.y); c.lineTo(q.x, q.y); }); c.stroke(); } c.globalAlpha = 1; if (I && I.L[0].beyaz && I.L[0].seg[0]) { const z = I.L[0].seg[0]; cizgi(P(z[0], z[1]), P(z[2], z[3]), '#fff', 3.4); }
  }
  function eskiCiz(P) { const c = ctx, k = (r, w) => { c.strokeStyle = r; c.lineWidth = w; }; if (s.eski && s.faz === 'ayar') { k('rgba(255,120,120,.35)', 1.6); c.setLineDash([5, 6]); c.beginPath(); for (const r of s.eski.L) for (const z of r.seg) { const p = P(z[0], z[1]), q = P(z[2], z[3]); c.moveTo(p.x, p.y); c.lineTo(q.x, q.y); } c.stroke(); c.setLineDash([]); }
  }

  /* ---------- döngü ---------- */
  let hata3d = 0;
  function dongu(t) {
    requestAnimationFrame(dongu); const dt = Math.min(.05, (t - son) / 1000 || 0); son = t; try { adim(dt); motorSes(); hud(); } catch (e) { console.error(e); }
    const B = window.BFY_R3D; if (B && B.ready) { try { B.frame(dt || .016); hata3d = 0; } catch (e) { console.error(e); if (++hata3d >= 5) { B.ready = false; const c = $('g3d'); if (c) c.style.display = 'none'; } } } try { ciz(); } catch (e) { console.error(e); }
  }
  window.BFY_GAME = { get g() { return g; }, get s() { return s; }, get durum() { return durum; }, get tut() { return tut; }, alan, isinlar, calistir, on: null };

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
  const SORU = window.BFY_MERCEK_SORU || []; let sirada = Math.floor(Math.random() * (SORU.length || 1));
  function soru() {
    const q = SORU[sirada++ % SORU.length]; if (!q) return; $('sqSoru').textContent = q.q; $('sqAcik').hidden = true; const kutu = $('sqSik'); kutu.innerHTML = ''; let bitti = false;
    q.opts.map((o, i) => [Math.random(), o, i]).sort((a, b) => a[0] - b[0]).forEach(([, o, i]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'sik'; b.textContent = o; b._d = i === q.a;
      b.onclick = () => { if (bitti) return; bitti = true; [...kutu.children].forEach(x => { x.disabled = true; if (x._d) x.classList.add('dogru'); else if (x === b) x.classList.add('yanlis'); }); if (b._d) { st.total += 150; if (!st.badges.includes('quiz')) st.badges.push('quiz'); kaydet(); nota(660, 0, .2); nota(880, .1, .3); } $('sqAcik').textContent = (b._d ? 'Doğru, +150 puan. ' : 'Doğru cevap: ' + q.opts[q.a] + '. ') + q.exp; $('sqAcik').hidden = false; }; kutu.appendChild(b); });
  }

  /* ---------- skor tablosu ---------- */
  const DB = window.BFY_DB || null, UST = 27300;   // Firestore kuralındaki üst sınırla aynı olmalı
  const esc = x => String(x || '').replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c])), al = k => { for (const o of ['mercek', 'denizalti', 'grafik', 'devre', 'egik', 'roket']) { const v = localStorage.getItem('bfy_' + o + '_' + k); if (v) return v; } return ''; };
  try { $('skAd').value = al('name').slice(0, 20); $('skMail').value = al('mail'); } catch (e) { }
  function tablo() { const l = $('skListe'), yok = () => { l.innerHTML = '<li class="bos">Tablo şu an yüklenemedi.</li>'; }; if (!DB) return yok(); DB.collection('mercek_skorlar').where('skor', '<=', UST).orderBy('skor', 'desc').limit(10).get().then(q => { const L = []; q.forEach(d => L.push(d.data())); l.innerHTML = L.map((v, i) => '<li><span>' + (i + 1) + '. ' + esc(v.ad) + '</span><b>' + Math.round(+v.skor || 0) + '</b></li>').join('') || '<li class="bos">Henüz skor yok. İlk sen ol.</li>'; }).catch(yok); }
  $('skForm').addEventListener('submit', e => {
    e.preventDefault(); const ad = $('skAd').value.trim().slice(0, 20) || 'Misafir', mail = $('skMail').value.trim().slice(0, 60), d = $('skDurum'); try { localStorage.setItem('bfy_mercek_name', ad); localStorage.setItem('bfy_mercek_mail', mail); } catch (x) { }
    if (DENEME) { d.textContent = 'Önizlemede skor gönderilmez.'; return; } $('skGonder').disabled = true;
    if (/.+@.+\..+/.test(mail)) fetch('https://formspree.io/f/xykqweby', { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify({ ad, email: mail, _subject: 'Mercek Keskin Nişancı — yeni oyuncu', kaynak: 'Mercek Oyunu' }) }).catch(() => { });
    if (!DB) { d.textContent = 'Tabloya ulaşılamadı.'; return; } DB.collection('mercek_skorlar').add({ ad, skor: Math.min(topla(st.puan), UST), ts: firebase.firestore.FieldValue.serverTimestamp() }).then(() => { d.textContent = 'Skorun tabloya yazıldı.'; tablo(); }).catch(() => { d.textContent = 'Skor gönderilemedi, birazdan yeniden dene.'; $('skGonder').disabled = false; });
  });

  /* ---------- skor kartı ---------- */
  const metin = () => 'Mercek Keskin Nişancı’da ' + (g.id ? 'Görev ' + g.id + ': ' + paylas.puan + ' puan, ' + topla(st.yildiz) + '/36 yıldız' : 'günün atışlarını yaptım: ' + paylas.puan + ' puan') + '. Sen de dene:';
  function kart() {
    const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; const x = c.getContext('2d'), F = (w, p) => x.font = w + ' ' + p + 'px "Plus Jakarta Sans",Arial,sans-serif', gr = x.createLinearGradient(0, 0, 0, 1920); gr.addColorStop(0, '#0c1f1a'); gr.addColorStop(1, '#173f36'); x.fillStyle = gr; x.fillRect(0, 0, 1080, 1920);
    const g3 = $('g3d'); x.save(); x.beginPath(); x.roundRect(60, 330, 960, 900, 44); x.clip(); try { if (g3 && window.BFY_R3D && BFY_R3D.ready) BFY_R3D.frame(.001); for (const k of window.BFY_R3D && BFY_R3D.ready ? [g3, cv] : [cv]) if (k && k.width) { const o = Math.max(960 / k.width, 900 / k.height), w = 960 / o, h = 900 / o; x.drawImage(k, kis(k.width * alan().gx / alan().w - w / 2, 0, k.width - w), (k.height - h) / 2, w, h, 60, 330, 960, 900); } } catch (e) { } x.restore();
    x.textAlign = 'center'; x.fillStyle = '#f1ca75'; F(800, 44); x.fillText('MERCEK KESKİN NİŞANCI', 540, 170); x.fillStyle = '#fff'; F(800, g.ad.length > 16 ? 58 : 72); x.fillText(g.id ? 'Görev ' + g.id + ': ' + g.ad : g.ad, 540, 262, 1000); F(800, 110); x.fillStyle = '#f1ca75'; for (let i = 0; i < 3; i++) { x.globalAlpha = i < s.yildiz ? 1 : .22; x.fillText('★', 420 + i * 120, 1370); } x.globalAlpha = 1; x.fillStyle = '#fff'; F(800, 150); x.fillText(paylas.puan + ' puan', 540, 1540);
    F(600, 42); x.fillStyle = '#cfe0d8'; x.fillText(olc() ? s.sivi[0] + ', n = ' + tr(s.sivi[1], 2) : s.r.gecti + ' / ' + s.r.n + ' sahne', 540, 1620); F(700, 42); x.fillStyle = '#f1ca75'; x.fillText('benfizikyapamiyorum.com/oyunlar.html', 540, 1780); return c;
  }
  $('snPaylas').onclick = async () => {
    const c = kart(), y = metin() + ' https://benfizikyapamiyorum.com/mercek-nisanci.html'; if (/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent) && navigator.canShare) { try { const b = await new Promise(r => c.toBlob(r, 'image/png')), f = new File([b], 'mercek-skor.png', { type: 'image/png' }); if (navigator.canShare({ files: [f] })) await navigator.share({ files: [f], text: y }); else await navigator.share({ text: y }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
    const a = document.createElement('a'); a.href = c.toDataURL('image/png'); a.download = 'mercek-skor.png'; a.click(); try { await navigator.clipboard.writeText(y); } catch (e) { } $('paylasMenu').hidden = false;
  };
  hazirla(g); liste(); tablo(); requestAnimationFrame(dongu);
})();
