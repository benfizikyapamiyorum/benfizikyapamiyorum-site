/* BFY · Devre Ustası — oyun akışı, yerleştirme, göstergeler, ses, sonuç paneli. Fizik: devre-fizik.js, 3B çizim: devre3d-v2.js */
(function () {
  'use strict';
  const N = window.BFY_DEVRE, $ = id => document.getElementById(id), tr = N.tr;
  const cv = $('game'), ctx = cv.getContext('2d'), stage = $('stage'), oyun = $('oyun');
  const DENEME = /\/onizleme\//.test(location.pathname);   // önizlemede skor ve form gönderilmez
  const kis = (v, a, b) => Math.max(a, Math.min(b, v));
  const GRUP = [['Akım, gerilim, direnç', [1, 2, 3]], ['Seri, paralel ve ölçme', [4, 5, 6, 7]], ['Devreyi sen tasarla', [8, 9, 10, 11, 12]]];

  /* ---------- kayıt, rütbe, rozet ---------- */
  const RUTBE = [[0, 'Çırak Teknisyen'], [900, 'Teknisyen'], [2600, 'Devre Ustası'], [6000, 'Baş Mühendis'], [12000, 'Efsane Mühendis']];
  const ROZET = [['ilk', '💡', 'İlk Devre'], ['tahmin', '🔮', 'Doğru Tahmin'], ['combo3', '🔥', 'Üst Üste 3 İlk Deneme'], ['combo5', '⚡', 'Üst Üste 5 İlk Deneme'], ['seri', '🔗', 'Seri Devre Ustası'], ['olcum', '🎛️', 'Ölçüm Uzmanı'], ['noburn', '🛡️', 'Sigortacı'], ['fast', '⏱️', 'Hızlı Çözüm'], ['quiz', '🧠', 'Bilgili Teknisyen'], ['r5', '🏅', '5 Görev Tamam'], ['r10', '👑', '10 Görev Tamam'], ['gorevler', '🎓', '12 Görev Tamam']];
  const st = { best: 0, total: 0, badges: [], yildiz: {}, deneme: {}, puan: {}, seri: 0, gun: null, gunSeri: 0 };
  try { const s = JSON.parse(localStorage.getItem('bfy_devre_v1')); if (s) for (const k in st) if (s[k]) st[k] = s[k]; } catch (e) { }
  const kaydet = () => { try { localStorage.setItem('bfy_devre_v1', JSON.stringify(st)); } catch (e) { } };
  const rutbe = t => RUTBE.filter(r => t >= r[0]).pop()[1], topla = o => Object.values(o).reduce((a, b) => a + b, 0);
  const acik = g => g.id === 1 || st.yildiz[g.id] || st.yildiz[g.id - 1] || (st.deneme[g.id - 1] || 0) >= 3;
  const yildizlar = (n, cls = '') => '<span class="yz ' + cls + '" aria-label="' + n + ' yıldız">' + [0, 1, 2].map(i => '<i class="' + (i < n ? 'dolu' : '') + '">★</i>').join('') + '</span>';
  const gunAd = (k = 0) => { const d = new Date(); d.setDate(d.getDate() - k); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

  /* ---------- durum ---------- */
  let g = N.GOREV.find(x => acik(x) && !st.yildiz[x.id]) || N.GOREV[0], durum = 'start', sesli = true, akimGor = true, son = 0, balon = '', balonT = 0, s;
  const kur = () => { s = { stok: g.stok.map(k => ({ k, yer: -1 })), V: g.V, deneme: 0, sec: null, cal: null, tahmin: null, tah: null, sure: 0, tarih: [], bitti: null }; };
  kur();
  const yer = () => N.TAHTA[g.tahta].yer.map((_, i) => { const p = s.stok.find(x => x.yer === i); return p ? p.k : null; });
  const olay3d = (t, a) => { try { if (window.BFY_GAME.on) window.BFY_GAME.on(t, a); } catch (e) { console.error(e); } };
  // Ekranda görünen anlık durum: anahtar kapanana kadar akım yok, ampul bir an yandıktan sonra kopar
  const BAS = .35, KOP = .95;
  function gorunen() { const c = s.cal; if (!c || c.t < BAS) return null; return c.r.sigorta || (c.r.yanan.length && c.t > KOP) ? c.r.son : c.r.ilk; }

  /* ---------- ses ---------- */
  let ac = null, gurultu = null, ugultu = null;
  function sesKur() {
    if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
    try { ac = new (window.AudioContext || window.webkitAudioContext)(); gurultu = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = gurultu.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const o = ac.createOscillator(), f = ac.createBiquadFilter(), a = ac.createGain(); o.type = 'sawtooth'; o.frequency.value = 100; f.type = 'lowpass'; f.frequency.value = 260; a.gain.value = 0; o.connect(f); f.connect(a); a.connect(ac.destination); o.start(); ugultu = a.gain; } catch (e) { ac = null; }
  }
  function patla(f0, f1, sure, v, tip = 'lowpass') { if (!ac || !sesli) return; const n = ac.createBufferSource(), f = ac.createBiquadFilter(), a = ac.createGain(), t = ac.currentTime; n.buffer = gurultu; f.type = tip; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + sure); a.gain.setValueAtTime(v, t); a.gain.exponentialRampToValueAtTime(.001, t + sure); n.connect(f); f.connect(a); a.connect(ac.destination); n.start(t, Math.random() * .3); n.stop(t + sure + .02); }
  function nota(f, t0, sure, tip = 'sine', v = .14, f2) { if (!ac || !sesli) return; const o = ac.createOscillator(), a = ac.createGain(), t = ac.currentTime + t0; o.type = tip; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + sure); a.gain.setValueAtTime(v, t); a.gain.exponentialRampToValueAtTime(.001, t + sure); o.connect(a); a.connect(ac.destination); o.start(t); o.stop(t + sure + .02); }
  const tik = () => { patla(3800, 1500, .05, .3, 'bandpass'); nota(170, 0, .05, 'triangle', .12); };

  /* ---------- parça simgeleri ve devre şeması ---------- */
  const RC = ['#1a1a1a', '#7a431f', '#cf2a1e', '#ef7d1a', '#e8c81f', '#2f9a4c', '#2d6fd2', '#8b3fd9', '#8a8a8a', '#f4f4f4'];
  function halka(R) { const m = R >= 10 ? [Math.floor(R / 10), Math.round(R) % 10, RC[0]] : [R, 0, '#c9a04e']; return [RC[m[0]], RC[m[1]], m[2], '#c9a04e']; }   // iki basamak, çarpan, tolerans
  function ikon(k) {
    const p = N.parca(k), T = '<path d="M2 16H62" stroke="#d98a4c" stroke-width="3"/>'; let h = '';
    if (p.tip === 'tel') h = '<path d="M2 16C16 4 24 28 34 16S52 6 62 16" stroke="#d98a4c" stroke-width="4" fill="none" stroke-linecap="round"/>';
    else if (p.tip === 'plastik') h = '<rect x="5" y="11" width="54" height="10" rx="5" fill="#9fc6e8" stroke="#d9ecfb" stroke-width="1.5"/>';
    else if (p.tip === 'ampul') h = T + '<circle cx="32" cy="13" r="10.5" fill="#fff3cf" stroke="#f1ca75" stroke-width="2"/><path d="M28 15l2.500-5 2 5 2.500-5" stroke="#b9791b" stroke-width="1.600" fill="none"/><rect x="27.500" y="22.500" width="9" height="7" rx="1.500" fill="#aeb4bb"/>';
    else if (p.tip === 'direnc') h = T + '<rect x="14" y="8" width="36" height="16" rx="7" fill="#e2cfa6"/>' + halka(p.R).map((c, i) => '<rect x="' + [20, 26, 32, 42][i] + '" y="8" width="3.600" height="16" fill="' + c + '"/>').join('');
    else h = T + '<circle cx="32" cy="16" r="13" fill="#f5f1e6" stroke="#2a2d31" stroke-width="2.500"/><text x="32" y="22" text-anchor="middle" font-size="16" font-weight="800" fill="' + (p.tip === 'voltmetre' ? '#1d5fa8' : '#b3261e') + '">' + { ampermetre: 'A', voltmetre: 'V', kutu: '?' }[p.tip] + '</text>';
    return '<svg viewBox="0 0 64 32" aria-hidden="true">' + h + '</svg>';
  }
  const OL = 62, SX = x => ((x + .75) * OL), SY = y => ((y + .85) * OL);
  // r: çözülmüş devre ya da null (yalnız çizim). gizle: kutunun direncini yazma
  function sema(r, V, etiket, kapali) {
    const el = r ? r.el : N.coz(g, yer(), V).el.map(e => ({ ...e, U: 0, I: 0 })), P = (x, y) => SX(x).toFixed(1) + ' ' + SY(y).toFixed(1); let h = '<svg viewBox="0 0 ' + (9.5 * OL) + ' ' + (6 * OL) + '" role="img" aria-label="Devre şeması">';
    const ana = r && Math.abs(r.I) > 1e-3 ? 'ta' : 'ts', tl = r ? r.tel : N.teller(g.tahta).map(w => ({ w, I: 0 })); for (const t of tl) { if (t.ad) continue; const [a, b, c, d] = t.w; h += '<path class="' + (Math.abs(t.I) > 1e-3 ? 'ta' : 'ts') + '" d="M' + P(a, b) + 'L' + P(c, d) + '"/>'; }
    for (const [a, b] of [N.HAT.arti, N.HAT.eksi].map((q, i) => [q[0], i])) h += '<path class="' + ana + '" d="M' + P(a, N.ANA) + 'L' + P(b ? 4.1 : 3.9, N.ANA) + '"/>'; h += '<path class="uz" d="M' + P(3.9, N.ANA - .42) + 'V' + SY(N.ANA + .42) + '"/><path class="kz" d="M' + P(4.1, N.ANA - .22) + 'V' + SY(N.ANA + .22) + '"/><text x="' + SX(3.62) + '" y="' + SY(N.ANA - .25) + '" text-anchor="middle">+</text><text x="' + SX(4.38) + '" y="' + SY(N.ANA - .25) + '" text-anchor="middle">−</text><text class="gz1" x="' + SX(4) + '" y="' + SY(N.ANA + .78) + '" text-anchor="middle">' + tr(V, 1) + ' V</text>';
    { const [a, b] = N.HAT.sigorta, [c, d] = N.HAT.anahtar; h += '<path class="' + ana + '" d="M' + P(a, b) + 'H' + SX(a + 1.8) + '"/><rect class="ku" x="' + SX(a + .45) + '" y="' + SY(b - .16) + '" width="' + .9 * OL + '" height="' + .32 * OL + '"/><text x="' + SX(a + .9) + '" y="' + SY(b + .5) + '" text-anchor="middle">sigorta ' + tr(g.sigorta || N.SIGORTA, 1) + ' A</text><path class="' + ana + '" d="M' + P(c, d) + 'H' + SX(c + .5) + (kapali === false ? 'L' + P(c + 1.2, d - .5) : 'H' + SX(c + 1.3)) + 'M' + P(c + 1.3, d) + 'H' + SX(c + 1.8) + '"/><circle class="nk" r="4" cx="' + SX(c + .5) + '" cy="' + SY(d) + '"/><circle class="nk" r="4" cx="' + SX(c + 1.3) + '" cy="' + SY(d) + '"/><text x="' + SX(c + .9) + '" y="' + SY(d + .5) + '" text-anchor="middle">anahtar</text>'; }
    for (const e of el) { const x = e.x, y = e.y, p = e.p, X = SX(x + .9), Y = SY(y); if (!p) { h += '<rect class="bos" x="' + SX(x + .1) + '" y="' + SY(y - .26) + '" width="' + 1.6 * OL + '" height="' + .52 * OL + '" rx="8"/><text class="so" x="' + X + '" y="' + (Y + 5) + '" text-anchor="middle">boş</text>'; continue; }
      const yn = r && r.yanan && r.yanan.includes(e.i), cls = Math.abs(e.I) > 1e-3 ? 'ta' : 'ts'; if (p.tip !== 'plastik') h += '<path class="' + cls + '" d="M' + P(x, y) + 'H' + SX(x + 1.8) + '"/>';
      if (p.tip === 'direnc' || p.tip === 'kutu') h += '<rect class="ku" x="' + SX(x + .4) + '" y="' + SY(y - .2) + '" width="' + 1 * OL + '" height="' + .4 * OL + '"/><text x="' + X + '" y="' + (Y + 5) + '" text-anchor="middle">' + (p.tip === 'kutu' && !etiket ? '?' : tr(p.R) + ' Ω') + '</text>';
      else if (p.tip === 'ampul') { const k = kis(e.U / 6, 0, 1.2), c = .27 * OL, q = c * .7; h += '<circle class="am" style="fill:rgb(255,' + Math.round(252 - 30 * k) + ',' + Math.round(245 - 150 * k) + ')" cx="' + X + '" cy="' + Y + '" r="' + c + '"/><path class="kz1" d="M' + (X - q) + ' ' + (Y - q) + 'l' + 2 * q + ' ' + 2 * q + 'M' + (X + q) + ' ' + (Y - q) + 'l' + -2 * q + ' ' + 2 * q + '"/>' + (yn ? '<text class="yn" x="' + X + '" y="' + (Y + 34) + '" text-anchor="middle">yandı</text>' : ''); }
      else if (p.tip === 'ampermetre' || p.tip === 'voltmetre') h += '<circle class="ku" cx="' + X + '" cy="' + Y + '" r="' + .27 * OL + '"/><text class="gz1" x="' + X + '" y="' + (Y + 6) + '" text-anchor="middle">' + (p.tip === 'ampermetre' ? 'A' : 'V') + '</text>';
      else if (p.tip === 'plastik') h += '<rect class="pl" x="' + SX(x + .2) + '" y="' + SY(y - .12) + '" width="' + 1.4 * OL + '" height="' + .24 * OL + '" rx="7"/><text class="so" x="' + X + '" y="' + (Y + 26) + '" text-anchor="middle">plastik</text>';
      if (etiket && p.tip !== 'plastik') h += '<text class="de" x="' + X + '" y="' + SY(y - .36) + '" text-anchor="middle">' + (p.tip === 'tel' ? tr(Math.abs(e.I)) + ' A' : tr(Math.abs(e.U), 2) + ' V · ' + tr(Math.abs(e.I)) + ' A') + '</text>'; }
    return h + '</svg>';
  }

  /* ---------- parça tepsisi ve yuvalar ---------- */
  const duzen = () => durum === 'play' && !s.bitti && !(s.cal && !s.cal.bitti);   // devre çalışırken değişiklik için önce anahtar açılır
  function tepsi() {
    const gr = []; s.stok.forEach((p, i) => { let q = gr.find(x => x.k === p.k); if (!q) gr.push(q = { k: p.k, L: [] }); if (p.yer < 0) q.L.push(i); });
    $('stok').innerHTML = gr.map((q, n) => '<button type="button" class="pk' + (s.sec && s.sec.k === q.k ? ' secili' : '') + '" data-k="' + q.k + '"' + (q.L.length ? '' : ' disabled') + ' aria-pressed="' + !!(s.sec && s.sec.k === q.k) + '" title="' + (n + 1) + '">' + ikon(q.k) + '<span>' + N.parca(q.k).kisa + (q.L.length > 1 ? ' <em>×' + q.L.length + '</em>' : '') + '</span></button>').join('');
    const Y = yer(), sb = g.sabit || {}; [...$('yuvalar').children].forEach((b, i) => { const k = sb[i] || Y[i]; b.className = 'yv' + (k ? ' dolu' : '') + (sb[i] ? ' sabit' : '') + (s.sec && !sb[i] ? ' uygun' : ''); b.disabled = !!sb[i]; b.setAttribute('aria-label', (i + 1) + '. yuva: ' + (k ? N.parca(k).ad : 'boş')); b.querySelector('i').textContent = k ? '' : '+'; });
    tahminYaz(); kumanda();
  }
  function yuvaKur() { $('yuvalar').innerHTML = N.TAHTA[g.tahta].yer.map((_, i) => '<button type="button" class="yv" data-y="' + i + '"><i></i></button>').join(''); $('stok').className = 'stok n' + new Set(g.stok).size; }
  function ac_() { if (!s.cal) return; s.cal = null; balon = ''; patla(2600, 900, .05, .3, 'bandpass'); olay3d('ac'); }
  function degisti() { if (s.cal) ac_(); s.tahmin = null; s.tah = null; tik(); olay3d('degis'); tepsi(); }
  function koy(k, i, eski) {   // k parçasını i yuvasına tak; eski: geldiği yuva
    if (!duzen() || (g.sabit && g.sabit[i])) return; const p = eski != null ? s.stok.find(x => x.yer === eski) : s.stok.find(x => x.k === k && x.yer < 0); if (!p || p.yer === i) return; const o = s.stok.find(x => x.yer === i); if (o) o.yer = eski != null ? eski : -1; p.yer = i; s.sec = null; degisti();
  }
  function cikar(i) { if (!duzen()) return; const p = s.stok.find(x => x.yer === i); if (p) { p.yer = -1; degisti(); } }
  // dokun–dokun ya da sürükle–bırak
  let sur = null; const hayalet = $('hayalet');
  function basla_(e, k, eski, el) { if (!duzen() || e.button > 0) return; sesKur(); sur = { k, eski, el, x: e.clientX, y: e.clientY, id: e.pointerId, git: false }; try { el.setPointerCapture(e.pointerId); } catch (x) { } }
  const yuvaBul = (x, y) => { let en = null, d = 1e9; [...$('yuvalar').children].forEach((b, i) => { if (b.disabled) return; const r = b.getBoundingClientRect(), dx = Math.max(r.left - x, 0, x - r.right), dy = Math.max(r.top - y, 0, y - r.bottom), u = Math.hypot(dx, dy); if (u < d) { d = u; en = i; } }); return d < 34 ? en : null; };
  function yuru(e) { if (!sur || e.pointerId !== sur.id) return; if (!sur.git && Math.hypot(e.clientX - sur.x, e.clientY - sur.y) > 9) { sur.git = true; hayalet.innerHTML = ikon(sur.k); hayalet.hidden = false; stage.classList.add('surukle'); } if (!sur.git) return; e.preventDefault(); const r = oyun.getBoundingClientRect(); hayalet.style.transform = 'translate(' + (e.clientX - r.left - 44) + 'px,' + (e.clientY - r.top - (e.pointerType === 'touch' ? 58 : 24)) + 'px)'; const h = yuvaBul(e.clientX, e.clientY - (e.pointerType === 'touch' ? 30 : 0)); [...$('yuvalar').children].forEach((b, i) => b.classList.toggle('hedef', i === h)); }
  function birak(e, iptal) { if (!sur || e.pointerId !== sur.id) return; const q = sur; sur = null; hayalet.hidden = true; stage.classList.remove('surukle'); [...$('yuvalar').children].forEach(b => b.classList.remove('hedef')); if (iptal || !q.git) return; q.el._sur = performance.now(); const h = yuvaBul(e.clientX, e.clientY - (e.pointerType === 'touch' ? 30 : 0)); if (h != null) koy(q.k, h, q.eski); else if (q.eski != null) cikar(q.eski); }
  for (const kap of [$('stok'), $('yuvalar')]) {
    kap.addEventListener('pointerdown', e => { const b = e.target.closest('button'); if (!b || b.disabled) return; if (kap.id === 'stok') basla_(e, b.dataset.k, null, b); else { const i = +b.dataset.y, k = yer()[i]; if (k && !s.sec) basla_(e, k, i, b); } });
    kap.addEventListener('pointermove', yuru); kap.addEventListener('pointerup', e => birak(e)); kap.addEventListener('pointercancel', e => birak(e, true));
    kap.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.disabled || (e.detail && b._sur && performance.now() - b._sur < 350)) return; sesKur(); if (!duzen()) return; if (kap.id === 'stok') { s.sec = s.sec && s.sec.k === b.dataset.k ? null : { k: b.dataset.k }; nota(520, 0, .05, 'sine', .06); tepsi(); } else { const i = +b.dataset.y; if (s.sec) koy(s.sec.k, i); else if (yer()[i]) cikar(i); else soyle('Önce alttan bir parça seç'); } });
  }
  function soyle(x, t = 2.4) { balon = x; balonT = t; }

  /* ---------- gerilim ayarı, tahmin, anahtar ---------- */
  function gerilim(v) { if (!g.Vs || !duzen()) { $('kV').value = s.V; return; } v = kis(Math.round(v), g.Vs[0], g.Vs[1]); if (v === s.V) return; if (s.cal) ac_(); s.V = v; s.tahmin = s.tah = null; $('kV').value = v; tahminYaz(); kumanda(); }
  $('kV').addEventListener('input', e => gerilim(+e.target.value));
  document.querySelectorAll('[data-v]').forEach(b => { let z = 0; const m = +b.dataset.v, dur = () => { clearTimeout(z); z = 0; }; b.addEventListener('pointerdown', e => { e.preventDefault(); gerilim(s.V + m); const don = () => { gerilim(s.V + m); z = setTimeout(don, 110); }; z = setTimeout(don, 400); }); ['pointerup', 'pointerleave', 'pointercancel', 'blur'].forEach(t => b.addEventListener(t, dur)); b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); gerilim(s.V + m); } }); });
  function tahminYaz() {
    const dolu = yer().some(Boolean); if (dolu && !s.tah) s.tah = N.tahminler(g, yer(), s.V); const t = dolu ? s.tah : null, k = $('tahmin'); k.classList.toggle('yok', !t);
    $('thSoru').textContent = t ? 'Önce tahmin et: ' + t.soru.charAt(0).toLocaleLowerCase('tr') + t.soru.slice(1) : s.stok.length ? 'Parça seç, sonra bir yuvaya dokun. Sürükleyip de bırakabilirsin.' : '';
    $('thSec').innerHTML = t ? t.sec.map(x => '<button type="button" class="th' + (s.tahmin === x.y ? ' secili' : '') + '" data-t="' + x.y + '" aria-pressed="' + (s.tahmin === x.y) + '">' + x.y + '</button>').join('') : '';
  }
  $('thSec').addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (!b || !duzen() || s.cal) return; s.tahmin = s.tahmin === b.dataset.t ? null : b.dataset.t; nota(600, 0, .05, 'sine', .06); tahminYaz(); });
  function kumanda() { const c = s.cal; $('bCal').textContent = c ? (c.bitti ? 'Anahtarı aç' : 'Bekle') : 'Anahtarı kapat'; $('bCal').disabled = durum !== 'play' || !!s.bitti || !!(c && !c.bitti); $('vV').textContent = s.V + ' V'; $('kV').value = s.V; $('sV').hidden = !g.Vs; $('tahmin').classList.toggle('kilitli', !!c); }
  function calistir() {
    if (durum !== 'play' || s.bitti) return; if (s.cal) { if (s.cal.bitti) { ac_(); kumanda(); } return; } sesKur();
    if (!yer().some(Boolean) && !g.sabit) { soyle('Önce yuvalara parça yerleştir'); return; }
    s.sec = null; const Y = yer(), r = N.calistir(g, Y, s.V); r.yer = Y; s.deneme++; s.tarih.push(r); s.cal = { r, t: 0, olay: 0, bitti: false, th: s.tahmin, dogru: s.tahmin != null && s.tah && s.tah.dogru === s.tahmin }; balon = ''; tepsi(); nota(120, .25, .09, 'square', .14); patla(3000, 800, .06, .4, 'bandpass'); olay3d('kapat');
  }
  // kısa mesaj
  function kisa(r) {
    if (r.ok) return 'Devre tamam!'; if (r.sigorta) return r.kisa ? 'Kısa devre! Sigorta attı' : 'Sigorta attı: ' + tr(r.ilk.I) + ' A geçti'; if (r.yanan.length) return 'Ampul yandı: ' + tr(r.ilk.el[r.yanan[0]].U, 1) + ' V aldı';
    if (g.gizle && g.kutu) return r.ilk.el[1].I ? 'Kolların akımı eşit değil' : 'Ölçtün: kutudan ' + tr(r.ilk.I) + ' A geçiyor'; if (r.ilk.I < .001) return 'Akım geçmiyor'; const i = r.tamam.findIndex(x => !x), h = g.hedef[i];
    if (h.I) return 'Akım ' + tr(r.ilk.I) + ' A, ' + tr(h.I) + ' A olmalı'; if (h.bag) return 'Biri sökülünce öteki etkileniyor'; if (g.id === 8) return i ? 'Güç ' + tr(r.V * r.ilk.I || r.ilk.V * r.ilk.I, 0) + ' W, en az 60 W olmalı' : 'Bir kolda akım yok';
    if (g.id === 6 && i) return i === 1 ? 'Ampermetre ampulün akımını ölçmüyor' : 'Voltmetre ampulün gerilimini ölçmüyor'; const a = N.amp(r.ilk), d = a.filter(e => !N.parlak(e)); if (!a.length) return 'Devrede ampul yok'; if (g.id === 11 || g.id === 7) return h.t.replace(/yansın|sönsün/, x => x === 'yansın' ? 'yanmıyor' : 'sönmedi');
    if (d.length) return d[0].U > 6 ? 'Ampul fazla parlak' : d[0].U < .5 ? 'Ampul yanmıyor' : 'Ampul sönük: ' + tr(d[0].U, 1) + ' V aldı'; return 'Bir ampul daha gerekiyor';
  }
  function adim(dt) {
    if (durum !== 'play') return; if (balon && !s.bitti && (balonT -= dt) <= 0) balon = ''; if (!s.bitti) s.sure += dt; const c = s.cal; if (!c || c.bitti) return; const r = c.r; c.t += dt;
    if (c.olay < 1 && c.t >= BAS) { c.olay = 1; if (r.sigorta) { patla(5000, 200, .35, .6); nota(70, 0, .3, 'square', .2, 30); olay3d('sigorta'); } }
    if (c.olay < 2 && c.t >= KOP) { c.olay = 2; if (r.yanan.length && !r.sigorta) { patla(7000, 900, .3, .5, 'highpass'); nota(1400, 0, .12, 'triangle', .1, 300); olay3d('yan', r.yanan); } }
    if (c.olay < 3 && c.t >= 1.25) { c.olay = 3; soyle(kisa(r) + (c.th != null ? c.dogru ? ' · Tahminin doğru' : ' · Tahminin tutmadı' : ''), 5); if (r.ok) { [523, 659, 784, 1046].forEach((f, i) => nota(f, i * .09, .25)); olay3d('tamam'); } else if (!r.sigorta && !r.yanan.length) nota(220, 0, .25, 'triangle', .1, 150); if (r.ok || s.deneme >= g.hak) { s.bitti = r; bitir(); } }
    if (c.t >= (r.sigorta || r.yanan.length ? 2.6 : 1.6)) { c.bitti = true; if ((r.sigorta || r.yanan.length) && !s.bitti) { ac_(); soyle(r.sigorta ? 'Yeni sigorta takıldı, devreyi değiştir' : 'Yeni ampul takıldı, devreyi değiştir', 3); olay3d('degis'); } tepsi(); }
  }

  /* ---------- görev listesi ve kısa bilgi ---------- */
  function kapat() { $('sonuc').hidden = true; $('bitis').hidden = true; oyun.classList.remove('sonuclu'); stage.classList.remove('bitti', 'oynuyor'); balon = ''; }
  function liste() {
    durum = 'start'; kapat(); if (s.cal) s.cal = null; $('ozet').innerHTML = '<b>' + topla(st.yildiz) + '</b> / 36 yıldız<span>' + rutbe(st.total) + '</span>'; const bug = st.gun && st.gun.gun === gunAd();
    let h = '<button type="button" class="gk gunluk" data-g="0"><span class="no">★</span><b>Günün devresi</b><span class="kilit">' + (bug ? 'Bugünkünü çözdün: ' + st.gun.puan + ' puan. ' : 'Herkese aynı devre, her gün yenisi. ') + (st.gunSeri > 1 && st.gun && (bug || st.gun.gun === gunAd(1)) ? st.gunSeri + ' gündür üst üste çözüyorsun.' : '') + '</span></button>';
    for (const [ad, L] of GRUP) { h += '<div class="gz ust"><h3>' + ad + '</h3><div class="gl">'; for (const id of L) { const x = N.GOREV[id - 1], a = acik(x); h += '<button type="button" class="gk" data-g="' + id + '"' + (a ? '' : ' disabled') + '><span class="no">' + id + '</span><b>' + x.ad + '</b>' + (a ? yildizlar(st.yildiz[id] || 0) : '<span class="kilit">Kilitli</span>') + '</button>'; } h += '</div></div>'; }
    $('gorevler').innerHTML = h; $('ekranListe').hidden = false; $('ekranBilgi').hidden = true; $('menu').hidden = false; $('menu').scrollTop = 0; stage.classList.add('menude');
  }
  $('gorevler').addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (!b) return; const x = +b.dataset.g ? N.GOREV[b.dataset.g - 1] : N.gunluk(gunAd()); if (x) bilgi(x); });
  const adi = () => g.id ? 'Görev ' + g.id : 'Bugün', asil = () => g.id ? N.GOREV[g.id - 1] : g;
  function hazirla(x) { g = N.baslat(x); kur(); yuvaKur(); if (g.Vs) { $('kV').min = g.Vs[0]; $('kV').max = g.Vs[1]; } $('hedefler').innerHTML = g.hedef.map(h => '<li>' + h.t + '</li>').join(''); hedefDurum(null); tepsi(); olay3d('gorev'); }
  function hedefDurum(r) { [...$('hedefler').children].forEach((l, i) => { l.className = r ? r.tamam[i] ? 'ok' : 'yok' : ''; }); }
  function bilgi(x) {
    durum = 'start'; hazirla(x); kapat(); $('bNo').textContent = adi() + ' · ' + g.konu; $('bAd').textContent = g.ad; $('bIs').textContent = g.is; $('bFikir').textContent = g.fikir;
    $('bHedef').innerHTML = '<li><i>★</i>Görevi tamamla <small>' + g.hak + ' deneme hakkın var</small></li><li><i>★</i>' + (g.iki === 1 ? 'İlk denemede yap' : 'En çok ' + g.iki + ' denemede yap') + '</li><li><i>★</i>Sonucu önceden tahmin et <small>anahtarı kapatmadan önce seçersin</small></li>';
    $('ekranListe').hidden = true; $('ekranBilgi').hidden = false; $('menu').hidden = false; stage.classList.add('menude'); $('menu').scrollTop = 0;
  }
  function basla() {
    sesKur(); hazirla(asil()); kapat(); durum = 'play'; $('menu').hidden = true; stage.classList.remove('menude'); stage.classList.add('oynuyor'); if (g.id) { st.deneme[g.id] = (st.deneme[g.id] || 0) + 1; kaydet(); } tepsi(); if (document.activeElement) document.activeElement.blur();
    if (!tam()) { const r = stage.getBoundingClientRect(), u = document.querySelector('.clarity-header'), a = u ? Math.max(0, u.getBoundingClientRect().bottom) : 0; if (r.bottom > innerHeight || r.top < a) scrollTo({ top: scrollY + r.top - (u ? u.offsetHeight : 0) - 10, behavior: 'smooth' }); }
  }

  /* ---------- neden böyle oldu? ---------- */
  function neden(r, yz) {
    const a = [], i0 = r.ilk, sin = r.sinir, Rq = r.Req, ampL = N.amp(i0), top = 'Eşdeğer direnç ' + tr(Rq) + ' Ω olduğu için ana koldan ' + tr(s.V, 1) + ' / ' + tr(Rq) + ' = ' + tr(i0.I) + ' A geçti.';
    if (r.ok) {
      a.push(g.kutu ? 'Kutunun direnci ' + tr(i0.el[0].p.R) + ' Ω. Uçlarında 12 V varken içinden ' + tr(i0.el[0].I) + ' A geçiyor: 12 / ' + tr(i0.el[0].I) + ' = ' + tr(i0.el[0].p.R) + ' Ω.' : top); a.push(g.fikir);
      if (!yz.az) a.push('İkinci yıldız için ' + (g.iki === 1 ? 'ilk denemede' : 'en çok ' + g.iki + ' denemede') + ' bitirmelisin; ' + s.deneme + ' deneme kullandın.'); if (!yz.th) a.push(s.cal && s.cal.th != null ? 'Tahminin ' + s.cal.th + ' idi, doğrusu ' + (s.tah && s.tah.dogru) + '. Bir dahaki sefere önce hesapla.' : 'Üçüncü yıldız için anahtarı kapatmadan önce sonucu tahmin et.'); return a;
    }
    if (r.sigorta && r.kisa) a.push('Akım, neredeyse hiç dirençle karşılaşmadan artı uçtan eksi uca gidebildi. Buna kısa devre denir. Akım çok büyüdü ve ' + tr(sin, 1) + ' A’lik sigorta devreyi kesti.'); else if (r.sigorta) a.push('Eşdeğer direnç ' + tr(Rq) + ' Ω’a indi, ana akım ' + tr(i0.I) + ' A’e çıktı. Sigorta ' + tr(sin, 1) + ' A’den fazlasında atar.');
    else if (r.yanan.length) a.push('Yanan ampule ' + tr(i0.el[r.yanan[0]].U, 1) + ' V düştü. Bu ampul 6 V’luktur; fazla gerilimde akım artar, teli aşırı ısınıp kopar.');
    else if (i0.I < .001) { const pl = i0.el.find(e => e.p && e.p.tip === 'plastik'), vm = i0.el.find(e => e.p && e.p.tip === 'voltmetre' && Math.abs(e.U) > 1); a.push(vm ? 'Akımın yolunda voltmetre var. Direnci çok büyük olduğu için akım neredeyse sıfır.' : pl ? 'Plastik yalıtkandır, akımın yolunu kesti.' : 'Devrede boşluk kaldı. Akım boşluktan geçemez.'); }
    else { a.push(g.gizle && g.kutu ? 'Kutudan ' + tr(i0.el[0].I) + ' A, senin kolundan ' + tr(i0.el[1].I) + ' A geçti.' : top); const d = ampL.find(e => !N.parlak(e)); if (d && d.U > .5) a.push('Bir ampul ' + tr(d.U, 1) + ' V aldı; tam parlaklık için 6 V gerekir.'); if (g.bagimsiz && !r.tamam[1] && r.tamam[0]) a.push('Ampuller birbirini etkiliyor: ortak bir parçadan akım alıyorlar. Birini sökünce ötekinin gerilimi değişir.'); }
    a.push('İpucu: ' + g.ipucu); return a;
  }
  function cetvel(r) { const L = r.ilk.el.filter(e => e.p && e.p.tip !== 'tel' && e.p.tip !== 'plastik'); if (!L.length) return ''; const say = {}; return '<table class="ct"><thead><tr><th>Parça</th><th>Gerilim</th><th>Akım</th><th>Güç</th></tr></thead><tbody>' + L.map(e => { const ad = e.p.tip === 'direnc' ? tr(e.p.R) + ' Ω' : e.p.tip === 'kutu' ? 'Kutu (' + tr(e.p.R) + ' Ω)' : e.p.ad + (L.filter(x => x.p.k === e.p.k).length > 1 ? ' ' + (say[e.p.k] = (say[e.p.k] || 0) + 1) : ''); return '<tr><td>' + ad + '</td><td>' + tr(Math.abs(e.U)) + ' V</td><td>' + tr(Math.abs(e.I)) + ' A</td><td>' + tr(e.P) + ' W</td></tr>'; }).join('') + '<tr class="tp"><td>Kaynak</td><td>' + tr(r.ilk.V, 1) + ' V</td><td>' + tr(r.ilk.I) + ' A</td><td>' + tr(r.ilk.V * r.ilk.I) + ' W</td></tr></tbody></table>'; }

  /* ---------- bitiş ---------- */
  let paylas = { ok: false, puan: 0 }, yeniRozet = [];
  const ver = id => { if (!st.badges.includes(id)) { st.badges.push(id); yeniRozet.push(ROZET.find(x => x[0] === id)); } };
  function bitir() {
    const r = s.bitti, ok = r.ok, yz = { az: ok && s.deneme <= g.iki, th: ok && !!s.cal.dogru }, n = ok ? 1 + yz.az + yz.th : 0, gun = !g.id, puan = ok ? Math.round((200 + (g.hak - s.deneme) * 40 + (yz.th ? 60 : 0)) * (gun ? 2 : 1 + g.id * .05)) : 0; let rekor = false, ilkGun = false; s.yildiz = n;
    if (ok) {
      ver('ilk'); if (yz.th) ver('tahmin'); st.seri = s.deneme === 1 ? (st.seri || 0) + 1 : 0; if (st.seri >= 3) ver('combo3'); if (st.seri >= 5) ver('combo5'); if (s.sure < 25 && g.id !== 1) ver('fast'); if (g.id === 4) ver('seri'); if (g.id === 6 || g.id === 10) ver('olcum'); if (g.id === 8 && !s.tarih.some(x => x.sigorta)) ver('noburn');
      if (gun) { if (!st.gun || st.gun.gun !== g.gun) { ilkGun = true; st.gunSeri = st.gun && st.gun.gun === gunAd(1) ? (st.gunSeri || 1) + 1 : 1; st.gun = { gun: g.gun, puan }; } } else { rekor = puan > (st.puan[g.id] || 0); st.puan[g.id] = Math.max(puan, st.puan[g.id] || 0); st.yildiz[g.id] = Math.max(st.yildiz[g.id] || 0, n); const t = N.GOREV.filter(x => st.yildiz[x.id]).length; if (t >= 5) ver('r5'); if (t >= 10) ver('r10'); if (t >= 12) ver('gorevler'); }
      if (!gun || ilkGun) st.total += puan; st.best = Math.max(st.best, topla(st.puan));
    } else st.seri = 0;
    kaydet(); paylas = { ok, puan }; const buS = s, yeni = yeniRozet; yeniRozet = []; const bas = ok ? n === 3 ? 'Kusursuz devre' : 'Devre tamam' : kisa(r), aciklama = neden(r, yz), sonraki = g.id ? N.GOREV[g.id] : null;
    setTimeout(() => {
      if (s !== buS || durum !== 'play') return; durum = 'end'; balon = ''; stage.classList.remove('oynuyor'); stage.classList.add('bitti'); const ileri = sonraki && acik(sonraki);
      $('bitis').className = 'bitis ' + (ok ? 'iyi' : 'kotu'); $('btBas').textContent = bas; $('btYildiz').innerHTML = ok ? yildizlar(n, 'buyuk') : ''; $('btSonraki').hidden = !ileri; $('btSonraki').classList.toggle('alt', !ok); $('btTekrar').classList.toggle('alt', !!(ok && ileri)); $('bitis').hidden = false;
      $('snBas').textContent = bas; $('snAcik').innerHTML = aciklama.map(x => '<p>' + x + '</p>').join('');
      $('snPuan').innerHTML = ok ? '<b>+' + puan + '</b> puan' + (rekor ? ' <em>bu görevde rekorun</em>' : '') + '<span>' + (gun ? ilkGun ? st.gunSeri > 1 ? st.gunSeri + ' gündür üst üste çözüyorsun' : 'Yarın yeni bir devre var' : 'Bugünün puanı ilk çözümündür: ' + st.gun.puan : 'Görev toplamın ' + topla(st.puan) + ' · ' + rutbe(st.total)) + '</span>' : g.id ? '<span>Bu görevde ' + st.deneme[g.id] + '. oyun</span>' : '';
      $('snSema').innerHTML = sema({ ...r.ilk, yanan: r.yanan }, s.V, ok || !g.kutu); $('snCetvel').innerHTML = ok || !g.kutu ? cetvel(r) : ''; $('snNot').textContent = r.sigorta ? 'Değerler, sigorta atmadan önceki andır.' : r.yanan.length ? 'Değerler, ampulün teli kopmadan önceki andır.' : Math.abs(r.ilk.I) < 1e-3 ? 'Devreden akım geçmiyor.' : 'Koyu yeşil yollardan akım geçiyor.';
      $('snYeni').innerHTML = yeni.length ? 'Yeni rozet: ' + yeni.map(x => x[1] + ' ' + x[2]).join(' · ') : ''; $('snYeni').hidden = !yeni.length; $('snRozet').innerHTML = ROZET.map(x => '<span title="' + x[2] + '" class="' + (st.badges.includes(x[0]) ? 'var' : '') + '">' + x[1] + '</span>').join('');
      $('snPaylas').hidden = !ok; $('snSkor').hidden = !ok || gun; $('skBaslik').textContent = 'Görev toplamını tabloya yaz: ' + topla(st.puan); $('skDurum').textContent = ''; $('skGonder').disabled = false; soru(); $('paylasMenu').hidden = true; $('sonuc').hidden = false; $('sonuc').scrollTop = 0; oyun.classList.add('sonuclu');
    }, ok ? 1700 : 1900);
  }

  /* ---------- göstergeler ve sahne üstü çizim ---------- */
  const yaz = (el, v) => { if (el._v !== v) { el._v = v; el.textContent = v; } }, H = {}; ['h1', 'h2', 'h3', 'h4', 'hGorev', 'hGez', 'ipucu'].forEach(i => H[i] = $(i));
  function hud() {
    const q = gorunen(), I = q ? Math.abs(q.I) : 0; yaz(H.hGorev, adi() + ' · ' + g.konu); yaz(H.hGez, g.ad); yaz(H.h1, s.V + ' V'); yaz(H.h2, I > 99 ? 'çok büyük' : tr(I) + ' A'); yaz(H.h3, tr(g.sigorta || N.SIGORTA, 1) + ' A'); yaz(H.h4, Math.max(0, g.hak - s.deneme) + ' / ' + g.hak);
    const c = s.cal, d = c && c.t > 1.25 ? c.r : null; if (hud._d !== d) { hud._d = d; hedefDurum(d); } yaz(H.ipucu, balon); H.ipucu.hidden = !balon; stage.classList.toggle('mesaj', !!balon); H.ipucu.classList.toggle('kotu', !!(d && !d.ok && c.olay >= 3)); }
  const yedek = $('yedek'); let yedekA = '';
  function proj2(x, y) { const w = stage.clientWidth, h = stage.clientHeight, vw = 9.5 * OL, vh = 6 * OL, a = alan(), o = Math.min(w / vw, (h - a.ust - a.alt) / vh); return { x: (w - vw * o) / 2 + SX(x) * o, y: a.ust + (h - a.ust - a.alt - vh * o) / 2 + SY(y) * o, o }; }
  const alan = () => { const h = $('gorevc'), r = stage.getBoundingClientRect(), k = innerWidth <= 760 ? $('dMenu').parentNode : $('tezgah'); return { ust: (h.offsetHeight ? h.getBoundingClientRect().bottom - r.top : 100) + 6, alt: k.offsetHeight ? r.bottom - k.getBoundingClientRect().top + 6 : 150 }; };
  function etiket(x, y, L, renk, bas) { const c = ctx, bk = stage.clientWidth < 620; c.font = '800 ' + (bk ? 12 : 14.5) + 'px "Plus Jakarta Sans",sans-serif'; c.textAlign = 'center'; const w = Math.max(...L.map(t => c.measureText(t).width)) + (bk ? 10 : 16), sh = bk ? 15 : 19, h = L.length * sh + 5, W = stage.clientWidth; x = kis(x, w / 2 + 3, W - w / 2 - 3); c.fillStyle = bas || 'rgba(8,16,15,.82)'; c.beginPath(); c.roundRect(x - w / 2, y - h / 2, w, h, 8); c.fill(); c.fillStyle = renk; L.forEach((t, i) => c.fillText(t, x, y - h / 2 + sh * (i + 1) - (bk ? 2 : 3))); }
  function ciz() {
    const w = stage.clientWidth, h = stage.clientHeight, d = Math.min(devicePixelRatio || 1, 2); if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); } ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, w, h);
    const B = window.BFY_R3D, uc = B && B.ready, P = uc ? B.proj : (x, y) => proj2(x, y), q = gorunen(); yedek.hidden = uc; if (!uc) { const a = JSON.stringify([yer(), s.V, !!q, g.id, w, h, alan()]); if (a !== yedekA) { yedekA = a; const o = proj2(-.75, -.85); yedek.innerHTML = sema(q, s.V, false, !!q); yedek.style.cssText = 'left:' + o.x + 'px;top:' + o.y + 'px;width:' + 9.5 * OL * o.o + 'px'; } }
    if (durum === 'start') return; { const tz = $('tezgah').offsetHeight; if (tz && ciz._tz !== tz) { ciz._tz = tz; stage.style.setProperty('--tz', tz + 'px'); } }
    const T = N.TAHTA[g.tahta].yer, Y = yer(), sb = g.sabit || {}, dar = w < 620;
    [...$('yuvalar').children].forEach((b, i) => { const [x, y] = T[i], a = P(x, y), e = P(x + N.BOY, y), gW = Math.max(44, Math.hypot(e.x - a.x, e.y - a.y)), gH = uc ? Math.max(44, gW * .5) : 44, ks = Math.round((a.x + e.x) / 2 - gW / 2) + ',' + Math.round((a.y + e.y) / 2 - gH * (uc ? .62 : .5)) + ',' + Math.round(gW) + ',' + Math.round(gH); if (b._ks !== ks) { b._ks = ks; const z = ks.split(','); b.style.cssText = 'transform:translate(' + z[0] + 'px,' + z[1] + 'px);width:' + z[2] + 'px;height:' + z[3] + 'px'; } });
    T.forEach(([x, y], i) => { const k = sb[i] || Y[i]; if (!k) return; const p = N.parca(k), m = P(x + N.BOY / 2, y + (uc ? .52 : .55)), e = q && q.el[i]; let L;
      const acikDeger = e && (!g.gizle || (s.bitti && s.bitti.ok)); if (e && s.cal.t > KOP && s.cal.r.yanan.includes(i)) L = ['yandı']; else if (p.tip === 'ampermetre' && e) L = [tr(Math.abs(e.I)) + ' A']; else if (p.tip === 'voltmetre' && e) L = [tr(Math.abs(e.U)) + ' V']; else if (p.tip === 'plastik') L = uc ? ['plastik'] : null; else if (p.tip === 'tel') L = acikDeger && Math.abs(e.I) < 99 ? [tr(Math.abs(e.I)) + ' A'] : null; else if (acikDeger) L = dar ? [tr(Math.abs(e.U)) + ' V', tr(Math.abs(e.I)) + ' A'] : [tr(Math.abs(e.U)) + ' V · ' + tr(Math.abs(e.I)) + ' A']; else L = [p.tip === 'ampul' ? '6 V’luk' : p.tip === 'kutu' ? '? Ω' : p.tip === 'direnc' ? p.kisa : p.kisa];
      if (L) etiket(m.x, m.y + (L.length > 1 ? 6 : 0), L, e ? '#ffe3a1' : '#f2f5f3'); });
    const sg = P(N.HAT.sigorta[0] + .9, N.ANA + .5), an = P(N.HAT.anahtar[0] + .9, N.ANA + .5); if (uc) { etiket(sg.x, sg.y, ['sigorta ' + tr(g.sigorta || N.SIGORTA, 1) + ' A'], s.cal && s.cal.r.sigorta && s.cal.t > BAS ? '#ff9d8f' : '#c9d6d0', 'rgba(8,16,15,.6)'); etiket(an.x, an.y, [s.cal ? 'anahtar kapalı' : 'anahtar açık'], '#c9d6d0', 'rgba(8,16,15,.6)'); }
  }

  /* ---------- döngü ---------- */
  let hata3d = 0;
  function dongu(t) {
    requestAnimationFrame(dongu); const dt = Math.min(.05, (t - son) / 1000 || 0); son = t; try { adim(dt); const q = gorunen(); if (ac) ugultu.setTargetAtTime(q && sesli ? kis(Math.abs(q.I) * .012, 0, .03) : 0, ac.currentTime, .08); hud(); } catch (e) { console.error(e); }
    const B = window.BFY_R3D; if (B && B.ready) { try { B.frame(dt || .016); hata3d = 0; } catch (e) { console.error(e); if (++hata3d >= 5) { B.ready = false; const c = $('g3d'); if (c) c.style.display = 'none'; } } } try { ciz(); } catch (e) { console.error(e); }
  }
  window.BFY_GAME = { get g() { return g; }, get s() { return s; }, get durum() { return durum; }, get akimGor() { return akimGor; }, yer, gorunen, alan, halka, koy, cikar, gerilim, calistir, BAS, KOP, on: null };

  /* ---------- düğmeler ve klavye ---------- */
  $('bBasla').onclick = basla; $('bCal').onclick = calistir; $('bGeri').onclick = liste; $('btTekrar').onclick = $('snTekrar').onclick = basla; $('btSonraki').onclick = () => bilgi(N.GOREV[g.id]); $('btMenu').onclick = $('dMenu').onclick = liste;
  $('dAkim').onclick = function () { akimGor = !akimGor; this.setAttribute('aria-pressed', akimGor); }; $('dSes').onclick = function () { sesli = !sesli; this.setAttribute('aria-pressed', sesli); };
  addEventListener('keydown', e => { if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) && e.target.type !== 'range' || e.ctrlKey || e.metaKey || e.altKey) return; if (e.key === 'Escape') { oyun.classList.remove('tam'); if (s.sec) { s.sec = null; tepsi(); } } if (durum === 'play' && /^[1-7]$/.test(e.key)) { const b = $('stok').children[e.key - 1]; if (b && !b.disabled) b.click(); } if ((e.key === ' ' || e.key === 'Enter') && !/^(BUTTON|A)$/.test(e.target.tagName)) { if (durum === 'play') { e.preventDefault(); calistir(); } else if (e.key === 'Enter' && !$('ekranBilgi').hidden && !$('menu').hidden) { e.preventDefault(); basla(); } } });
  const tam = () => !!(document.fullscreenElement || document.webkitFullscreenElement) || oyun.classList.contains('tam');
  $('dTam').onclick = () => { if (tam()) { oyun.classList.remove('tam'); if (document.fullscreenElement) document.exitFullscreen().catch(() => { }); else if (document.webkitFullscreenElement) document.webkitExitFullscreen(); } else { oyun.classList.add('tam'); const f = oyun.requestFullscreen || oyun.webkitRequestFullscreen; if (f) try { const p = f.call(oyun); if (p && p.catch) p.catch(() => { }); } catch (e) { } } };
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) oyun.classList.remove('tam'); });

  /* ---------- bonus soru ---------- */
  const SORU = window.BFY_DEVRE_SORU || []; let sirada = Math.floor(Math.random() * (SORU.length || 1));
  function soru() {
    const q = SORU[sirada++ % SORU.length]; if (!q) return; $('sqSoru').textContent = q.q; $('sqAcik').hidden = true; const kutu = $('sqSik'); kutu.innerHTML = ''; let bitti = false;
    q.opts.map((o, i) => [Math.random(), o, i]).sort((a, b) => a[0] - b[0]).forEach(([, o, i]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'sik'; b.textContent = o; b._d = i === q.a;
      b.onclick = () => { if (bitti) return; bitti = true; [...kutu.children].forEach(x => { x.disabled = true; if (x._d) x.classList.add('dogru'); else if (x === b) x.classList.add('yanlis'); }); if (b._d) { st.total += 150; if (!st.badges.includes('quiz')) st.badges.push('quiz'); kaydet(); nota(660, 0, .2); nota(880, .1, .3); } $('sqAcik').textContent = (b._d ? 'Doğru, +150 puan. ' : 'Doğru cevap: ' + q.opts[q.a] + '. ') + q.exp; $('sqAcik').hidden = false; }; kutu.appendChild(b); });
  }

  /* ---------- skor tablosu ---------- */
  const DB = window.BFY_DB || null, UST = 50000;   // Firestore kuralındaki üst sınırla aynı olmalı
  const esc = x => String(x || '').replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c])), al = k => { for (const o of ['devre', 'egik', 'roket']) { const v = localStorage.getItem('bfy_' + o + '_' + k); if (v) return v; } return ''; };
  try { $('skAd').value = al('name').slice(0, 20); $('skMail').value = al('mail'); } catch (e) { }
  function tablo() { const l = $('skListe'), yok = () => { l.innerHTML = '<li class="bos">Tablo şu an yüklenemedi.</li>'; }; if (!DB) return yok(); DB.collection('devre_skorlar').where('skor', '<=', UST).orderBy('skor', 'desc').limit(10).get().then(q => { const L = []; q.forEach(d => L.push(d.data())); l.innerHTML = L.map((v, i) => '<li><span>' + (i + 1) + '. ' + esc(v.ad) + '</span><b>' + Math.round(+v.skor || 0) + '</b></li>').join('') || '<li class="bos">Henüz skor yok. İlk sen ol.</li>'; }).catch(yok); }
  $('skForm').addEventListener('submit', e => {
    e.preventDefault(); const ad = $('skAd').value.trim().slice(0, 20) || 'Misafir', mail = $('skMail').value.trim().slice(0, 60), d = $('skDurum'); try { localStorage.setItem('bfy_devre_name', ad); localStorage.setItem('bfy_devre_mail', mail); } catch (x) { }
    if (DENEME) { d.textContent = 'Önizlemede skor gönderilmez.'; return; } $('skGonder').disabled = true;
    if (/.+@.+\..+/.test(mail)) fetch('https://formspree.io/f/xykqweby', { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify({ ad, email: mail, _subject: 'Devre Ustası — yeni oyuncu', kaynak: 'Devre Ustasi Oyunu' }) }).catch(() => { });
    if (!DB) { d.textContent = 'Tabloya ulaşılamadı.'; return; } DB.collection('devre_skorlar').add({ ad, skor: Math.min(topla(st.puan), UST), ts: firebase.firestore.FieldValue.serverTimestamp() }).then(() => { d.textContent = 'Skorun tabloya yazıldı.'; tablo(); }).catch(() => { d.textContent = 'Skor gönderilemedi, birazdan yeniden dene.'; $('skGonder').disabled = false; });
  });

  /* ---------- skor kartı ---------- */
  const metin = () => 'Devre Ustası’nda ' + (g.id ? 'Görev ' + g.id + ': ' + paylas.puan + ' puan, ' + topla(st.yildiz) + '/36 yıldız' : 'günün devresini çözdüm: ' + paylas.puan + ' puan') + '. Sen de dene:';
  function kart() {
    const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; const x = c.getContext('2d'), F = (w, p) => x.font = w + ' ' + p + 'px "Plus Jakarta Sans",Arial,sans-serif', gr = x.createLinearGradient(0, 0, 0, 1920); gr.addColorStop(0, '#0c1f1a'); gr.addColorStop(1, '#173f36'); x.fillStyle = gr; x.fillRect(0, 0, 1080, 1920);
    const g3 = $('g3d'); x.save(); x.beginPath(); x.roundRect(60, 330, 960, 900, 44); x.clip(); try { if (g3 && window.BFY_R3D && BFY_R3D.ready) BFY_R3D.frame(.001); for (const k of [g3, cv]) if (window.BFY_R3D && BFY_R3D.ready && k && k.width) { const o = Math.max(960 / k.width, 900 / k.height), w = 960 / o, h = 900 / o; x.drawImage(k, (k.width - w) / 2, (k.height - h) / 2, w, h, 60, 330, 960, 900); } } catch (e) { } x.restore();
    x.textAlign = 'center'; x.fillStyle = '#f1ca75'; F(800, 44); x.fillText('DEVRE USTASI', 540, 170); x.fillStyle = '#fff'; F(800, g.ad.length > 16 ? 58 : 72); x.fillText(g.id ? 'Görev ' + g.id + ': ' + g.ad : g.ad, 540, 262, 1000); F(800, 110); x.fillStyle = '#f1ca75'; x.fillText('★'.repeat(s.yildiz) + '☆'.repeat(3 - s.yildiz), 540, 1370); x.fillStyle = '#fff'; F(800, 150); x.fillText(paylas.puan + ' puan', 540, 1540);
    F(600, 42); x.fillStyle = '#cfe0d8'; x.fillText(s.V + ' V · ' + tr(s.bitti.ilk.I) + ' A · ' + s.deneme + '. denemede', 540, 1620); F(700, 42); x.fillStyle = '#f1ca75'; x.fillText('benfizikyapamiyorum.com/oyunlar.html', 540, 1780); return c;
  }
  $('snPaylas').onclick = async () => {
    const c = kart(), y = metin() + ' https://benfizikyapamiyorum.com/devre-ustasi.html'; if (/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent) && navigator.canShare) { try { const b = await new Promise(r => c.toBlob(r, 'image/png')), f = new File([b], 'devre-ustasi-skor.png', { type: 'image/png' }); if (navigator.canShare({ files: [f] })) await navigator.share({ files: [f], text: y }); else await navigator.share({ text: y }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
    const a = document.createElement('a'); a.href = c.toDataURL('image/png'); a.download = 'devre-ustasi-skor.png'; a.click(); try { await navigator.clipboard.writeText(y); } catch (e) { } $('paylasMenu').hidden = false;
  };
  hazirla(g); liste(); tablo(); requestAnimationFrame(dongu);
})();
