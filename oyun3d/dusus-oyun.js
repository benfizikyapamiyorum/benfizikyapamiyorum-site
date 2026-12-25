/* BFY · Düşüş Görevi — oyun akışı, bırakma, ölçüm, göstergeler, ses, sonuç paneli. Fizik: dusus-fizik.js, 3B çizim: dusus3d-v2.js */
(function () {
  'use strict';
  const N = window.BFY_DUSUS, $ = id => document.getElementById(id), tr = N.tr, DT = N.DT, kis = N.kis;
  const cv = $('game'), ctx = cv.getContext('2d'), stage = $('stage'), oyun = $('oyun');
  const GRUP = [['Serbest düşme', [1, 2, 3]], ['Atışlar', [4, 5, 6]], ['Ölçüm ve gezegenler', [7, 8, 9]], ['Hava direnci', [10, 11, 12]]];

  /* ---------- kayıt, rütbe, rozet ---------- */
  const RUTBE = [[0, 'Çırak Pilot'], [900, 'Dron Pilotu'], [2600, 'Usta Pilot'], [6000, 'Düşüş Uzmanı'], [12000, 'Efsane Pilot']];
  const ROZET = [['ilk', '📦', 'İlk Teslimat'], ['tahmin', '🔮', 'Doğru Tahmin'], ['ard3', '🔥', 'Üst Üste 3 İsabet'], ['kasa20', '🚚', 'Toplam 20 İsabet'], ['orta3', '🎯', 'Tam Ortası: bir görevde 3 kez'], ['tepe', '⛰️', 'Tepe Noktası'], ['iki', '↕️', 'Çemberden inerken geçir'], ['olcum', '⏱️', 'İyi Ölçümcü'], ['ay', '🌙', 'Ay Kuryesi'], ['parasut', '🪂', 'Yumuşak İniş'], ['quiz', '🧠', 'Düşme Bilgini'], ['gorevler', '🎓', '12 Görev Tamam']];
  const st = { best: 0, total: 0, badges: [], yildiz: {}, deneme: {}, puan: {}, gun: null, gunSeri: 0, isabet: 0 };
  try { const s = JSON.parse(localStorage.getItem('bfy_dusus_v1')); if (s) for (const k in st) if (s[k]) st[k] = s[k]; } catch (e) { }
  const kaydet = () => { try { localStorage.setItem('bfy_dusus_v1', JSON.stringify(st)); } catch (e) { } };
  const rutbe = t => RUTBE.filter(r => t >= r[0]).pop()[1], topla = o => Object.values(o).reduce((a, b) => a + b, 0);
  const acik = g => g.id === 1 || st.yildiz[g.id] || st.yildiz[g.id - 1] || (st.deneme[g.id - 1] || 0) >= 3;
  const yildizlar = (n, cls = '') => '<span class="yz ' + cls + '" aria-label="' + n + ' yıldız">' + [0, 1, 2].map(i => '<i class="' + (i < n ? 'dolu' : '') + '">★</i>').join('') + '</span>';
  const gunAd = (k = 0) => { const d = new Date(); d.setDate(d.getDate() - k); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

  /* ---------- durum ----------
     faz: hazir (hesap zamanı) → gel (hedef yaklaşıyor) → ucus → ara (sefer sonucu) → … → cevap (ölçüm) → bit */
  let g = N.GOREV.find(x => acik(x) && !st.yildiz[x.id]) || N.GOREV[0], durum = 'start', sesli = true, son = 0, balon = '', balonT = 0, balonS = '', s;
  const seferKur = () => { s.d = N.kur(g, s.i, s.ay, s.gizli); s.iz = { y: [s.d.y], v: [s.d.v] }; s.art = 0; s.sure = null; s.bx = null; s.son = null; s.sonra = 0; };
  const kur = () => { s = { i: 0, faz: 'hazir', tahmin: null, L: [], izL: [], olc: [], ay: g.ilk || 0, gizli: g.kuyu ? N.derinlik(Math.random()) : g.g || 0, r: null, yildiz: 0 }; seferKur(); };
  kur();
  const hedefli = () => s.d.x !== null, sefer = () => g.sefer ? g.sefer[s.i] : null;
  const olay3d = (t, a) => { try { if (window.BFY_GAME.on) window.BFY_GAME.on(t, a); } catch (e) { console.error(e); } };
  /* 3B ve göstergeler için şu anki durum (adımlar arası pürüzsüz) */
  function an() { const d = s.d, a = s.faz === 'gel' || s.faz === 'ucus' ? s.art : 0; return { y: Math.max(d.taban, d.uc && !s.son ? d.y + d.v * a : d.y), v: d.v, x: d.x === null ? null : d.x - (s.faz === 'hazir' ? 0 : d.hiz * a), t: d.t, uc: d.uc, ta: d.ta, taban: d.taban }; }

  /* ---------- ses ---------- */
  let ac = null, gurultu = null, ruzgar = null, pervane = null;
  function sesKur() {
    if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
    try { ac = new (window.AudioContext || window.webkitAudioContext)(); gurultu = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = gurultu.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const kat = (fr, tip) => { const n = ac.createBufferSource(), f = ac.createBiquadFilter(), a = ac.createGain(); n.buffer = gurultu; n.loop = true; f.type = tip; f.frequency.value = fr; a.gain.value = 0; n.connect(f); f.connect(a); a.connect(ac.destination); n.start(); return a.gain; }; ruzgar = kat(900, 'bandpass'); pervane = kat(150, 'bandpass'); } catch (e) { ac = null; }
  }
  function patla(f0, f1, sure, v, tip = 'lowpass') { if (!ac || !sesli) return; const n = ac.createBufferSource(), f = ac.createBiquadFilter(), a = ac.createGain(), t = ac.currentTime; n.buffer = gurultu; f.type = tip; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + sure); a.gain.setValueAtTime(v, t); a.gain.exponentialRampToValueAtTime(.001, t + sure); n.connect(f); f.connect(a); a.connect(ac.destination); n.start(t, Math.random() * .3); n.stop(t + sure + .02); }
  function nota(f, t0, sure, tip = 'sine', v = .14, f2) { if (!ac || !sesli) return; const o = ac.createOscillator(), a = ac.createGain(), t = ac.currentTime + t0; o.type = tip; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + sure); a.gain.setValueAtTime(v, t); a.gain.exponentialRampToValueAtTime(.001, t + sure); o.connect(a); a.connect(ac.destination); o.start(t); o.stop(t + sure + .02); }
  function ortamSes() { if (!ac || !ruzgar) return; const c = durum === 'play' && sesli, t = ac.currentTime, hava = g.yer === 'Dünya'; ruzgar.setTargetAtTime(c && hava && s.faz === 'ucus' ? Math.min(.16, Math.abs(s.d.v) * .004) : 0, t, .08); pervane.setTargetAtTime(c && hava && g.tur !== 'ayar' && !g.kuyu ? .035 : 0, t, .3); }

  /* ---------- tek düğme: ne yapacağı göreve ve ana göre değişir ---------- */
  const firlat = () => g.tur === 'cember' || g.ne === 'v', nesne = () => firlat() ? 'top' : g.kuyu ? 'taş' : 'paket';
  function dugme() {
    const b = $('bCal'), f = s.faz; let y = '', ac_ = true;
    if (f === 'hazir') y = hedefli() ? g.plat ? 'Taşıyıcı gelsin' : g.tur === 'cember' ? 'Dron gelsin' : g.yer === 'Ay' ? 'Araç gelsin' : 'Kamyon gelsin' : firlat() ? 'Fırlat' : 'Bırak';
    else if (f === 'gel') y = firlat() ? 'Fırlat!' : 'Bırak!'; else if (f === 'ucus') { if (g.tur === 'olc') y = 'Durdur!'; else if (g.tur === 'parasut' && s.d.ta === null) y = 'Paraşütü aç!'; else { y = firlat() ? 'Yükseliyor' : 'Düşüyor'; if (firlat() && s.d.v < 0) y = 'İniyor'; if (g.tur === 'parasut') y = 'Paraşüt açık'; ac_ = false; } }
    else if (f === 'ara') y = g.tur === 'olc' ? s.olc.length < g.tekrar ? 'Yeniden ölç' : 'Hesapla' : s.i + 1 < N.seferN(g) ? 'Sıradaki' : 'Sonuç'; else if (f === 'cevap') y = 'Cevapla'; else { y = 'Bitti'; ac_ = false; }
    if (b.textContent !== y) b.textContent = y; if (b.disabled === ac_) b.disabled = !ac_; b.classList.toggle('acil', f === 'gel' || f === 'ucus' && ac_); stage.classList.toggle('suruyor', !(f === 'hazir' && s.i === 0));
    const ayarli = f === 'hazir' && g.tur === 'ayar' || f === 'cevap'; $('ayAra').disabled = $('ayEks').disabled = $('ayArt').disabled = !ayarli;
  }
  function calistir() {
    if (durum !== 'play' || s.faz === 'bit') return; sesKur(); const f = s.faz, d = s.d;
    if (f === 'hazir') { if (s.i === 0 && !s.L.length && !s.olc.length && g.id) { st.deneme[g.id] = (st.deneme[g.id] || 0) + 1; kaydet(); } if (hedefli()) { s.faz = 'gel'; nota(440, 0, .12); olay3d('gel'); } else birak(); }
    else if (f === 'gel') birak();
    else if (f === 'ucus') { if (g.tur === 'olc') { if (s.sure === null) durdur(); } else if (g.tur === 'parasut' && d.ta === null) { d.ta = d.t; s.ya = d.y; patla(1400, 160, .7, .4); olay3d('parasut'); soyle('Paraşüt açılıyor', 1); } }
    else if (f === 'ara') ileri(); else if (f === 'cevap') bitir(); yazTahmin(); dugme();
  }
  function birak() { s.faz = 'ucus'; s.d.uc = true; s.bx = an().x; s.art = 0; if (firlat()) { patla(700, 90, .35, .45); nota(150, 0, .2, 'triangle', .2, 60); } else nota(620, 0, .07, 'square', .06, 300); olay3d('birak'); }
  /* ölçüm: süre oyuncunun iki basışı arasındaki gerçek zamandır; tepki süresi de içindedir */
  function durdur() { const t = s.d.t + s.art + (s.son ? s.sonra : 0); nota(880, 0, .1, 'square', .07); if (!s.son) { s.sure = t; s.erken = true; soyle('Erken durdurdun: ' + (g.kuyu ? 'taş daha suya varmadı' : 'paket daha yerde değil'), 1.8, 'kotu'); } else { s.sure = t; s.olc.push(t); s.faz = 'ara'; soyle('Süre ' + tr(t, 2) + ' s', 1.6, 'iyi'); } }
  function ileri() {
    if (g.tur === 'olc') { if (s.olc.length < g.tekrar) { seferKur(); s.faz = 'hazir'; } else { s.faz = 'cevap'; soyle('Ortalama süre ' + tr(ort(), 2) + ' s', 2); } }
    else if (s.i + 1 < N.seferN(g)) { s.i++; seferKur(); s.faz = 'hazir'; } else return bitir();
    s.erken = false; balon = ''; olay3d('gorev'); ayarYaz();
  }
  const ort = () => s.olc.reduce((a, b) => a + b, 0) / (s.olc.length || 1);
  { const b = $('bCal'); b.addEventListener('pointerdown', e => { if (e.button) return; e.preventDefault(); calistir(); }); b.addEventListener('click', e => { if (e.detail === 0) calistir(); }); b.addEventListener('contextmenu', e => e.preventDefault()); }

  /* ---------- kaydırıcı ---------- */
  function ayarla(v) { if (durum !== 'play' || $('ayAra').disabled) return; const a = g.adim || 1; v = +kis(Math.round(v / a) * a, g.alt, g.ust).toFixed(1); if (v !== s.ay) { s.ay = v; nota(280 + 500 * (v - g.alt) / (g.ust - g.alt), 0, .025, 'square', .025); if (s.faz === 'hazir') { const x = s.faz; seferKur(); s.faz = x; } } ayarYaz(); }
  function ayarYaz() { const v = g.tur === 'ayar' || s.faz === 'cevap', L = $('ayar'); L.hidden = !v; $('olgu').hidden = v; if (v) { $('ayAra').min = g.alt; $('ayAra').max = g.ust; $('ayAra').step = g.adim || 1; $('ayAra').value = s.ay; $('ayAra').setAttribute('aria-label', g.ad2 + ', ' + g.birim); $('ayAd').textContent = g.ad2; $('ayDeg').textContent = tr(s.ay) + ' ' + g.birim; } }
  $('ayAra').addEventListener('input', e => ayarla(+e.target.value));
  for (const [id, k] of [['ayEks', -1], ['ayArt', 1]]) { let z = 0; const b = $(id), dur = () => { clearInterval(z); z = 0; }, adimla = () => ayarla(s.ay + k * (g.adim || 1)); b.addEventListener('pointerdown', e => { e.preventDefault(); if (e.button || b.disabled) return; adimla(); dur(); z = setTimeout(() => { z = setInterval(adimla, 70); }, 380); }); for (const o of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(o, dur); b.addEventListener('click', e => { if (e.detail === 0) adimla(); }); }

  /* ---------- görev satırı ve tahmin ---------- */
  function isTanim() {
    const q = sefer(), n = N.seferN(g), no = n > 1 ? (s.i + 1) + '/' + n + '. ' : '', L = s.L[s.i];
    if (s.faz === 'ara' && g.tur !== 'olc') { if (L.kacti) return no + 'Hedef geçip gitti, ' + nesne() + (firlat() ? ' fırlatılmadı.' : ' bırakılmadı.'); if (g.tur === 'ayar') return no + g.hedefAd + ' ' + tr(L.olcum) + ' ' + g.hedefBirim + ' oldu, istenen ' + q.hedef + ' ' + g.hedefBirim + '.'; if (g.tur === 'parasut') return L.gec ? 'Süre bitti.' : 'Yere ' + tr(L.v) + ' m/s ile indi.'; return no + (L.ok ? L.orta ? 'Tam isabet.' : 'İsabet: ortadan ' + tr(Math.abs(L.x)) + ' m kaydı.' : tr(Math.abs(L.x)) + ' m ' + (L.x > 0 ? 'erken bıraktın.' : 'geç kaldın.').replace('bıraktın', firlat() ? 'fırlattın' : 'bıraktın')); }
    if (g.tur === 'kargo') return no + 'Paketi ' + (g.yer === 'Ay' ? 'aracın' : 'kamyonun') + ' kasasına düşür' + (q.a ? '. İlk hız ' + q.a + ' m/s aşağı.' : '.');
    if (g.tur === 'cember') return no + 'Topu ' + q.H + ' m yükseklikteki çemberden geçir.';
    if (g.tur === 'ayar') return no + (g.ne === 'h' ? 'Paket yere ' + q.hedef + ' m/s ile çarpsın.' : g.ne === 'v' ? 'Top en fazla ' + q.hedef + ' m yükselsin.' : 'Limit hız ' + q.hedef + ' m/s olsun.');
    if (g.tur === 'olc') return s.faz === 'cevap' ? (g.ne === 'h' ? 'Kuyunun derinliğini' : 'Yer çekimi ivmesini') + ' hesapla ve ayarla. Ortalama süre ' + tr(ort(), 2) + ' s.' : (s.olc.length + (s.faz === 'ara' ? 0 : 1)) + '/' + g.tekrar + '. ölçüm: ' + (g.kuyu ? 'şlap sesini' : 'paketin yere değmesini') + ' bekle, durdur.';
    return g.plat ? 'Platforma en çok ' + g.vMax + ' m/s ile indir.' : 'Yere en çok ' + g.vMax + ' m/s ile indir.';
  }
  function olgular() {
    const q = sefer(), G = N.gez(g), L = []; if (g.tur === 'kargo') L.push(['Yükseklik', q.h + ' m'], [g.yer === 'Ay' ? 'Araç' : 'Kamyon', q.hiz + ' m/s'], q.a ? ['İlk hız', q.a + ' m/s'] : ['g', tr(G) + ' m/s²']);
    else if (g.tur === 'cember') L.push(['Çember', q.H + ' m'], ['Dron', q.hiz + ' m/s'], ['İlk hız', g.v0 + ' m/s']);
    else if (g.tur === 'olc') { for (let i = 0; i < g.tekrar; i++) L.push([(i + 1) + '. ölçüm', s.olc[i] ? tr(s.olc[i], 2) + ' s' : '–']); }
    else if (g.tur === 'parasut') L.push(['Paraşütsüz limit', g.vl + ' m/s'], ['Paraşütle limit', g.vp + ' m/s'], g.plat ? ['Taşıyıcı', g.plat.hiz + ' m/s'] : ['Süre sınırı', g.T + ' s']);
    return L;
  }
  function yazTahmin() {
    const h = s.faz === 'hazir' && s.i === 0 && !s.olc.length; $('thSoru').textContent = h ? 'Önce tahmin et: ' + g.tah.soru : isTanim(); $('thSec').innerHTML = h ? g.tah.sec.map((x, i) => '<button type="button" class="th' + (s.tahmin === i ? ' secili' : '') + '" data-t="' + i + '" aria-pressed="' + (s.tahmin === i) + '">' + x + '</button>').join('') : '';
    $('olgu').innerHTML = olgular().map(x => '<span><small>' + x[0] + '</small><b>' + x[1] + '</b></span>').join(''); ayarYaz();
  }
  $('thSec').addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (!b || durum !== 'play' || s.faz !== 'hazir') return; s.tahmin = s.tahmin === +b.dataset.t ? null : +b.dataset.t; nota(420, 0, .05, 'triangle', .1); yazTahmin(); });
  function soyle(x, t = 1.2, c = '') { balon = x; balonT = t; balonS = c; }

  /* ---------- hareket ---------- */
  function adim(dt) {
    if (balonT > 0 && (balonT -= dt) <= 0) balon = ''; if (durum !== 'play') return;
    if (s.son) s.sonra += dt;
    if (g.tur === 'olc' && s.son && s.faz === 'ucus') { if (s.erken && s.sonra > 1.1) { seferKur(); s.faz = 'hazir'; s.erken = false; olay3d('gorev'); yazTahmin(); dugme(); } else if (!s.erken && s.sonra > 6) { s.erken = true; s.sonra = 1; soyle('Durdurmayı unuttun, yeniden dene', 1.8, 'kotu'); } return; }
    if (s.faz === 'ara' && s.d.x !== null && s.sonra < 9) { s.d.x -= s.d.hiz * dt; return; }
    if (s.faz !== 'gel' && s.faz !== 'ucus') return; s.art += dt; while (s.art >= DT && !s.son) { s.art -= DT; tek(); } if (s.son) s.art = 0;
  }
  function tek() {
    const d = s.d, e = d.v, r = N.adim(d, g, s.i, s.ay); if (d.uc) { s.iz.y.push(d.y); s.iz.v.push(d.v); }
    if (g.ipucu && s.i === 0 && s.faz === 'gel') { if (d.x < 11.2 && d.x > 8.6) soyle('10 m: şimdi bırak!', .3, 'iyi'); else if (d.x <= 8.6 && d.x > 0) soyle('Geç kaldın, yine de bırak', .3); else if (d.x < 21 && balonT <= 0) soyle('2 saniyede 10 m yol alır', .3); }
    if (firlat() && d.uc && e > 0 && d.v <= 0) { olay3d('tepe'); if (g.ne === 'v') { nota(880, 0, .2); soyle('Tepe: ' + tr(d.v0 * d.v0 / 20) + ' m, hız 0', 1.4); } dugme(); }
    if (g.tur === 'cember' && d.gec && !s.gecti) { s.gecti = true; nota(520, 0, .16, 'sine', .15, 900); olay3d('cember'); soyle(d.gec.cik ? 'Çıkarken geçti' : d.gec.orta && Math.abs(d.gec.v) < 2 ? 'Tepede geçti' : 'İnerken geçti', 1, 'iyi'); }
    if (r) indi(r);
  }
  function indi(r) {
    s.son = r; s.sonra = 0; s.gecti = false; const d = s.d;
    if (g.tur === 'olc') { if (g.kuyu) { patla(2600, 200, .5, .5, 'bandpass'); nota(300, 0, .18, 'sine', .14, 110); } else patla(300, 60, .3, .5); olay3d(g.kuyu ? 'sicrama' : 'indi', { ok: true }); if (g.kuyu && !s.erken) soyle('Şlap!', .9); return; }
    r.bx = s.bx; r.y0 = d.y0; r.ay = s.ay; r.ya = s.ya; s.L[s.i] = r; s.izL[s.i] = s.iz; s.faz = 'ara'; if (r.kacti) { nota(220, 0, .3, 'triangle', .14, 120); soyle('Kaçırdın', 1.4, 'kotu'); }
    else { if (g.yer !== 'Ay') patla(r.v > 7 ? 340 : 200, 50, .3, r.v > 7 ? .55 : .2); if (r.ok) [523, 784].forEach((f, i) => nota(f, .08 + i * .1, .2)); else nota(220, .1, .3, 'triangle', .14, 120); soyle(r.ok ? r.orta ? 'Tam isabet' : 'Başarılı' : r.gec ? 'Süre bitti' : 'Olmadı', 1.4, r.ok ? 'iyi' : 'kotu'); }
    olay3d('indi', r); if (r.ok) st.isabet++; yazTahmin(); dugme(); if (g.tur === 'parasut') setTimeout(b => { if (b === s && durum === 'play' && s.faz === 'ara') bitir(); }, 1700, s);
  }

  /* ---------- görev listesi ve kısa bilgi ---------- */
  function kapat() { $('sonuc').hidden = true; $('bitis').hidden = true; oyun.classList.remove('sonuclu'); stage.classList.remove('bitti', 'oynuyor'); balon = ''; }
  function liste() {
    durum = 'start'; kapat(); kur(); $('ozet').innerHTML = '<b>' + topla(st.yildiz) + '</b> / 36 yıldız<span>' + rutbe(st.total) + '</span>'; const bug = st.gun && st.gun.gun === gunAd();
    let h = '<button type="button" class="gk gunluk" data-g="0"><span class="no">★</span><b>Günün teslimatı</b><span class="kilit">' + (bug ? 'Bugünkünü yaptın: ' + st.gun.puan + ' puan. ' : 'Herkese aynı beş kamyon, her gün yenisi. ') + (st.gunSeri > 1 && st.gun && (bug || st.gun.gun === gunAd(1)) ? st.gunSeri + ' gündür üst üste oynuyorsun.' : '') + '</span></button>';
    for (const [ad, L] of GRUP) { h += '<div class="gz ust"><h3>' + ad + '</h3><div class="gl">'; for (const id of L) { const x = N.GOREV[id - 1], a = acik(x); h += '<button type="button" class="gk" data-g="' + id + '"' + (a ? '' : ' disabled') + '><span class="no">' + id + '</span><b>' + x.ad + '</b>' + (a ? yildizlar(st.yildiz[id] || 0) : '<span class="kilit">Kilitli</span>') + '</button>'; } h += '</div></div>'; }
    $('gorevler').innerHTML = h; $('ekranListe').hidden = false; $('ekranBilgi').hidden = true; $('menu').hidden = false; $('menu').scrollTop = 0; stage.classList.add('menude');
  }
  $('gorevler').addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (!b) return; const x = +b.dataset.g ? N.GOREV[b.dataset.g - 1] : N.gunluk(gunAd()); if (x) bilgi(x); });
  const adi = () => g.id ? 'Görev ' + g.id : 'Bugün';
  function hazirla(x) { g = x; kur(); yazTahmin(); dugme(); olay3d('gorev'); }
  function bilgi(x) {
    durum = 'start'; hazirla(x); kapat(); $('bNo').textContent = adi() + ' · ' + g.konu; $('bAd').textContent = g.ad; $('bIs').textContent = g.is; $('bFikir').textContent = g.fikir;
    const n = N.seferN(g), L = g.tur === 'olc' ? ['Sonucu %' + g.tol * 100 + ' içinde bul <small>' + g.tekrar + ' ölçüm yaparsın</small>', '%' + g.ince * 100 + ' içinde bul'] : g.tur === 'parasut' ? ['En çok ' + g.vMax + ' m/s ile in' + (g.plat ? ' <small>platformun üstüne</small>' : ' <small>' + g.T + ' saniyen var</small>'), g.plat ? 'Platformun ortasına in' : g.hizli + ' saniyeden kısa sürede in'] : [n + ' denemenin ' + N.gerek(g) + ' tanesini tuttur', g.tur === 'ayar' ? 'Hepsinde tam değeri bul' : 'Hepsini tuttur'];
    $('bHedef').innerHTML = L.concat('Soruyu önceden doğru bil <small>başlamadan önce seçersin</small>').map(x => '<li><i>★</i>' + x + '</li>').join('');
    $('ekranListe').hidden = true; $('ekranBilgi').hidden = false; $('menu').hidden = false; stage.classList.add('menude'); $('menu').scrollTop = 0;
  }
  function basla() {
    sesKur(); if (innerHeight < 480 && innerWidth > innerHeight && !tam()) $('dTam').click();   // yan tutulan telefonda sayfaya sığmaz
    hazirla(g); kapat(); durum = 'play'; $('menu').hidden = true; stage.classList.remove('menude'); stage.classList.add('oynuyor'); if (document.activeElement) document.activeElement.blur();
    if (!tam()) { const r = stage.getBoundingClientRect(), u = document.querySelector('.clarity-header'), a = u ? Math.max(0, u.getBoundingClientRect().bottom) : 0; if (r.bottom > innerHeight || r.top < a) scrollTo({ top: scrollY + r.top - (u ? u.offsetHeight : 0) - 10, behavior: 'smooth' }); }
  }

  /* ---------- neden böyle oldu? ---------- */
  const kok = Math.sqrt, sn = t => tr(t, 1) + ' s';
  function secili() { if (g.tur === 'olc') return 0; const k = s.L.findIndex(x => !x.ok && !x.kacti); return k >= 0 ? k : s.L.reduce((a, x, i) => x.kacti ? a : i, 0); }
  function neden(r, th) {
    const A = [], G = N.gez(g), k = s.L.findIndex(x => !x.ok), x = s.L[k], q = g.sefer && g.sefer[k], no = (k + 1) + '. ' + (g.tur === 'ayar' ? 'denemede ' : g.tur === 'cember' ? 'atışta ' : 'seferde ');
    if (g.tur === 'kargo' || g.tur === 'cember') {
      A.push(r.n + ' ' + (firlat() ? 'atışın' : 'paketin') + ' <b>' + r.gecti + '</b> tanesi yerini buldu.' + (r.orta === r.n ? ' Hepsi tam ortadan.' : r.orta ? ' ' + r.orta + ' tanesi tam ortadan.' : ''));
      if (x) { const D = N.dogruX(g, k); if (x.kacti) A.push('<b>' + no + '</b>hiç ' + (firlat() ? 'fırlatmadın' : 'bırakmadın') + ', hedef geçip gitti.'); else A.push('<b>' + no + '</b>' + nesne() + ' ' + (firlat() ? 'çember yüksekliğindeyken çember ' : 'indiğinde hedef ') + tr(Math.abs(x.x)) + ' m ' + (x.x > 0 ? 'uzaktaydı: erken ' : 'geçmişti: geç ') + (firlat() ? 'fırlattın.' : 'bıraktın.'));
        if (g.tur === 'kargo') { const t = N.sure(q.h, q.a, G); A.push((q.a ? q.h + ' = ' + q.a + ' · t + ' + tr(G / 2) + ' · t² eşitliğinden t = ' : q.h + ' = ' + tr(G) + ' · t² / 2 eşitliğinden t = ') + sn(t) + '. Hedef bu sürede ' + q.hiz + ' · ' + tr(t) + ' = <b>' + tr(D[0], 0) + ' m</b> yol alır.' + (x.kacti ? '' : ' Sen ' + tr(x.bx) + ' m kala bıraktın.')); }
        else A.push('Top ' + q.H + ' m yükseklikten ' + D.map(d => tr(d / q.hiz)).join(' s ve ') + ' s sonra geçer. Çember <b>' + D.map(d => tr(d, 0)).join(' m ya da ') + ' m</b> uzaktayken fırlatmalısın.' + (x.kacti ? '' : ' Sen ' + tr(x.bx) + ' m kala fırlattın.')); }
      else if (g.ikiz) A.push('1 kg ve 10 kg’lık paketler hep birlikte indi: ivmeleri aynıydı.'); else if (g.yer === 'Ay') A.push('Ay’da 20 metreden düşme 5 saniye sürdü. Dünya’da aynı yükseklikten 2 saniye sürer.');
    } else if (g.tur === 'ayar') {
      A.push(r.n + ' denemenin <b>' + r.gecti + '</b> tanesinde istenen değere yaklaştın' + (r.orta === r.n ? ', hepsinde tam değeri buldun.' : '.')); const j = k >= 0 ? k : s.L.findIndex(x => !x.orta), y = s.L[j], w = j >= 0 && g.sefer[j];
      if (y) { A.push('<b>' + (j + 1) + '. denemede</b> ' + tr(y.ay) + ' ' + g.birim + ' seçtin, ' + g.hedefAd.toLocaleLowerCase('tr') + ' ' + tr(y.olcum) + ' ' + g.hedefBirim + ' oldu; istenen ' + w.hedef + ' ' + g.hedefBirim + ' idi.'); const t = w.hedef / 10, u = kok(20 * w.hedef); A.push(g.ne === 'h' ? 'Paket ' + w.hedef + ' m/s hıza ' + tr(t) + ' saniyede ulaşır. Bu sürede 10 · ' + tr(t) + '² / 2 = <b>' + tr(t * t * 5) + ' m</b> düşer.' : g.ne === 'v' ? 'v₀² = 2 · g · h = 2 · 10 · ' + w.hedef + ' = ' + u * u + ', yani v₀ = <b>' + tr(u) + ' m/s</b>.'.replace(u * u, tr(u * u, 0)) : 'Limit hızda m · g = 0,5 · v²: m · 10 = 0,5 · ' + w.hedef + '², yani m = <b>' + tr(.05 * w.hedef * w.hedef) + ' kg</b>.'); }
      else A.push(g.ne === 'v' ? 'İlk hız 10, 20, 30 m/s olunca top 5, 20, 45 m çıktı: hız 2 katına çıkınca yükseklik 4 katına çıkar.' : g.ne === 'h' ? 'Hız 1, 2, 3 katına çıkınca gereken yükseklik 5, 20, 45 m oldu: 1, 4, 9 katı.' : 'Limit hız 2 katına çıksın diye kütle 4 katına çıktı.');
    } else if (g.tur === 'olc') {
      const t = ort(), T = g.kuyu ? N.sure(s.gizli) : N.sure(g.h, 0, g.g); A.push((g.kuyu ? 'Kuyunun derinliği <b>' + s.gizli + ' m</b>, senin cevabın ' + tr(r.cevap) + ' m.' : 'Burası Mars: g = <b>3,7 m/s²</b>. Senin cevabın ' + tr(r.cevap) + ' m/s².'));
      const c = g.kuyu ? 5 * t * t : 2 * g.h / t / t; A.push('Ortalama süren ' + tr(t, 2) + ' s. ' + (g.kuyu ? 'h = 10 · t² / 2 bağıntısı bu süreyle ' + tr(c) + ' m verir.' : 'g = 2 · 30 / t² bağıntısı bu süreyle ' + tr(c) + ' m/s² verir.') + (Math.abs(c / r.cevap - 1) > .08 ? ' Cevabın bu değerden uzak: hesabını gözden geçir.' : '')); A.push('Gerçek süre ' + tr(T, 2) + ' s idi. ' + (t > T + .04 ? 'Aradaki ' + tr(t - T, 2) + ' s büyük ölçüde tepki süren.' : 'Ölçümün çok yakındı.'));
    } else {
      const y = s.L[0]; if (y.kacti) A.push('Paketi hiç bırakmadın, taşıyıcı geçip gitti.'); else if (y.gec) A.push('Paraşütü ' + (y.ya ? tr(y.ya, 0) + ' metrede' : 'hiç') + ' açtın' + (y.ya ? ' ve paket yere varmadan süre bitti. 5 m/s ile inmek çok uzun sürer: daha alçakta aç.' : 'madın.'));
      else { A.push('Paket yere <b>' + tr(y.v) + ' m/s</b> ile, ' + tr(y.t) + ' saniyede indi.' + (y.ya ? ' Paraşütü ' + tr(y.ya, 0) + ' metrede açtın.' : ' Paraşütü hiç açmadın.')); if (!y.yavas) A.push('Paraşütün tam açılması 2,5 saniye sürer. Bu sürede paket hâlâ hızlı düşer; yavaşlamak için yaklaşık 75 metreye gerek var.'); if (g.plat && !y.ustunde) A.push('İndiğinde platformun ortası ' + tr(Math.abs(y.x), 0) + ' m ' + (y.x > 0 ? 'uzaktaydı: erken indin. Paraşütü daha yüksekte aç ya da paketi daha geç bırak.' : 'geçmişti: geç indin. Paraşütü daha alçakta aç.')); if (y.ok && !y.orta) A.push(g.plat ? 'Üçüncü yıldız için platformun orta 10 metresine in.' : 'Üçüncü yıldız için ' + g.hizli + ' saniyenin altına in: paraşütü biraz daha alçakta aç.'); if (y.yavas) A.push('Paraşütten önce hız ' + tr(Math.max(...s.izL[0].v.map(Math.abs))) + ' m/s’ye çıktı. Paraşüt açılınca direnç ağırlığı aştı ve paket yavaşladı; sonra ikisi eşitlendi, hız sabit kaldı.'); }
    }
    A.push((s.tahmin === null ? 'Soru: ' : th ? 'Tahminin doğruydu. ' : 'Tahminin yanlıştı. ') + (s.tahmin === null ? g.tah.soru + ' ' : '') + g.tah.acik); return A;
  }
  function cetvel() {
    const T = (b, L) => '<table class="ct"><tr>' + b.map(x => '<th>' + x + '</th>').join('') + '</tr>' + L.map(x => '<tr>' + x.map(y => '<td>' + y + '</td>').join('') + '</tr>').join('') + '</table>', im = x => x.ok ? ' ✓' : ' ✗';
    let h = ''; if (g.tur === 'kargo' || g.tur === 'cember') h = '<h3>Sefer sefer</h3>' + T(['Sefer', 'Doğru uzaklık', 'Senin uzaklığın', 'Süre'], s.L.map((x, i) => [(i + 1) + im(x), N.dogruX(g, i).map(d => tr(d, 0)).join(' ya da ') + ' m', x.kacti ? '–' : tr(x.bx) + ' m', x.kacti ? '–' : sn(x.t)]));
    else if (g.tur === 'ayar') h = '<h3>Deneme deneme</h3>' + T(['Deneme', 'İstenen', 'Olan', 'Seçtiğin ' + g.ad2.toLocaleLowerCase('tr')], s.L.map((x, i) => [(i + 1) + im(x), g.sefer[i].hedef + ' ' + g.hedefBirim, tr(x.olcum) + ' ' + g.hedefBirim, tr(x.ay) + ' ' + g.birim]));
    else if (g.tur === 'olc') h = '<h3>Ölçümlerin</h3>' + T(['Ölçüm', 'Süre', g.kuyu ? 'Verdiği derinlik' : 'Verdiği g'], s.olc.map((t, i) => [i + 1, tr(t, 2) + ' s', g.kuyu ? tr(5 * t * t) + ' m' : tr(2 * g.h / t / t) + ' m/s²']));
    const q = g.sefer && g.sefer[secili()]; if (!g.k && !g.vl && g.tur !== 'cember' && g.ne !== 'v') { const G = N.gez(g), a = q && q.a || 0, y = g.kuyu ? s.gizli : g.ne === 'h' ? s.L[secili()].y0 : q && q.h || g.h, L = []; for (let t = 1; t <= Math.min(5, N.sure(y, a, G) + .01); t++) L.push([t + '.', tr(a + G * t) + ' m/s', tr(a + G * (t - .5)) + ' m', tr(a * t + G * t * t / 2) + ' m']); if (L.length > 1) h += '<h3>Saniye saniye düşme</h3>' + T(['Saniye', 'Sonundaki hız', 'Bu saniyede', 'Toplam yol'], L); } return h;
  }
  const adimBul = (u, m) => [1, 2, 5, 10, 20, 25, 50, 100, 200].find(a => u / a <= m) || 500;
  /* tur 'v': hız–zaman (altındaki alan boyalı), 'y': yükseklik–zaman */
  function grafikSvg(tur, H, I) {
    const W = 560, L = 46, R = 10, U = 24, yuk = firlat(), M = tur === 'v' ? I.v.map(v => yuk ? v : -v) : I.y.map(v => g.kuyu ? -v : v), n = M.length - 1, T = Math.max(n * DT, .5); let lo = Math.min(0, ...M), hi = Math.max(0, ...M); if (tur === 'v' && g.vl) hi = Math.max(hi, g.vl); hi += (hi - lo) * .08 || 1; if (lo < 0) lo -= (hi - lo) * .06;
    const ters = g.kuyu && tur === 'y', X = q => L + q / T * (W - L - R), Y = v => ters ? U + (v - lo) / (hi - lo) * (H - U - 22) : U + (hi - v) / (hi - lo) * (H - U - 22), kd = Math.max(1, Math.floor(n / 160)); let d = ''; for (let i = 0; i <= n; i += kd) d += (d ? 'L' : 'M') + X(i * DT).toFixed(1) + ' ' + Y(M[i]).toFixed(1); d += 'L' + X(n * DT).toFixed(1) + ' ' + Y(M[n]).toFixed(1);
    const ad = tur === 'v' ? 'Hız (m/s)' : g.kuyu ? 'Derinlik (m)' : 'Yükseklik (m)', as = adimBul(hi - lo, 5), ts = [.5, 1, 2, 5, 10].find(a => T / a <= 9) || 20; let h = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + ad + ' – zaman grafiği"><text class="bs" x="' + L + '" y="14">' + ad + '</text>';
    for (let v = Math.ceil(lo / as) * as; v <= hi; v += as) h += '<path class="' + (v ? 'iz' : 'ek') + '" d="M' + L + ' ' + Y(v).toFixed(1) + 'H' + (W - R) + '"/><text x="' + (L - 6) + '" y="' + (Y(v) + 4.5).toFixed(1) + '" text-anchor="end">' + tr(v) + '</text>'; for (let q = 0; q <= T + .01; q += ts) h += '<text x="' + kis(X(q), 0, W - 14).toFixed(1) + '" y="' + (H - 5) + '" text-anchor="middle">' + tr(q) + (q + ts > T + .01 ? ' s' : '') + '</text>'; h += '<path class="ek" d="M' + L + ' ' + U + 'V' + (H - 22) + '"/>';
    if (tur === 'v') h += '<path class="aln" d="' + d + 'L' + X(n * DT).toFixed(1) + ' ' + Y(0).toFixed(1) + 'L' + L + ' ' + Y(0).toFixed(1) + 'Z"/>'; const lim = g.k ? [g.sefer[secili()].hedef] : g.vl ? [g.vl, g.vp] : []; if (tur === 'v') for (const v of lim) h += '<path class="he" d="M' + L + ' ' + Y(v).toFixed(1) + 'H' + (W - R) + '"/>'; if (tur === 'y' && g.tur === 'cember') h += '<path class="he" d="M' + L + ' ' + Y(g.sefer[secili()].H).toFixed(1) + 'H' + (W - R) + '"/>'; return h + '<path class="se" d="' + d + '"/></svg>';
  }

  /* ---------- bitiş ---------- */
  let paylas = { ok: false, puan: 0 }, yeniRozet = [];
  const ver = id => { if (!st.badges.includes(id)) { st.badges.push(id); yeniRozet.push(ROZET.find(x => x[0] === id)); } };
  function bitir() {
    if (s.faz === 'bit') return; s.faz = 'bit'; dugme(); const r = s.r = N.degerlendir(g, s.L, s.ay, s.gizli), ok = r.ok, th = s.tahmin === g.tah.d, n = ok ? 1 + r.ince + th : 0, gun = !g.id, puan = ok ? Math.round((200 + 200 * r.isabet + (th ? 60 : 0)) * (gun ? 1.5 : 1 + g.id * .05)) : 0; let rekor = false, ilkGun = false; s.yildiz = n;
    let ard = 0; for (const x of s.L) { ard = x.ok ? ard + 1 : 0; if (ard >= 3) ver('ard3'); } if (st.isabet >= 20) ver('kasa20'); if (r.orta >= 3) ver('orta3'); if (g.tur === 'cember' && s.L.some(x => x.ok && !x.cik && Math.abs(x.v) > 3)) ver('iki');
    if (ok) {
      if (g.tur === 'kargo') ver('ilk'); if (th) ver('tahmin'); if (g.ne === 'v') ver('tepe'); if (g.tur === 'olc' && r.ince) ver('olcum'); if (g.yer === 'Ay') ver('ay'); if (g.tur === 'parasut') ver('parasut');
      if (gun) { if (!st.gun || st.gun.gun !== g.gun) { ilkGun = true; st.gunSeri = st.gun && st.gun.gun === gunAd(1) ? (st.gunSeri || 1) + 1 : 1; st.gun = { gun: g.gun, puan }; } } else { rekor = puan > (st.puan[g.id] || 0); st.puan[g.id] = Math.max(puan, st.puan[g.id] || 0); st.yildiz[g.id] = Math.max(st.yildiz[g.id] || 0, n); if (N.GOREV.every(x => st.yildiz[x.id])) ver('gorevler'); }
      if (!gun || ilkGun) st.total += puan; st.best = Math.max(st.best, topla(st.puan)); [523, 659, 784].forEach((f, i) => nota(f, i * .09, .18));
    } else nota(300, 0, .4, 'triangle', .14, 120);
    kaydet(); paylas = { ok, puan }; const buS = s, yeni = yeniRozet; yeniRozet = [];
    const y0 = s.L[0], bas = g.tur === 'olc' ? ok ? r.ince ? 'Çok iyi ölçüm' : 'İyi ölçüm' : 'Sonuç uzak kaldı' : g.tur === 'parasut' ? ok ? 'Yumuşak iniş' : y0.gec ? 'Süre bitti' : y0.kacti ? 'Taşıyıcı geçti' : !y0.yavas ? 'Çok sert indi' : 'Platform kaçtı' : r.gecti + ' / ' + r.n + ' isabet' + (ok ? '' : ', ' + N.gerek(g) + ' gerekli'); soyle(bas, 9, ok ? 'iyi' : 'kotu');
    const aciklama = neden(r, th), sonraki = g.id ? N.GOREV[g.id] : null;
    setTimeout(() => {
      if (s !== buS || durum !== 'play') return; durum = 'end'; balon = ''; stage.classList.remove('oynuyor'); stage.classList.add('bitti'); const ileri = sonraki && acik(sonraki);
      $('bitis').className = 'bitis ' + (ok ? 'iyi' : 'kotu'); $('btBas').textContent = bas; $('btYildiz').innerHTML = ok ? yildizlar(n, 'buyuk') : ''; $('btSonraki').hidden = !ileri; $('btSonraki').classList.toggle('alt', !ok); $('btTekrar').classList.toggle('alt', !!(ok && ileri)); $('bitis').hidden = false;
      $('snBas').textContent = bas; $('snAcik').innerHTML = aciklama.map(x => '<p>' + x + '</p>').join('');
      $('snPuan').innerHTML = ok ? '<b>+' + puan + '</b> puan' + (rekor ? ' <em>bu görevde rekorun</em>' : '') + '<span>' + (gun ? ilkGun ? st.gunSeri > 1 ? st.gunSeri + ' gündür üst üste oynuyorsun' : 'Yarın yeni kamyonlar var' : 'Bugünün puanı ilk başarındır: ' + st.gun.puan : 'Görev toplamın ' + topla(st.puan) + ' · ' + rutbe(st.total)) + '</span>' : g.id ? '<span>Bu görevde ' + st.deneme[g.id] + '. deneme</span>' : '';
      const k = secili(), I = g.tur === 'olc' ? s.iz : s.izL[k], cizilir = I && I.v.length > 5; $('snGraf').innerHTML = cizilir ? (s.L.length > 1 ? '<p class="lej">' + (k + 1) + '. ' + (g.tur === 'ayar' ? 'deneme' : firlat() ? 'atış' : 'sefer') + '</p>' : '') + grafikSvg('v', 200, I) + grafikSvg('y', 190, I) : ''; $('snCetvel').innerHTML = cetvel(); $('snNot').textContent = !cizilir ? '' : firlat() ? 'Yukarı yön artı alındı. Eğim her yerde −10 m/s²: ivme tepede de aynıdır.' : g.k || g.vl ? 'Kesikli çizgiler limit hızları gösterir. Hız grafiğinin eğimi ivmedir: limit hızda eğim sıfırdır.' : 'Doğrunun eğimi g’yi, altındaki boyalı alan düşülen yolu verir.';
      $('snYeni').innerHTML = yeni.length ? 'Yeni rozet: ' + yeni.map(x => x[1] + ' ' + x[2]).join(' · ') : ''; $('snYeni').hidden = !yeni.length; $('snRozet').innerHTML = ROZET.map(x => '<span title="' + x[2] + '" class="' + (st.badges.includes(x[0]) ? 'var' : '') + '">' + x[1] + '</span>').join('');
      $('snPaylas').hidden = !ok; soru(); $('paylasMenu').hidden = true; $('sonuc').hidden = false; $('sonuc').scrollTop = 0; oyun.classList.add('sonuclu');
    }, 700);
  }

  /* ---------- göstergeler ---------- */
  const yaz = (el, v) => { if (el._v !== v) { el._v = v; el.textContent = v; } }, H = {}; ['h1', 'h1a', 'h2', 'h2a', 'h3', 'h4', 'h4a', 'hGorev', 'hGez', 'ipucu'].forEach(i => H[i] = $(i));
  function hud() {
    const q = an(), d = s.d, bitti = s.son; yaz(H.hGorev, adi() + ' · ' + g.konu); yaz(H.hGez, g.ad);
    const olcSure = g.tur === 'olc' ? s.sure !== null ? s.sure : d.t + s.art + (bitti ? s.sonra : 0) : bitti && bitti.t ? bitti.t : d.t; yaz(H.h1a, firlat() ? 'Uçuş süresi' : g.tur === 'olc' ? 'Kronometre' : 'Düşme süresi'); yaz(H.h1, olcSure.toFixed(g.tur === 'olc' ? 2 : 1).replace('.', ',') + ' s');
    yaz(H.h2a, 'Yükseklik'); yaz(H.h2, g.kuyu ? '?' : tr(Math.max(0, q.y), 0) + ' m'); const v = bitti && !bitti.kacti && !bitti.gec ? firlat() ? d.v0 : bitti.v : Math.abs(q.v); yaz(H.h3, g.tur === 'olc' ? '?' : tr(v, 1) + ' m/s' + (firlat() && d.uc && !bitti ? q.v > .3 ? ' ↑' : q.v < -.3 ? ' ↓' : '' : ''));
    if (g.tur === 'olc') { yaz(H.h4a, 'Ölçüm'); yaz(H.h4, s.olc.length + ' / ' + g.tekrar); } else if (g.tur === 'parasut') { yaz(H.h4a, 'İniş sınırı'); yaz(H.h4, g.vMax + ' m/s'); } else { yaz(H.h4a, 'İsabet'); yaz(H.h4, s.L.filter(x => x.ok).length + ' / ' + N.seferN(g)); } H.h3.parentNode.classList.toggle('kotu', g.tur === 'parasut' && s.faz === 'ucus' && q.y < 90 && -q.v > g.vMax);
    yaz(H.ipucu, balon); H.ipucu.hidden = !balon; stage.classList.toggle('mesaj', !!balon); H.ipucu.classList.toggle('kotu', balonS === 'kotu'); H.ipucu.classList.toggle('iyi', balonS === 'iyi');
  }
  let tzA = 0; const FONT = '"Plus Jakarta Sans",Arial';
  /* görünüş: bir metre kaç piksel, x = 0 nerede, y = 0 nerede. Yüksekten düşüşte k kadar yukarı kayar. 3B kamera da bunu kullanır. */
  const sinirL = () => { if (g.kuyu) return [11, 12]; if (g.tur === 'olc') return [g.h, 26]; if (g.tur === 'cember') return [Math.max(...g.sefer.map(q => q.H)) + 3, 52]; if (g.tur === 'ayar') return [g.ne === 'h' ? g.ust : g.ne === 'v' ? 50 : 32, 16]; if (g.tur === 'parasut') return [27, 16]; return [Math.max(...g.sefer.map(q => q.h)) + 2, Math.max(...g.sefer.map((q, i) => N.dogruX(g, i)[0])) + 7]; };
  function alan() {
    const w = stage.clientWidth || 1, h = stage.clientHeight || 1, z = $('tezgah').offsetHeight; if (z && z !== tzA) { tzA = z; stage.style.setProperty('--tz', z + 'px'); } const dar = innerWidth <= 760, alcak = h < 440, ust = alcak ? 46 : dar ? 104 : 82, alt = h - (tzA || 150) - (alcak ? 8 : 16);
    const [Y, X] = sinirL(), gx = hedefli() && !g.plat ? w * (dar ? .27 : .24) : w * (dar ? .44 : .5), yolu = hedefli() && g.tur !== 'cember' ? 1.76 : 0, dip = alt - (alcak ? 16 : 27), olc = z => kis(Math.min((dip - ust) / (Y + yolu * z + (firlat() ? 1 : 4 * z)), (w - gx - 8) / X), 1.5, 24), f = kis(7 / olc(1), 1, 2), m = olc(f), yer = dip - yolu * f * m, q = an(), buyuk = g.tur === 'parasut' || g.k; return { w, h, ust, alt, dar, m, gx, yer, k: buyuk ? Math.max(0, q.y - (yer - ust) * .45 / m) : 0, buyuk, f };   // f: küçük ekranda araçlar okunacak kadar büyütülür
  }
  function etiket(x, y, m, o = {}) { const c = ctx; c.font = '800 ' + (o.p || 14) + 'px ' + FONT; const w = c.measureText(m).width + 20; x = o.sag ? x - w : o.orta ? x - w / 2 : x; c.fillStyle = 'rgba(6,18,24,.78)'; c.beginPath(); c.roundRect(x, y - 14, w, 28, 8); c.fill(); c.fillStyle = o.r || '#f1ca75'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(m, x + w / 2, y + 1); c.textBaseline = 'alphabetic'; return w; }
  function ok(x, y, L, r) { if (Math.abs(L) < 3) return; const c = ctx, u = Math.sign(L); c.strokeStyle = c.fillStyle = r; c.lineWidth = 6; c.lineCap = 'butt'; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + L - u * 11); c.stroke(); c.beginPath(); c.moveTo(x, y + L); c.lineTo(x - 10, y + L - u * 14); c.lineTo(x + 10, y + L - u * 14); c.fill(); }
  function ciz() {
    const w = stage.clientWidth, h = stage.clientHeight, d = Math.min(devicePixelRatio || 1, 2), W = Math.round(w * d), Hh = Math.round(h * d); if (cv.width !== W || cv.height !== Hh) { cv.width = W; cv.height = Hh; } ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, w, h);
    const B = window.BFY_R3D && BFY_R3D.ready, a = alan(), q = an(), c = ctx, X = x => a.gx + x * a.m, Y = v => a.yer - (v - a.k) * a.m; if (!B) yedek(a, q, X, Y); if (durum === 'start') return;
    const gol = f => { c.shadowColor = 'rgba(0,0,0,.75)'; c.shadowBlur = 4; f(); c.shadowBlur = 0; }; c.textBaseline = 'alphabetic';
    /* yükseklik cetveli */
    if (!g.kuyu) { const as = [1, 2, 5, 10, 20, 50].find(u => u * a.m >= 34) || 50; c.font = '700 13px ' + FONT; c.textAlign = 'left'; c.fillStyle = '#fff'; gol(() => { for (let v = 0; v <= (a.buyuk ? 420 : 200); v += as) { const y = Y(v); if (y < a.ust + 4 || y > a.alt) continue; c.fillRect(0, y - 1, 11, 2); c.fillText(v + ' m', 15, y + 4.5); } }); }
    /* yoldaki uzaklık çizgileri */
    if (hedefli() && !g.plat && a.k === 0) { const y0 = g.tur === 'cember' ? Y(0) + 4 : Y(0) + 1.76 * a.f * a.m; c.font = '800 13px ' + FONT; c.textAlign = 'center'; gol(() => { const as = a.m * 10 < 40 ? 20 : 10; for (let u = 10; X(u) < w - 12; u += 10) { c.fillStyle = '#fff'; c.fillRect(X(u) - 1, y0 - 5, 2, 9); if (u % as === 0) c.fillText(u + (u === as ? ' m' : ''), X(u), Math.min(y0 + 18, a.alt + 6)); } }); }
    /* bırakma hizası */
    if (hedefli() && !g.plat) { c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 1.5; c.setLineDash([5, 7]); c.beginPath(); c.moveTo(a.gx, g.tur === 'cember' ? a.ust + 20 : Math.max(a.ust, Y(s.d.y0))); c.lineTo(a.gx, Y(0)); c.stroke(); c.setLineDash([]); }
    /* hedefin uzaklığı */
    if (q.x !== null) { const sak = g.sakla && s.faz !== 'ara', y = g.tur === 'cember' ? Y(sefer().H) - 4.6 * a.f * a.m - 16 : g.plat ? Y(0) - 3.4 * a.f * a.m - 16 : Y(0) - 2.4 * a.f * a.m - 16, m = sak ? '?' : tr(Math.abs(q.x), s.faz === 'hazir' ? 0 : 1) + ' m' + (q.x < -.5 ? ' geçti' : ''); if (X(q.x) > w - 30) etiket(w - 8, kis(y, a.ust + 14, a.alt), m + ' →', { sag: true }); else if (X(q.x) > 24) etiket(kis(X(q.x), 40, w - 46), kis(y, a.ust + 14, a.alt), m, { orta: true }); }
    /* ayar görevinde hedef çizgisi */
    if (g.ne === 'v') { const y = Y(sefer().hedef); c.strokeStyle = '#f1ca75'; c.lineWidth = 2; c.setLineDash([9, 7]); c.beginPath(); c.moveTo(56, y); c.lineTo(w, y); c.stroke(); c.setLineDash([]); etiket(w - 10, y, sefer().hedef + ' m', { sag: true }); }
    if (g.tur === 'ayar' && g.ne !== 'v') etiket(w - 10, a.ust + (a.dar ? 40 : 18), 'Hedef ' + sefer().hedef + ' m/s', { sag: true });
    /* eşit zaman aralıklı izler: aralıkların açılması hızlanmayı gösterir */
    if (!a.buyuk && !g.kuyu && s.iz.y.length > 2) { const T = s.iz.y.length * DT, ar = N.gez(g) < 5 ? 1 : .5, ek = firlat() ? 14 : -14; for (let k = 0; k * ar <= T; k++) { const i = Math.round(k * ar / DT), v = s.iz.y[i]; if (v === undefined || Math.abs(v - q.y) * a.m < 16) continue; const inis = firlat() && s.iz.v[i] < 0, x = a.gx + (inis ? 9 : firlat() ? -9 : 0), y = Y(v) - .7 * a.f * a.m; c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 1.5; c.beginPath(); c.arc(x, y, 5, 0, 7); c.stroke(); if (k * ar % 1 === 0 && k && !a.dar) { c.font = '700 12px ' + FONT; c.textAlign = inis || !firlat() ? 'left' : 'right'; c.fillStyle = '#fff'; gol(() => c.fillText(k * ar + ' s', x + (inis || !firlat() ? 11 : -11), y + 4)); } } }
    /* hız oku ya da kuvvet okları */
    if (s.faz === 'ucus' && !s.son && g.tur !== 'olc') { const ox = a.gx - (a.dar ? 26 : 34), oy = Y(q.y) - .7 * a.f * a.m; if (g.k || g.vl) { const D = N.direnc({ v: q.v, ta: s.d.ta, t: q.t }, g, s.ay) / 10, u = a.dar ? 42 : 56, D1 = Math.min(D, 2.6); ok(ox, oy, u, '#ff8fa8'); etiket(ox - 8, oy + u, 'G', { sag: true, r: '#ffb6c5', p: 13 }); if (D > .04) { ok(ox, oy, -u * D1, '#6fe4ff'); etiket(ox - 8, oy - u * D1, D > 2.6 ? 'Direnç ' + tr(D) + ' G' : 'Direnç', { sag: true, r: '#9fe6ff', p: 13 }); } } else { ok(ox, oy, -q.v * (a.dar ? 1.7 : 2.4), '#6fe4ff'); } }
    /* yüksekten düşüşte küçük yükseklik çubuğu */
    if (a.buyuk) { const h0 = s.d.y0 || 1, x = w - (a.dar ? 20 : 30), y0 = a.ust + (a.dar ? 74 : 44), y1 = a.alt - 40, yy = v => y1 - v / h0 * (y1 - y0); c.fillStyle = 'rgba(6,18,24,.6)'; c.beginPath(); c.roundRect(x - 5, y0 - 6, 10, y1 - y0 + 12, 5); c.fill(); if (s.d.ta !== null && s.ya) { c.fillStyle = '#6fe4ff'; c.fillRect(x - 9, yy(s.ya) - 1, 18, 3); } c.fillStyle = '#f1ca75'; c.beginPath(); c.arc(x, yy(q.y), 8, 0, 7); c.fill(); etiket(x - 14, yy(q.y), tr(q.y, 0) + ' m', { sag: true, p: 13 }); }
  }
  /* 3B açılmayan cihazda: yandan sade sahne */
  function yedek(a, q, X, Y) {
    const c = ctx, m = a.m * a.f, R = { 'Dünya': ['#5f9ec7', '#d5e8ee', '#6f8f4c'], Ay: ['#05070c', '#12151d', '#8b8b88'], Mars: ['#c08a62', '#e2b68d', '#9c5a38'] }[g.yer], gr = c.createLinearGradient(0, 0, 0, a.h), yol = g.tur === 'kargo' || g.plat, z = Y(0) + (yol ? 1.76 : .5) * m; gr.addColorStop(0, R[0]); gr.addColorStop(1, R[1]); c.fillStyle = gr; c.fillRect(0, 0, a.w, a.h); c.fillStyle = R[2]; c.fillRect(0, z, a.w, a.h); if (yol && g.yer === 'Dünya') { c.fillStyle = '#4a5058'; c.fillRect(0, z, a.w, 26); }
    if (g.kuyu) { c.fillStyle = '#15110d'; c.fillRect(a.gx - 1.5 * m, Y(0), 3 * m, a.h); c.fillStyle = '#8d8478'; c.fillRect(a.gx - 2.1 * m, Y(0), .6 * m, .9 * m); c.fillRect(a.gx + 1.5 * m, Y(0), .6 * m, .9 * m); }
    if (q.x !== null) { const x = X(q.x); if (g.tur === 'cember') { c.strokeStyle = '#f1ca75'; c.lineWidth = 5; c.beginPath(); c.ellipse(x, Y(sefer().H), 2.6 * m, .6 * m, 0, 0, 7); c.stroke(); } else { const L = g.plat ? g.plat.yari : 3.4; c.fillStyle = '#1c5fae'; c.fillRect(x - L * m, Y(0), 2 * L * m, .5 * m); c.fillRect(x - (L + 4) * m, Y(1.8), 3.6 * m, 2.9 * m); c.fillStyle = '#14171b'; for (const u of [-L - 2, L - 1.5]) { c.beginPath(); c.arc(x + u * m, z - .7 * m, .8 * m, 0, 7); c.fill(); } } }
    const y = Y(s.d.y0) - 1.7 * m; if (!firlat() && !g.kuyu) { c.fillStyle = '#2b3440'; c.fillRect(a.gx - 2.4 * m, y - .5 * m, 4.8 * m, .6 * m); } if (s.d.ta !== null && !s.son) { c.fillStyle = '#e8662c'; c.beginPath(); c.arc(a.gx, Y(q.y) - 6 * m, 3.2 * m, Math.PI, 0); c.fill(); }
    c.fillStyle = firlat() ? '#e8590c' : g.kuyu ? '#77716a' : '#c08a4c'; if (firlat() || g.kuyu) { c.beginPath(); c.arc(a.gx, Y(q.y) - .7 * m, .75 * m, 0, 7); c.fill(); } else for (const u of g.ikiz ? [-.9, .9] : [0]) c.fillRect(a.gx + (u - .7) * m, Y(q.y) - 1.4 * m, 1.4 * m, 1.4 * m);
  }

  /* ---------- döngü ---------- */
  let hata3d = 0;
  function dongu(t) {
    requestAnimationFrame(dongu); const dt = Math.min(.05, (t - son) / 1000 || 0); son = t; try { adim(dt); ortamSes(); hud(); } catch (e) { console.error(e); }
    const B = window.BFY_R3D; if (B && B.ready) { try { B.frame(dt || .016); hata3d = 0; } catch (e) { console.error(e); if (++hata3d >= 5) { B.ready = false; const c = $('g3d'); if (c) c.style.display = 'none'; } } } try { ciz(); } catch (e) { console.error(e); }
  }
  window.BFY_GAME = { get g() { return g; }, get s() { return s; }, get durum() { return durum; }, an, alan, calistir, ayarla, firlat, on: null };

  /* ---------- düğmeler ve klavye ---------- */
  $('bBasla').onclick = basla; $('bGeri').onclick = liste; $('btTekrar').onclick = $('snTekrar').onclick = basla; $('btSonraki').onclick = () => bilgi(N.GOREV[g.id]); $('dBas').onclick = () => { if (durum === 'play') { const t = s.tahmin; hazirla(g); s.tahmin = t; balon = ''; yazTahmin(); } }; $('btMenu').onclick = $('dMenu').onclick = liste;
  $('dSes').onclick = function () { sesli = !sesli; this.setAttribute('aria-pressed', sesli); };
  addEventListener('keydown', e => { if (/TEXTAREA|SELECT/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return; if (e.key === 'Escape') oyun.classList.remove('tam'); if (durum === 'play') { const y = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (y && !$('ayar').hidden) { e.preventDefault(); ayarla(s.ay + y * (g.adim || 1)); return; } if (e.key === ' ' || e.key === 'Enter') { if (/^(BUTTON|A)$/.test(e.target.tagName)) return; e.preventDefault(); if (!e.repeat) calistir(); } } else if (e.key === 'Enter' && !/^(BUTTON|A)$/.test(e.target.tagName) && !$('ekranBilgi').hidden && !$('menu').hidden) { e.preventDefault(); basla(); } });
  const tam = () => !!(document.fullscreenElement || document.webkitFullscreenElement) || oyun.classList.contains('tam');
  $('dTam').onclick = () => { if (tam()) { oyun.classList.remove('tam'); if (document.fullscreenElement) document.exitFullscreen().catch(() => { }); else if (document.webkitFullscreenElement) document.webkitExitFullscreen(); } else { oyun.classList.add('tam'); const f = oyun.requestFullscreen || oyun.webkitRequestFullscreen; if (f) try { const p = f.call(oyun); if (p && p.catch) p.catch(() => { }); } catch (e) { } } };
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) oyun.classList.remove('tam'); });

  /* ---------- bonus soru ---------- */
  const SORU = window.BFY_DUSUS_SORU || []; let sirada = Math.floor(Math.random() * (SORU.length || 1));
  function soru() {
    const q = SORU[sirada++ % SORU.length]; if (!q) return; $('sqSoru').textContent = q.q; $('sqAcik').hidden = true; const kutu = $('sqSik'); kutu.innerHTML = ''; let bitti = false;
    q.opts.map((o, i) => [Math.random(), o, i]).sort((a, b) => a[0] - b[0]).forEach(([, o, i]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'sik'; b.textContent = o; b._d = i === q.a;
      b.onclick = () => { if (bitti) return; bitti = true; [...kutu.children].forEach(x => { x.disabled = true; if (x._d) x.classList.add('dogru'); else if (x === b) x.classList.add('yanlis'); }); if (b._d) { st.total += 150; if (!st.badges.includes('quiz')) st.badges.push('quiz'); kaydet(); nota(660, 0, .2); nota(880, .1, .3); } $('sqAcik').textContent = (b._d ? 'Doğru, +150 puan. ' : 'Doğru cevap: ' + q.opts[q.a] + '. ') + q.exp; $('sqAcik').hidden = false; }; kutu.appendChild(b); });
  }

  /* ---------- skor kartı ---------- */
  const metin = () => 'Düşüş Görevi’nde ' + (g.id ? 'Görev ' + g.id + ': ' + paylas.puan + ' puan, ' + topla(st.yildiz) + '/36 yıldız' : 'günün teslimatını yaptım: ' + paylas.puan + ' puan') + '. Sen de dene:';
  function kart() {
    const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; const x = c.getContext('2d'), F = (w, p) => x.font = w + ' ' + p + 'px "Plus Jakarta Sans",Arial,sans-serif', gr = x.createLinearGradient(0, 0, 0, 1920); gr.addColorStop(0, '#0c1f1a'); gr.addColorStop(1, '#173f36'); x.fillStyle = gr; x.fillRect(0, 0, 1080, 1920);
    const g3 = $('g3d'); x.save(); x.beginPath(); x.roundRect(60, 330, 960, 900, 44); x.clip(); try { if (g3 && window.BFY_R3D && BFY_R3D.ready) BFY_R3D.frame(.001); for (const k of window.BFY_R3D && BFY_R3D.ready ? [g3, cv] : [cv]) if (k && k.width) { const o = Math.max(960 / k.width, 900 / k.height), w = 960 / o, h = 900 / o; x.drawImage(k, kis(k.width * alan().gx / alan().w - w / 2, 0, k.width - w), (k.height - h) / 2, w, h, 60, 330, 960, 900); } } catch (e) { } x.restore();
    x.textAlign = 'center'; x.fillStyle = '#f1ca75'; F(800, 44); x.fillText('DÜŞÜŞ GÖREVİ', 540, 170); x.fillStyle = '#fff'; F(800, g.ad.length > 16 ? 58 : 72); x.fillText(g.id ? 'Görev ' + g.id + ': ' + g.ad : g.ad, 540, 262, 1000); F(800, 110); x.fillStyle = '#f1ca75'; for (let i = 0; i < 3; i++) { x.globalAlpha = i < s.yildiz ? 1 : .22; x.fillText('★', 420 + i * 120, 1370); } x.globalAlpha = 1; x.fillStyle = '#fff'; F(800, 150); x.fillText(paylas.puan + ' puan', 540, 1540);
    F(600, 42); x.fillStyle = '#cfe0d8'; x.fillText(g.tur === 'olc' ? 'Ölçüm hatası: yüzde ' + tr(Math.abs(s.r.fark) * 100, 0) : g.tur === 'parasut' ? tr(s.L[0].v) + ' m/s ile iniş' : s.r.gecti + ' / ' + s.r.n + ' isabet', 540, 1620); F(700, 42); x.fillStyle = '#f1ca75'; x.fillText('benfizikyapamiyorum.com/oyunlar.html', 540, 1780); return c;
  }
  $('snPaylas').onclick = async () => {
    const c = kart(), y = metin() + ' https://benfizikyapamiyorum.com/dusus-gorevi.html'; if (/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent) && navigator.canShare) { try { const b = await new Promise(r => c.toBlob(r, 'image/png')), f = new File([b], 'dusus-skor.png', { type: 'image/png' }); if (navigator.canShare({ files: [f] })) await navigator.share({ files: [f], text: y }); else await navigator.share({ text: y }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
    const a = document.createElement('a'); a.href = c.toDataURL('image/png'); a.download = 'dusus-skor.png'; a.click(); try { await navigator.clipboard.writeText(y); } catch (e) { } $('paylasMenu').hidden = false;
  };
  hazirla(g); liste(); requestAnimationFrame(dongu);
})();
