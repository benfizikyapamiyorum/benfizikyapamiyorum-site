/* BFY · Eğik Atış Nişancı — oyun akışı, göstergeler, ses, sonuç paneli. Fizik: nisan-fizik.js, 3B çizim: nisan3d-v2.js */
(function () {
  'use strict';
  const N = window.BFY_NISAN, $ = id => document.getElementById(id), D = Math.PI / 180;
  const cv = $('game'), ctx = cv.getContext('2d'), stage = $('stage'), oyun = $('oyun');
  const DENEME = /\/onizleme\//.test(location.pathname);   // önizlemede skor ve form gönderilmez
  const tr = (n, d = 1) => (Math.abs(n) < .5 * Math.pow(10, -d) ? 0 : n).toFixed(d).replace('.', ',');
  const kis = (v, a, b) => Math.max(a, Math.min(b, v));
  const GRUP = [['Temel atışlar', [1, 2, 3, 4]], ['Düşen, sürüklenen, kaçan', [5, 6, 7, 8, 9]], ['Başka dünyalar ve son sınav', [10, 11, 12]]];
  const RENK = { 'Dünya': '#8fcf9d', Ay: '#c9ccd4', Mars: '#d9764a' }, HIZLI = { 'Dünya': 1, Ay: 2, Mars: 1.5 };

  /* ---------- kayıt, rütbe, rozet ---------- */
  const RUTBE = [[0, 'Acemi Nişancı'], [800, 'Nişancı'], [2500, 'Keskin Nişancı'], [6000, 'Usta Nişancı'], [12000, 'Efsane Nişancı']];
  const ROZET = [['ilk', '🎯', 'İlk İsabet'], ['combo3', '🔥', 'Üst Üste 3 İsabet'], ['combo5', '⚡', 'Üst Üste 5 İsabet'], ['bullseye', '💥', 'Tam Merkez'], ['wall', '🧱', 'Duvar Aşırı'], ['wind', '🌬️', 'Rüzgârda İsabet'], ['moving', '🎈', 'Hareketli Hedef'], ['quiz', '🧠', 'Bilgili Nişancı'], ['ay', '🌙', 'Ay Nişancısı'], ['lvl5', '🏅', '5 Görev Tamam'], ['lvl10', '👑', '10 Görev Tamam'], ['gorevler', '🎓', '12 Görev Tamam']];
  const st = { best: 0, total: 0, badges: [], yildiz: {}, deneme: {}, puan: {}, seri: 0 };
  try { const s = JSON.parse(localStorage.getItem('bfy_egik_v1')); if (s) for (const k in st) if (s[k]) st[k] = s[k]; } catch (e) { }
  const kaydet = () => { try { localStorage.setItem('bfy_egik_v1', JSON.stringify(st)); } catch (e) { } };
  const rutbe = t => RUTBE.filter(r => t >= r[0]).pop()[1];
  const topla = o => Object.values(o).reduce((a, b) => a + b, 0);
  const acik = g => g.id === 1 || st.yildiz[g.id] || st.yildiz[g.id - 1] || (st.deneme[g.id - 1] || 0) >= 3;
  const yildizlar = (n, cls = '') => '<span class="yz ' + cls + '" aria-label="' + n + ' yıldız">' + [0, 1, 2].map(i => '<i class="' + (i < n ? 'dolu' : '') + '">★</i>').join('') + '</span>';
  const bugun = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const gunKaydi = () => { try { const k = JSON.parse(localStorage.getItem('bfy_egik_gun') || 'null'); return k && k.gun === bugun() ? k : null; } catch (e) { return null; } };

  /* ---------- durum ---------- */
  let g = N.GOREV.find(x => acik(x) && !st.yildiz[x.id]) || N.GOREV[0], s = N.baslat(g), durum = 'start', aci = 40, hiz = 15, oklar = true, sesli = true, son = 0, artik = 0, bekle = 0, balon = '', balonT = 0;
  const olay3d = (t, a) => { try { if (window.BFY_GAME.on) window.BFY_GAME.on(t, a); } catch (e) { console.error(e); } };

  /* ---------- ses ---------- */
  let ac = null, gurultu = null, ruzgarA = null;
  function sesKur() {
    if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
    try { ac = new (window.AudioContext || window.webkitAudioContext)(); gurultu = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = gurultu.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const n = ac.createBufferSource(), f = ac.createBiquadFilter(), a = ac.createGain(); n.buffer = gurultu; n.loop = true; f.type = 'bandpass'; f.frequency.value = 420; f.Q.value = 1.1; a.gain.value = 0; n.connect(f); f.connect(a); a.connect(ac.destination); n.start(); ruzgarA = a.gain; } catch (e) { ac = null; }
  }
  function patla(f0, f1, sure, v) { if (!ac || !sesli) return; const n = ac.createBufferSource(), f = ac.createBiquadFilter(), a = ac.createGain(), t = ac.currentTime; n.buffer = gurultu; f.type = 'lowpass'; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + sure); a.gain.setValueAtTime(v, t); a.gain.exponentialRampToValueAtTime(.001, t + sure); n.connect(f); f.connect(a); a.connect(ac.destination); n.start(t, Math.random()); n.stop(t + sure + .02); }
  function nota(f, t0, sure, tip = 'sine', v = .14, f2) { if (!ac || !sesli) return; const o = ac.createOscillator(), a = ac.createGain(), t = ac.currentTime + t0; o.type = tip; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + sure); a.gain.setValueAtTime(v, t); a.gain.exponentialRampToValueAtTime(.001, t + sure); o.connect(a); a.connect(ac.destination); o.start(t); o.stop(t + sure + .02); }

  /* ---------- açı ve hız ---------- */
  const hizS = () => g.kilit && g.kilit.v ? [g.kilit.v, g.kilit.v] : g.hiz;
  function ayarla(a, v) {
    if (g.kilit && g.kilit.aci != null) a = g.kilit.aci; const [v0, v1] = hizS();
    aci = kis(Math.round(a), N.ACI[0], N.ACI[1]); hiz = kis(Math.round(v * 10) / 10, v0, v1);
    $('kAci').value = aci; $('kHiz').value = hiz; $('vAci').textContent = aci + '°'; $('vHiz').textContent = tr(hiz) + ' m/s';
  }
  const hazir = () => durum === 'play' && !s.p && bekle <= 0;
  $('kAci').addEventListener('input', e => hazir() ? ayarla(+e.target.value, hiz) : ayarla(aci, hiz)); $('kHiz').addEventListener('input', e => hazir() ? ayarla(aci, +e.target.value) : ayarla(aci, hiz));
  // − ve + düğmeleri: basılı tutunca sürer
  document.querySelectorAll('[data-ad]').forEach(b => { let z = 0; const [k, m] = b.dataset.ad.split(':'), at = () => { if (hazir()) ayarla(k === 'a' ? aci + +m : aci, k === 'v' ? hiz + +m : hiz); }, dur = () => { clearTimeout(z); z = 0; };
    b.addEventListener('pointerdown', e => { e.preventDefault(); at(); const don = () => { at(); z = setTimeout(don, 55); }; z = setTimeout(don, 380); }); ['pointerup', 'pointerleave', 'pointercancel', 'blur'].forEach(t => b.addEventListener(t, dur)); b.addEventListener('contextmenu', e => e.preventDefault()); b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); at(); } }); });
  // sahnede sürükleme: yön açıyı, uzaklık hızı belirler
  let surukle = false;
  const dunya = e => { const B = window.BFY_R3D; if (B && B.ready) return B.pick(e.clientX, e.clientY); const r = cv.getBoundingClientRect(), P = plan2b(); return { x: (e.clientX - r.left - P.ox) / P.o, y: (P.oy - (e.clientY - r.top)) / P.o }; };
  function nisan(e) { const q = dunya(e); if (!q) return; const dx = q.x, dy = q.y - N.agiz(g), u = Math.hypot(dx, dy), [v0, v1] = hizS(), M = Math.max(...g.hedef.map(h => h.x)) * .62; if (u < 1.5) return; ayarla(dx <= 0 ? 85 : Math.atan2(dy, dx) / D, v0 + (v1 - v0) * kis((u - 3) / M, 0, 1)); }
  cv.addEventListener('pointerdown', e => { if (!hazir()) return; e.preventDefault(); surukle = true; try { cv.setPointerCapture(e.pointerId); } catch (x) { } nisan(e); });
  cv.addEventListener('pointermove', e => { if (surukle && hazir()) nisan(e); }); ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => cv.addEventListener(t, () => { surukle = false; }));
  const yazi = e => /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) && e.target.type !== 'range';
  addEventListener('keydown', e => {
    if (yazi(e) || e.ctrlKey || e.metaKey || e.altKey) return; const T = { ArrowUp: [1, 0], ArrowDown: [-1, 0], ArrowRight: [0, 1], ArrowLeft: [0, -1] }[e.key];
    if (T && durum === 'play') { e.preventDefault(); if (hazir()) ayarla(aci + T[0] * (e.shiftKey ? 5 : 1), hiz + T[1] * (e.shiftKey ? 1 : .1)); return; }
    if (e.key === 'Escape') oyun.classList.remove('tam');
    if ((e.key === ' ' || e.key === 'Enter') && e.target.tagName !== 'BUTTON' && e.target.tagName !== 'A') { if (durum === 'play') { e.preventDefault(); atesle(); } else if (e.key === 'Enter' && (!$('ekranBilgi').hidden && !$('menu').hidden || !$('bitis').hidden)) { e.preventDefault(); basla(); } }
  });

  /* ---------- görev listesi ve kısa bilgi ---------- */
  function kapat() { $('sonuc').hidden = true; $('bitis').hidden = true; oyun.classList.remove('sonuclu'); stage.classList.remove('bitti', 'oynuyor'); balon = ''; }
  function liste() {
    durum = 'start'; kapat(); const k = gunKaydi();
    $('ozet').innerHTML = '<b>' + topla(st.yildiz) + '</b> / 36 yıldız<span>' + rutbe(st.total) + '</span>';
    let h = '<button type="button" class="gk gunluk" data-g="0"><span class="no">★</span><b>Günün denemesi</b><span class="kilit">' + (k ? 'Bugünkü skorun ' + k.skor + '. Tekrar oynayabilirsin, skor değişmez.' : 'Herkese aynı üç hedef. Tabloya ilk denemen yazılır.') + '</span></button>';
    for (const [ad, L] of GRUP) { h += '<div class="gz ust"><h3>' + ad + '</h3><div class="gl">'; for (const id of L) { const x = N.GOREV[id - 1], a = acik(x); h += '<button type="button" class="gk" data-g="' + id + '"' + (a ? '' : ' disabled') + '><span class="no">' + id + '</span><b>' + x.ad + (x.yer !== 'Dünya' ? ' <i class="yr" style="background:' + RENK[x.yer] + '" title="' + x.yer + '"></i>' : '') + '</b>' + (a ? yildizlar(st.yildiz[id] || 0) : '<span class="kilit">Kilitli</span>') + '</button>'; } h += '</div></div>'; }
    $('gorevler').innerHTML = h; $('ekranListe').hidden = false; $('ekranBilgi').hidden = true; $('menu').hidden = false; $('menu').scrollTop = 0; stage.classList.add('menude');
  }
  $('gorevler').addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (!b) return; const x = +b.dataset.g ? N.GOREV[b.dataset.g - 1] : N.gunluk(bugun()); if (x) bilgi(x); });
  const adi = () => g.id ? 'Görev ' + g.id + ' · ' + g.yer : 'Bugün';
  function hazirla(x) { const yeni = x !== g || !window.BFY_GAME._k; g = x; s = N.baslat(g); artik = 0; bekle = 0; if (yeni) { window.BFY_GAME._k = 1; olay3d('gorev'); } else olay3d('bas'); }
  function bilgi(x) {
    hazirla(x); durum = 'start'; kapat(); const [v0, v1] = hizS(); ayarla(30, (v0 + v1) / 2);
    $('bNo').textContent = adi(); $('bAd').textContent = g.ad; $('bIs').textContent = g.is; $('bFikir').textContent = g.fikir;
    const n = g.hedef.length; $('bHedef').innerHTML = '<li><i>★</i>' + (n > 1 ? 'Bütün hedefleri vur' : 'Hedefi vur') + ' <small>' + g.hak + ' atış hakkın var</small></li><li><i>★</i>En çok ' + g.iki + ' atışta bitir</li><li><i>★</i>Merkezden vur <small>' + (n > 1 ? 'her hedefte sarı bölgeye' : 'sarı bölgeye') + '</small></li>';
    $('ekranListe').hidden = true; $('ekranBilgi').hidden = false; $('menu').hidden = false; stage.classList.add('menude'); $('menu').scrollTop = 0;
  }
  function basla() {
    sesKur(); hazirla(g); kapat(); durum = 'play'; bekle = .25; $('menu').hidden = true; stage.classList.remove('menude'); stage.classList.add('oynuyor');
    const [v0, v1] = hizS(), k = g.kilit || {}; ayarla(aci, hiz); $('sAci').classList.toggle('kilitli', k.aci != null); $('sHiz').classList.toggle('kilitli', k.v != null); $('kHiz').min = v0; $('kHiz').max = v1; ayarla(aci, hiz);
    if (g.id) { st.deneme[g.id] = (st.deneme[g.id] || 0) + 1; kaydet(); } if (document.activeElement) document.activeElement.blur();
    if (!tam()) { const r = stage.getBoundingClientRect(), u = document.querySelector('.clarity-header'), a = u ? Math.max(0, u.getBoundingClientRect().bottom) : 0; if (r.bottom > innerHeight || r.top < a) scrollTo({ top: scrollY + r.top - (u ? u.offsetHeight : 0) - 10, behavior: 'smooth' }); }
  }
  function atesle() { if (!hazir()) return; surukle = false; balon = ''; N.ates(s, g, aci, hiz); patla(900, 60, .7, .55); nota(95, 0, .35, 'sine', .4, 32); olay3d('ates'); }

  /* ---------- atış sonucu ---------- */
  const hedefAdi = h => h.tur === 'yer' ? 'halka' : h.tur === 'pano' ? 'pano' : h.duser ? 'hedef' : 'balon';
  const fark = r => { const i = s.vurulan.findIndex(v => !v), h = g.hedef[i < 0 ? 0 : i], q = N.hedefYeri(g, h, r.t0 + r.t, r.t0); return { i, h, q, dx: r.x - q.x }; };
  function kisa(r) {
    if (r.tur === 'isabet') return r.merkez ? 'Tam merkez!' : 'İsabet!';
    if (r.yanlisAci) return 'Halkaya düştü ama bu açıyı zaten kullandın';
    if (r.tur === 'duvar') return r.eksik > 0 ? (r.w.kaya ? 'Kayalığa' : 'Duvara') + ' çarptı: ' + tr(r.eksik) + ' m alçaktan geldi' : (r.w.kaya ? 'Kayalığın' : 'Duvarın') + ' üstüne düştü';
    const f = fark(r); if (f.h.tur === 'pano' && r.pano) return 'Panonun ' + tr(Math.abs(r.pano.d) - f.h.r) + ' m ' + (r.pano.d > 0 ? 'üstünden' : 'altından') + ' geçti';
    if (f.h.tur === 'pano') return 'Top panoya ulaşamadı'; if (f.h.tur === 'balon') return 'En yakın geçiş: ' + tr(Math.max(0, r.yakin || 0)) + ' m';
    return tr(Math.abs(f.dx)) + ' m ' + (f.dx < 0 ? 'kısa' : 'uzun') + ' düştü';
  }
  function sonuc(r) {
    const ok = r.tur === 'isabet'; olay3d('son', r); balon = kisa(r); balonT = 3.2; bekle = ok ? 1.5 : .7;
    const ver = id => { if (!st.badges.includes(id)) { st.badges.push(id); yeniRozet.push(ROZET.find(x => x[0] === id)); } };
    if (ok) { nota(523, 0, .2); nota(r.merkez ? 1046 : 784, .1, .4); patla(2400, 300, .25, .25); st.seri = (st.seri || 0) + 1; ver('ilk'); if (st.seri >= 3) ver('combo3'); if (st.seri >= 5) ver('combo5'); if (r.merkez) ver('bullseye'); if ((g.duvar || []).some(w => w.x < r.x)) ver('wall'); if (g.ruzgar) ver('wind'); if (r.h.v) ver('moving'); }
    else { st.seri = 0; if (r.tur === 'uzak') nota(200, 0, .3, 'triangle', .1, 90); else { patla(g.yer === 'Ay' ? 160 : 420, 50, .4, .5); nota(80, 0, .22, 'sine', .3, 36); } }
    kaydet(); if (s.bitti) { bekle = 99; bitir(); }
  }

  /* ---------- neden böyle oldu? ---------- */
  function neden(b) {
    const r = s.atislar[s.atislar.length - 1], a = []; let bas;
    if (b.ok) {
      bas = b.yildiz === 3 ? 'Kusursuz atış' : 'Hedef tamam'; a.push('Son atışın: ' + r.aci + '° ve ' + tr(r.v) + ' m/s. Top ' + tr(r.tepe) + ' m’ye kadar çıktı, ' + tr(r.t) + ' s havada kaldı.');
      if (!b.az) a.push('İkinci yıldız için ' + g.iki + ' atışta bitirmelisin; ' + b.atis + ' atış kullandın. Kaçırdığın atışın izi ekranda kalır, bir sonraki ayarı ona göre yap.');
      if (!b.merkez) { const v = s.vurulan.map((x, i) => [x, g.hedef[i]]).filter(x => !x[0].merkez).sort((x, y) => y[0].sap - x[0].sap)[0]; a.push('Merkezin ' + tr(v[0].sap, 2) + ' m yanına geldin. Yıldız için en çok ' + tr(v[1].r * .4, 2) + ' m uzakta olmalı.'); }
      if (b.yildiz === 3) a.push(g.fikir); return [bas, a, null];
    }
    const f = fark(r), i = f.i; bas = kisa(r); let ideal = null;
    if (r.tur === 'duvar' && r.eksik > 0) a.push('Duvara vardığında top ' + tr(Math.max(0, r.y), 0) + ' m yüksekteydi, duvar ' + r.w.h + ' m. Daha dik bir açı topu daha yükseğe çıkarır.');
    if (r.yanlisAci) a.push(r.aci === 45 ? '45° iki gruba da girmez. Bir atış 45°’den küçük, bir atış 45°’den büyük açıyla olmalı.' : 'Bu açıyla halkayı zaten vurmuştun. Şimdi 45°’nin öbür yanındaki açıyı dene: ' + r.aci + '° yerine yaklaşık ' + (90 - r.aci) + '°.');
    else if (f.h.duser) { const e = Math.round(Math.atan2(f.h.y - N.agiz(g), f.h.x) / D); a.push('Hedef, top ateşlendiği anda düşmeye başlar. İkisi de aynı ivmeyle düştüğü için doğrudan hedefe nişan alman yeterli: yaklaşık ' + e + '°. Sen ' + r.aci + '° seçtin.'); ideal = N.hizBul(g, i, e, r.t0) && { aci: e, v: Math.max(r.v, N.hizBul(g, i, e, r.t0).v) }; }
    else if (g.kilit && g.kilit.v) { const c = coz2(i); if (c) { a.push('Hız ' + g.kilit.v + ' m/s iken ' + c.aci + '° bu halkayı vurur. Sen ' + r.aci + '° seçtin.'); ideal = c; } }
    else { const c = N.hizBul(g, i, r.aci, r.t0);
      if (c) { ideal = c; a.push((g.kilit ? 'Yatay atışta' : r.aci + '° ile atınca') + ' hızın ' + tr(c.v) + ' m/s olmalıydı. Sen ' + tr(r.v) + ' m/s seçtin' + (Math.abs(c.v - r.v) < .75 ? '; çok az fark kaldı.' : '.')); }
      else { const e = N.coz(g, i, r.t0); a.push('Bu görevde ' + r.aci + '° ile hiçbir hızda hedefe ulaşamazsın.' + (e ? ' Örneğin ' + e.aci + '° ve ' + tr(e.v) + ' m/s işe yarar.' : '')); ideal = e; } }
    if (f.h.v) a.push('Hedef hareketli: top ' + tr(r.t) + ' s uçtu, bu sürede hedef ' + tr(f.h.v * r.t) + ' m yol aldı. Bu hesap, ateş ettiğin an içindir.');
    if (g.top === 'hafif') a.push('Bu topta hava direnci var. Menzil formülü burada tutmaz; formülün verdiğinden daha hızlı atman gerekir.');
    a.push(g.fikir); return [bas, a, ideal];
  }
  const coz2 = i => { let en = null; for (let a = 1; a < 85; a++) { const r = N.hizBul(g, i, a); if (r && (!en || r.sap < en.sap)) en = r; } return en; };

  // iki grafik: atışların yolu (eşit zaman noktalarıyla) ve son atışın hız bileşenleri
  function yolGrafik(ideal) {
    const Wd = 560, L = 40, R = 12, T = 12, B = 34, son = s.atislar[s.atislar.length - 1], id = ideal ? N.dene(g, ideal.aci, ideal.v, son.t0, s.vurulan) : null;
    const hep = s.atislar.concat(id || []), xM = Math.max(...g.hedef.map(h => h.x + h.r + 2), ...hep.map(r => r.x)) * 1.03, yM = Math.max(N.agiz(g) + 2, ...g.hedef.map(h => (h.y || 0) + h.r), ...hep.map(r => r.tepe), ...(g.duvar || []).map(w => w.h)) * 1.08, o = Math.min((Wd - L - R) / xM, 250 / yM), H = Math.max(120, yM * o + T + B);
    const X = x => (L + x * o).toFixed(1), Y = y => (H - B - y * o).toFixed(1), yol = z => 'M' + z.filter((q, i) => i % 3 === 0 || i === z.length - 1).map(q => X(q.x) + ' ' + Y(q.y)).join('L');
    let h = '<svg viewBox="0 0 ' + Wd + ' ' + H.toFixed(0) + '" role="img" aria-label="Atışların yolu">'; const ad = [5, 10, 20, 50].find(d => xM / d <= 8) || 50;
    for (let x = 0; x <= xM; x += ad) h += '<text x="' + X(x) + '" y="' + (H - B + 16).toFixed(1) + '" text-anchor="middle">' + x + '</text>'; for (let y = 0; y <= yM; y += ad) h += '<path class="iz" d="M' + L + ' ' + Y(y) + 'H' + (Wd - R) + '"/><text x="' + (L - 7) + '" y="' + (+Y(y) + 4) + '" text-anchor="end">' + y + '</text>';
    for (const w of g.duvar || []) h += '<rect class="dv" x="' + X(w.x - w.w / 2) + '" y="' + Y(w.h) + '" width="' + (w.w * o).toFixed(1) + '" height="' + (w.h * o).toFixed(1) + '"/>';
    g.hedef.forEach(k => { const q = N.hedefYeri(g, k, son.t0 + son.t, son.t0); h += k.tur === 'yer' ? '<path class="hd" d="M' + X(q.x - k.r) + ' ' + Y(0) + 'H' + X(q.x + k.r) + '"/>' : k.tur === 'pano' ? '<path class="hd" d="M' + X(q.x) + ' ' + Y(q.y - k.r) + 'V' + Y(q.y + k.r) + '"/>' : '<circle class="hdb" cx="' + X(q.x) + '" cy="' + Y(q.y) + '" r="' + (k.r * o).toFixed(1) + '"/>'; });
    s.atislar.slice(0, -1).forEach(r => { h += '<path class="es" d="' + yol(r.iz) + '"/>'; }); if (id) h += '<path class="id" d="' + yol(id.iz) + '"/>'; h += '<path class="hz" d="' + yol(son.iz) + '"/>';
    const ar = son.t > 8 ? 1 : .5; let k = 0; son.iz.forEach(q => { if (q.t >= k * ar - 1e-6) { h += '<circle class="nk" r="3.4" cx="' + X(q.x) + '" cy="' + Y(q.y) + '"/>'; k++; } });
    $('snYolNot').innerHTML = '<span class="cz koyu"></span>son atışın' + (s.atislar.length > 1 ? ' &nbsp; <span class="cz soluk"></span>öncekiler' : '') + (id ? ' &nbsp; <span class="cz kesik"></span>hedefi vuran atış' : '') + '. Noktalar ' + tr(ar) + ' s aralıklı' + (g.top === 'hafif' ? ': hava direnci yüzünden yatay aralıklar daralıyor.' : ': yatay aralıklar eşit, çünkü yatay hız sabit.');
    return h + '<text x="' + (Wd - R) + '" y="' + (H - 3).toFixed(1) + '" text-anchor="end" class="ek">yatay uzaklık (m)</text></svg>';
  }
  function hizGrafik() {
    const r = s.atislar[s.atislar.length - 1], k = r.iz, W = 560, H = 190, L = 40, R = 60, T = 12, B = 34, tM = r.t || 1, hep = k.flatMap(q => [q.vx, q.vy]), a = Math.min(0, ...hep), b = Math.max(1, ...hep) * 1.1, X = t => (L + t / tM * (W - L - R)).toFixed(1), Y = v => (T + (b - v) / (b - a) * (H - T - B)).toFixed(1), yol = n => 'M' + k.filter((q, i) => i % 3 === 0 || i === k.length - 1).map(q => X(q.t) + ' ' + Y(q[n])).join('L'), u = k[k.length - 1];
    const ad = [2, 5, 10, 20].find(d => (b - a) / d <= 6) || 20; let h = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Son atışın yatay ve düşey hızının zamana göre grafiği">'; for (let v = Math.ceil(a / ad) * ad; v <= b; v += ad) h += '<path class="' + (v ? 'iz' : 'sif') + '" d="M' + L + ' ' + Y(v) + 'H' + (W - R) + '"/><text x="' + (L - 7) + '" y="' + (+Y(v) + 4) + '" text-anchor="end">' + String(v).replace('-', '−') + '</text>';
    const td = [.5, 1, 2, 5].find(d => tM / d <= 7) || 5; for (let t = 0; t <= tM; t += td) h += '<text x="' + X(t) + '" y="' + (H - B + 16) + '" text-anchor="middle">' + String(t).replace('.', ',') + '</text>';
    let y1 = +Y(u.vx), y2 = +Y(u.vy); if (Math.abs(y1 - y2) < 15) { y1 -= 8; y2 += 8; }
    return h + '<path class="vx" d="' + yol('vx') + '"/><path class="vy" d="' + yol('vy') + '"/><text class="tx" x="' + (W - R + 6) + '" y="' + (y1 + 4) + '">yatay</text><text class="ty" x="' + (W - R + 6) + '" y="' + (y2 + 4) + '">düşey</text><text x="' + (W - R) + '" y="' + (H - 3) + '" text-anchor="end" class="ek">zaman (s)</text></svg>';
  }

  /* ---------- bitiş ---------- */
  let paylas = { ok: false, puan: 0 }, yeniRozet = [];
  function puanla(b) { let p = 0; s.vurulan.forEach((v, i) => { if (v) p += (100 + 80 * Math.max(0, 1 - v.sap / g.hedef[i].r)) / g.hedef.length; }); if (b.ok) p += (g.hak - b.atis) * 40; return Math.round(p * (g.id ? 1 + g.id * .05 : 2)); }
  function bitir() {
    const b = s.bitti, puan = puanla(b), ok = b.ok; let rekor = false, not = ''; const gun = !g.id;
    const ver = id => { if (!st.badges.includes(id)) { st.badges.push(id); yeniRozet.push(ROZET.find(x => x[0] === id)); } };
    if (gun) { if (!gunKaydi()) { try { localStorage.setItem('bfy_egik_gun', JSON.stringify({ gun: g.gun, skor: puan, sent: false })); } catch (e) { } } else not = 'Tabloya bugünkü ilk denemen yazılır.'; }
    else if (ok) { rekor = puan > (st.puan[g.id] || 0); st.puan[g.id] = Math.max(puan, st.puan[g.id] || 0); st.yildiz[g.id] = Math.max(st.yildiz[g.id] || 0, b.yildiz); if (g.yer === 'Ay') ver('ay'); const n = N.GOREV.filter(x => st.yildiz[x.id]).length; if (n >= 5) ver('lvl5'); if (n >= 10) ver('lvl10'); if (n >= 12) ver('gorevler'); }
    if (ok || gun) { st.total += puan; st.best = Math.max(st.best, topla(st.puan)); } kaydet(); if (ok) [523, 659, 784, 1046].forEach((f, i) => nota(f, .5 + i * .09, .25));
    paylas = { ok: ok || gun, puan }; const [bas, acik_, ideal] = neden(b), sonraki = g.id ? N.GOREV[g.id] : null, buG = g, buS = s, yeni = yeniRozet; yeniRozet = [];
    setTimeout(() => {
      if (s !== buS || durum !== 'play') return; durum = 'end'; balon = ''; stage.classList.remove('oynuyor'); stage.classList.add('bitti');
      $('bitis').className = 'bitis ' + (ok ? 'iyi' : 'kotu'); $('btBas').textContent = bas; $('btYildiz').innerHTML = ok ? yildizlar(b.yildiz, 'buyuk') : ''; const ileri = sonraki && acik(sonraki); $('btSonraki').hidden = !ileri; $('btSonraki').classList.toggle('alt', !ok); $('btTekrar').classList.toggle('alt', !!(ok && ileri)); $('bitis').hidden = false;
      $('snBas').textContent = bas; $('snAcik').innerHTML = acik_.map(x => '<p>' + x + '</p>').join('');
      $('snPuan').innerHTML = ok || gun ? '<b>+' + puan + '</b> puan' + (rekor ? ' <em>bu görevde rekorun</em>' : '') + '<span>' + (gun ? not : 'Görev toplamın ' + topla(st.puan) + ' · ' + rutbe(st.total)) + '</span>' : '<span>Bu görevde ' + st.deneme[buG.id] + '. deneme</span>';
      $('snYol').innerHTML = yolGrafik(ideal); $('snHiz').innerHTML = hizGrafik();
      $('snYeni').innerHTML = yeni.length ? 'Yeni rozet: ' + yeni.map(r => r[1] + ' ' + r[2]).join(' · ') : ''; $('snYeni').hidden = !yeni.length;
      $('snRozet').innerHTML = ROZET.map(r => '<span title="' + r[2] + '" class="' + (st.badges.includes(r[0]) ? 'var' : '') + '">' + r[1] + '</span>').join('');
      const gk = gunKaydi(), yaz = gun ? gk && !gk.sent : ok; $('snPaylas').hidden = !paylas.ok; $('snSkor').hidden = !yaz; $('skBaslik').textContent = gun ? 'Bugünkü skorunu tabloya yaz: ' + (gk ? gk.skor : puan) : 'Görev toplamını tabloya yaz: ' + topla(st.puan); $('skDurum').textContent = ''; $('skGonder').disabled = false; soru(); $('paylasMenu').hidden = true;
      $('sonuc').hidden = false; $('sonuc').scrollTop = 0; oyun.classList.add('sonuclu');
    }, ok ? 1900 : 1300);
  }

  /* ---------- göstergeler ---------- */
  const yaz = (el, v) => { if (el._v !== v) { el._v = v; el.textContent = v; } }, H = {}; ['h1a', 'h1', 'h2a', 'h2', 'h3a', 'h3', 'h4', 'hGorev', 'hGez', 'ipucu', 'bAtes'].forEach(i => H[i] = $(i));
  function hud() {
    const p = s.p, i = Math.max(0, s.vurulan.findIndex(v => !v)), h = g.hedef[i], q = N.hedefYeri(g, h, s.t, p ? p.t0 : null);
    yaz(H.hGorev, adi()); yaz(H.hGez, 'g = ' + tr(N.YER[g.yer].g) + ' m/s²' + (HIZLI[g.yer] > 1 ? ' · ' + tr(HIZLI[g.yer], g.yer === 'Ay' ? 0 : 1) + '× hızlı' : ''));
    if (p) { yaz(H.h1a, 'Yatay hız'); yaz(H.h1, tr(p.vx) + ' m/s'); yaz(H.h2a, 'Düşey hız'); yaz(H.h2, (p.vy > .05 ? '↑ ' : p.vy < -.05 ? '↓ ' : '') + tr(Math.abs(p.vy)) + ' m/s'); yaz(H.h3a, 'Yükseklik'); yaz(H.h3, tr(Math.max(0, p.y)) + ' m'); }
    else { yaz(H.h1a, 'Hedefin uzaklığı'); yaz(H.h1, tr(q.x, h.v ? 1 : 0) + ' m'); yaz(H.h2a, h.tur === 'yer' ? 'Namlunun yüksekliği' : 'Hedefin yüksekliği'); yaz(H.h2, tr(h.tur === 'yer' ? N.agiz(g) : h.y) + ' m'); yaz(H.h3a, g.ruzgar ? 'Rüzgâr' : 'Hava direnci'); yaz(H.h3, g.ruzgar ? (g.ruzgar > 0 ? '→ ' : '← ') + Math.abs(g.ruzgar) + ' m/s' : g.top === 'hafif' ? 'var' : 'yok'); }
    yaz(H.h4, (g.hak - s.atis) + ' / ' + g.hak); H.bAtes.disabled = !hazir();
    let ip = balon; if (!ip && durum === 'play' && !p && s.atis === 0) ip = g.kilit && g.kilit.aci != null ? 'Hızı ayarla, sonra ateş et' : g.kilit ? 'Açıyı ayarla, sonra ateş et' : g.id === 1 ? 'Sahnede sürükle ya da alttan ayarla, sonra ateş et' : g.hedef[0].duser ? 'Düz çizgi, topun ilk hareket yönüdür' : ''; else if (!ip && durum === 'play' && !p && h.ek && s.vurulan.some(Boolean)) ip = 'Şimdi ' + h.ek + ' açıyla'; yaz(H.ipucu, ip); H.ipucu.hidden = !ip;
  }

  /* ---------- sahnenin üstündeki çizimler (3B ve 2B ortak) ---------- */
  function plan2b() { const w = stage.clientWidth, h = stage.clientHeight, X = Math.max(...g.hedef.map(k => k.x + (k.gez || 0))) + 8, Y = Math.max(X * .42, ...g.hedef.map(k => (k.y || 0) + 5), ...(g.duvar || []).map(k => k.h + 5), N.agiz(g) + 8), o = Math.min((w - 30) / (X + 5), h * .68 / Y); return { o, ox: 5 * o + 10, oy: h * .8 }; }
  function ust(P, o) {   // P(x, y): dünya → ekran
    const c = ctx, nokta = (q, r) => { const a = P(q.x, q.y); c.beginPath(); c.arc(a.x, a.y, r, 0, 7); c.fill(); };
    const iz = (L, renk, kal) => { c.strokeStyle = renk; c.lineWidth = kal; c.lineJoin = 'round'; c.beginPath(); L.forEach((q, i) => { const a = P(q.x, q.y); i ? c.lineTo(a.x, a.y) : c.moveTo(a.x, a.y); }); c.stroke(); };
    if (durum === 'start') return;
    s.atislar.slice(-3).forEach((r, i, A) => { const sonu = i === A.length - 1; iz(r.iz, sonu ? 'rgba(241,202,117,.75)' : 'rgba(255,255,255,.28)', sonu ? 2.5 : 1.5); if (sonu) { c.fillStyle = 'rgba(255,236,190,.95)'; const ar = r.t > 8 ? 1 : .5; let k = 0; r.iz.forEach(q => { if (q.t >= k * ar - 1e-6) { nokta(q, 3); k++; } }); } });
    if (hazir()) { const L = N.onizle(g, aci, hiz, g.iz); c.fillStyle = '#fff'; c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 4; const n = Math.max(3, Math.round(L.length / 34)); for (let i = 4; i < L.length; i += n) { c.globalAlpha = g.iz > 50 ? .95 : 1 - i / L.length * .75; nokta(L[i], 3); } c.globalAlpha = 1; c.shadowBlur = 0;
      if (g.hedef[0].duser) { const e = aci * D, a = P(0, N.agiz(g)), b = P(Math.cos(e) * 60, N.agiz(g) + Math.sin(e) * 60); c.setLineDash([7, 8]); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); c.setLineDash([]); } }
    const p = s.p; if (p) { iz(p.iz.concat({ x: p.x, y: p.y }), 'rgba(241,202,117,.9)', 3);
      if (oklar) { const b = P(p.x, p.y), k = 3.1 * (stage.clientWidth < 600 ? .75 : 1), ok = (dx, dy, renk, yz) => { const u = Math.hypot(dx, dy); if (u < 7) return; const x = b.x + dx, y = b.y + dy, ex = dx / u, ey = dy / u; c.strokeStyle = c.fillStyle = renk; c.lineWidth = 4; c.beginPath(); c.moveTo(b.x, b.y); c.lineTo(x - ex * 9, y - ey * 9); c.stroke(); c.beginPath(); c.moveTo(x, y); c.lineTo(x - ex * 12 - ey * 6, y - ey * 12 + ex * 6); c.lineTo(x - ex * 12 + ey * 6, y - ey * 12 - ex * 6); c.fill(); c.font = '800 14px "Plus Jakarta Sans",sans-serif'; c.lineWidth = 3.5; c.strokeStyle = 'rgba(6,14,14,.75)'; c.textAlign = dx > 0 ? 'left' : 'center'; const tx = x + (dx > 0 ? 7 : 0), ty = y + (dy > 0 ? 17 : dy < 0 ? -8 : 5); c.strokeText(yz, tx, ty); c.fillText(yz, tx, ty); }; ok(p.vx * k, 0, '#8fd6ff', 'vₓ'); ok(0, -p.vy * k, '#ff9d8f', 'vᵧ'); } }
  }
  function ciz() {
    const w = stage.clientWidth, h = stage.clientHeight, d = Math.min(devicePixelRatio || 1, 2); if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); } ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, w, h);
    const B = window.BFY_R3D; if (B && B.ready) { if (B.hazir) ust(B.proj); return; }
    // 3B açılmazsa sade 2B sahne
    const P = plan2b(), X = x => P.ox + x * P.o, Y = y => P.oy - y * P.o, gr = ctx.createLinearGradient(0, 0, 0, h), uzay = g.yer === 'Ay'; gr.addColorStop(0, uzay ? '#05070d' : g.yer === 'Mars' ? '#b0794f' : '#6ea9d6'); gr.addColorStop(1, uzay ? '#141821' : '#e6e0cf'); ctx.fillStyle = gr; ctx.fillRect(0, 0, w, h); ctx.fillStyle = { 'Dünya': '#6f8a4c', Ay: '#77756f', Mars: '#9a5b38' }[g.yer]; ctx.fillRect(0, Y(0), w, h);
    ctx.fillStyle = '#8d877a'; if (g.kule) ctx.fillRect(X(-3), Y(g.kule), 5 * P.o, g.kule * P.o); for (const k of g.duvar || []) ctx.fillRect(X(k.x - k.w / 2), Y(k.h), k.w * P.o, k.h * P.o);
    g.hedef.forEach((k, i) => { if (s.vurulan[i] && k.tur === 'balon') return; const q = N.hedefYeri(g, k, s.t, s.p ? s.p.t0 : null); ctx.fillStyle = s.vurulan[i] ? '#7fe3b4' : '#c43a2c'; if (k.tur === 'yer') ctx.fillRect(X(q.x - k.r), Y(0) - 5, 2 * k.r * P.o, 7); else if (k.tur === 'pano') ctx.fillRect(X(q.x) - 3, Y(q.y + k.r), 6, 2 * k.r * P.o); else { ctx.beginPath(); ctx.arc(X(q.x), Y(q.y), k.r * P.o, 0, 7); ctx.fill(); } });
    ctx.save(); ctx.translate(X(0), Y(N.agiz(g))); ctx.rotate(-aci * D); ctx.fillStyle = '#2a2d31'; ctx.fillRect(-6, -6, 2.1 * P.o + 10, 12); ctx.restore(); ust((x, y) => ({ x: X(x), y: Y(y) })); if (s.p) { ctx.fillStyle = '#1b1e22'; ctx.beginPath(); ctx.arc(X(s.p.x), Y(s.p.y), 6, 0, 7); ctx.fill(); }
  }

  /* ---------- döngü ---------- */
  let hata3d = 0;
  function dongu(t) {
    requestAnimationFrame(dongu); const dt = Math.min(.05, (t - son) / 1000 || 0); son = t;
    try {
      if (durum === 'play') { if (bekle > 0) bekle -= dt; if (balon && !s.bitti && (balonT -= dt) <= 0) balon = ''; artik += dt * HIZLI[g.yer]; while (artik >= N.DT) { artik -= N.DT; const r = N.adim(s, g, N.DT); if (r) { sonuc(r); break; } } } else if (durum === 'start' && s.t < 1e4) s.t += dt;
      if (ac) ruzgarA.setTargetAtTime(durum === 'play' && sesli && g.ruzgar ? .07 : 0, ac.currentTime, .4); hud();
    } catch (e) { console.error(e); }
    const B = window.BFY_R3D; if (B && B.ready) { try { B.frame(dt || .016); hata3d = 0; } catch (e) { console.error(e); if (++hata3d >= 5) { B.ready = false; const c = $('g3d'); if (c) c.style.display = 'none'; } } }
    try { ciz(); } catch (e) { console.error(e); }
  }
  window.BFY_GAME = { canvas: cv, get s() { return s; }, get g() { return g; }, get aci() { return aci; }, get hiz() { return hiz; }, get durum() { return durum; }, ayarla, on: null };

  /* ---------- düğmeler ---------- */
  $('bBasla').onclick = basla; $('bAtes').onclick = atesle; $('bGeri').onclick = liste; $('btTekrar').onclick = $('snTekrar').onclick = basla; $('btSonraki').onclick = () => bilgi(N.GOREV[g.id]); $('btMenu').onclick = $('dMenu').onclick = liste;
  $('dOk').onclick = function () { oklar = !oklar; this.setAttribute('aria-pressed', oklar); }; $('dSes').onclick = function () { sesli = !sesli; this.setAttribute('aria-pressed', sesli); };
  const tam = () => !!(document.fullscreenElement || document.webkitFullscreenElement) || oyun.classList.contains('tam');
  $('dTam').onclick = () => { if (tam()) { oyun.classList.remove('tam'); if (document.fullscreenElement) document.exitFullscreen().catch(() => { }); else if (document.webkitFullscreenElement) document.webkitExitFullscreen(); } else { oyun.classList.add('tam'); const f = oyun.requestFullscreen || oyun.webkitRequestFullscreen; if (f) try { const p = f.call(oyun); if (p && p.catch) p.catch(() => { }); } catch (e) { } } };
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) oyun.classList.remove('tam'); });

  /* ---------- bonus soru ---------- */
  const SORU = window.BFY_NISAN_SORU || []; let sirada = Math.floor(Math.random() * (SORU.length || 1));
  function soru() {
    const q = SORU[sirada++ % SORU.length]; if (!q) return; $('sqSoru').textContent = q.q; $('sqAcik').hidden = true; const kutu = $('sqSik'); kutu.innerHTML = ''; let bitti = false;
    q.opts.map((o, i) => [Math.random(), o, i]).sort((a, b) => a[0] - b[0]).forEach(([, o, i]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'sik'; b.textContent = o; b._d = i === q.a;
      b.onclick = () => { if (bitti) return; bitti = true; [...kutu.children].forEach(x => { x.disabled = true; if (x._d) x.classList.add('dogru'); else if (x === b) x.classList.add('yanlis'); }); if (b._d) { st.total += 150; if (!st.badges.includes('quiz')) st.badges.push('quiz'); kaydet(); nota(660, 0, .2); nota(880, .1, .3); } $('sqAcik').textContent = (b._d ? 'Doğru, +150 puan. ' : 'Doğru cevap: ' + q.opts[q.a] + '. ') + q.exp; $('sqAcik').hidden = false; }; kutu.appendChild(b); });
  }

  /* ---------- skor tablosu ---------- */
  const DB = window.BFY_DB || null, UST = 50000;   // Firestore kuralındaki üst sınırla aynı olmalı
  const esc = x => String(x || '').replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
  try { $('skAd').value = (localStorage.getItem('bfy_egik_name') || localStorage.getItem('bfy_roket_name') || '').slice(0, 20); $('skMail').value = localStorage.getItem('bfy_egik_mail') || localStorage.getItem('bfy_roket_mail') || ''; } catch (e) { }
  const bas_ = (l, L, bos) => { l.innerHTML = L.map((v, i) => '<li><span>' + (i + 1) + '. ' + esc(v.ad) + '</span><b>' + Math.round(+v.skor || 0) + '</b></li>').join('') || '<li class="bos">' + bos + '</li>'; };
  function tablo() {
    const l = $('skListe'), m = $('skGun'), yok = x => { x.innerHTML = '<li class="bos">Tablo şu an yüklenemedi.</li>'; }; if (!DB) { yok(l); yok(m); return; } const C = DB.collection('egikatis_skorlar'), al = q => { const L = []; q.forEach(d => L.push(d.data())); return L; };
    C.where('skor', '<=', UST).orderBy('skor', 'desc').limit(10).get().then(q => bas_(l, al(q), 'Henüz skor yok. İlk sen ol.')).catch(() => yok(l));
    C.where('gun', '==', bugun()).limit(500).get().then(q => bas_(m, al(q).filter(v => v.mod === 'gunluk' && v.skor <= UST).sort((a, b) => b.skor - a.skor).slice(0, 10), 'Bugün henüz skor yok. İlk sen ol.')).catch(() => yok(m));
  }
  $('skForm').addEventListener('submit', e => {
    e.preventDefault(); const ad = $('skAd').value.trim().slice(0, 20) || 'Misafir', mail = $('skMail').value.trim().slice(0, 60), d = $('skDurum'); try { localStorage.setItem('bfy_egik_name', ad); localStorage.setItem('bfy_egik_mail', mail); } catch (x) { }
    if (DENEME) { d.textContent = 'Önizlemede skor gönderilmez.'; return; } const gk = !g.id ? gunKaydi() : null; if (!g.id && (!gk || gk.sent)) return; $('skGonder').disabled = true;
    if (/.+@.+\..+/.test(mail)) fetch('https://formspree.io/f/xykqweby', { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify({ ad, email: mail, _subject: 'Eğik Atış — yeni oyuncu', kaynak: 'Egik Atis Oyunu' }) }).catch(() => { });
    if (!DB) { d.textContent = 'Tabloya ulaşılamadı.'; return; } const v = { ad, skor: Math.min(gk ? gk.skor : topla(st.puan), UST), ts: firebase.firestore.FieldValue.serverTimestamp() }; if (gk) { v.mod = 'gunluk'; v.gun = gk.gun; }
    DB.collection('egikatis_skorlar').add(v).then(() => { d.textContent = 'Skorun tabloya yazıldı.'; if (gk) try { localStorage.setItem('bfy_egik_gun', JSON.stringify({ ...gk, sent: true })); } catch (x) { } tablo(); }).catch(() => { d.textContent = 'Skor gönderilemedi, birazdan yeniden dene.'; $('skGonder').disabled = false; });
  });

  /* ---------- skor kartı ---------- */
  const metin = () => 'Eğik Atış Nişancı’da ' + (g.id ? 'Görev ' + g.id + ': ' + paylas.puan + ' puan, ' + topla(st.yildiz) + '/36 yıldız' : 'günün denemesinde ' + paylas.puan + ' puan') + '. Sen de dene:';
  function kart() {
    const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; const x = c.getContext('2d'), F = (w, p) => x.font = w + ' ' + p + 'px "Plus Jakarta Sans",Arial,sans-serif', gr = x.createLinearGradient(0, 0, 0, 1920); gr.addColorStop(0, '#0c1f1a'); gr.addColorStop(1, '#173f36'); x.fillStyle = gr; x.fillRect(0, 0, 1080, 1920);
    const g3 = $('g3d'); x.save(); x.beginPath(); x.roundRect(60, 330, 960, 900, 44); x.clip(); try { if (g3 && window.BFY_R3D && BFY_R3D.ready) BFY_R3D.frame(.001); for (const k of [g3, cv]) if (k && k.width) { const o = Math.max(960 / k.width, 900 / k.height), w = 960 / o, h = 900 / o; x.drawImage(k, (k.width - w) / 2, (k.height - h) / 2, w, h, 60, 330, 960, 900); } } catch (e) { } x.restore();
    x.textAlign = 'center'; x.fillStyle = '#f1ca75'; F(800, 44); x.fillText('EĞİK ATIŞ NİŞANCI', 540, 170); x.fillStyle = '#fff'; F(800, 72); x.fillText(g.id ? 'Görev ' + g.id + ': ' + g.ad : g.ad, 540, 262); const y = s.bitti.yildiz; F(800, 110); x.fillStyle = '#f1ca75'; x.fillText('★'.repeat(y) + '☆'.repeat(3 - y), 540, 1370); x.fillStyle = '#fff'; F(800, 150); x.fillText(paylas.puan + ' puan', 540, 1540);
    const r = s.atislar[s.atislar.length - 1]; F(600, 42); x.fillStyle = '#cfe0d8'; x.fillText(r.aci + '° · ' + tr(r.v) + ' m/s · ' + s.bitti.atis + ' atış', 540, 1620); F(700, 42); x.fillStyle = '#f1ca75'; x.fillText('benfizikyapamiyorum.com/oyunlar.html', 540, 1780); return c;
  }
  $('snPaylas').onclick = async () => {
    const c = kart(), y = metin() + ' https://benfizikyapamiyorum.com/egik-atis.html'; if (/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent) && navigator.canShare) { try { const b = await new Promise(r => c.toBlob(r, 'image/png')), f = new File([b], 'egik-atis-skor.png', { type: 'image/png' }); if (navigator.canShare({ files: [f] })) await navigator.share({ files: [f], text: y }); else await navigator.share({ text: y }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
    const a = document.createElement('a'); a.href = c.toDataURL('image/png'); a.download = 'egik-atis-skor.png'; a.click(); try { await navigator.clipboard.writeText(y); } catch (e) { } $('paylasMenu').hidden = false;
  };
  { const [v0, v1] = hizS(); ayarla(30, (v0 + v1) / 2); } liste(); tablo(); requestAnimationFrame(dongu);
})();
