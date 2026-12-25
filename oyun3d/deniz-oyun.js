/* BFY · Denizaltı Kaptanı — oyun akışı, pompa, göstergeler, ses, sonuç paneli. Fizik: deniz-fizik.js, 3B çizim: deniz3d-v2.js */
(function () {
  'use strict';
  const N = window.BFY_DENIZ, $ = id => document.getElementById(id), tr = N.tr, bin = N.bin, DT = N.DT;
  const cv = $('game'), ctx = cv.getContext('2d'), stage = $('stage'), oyun = $('oyun');
  const DENEME = /\/onizleme\//.test(location.pathname);   // önizlemede skor ve form gönderilmez
  const kis = (v, a, b) => Math.max(a, Math.min(b, v));
  const GRUP = [['Yüzme ve batma', [1, 2, 3]], ['Sıvı basıncı', [4, 5, 6]], ['Suyun özkütlesi', [7, 8, 9]], ['Derin görev', [10, 11, 12]]];

  /* ---------- kayıt, rütbe, rozet (eski oyunun kaydı sürer) ---------- */
  const RUTBE = [[0, 'Acemi Tayfa'], [900, 'Tayfa'], [2600, 'Kaptan'], [6000, 'Derin Deniz Kaptanı'], [12000, 'Efsane Kaptan']];
  const ROZET = [['ilk', '🤿', 'İlk Dalış'], ['tahmin', '🔮', 'Doğru Tahmin'], ['gate3', '🔥', 'Üst Üste 3 Halka'], ['gate10', '🎯', 'Toplam 10 Halka'], ['askida5', '⚖️', 'Denge Ustası: bir dalışta 5 halkanın ortası'], ['tuzlu', '🧂', 'Tuzlu Su Uzmanı'], ['clean800', '🛡️', 'Sağlam Gövde'], ['tre10', '💎', 'Hazine Avcısı'], ['quiz', '🧠', 'Arşimet Bilgini'], ['m500', '📏', '500 m Yol'], ['m1500', '🗺️', '1500 m Yol'], ['gorevler', '🎓', '12 Görev Tamam']];
  const st = { best: 0, total: 0, badges: [], yildiz: {}, deneme: {}, puan: {}, seri: 0, gun: null, gunSeri: 0, yol: 0, halka: 0 };
  try { const s = JSON.parse(localStorage.getItem('bfy_denizalti_v1')); if (s) for (const k in st) if (s[k]) st[k] = s[k]; } catch (e) { }
  const kaydet = () => { try { localStorage.setItem('bfy_denizalti_v1', JSON.stringify(st)); } catch (e) { } };
  const rutbe = t => RUTBE.filter(r => t >= r[0]).pop()[1], topla = o => Object.values(o).reduce((a, b) => a + b, 0);
  const acik = g => g.id === 1 || st.yildiz[g.id] || st.yildiz[g.id - 1] || (st.deneme[g.id - 1] || 0) >= 3;
  const yildizlar = (n, cls = '') => '<span class="yz ' + cls + '" aria-label="' + n + ' yıldız">' + [0, 1, 2].map(i => '<i class="' + (i < n ? 'dolu' : '') + '">★</i>').join('') + '</span>';
  const gunAd = (k = 0) => { const d = new Date(); d.setDate(d.getDate() - k); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

  /* ---------- durum ---------- */
  let g = N.GOREV.find(x => acik(x) && !st.yildiz[x.id]) || N.GOREV[0], durum = 'start', sesli = true, son = 0, balon = '', balonT = 0, balonS = '', kol = 0, bek = 0, s;   // bek: çok kısa dokunuşta da bir adım pompalansın
  const kur = () => { const d = N.bas(g), q = N.kuvvet(d, g); s = Object.assign(d, { faz: 'hazir', art: 0, say: 0, sonra: 0, tahmin: null, iz: { h: [d.h], v: [0], b: [d.b], G: [q.G], F: [q.F] }, ek: N.yeniEk(), r: null, yildiz: 0 }); };
  kur();
  const zaman = () => (s.iz.h.length - 1) * DT, gizli = k => !!(g.gizli && g.gizli.includes(k)) && durum !== 'end';
  const olay3d = (t, a) => { try { if (window.BFY_GAME.on) window.BFY_GAME.on(t, a); } catch (e) { console.error(e); } };
  /* 3B ve göstergeler için şu anki durum (adımlar arası pürüzsüz) */
  function an() { const q = N.kuvvet(s, g); return { x: s.x + (g.hiz || 0) * (s.faz === 'sur' ? s.art : 0), h: s.h + s.v * s.art, v: s.v, b: s.b, yuk: s.yuk, G: q.G, F: q.F, rho: N.rho(g, s.x), kol: pompaAcik() ? kol : 0 }; }

  /* ---------- ses ---------- */
  let ac = null, gurultu = null, motor = null, deniz = null, sonar = 3;
  function sesKur() {
    if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
    try { ac = new (window.AudioContext || window.webkitAudioContext)(); gurultu = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = gurultu.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const kat = (fr, tip) => { const n = ac.createBufferSource(), f = ac.createBiquadFilter(), a = ac.createGain(); n.buffer = gurultu; n.loop = true; f.type = tip; f.frequency.value = fr; a.gain.value = 0; n.connect(f); f.connect(a); a.connect(ac.destination); n.start(); return a.gain; }; motor = kat(620, 'bandpass'); deniz = kat(170, 'lowpass'); } catch (e) { ac = null; }
  }
  function patla(f0, f1, sure, v, tip = 'lowpass') { if (!ac || !sesli) return; const n = ac.createBufferSource(), f = ac.createBiquadFilter(), a = ac.createGain(), t = ac.currentTime; n.buffer = gurultu; f.type = tip; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + sure); a.gain.setValueAtTime(v, t); a.gain.exponentialRampToValueAtTime(.001, t + sure); n.connect(f); f.connect(a); a.connect(ac.destination); n.start(t, Math.random() * .3); n.stop(t + sure + .02); }
  function nota(f, t0, sure, tip = 'sine', v = .14, f2) { if (!ac || !sesli) return; const o = ac.createOscillator(), a = ac.createGain(), t = ac.currentTime + t0; o.type = tip; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + sure); a.gain.setValueAtTime(v, t); a.gain.exponentialRampToValueAtTime(.001, t + sure); o.connect(a); a.connect(ac.destination); o.start(t); o.stop(t + sure + .02); }
  function motorSes(dt) { if (!ac || !motor) return; const c = durum === 'play' && sesli, t = ac.currentTime; motor.setTargetAtTime(c && kol && pompaAcik() ? .06 : 0, t, .04); deniz.setTargetAtTime(c ? .05 : 0, t, .3); if (c && s.faz === 'sur' && (sonar -= dt) <= 0) { sonar = 5; nota(1240, 0, .9, 'sine', .025); } }

  /* ---------- pompa, tahmin ---------- */
  const pompaAcik = () => durum === 'play' && (g.tur === 'ayar' ? s.faz === 'hazir' : s.faz === 'sur');
  function pompaAl(k) { if (k && durum !== 'play') return; if (k) sesKur(); if (k && !pompaAcik()) { if (s.faz === 'hazir') soyle('Önce dalışı başlat', 1.2); else if (g.tur === 'ayar' && s.faz === 'sur') soyle('Pompa kapalı', 1); } kol = k; bek = k && pompaAcik() ? k : bek; $('bAl').classList.toggle('secili', k > 0); $('bSu').classList.toggle('secili', k < 0); }
  for (const [id, k] of [['bAl', 1], ['bSu', -1]]) { const b = $(id); b.addEventListener('pointerdown', e => { e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch (x) { } pompaAl(k); }); for (const o of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(o, () => { if (kol === k) pompaAl(0); }); b.addEventListener('contextmenu', e => e.preventDefault()); b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); if (!e.repeat) pompaAl(k); } }); b.addEventListener('keyup', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pompaAl(0); } }); }
  addEventListener('blur', () => pompaAl(0));
  const isTanim = () => g.tur === 'rota' ? 'Halkaların içinden geç' + (g.sinir ? ', ' + g.sinir + ' kPa’yı aşma.' : '.') : g.tur === 'ayar' ? 'Halat çözüldü. Gemi ' + g.h0 + ' metrede kalacak mı?' : (q => q ? q.al ? 'Dibe in, sandığın üstünde dur.' : q.h + ' metrede askıda kal' + (g.dur.length > 1 ? ' (' + (s.ek.dura.length + 1) + '/' + g.dur.length + ')' : '') + ': ' + (q.tut || 3) + ' saniye.' : 'Tamam.')(g.dur[s.ek.dura.length]);
  function tahminYaz() { const T = $('tahmin'); if (s.faz !== 'hazir') { T.style.minHeight = T.offsetHeight + 'px'; $('thSoru').textContent = isTanim(); $('thSec').innerHTML = ''; return; } T.style.minHeight = ''; $('thSoru').textContent = 'Önce tahmin et: ' + g.tah.soru; $('thSec').innerHTML = g.tah.sec.map((x, i) => '<button type="button" class="th' + (s.tahmin === i ? ' secili' : '') + '" data-t="' + i + '" aria-pressed="' + (s.tahmin === i) + '">' + x + '</button>').join(''); }
  $('thSec').addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (!b || durum !== 'play' || s.faz !== 'hazir') return; s.tahmin = s.tahmin === +b.dataset.t ? null : +b.dataset.t; nota(420, 0, .05, 'triangle', .1); tahminYaz(); });
  function dugme() { $('bCal').textContent = s.faz === 'hazir' ? g.tur === 'ayar' ? 'Halatı çöz' : 'Dalışa başla' : 'Baştan al'; $('bCal').disabled = s.faz === 'bit'; stage.classList.toggle('suruyor', s.faz !== 'hazir'); }
  function calistir() {
    if (durum !== 'play' || s.faz === 'bit') return; sesKur();
    if (s.faz === 'hazir') { if (g.tur === 'ayar') { const q = N.kuvvet(s, g); s.iz = { h: [s.h], v: [0], b: [s.b], G: [q.G], F: [q.F] }; s.faz = 'sur'; s.art = 0; nota(300, 0, .3, 'triangle', .16, 90); } else { s.faz = 'say'; s.say = 2.4; nota(440, 0, .12); } if (g.id) { st.deneme[g.id] = (st.deneme[g.id] || 0) + 1; kaydet(); } }
    else { const t = s.tahmin; kur(); s.tahmin = t; balon = ''; olay3d('gorev'); } tahminYaz(); dugme();
  }
  function soyle(x, t = 1.2, c = '') { balon = x; balonT = t; balonS = c; }

  /* ---------- dalış ---------- */
  function adim(dt) {
    if (balonT > 0 && (balonT -= dt) <= 0) balon = ''; if (durum === 'end') { s.sonra += dt; return; } if (durum !== 'play') return;
    if (s.faz === 'hazir') { if (g.tur === 'ayar') { const e = s.b; N.pompa(s, kol || bek, dt); bek = 0; if (s.b !== e) tik(); } return; }
    if (s.faz === 'say') { const e = Math.ceil(s.say / .8); s.say -= dt; const y = Math.ceil(s.say / .8); if (y !== e && y > 0) nota(440, 0, .12); if (s.say <= 0) { s.faz = 'sur'; s.art = 0; nota(880, 0, .25); if (g.ipucu) soyle('Su al’a basılı tut', 2); } return; }
    s.art += dt; while (s.art >= DT) { s.art -= DT; if (s.faz === 'sur') tek(); else if (s.faz === 'bit') { if (!s.ek.patladi) N.adim(s, 0, g); else s.v *= .97, s.h += .4 * DT; } }
  }
  const tik = () => nota(210 + s.b * .06, 0, .035, 'square', .035);
  function tek() {
    const e = s.b; N.adim(s, g.tur === 'ayar' ? 0 : kol || bek, g); bek = 0; if (s.b !== e) tik(); const I = s.iz, q = N.kuvvet(s, g); I.h.push(s.h); I.v.push(s.v); I.b.push(s.b); I.G.push(q.G); I.F.push(q.F); const t = zaman(), o = N.olay(g, s, s.ek, t);
    if (o === 'halka') { const L = s.ek.gecis, z = L[L.length - 1]; olay3d('halka', { i: L.length - 1, ok: z.ok }); if (z.ok) { nota(520, 0, .16, 'sine', .15, 900); if (z.orta) nota(1100, .08, .2); } else nota(220, 0, .25, 'triangle', .14, 130); if (!z.ok) soyle(tr(Math.abs(z.f)) + ' m ' + (z.f > 0 ? 'altından' : 'üstünden') + ' geçtin', 1.2, 'kotu'); else if (z.orta) soyle('Tam ortasından', .9, 'iyi'); }
    else if (o === 'durak') { [523, 784].forEach((f, i) => nota(f, i * .1, .2)); olay3d('durak'); soyle(s.yuk ? 'Sandık kancada. Gemi ağırlaştı' : 'Tamam, şimdi ' + g.dur[s.ek.dura.length].h + ' metre', 2, 'iyi'); tahminYaz(); }
    else if (o === 'son') return bitir();
    if (g.su.length > 1) for (let i = 1; i < g.su.length; i++) if (Math.abs(s.x - g.su[i][0]) < (g.hiz * DT) / 2 + 1e-9) soyle('Su değişti: ' + g.su[i][1] + ' kg/m³', 1.6);
    if (g.sinir && balonT <= 0 && N.basinc(g, s) > g.sinir * .95) soyle('Basınç sınırına yaklaştın', .6, 'kotu');
    if (g.ipucu && balonT <= 0 && !s.ek.dura.length) { if (s.h > 4 && s.h < 8 && s.v > .9 && s.b > 1050) soyle('Yaklaşıyorsun: su bas', .5); else if (Math.abs(s.h - 10) < 1.5 && Math.abs(q.G - q.F) < 260 && s.v < .5) soyle('Fk = G: askıdasın, bekle', .5, 'iyi'); }
  }

  /* ---------- görev listesi ve kısa bilgi ---------- */
  function kapat() { $('sonuc').hidden = true; $('bitis').hidden = true; oyun.classList.remove('sonuclu'); stage.classList.remove('bitti', 'oynuyor'); balon = ''; pompaAl(0); }
  function liste() {
    durum = 'start'; kapat(); kur(); $('ozet').innerHTML = '<b>' + topla(st.yildiz) + '</b> / 36 yıldız<span>' + rutbe(st.total) + '</span>'; const bug = st.gun && st.gun.gun === gunAd();
    let h = '<button type="button" class="gk gunluk" data-g="0"><span class="no">★</span><b>Günün dalışı</b><span class="kilit">' + (bug ? 'Bugünkünü yaptın: ' + st.gun.puan + ' puan. ' : 'Herkese aynı rota, her gün yenisi. ') + (st.gunSeri > 1 && st.gun && (bug || st.gun.gun === gunAd(1)) ? st.gunSeri + ' gündür üst üste dalıyorsun.' : '') + '</span></button>';
    for (const [ad, L] of GRUP) { h += '<div class="gz ust"><h3>' + ad + '</h3><div class="gl">'; for (const id of L) { const x = N.GOREV[id - 1], a = acik(x); h += '<button type="button" class="gk" data-g="' + id + '"' + (a ? '' : ' disabled') + '><span class="no">' + id + '</span><b>' + x.ad + '</b>' + (a ? yildizlar(st.yildiz[id] || 0) : '<span class="kilit">Kilitli</span>') + '</button>'; } h += '</div></div>'; }
    $('gorevler').innerHTML = h; $('ekranListe').hidden = false; $('ekranBilgi').hidden = true; $('menu').hidden = false; $('menu').scrollTop = 0; stage.classList.add('menude');
  }
  $('gorevler').addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (!b) return; const x = +b.dataset.g ? N.GOREV[b.dataset.g - 1] : N.gunluk(gunAd()); if (x) bilgi(x); });
  const adi = () => g.id ? 'Görev ' + g.id : 'Bugün';
  function hazirla(x) { g = x; kur(); $('bAl').disabled = $('bSu').disabled = false; tahminYaz(); dugme(); olay3d('gorev'); }
  function bilgi(x) {
    durum = 'start'; hazirla(x); kapat(); $('bNo').textContent = adi() + ' · ' + g.konu; $('bAd').textContent = g.ad; $('bIs').textContent = g.is; $('bFikir').textContent = g.fikir;
    const L = g.tur === 'rota' ? [Math.ceil(g.halka.length * .7) + ' / ' + g.halka.length + ' halkadan geç' + (g.sinir ? ' <small>gövdeyi ezdirmeden</small>' : ''), 'Halkaların hepsinden geç'] : g.tur === 'dur' ? [(g.yuk ? 'Sandığı 8 metreye çıkar' : 'Görev derinliğinde 3 saniye askıda kal') + ' <small>' + g.T + ' saniyen var</small>', g.hizli + ' saniyeden kısa sürede bitir'] : ['8 saniyede en çok 1,5 m kay', 'Yerinden hiç oynama'];
    $('bHedef').innerHTML = L.concat('Soruyu önceden doğru bil <small>dalıştan önce seçersin</small>').map(x => '<li><i>★</i>' + x + '</li>').join('');
    $('ekranListe').hidden = true; $('ekranBilgi').hidden = false; $('menu').hidden = false; stage.classList.add('menude'); $('menu').scrollTop = 0;
  }
  function basla() {
    sesKur(); if (innerHeight < 480 && innerWidth > innerHeight && !tam()) $('dTam').click();   // yan tutulan telefonda sayfaya sığmaz
    hazirla(g); kapat(); durum = 'play'; $('menu').hidden = true; stage.classList.remove('menude'); stage.classList.add('oynuyor'); if (document.activeElement) document.activeElement.blur();
    if (!tam()) { const r = stage.getBoundingClientRect(), u = document.querySelector('.clarity-header'), a = u ? Math.max(0, u.getBoundingClientRect().bottom) : 0; if (r.bottom > innerHeight || r.top < a) scrollTo({ top: scrollY + r.top - (u ? u.offsetHeight : 0) - 10, behavior: 'smooth' }); }
  }

  /* ---------- neden böyle oldu? ---------- */
  const kN = v => tr(v / 1000) + ' kN', suAd = r => ({ 1000: 'tatlı suda', 1030: 'denizde', 1100: 'çok tuzlu suda' }[r] || 'bu suda');
  function neden(r, th) {
    const A = [], I = s.iz, n = I.h.length - 1, E = s.ek;
    if (r.patladi) A.push('<b>' + tr(s.h) + ' metrede</b> sıvı basıncı ' + g.sinir + ' kPa’yı aştı ve gövde dayanamadı. ' + bin(N.rho(g, s.x)) + ' kg/m³’lük suda sınır derinliği ' + tr(g.sinir * 1000 / N.rho(g, s.x) / N.YER) + ' m idi.' + (I.v[n] > .3 ? ' O sırada ' + tr(I.v[n]) + ' m/s hızla batıyordun.' : ''));
    if (g.tur === 'rota') {
      if (!r.patladi) A.push(r.n + ' halkanın <b>' + r.gecti + '</b> tanesinden geçtin.' + (r.gecti === r.n ? ' ' + (k => k === r.n ? 'Hepsinde tam ortadaydın.' : k ? k + ' tanesinde tam ortadaydın.' : '')(E.gecis.filter(x => x.orta).length) : ''));
      const k = E.gecis.map((x, i) => [x, i]).filter(x => !x[0].ok)[0];
      if (k) { const [x, i] = k, j = Math.max(0, Math.round((x.t - 2) / DT)), fark = I.G[j] - I.F[j], a = x.f > 0, sz = g.su.slice(1).find(q => g.halka[i].x > q[0] && g.halka[i].x - q[0] < 80); let y = '<b>' + (i + 1) + '. halkanın</b> ' + tr(Math.abs(x.f)) + ' m ' + (a ? 'altından' : 'üstünden') + ' geçtin. '; if (Math.abs(fark) >= 400) y += 'Halkadan 2 saniye önce G ' + kN(I.G[j]) + ', Fk ' + kN(I.F[j]) + ' idi: gemi ' + (fark > 0 ? 'aşağı' : 'yukarı') + ' doğru itiliyordu' + (I.v[j] * fark < 0 && Math.abs(I.v[j]) > .3 ? ', ama hâlâ ters yönde ' + tr(Math.abs(I.v[j])) + ' m/s ile gidiyordu.' : '.'); else y += 'Kuvvetler neredeyse dengedeydi ama gemi ' + tr(Math.abs(x.v)) + ' m/s ile ' + (x.v > 0 ? 'batmayı' : 'yükselmeyi') + ' sürdürdü: dengeye biraz ' + (Math.sign(x.v) === Math.sign(x.f) ? 'erken' : 'geç') + ' dönmeliydin.'; A.push(y); if (sz) A.push('Bu halkadan önce su değişti. ' + bin(sz[1]) + ' kg/m³’lük suda denge için tankta ' + bin(sz[1] * N.V - N.M0) + ' kg su gerekir.'); }
    } else if (g.tur === 'dur') {
      const D = E.dura[E.dura.length - 1]; if (r.ok) { A.push('Son durağı <b>' + tr(r.t) + '. saniyede</b> tamamladın.' + (r.ince ? '' : ' Üçüncü yıldız için ' + g.hizli + ' saniyenin altına in.')); if (D && !g.yuk) A.push('Orada geminin kütlesi ' + bin(N.M0 + D.b) + ' kg, özkütlesi ' + bin((N.M0 + D.b) / N.V) + ' kg/m³ idi; suyunki ' + bin(g.su[0][1]) + ' kg/m³. ' + (Math.abs(N.M0 + D.b - g.su[0][1] * N.V) < 30 ? 'İkisi eşit olduğu için askıda kaldın.' : 'Fark küçük olduğu için çok yavaş kaydın.')); }
      else if (!r.patladi) { const q = g.dur[E.dura.length], f = I.h[n] - q.h, gz = g.gizli && g.gizli.includes('h'); A.push('Süre bittiğinde ' + tr(I.h[n]) + ' metredeydin, hedef ' + tr(q.h, 0) + ' metreydi.' + (gz ? ' Orada gösterge ' + tr(N.basinc(g, { x: 0, h: q.h }) + (g.toplam ? N.P0 : 0), 0) + ' kPa göstermeliydi.' : '')); const enY = I.h.reduce((a, h) => Math.min(a, Math.abs(h - q.h)), 99); A.push(enY <= (q.tol || g.tol) ? 'Hedef derinliğe uğradın ama duramadın. Durmak için hedefe gelmeden G ile Fk’yi eşitle; gerekirse kısa süre ters yöne pompala.' : f < 0 ? 'Daha derine inmek için G, Fk’den büyük olmalı: tanka su al.' : 'Yükselmek için G, Fk’den küçük olmalı: tanktan su bas.'); }
    } else { const f = s.iz.G[0] - N.rho(g, 0) * N.V * N.YER; A.push('Tankta <b>' + bin(I.b[0]) + ' kg</b> su vardı: toplam kütle ' + bin(N.M0 + I.b[0]) + ' kg, G = ' + kN(I.G[0]) + '. Kaldırma kuvveti ' + kN(I.F[0]) + ' idi.'); A.push(Math.abs(f) < 1 ? 'İki kuvvet eşit olduğu için gemi yerinden oynamadı.' : 'Aradaki ' + kN(Math.abs(f)) + ' fark gemiyi 8 saniyede ' + tr(Math.abs(r.fark)) + ' m ' + (f > 0 ? 'aşağı indirdi.' : 'yukarı çıkardı.')); }
    A.push((s.tahmin === null ? 'Soru: ' : th ? 'Tahminin doğruydu. ' : 'Tahminin yanlıştı. ') + (s.tahmin === null ? g.tah.soru + ' ' : '') + g.tah.acik); return A;
  }
  /* halka halka ya da durak durak okuyan çizelge */
  function cetvel() {
    const bs = N.basinc, P = (h, x) => bs(g, { h, x });
    if (g.tur === 'rota') return '<h3>Halka halka</h3><table class="ct"><tr><th>Halka</th><th>Derinliği</th><th>Senin derinliğin</th><th>Sıvı basıncı</th></tr>' + s.ek.gecis.map((e, i) => '<tr><td>' + (i + 1) + (e.ok ? ' ✓' : ' ✗') + '</td><td>' + tr(g.halka[i].h, 0) + ' m</td><td>' + tr(e.h) + ' m</td><td>' + tr(P(e.h, g.halka[i].x), 0) + ' kPa</td></tr>').join('') + '</table>';
    if (g.tur === 'dur') return '<h3>Durakların basıncı</h3><table class="ct"><tr><th>Derinlik</th><th>Sıvı basıncı</th><th>Açık havayla toplam</th></tr>' + g.dur.map(q => '<tr><td>' + tr(q.h) + ' m</td><td>' + tr(P(q.h, 0), 0) + ' kPa</td><td>' + tr(P(q.h, 0) + N.P0, 0) + ' kPa</td></tr>').join('') + '</table>';
    return '<h3>Tank hesabı</h3><table class="ct"><tr><th></th><th>Askıda kalmak için</th><th>Senin ayarın</th></tr><tr><td>Boş gemi</td><td>9000 kg</td><td>9000 kg</td></tr><tr><td>Tanktaki su</td><td>1000 kg</td><td>' + bin(s.iz.b[0]) + ' kg</td></tr><tr class="tp"><td>Toplam</td><td>10.000 kg</td><td>' + bin(N.M0 + s.iz.b[0]) + ' kg</td></tr></table>';
  }
  const adimBul = (u, m) => [1, 2, 5, 10, 20, 25, 50, 100, 200].find(a => u / a <= m) || 500;
  function grafikSvg(t, H) {
    const I = s.iz, W = 560, L = 46, R = 10, U = 24, n = I.h.length - 1, T = Math.max(n * DT, 1), der = t === 'h'; let lo, hi;
    if (der) { lo = 0; hi = Math.max(...I.h.filter((_, i) => i % 6 === 0), s.h, ...(g.halka || g.dur || [{ h: g.h0 }]).map(q => q.h)) + 3; } else { lo = 1e9; hi = 0; for (let i = 0; i <= n; i += 3) { lo = Math.min(lo, I.G[i], I.F[i]); hi = Math.max(hi, I.G[i], I.F[i]); } lo = Math.floor(lo / 1000 - 2); hi = Math.ceil(hi / 1000 + 2); }
    const X = q => L + q / T * (W - L - R), Y = v => der ? U + (v - lo) / (hi - lo) * (H - U - 22) : U + (hi - v) / (hi - lo) * (H - U - 22), yol = (q, m) => { let d = ''; for (let i = 0; i <= n; i += 4) d += (d ? 'L' : 'M') + X(i * DT).toFixed(1) + ' ' + Y(q[i] * m).toFixed(1); return d; };
    let h = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + (der ? 'Derinlik–zaman' : 'Kuvvet–zaman') + ' grafiği"><text class="bs" x="' + L + '" y="14">' + (der ? 'Derinlik (m)' : 'Kuvvet (kN)') + '</text>'; const as = adimBul(hi - lo, 5), ts = adimBul(T, 8);
    for (let v = Math.ceil(lo / as) * as; v <= hi; v += as) h += '<path class="' + (v ? 'iz' : 'ek') + '" d="M' + L + ' ' + Y(v).toFixed(1) + 'H' + (W - R) + '"/><text x="' + (L - 6) + '" y="' + (Y(v) + 4.5).toFixed(1) + '" text-anchor="end">' + tr(v) + '</text>'; for (let q = 0; q <= T + .01; q += ts) h += '<text x="' + X(q).toFixed(1) + '" y="' + (H - 5) + '" text-anchor="middle">' + q + (q + ts > T ? ' s' : '') + '</text>'; h += '<path class="ek" d="M' + L + ' ' + U + 'V' + (H - 22) + '"/>';
    if (g.su.length > 1) for (const z of g.su.slice(1)) { const x = X(z[0] / g.hiz); if (x < W - R) h += '<path class="snr" d="M' + x.toFixed(1) + ' ' + U + 'V' + (H - 22) + '"/>' + (der ? '<text x="' + (x + 5).toFixed(1) + '" y="' + (H - 28) + '">' + z[1] + ' kg/m³</text>' : ''); }
    if (der) { if (g.halka) g.halka.forEach((q, i) => { const e = s.ek.gecis[i], x = X(q.x / g.hiz); if (x <= W - R + 1) h += '<path class="' + (!e ? 'hb' : e.ok ? 'ho' : 'hk') + '" d="M' + x.toFixed(1) + ' ' + Y(Math.max(0, q.h - q.r + .9)).toFixed(1) + 'V' + Y(q.h + q.r - .9).toFixed(1) + '"/>'; }); else for (const q of g.dur || [{ h: g.h0, tol: g.tol }]) { const o = q.tol || g.tol; h += '<rect class="al" x="' + L + '" y="' + Y(q.h - o).toFixed(1) + '" width="' + (W - L - R) + '" height="' + (Y(q.h + o) - Y(q.h - o)).toFixed(1) + '"/><path class="he" d="M' + L + ' ' + Y(q.h).toFixed(1) + 'H' + (W - R) + '"/>'; } if (g.sinir) { const y = Y(g.sinir * 1000 / N.YER / g.su[g.su.length - 1][1]); if (y < H - 22) h += '<path class="sn2" d="M' + L + ' ' + y.toFixed(1) + 'H' + (W - R) + '"/>'; } return h + '<path class="se" d="' + yol(I.h, 1) + '"/></svg>'; }
    return h + '<path class="se fg" d="' + yol(I.G, .001) + '"/><path class="se fk" d="' + yol(I.F, .001) + '"/></svg>';
  }

  /* ---------- bitiş ---------- */
  let paylas = { ok: false, puan: 0 }, yeniRozet = [];
  const ver = id => { if (!st.badges.includes(id)) { st.badges.push(id); yeniRozet.push(ROZET.find(x => x[0] === id)); } };
  function bitir() {
    s.faz = 'bit'; s.art = 0; pompaAl(0); dugme(); const r = s.r = N.degerlendir(g, s.iz, s.ek), ok = r.ok, th = s.tahmin === g.tah.d, n = ok ? 1 + r.ince + th : 0, gun = !g.id, puan = ok ? Math.round((200 + 200 * r.isabet + (th ? 60 : 0)) * (gun ? 1.5 : 1 + g.id * .05)) : 0; let rekor = false, ilkGun = false; s.yildiz = n; if (r.patladi) { olay3d('patla'); patla(900, 60, 1.1, .5); nota(90, 0, .9, 'sawtooth', .16, 32); }
    st.yol = (st.yol || 0) + s.x; let ard = 0; for (const e of s.ek.gecis) { ard = e.ok ? ard + 1 : 0; if (ard >= 3) ver('gate3'); if (e.ok) st.halka = (st.halka || 0) + 1; } if (st.halka >= 10) ver('gate10'); if (s.ek.gecis.filter(e => e.orta).length >= 5) ver('askida5'); if (st.yol >= 500) ver('m500'); if (st.yol >= 1500) ver('m1500');
    if (ok) {
      ver('ilk'); if (th) ver('tahmin'); st.seri = (st.seri || 0) + 1; if (g.su.some(q => q[1] >= 1100)) ver('tuzlu'); if (g.sinir) ver('clean800'); if (g.yuk) ver('tre10');
      if (gun) { if (!st.gun || st.gun.gun !== g.gun) { ilkGun = true; st.gunSeri = st.gun && st.gun.gun === gunAd(1) ? (st.gunSeri || 1) + 1 : 1; st.gun = { gun: g.gun, puan }; } } else { rekor = puan > (st.puan[g.id] || 0); st.puan[g.id] = Math.max(puan, st.puan[g.id] || 0); st.yildiz[g.id] = Math.max(st.yildiz[g.id] || 0, n); if (N.GOREV.every(x => st.yildiz[x.id])) ver('gorevler'); }
      if (!gun || ilkGun) st.total += puan; st.best = Math.max(st.best, topla(st.puan)); [523, 659, 784].forEach((f, i) => nota(f, i * .09, .18));
    } else { st.seri = 0; nota(300, 0, .4, 'triangle', .14, 120); }
    kaydet(); paylas = { ok, puan }; const buS = s, yeni = yeniRozet; yeniRozet = [];
    const bas = r.patladi ? 'Gövde basınca dayanamadı' : g.tur === 'rota' ? r.gecti + ' / ' + r.n + ' halka' + (ok ? '' : ', ' + Math.ceil(r.n * .7) + ' gerekli') : g.tur === 'dur' ? ok ? g.yuk ? 'Sandık yukarıda' : 'Askıda kaldın' : 'Süre bitti' : ok ? r.ince ? 'Tam denge' : 'Az kaydı' : r.fark > 0 ? 'Gemi battı' : 'Gemi yükseldi'; soyle(bas, 9, ok ? 'iyi' : 'kotu');
    const aciklama = neden(r, th), sonraki = g.id ? N.GOREV[g.id] : null;
    setTimeout(() => {
      if (s !== buS || durum !== 'play') return; durum = 'end'; balon = ''; stage.classList.remove('oynuyor'); stage.classList.add('bitti'); const ileri = sonraki && acik(sonraki);
      $('bitis').className = 'bitis ' + (ok ? 'iyi' : 'kotu'); $('btBas').textContent = bas; $('btYildiz').innerHTML = ok ? yildizlar(n, 'buyuk') : ''; $('btSonraki').hidden = !ileri; $('btSonraki').classList.toggle('alt', !ok); $('btTekrar').classList.toggle('alt', !!(ok && ileri)); $('bitis').hidden = false;
      $('snBas').textContent = bas; $('snAcik').innerHTML = aciklama.map(x => '<p>' + x + '</p>').join('');
      $('snPuan').innerHTML = ok ? '<b>+' + puan + '</b> puan' + (rekor ? ' <em>bu görevde rekorun</em>' : '') + '<span>' + (gun ? ilkGun ? st.gunSeri > 1 ? st.gunSeri + ' gündür üst üste dalıyorsun' : 'Yarın yeni bir rota var' : 'Bugünün puanı ilk başarındır: ' + st.gun.puan : 'Görev toplamın ' + topla(st.puan) + ' · ' + rutbe(st.total)) + '</span>' : g.id ? '<span>Bu görevde ' + st.deneme[g.id] + '. dalış</span>' : '';
      $('snGraf').innerHTML = '<p class="lej"><span><i></i>Geminin derinliği</span>' + (g.halka ? '<span class="hl"><i></i>Halkaların açıklığı' : '<span class="h"><i></i>Hedef derinlik') + '</span></p>' + grafikSvg('h', 210) + '<p class="lej"><span class="g1"><i></i>G, ağırlık</span><span class="f1"><i></i>Fk, kaldırma kuvveti</span></p>' + grafikSvg('F', 180); $('snCetvel').innerHTML = cetvel(); $('snNot').textContent = 'G çizgisi Fk’nin üstündeyken gemi aşağı, altındayken yukarı itilir. Derinlik ekseni aşağı doğru artar.';
      $('snYeni').innerHTML = yeni.length ? 'Yeni rozet: ' + yeni.map(x => x[1] + ' ' + x[2]).join(' · ') : ''; $('snYeni').hidden = !yeni.length; $('snRozet').innerHTML = ROZET.map(x => '<span title="' + x[2] + '" class="' + (st.badges.includes(x[0]) ? 'var' : '') + '">' + x[1] + '</span>').join('');
      $('snPaylas').hidden = !ok; $('snSkor').hidden = !ok || gun; $('skBaslik').textContent = 'Görev toplamını tabloya yaz: ' + topla(st.puan); $('skDurum').textContent = ''; $('skGonder').disabled = false; soru(); $('paylasMenu').hidden = true; $('sonuc').hidden = false; $('sonuc').scrollTop = 0; oyun.classList.add('sonuclu');
    }, ok ? 1500 : 1800);
  }

  /* ---------- göstergeler ---------- */
  const yaz = (el, v) => { if (el._v !== v) { el._v = v; el.textContent = v; } }, H = {}; ['h1', 'h2', 'h3', 'h3a', 'h4', 'h4a', 'hGorev', 'hGez', 'ipucu', 'tkKg', 'tkRo', 'tkSu'].forEach(i => H[i] = $(i));
  function hud() {
    const q = an(), t = zaman(), P = N.basinc(g, { x: q.x, h: q.h }) + (g.toplam ? N.P0 : 0), E = s.ek; yaz(H.hGorev, adi() + ' · ' + g.konu); yaz(H.hGez, g.ad); yaz(H.h1, t.toFixed(1).replace('.', ',') + ' / ' + tr(g.T, 0) + (innerWidth <= 760 ? '' : ' s')); yaz(H.h2, gizli('h') ? 'bozuk' : tr(Math.max(0, q.h)) + ' m');
    yaz(H.h3a, g.toplam ? 'Toplam basınç' : 'Sıvı basıncı'); yaz(H.h3, tr(P, 0) + ' kPa'); H.h3.parentNode.classList.toggle('kotu', !!g.sinir && P > g.sinir * .93);
    if (g.tur === 'rota') { yaz(H.h4a, 'Halka'); yaz(H.h4, E.gecis.filter(x => x.ok).length + ' / ' + g.halka.length); } else if (g.tur === 'dur') { const d = g.dur[E.dura.length]; yaz(H.h4a, 'Askıda'); yaz(H.h4, d ? tr(E.tut) + ' / ' + (d.tut || 3) + ' s' : 'tamam'); } else { yaz(H.h4a, 'Kayma'); yaz(H.h4, tr(Math.abs(q.h - g.h0)) + ' m'); }
    yaz(H.tkKg, bin(q.b) + ' kg su'); $('tkDolu').style.transform = 'scaleX(' + (q.b / N.TANK).toFixed(3) + ')'; yaz(H.tkRo, 'Gemi ' + (gizli('ro') || g.sakla && s.faz === 'hazir' ? '?' : bin(N.kutle(q, g) / N.hacim(q, g))) + ' kg/m³'); yaz(H.tkSu, 'Su ' + (gizli('su') ? '?' : bin(q.rho)) + ' kg/m³');
    yaz(H.ipucu, balon); H.ipucu.hidden = !balon; stage.classList.toggle('mesaj', !!balon); H.ipucu.classList.toggle('kotu', balonS === 'kotu'); H.ipucu.classList.toggle('iyi', balonS === 'iyi');
  }
  let tzA = 0; const FONT = '"Plus Jakarta Sans",Arial';
  /* görünüş: z = 0 düzleminde kaç piksel bir metre, gemi ekranın neresinde. 3B kamera da bunu kullanır. */
  function alan() {
    const w = stage.clientWidth || 1, h = stage.clientHeight || 1, z = $('tezgah').offsetHeight; if (z && z !== tzA) { tzA = z; stage.style.setProperty('--tz', z + 'px'); } const dar = innerWidth <= 760, alcak = h < 440, ust = alcak ? 44 : dar ? 104 : 82, alt = h - (tzA || 150) - (alcak ? 8 : 16);
    const m = kis(Math.min(w / (dar ? 23 : 33), h / 17), 14, 46); return { w, h, ust, alt, dar, m, gx: w * (g.tur === 'rota' ? dar ? .24 : .27 : .5), gy: (ust + alt) / 2 };
  }
  let kh = 0;   // kameranın derinliği gemiyi yumuşak izler
  function etiket(x, y, m, o = {}) { const c = ctx; c.font = '800 ' + (o.p || 14) + 'px ' + FONT; const w = c.measureText(m).width + 20; x = o.sag ? x - w : o.orta ? x - w / 2 : x; c.fillStyle = 'rgba(6,18,24,.78)'; c.beginPath(); c.roundRect(x, y - 14, w, 28, 8); c.fill(); c.fillStyle = o.r || '#f1ca75'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(m, x + w / 2, y + 1); c.textBaseline = 'alphabetic'; return w; }
  function ok(x, y, L, r) { if (Math.abs(L) < 3) return; const c = ctx, u = Math.sign(L); c.strokeStyle = c.fillStyle = r; c.lineWidth = 6; c.lineCap = 'butt'; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + L - u * 11); c.stroke(); c.beginPath(); c.moveTo(x, y + L); c.lineTo(x - 10, y + L - u * 14); c.lineTo(x + 10, y + L - u * 14); c.fill(); }
  function ciz(dt) {
    const w = stage.clientWidth, h = stage.clientHeight, d = Math.min(devicePixelRatio || 1, 2), W = Math.round(w * d), Hh = Math.round(h * d); if (cv.width !== W || cv.height !== Hh) { cv.width = W; cv.height = Hh; } ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, w, h);
    const B = window.BFY_R3D && BFY_R3D.ready, a = alan(), q = an(), c = ctx, X = x => a.gx + (x - q.x) * a.m, Y = v => a.gy + (v - kh) * a.m; if (!B) yedek(a, q, X, Y); if (durum === 'start') return;
    const gz = gizli('h'); c.textBaseline = 'alphabetic';
    if (!gz) { c.font = '700 13px ' + FONT; c.textAlign = 'left'; for (let v = 0; v <= g.dip; v += 5) { const y = Y(v); if (y < a.ust + 6 || y > a.alt) continue; c.fillStyle = 'rgba(255,255,255,.75)'; c.fillRect(0, y - 1, 12, 2); c.fillText(v ? v + ' m' : 'yüzey', 17, y + 4.5); } }
    if (g.sinir) { const y = Y(g.sinir * 1000 / N.YER / q.rho); if (y < a.alt) { c.strokeStyle = '#ff8d7d'; c.lineWidth = 2; c.setLineDash([10, 8]); c.beginPath(); c.moveTo(62, y); c.lineTo(w, y); c.stroke(); c.setLineDash([]); etiket(w - 8, y + 17, g.sinir + ' kPa sınırı', { sag: true, r: '#ffb3a6', p: 13 }); } }
    if (g.tur === 'dur' && !gz) { const e = g.dur[s.ek.dura.length]; if (e) { const o = e.tol || g.tol, y0 = Y(e.h - o), y1 = Y(e.h + o); c.fillStyle = 'rgba(241,202,117,.13)'; c.fillRect(62, y0, w - 62, y1 - y0); c.strokeStyle = 'rgba(241,202,117,.7)'; c.lineWidth = 1.500; c.setLineDash([8, 7]); for (const y of [y0, y1]) { c.beginPath(); c.moveTo(62, y); c.lineTo(w, y); c.stroke(); } c.setLineDash([]); const y = Y(e.h), ad = e.al ? 'Sandık' : 'Hedef ' + tr(e.h, 0) + ' m'; if (y > a.alt - 10) etiket(w - 10, a.alt - 14, ad + ' ↓', { sag: true }); else if (y < a.ust + 16) etiket(w - 10, a.ust + 16, ad + ' ↑', { sag: true }); else etiket(w - 10, y, ad, { sag: true }); } }
    if (g.tur === 'rota') {
      g.halka.forEach((e, i) => { const x = X(e.x), z = s.ek.gecis[i]; if (x > -40 && x < w + 20 && (z || i >= s.ek.gecis.length)) etiket(x, kis(Y(e.h - e.r) - 18, a.ust + 14, a.alt), z ? z.ok ? '✓' : '✗' : e.h + ' m', { orta: true, r: z ? z.ok ? '#7fe3b4' : '#ff9d8f' : '#f1ca75' }); });
      const e = g.halka[s.ek.gecis.length]; if (e && X(e.x) > w - 6 && durum === 'play') etiket(w - 8, kis(Y(e.h), a.ust + 60, a.alt - 14), e.h + ' m →', { sag: true });
      for (const z of g.su.slice(1)) { const x = X(z[0]); if (x > 0 && x < w - 60) { etiket(kis(x + 6, 0, w - 130), a.alt - 14, z[1] + ' kg/m³', { p: 13, r: '#9fe6ff' }); } }
    }
    /* kuvvet okları: uzunluk kuvvetle orantılı; aradaki fark gözle seçilsin diye ayrıca yazılır */
    if (durum === 'play' || durum === 'end') { const ox = a.gx - (g.yuk ? 1.5 * a.m : 0), oy = Y(q.h), T = kis((a.alt - a.ust) * .2, 34, 92) / 1e5, G = !gizli('G'), F = !gizli('F'), yan = a.dar ? 12 : 16, sol = !!g.yuk; if (F && s.faz !== 'bit') { ok(ox, oy - .95 * a.m, -q.F * T, '#6fe4ff'); etiket(ox + (sol ? -yan : yan), Math.max(a.ust + 14, oy - .95 * a.m - q.F * T * .62), 'Fk ' + kN(q.F), { sag: sol, r: '#9fe6ff', p: 13 }); } if (G && s.faz !== 'bit') { ok(ox, oy + .95 * a.m, q.G * T, '#ff8fa8'); etiket(ox + (sol ? -yan : yan), Math.min(a.alt - 14, oy + .95 * a.m + q.G * T * .62), 'G ' + kN(q.G), { sag: sol, r: '#ffb6c5', p: 13 }); } }
    if (g.tur === 'dur' && s.ek.tut > .1 && durum === 'play') { const e = g.dur[s.ek.dura.length]; if (e) { c.lineWidth = 7; c.strokeStyle = 'rgba(6,18,24,.6)'; const x = a.gx, y = Y(q.h), R = 3.1 * a.m; c.beginPath(); c.arc(x, y, R, 0, 7); c.stroke(); c.strokeStyle = '#7fe3b4'; c.beginPath(); c.arc(x, y, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, s.ek.tut / (e.tut || 3))); c.stroke(); } }
    if (s.faz === 'say') { c.font = '800 ' + (a.dar ? 84 : 110) + 'px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 10; c.strokeStyle = 'rgba(6,18,24,.6)'; const m = String(Math.max(1, Math.ceil(s.say / .8))), x = g.tur === 'rota' ? w * .6 : w * (a.dar ? .8 : .7); c.strokeText(m, x, a.gy); c.fillStyle = '#fff'; c.fillText(m, x, a.gy); c.textBaseline = 'alphabetic'; }
  }
  /* 3B açılmayan cihazda: yandan sade kesit */
  const SURENK = r => r > 1080 ? ['#4d6f8f', '#142338'] : r > 1015 ? ['#2f86ad', '#082338'] : ['#3b9a9a', '#06302f'];
  function yedek(a, q, X, Y) {
    const c = ctx, m = a.m; for (let i = 0; i < g.su.length; i++) { const x0 = i ? X(g.su[i][0]) : -1, x1 = i + 1 < g.su.length ? X(g.su[i + 1][0]) : a.w + 1; if (x1 < 0 || x0 > a.w) continue; const gr = c.createLinearGradient(0, Y(0), 0, Y(g.dip)), R = SURENK(gizli('su') ? 1000 : g.su[i][1]); gr.addColorStop(0, R[0]); gr.addColorStop(1, R[1]); c.fillStyle = gr; c.fillRect(Math.max(-1, x0), 0, Math.min(a.w + 1, x1) - Math.max(-1, x0) + 1, a.h); }
    if (Y(0) > 0) { c.fillStyle = '#cfe6ee'; c.fillRect(0, 0, a.w, Y(0)); } c.fillStyle = '#8d7b58'; c.fillRect(0, Y(g.dip), a.w, a.h); c.lineWidth = 5; if (g.halka) g.halka.forEach((e, i) => { const z = s.ek.gecis[i]; c.strokeStyle = z ? z.ok ? '#7fe3b4' : '#ff8d7d' : '#f1ca75'; c.beginPath(); c.ellipse(X(e.x), Y(e.h), .7 * m, e.r * m, 0, 0, 7); c.stroke(); });
    if (g.yuk) { const y = q.yuk ? Y(q.h + 1.9) : Y(g.dip - .5); c.fillStyle = '#8a5a2b'; c.fillRect(a.gx - .5 * m, y - .4 * m, m, .8 * m); } if (g.tur === 'ayar' && s.faz === 'hazir') { c.strokeStyle = '#e7dcc0'; c.lineWidth = 2; c.beginPath(); c.moveTo(a.gx, Y(q.h) - .9 * m); c.lineTo(a.gx, Y(0)); c.stroke(); }
    c.save(); c.translate(a.gx, Y(q.h)); c.rotate(kis(q.v * .06, -.2, .2)); c.fillStyle = '#f4b31a'; c.beginPath(); c.roundRect(-.35 * m, -1.65 * m, 1.1 * m, 1 * m, 5); c.fill(); c.beginPath(); c.ellipse(0, 0, 2.25 * m, .93 * m, 0, 0, 7); c.fill(); c.fillStyle = '#12303d'; for (const k of [-.8, 0, .8]) { c.beginPath(); c.arc(k * m, -.05 * m, .22 * m, 0, 7); c.fill(); } c.restore();
  }

  /* ---------- döngü ---------- */
  let hata3d = 0, sonG = null;
  function dongu(t) {
    requestAnimationFrame(dongu); const dt = Math.min(.05, (t - son) / 1000 || 0); son = t; try { adim(dt); motorSes(dt); hud(); } catch (e) { console.error(e); }
    const q = an(); if (sonG !== s && Math.abs(kh - q.h) > 6 || sonG === null) kh = q.h; else kh += (q.h - kh) * (1 - Math.exp(-dt * 5)); sonG = s;
    const B = window.BFY_R3D; if (B && B.ready) { try { B.frame(dt || .016); hata3d = 0; } catch (e) { console.error(e); if (++hata3d >= 5) { B.ready = false; const c = $('g3d'); if (c) c.style.display = 'none'; } } } try { ciz(dt); } catch (e) { console.error(e); }
  }
  window.BFY_GAME = { get g() { return g; }, get s() { return s; }, get durum() { return durum; }, get kh() { return kh; }, an, alan, pompaAl, calistir, zaman, on: null };

  /* ---------- düğmeler ve klavye ---------- */
  $('bBasla').onclick = basla; $('bCal').onclick = calistir; $('bGeri').onclick = liste; $('btTekrar').onclick = $('snTekrar').onclick = basla; $('btSonraki').onclick = () => bilgi(N.GOREV[g.id]); $('btMenu').onclick = $('dMenu').onclick = liste;
  $('dSes').onclick = function () { sesli = !sesli; this.setAttribute('aria-pressed', sesli); };
  const yonTus = e => /^(ArrowDown|s|S)$/.test(e.key) ? 1 : /^(ArrowUp|w|W)$/.test(e.key) ? -1 : 0;
  addEventListener('keydown', e => { if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return; if (e.key === 'Escape') oyun.classList.remove('tam'); const y = yonTus(e); if (durum === 'play' && y) { e.preventDefault(); if (!e.repeat) pompaAl(y); return; } if ((e.key === ' ' || e.key === 'Enter') && !/^(BUTTON|A)$/.test(e.target.tagName)) { if (durum === 'play') { e.preventDefault(); if (s.faz === 'hazir') calistir(); } else if (e.key === 'Enter' && !$('ekranBilgi').hidden && !$('menu').hidden) { e.preventDefault(); basla(); } } });
  addEventListener('keyup', e => { const y = yonTus(e); if (y && kol === y) pompaAl(0); });
  const tam = () => !!(document.fullscreenElement || document.webkitFullscreenElement) || oyun.classList.contains('tam');
  $('dTam').onclick = () => { if (tam()) { oyun.classList.remove('tam'); if (document.fullscreenElement) document.exitFullscreen().catch(() => { }); else if (document.webkitFullscreenElement) document.webkitExitFullscreen(); } else { oyun.classList.add('tam'); const f = oyun.requestFullscreen || oyun.webkitRequestFullscreen; if (f) try { const p = f.call(oyun); if (p && p.catch) p.catch(() => { }); } catch (e) { } } };
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) oyun.classList.remove('tam'); });

  /* ---------- bonus soru ---------- */
  const SORU = window.BFY_DENIZ_SORU || []; let sirada = Math.floor(Math.random() * (SORU.length || 1));
  function soru() {
    const q = SORU[sirada++ % SORU.length]; if (!q) return; $('sqSoru').textContent = q.q; $('sqAcik').hidden = true; const kutu = $('sqSik'); kutu.innerHTML = ''; let bitti = false;
    q.opts.map((o, i) => [Math.random(), o, i]).sort((a, b) => a[0] - b[0]).forEach(([, o, i]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'sik'; b.textContent = o; b._d = i === q.a;
      b.onclick = () => { if (bitti) return; bitti = true; [...kutu.children].forEach(x => { x.disabled = true; if (x._d) x.classList.add('dogru'); else if (x === b) x.classList.add('yanlis'); }); if (b._d) { st.total += 150; if (!st.badges.includes('quiz')) st.badges.push('quiz'); kaydet(); nota(660, 0, .2); nota(880, .1, .3); } $('sqAcik').textContent = (b._d ? 'Doğru, +150 puan. ' : 'Doğru cevap: ' + q.opts[q.a] + '. ') + q.exp; $('sqAcik').hidden = false; }; kutu.appendChild(b); });
  }

  /* ---------- skor tablosu ---------- */
  const DB = window.BFY_DB || null, UST = 50000;   // Firestore kuralındaki üst sınırla aynı olmalı
  const esc = x => String(x || '').replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c])), al = k => { for (const o of ['denizalti', 'grafik', 'devre', 'egik', 'roket']) { const v = localStorage.getItem('bfy_' + o + '_' + k); if (v) return v; } return ''; };
  try { $('skAd').value = al('name').slice(0, 20); $('skMail').value = al('mail'); } catch (e) { }
  function tablo() { const l = $('skListe'), yok = () => { l.innerHTML = '<li class="bos">Tablo şu an yüklenemedi.</li>'; }; if (!DB) return yok(); DB.collection('denizalti_skorlar').where('skor', '<=', UST).orderBy('skor', 'desc').limit(10).get().then(q => { const L = []; q.forEach(d => L.push(d.data())); l.innerHTML = L.map((v, i) => '<li><span>' + (i + 1) + '. ' + esc(v.ad) + '</span><b>' + Math.round(+v.skor || 0) + '</b></li>').join('') || '<li class="bos">Henüz skor yok. İlk sen ol.</li>'; }).catch(yok); }
  $('skForm').addEventListener('submit', e => {
    e.preventDefault(); const ad = $('skAd').value.trim().slice(0, 20) || 'Misafir', mail = $('skMail').value.trim().slice(0, 60), d = $('skDurum'); try { localStorage.setItem('bfy_denizalti_name', ad); localStorage.setItem('bfy_denizalti_mail', mail); } catch (x) { }
    if (DENEME) { d.textContent = 'Önizlemede skor gönderilmez.'; return; } $('skGonder').disabled = true;
    if (/.+@.+\..+/.test(mail)) fetch('https://formspree.io/f/xykqweby', { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify({ ad, email: mail, _subject: 'Denizaltı Kaptanı — yeni oyuncu', kaynak: 'Denizalti Oyunu' }) }).catch(() => { });
    if (!DB) { d.textContent = 'Tabloya ulaşılamadı.'; return; } DB.collection('denizalti_skorlar').add({ ad, skor: Math.min(topla(st.puan), UST), ts: firebase.firestore.FieldValue.serverTimestamp() }).then(() => { d.textContent = 'Skorun tabloya yazıldı.'; tablo(); }).catch(() => { d.textContent = 'Skor gönderilemedi, birazdan yeniden dene.'; $('skGonder').disabled = false; });
  });

  /* ---------- skor kartı ---------- */
  const metin = () => 'Denizaltı Kaptanı’nda ' + (g.id ? 'Görev ' + g.id + ': ' + paylas.puan + ' puan, ' + topla(st.yildiz) + '/36 yıldız' : 'günün dalışını yaptım: ' + paylas.puan + ' puan') + '. Sen de dene:';
  function kart() {
    const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; const x = c.getContext('2d'), F = (w, p) => x.font = w + ' ' + p + 'px "Plus Jakarta Sans",Arial,sans-serif', gr = x.createLinearGradient(0, 0, 0, 1920); gr.addColorStop(0, '#0c1f1a'); gr.addColorStop(1, '#173f36'); x.fillStyle = gr; x.fillRect(0, 0, 1080, 1920);
    const g3 = $('g3d'); x.save(); x.beginPath(); x.roundRect(60, 330, 960, 900, 44); x.clip(); try { if (g3 && window.BFY_R3D && BFY_R3D.ready) BFY_R3D.frame(.001); for (const k of window.BFY_R3D && BFY_R3D.ready ? [g3, cv] : [cv]) if (k && k.width) { const o = Math.max(960 / k.width, 900 / k.height), w = 960 / o, h = 900 / o; x.drawImage(k, kis(k.width * alan().gx / alan().w - w / 2, 0, k.width - w), (k.height - h) / 2, w, h, 60, 330, 960, 900); } } catch (e) { } x.restore();
    x.textAlign = 'center'; x.fillStyle = '#f1ca75'; F(800, 44); x.fillText('DENİZALTI KAPTANI', 540, 170); x.fillStyle = '#fff'; F(800, g.ad.length > 16 ? 58 : 72); x.fillText(g.id ? 'Görev ' + g.id + ': ' + g.ad : g.ad, 540, 262, 1000); F(800, 110); x.fillStyle = '#f1ca75'; for (let i = 0; i < 3; i++) { x.globalAlpha = i < s.yildiz ? 1 : .22; x.fillText('★', 420 + i * 120, 1370); } x.globalAlpha = 1; x.fillStyle = '#fff'; F(800, 150); x.fillText(paylas.puan + ' puan', 540, 1540);
    F(600, 42); x.fillStyle = '#cfe0d8'; x.fillText(g.tur === 'rota' ? s.r.gecti + ' / ' + s.r.n + ' halka' : g.tur === 'dur' ? tr(s.r.t) + ' saniyede askıda' : tr(Math.abs(s.r.fark)) + ' m kayma', 540, 1620); F(700, 42); x.fillStyle = '#f1ca75'; x.fillText('benfizikyapamiyorum.com/oyunlar.html', 540, 1780); return c;
  }
  $('snPaylas').onclick = async () => {
    const c = kart(), y = metin() + ' https://benfizikyapamiyorum.com/denizalti-kaptani.html'; if (/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent) && navigator.canShare) { try { const b = await new Promise(r => c.toBlob(r, 'image/png')), f = new File([b], 'denizalti-skor.png', { type: 'image/png' }); if (navigator.canShare({ files: [f] })) await navigator.share({ files: [f], text: y }); else await navigator.share({ text: y }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
    const a = document.createElement('a'); a.href = c.toDataURL('image/png'); a.download = 'denizalti-skor.png'; a.click(); try { await navigator.clipboard.writeText(y); } catch (e) { } $('paylasMenu').hidden = false;
  };
  hazirla(g); liste(); tablo(); requestAnimationFrame(dongu);
})();
