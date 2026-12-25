/* BFY · Grafik Yarışı — oyun akışı, kol, canlı grafikler, ses, sonuç paneli. Fizik: grafik-fizik.js, 3B çizim: grafik3d-v2.js */
(function () {
  'use strict';
  const N = window.BFY_GRAFIK, $ = id => document.getElementById(id), tr = N.tr, DT = N.DT;
  const cv = $('game'), ctx = cv.getContext('2d'), stage = $('stage'), oyun = $('oyun');
  const DENEME = /\/onizleme\//.test(location.pathname);   // önizlemede skor ve form gönderilmez
  const kis = (v, a, b) => Math.max(a, Math.min(b, v)), isa = v => (v > 0 ? '+' : '') + tr(v);
  const GRUP = [['Konum–zaman grafiği', [1, 2, 3]], ['Hız–zaman grafiği', [4, 5, 6, 7]], ['Alan = yol', [8, 9, 10]], ['Usta grafikler', [11, 12]]];

  /* ---------- kayıt, rütbe, rozet (eski oyunun kaydı sürer) ---------- */
  const RUTBE = [[0, 'Acemi Sürücü'], [1000, 'Sürücü'], [3000, 'Pilot'], [7000, 'Yarış Pilotu'], [13000, 'Efsane Pilot']];
  const ROZET = [['ilk', '🏁', 'İlk Sürüş'], ['tahmin', '🔮', 'Doğru Tahmin'], ['perfectA', '🅰️', '%90 İsabet'], ['perfectS', '🏆', '%98 İsabet'], ['s3', '🔗', 'Üst Üste 3 Görev'], ['s5', '⚡', 'Üst Üste 5 Görev'], ['geri', '↩️', 'Geri Vites'], ['alan', '📐', 'Alan Ustası'], ['quiz', '🧠', 'Grafik Uzmanı'], ['r5', '🏅', '5 Görev Tamam'], ['r10', '👑', '10 Görev Tamam'], ['gorevler', '🎓', '12 Görev Tamam']];
  const st = { best: 0, total: 0, badges: [], yildiz: {}, deneme: {}, puan: {}, seri: 0, gun: null, gunSeri: 0 };
  try { const s = JSON.parse(localStorage.getItem('bfy_grafik_v1')); if (s) for (const k in st) if (s[k]) st[k] = s[k]; } catch (e) { }
  const kaydet = () => { try { localStorage.setItem('bfy_grafik_v1', JSON.stringify(st)); } catch (e) { } };
  const rutbe = t => RUTBE.filter(r => t >= r[0]).pop()[1], topla = o => Object.values(o).reduce((a, b) => a + b, 0);
  const acik = g => g.id === 1 || st.yildiz[g.id] || st.yildiz[g.id - 1] || (st.deneme[g.id - 1] || 0) >= 3;
  const yildizlar = (n, cls = '') => '<span class="yz ' + cls + '" aria-label="' + n + ' yıldız">' + [0, 1, 2].map(i => '<i class="' + (i < n ? 'dolu' : '') + '">★</i>').join('') + '</span>';
  const gunAd = (k = 0) => { const d = new Date(); d.setDate(d.getDate() - k); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

  /* ---------- durum ---------- */
  let g = N.GOREV.find(x => acik(x) && !st.yildiz[x.id]) || N.GOREV[0], durum = 'start', sesli = true, son = 0, balon = '', balonT = 0, balonS = '', Hd = null, s;
  const kur = () => { s = { faz: 'hazir', x: 0, v: g.v0, a: 0, kol: g.mod === 'v' ? g.v0 : 0, art: 0, say: 0, sonra: 0, tahmin: null, iz: { x: [0], v: [g.v0], k: [] }, isabetli: 0, disari: 0, tut: 0, r: null, yildiz: 0 }; Hd = N.hedefEgri(g); };
  kur();
  const zaman = () => (s.iz.x.length - 1) * DT, onde = (t = zaman()) => g.tur === 'yakala' ? g.ara + g.vr * t : null;
  const olay3d = (t, a) => { try { if (window.BFY_GAME.on) window.BFY_GAME.on(t, a); } catch (e) { console.error(e); } };
  /* 3B ve göstergeler için şu anki konum (adımlar arası pürüzsüz) */
  function an() { return { x: s.x + s.v * s.art, v: s.v, a: s.a, onde: g.tur === 'yakala' ? onde() + g.vr * (s.art + s.sonra) : null }; }

  /* ---------- ses ---------- */
  let ac = null, gurultu = null, motor = null, motorO = null;
  function sesKur() {
    if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
    try { ac = new (window.AudioContext || window.webkitAudioContext)(); gurultu = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = gurultu.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const o = ac.createOscillator(), f = ac.createBiquadFilter(), a = ac.createGain(); o.type = 'sawtooth'; o.frequency.value = 48; f.type = 'lowpass'; f.frequency.value = 340; a.gain.value = 0; o.connect(f); f.connect(a); a.connect(ac.destination); o.start(); motor = a.gain; motorO = o.frequency; } catch (e) { ac = null; }
  }
  function patla(f0, f1, sure, v, tip = 'lowpass') { if (!ac || !sesli) return; const n = ac.createBufferSource(), f = ac.createBiquadFilter(), a = ac.createGain(), t = ac.currentTime; n.buffer = gurultu; f.type = tip; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + sure); a.gain.setValueAtTime(v, t); a.gain.exponentialRampToValueAtTime(.001, t + sure); n.connect(f); f.connect(a); a.connect(ac.destination); n.start(t, Math.random() * .3); n.stop(t + sure + .02); }
  function nota(f, t0, sure, tip = 'sine', v = .14, f2) { if (!ac || !sesli) return; const o = ac.createOscillator(), a = ac.createGain(), t = ac.currentTime + t0; o.type = tip; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + sure); a.gain.setValueAtTime(v, t); a.gain.exponentialRampToValueAtTime(.001, t + sure); o.connect(a); a.connect(ac.destination); o.start(t); o.stop(t + sure + .02); }
  function motorSes() { if (!ac) return; const c = durum === 'play' && sesli && (s.faz === 'sur' || s.faz === 'say' || s.faz === 'bit'), t = ac.currentTime; motor.setTargetAtTime(c ? .022 + (s.a > .1 ? .016 : 0) : 0, t, .08); motorO.setTargetAtTime(46 + Math.abs(s.v) * 4.2 + (s.a > .1 ? 14 : 0), t, .07); }

  /* ---------- kol, tahmin ---------- */
  const AD = { '-4': 'sert fren', '-2': 'fren', 0: 'sabit hız', 2: 'gaz', 4: 'tam gaz' }, ADV = { '-10': 'geri', '-5': 'yavaş geri', 0: 'dur', 5: 'yavaş', 10: 'ileri', 15: 'hızlı' };
  function kolKur() { $('kolAd').innerHTML = (g.mod === 'v' ? 'Hız kolu<small>m/s</small>' : 'İvme kolu<small>m/s²</small>'); $('kol').innerHTML = g.kol.map(k => '<button type="button" class="kb" data-k="' + k + '">' + (g.mod === 'v' ? tr(k) : isa(k)) + '<small>' + (g.mod === 'v' ? ADV : g.geri && k < 0 ? { '-4': 'güçlü geri', '-2': 'geri' } : AD)[k] + '</small></button>').join(''); kolGoster(); }
  function kolGoster() { for (const b of $('kol').children) { const x = +b.dataset.k === s.kol; b.classList.toggle('secili', x); b.setAttribute('aria-pressed', x); } }
  function kolAl(k) { if (durum !== 'play' || s.faz === 'bit' || !g.kol.includes(k) || k === s.kol) return; sesKur(); const e = s.kol; s.kol = k; kolGoster(); nota(150 + g.kol.indexOf(k) * 26, 0, .06, 'triangle', .16); if (s.faz === 'sur' && g.mod === 'a' && k === -4 && e > -4 && s.v > 8) patla(1500, 700, .35, .09, 'bandpass'); }
  $('kol').addEventListener('pointerdown', e => { const b = e.target.closest('.kb'); if (b) kolAl(+b.dataset.k); }); $('kol').addEventListener('click', e => { const b = e.target.closest('.kb'); if (b) kolAl(+b.dataset.k); });
  const kaydir = y => kolAl(g.kol[kis(g.kol.indexOf(s.kol) + y, 0, g.kol.length - 1)]);
  const isTanim = () => g.tur === 'iz' ? (g.kor ? 'Göstergeler kapalı. Eğimi oku, köşede kolu değiştir.' : (g.graf === 'x' ? 'Konum' : 'Hız') + ' çizgini sarı bandın içinde tut.') : g.tur === 'dur' ? (g.tabela === 'isik' ? 'Işıktaki' : 'Duraktaki') + ' çizgide dur: ' + g.D + ' m.' : 'Yanına gel ve hızını ' + g.vr + ' m/s’ye eşitle.';
  function tahminYaz() { const T = $('tahmin'); if (s.faz !== 'hazir') { T.style.minHeight = T.offsetHeight + 'px'; $('thSoru').textContent = isTanim(); $('thSec').innerHTML = ''; return; } T.style.minHeight = ''; $('thSoru').textContent = 'Önce tahmin et: ' + g.tah.soru; $('thSec').innerHTML = g.tah.sec.map((x, i) => '<button type="button" class="th' + (s.tahmin === i ? ' secili' : '') + '" data-t="' + i + '" aria-pressed="' + (s.tahmin === i) + '">' + x + '</button>').join(''); }
  $('thSec').addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (!b || durum !== 'play' || s.faz !== 'hazir') return; s.tahmin = s.tahmin === +b.dataset.t ? null : +b.dataset.t; nota(420, 0, .05, 'triangle', .1); tahminYaz(); });
  function dugme() { $('bCal').textContent = s.faz === 'hazir' ? 'Sürüşe başla' : 'Baştan al'; $('bCal').disabled = s.faz === 'bit'; stage.classList.toggle('suruyor', s.faz !== 'hazir'); }
  function calistir() { if (durum !== 'play' || s.faz === 'bit') return; sesKur(); if (s.faz === 'hazir') { s.faz = 'say'; s.say = 2.4; nota(440, 0, .12); if (g.id) { st.deneme[g.id] = (st.deneme[g.id] || 0) + 1; kaydet(); } } else { const t = s.tahmin; kur(); s.tahmin = t; balon = ''; kolGoster(); } tahminYaz(); dugme(); olay3d('gorev'); }
  function soyle(x, t = 1.2, c = '') { balon = x; balonT = t; balonS = c; }

  /* ---------- sürüş ---------- */
  function adim(dt) {
    if (balonT > 0 && (balonT -= dt) <= 0) balon = ''; if (durum === 'end') { s.sonra += dt; return; } if (durum !== 'play') return;
    if (s.faz === 'say') { const e = Math.ceil(s.say / .8); s.say -= dt; const y = Math.ceil(s.say / .8); if (y !== e && y > 0) nota(440, 0, .12); if (s.say <= 0) { s.faz = 'sur'; s.art = 0; nota(880, 0, .25); } return; }
    if (s.faz === 'bit') { s.x += s.v * dt; s.sonra += dt; return; }
    if (s.faz !== 'sur') return;
    s.art += dt; while (s.art >= DT && s.faz === 'sur') { s.art -= DT; tek(); }
  }
  function tek() {
    N.adim(s, s.kol, g); const I = s.iz; I.k.push(s.kol); I.x.push(s.x); I.v.push(s.v); const n = I.x.length - 1, t = n * DT;
    if (g.tur === 'iz') {
      const iyi = N.bandaMi(g, Hd, n, s); if (iyi) { s.isabetli++; s.disari = 0; } else s.disari += DT;
      if (!g.kor && s.disari > .45 && balonT <= 0) { const f = (g.graf === 'x' ? s.x : s.v) - Hd[g.graf][n]; soyle(f > 0 ? 'Çizgin hedefin üstünde' : 'Çizgin hedefin altında', .5, 'kotu'); }
      if (g.ipucu) for (let i = 1; i < g.plan.length; i++) if (Math.abs(t - (g.plan[i][0] - 1.1)) < DT / 2) soyle('Köşe geliyor: kolu ' + (g.mod === 'v' ? tr(g.plan[i][1]) : isa(g.plan[i][1])) + ' yap', 1.3);
      if (n >= Hd.x.length - 1) bitir();
    } else if (g.tur === 'dur') { if (s.v === 0 && s.x > 4) s.tut += DT; else s.tut = 0; if (s.tut > .3 || t >= g.T - 1e-6 || s.x > g.D + 25) bitir(); }
    else { const r = N.degerlendir(g, I); s.tut = r.ok ? s.tut + DT : 0; if (s.tut >= .5 || t >= g.T - 1e-6) bitir(); }
  }

  /* ---------- görev listesi ve kısa bilgi ---------- */
  function kapat() { $('sonuc').hidden = true; $('bitis').hidden = true; oyun.classList.remove('sonuclu'); stage.classList.remove('bitti', 'oynuyor'); balon = ''; }
  function liste() {
    durum = 'start'; kapat(); kur(); $('ozet').innerHTML = '<b>' + topla(st.yildiz) + '</b> / 36 yıldız<span>' + rutbe(st.total) + '</span>'; const bug = st.gun && st.gun.gun === gunAd();
    let h = '<button type="button" class="gk gunluk" data-g="0"><span class="no">★</span><b>Günün grafiği</b><span class="kilit">' + (bug ? 'Bugünkünü sürdün: ' + st.gun.puan + ' puan. ' : 'Herkese aynı grafik, her gün yenisi. ') + (st.gunSeri > 1 && st.gun && (bug || st.gun.gun === gunAd(1)) ? st.gunSeri + ' gündür üst üste sürüyorsun.' : '') + '</span></button>';
    for (const [ad, L] of GRUP) { h += '<div class="gz ust"><h3>' + ad + '</h3><div class="gl">'; for (const id of L) { const x = N.GOREV[id - 1], a = acik(x); h += '<button type="button" class="gk" data-g="' + id + '"' + (a ? '' : ' disabled') + '><span class="no">' + id + '</span><b>' + x.ad + '</b>' + (a ? yildizlar(st.yildiz[id] || 0) : '<span class="kilit">Kilitli</span>') + '</button>'; } h += '</div></div>'; }
    $('gorevler').innerHTML = h; $('ekranListe').hidden = false; $('ekranBilgi').hidden = true; $('menu').hidden = false; $('menu').scrollTop = 0; stage.classList.add('menude');
  }
  $('gorevler').addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (!b) return; const x = +b.dataset.g ? N.GOREV[b.dataset.g - 1] : N.gunluk(gunAd()); if (x) bilgi(x); });
  const adi = () => g.id ? 'Görev ' + g.id : 'Bugün';
  function hazirla(x) { g = x; kur(); kolKur(); tahminYaz(); dugme(); olay3d('gorev'); }
  function bilgi(x) {
    durum = 'start'; hazirla(x); kapat(); $('bNo').textContent = adi() + ' · ' + g.konu; $('bAd').textContent = g.ad; $('bIs').textContent = g.is; $('bFikir').textContent = g.fikir;
    const L = g.tur === 'iz' ? ['Grafiğe en az %70 otur', '%90 isabete ulaş'] : g.tur === 'dur' ? ['Çizgiye en çok ' + tr(g.tol) + ' m kala ya da geçe dur', 'Farkı ' + tr(g.ince) + ' m’nin altına indir'] : ['Yanına gel, hızını eşitle <small>' + g.T + ' saniyen var</small>', g.hizli + ' saniyeden kısa sürede yetiş'];
    $('bHedef').innerHTML = L.concat('Grafik sorusunu önceden doğru bil <small>sürüşten önce seçersin</small>').map(x => '<li><i>★</i>' + x + '</li>').join('');
    $('ekranListe').hidden = true; $('ekranBilgi').hidden = false; $('menu').hidden = false; stage.classList.add('menude'); $('menu').scrollTop = 0;
  }
  function basla() {
    sesKur(); if (innerHeight < 480 && innerWidth > innerHeight && !tam()) $('dTam').click();   // yan tutulan telefonda sayfaya sığmaz
    hazirla(g); kapat(); durum = 'play'; $('menu').hidden = true; stage.classList.remove('menude'); stage.classList.add('oynuyor'); if (document.activeElement) document.activeElement.blur();
    if (!tam()) { const r = stage.getBoundingClientRect(), u = document.querySelector('.clarity-header'), a = u ? Math.max(0, u.getBoundingClientRect().bottom) : 0; if (r.bottom > innerHeight || r.top < a) scrollTo({ top: scrollY + r.top - (u ? u.offsetHeight : 0) - 10, behavior: 'smooth' }); }
  }

  /* ---------- neden böyle oldu? ---------- */
  const sn = t => tr(t) + '. saniye';
  function neden(r, th) {
    const A = [];
    if (g.tur === 'iz') {
      A.push('Sürüşün <b>%' + Math.round(r.isabet * 100) + '</b> kadarında çizgin hedef bandın içindeydi.'); const k = N.kusur(g, s.iz, Hd), b = g.graf === 'x' ? ' m' : ' m/s';
      if (k) { let y = '<b>' + tr(k.t0) + '–' + tr(k.t1) + ' s</b> arasında çizgin hedefin yaklaşık ' + tr(Math.abs(k.fark), 0) + b + (k.fark > 0 ? ' üstünde' : ' altında') + ' kaldı. '; if (k.sen !== null) y += k.dogru === 0 && g.mod === 'v' ? 'Orada çizgi yataydı, araba durmalıydı; kolun ' + tr(k.sen) + ' m/s’deydi.' : 'Orada grafiğin istediği ' + (g.mod === 'v' ? 'hız <b>' + tr(k.dogru) + ' m/s</b>' : 'ivme <b>' + isa(k.dogru) + ' m/s²</b>') + ' idi, kolun ' + (g.mod === 'v' ? tr(k.sen) + ' m/s' : isa(k.sen) + ' m/s²') + ' konumundaydı.'; A.push(y); }
      else if (r.isabet > .97) A.push('Her köşede eğimi doğru okudun.');
      const d = N.gecikme(g, s.iz); if (d !== null && Math.abs(d) >= .25 && !r.ince) A.push(d > 0 ? 'Kolu köşelerden ortalama ' + tr(d) + ' s sonra değiştirdin. Köşe gelmeden sıradaki eğimi hazırla.' : 'Kolu köşelerden ortalama ' + tr(-d) + ' s önce değiştirdin.');
    } else if (g.tur === 'dur') {
      const I = s.iz; let i = I.k.length - 1; while (i > 0 && !(I.k[i] < 0 && I.k[i - 1] >= 0)) i--; const vb = I.v[i], xb = I.x[i];
      A.push(r.ok ? Math.abs(r.fark) < .05 ? '<b>Tam çizgide</b> durdun.' : 'Çizgiye <b>' + tr(Math.abs(r.fark)) + ' m</b> farkla durdun.' : r.durdu ? r.fark > 0 ? 'Çizgiyi <b>' + tr(r.fark) + ' m</b> geçtikten sonra durdun.' : 'Çizgiye <b>' + tr(-r.fark) + ' m</b> kala durdun.' : r.fark > 0 ? 'Çizgiyi ' + tr(r.v) + ' m/s hızla geçtin.' : 'Süre bittiğinde çizgiye ' + tr(-r.fark) + ' m vardı' + (r.v ? ' ve araba hâlâ gidiyordu.' : '.'));
      if (I.k.some(k => k < 0) && vb > 1) A.push('Son frene ' + tr(xb, 0) + '. metrede, ' + tr(vb) + ' m/s hızdayken bastın. −4 m/s² ile durma mesafesi üçgenin alanıdır: ' + tr(vb / 4) + ' · ' + tr(vb) + ' / 2 = ' + tr(vb * vb / 8) + ' m.'); else if (!r.ok) A.push('Durmak için fren gerekir: ivme kolunu eksiye almalısın.');
    } else {
      A.push(r.ok ? 'Öndekine <b>' + tr(r.t) + '. saniyede</b> yetiştin. Hızın ' + tr(r.v) + ' m/s, onunki ' + g.vr + ' m/s.' : 'Süre bittiğinde öndekinin ' + tr(Math.abs(r.fark), 0) + ' m ' + (r.fark > 0 ? 'önündeydin' : 'gerisindeydin') + '. Hızın ' + tr(r.v) + ' m/s, onunki ' + g.vr + ' m/s idi.'); if (!r.ok) A.push(Math.abs(r.fark) <= g.tol ? 'Yan yanaydınız ama hızlar eşit değildi. Yaklaşırken önceden yavaşla.' : r.fark > 0 ? 'Onu geçip gittin. Yanına geldiğin anda hızın 10 m/s olmalıydı: daha erken yavaşla.' : 'Farkı kapatmak için ondan hızlı git, yaklaşınca hızını yeniden 10 m/s’ye indir.');
    }
    A.push((s.tahmin === null ? 'Soru: ' : th ? 'Tahminin doğruydu. ' : 'Tahminin yanlıştı. ') + (s.tahmin === null ? g.tah.soru + ' ' : '') + g.tah.acik); return A;
  }
  /* hedefi (yoksa kendi sürüşünü) parça parça okuyan çizelge */
  function cetvel() {
    let P = []; const E = g.plan ? Hd : s.iz, n = E.x.length - 1; if (g.plan) P = g.plan.map((p, i) => [Math.round(p[0] / DT), i + 1 < g.plan.length ? Math.round(g.plan[i + 1][0] / DT) : n, p[1]]); else for (let i = 0; i < n; i++) { const k = E.v[i + 1] === E.v[i] ? 0 : s.iz.k[i], q = P[P.length - 1]; if (q && q[2] === k) q[1] = i + 1; else P.push([i, i + 1, k]); }
    P = P.filter(p => (p[1] - p[0]) * DT >= .15).slice(0, 9); if (!P.length) return ''; const xg = g.graf === 'x' && g.mod === 'v';
    return '<table class="ct"><tr><th>Aralık</th>' + (xg ? '<th>Konum</th><th>Eğim = hız</th>' : '<th>Hız</th><th>Eğim = ivme</th><th>Alan = yer değiştirme</th>') + '</tr>' + P.map(([a, b, k]) => '<tr><td>' + tr(a * DT) + '–' + tr(b * DT) + ' s</td>' + (xg ? '<td>' + tr(E.x[a], 0) + ' → ' + tr(E.x[b], 0) + ' m</td><td>' + tr(k) + ' m/s</td>' : '<td>' + tr(E.v[a]) + ' → ' + tr(E.v[b]) + ' m/s</td><td>' + tr((E.v[b] - E.v[a]) / (b - a) / DT) + ' m/s²</td><td>' + tr(E.x[b] - E.x[a]) + ' m</td>') + '</tr>').join('') + '</table>';
  }
  const adimBul = (u, m) => [1, 2, 5, 10, 20, 25, 50, 100, 200].find(a => u / a <= m) || 500;
  function sinir(t, tam) { let a = 0, b = 1; const bak = L => { if (L) for (let i = 0; i < L.length; i += 3) { a = Math.min(a, L[i]); b = Math.max(b, L[i]); } }; if (Hd) bak(Hd[t]); if (!Hd || tam || g.graf !== t) bak(s.iz[t]); if (t === 'x') { if (g.D) b = Math.max(b, g.D * 1.12); if (g.tur === 'yakala') b = Math.max(b, onde(g.T)); } else if (!Hd) b = Math.max(b, g.mod === 'a' ? 24 : 16); if (t === 'x' && !g.D) b = Math.max(b, 40); const q = (b - a) * .1; return [a < 0 ? a - q : 0, b + q]; }
  function grafikSvg(t, H) {
    const W = 560, L = 46, R = 10, U = 24, n = Math.max(s.iz.x.length - 1, Hd ? Hd.x.length - 1 : 0), T = n * DT, ivme = q => { const o = []; for (let i = 0; i < q.v.length - 1; i++) o.push((q.v[i + 1] - q.v[i]) / DT); o.push(o[o.length - 1] || 0); return o; }, me = t === 'a' ? ivme(s.iz) : s.iz[t], he = !Hd ? null : t === 'a' ? ivme(Hd) : Hd[t];
    let [lo, hi] = t === 'a' ? [-5, 5] : sinir(t, true); const X = i => L + i * DT / T * (W - L - R), Y = v => U + (hi - v) / (hi - lo) * (H - U - 22), yol = q => { let d = ''; for (let i = 0; i < q.length; i += i + 3 < q.length || i === q.length - 1 ? 3 : q.length - 1 - i) d += (d ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(q[i]).toFixed(1); return d; };
    let h = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + { x: 'Konum–zaman', v: 'Hız–zaman', a: 'İvme–zaman' }[t] + ' grafiği"><text class="bs" x="' + L + '" y="14">' + { x: 'Konum (m)', v: 'Hız (m/s)', a: 'İvme (m/s²)' }[t] + '</text>'; const as = adimBul(hi - lo, 4), ts = adimBul(T, 8);
    for (let v = Math.ceil(lo / as) * as; v <= hi; v += as) h += '<path class="' + (v ? 'iz' : 'ek') + '" d="M' + L + ' ' + Y(v).toFixed(1) + 'H' + (W - R) + '"/><text x="' + (L - 6) + '" y="' + (Y(v) + 4.5).toFixed(1) + '" text-anchor="end">' + tr(v) + '</text>'; for (let q = 0; q <= T + .01; q += ts) h += '<text x="' + X(q / DT).toFixed(1) + '" y="' + (H - 5) + '" text-anchor="middle">' + q + (q + ts > T ? ' s' : '') + '</text>'; h += '<path class="ek" d="M' + L + ' ' + U + 'V' + (H - 22) + '"/>';
    if (g.tur === 'iz' && t === g.graf) { const K = N.kusur(g, s.iz, Hd); if (K) h += '<rect class="ks" x="' + X(K.t0 / DT).toFixed(1) + '" y="' + U + '" width="' + Math.max(2, X(K.t1 / DT) - X(K.t0 / DT)).toFixed(1) + '" height="' + (H - U - 22) + '"/>'; }
    if (t === 'v') h += '<path class="al" d="' + yol(me) + 'L' + X(me.length - 1).toFixed(1) + ' ' + Y(0).toFixed(1) + 'L' + L + ' ' + Y(0).toFixed(1) + 'Z"/>'; if (he) h += '<path class="he" d="' + yol(he) + '"/>'; if (g.tur === 'dur' && t === 'x') h += '<path class="he" d="M' + L + ' ' + Y(g.D).toFixed(1) + 'H' + (W - R) + '"/>'; if (g.tur === 'yakala' && t !== 'a') h += '<path class="he" d="M' + X(0) + ' ' + Y(t === 'x' ? g.ara : g.vr).toFixed(1) + 'L' + X(n).toFixed(1) + ' ' + Y(t === 'x' ? onde(T) : g.vr).toFixed(1) + '"/>';
    return h + '<path class="se" d="' + yol(me) + '"/></svg>';
  }

  /* ---------- bitiş ---------- */
  let paylas = { ok: false, puan: 0 }, yeniRozet = [];
  const ver = id => { if (!st.badges.includes(id)) { st.badges.push(id); yeniRozet.push(ROZET.find(x => x[0] === id)); } };
  function bitir() {
    s.faz = 'bit'; s.art = 0; dugme(); const r = s.r = N.degerlendir(g, s.iz, Hd), ok = r.ok, th = s.tahmin === g.tah.d, n = ok ? 1 + r.ince + th : 0, gun = !g.id, puan = ok ? Math.round((200 + 200 * r.isabet + (th ? 60 : 0)) * (gun ? 1.5 : 1 + g.id * .05)) : 0; let rekor = false, ilkGun = false; s.yildiz = n;
    if (ok) {
      ver('ilk'); if (th) ver('tahmin'); st.seri = (st.seri || 0) + 1; if (st.seri >= 3) ver('s3'); if (st.seri >= 5) ver('s5'); if (g.tur === 'iz' && r.isabet >= .9) ver('perfectA'); if (g.tur === 'iz' && r.isabet >= .98) ver('perfectS'); if (g.geri) ver('geri'); if (g.tur === 'dur' && r.ince) ver('alan');
      if (gun) { if (!st.gun || st.gun.gun !== g.gun) { ilkGun = true; st.gunSeri = st.gun && st.gun.gun === gunAd(1) ? (st.gunSeri || 1) + 1 : 1; st.gun = { gun: g.gun, puan }; } } else { rekor = puan > (st.puan[g.id] || 0); st.puan[g.id] = Math.max(puan, st.puan[g.id] || 0); st.yildiz[g.id] = Math.max(st.yildiz[g.id] || 0, n); const t = N.GOREV.filter(x => st.yildiz[x.id]).length; if (t >= 5) ver('r5'); if (t >= 10) ver('r10'); if (t >= 12) ver('gorevler'); }
      if (!gun || ilkGun) st.total += puan; st.best = Math.max(st.best, topla(st.puan)); [523, 659, 784].forEach((f, i) => nota(f, i * .09, .18));
    } else { st.seri = 0; nota(300, 0, .4, 'triangle', .14, 120); }
    kaydet(); paylas = { ok, puan }; const buS = s, yeni = yeniRozet; yeniRozet = []; const yuz = '%' + Math.round(r.isabet * 100) + ' isabet';
    const bas = g.tur === 'iz' ? ok ? n === 3 ? 'Kusursuz sürüş: ' + yuz : yuz : yuz + ', %70 gerekli' : ok ? n === 3 ? 'Kusursuz sürüş' : g.tur === 'dur' ? 'Çizgide durdun' : 'Öndekine yetiştin' : g.tur === 'dur' ? r.durdu ? r.fark > 0 ? 'Çizgiyi geçtin' : 'Erken durdun' : r.fark > 0 ? 'Çizgiyi geçtin' : 'Süre bitti' : 'Süre bitti'; soyle(bas, 9, ok ? 'iyi' : 'kotu');
    const aciklama = neden(r, th), sonraki = g.id ? N.GOREV[g.id] : null;
    setTimeout(() => {
      if (s !== buS || durum !== 'play') return; durum = 'end'; balon = ''; stage.classList.remove('oynuyor'); stage.classList.add('bitti'); const ileri = sonraki && acik(sonraki);
      $('bitis').className = 'bitis ' + (ok ? 'iyi' : 'kotu'); $('btBas').textContent = bas; $('btYildiz').innerHTML = ok ? yildizlar(n, 'buyuk') : ''; $('btSonraki').hidden = !ileri; $('btSonraki').classList.toggle('alt', !ok); $('btTekrar').classList.toggle('alt', !!(ok && ileri)); $('bitis').hidden = false;
      $('snBas').textContent = bas; $('snAcik').innerHTML = aciklama.map(x => '<p>' + x + '</p>').join('');
      $('snPuan').innerHTML = ok ? '<b>+' + puan + '</b> puan' + (rekor ? ' <em>bu görevde rekorun</em>' : '') + '<span>' + (gun ? ilkGun ? st.gunSeri > 1 ? st.gunSeri + ' gündür üst üste sürüyorsun' : 'Yarın yeni bir grafik var' : 'Bugünün puanı ilk başarındır: ' + st.gun.puan : 'Görev toplamın ' + topla(st.puan) + ' · ' + rutbe(st.total)) + '</span>' : g.id ? '<span>Bu görevde ' + st.deneme[g.id] + '. sürüş</span>' : '';
      $('snGraf').innerHTML = '<p class="lej"><span><i></i>Senin sürüşün</span>' + (g.tur === 'iz' ? '<span class="h"><i></i>Hedef</span>' : g.tur === 'dur' ? '<span class="h"><i></i>Durma çizgisi</span>' : '<span class="h"><i></i>Öndeki araç</span>') + '</p>' + grafikSvg('x', 170) + grafikSvg('v', 170) + (g.mod === 'a' ? grafikSvg('a', 130) : ''); $('snCetvel').innerHTML = '<h3>' + (g.plan ? 'Hedef grafiği parça parça oku' : 'Sürüşünü parça parça oku') + '</h3>' + cetvel(); $('snNot').textContent = g.mod === 'v' ? 'Köşeler hafif yuvarlaktır, çünkü araba hızını bir anda değiştiremez.' : 'Hız çizgisinin altındaki yeşil alan, yer değiştirmeyi verir.';
      $('snYeni').innerHTML = yeni.length ? 'Yeni rozet: ' + yeni.map(x => x[1] + ' ' + x[2]).join(' · ') : ''; $('snYeni').hidden = !yeni.length; $('snRozet').innerHTML = ROZET.map(x => '<span title="' + x[2] + '" class="' + (st.badges.includes(x[0]) ? 'var' : '') + '">' + x[1] + '</span>').join('');
      $('snPaylas').hidden = !ok; $('snSkor').hidden = !ok || gun; $('skBaslik').textContent = 'Görev toplamını tabloya yaz: ' + topla(st.puan); $('skDurum').textContent = ''; $('skGonder').disabled = false; soru(); $('paylasMenu').hidden = true; $('sonuc').hidden = false; $('sonuc').scrollTop = 0; oyun.classList.add('sonuclu');
    }, ok ? 1500 : 1800);
  }

  /* ---------- göstergeler ve canlı grafikler ---------- */
  const yaz = (el, v) => { if (el._v !== v) { el._v = v; el.textContent = v; } }, H = {}; ['h1', 'h2', 'h3', 'h4', 'h4a', 'hGorev', 'hGez', 'ipucu'].forEach(i => H[i] = $(i));
  function hud() {
    const n = s.iz.x.length - 1, t = n * DT, q = s.r ? { x: s.iz.x[n], v: s.iz.v[n], onde: onde() } : an(); yaz(H.hGorev, adi() + ' · ' + g.konu); yaz(H.hGez, g.ad); yaz(H.h1, t.toFixed(1).replace('.', ',') + ' / ' + g.T + ' s'); yaz(H.h2, g.kor && s.faz === 'sur' ? 'kapalı' : tr(q.v, 0) + ' m/s'); yaz(H.h3, g.kor && s.faz === 'sur' ? 'kapalı' : tr(q.x, 0) + ' m');
    if (g.tur === 'iz') { yaz(H.h4a, 'İsabet'); yaz(H.h4, n ? '%' + Math.round(s.isabetli / n * 100) : '–'); } else if (g.tur === 'dur') { yaz(H.h4a, 'Çizgiye'); yaz(H.h4, tr(g.D - q.x, 0) + ' m'); } else { yaz(H.h4a, 'Öndekine'); yaz(H.h4, tr(q.onde - q.x, 0) + ' m'); }
    yaz(H.ipucu, balon); H.ipucu.hidden = !balon; stage.classList.toggle('mesaj', !!balon); H.ipucu.classList.toggle('kotu', balonS === 'kotu'); H.ipucu.classList.toggle('iyi', balonS === 'iyi');
  }
  let tzA = 0; const FONT = '"Plus Jakarta Sans",Arial';
  /* sahnenin düzeni: üstte grafik, ortada yol, altta kol */
  function alan() { const h = stage.clientHeight, z = $('tezgah').offsetHeight; if (z && z !== tzA) { tzA = z; stage.style.setProperty('--tz', z + 'px'); } const dar = innerWidth <= 760, alcak = h < 440, ust = alcak ? 44 : dar ? 66 : 82, alt = h - (tzA || 150) - (alcak ? 8 : dar ? 14 : 20); return { ust, alt, dar, gy: ust + (alt - ust) * (dar ? .56 : .6) }; }
  function levha(t, x, y, w, h, kucuk) {
    const c = ctx, [lo, hi] = sinir(t), L = 40, R = 12, U = stage.clientWidth <= 900 ? 40 : 28, A = 22, X = q => x + L + q / g.T * (w - L - R), Y = v => y + U + (hi - v) / (hi - lo) * (h - U - A), I = s.iz, n = I.x.length - 1;
    c.fillStyle = 'rgba(8,20,18,.8)'; c.strokeStyle = 'rgba(255,255,255,.16)'; c.lineWidth = 1; c.beginPath(); c.roundRect(x, y, w, h, 14); c.fill(); c.stroke();
    c.font = '700 13px ' + FONT; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.fillStyle = '#fff'; c.fillText(t === 'x' ? 'Konum (m)' : 'Hız (m/s)', x + 12, y + (U > 30 ? 24 : 18));
    c.save(); c.beginPath(); c.rect(x + 1, y + 1, w - 2, h - 2); c.clip(); c.font = '600 12px ' + FONT; const as = adimBul(hi - lo, h < 170 ? 3 : 5), ts = adimBul(g.T, w < 330 ? 5 : 8);
    for (let v = Math.ceil(lo / as) * as; v <= hi; v += as) { c.strokeStyle = v ? 'rgba(255,255,255,.1)' : 'rgba(255,255,255,.55)'; c.lineWidth = v ? 1 : 1.5; c.beginPath(); c.moveTo(X(0), Y(v)); c.lineTo(X(g.T), Y(v)); c.stroke(); c.fillStyle = '#b9c7c1'; c.textAlign = 'right'; c.fillText(tr(v), X(0) - 6, Y(v) + 4); }
    c.textAlign = 'center'; for (let q = 0; q <= g.T; q += ts) { c.strokeStyle = 'rgba(255,255,255,.1)'; c.lineWidth = 1; c.beginPath(); c.moveTo(X(q), y + U); c.lineTo(X(q), y + h - A); c.stroke(); c.fillStyle = '#b9c7c1'; c.fillText(q + (q + ts > g.T ? ' s' : ''), Math.min(X(q), x + w - 14), y + h - 6); }
    const hedef = Hd && t === g.graf ? Hd[t] : null, yol = (L, m = 0) => { for (let i = 0; i < L.length; i += 4) c.lineTo(X(i * DT), Y(L[i] + m)); c.lineTo(X((L.length - 1) * DT), Y(L[L.length - 1] + m)); }; c.lineJoin = 'round'; c.lineCap = 'round';
    if (hedef) { c.save(); c.beginPath(); c.rect(X(0), y + U - 5, X(g.T) - X(0), h - U - A + 5); c.clip(); c.beginPath(); yol(hedef, g.tol); for (let i = hedef.length - 1; i >= 0; i -= 4) c.lineTo(X(i * DT), Y(hedef[i] - g.tol)); c.closePath(); c.fillStyle = 'rgba(241,202,117,.17)'; c.fill(); c.restore(); c.beginPath(); yol(hedef); c.strokeStyle = '#f1ca75'; c.lineWidth = 3; c.stroke(); }
    if (g.tur === 'yakala') { const f = q => t === 'x' ? onde(q) : g.vr; c.beginPath(); c.moveTo(X(0), Y(f(0))); c.lineTo(X(g.T), Y(f(g.T))); c.strokeStyle = '#f1ca75'; c.lineWidth = 3; c.stroke(); c.fillStyle = '#f1ca75'; c.textAlign = 'right'; c.fillText('öndeki araç', X(g.T) - 4, Y(f(g.T)) + (t === 'x' ? 26 : -8)); }
    if (g.tur === 'dur' && t === 'x') { c.beginPath(); c.moveTo(X(0), Y(g.D)); c.lineTo(X(g.T), Y(g.D)); c.strokeStyle = '#f1ca75'; c.lineWidth = 2.500; c.stroke(); c.fillStyle = '#f1ca75'; c.textAlign = 'left'; c.fillText(g.D + ' m: ' + (g.tabela === 'isik' ? 'ışık' : 'durak'), X(0) + 6, Y(g.D) - 6); }
    if (n && !(g.kor && durum !== 'end')) {
      const P = I[t]; if (t === 'v') { c.beginPath(); c.moveTo(X(0), Y(0)); yol(P); c.lineTo(X(n * DT), Y(0)); c.closePath(); c.fillStyle = 'rgba(127,227,180,.2)'; c.fill(); if (!kucuk && !g.geri && X(n * DT) - X(0) > 150 && Y(0) - Y(P[n >> 1]) > 30) { c.fillStyle = '#d5f5e6'; c.font = '700 14px ' + FONT; c.textAlign = 'center'; c.fillText('alan = ' + tr(s.iz.x[n], 0) + ' m', (X(0) + X(n * DT)) / 2, Y(0) - 10); } }
      c.beginPath(); yol(P); c.strokeStyle = '#7fe3b4'; c.lineWidth = kucuk ? 2.5 : 3.5; c.stroke(); const dis = g.tur === 'iz' && s.disari > 0 && t === g.graf; c.beginPath(); c.arc(X(n * DT), Y(P[n]), kucuk ? 4 : 6.5, 0, 7); c.fillStyle = dis ? '#ff8d7d' : '#fff'; c.fill();
    }
    if (n && g.kor && durum !== 'end') { c.setLineDash([5, 5]); c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(X(n * DT), y + U); c.lineTo(X(n * DT), y + h - A); c.stroke(); c.setLineDash([]); }
    c.restore();
  }
  function ok_(x, y, m, sag) { const c = ctx; c.font = '800 14px ' + FONT; const w = c.measureText(m).width + 24; x = sag ? x - w : x; c.fillStyle = 'rgba(9,16,16,.8)'; c.beginPath(); c.roundRect(x, y - 15, w, 30, 9); c.fill(); c.fillStyle = '#f1ca75'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(m, x + w / 2, y + 1); c.textBaseline = 'alphabetic'; }
  function ciz() {
    const w = stage.clientWidth, h = stage.clientHeight, d = Math.min(devicePixelRatio || 1, 2), W = Math.round(w * d), Hh = Math.round(h * d); if (cv.width !== W || cv.height !== Hh) { cv.width = W; cv.height = Hh; } ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, w, h); if (durum === 'start') return;
    const B = window.BFY_R3D && BFY_R3D.ready, a = alan(), q = an(); if (!B) yedek(w, a, q); const k = a.dar ? 8 : 14, gh = a.gy - a.ust, iki = w >= 820 && !(g.kor && durum !== 'end'), gw = w - 2 * k; levha(g.graf, k, a.ust, iki ? gw * .64 : gw, gh); if (iki) levha(g.graf === 'x' ? 'v' : 'x', k + gw * .64 + 10, a.ust, gw * .36 - 10, gh, true);
    const yy = a.gy + 26; if (s.faz !== 'bit' && durum === 'play') { if (g.tur === 'dur' && g.D - q.x > 9) ok_(w - k, yy, (g.tabela === 'isik' ? 'Işık' : 'Durak') + ' ' + tr(g.D - q.x, 0) + ' m →', true); if (g.tur === 'yakala') { const f = q.onde - q.x; if (f > 9) ok_(w - k, yy, 'Öndeki araç ' + tr(f, 0) + ' m →', true); else if (f < -7) ok_(k, yy, '← Öndeki araç ' + tr(-f, 0) + ' m'); } }
    if (s.faz === 'say') { const c = ctx; c.font = '800 ' + (a.dar ? 84 : 110) + 'px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 10; c.strokeStyle = 'rgba(9,16,16,.6)'; const m = String(Math.max(1, Math.ceil(s.say / .8))); c.strokeText(m, w / 2, a.ust + gh / 2); c.fillStyle = '#fff'; c.fillText(m, w / 2, a.ust + gh / 2); c.textBaseline = 'alphabetic'; }
  }
  /* 3B açılmayan cihazda: yandan sade yol */
  function yedek(w, a, q) {
    const c = ctx, y = a.alt - 34, m = Math.min(26, w / 26), X0 = w * .36, X = v => X0 + (v - q.x) * m; c.fillStyle = '#3a3d41'; c.fillRect(0, y - 6, w, 46); c.fillStyle = '#f2f2f0'; c.font = '700 12px ' + FONT; c.textAlign = 'center'; for (let i = Math.floor((q.x - 30) / 10) * 10; i < q.x + 60; i += 10) { c.fillRect(X(i) - 1.5, y - 20, 3, 14); c.fillText(tr(i) + ' m', X(i), y - 25); }
    if (g.D) { c.fillStyle = '#fff'; c.fillRect(X(g.D) - 3, y - 6, 6, 46); c.fillStyle = g.tabela === 'isik' ? '#e23b2e' : '#2f6fb8'; c.beginPath(); c.arc(X(g.D), y - 44, 10, 0, 7); c.fill(); }
    const araba = (x, yy, r) => { c.fillStyle = r; c.beginPath(); c.roundRect(x - 2.2 * m, yy - .9 * m, 4.4 * m, .75 * m, 6); c.fill(); c.beginPath(); c.roundRect(x - 1.1 * m, yy - 1.45 * m, 2.2 * m, .7 * m, 6); c.fill(); c.fillStyle = '#15181a'; for (const k of [-1.3, 1.3]) { c.beginPath(); c.arc(x + k * m, yy - .15 * m, .36 * m, 0, 7); c.fill(); } }; if (q.onde !== null) araba(X(q.onde), y + 6, '#b8472f'); araba(X0, y + 26, '#1f6b4f');
  }

  /* ---------- döngü ---------- */
  let hata3d = 0;
  function dongu(t) {
    requestAnimationFrame(dongu); const dt = Math.min(.05, (t - son) / 1000 || 0); son = t; try { adim(dt); motorSes(); hud(); } catch (e) { console.error(e); }
    const B = window.BFY_R3D; if (B && B.ready) { try { B.frame(dt || .016); hata3d = 0; } catch (e) { console.error(e); if (++hata3d >= 5) { B.ready = false; const c = $('g3d'); if (c) c.style.display = 'none'; } } } try { ciz(); } catch (e) { console.error(e); }
  }
  window.BFY_GAME = { get g() { return g; }, get s() { return s; }, get durum() { return durum; }, get hedef() { return Hd; }, an, alan, kolAl, calistir, zaman, on: null };

  /* ---------- düğmeler ve klavye ---------- */
  $('bBasla').onclick = basla; $('bCal').onclick = calistir; $('bGeri').onclick = liste; $('btTekrar').onclick = $('snTekrar').onclick = basla; $('btSonraki').onclick = () => bilgi(N.GOREV[g.id]); $('btMenu').onclick = $('dMenu').onclick = liste;
  $('dSes').onclick = function () { sesli = !sesli; this.setAttribute('aria-pressed', sesli); };
  addEventListener('keydown', e => { if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return; if (e.key === 'Escape') oyun.classList.remove('tam'); if (durum === 'play') { if (/^(ArrowRight|ArrowUp|ArrowLeft|ArrowDown)$/.test(e.key)) { e.preventDefault(); if (!e.repeat) kaydir(/Right|Up/.test(e.key) ? 1 : -1); return; } if (/^[1-6]$/.test(e.key) && g.kol[e.key - 1] !== undefined) kolAl(g.kol[e.key - 1]); } if ((e.key === ' ' || e.key === 'Enter') && !/^(BUTTON|A)$/.test(e.target.tagName)) { if (durum === 'play') { e.preventDefault(); if (s.faz === 'hazir') calistir(); } else if (e.key === 'Enter' && !$('ekranBilgi').hidden && !$('menu').hidden) { e.preventDefault(); basla(); } } });
  const tam = () => !!(document.fullscreenElement || document.webkitFullscreenElement) || oyun.classList.contains('tam');
  $('dTam').onclick = () => { if (tam()) { oyun.classList.remove('tam'); if (document.fullscreenElement) document.exitFullscreen().catch(() => { }); else if (document.webkitFullscreenElement) document.webkitExitFullscreen(); } else { oyun.classList.add('tam'); const f = oyun.requestFullscreen || oyun.webkitRequestFullscreen; if (f) try { const p = f.call(oyun); if (p && p.catch) p.catch(() => { }); } catch (e) { } } };
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) oyun.classList.remove('tam'); });

  /* ---------- bonus soru ---------- */
  const SORU = window.BFY_GRAFIK_SORU || []; let sirada = Math.floor(Math.random() * (SORU.length || 1));
  function soru() {
    const q = SORU[sirada++ % SORU.length]; if (!q) return; $('sqSoru').textContent = q.q; $('sqAcik').hidden = true; const kutu = $('sqSik'); kutu.innerHTML = ''; let bitti = false;
    q.opts.map((o, i) => [Math.random(), o, i]).sort((a, b) => a[0] - b[0]).forEach(([, o, i]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'sik'; b.textContent = o; b._d = i === q.a;
      b.onclick = () => { if (bitti) return; bitti = true; [...kutu.children].forEach(x => { x.disabled = true; if (x._d) x.classList.add('dogru'); else if (x === b) x.classList.add('yanlis'); }); if (b._d) { st.total += 150; if (!st.badges.includes('quiz')) st.badges.push('quiz'); kaydet(); nota(660, 0, .2); nota(880, .1, .3); } $('sqAcik').textContent = (b._d ? 'Doğru, +150 puan. ' : 'Doğru cevap: ' + q.opts[q.a] + '. ') + q.exp; $('sqAcik').hidden = false; }; kutu.appendChild(b); });
  }

  /* ---------- skor tablosu ---------- */
  const DB = window.BFY_DB || null, UST = 50000;   // Firestore kuralındaki üst sınırla aynı olmalı
  const esc = x => String(x || '').replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c])), al = k => { for (const o of ['grafik', 'devre', 'egik', 'roket']) { const v = localStorage.getItem('bfy_' + o + '_' + k); if (v) return v; } return ''; };
  try { $('skAd').value = al('name').slice(0, 20); $('skMail').value = al('mail'); } catch (e) { }
  function tablo() { const l = $('skListe'), yok = () => { l.innerHTML = '<li class="bos">Tablo şu an yüklenemedi.</li>'; }; if (!DB) return yok(); DB.collection('grafik_skorlar').where('skor', '<=', UST).orderBy('skor', 'desc').limit(10).get().then(q => { const L = []; q.forEach(d => L.push(d.data())); l.innerHTML = L.map((v, i) => '<li><span>' + (i + 1) + '. ' + esc(v.ad) + '</span><b>' + Math.round(+v.skor || 0) + '</b></li>').join('') || '<li class="bos">Henüz skor yok. İlk sen ol.</li>'; }).catch(yok); }
  $('skForm').addEventListener('submit', e => {
    e.preventDefault(); const ad = $('skAd').value.trim().slice(0, 20) || 'Misafir', mail = $('skMail').value.trim().slice(0, 60), d = $('skDurum'); try { localStorage.setItem('bfy_grafik_name', ad); localStorage.setItem('bfy_grafik_mail', mail); } catch (x) { }
    if (DENEME) { d.textContent = 'Önizlemede skor gönderilmez.'; return; } $('skGonder').disabled = true;
    if (/.+@.+\..+/.test(mail)) fetch('https://formspree.io/f/xykqweby', { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify({ ad, email: mail, _subject: 'Grafik Yarışı — yeni oyuncu', kaynak: 'Grafik Yarisi Oyunu' }) }).catch(() => { });
    if (!DB) { d.textContent = 'Tabloya ulaşılamadı.'; return; } DB.collection('grafik_skorlar').add({ ad, skor: Math.min(topla(st.puan), UST), ts: firebase.firestore.FieldValue.serverTimestamp() }).then(() => { d.textContent = 'Skorun tabloya yazıldı.'; tablo(); }).catch(() => { d.textContent = 'Skor gönderilemedi, birazdan yeniden dene.'; $('skGonder').disabled = false; });
  });

  /* ---------- skor kartı ---------- */
  const metin = () => 'Grafik Yarışı’nda ' + (g.id ? 'Görev ' + g.id + ': ' + paylas.puan + ' puan, ' + topla(st.yildiz) + '/36 yıldız' : 'günün grafiğini sürdüm: ' + paylas.puan + ' puan') + '. Sen de dene:';
  function kart() {
    const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; const x = c.getContext('2d'), F = (w, p) => x.font = w + ' ' + p + 'px "Plus Jakarta Sans",Arial,sans-serif', gr = x.createLinearGradient(0, 0, 0, 1920); gr.addColorStop(0, '#0c1f1a'); gr.addColorStop(1, '#173f36'); x.fillStyle = gr; x.fillRect(0, 0, 1080, 1920);
    const g3 = $('g3d'); x.save(); x.beginPath(); x.roundRect(60, 330, 960, 900, 44); x.clip(); try { if (g3 && window.BFY_R3D && BFY_R3D.ready) BFY_R3D.frame(.001); for (const k of [g3, cv]) if (window.BFY_R3D && BFY_R3D.ready && k && k.width) { const o = Math.max(960 / k.width, 900 / k.height), w = 960 / o, h = 900 / o; x.drawImage(k, (k.width - w) / 2, (k.height - h) / 2, w, h, 60, 330, 960, 900); } } catch (e) { } x.restore();
    x.textAlign = 'center'; x.fillStyle = '#f1ca75'; F(800, 44); x.fillText('GRAFİK YARIŞI', 540, 170); x.fillStyle = '#fff'; F(800, g.ad.length > 16 ? 58 : 72); x.fillText(g.id ? 'Görev ' + g.id + ': ' + g.ad : g.ad, 540, 262, 1000); F(800, 110); x.fillStyle = '#f1ca75'; x.fillText('★'.repeat(s.yildiz) + '☆'.repeat(3 - s.yildiz), 540, 1370); x.fillStyle = '#fff'; F(800, 150); x.fillText(paylas.puan + ' puan', 540, 1540);
    F(600, 42); x.fillStyle = '#cfe0d8'; x.fillText(g.tur === 'iz' ? '%' + Math.round(s.r.isabet * 100) + ' isabet' : g.tur === 'dur' ? 'Çizgiye ' + tr(Math.abs(s.r.fark)) + ' m farkla' : tr(s.r.t) + ' saniyede', 540, 1620); F(700, 42); x.fillStyle = '#f1ca75'; x.fillText('benfizikyapamiyorum.com/oyunlar.html', 540, 1780); return c;
  }
  $('snPaylas').onclick = async () => {
    const c = kart(), y = metin() + ' https://benfizikyapamiyorum.com/grafik-yarisi.html'; if (/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent) && navigator.canShare) { try { const b = await new Promise(r => c.toBlob(r, 'image/png')), f = new File([b], 'grafik-yarisi-skor.png', { type: 'image/png' }); if (navigator.canShare({ files: [f] })) await navigator.share({ files: [f], text: y }); else await navigator.share({ text: y }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
    const a = document.createElement('a'); a.href = c.toDataURL('image/png'); a.download = 'grafik-yarisi-skor.png'; a.click(); try { await navigator.clipboard.writeText(y); } catch (e) { } $('paylasMenu').hidden = false;
  };
  hazirla(g); liste(); tablo(); requestAnimationFrame(dongu);
})();
