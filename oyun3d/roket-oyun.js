/* BFY · Roket İnişi — oyun akışı, göstergeler, ses, sonuç paneli. Fizik: roket-fizik.js, 3B çizim: roket3d.js */
(function () {
  'use strict';
  const R = window.BFY_ROKET, $ = id => document.getElementById(id);
  const cv = $('game'), ctx = cv.getContext('2d'), stage = $('stage'), oyun = $('oyun');
  const DENEME = /\/onizleme\//.test(location.pathname);   // önizlemede skor ve form gönderilmez
  const tr = (n, d = 1) => (Math.abs(n) < .5 * Math.pow(10, -d) ? 0 : n).toFixed(d).replace('.', ',');
  const RENK = { Ay: '#c9ccd4', Titan: '#e0a04f', Mars: '#d9764a', 'Dünya': '#6fae7d', 'Jüpiter': '#d9b27c' };
  const EK = { Ay: 'Ay’a', Titan: 'Titan’a', Mars: 'Mars’a', 'Dünya': 'Dünya’ya', 'Jüpiter': 'Jüpiter’e' };
  const CARPAN = { Ay: 1, Titan: 1.2, Mars: 1.5, 'Dünya': 2.5, 'Jüpiter': 4 };
  const ESKI = { Ay: 0, Mars: 1, 'Dünya': 2, 'Jüpiter': 3, Titan: 4 };   // eski kayıtlardaki gezegen sırası

  /* ---------- kayıt, rütbe, rozet ---------- */
  const RUTBE = [[0, 'Çırak Pilot'], [500, 'Pilot'], [1500, 'Kıdemli Pilot'], [3500, 'Uzman Pilot'], [7000, 'Usta Pilot'], [12000, 'Efsane Pilot']];
  const ROZET = [['ay', '🌙', 'Ay’a İniş'], ['titan', '🟠', 'Titan’a İniş'], ['mars', '🔴', 'Mars’a İniş'], ['dunya', '🌍', 'Dünya’ya İniş'], ['jupiter', '🪐', 'Jüpiter Ustası'],
    ['bullseye', '🎯', 'Tam İsabet'], ['feather', '🪶', 'Tüy Gibi İniş'], ['fuel', '⛽', 'Yakıt Cimrisi'], ['terminal', '🪂', 'Limit Hız Ustası'], ['quiz', '🧠', 'Bilgili Pilot'], ['all', '🏆', 'Gezegen Fatihi'], ['gorevler', '🎓', '12 Görev Tamam']];
  const st = { best: 0, total: 0, badges: [], planets: [], yildiz: {}, deneme: {} };
  try { const s = JSON.parse(localStorage.getItem('bfy_roket_v1')); if (s) for (const k in st) if (s[k]) st[k] = s[k]; } catch (e) { }
  const kaydet = () => { try { localStorage.setItem('bfy_roket_v1', JSON.stringify(st)); } catch (e) { } };
  const rutbe = t => RUTBE.filter(r => t >= r[0]).pop()[1];
  const acik = g => g.id === 1 || st.yildiz[g.id] || st.yildiz[g.id - 1] || (st.deneme[g.id - 1] || 0) >= 3 || st.planets.includes(ESKI[g.gez]);
  const toplamYildiz = () => Object.values(st.yildiz).reduce((a, b) => a + b, 0);
  const yildizlar = (n, cls = '') => '<span class="yz ' + cls + '" aria-label="' + n + ' yıldız">' + [0, 1, 2].map(i => '<i class="' + (i < n ? 'dolu' : '') + '">★</i>').join('') + '</span>';

  /* ---------- durum ---------- */
  let g = R.GOREV.find(x => acik(x) && !st.yildiz[x.id]) || R.GOREV[0];
  let s = R.baslat(g), durum = 'start', bekle = 0, kuvvet = true, sesli = true, son = 0, artik = 0;
  const tus = { up: 0, den: 0, left: 0, right: 0 };
  const olay3d = t => { try { if (window.BFY_GAME.on) window.BFY_GAME.on(t); } catch (e) { console.error(e); } };

  /* ---------- ses ---------- */
  let ac = null, motor = null, yanSes = null, ruzgarSes = null, uyariT = 0;
  function sesKur() {
    if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
    try {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      const b = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = b.getChannelData(0); let k = 0;
      for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; k = (k + .04 * w) / 1.04; d[i] = k * 3 + w * .12; }
      const kanal = (tip, f, q) => { const n = ac.createBufferSource(); n.buffer = b; n.loop = true; const flt = ac.createBiquadFilter(); flt.type = tip; flt.frequency.value = f; flt.Q.value = q || .7; const a = ac.createGain(); a.gain.value = 0; n.connect(flt); flt.connect(a); a.connect(ac.destination); n.start(); return { a: a.gain, f: flt.frequency }; };
      motor = kanal('lowpass', 420); yanSes = kanal('highpass', 2600); ruzgarSes = kanal('bandpass', 520, 1.2);
    } catch (e) { ac = null; }
  }
  const git = (p, v, t = .05) => p.setTargetAtTime(v, ac.currentTime, t);
  function sesKare() {
    if (!ac) return; const o = durum === 'play' && sesli ? 1 : 0;
    git(motor.a, o * s.guc * .5); git(motor.f, 260 + s.guc * 520); git(yanSes.a, o * (s.yon ? .1 : 0), .02); git(ruzgarSes.a, o * Math.min(.16, Math.abs(s.Fd || 0) / 22000 + (g.ruzgar ? .05 : 0)), .3);
  }
  function nota(f, t0, sure, tip = 'sine', v = .14, f2) { if (!ac || !sesli) return; const o = ac.createOscillator(), a = ac.createGain(), t = ac.currentTime + t0; o.type = tip; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + sure); a.gain.setValueAtTime(v, t); a.gain.exponentialRampToValueAtTime(.001, t + sure); o.connect(a); a.connect(ac.destination); o.start(t); o.stop(t + sure + .02); }

  /* ---------- girdi ---------- */
  const TUS = { ArrowUp: 'up', ' ': 'up', w: 'up', W: 'up', ArrowDown: 'den', s: 'den', S: 'den', ArrowLeft: 'left', a: 'left', A: 'left', ArrowRight: 'right', d: 'right', D: 'right' };
  const yazi = e => /INPUT|TEXTAREA|SELECT/.test(e.target.tagName);
  addEventListener('keydown', e => { const k = TUS[e.key]; if (!k || yazi(e) || durum !== 'play' || e.ctrlKey || e.metaKey) return; e.preventDefault(); tus[k] = 1; });
  addEventListener('keyup', e => { const k = TUS[e.key]; if (k) tus[k] = 0; });
  const birak = () => { tus.up = tus.den = tus.left = tus.right = 0; document.querySelectorAll('.tb.bas').forEach(b => b.classList.remove('bas')); };
  addEventListener('blur', birak); document.addEventListener('visibilitychange', () => { if (document.hidden) birak(); });
  [['tUp', 'up'], ['tDen', 'den'], ['tLeft', 'left'], ['tRight', 'right']].forEach(([id, k]) => {
    const el = $(id), ac_ = e => { e.preventDefault(); tus[k] = 1; el.classList.add('bas'); try { el.setPointerCapture(e.pointerId); } catch (x) { } }, kap = () => { tus[k] = 0; el.classList.remove('bas'); };
    el.addEventListener('pointerdown', ac_); ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => el.addEventListener(t, kap)); el.addEventListener('contextmenu', e => e.preventDefault());
  });

  /* ---------- görev listesi ve kısa bilgi ---------- */
  function liste() {
    durum = 'start'; birak(); $('sonuc').hidden = true; $('bitis').hidden = true; oyun.classList.remove('sonuclu');
    $('ozet').innerHTML = '<b>' + toplamYildiz() + '</b> / 36 yıldız<span>' + rutbe(st.total) + '</span>';
    let h = '';
    for (const gez of ['Ay', 'Titan', 'Mars', 'Dünya', 'Jüpiter']) {
      h += '<div class="gz" style="--r:' + RENK[gez] + '"><h3><i></i>' + gez + ' <small>g = ' + tr(R.GEZEGEN[gez].g, 2).replace(/0$/, '') + ' m/s²</small></h3><div class="gl">';
      for (const x of R.GOREV.filter(x => x.gez === gez)) { const a = acik(x); h += '<button type="button" class="gk" data-g="' + x.id + '"' + (a ? '' : ' disabled') + '><span class="no">' + x.id + '</span><b>' + x.ad + '</b>' + (a ? yildizlar(st.yildiz[x.id] || 0) : '<span class="kilit">Kilitli</span>') + '</button>'; }
      h += '</div></div>';
    }
    $('gorevler').innerHTML = h; $('ekranListe').hidden = false; $('ekranBilgi').hidden = true; $('menu').hidden = false; stage.classList.add('menude'); stage.classList.remove('bitti');
  }
  $('gorevler').addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (b) bilgi(R.GOREV[b.dataset.g - 1]); });
  function hazirla(x) { g = x; s = R.baslat(g); olay3d('hazir'); }
  function bilgi(x) {
    hazirla(x); durum = 'start'; $('sonuc').hidden = true; $('bitis').hidden = true; oyun.classList.remove('sonuclu');
    $('bNo').textContent = 'Görev ' + g.id + ' · ' + g.gez; $('bAd').textContent = g.ad; $('bIs').textContent = g.is; $('bFikir').textContent = g.fikir;
    $('bHedef').innerHTML = '<li><i>★</i>Pistin üstüne sağlam in <small>düşey ' + R.GUVENLI_VY + ', yatay ' + R.GUVENLI_VX + ' m/s’nin altında</small></li><li><i>★</i>Yumuşak in <small>düşey hız en çok ' + R.YUMUSAK_VY + ' m/s</small></li><li><i>★</i>Yakıtı idareli kullan <small>en az %' + g.yak + ' kalsın</small></li>';
    $('ekranListe').hidden = true; $('ekranBilgi').hidden = false; $('menu').hidden = false; stage.classList.add('menude'); stage.classList.remove('bitti'); $('menu').scrollTop = 0;
  }
  function basla() {
    sesKur(); hazirla(g); birak(); durum = 'play'; bekle = 1.1; artik = 0; $('menu').hidden = true; stage.classList.remove('menude', 'bitti'); $('sonuc').hidden = true; $('bitis').hidden = true; oyun.classList.remove('sonuclu'); olay3d('reset');
    st.deneme[g.id] = (st.deneme[g.id] || 0) + 1; kaydet(); if (document.activeElement) document.activeElement.blur();
    if (!tam()) { const r = stage.getBoundingClientRect(), u = document.querySelector('.clarity-header'), a = u ? Math.max(0, u.getBoundingClientRect().bottom) : 0; if (r.bottom > innerHeight || r.top < a) scrollTo({ top: scrollY + r.top - (u ? u.offsetHeight : 0) - 10, behavior: 'smooth' }); }
  }

  /* ---------- neden böyle oldu? ---------- */
  function neden(b) {
    const k = s.kayit, bas = [], sf = R.sonFren(g, k), a = [];
    let i = k.length - 1; while (i > 0 && !k[i].on) i--; let j = i; while (j > 0 && k[j - 1].on) j--;
    const sonFren = k[i] && k[i].on ? k[j] : null, kapali = k[k.length - 1].t - (k[i] ? k[i].t : 0) > .35;
    const bitti = k.find(x => x.yakit <= 0);
    if (b.tur === 'alan') return ['İniş alanından çıktın', ['Yatay hızın kendiliğinden azalmaz. Pist yönüne gitmek için bir kez itmen, yaklaşınca da ters yöne itip durman gerekir.']];
    if (b.tur === 'kaza') {
      if (b.vy > R.GUVENLI_VY) {
        bas.push('Çok hızlı indin'); a.push('Yere ' + tr(b.vy) + ' m/s ile değdin. Güvenli sınır ' + R.GUVENLI_VY + ' m/s.');
        if (bitti && bitti.h > 1) a.push('Yakıtın ' + tr(bitti.h, 0) + ' m yükseklikte bitti. Ondan sonra ağırlığı dengeleyecek bir kuvvet kalmadı.');
        else if (sf && sf.h > 1) { a.push('Güvenli inmek için tam itkiyi en geç ' + tr(sf.h, 0) + ' m yükseklikte, hızın ' + tr(sf.v, 0) + ' m/s iken açmalıydın.');
          a.push(!sonFren ? 'Sen motoru hiç açmadın.' : kapali ? 'Sen motoru ' + tr(k[i].h, 0) + ' m yükseklikte kapattın; roket yeniden hızlandı.' : 'Son freni ' + tr(sonFren.h, 0) + ' m yükseklikte başlattın.'); }
      } else { bas.push('Yana kayarken değdin'); a.push('Düşey hızın iyiydi (' + tr(b.vy) + ' m/s) ama yatay hızın ' + tr(b.vx) + ' m/s. Sınır ' + R.GUVENLI_VX + ' m/s.'); }
      if (b.vx > R.GUVENLI_VX && b.vy > R.GUVENLI_VY) a.push('Yatay hızın da fazlaydı: ' + tr(b.vx) + ' m/s.');
      if (b.vx > R.GUVENLI_VX) a.push(s.pistV ? 'Pist hareketli: önemli olan, piste göre hızın.' : 'Yatayda seni durduracak bir kuvvet yok. Pistin üstüne gelmeden ters yöne itmeye başla.');
      return [bas[0], a];
    }
    if (b.tur === 'disari') return ['Sağlam indin ama pistin dışına', ['Pistin merkezinden ' + tr(Math.abs(b.uzak), 0) + ' m ' + (b.uzak > 0 ? 'sağdasın' : 'soldasın') + '. Roket sağlam, görev tamamlanmadı.', 'Önce pistin üstüne hizalan, yatay hızını sıfırla, sonra alçal.']];
    const n = b.yildiz;
    if (n === 3) return ['Kusursuz iniş', ['Yere ' + tr(b.vy) + ' m/s ile değdin, yakıtının %' + tr(b.yuzde, 0) + ' kadarı kaldı.', g.fikir]];
    if (!b.yumusak) a.push('Yere ' + tr(b.vy) + ' m/s ile değdin; yumuşak iniş için en çok ' + R.YUMUSAK_VY + ' m/s gerekiyor. Son metrelerde hızın 2–3 m/s olunca Denge’yi basılı tut: net kuvvet sıfır olur, hızın değişmez.');
    if (!b.tasarruf) { const ust = k.filter(x => x.on && x.h > g.h / 2).length, tum = k.filter(x => x.on).length || 1, p = Math.round(ust / tum * 100);
      a.push('Kalan yakıt %' + tr(b.yuzde, 0) + ', hedef en az %' + g.yak + '. ' + (p >= 25 ? 'Motorun çalışma süresinin %' + p + ' kadarı yolun üst yarısındaydı. Orada düşmene izin ver, freni sona sakla.' : 'Alçakta uzun süre asılı kaldın. Asılı kalmak da yakıt yakar.')); }
    return ['Sağlam indin', a];
  }
  // hız–zaman grafiği: motorun çalıştığı aralıklar boyalı, güvenli sınır ve son fren noktası işaretli
  function grafik() {
    const k = s.kayit, W = 560, H = 270, L = 46, Rr = 14, T = 18, B = 40, sf = R.sonFren(g, k), tM = k[k.length - 1].t || 1, vM = Math.max(10, ...k.map(x => x.v)) * 1.12, v0 = Math.min(0, ...k.map(x => x.v));
    const X = t => L + t / tM * (W - L - Rr), Y = v => T + (vM - v) / (vM - v0) * (H - T - B);
    let h = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="İniş hızının zamana göre grafiği">', i = 0;
    while (i < k.length) { if (k[i].on) { let j = i; while (j + 1 < k.length && k[j + 1].on) j++; h += '<rect class="mo" x="' + X(k[i].t).toFixed(1) + '" y="' + T + '" width="' + Math.max(2, X(k[j].t) - X(k[i].t)).toFixed(1) + '" height="' + (H - T - B) + '"/>'; i = j + 1; } else i++; }
    const ad = [1, 2, 5, 10, 20, 50].find(d => vM / d <= 5) || 50; for (let v = 0; v <= vM; v += ad) h += '<path class="iz" d="M' + L + ' ' + Y(v).toFixed(1) + 'H' + (W - Rr) + '"/><text x="' + (L - 8) + '" y="' + (Y(v) + 4).toFixed(1) + '" text-anchor="end">' + v + '</text>';
    const td = [1, 2, 5, 10, 20].find(d => tM / d <= 7) || 20; for (let t = 0; t <= tM; t += td) h += '<text x="' + X(t).toFixed(1) + '" y="' + (H - B + 17) + '" text-anchor="middle">' + t + '</text>';
    h += '<rect class="gu" x="' + L + '" y="' + Y(R.GUVENLI_VY).toFixed(1) + '" width="' + (W - L - Rr) + '" height="' + (Y(0) - Y(R.GUVENLI_VY)).toFixed(1) + '"/>';
    h += '<path class="hz" d="M' + k.map(x => X(x.t).toFixed(1) + ' ' + Y(x.v).toFixed(1)).join('L') + '"/>';
    if (s.bitti.tur === 'kaza' && s.bitti.vy > R.GUVENLI_VY && sf && sf.h > 1) { const sag = X(sf.t) < W * .55; h += '<path class="sf" d="M' + X(sf.t).toFixed(1) + ' ' + T + 'V' + (H - B) + '"/><circle class="sfn" r="5" cx="' + X(sf.t).toFixed(1) + '" cy="' + Y(sf.v).toFixed(1) + '"/><text class="sft" x="' + (X(sf.t) + (sag ? 8 : -8)).toFixed(1) + '" y="' + (T + 12) + '" text-anchor="' + (sag ? 'start' : 'end') + '">son fren anı</text>'; }
    return h + '<text x="' + ((L + W - Rr) / 2) + '" y="' + (H - 4) + '" text-anchor="middle" class="ek">zaman (s)</text><text transform="translate(12 ' + ((T + H - B) / 2) + ') rotate(-90)" text-anchor="middle" class="ek">iniş hızı (m/s)</text></svg>';
  }

  /* ---------- bitiş ---------- */
  let paylas = { ok: false, puan: 0, rekor: false };
  function bitir() {
    const b = s.bitti, ok = b.tur === 'inis'; durum = 'end'; birak();
    let puan = 0, yeni = [], rekor = false;
    if (ok) {
      nota(523, 0, .25); nota(659, .12, .25); nota(784, .24, .45); nota(90, 0, .25, 'sine', .3, 45); olay3d('land');
      const m = CARPAN[g.gez], y = Math.round((6 - b.vy) / 6 * 100 + (3 - b.vx) / 3 * 60), i = Math.round(Math.max(0, 1 - Math.abs(b.uzak) / (g.pist.w / 2)) * 80);
      puan = Math.round((100 + y + b.yuzde * 2 + i) * m); rekor = puan > st.best; if (rekor) st.best = puan; st.total += puan;
      st.yildiz[g.id] = Math.max(st.yildiz[g.id] || 0, b.yildiz); const p = ESKI[g.gez]; if (!st.planets.includes(p)) st.planets.push(p);
      const ver = id => { if (!st.badges.includes(id)) { st.badges.push(id); yeni.push(ROZET.find(r => r[0] === id)); } };
      ver({ Ay: 'ay', Titan: 'titan', Mars: 'mars', 'Dünya': 'dunya', 'Jüpiter': 'jupiter' }[g.gez]);
      if (i >= 72) ver('bullseye'); if (b.vy < 1.7) ver('feather'); if (b.yuzde >= g.yak + 12) ver('fuel'); if (g.id === 4 && b.tasarruf) ver('terminal');
      if ([0, 1, 2, 3].every(x => st.planets.includes(x))) ver('all'); if (R.GOREV.every(x => st.yildiz[x.id])) ver('gorevler'); kaydet();
    } else if (b.tur === 'disari') { nota(90, 0, .25, 'sine', .3, 45); nota(330, .1, .3); }
    else { nota(140, 0, .7, 'sawtooth', .22, 34); olay3d('explode'); }
    paylas = { ok, puan, rekor };
    const [bas, acik_] = neden(b), sonraki = R.GOREV[g.id];
    setTimeout(() => {
      if (durum !== 'end') return;
      $('bitis').className = 'bitis ' + (ok ? 'iyi' : 'kotu'); $('btBas').textContent = bas; $('btYildiz').innerHTML = ok ? yildizlar(b.yildiz, 'buyuk') : '';
      const ileri = sonraki && acik(sonraki); $('btSonraki').hidden = !ileri; $('btSonraki').classList.toggle('alt', !ok); $('btTekrar').classList.toggle('alt', ok && ileri); $('bitis').hidden = false; stage.classList.add('bitti');
    }, ok ? 700 : 1300);
    setTimeout(() => {
      if (durum !== 'end') return;
      $('snBas').textContent = bas; $('snAcik').innerHTML = acik_.map(x => '<p>' + x + '</p>').join('');
      $('snPuan').innerHTML = ok ? '<b>+' + puan + '</b> puan' + (rekor ? ' <em>yeni rekor</em>' : '') + '<span>Rekor ' + st.best + ' · Toplam ' + st.total + ' · ' + rutbe(st.total) + '</span>' : '<span>Bu görevde ' + st.deneme[g.id] + '. deneme</span>';
      $('snGrafik').innerHTML = grafik();
      $('snYeni').innerHTML = yeni.length ? 'Yeni rozet: ' + yeni.map(r => r[1] + ' ' + r[2]).join(' · ') : ''; $('snYeni').hidden = !yeni.length;
      $('snRozet').innerHTML = ROZET.map(r => '<span title="' + r[2] + '" class="' + (st.badges.includes(r[0]) ? 'var' : '') + '">' + r[1] + '</span>').join('');
      $('snPaylas').hidden = !ok; $('snSkor').hidden = !ok; $('skDurum').textContent = ''; $('skGonder').disabled = false; soru(); $('snSoru').hidden = !ok; $('paylasMenu').hidden = true;
      $('sonuc').hidden = false; $('sonuc').scrollTop = 0; oyun.classList.add('sonuclu');
    }, ok ? 900 : 1500);
  }

  /* ---------- göstergeler ---------- */
  const yaz = (el, v) => { if (el._v !== v) { el._v = v; el.textContent = v; } }, cls = (el, v) => { if (el._c !== v) { el._c = v; el.className = v; } };
  const H = {}; ['hVy', 'hVx', 'hAlt', 'hFuel', 'hYol', 'hFuelBar', 'hVyK', 'hVxK', 'hAltK', 'serit', 'srRoket', 'srFren', 'ipucu', 'hGorev', 'hGez', 'pistOk'].forEach(i => H[i] = $(i));
  function hud() {
    const v = -s.vy, vx = s.vx - s.pistV, yol = R.frenYolu(g, v, R.kutle(s)), G = R.GEZEGEN[g.gez];
    yaz(H.hGorev, 'Görev ' + g.id); yaz(H.hGez, g.gez + ' · g = ' + tr(G.g, 2).replace(/0$/, ''));
    yaz(H.hVy, (v < -.05 ? '↑ ' : '') + tr(Math.abs(v)) + ' m/s'); cls(H.hVyK, 'g ' + (v <= R.YUMUSAK_VY ? 'iyi' : v <= R.GUVENLI_VY ? 'orta' : 'kotu'));
    yaz(H.hVx, (vx > .05 ? '→ ' : vx < -.05 ? '← ' : '') + tr(Math.abs(vx)) + ' m/s'); cls(H.hVxK, 'g ' + (Math.abs(vx) <= R.GUVENLI_VX ? 'iyi' : 'kotu'));
    yaz(H.hAlt, tr(Math.max(0, s.h), s.h < 20 ? 1 : 0) + ' m'); const gec = v > R.GUVENLI_VY && yol + v * .3 > s.h; cls(H.hAltK, 'g ' + (gec ? 'kotu' : ''));
    yaz(H.hYol, 'durma yolu ' + (yol === Infinity ? '—' : tr(yol, 0) + ' m'));
    const y = s.yakit / g.yakit * 100; yaz(H.hFuel, '%' + tr(y, 0)); H.hFuelBar.style.transform = 'scaleX(' + (y / 100).toFixed(3) + ')'; H.hFuelBar.style.background = y >= g.yak ? '' : '#ff9d6b';
    // yükseklik şeridi: roketin yeri ve altında, durmak için gereken yol
    const tepe = Math.max(g.h * 1.08, s.h * 1.05), yh = Math.max(0, s.h) / tepe * 100, fr = Math.min(yol, s.h) / tepe * 100;
    H.srRoket.style.bottom = yh + '%'; H.srFren.style.bottom = (yh - fr) + '%'; H.srFren.style.height = fr + '%'; H.srFren.classList.toggle('gec', gec);
    // ipucu
    let ip = '';
    if (durum === 'play') {
      if (bekle > 0) ip = 'Hazır ol';
      else if (s.yakit <= 0) ip = 'Yakıt bitti';
      else if (gec && !tus.up) ip = '▲ Tam itki!';
      else if (g.yardim && v > R.GUVENLI_VY && yol * 1.35 + v * .8 > s.h && !tus.up) ip = '▲ Frene başla';
      else if (g.yardim && v > 1 && v <= 3.4 && s.h < 25 && s.h > 1 && !tus.den && !tus.up) ip = 'Denge’yi basılı tut: hızın sabit kalır';
      else if (g.id === 2 && s.vx > 3 && s.x > -14 && !tus.left) ip = '◀ Ters yöne it, yavaşla';
      const t = performance.now(); if (gec && s.h > 2 && t - uyariT > 380) { uyariT = t; nota(880, 0, .12, 'square', .04); }
    }
    yaz(H.ipucu, ip); H.ipucu.hidden = !ip;
  }

  /* ---------- 2B yedek çizim (3B açılmazsa) ---------- */
  function ciz2b() {
    const w = stage.clientWidth, h = stage.clientHeight, d = Math.min(devicePixelRatio || 1, 2); if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
    ctx.setTransform(d, 0, 0, d, 0, 0); const o = Math.min(h / (Math.max(s.h, 30) + 34), w / 130), X = x => w / 2 + (x - (s.x + s.pistX) / 2) * o, Y = y => h * .88 - y * o;
    const gr = ctx.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#080c1c'); gr.addColorStop(1, '#1d2433'); ctx.fillStyle = gr; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = RENK[g.gez]; ctx.globalAlpha = .55; ctx.fillRect(0, Y(0), w, h); ctx.globalAlpha = 1; ctx.fillStyle = '#f2c230'; ctx.fillRect(X(s.pistX - g.pist.w / 2), Y(0) - 3, g.pist.w * o, 6);
    if (durum === 'end' && s.bitti.tur === 'kaza') return;
    ctx.save(); ctx.translate(X(s.x), Y(s.h)); ctx.rotate(s.aci); const b = Math.max(o, 3); ctx.fillStyle = '#ffa04a'; if (s.guc) { ctx.beginPath(); ctx.moveTo(-.7 * b, -b); ctx.lineTo(.7 * b, -b); ctx.lineTo(0, 5 * s.guc * b); ctx.fill(); }
    ctx.fillStyle = '#f4f5f7'; ctx.beginPath(); ctx.moveTo(-1.3 * b, -b); ctx.lineTo(-1.3 * b, -7 * b); ctx.quadraticCurveTo(0, -11.5 * b, 1.3 * b, -7 * b); ctx.lineTo(1.3 * b, -b); ctx.fill(); ctx.restore();
  }

  /* ---------- döngü ---------- */
  let hata3d = 0;
  function dongu(t) {
    requestAnimationFrame(dongu); const dt = Math.min(.05, (t - son) / 1000 || 0); son = t;
    try {
      if (durum === 'play') { if (bekle > 0) bekle -= dt; else { artik += dt; while (artik >= 1 / 120 && !s.bitti) { R.adim(s, g, tus, 1 / 120); artik -= 1 / 120; } if (s.bitti) bitir(); } }
      hud(); sesKare();
    } catch (e) { console.error(e); }
    const D = window.BFY_R3D;
    if (D && D.ready) { try { D.frame(dt || .016); hata3d = 0; } catch (e) { console.error(e); if (++hata3d >= 5) { D.ready = false; cv.style.visibility = 'visible'; const c = $('g3d'); if (c) c.style.display = 'none'; } } }
    else ciz2b();
  }
  window.BFY_GAME = { canvas: cv, get s() { return s; }, get g() { return g; }, get durum() { return durum; }, get bekle() { return bekle; }, get kuvvet() { return kuvvet; }, on: null };

  /* ---------- düğmeler ---------- */
  $('bBasla').onclick = basla; $('bGeri').onclick = liste; $('btTekrar').onclick = $('snTekrar').onclick = basla;
  $('btSonraki').onclick = () => bilgi(R.GOREV[g.id]); $('btMenu').onclick = $('dMenu').onclick = liste;
  $('dKuvvet').onclick = function () { kuvvet = !kuvvet; this.setAttribute('aria-pressed', kuvvet); };
  $('dSes').onclick = function () { sesli = !sesli; this.setAttribute('aria-pressed', sesli); };
  // tam ekran, sahneyi sonuç paneliyle birlikte açar
  const tam = () => !!(document.fullscreenElement || document.webkitFullscreenElement) || oyun.classList.contains('tam');
  $('dTam').onclick = () => {
    if (tam()) { oyun.classList.remove('tam'); if (document.fullscreenElement) document.exitFullscreen().catch(() => { }); else if (document.webkitFullscreenElement) document.webkitExitFullscreen(); }
    else { oyun.classList.add('tam'); const f = oyun.requestFullscreen || oyun.webkitRequestFullscreen; if (f) try { const p = f.call(oyun); if (p && p.catch) p.catch(() => { }); } catch (e) { } }
  };
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) oyun.classList.remove('tam'); });
  addEventListener('keydown', e => { if (e.key === 'Escape') oyun.classList.remove('tam'); else if (e.key === 'Enter' && !yazi(e) && e.target.tagName !== 'BUTTON' && e.target.tagName !== 'A') { if (!$('menu').hidden && !$('ekranBilgi').hidden) basla(); else if (!$('bitis').hidden) basla(); } });

  /* ---------- bonus soru ---------- */
  const SORU = window.BFY_ROKET_SORU || []; let sirada = Math.floor(Math.random() * (SORU.length || 1));
  function soru() {
    const q = SORU[sirada++ % SORU.length]; if (!q) return; $('sqSoru').textContent = q.q; $('sqAcik').hidden = true; const kutu = $('sqSik'); kutu.innerHTML = ''; let bitti = false;
    q.opts.map((o, i) => [Math.random(), o, i]).sort((a, b) => a[0] - b[0]).forEach(([, o, i]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'sik'; b.textContent = o; b._d = i === q.a;
      b.onclick = () => { if (bitti) return; bitti = true; [...kutu.children].forEach(x => { x.disabled = true; if (x._d) x.classList.add('dogru'); else if (x === b) x.classList.add('yanlis'); });
        if (b._d) { st.total += 150; if (!st.badges.includes('quiz')) st.badges.push('quiz'); kaydet(); nota(660, 0, .2); nota(880, .1, .3); } $('sqAcik').textContent = (b._d ? 'Doğru, +150 puan. ' : 'Doğru cevap: ' + q.opts[q.a] + '. ') + q.exp; $('sqAcik').hidden = false; }; kutu.appendChild(b); });
  }

  /* ---------- skor tablosu ---------- */
  const DB = window.BFY_DB || null, UST = 2160;   // Firestore kuralındaki üst sınırla aynı olmalı
  const esc = x => String(x || '').replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
  try { $('skAd').value = (localStorage.getItem('bfy_roket_name') || '').slice(0, 20); $('skMail').value = localStorage.getItem('bfy_roket_mail') || ''; } catch (e) { }
  function tablo() {
    const l = $('skListe'); if (!DB) { l.innerHTML = '<li class="bos">Tablo şu an yüklenemedi.</li>'; return; }
    DB.collection('roket_skorlar').where('skor', '<=', UST).orderBy('skor', 'desc').limit(10).get().then(q => { let h = '', i = 0; q.forEach(d => { const v = d.data(); i++; h += '<li><span>' + i + '. ' + esc(v.ad) + '</span><b>' + Math.round(+v.skor || 0) + '</b></li>'; }); l.innerHTML = h || '<li class="bos">Henüz skor yok. İlk sen ol.</li>'; })
      .catch(() => { l.innerHTML = '<li class="bos">Tablo şu an yüklenemedi.</li>'; });
  }
  $('skForm').addEventListener('submit', e => {
    e.preventDefault(); const ad = $('skAd').value.trim().slice(0, 20) || 'Misafir', mail = $('skMail').value.trim().slice(0, 60), d = $('skDurum');
    try { localStorage.setItem('bfy_roket_name', ad); localStorage.setItem('bfy_roket_mail', mail); } catch (x) { }
    if (DENEME) { d.textContent = 'Önizlemede skor gönderilmez.'; return; } if (!paylas.ok) return;
    $('skGonder').disabled = true;
    if (/.+@.+\..+/.test(mail)) fetch('https://formspree.io/f/xykqweby', { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify({ ad, email: mail, _subject: 'Roket Oyunu — yeni oyuncu', kaynak: 'Roket Oyunu' }) }).catch(() => { });
    if (!DB) { d.textContent = 'Tabloya ulaşılamadı.'; return; }
    DB.collection('roket_skorlar').add({ ad, skor: Math.min(paylas.puan, UST), gezegen: g.gez, ts: firebase.firestore.FieldValue.serverTimestamp() }).then(() => { d.textContent = 'Skorun tabloya yazıldı.'; tablo(); }).catch(() => { d.textContent = 'Skor gönderilemedi, birazdan yeniden dene.'; $('skGonder').disabled = false; });
  });

  /* ---------- skor kartı ---------- */
  const ADRES = 'https://benfizikyapamiyorum.com/roket-oyunu.html';
  const metin = () => 'Roket İnişi’nde ' + EK[g.gez] + ' indim: ' + paylas.puan + ' puan, ' + toplamYildiz() + '/36 yıldız. Sen de dene:';
  function kart() {
    const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; const x = c.getContext('2d'), F = (w, p) => x.font = w + ' ' + p + 'px "Plus Jakarta Sans",Arial,sans-serif';
    const gr = x.createLinearGradient(0, 0, 0, 1920); gr.addColorStop(0, '#0c1f1a'); gr.addColorStop(1, '#173f36'); x.fillStyle = gr; x.fillRect(0, 0, 1080, 1920);
    const g3 = $('g3d'); if (g3 && window.BFY_R3D && BFY_R3D.ready) { try { BFY_R3D.frame(.001); const k = Math.max(960 / g3.width, 900 / g3.height), w = 960 / k, h = 900 / k; x.save(); x.beginPath(); x.roundRect(60, 330, 960, 900, 44); x.clip(); x.drawImage(g3, (g3.width - w) / 2, (g3.height - h) / 2, w, h, 60, 330, 960, 900); x.restore(); } catch (e) { x.restore(); } }
    x.textAlign = 'center'; x.fillStyle = '#f1ca75'; F(800, 44); x.fillText('ROKET İNİŞİ', 540, 170); x.fillStyle = '#fff'; F(800, 72); x.fillText('Görev ' + g.id + ': ' + g.ad, 540, 262);
    F(800, 110); x.fillStyle = '#f1ca75'; x.fillText('★'.repeat(s.bitti.yildiz) + '☆'.repeat(3 - s.bitti.yildiz), 540, 1370); x.fillStyle = '#fff'; F(800, 150); x.fillText(paylas.puan + ' puan', 540, 1540);
    F(600, 42); x.fillStyle = '#cfe0d8'; x.fillText(g.gez + ' · iniş hızı ' + tr(s.bitti.vy) + ' m/s · yakıt %' + tr(s.bitti.yuzde, 0), 540, 1620); F(700, 42); x.fillStyle = '#f1ca75'; x.fillText('benfizikyapamiyorum.com/oyunlar.html', 540, 1780); return c;
  }
  $('snPaylas').onclick = async () => {
    const c = kart(), y = metin() + ' ' + ADRES;
    if (/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent) && navigator.canShare) { try { const b = await new Promise(r => c.toBlob(r, 'image/png')), f = new File([b], 'roket-skor.png', { type: 'image/png' }); if (navigator.canShare({ files: [f] })) await navigator.share({ files: [f], text: y }); else await navigator.share({ text: y }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
    const a = document.createElement('a'); a.href = c.toDataURL('image/png'); a.download = 'roket-skor.png'; a.click(); try { await navigator.clipboard.writeText(y); } catch (e) { } $('paylasMenu').hidden = false;
  };

  liste(); tablo(); requestAnimationFrame(dongu);
})();
