/* Ana sayfa girişindeki canlı deney: önce tahmin, sonra hedefli atış, sonra serbest deneme.
   Eğik atış, g = 10 m/s², hava direnci yok. Bağımlılığı yoktur; tek <canvas> üzerinde çizer. */
(() => {
  'use strict';
  const kok = document.getElementById('hg');
  if (!kok) return;
  const $ = id => document.getElementById(id);
  const cv = $('hg-canvas'), ctx = cv.getContext('2d');
  const aci = $('hg-aci'), hiz = $('hg-hiz'), btn = $('hg-firlat');
  const out = { aci: $('hg-aci-o'), hiz: $('hg-hiz-o'), R: $('hg-menzil'), H: $('hg-hmax'), T: $('hg-sure') };
  const soruKutu = $('hg-soru'), secenekler = $('hg-secenekler'), mesaj = $('hg-mesaj'), ileri = $('hg-ileri'), ipucuBtn = $('hg-ipucu'), gecBtn = $('hg-gec');
  const kontrol = $('hg-kontrol'), adimlar = [...kok.querySelectorAll('[data-hg-adim]')], rozet = $('hg-rozet');

  const G = 10, XMAX = 100, YMAX = 50, HIZ_CARPANI = 1.35, PAY = 2.5; // PAY: hedefin yarı genişliği (m)
  const ALTIN = '#f1ca75', NANE = '#7fd4b0', MERCAN = '#f08a6b', SOLUK = '#9fb5aa';
  const sakin = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  const tr = (n, d = 1) => n.toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d });
  const fizik = (a, v) => { const r = a * Math.PI / 180, vx = v * Math.cos(r), vy = v * Math.sin(r); return { a, v, vx, vy, T: 2 * vy / G, R: vx * 2 * vy / G, H: vy * vy / (2 * G) }; };
  const HEDEFLER = [36, 48, 60, 72];
  const TAHMIN = { v: 25, a1: 30, a2: 60 };

  let W = 0, Hh = 0, raf = 0, son = 0;
  let evre = 'tahmin';           // tahmin | gorev1 | gorev2 | serbest
  let ucus = null;               // { toplar:[{p,renk,etiket}], t, bitince }
  let izler = [];                // önceki atışlar: {p, vurdu}
  let hedef = HEDEFLER[Math.floor(Math.random() * HEDEFLER.length)];
  let deneme = 0, iska = 0, ilkAci = null, ipucu = false, patlama = 0, tahminBitti = false;

  /* ---------- çizim ---------- */
  function boyut() {
    const r = cv.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; Hh = r.height; if (!W) return;
    cv.width = Math.round(W * d); cv.height = Math.round(Hh * d); ctx.setTransform(d, 0, 0, d, 0, 0); ciz();
  }
  function ciz() {
    if (!W) return;
    const L = 34, B = 26, sx = (W - L - 14) / XMAX, sy = (Hh - B - 12) / YMAX, X = x => L + x * sx, Y = y => Hh - B - y * sy;
    const yazi = (t, x, y, renk, hiza = 'center', kalin = 600, boy = 10.5) => { ctx.font = kalin + ' ' + boy + 'px "Plus Jakarta Sans",system-ui,sans-serif'; ctx.fillStyle = renk; ctx.textAlign = hiza; ctx.fillText(t, x, y); };
    const yol = (p, tSon, renk, kalinlik, kesik) => {
      ctx.strokeStyle = renk; ctx.lineWidth = kalinlik; ctx.setLineDash(kesik || []); ctx.beginPath();
      const n = Math.max(2, Math.ceil(70 * tSon / p.T));
      for (let i = 0; i <= n; i++) { const q = tSon * i / n; ctx[i ? 'lineTo' : 'moveTo'](X(p.vx * q), Y(p.vy * q - G * q * q / 2)); }
      ctx.stroke(); ctx.setLineDash([]);
    };
    const namlu = (a, renk, kalinlik, boy) => { const r = a * Math.PI / 180; ctx.strokeStyle = renk; ctx.lineWidth = kalinlik; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(0) + boy * Math.cos(r), Y(0) - boy * Math.sin(r)); ctx.stroke(); ctx.lineCap = 'butt'; };
    const ok = (x, y, dx, dy, renk) => {
      const u = Math.hypot(dx, dy); if (u < 5) return;
      ctx.strokeStyle = renk; ctx.fillStyle = renk; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + dx, y + dy); ctx.stroke();
      const ax = dx / u, ay = dy / u; ctx.beginPath(); ctx.moveTo(x + dx, y + dy); ctx.lineTo(x + dx - 6 * ax + 3.5 * ay, y + dy - 6 * ay - 3.5 * ax); ctx.lineTo(x + dx - 6 * ax - 3.5 * ay, y + dy - 6 * ay + 3.5 * ax); ctx.closePath(); ctx.fill();
    };

    ctx.clearRect(0, 0, W, Hh);
    // Izgara
    ctx.lineWidth = 1;
    for (let x = 0; x <= XMAX; x += 20) { ctx.strokeStyle = '#17302a'; ctx.beginPath(); ctx.moveTo(X(x), Y(0)); ctx.lineTo(X(x), Y(YMAX)); ctx.stroke(); yazi(x + (x === XMAX ? ' m' : ''), X(x) - (x === XMAX ? 8 : 0), Hh - 8, '#6f887d'); }
    for (let y = 10; y <= YMAX; y += 10) { ctx.strokeStyle = '#17302a'; ctx.beginPath(); ctx.moveTo(X(0), Y(y)); ctx.lineTo(X(XMAX), Y(y)); ctx.stroke(); yazi(String(y), L - 8, Y(y) + 4, '#6f887d', 'right'); }
    ctx.strokeStyle = '#3c5a50'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(XMAX), Y(0)); ctx.stroke();

    const gorev = evre === 'gorev1' || evre === 'gorev2';
    // Hedef
    if (gorev) {
      const x0 = X(hedef - PAY), x1 = X(hedef + PAY), yy = Y(0);
      ctx.fillStyle = 'rgba(127,212,176,.16)'; ctx.fillRect(x0, yy - 70 * (Hh / 260), x1 - x0, 70 * (Hh / 260));
      ctx.fillStyle = NANE; ctx.fillRect(x0, yy - 3, x1 - x0, 6);
      const dx = X(hedef), ust = yy - Math.min(64, Hh * .3);
      ctx.strokeStyle = NANE; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(dx, yy); ctx.lineTo(dx, ust); ctx.stroke();
      ctx.fillStyle = NANE; ctx.beginPath(); ctx.moveTo(dx, ust); ctx.lineTo(dx + 16, ust + 6); ctx.lineTo(dx, ust + 12); ctx.closePath(); ctx.fill();
      yazi('HEDEF ' + hedef + ' m', Math.min(dx, W - 46), ust - 8, NANE, 'center', 800, 10.5);
      if (patlama > 0) { for (let i = 0; i < 3; i++) { const k = (1 - patlama) + i * .18; if (k > 1 || k < 0) continue; ctx.strokeStyle = 'rgba(127,212,176,' + (1 - k).toFixed(2) + ')'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(dx, yy, 8 + k * 46, Math.PI, 2 * Math.PI); ctx.stroke(); } }
    }
    // Önceki atışlar
    izler.forEach((z, i) => {
      const yeni = i === izler.length - 1 && !ucus;
      yol(z.p, z.p.T, z.vurdu ? 'rgba(127,212,176,.7)' : (yeni ? 'rgba(241,202,117,.55)' : 'rgba(159,181,170,.28)'), yeni ? 2 : 1.5);
      ctx.fillStyle = z.vurdu ? NANE : (yeni ? ALTIN : 'rgba(159,181,170,.6)'); ctx.beginPath(); ctx.arc(X(z.p.R), Y(0), 3.5, 0, 7); ctx.fill();
      if (yeni && gorev && !z.vurdu) { const f = z.p.R - hedef; yazi((f > 0 ? '+' : '−') + tr(Math.abs(f)) + ' m', Math.min(Math.max(X(z.p.R), L + 24), W - 30), Y(0) - 10, ALTIN, 'center', 800, 11); }
    });
    // Tahmin evresi: iki namlu
    if (evre === 'tahmin') {
      const p1 = fizik(TAHMIN.a1, TAHMIN.v), p2 = fizik(TAHMIN.a2, TAHMIN.v);
      if (!ucus && !tahminBitti) {
        namlu(TAHMIN.a2, NANE, 5, 30); namlu(TAHMIN.a1, ALTIN, 5, 30);
        yazi('60°', X(0) + 26, Y(0) - 40, NANE, 'left', 800, 12); yazi('30°', X(0) + 44, Y(0) - 16, ALTIN, 'left', 800, 12);
        yazi('İkisi de 25 m/s', W - 16, 20, SOLUK, 'right', 700, 11.5);
        yazi('?', X(54), Y(0) - 16, '#fff', 'center', 800, 22);
      }
      if (tahminBitti && !ucus) {
        yol(p2, p2.T, NANE, 2.5); yol(p1, p1.T, ALTIN, 2.5);
        yazi('60° · ' + tr(p2.H) + ' m yükseklik · ' + tr(p2.T) + ' s', Math.max(X(p2.R / 2), L + 78), Y(p2.H) - 9, NANE, 'center', 700, 10.5);
        yazi('30° · ' + tr(p1.H) + ' m · ' + tr(p1.T) + ' s', X(p1.R / 2), Y(p1.H) - 8, ALTIN, 'center', 700, 10.5);
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(X(p1.R), Y(0), 5, 0, 7); ctx.fill();
        yazi('İkisi de ' + tr(p1.R) + ' m', X(p1.R) + 10, Y(0) - 12, '#fff', 'left', 800, 11.5);
      }
    }
    // Serbest modda ve ipucunda öngörülen yol
    const p = fizik(+aci.value, +hiz.value);
    if (evre !== 'tahmin' && !ucus && (evre === 'serbest' || ipucu)) {
      yol(p, p.T, '#5d7a6f', 1.5, [5, 6]);
      if (evre === 'serbest') { ctx.fillStyle = SOLUK; ctx.beginPath(); ctx.arc(X(p.R / 2), Y(p.H), 3, 0, 7); ctx.fill(); yazi('h = ' + tr(p.H) + ' m', Math.min(Math.max(X(p.R / 2), L + 34), W - 44), Math.max(Y(p.H) - 9, 12), SOLUK); ctx.beginPath(); ctx.arc(X(p.R), Y(0), 3, 0, 7); ctx.fill(); }
    }
    if (evre !== 'tahmin') namlu(+aci.value, ALTIN, 5, 24);
    // Uçuş
    if (ucus) {
      ucus.toplar.forEach(tp => {
        const tt = Math.min(ucus.t, tp.p.T), bx = X(tp.p.vx * tt), by = Y(tp.p.vy * tt - G * tt * tt / 2);
        yol(tp.p, tt, tp.renk, 2.5);
        if (ucus.toplar.length === 1 && tt < tp.p.T) { // hız bileşenleri: yatay sabit, düşey değişir
          const vy = tp.p.vy - G * tt, k = 1.5;
          ok(bx, by, tp.p.vx * k, 0, NANE); ok(bx, by, 0, -vy * k, MERCAN);
        }
        ctx.fillStyle = tp.renk === NANE ? 'rgba(127,212,176,.22)' : 'rgba(241,202,117,.22)'; ctx.beginPath(); ctx.arc(bx, by, 13, 0, 7); ctx.fill();
        ctx.fillStyle = tp.renk; ctx.beginPath(); ctx.arc(bx, by, 6.5, 0, 7); ctx.fill();
        if (tp.etiket) yazi(tp.etiket, bx + 12, by - 10, tp.renk, 'left', 800, 11.5);
      });
      if (ucus.toplar.length === 1) { yazi('yatay hız (sabit)', W - 14, 18, NANE, 'right', 700, 10.5); yazi('düşey hız (değişir)', W - 14, 32, MERCAN, 'right', 700, 10.5); }
    } else if (evre !== 'tahmin') {
      ctx.fillStyle = 'rgba(241,202,117,.22)'; ctx.beginPath(); ctx.arc(X(0), Y(0), 13, 0, 7); ctx.fill();
      ctx.fillStyle = ALTIN; ctx.beginPath(); ctx.arc(X(0), Y(0), 6.5, 0, 7); ctx.fill();
    }
  }

  /* ---------- animasyon ---------- */
  function kare(z) {
    if (!son) son = z;
    const dt = Math.min((z - son) / 1000, .05); son = z;
    let surer = false;
    if (ucus) {
      ucus.t += dt * HIZ_CARPANI;
      const tMax = Math.max(...ucus.toplar.map(tp => tp.p.T));
      if (ucus.t >= tMax) { const b = ucus.bitince; ucus = null; b(); } else surer = true;
    }
    if (patlama > 0) { patlama = Math.max(0, patlama - dt / .9); surer = surer || patlama > 0; }
    ciz();
    if (surer || ucus) raf = requestAnimationFrame(kare); else { raf = 0; son = 0; }
  }
  function oynat() { if (!raf) { son = 0; raf = requestAnimationFrame(kare); } }
  function firlatToplar(toplar, bitince) {
    if (sakin) { bitince(); ciz(); return; }
    ucus = { toplar, t: 0, bitince }; oynat();
  }

  /* ---------- arayüz ---------- */
  const mesajYaz = (h, tur) => { mesaj.innerHTML = h; mesaj.dataset.tur = tur || ''; };
  function okumalar(p) { out.R.textContent = p ? tr(p.R) + ' m' : '–'; out.H.textContent = p ? tr(p.H) + ' m' : '–'; out.T.textContent = p ? tr(p.T) + ' s' : '–'; }
  function kaydirici() { out.aci.textContent = aci.value + '°'; out.hiz.textContent = hiz.value + ' m/s'; }
  function evreyeGec(e) {
    evre = e; ucus = null;
    const sira = { tahmin: 0, gorev1: 1, gorev2: 1, serbest: 2 }[e];
    adimlar.forEach((el, i) => { el.dataset.durum = i < sira ? 'bitti' : i === sira ? 'simdi' : ''; });
    soruKutu.hidden = e !== 'tahmin'; kontrol.hidden = e === 'tahmin';
    ileri.hidden = true; ipucuBtn.hidden = true; gecBtn.hidden = e === 'serbest'; $('hg-yeniden').hidden = e !== 'serbest';
    btn.disabled = false;
    if (e === 'tahmin') { rozet.textContent = 'TAHMİN ET'; secenekler.hidden = false; mesajYaz(''); okumalar(null); }
    if (e === 'gorev1') { rozet.textContent = 'GÖREV 1/2'; izler = []; deneme = 0; iska = 0; ipucu = false; ilkAci = null; okumalar(null); mesajYaz('<b>Görev 1:</b> Hedef ' + hedef + ' m’de. Açıyı ve hızı ayarla, hedefi vur.'); }
    if (e === 'gorev2') { rozet.textContent = 'GÖREV 2/2'; izler = izler.filter(z => z.vurdu); iska = 0; ipucu = false; mesajYaz('<b>Görev 2:</b> Aynı hedefi bu kez farklı bir açıyla vur. İlk açın ' + ilkAci + '° idi; en az 10° farklı olsun.'); }
    if (e === 'serbest') { rozet.textContent = 'SERBEST DENEME'; izler = []; okumalar(fizik(+aci.value, +hiz.value)); mesajYaz('Açıyı ve hızı değiştir; kesikli çizgi topun gideceği yolu gösterir.'); try { localStorage.setItem('bfy_hero_gorev', '1'); } catch (x) { } }
    ciz();
  }

  // 1) Tahmin
  secenekler.addEventListener('click', e => {
    const b = e.target.closest('button[data-sec]'); if (!b || ucus || tahminBitti) return;
    const secim = b.dataset.sec; secenekler.hidden = true; mesajYaz('İzle…');
    const p1 = fizik(TAHMIN.a1, TAHMIN.v), p2 = fizik(TAHMIN.a2, TAHMIN.v);
    firlatToplar([{ p: p2, renk: NANE, etiket: '60°' }, { p: p1, renk: ALTIN, etiket: '30°' }], () => {
      tahminBitti = true;
      mesajYaz((secim === 'ayni' ? '<b>Doğru bildin.</b> ' : '<b>Çoğu kişi böyle düşünür.</b> ') + 'İkisi de ' + tr(p1.R) + ' m’ye düştü. 30° ile 60° birbirini 90°’ye tamamlar; böyle iki açıda menzil aynı çıkar. 60° ile atılan daha yükseğe çıkar ve havada daha uzun kalır.', secim === 'ayni' ? 'iyi' : 'bilgi');
      ileri.textContent = 'Şimdi sen dene: hedefi vur →'; ileri.hidden = false; ileri.onclick = () => evreyeGec('gorev1');
      ileri.focus({ preventScroll: true });
    });
  });

  // 2) Görev ve 3) serbest atış
  function firlat() {
    if (ucus || evre === 'tahmin') return;
    const p = fizik(+aci.value, +hiz.value);
    btn.disabled = true; ipucuBtn.hidden = true; ileri.hidden = true;
    if (evre !== 'serbest') mesajYaz('Top havada…');
    firlatToplar([{ p, renk: ALTIN }], () => {
      btn.disabled = false; okumalar(p);
      if (evre === 'serbest') { izler = [{ p, vurdu: false }]; return; }
      deneme++;
      const fark = p.R - hedef, vurdu = Math.abs(fark) <= PAY;
      if (izler.length > 5) izler.splice(izler.findIndex(z => !z.vurdu), 1);
      if (!vurdu) {
        izler.push({ p, vurdu: false }); iska++;
        mesajYaz('<b>' + tr(Math.abs(fark)) + ' m ' + (fark < 0 ? 'kısa düştü.' : 'uzağa düştü.') + '</b> ' + (fark < 0 ? 'Hızı artır ya da açıyı 45°’ye yaklaştır.' : 'Hızı azalt ya da açıyı 45°’den uzaklaştır.'), 'uyari');
        if (iska >= 3 && !ipucu) ipucuBtn.hidden = false;
        return;
      }
      if (evre === 'gorev2' && Math.abs(p.a - ilkAci) < 10) {
        izler.push({ p, vurdu: false }); iska++;
        mesajYaz('<b>Vurdun, ama açı ilkine çok yakın.</b> İlk açın ' + ilkAci + '° idi. En az 10° farklı bir açıyla dene; hızı da ona göre ayarla.', 'uyari');
        if (iska >= 3 && !ipucu) ipucuBtn.hidden = false;
        return;
      }
      izler.push({ p, vurdu: true }); patlama = 1; oynat();
      if (evre === 'gorev1') {
        ilkAci = p.a;
        mesajYaz('<b>Vurdun!</b> ' + (deneme === 1 ? 'İlk denemede.' : deneme + '. denemede.') + ' ' + p.a + '° ve ' + p.v + ' m/s ile ' + tr(p.R) + ' m.', 'iyi');
        ileri.textContent = 'Görev 2: farklı açıyla vur →'; ileri.hidden = false; ileri.onclick = () => evreyeGec('gorev2'); ileri.focus({ preventScroll: true });
      } else {
        mesajYaz('<b>İkisi de tamam.</b> ' + ilkAci + '° ve ' + p.a + '°: aynı hedefe birden fazla açıyla ulaşılır.', 'iyi');
        ileri.textContent = 'Serbest dene →'; ileri.hidden = false; ileri.onclick = () => evreyeGec('serbest'); gecBtn.hidden = true;
      }
    });
  }
  function ayarDegisti() {
    kaydirici();
    if (ucus) return;
    if (evre === 'serbest') { izler = []; okumalar(fizik(+aci.value, +hiz.value)); }
    ciz();
  }
  aci.addEventListener('input', ayarDegisti); hiz.addEventListener('input', ayarDegisti); btn.addEventListener('click', firlat);
  ipucuBtn.addEventListener('click', () => { ipucu = true; ipucuBtn.hidden = true; ciz(); });
  gecBtn.addEventListener('click', () => { cancelAnimationFrame(raf); raf = 0; son = 0; evreyeGec('serbest'); });
  $('hg-yeniden').addEventListener('click', () => { cancelAnimationFrame(raf); raf = 0; son = 0; tahminBitti = false; hedef = HEDEFLER[(HEDEFLER.indexOf(hedef) + 1) % HEDEFLER.length]; evreyeGec('tahmin'); });

  window.addEventListener('resize', boyut);
  kaydirici();
  let bitmis = false; try { bitmis = localStorage.getItem('bfy_hero_gorev') === '1'; } catch (x) { }
  evreyeGec(bitmis ? 'serbest' : 'tahmin');
  boyut();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(ciz);
  if ('ResizeObserver' in window) new ResizeObserver(boyut).observe(cv);
})();
