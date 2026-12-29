// BFY simülasyon paneli: bütün laboratuvarların ortak denetimleri.
// Simgeler, sayı ayarı (sürgü + ok düğmeleri + yazılabilir kutu), sekmeler ve sahne üstü ölçme araçları.
const NS = 'http://www.w3.org/2000/svg';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const tr = (n, d = 1) => (Math.abs(n) < .5 * 10 ** -d ? 0 : n).toFixed(d).replace('.', ',');

/* ---------- Simgeler (24×24, tek kalınlık) ---------- */
const IK = {
  birak: '<path d="M12 3v9.500M8 9l4 4 4-4M3.500 17.500c1.700-1.600 3.400-1.600 5.700 0s4 1.600 5.700 0 3.900-1.600 5.600 0"/>',
  guc: '<path d="M12 3.500v8M7.200 6.600a7.500 7.500 0 1 0 9.600 0"/>',
  cevir: '<path d="M4 8.500h14M14.500 5 18 8.500 14.500 12M20 15.500H6M9.500 12 6 15.500 9.500 19"/>',
  serp: '<path d="M6 5v.01M12 4v.01M18 6v.01M4.500 11v.01M10 10v.01M15.500 11.500v.01M20 13v.01M7 16.500v.01M13 17v.01M18 19v.01M4 20v.01" stroke-width="2.600"/>',
  ates: '<path d="M4.2 13.6 15.4 5.4l3.1 4.3L7.4 17.9z"/><circle cx="8" cy="17.2" r="3.3" fill="var(--ik-ic,#fff)"/><circle cx="8" cy="17.2" r=".6"/><path d="M19.6 4.4l1.5-1.1M20.9 7.3h1.6M17.2 3.3l.2-1.6"/>',
  oynat: '<path d="M7.5 5v14l11-7z" fill="currentColor"/>',
  dur: '<path d="M8.5 5.5v13M15.5 5.5v13" stroke-width="3.4"/>',
  adim: '<path d="M5.5 5.5v13l9-6.5z" fill="currentColor"/><path d="M18.2 5.5v13" stroke-width="2.6"/>',
  bastan: '<path d="M4.6 12a7.4 7.4 0 1 0 2.5-5.5"/><path d="M7.6 2.9 6.9 6.8l4 .6"/>',
  sil: '<path d="M8.6 19.2 3.9 14.5a1.6 1.6 0 0 1 0-2.3l7.7-7.7a1.6 1.6 0 0 1 2.3 0l5.6 5.6a1.6 1.6 0 0 1 0 2.3l-6.8 6.8z"/><path d="M8.2 8l7.8 7.8M8.6 19.2h11"/>',
  ses: '<path d="M4 9.5v5h3.4l4.6 4V5.500l-4.600 4z"/><path d="M15.300 9.200a4 4 0 0 1 0 5.600M17.900 6.700a7.500 7.500 0 0 1 0 10.600"/>',
  sessiz: '<path d="M4 9.500v5h3.400l4.600 4v-13l-4.600 4z"/><path d="M16 9.700l4.600 4.600M20.600 9.700 16 14.300"/>',
  tam: '<path d="M4.500 9V4.500H9M15 4.500h4.500V9M19.500 15v4.500H15M9 19.500H4.500V15"/>',
  serit: '<path d="M2.800 9h18.400v6.500H2.800zM6.500 9v3M10.200 9v2.200M13.800 9v3M17.500 9v2.200"/>',
  nokta: '<circle cx="12" cy="12" r="5.200"/><path d="M12 3v5.500M12 15.500V21M3 12h5.500M15.500 12H21"/>',
  saat: '<circle cx="12" cy="13.600" r="7"/><path d="M12 13.600V9.800M9.800 3.200h4.400M12 3.200v3.400M17.600 7.200l1.300-1.300"/>',
  geri: '<path d="M14.500 6 8.500 12l6 6"/>', ileri: '<path d="M9.500 6l6 6-6 6"/>',
  tamam: '<path d="M5 12.600l4.600 4.600L19.200 7.400" stroke-width="2.400"/>',
};
export const ikon = ad => `<svg class="ik" viewBox="0 0 24 24" aria-hidden="true">${IK[ad] || ''}</svg>`;
export function ikonlar(kok = document) { kok.querySelectorAll('[data-ik]').forEach(e => { e.outerHTML = ikon(e.dataset.ik); }); }

/* ---------- Sayı ayarı ---------- */
// <div class="ctrl" data-sayi="v0" data-ad="Hız" data-simge="v₀" data-birim="m/s" data-min data-max data-adim data-deger>
export function sayi(el, degisti) {
  const d = el.dataset, min = +d.min, max = +d.max, adim = +d.adim, id = 'i-' + d.sayi, yer = (d.adim.split('.')[1] || '').length, yaziya = n => tr(n, n % 1 ? yer : 0);
  el.innerHTML = `<div class="sy-ust"><label for="${id}">${d.ad}${d.simge ? ` <i>${d.simge}</i>` : ''}</label>
    <span class="sy-kutu"><button type="button" class="sy-ok" data-y="-1" aria-label="${d.ad} azalt">${ikon('geri')}</button><input class="sy-deger" type="text" inputmode="decimal" aria-label="${d.ad}${d.birim ? ` (${d.birim})` : ""}"><em>${d.birim || ""}</em><button type="button" class="sy-ok" data-y="1" aria-label="${d.ad} artır">${ikon('ileri')}</button></span></div>
    <input type="range" id="${id}" min="${min}" max="${max}" step="${adim}" value="${d.deger}"><div class="sy-uc" aria-hidden="true"><span>${tr(min, min % 1 ? yer : 0)}</span><span>${tr(max, max % 1 ? yer : 0)}</span></div>`;
  const sur = el.querySelector('[type=range]'), yaz = el.querySelector('.sy-deger'), ok = [...el.querySelectorAll('.sy-ok')];
  let v = +d.deger;
  const goster = () => {
    sur.value = v; sur.style.setProperty('--d', (v - min) / (max - min) * 100 + '%');
    if (document.activeElement !== yaz) yaz.value = yaziya(v);
    ok[0].disabled = sur.disabled || v <= min; ok[1].disabled = sur.disabled || v >= max; yaz.disabled = sur.disabled;
  };
  const ver = n => { n = clamp(Math.round((n - min) / adim) * adim + min, min, max); n = +n.toFixed(yer + 1); const farkli = n !== v; v = n; goster(); if (farkli) degisti(v); };
  sur.addEventListener('input', () => ver(+sur.value));
  const oku = () => { const n = parseFloat(yaz.value.replace(',', '.').replace('−', '-')); if (isFinite(n)) ver(n); yaz.value = yaziya(v); };
  yaz.addEventListener('change', oku); yaz.addEventListener('focus', () => yaz.select());
  yaz.addEventListener('keydown', e => { if (e.key === 'Enter') { oku(); yaz.blur(); } });
  // Basılı tutunca hızlanarak değişir
  ok.forEach(b => {
    let t = 0; const birak = () => clearTimeout(t), y = +b.dataset.y;
    b.addEventListener('pointerdown', () => { let ms = 380; const tekrar = () => { t = setTimeout(() => { ver(v + y * adim); ms = Math.max(45, ms * .72); b.dataset.uzun = 1; tekrar(); }, ms); }; tekrar(); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(o => b.addEventListener(o, birak));
    b.addEventListener('click', () => { if (b.dataset.uzun) { delete b.dataset.uzun; return; } ver(v + y * adim); });
  });
  goster();
  return { ayarla(n) { v = n; goster(); }, kilit(k) { sur.disabled = k; el.classList.toggle('kilitli', k); goster(); }, el };
}

/* ---------- Seçenekler ---------- */
export function secim(el, fn) { // tek seçim: düğme takımı
  const B = [...el.querySelectorAll('button')], ayarla = v => B.forEach(b => { const a = b.dataset.v === v; b.classList.toggle('on', a); b.setAttribute('aria-pressed', a); });
  B.forEach(b => b.addEventListener('click', () => { ayarla(b.dataset.v); fn(b.dataset.v, b); }));
  const ilk = B.find(b => b.classList.contains('on')); if (ilk) ayarla(ilk.dataset.v);
  return { ayarla };
}
export function sekmeler(kok, fn) { // [role=tab][data-sekme] + [data-yer="kesfet olc"]
  const T = [...kok.querySelectorAll('[role=tab]')];
  const ac = ad => { T.forEach(t => { const a = t.dataset.sekme === ad; t.setAttribute('aria-selected', a); t.tabIndex = a ? 0 : -1; }); kok.dataset.sekme = ad; kok.querySelectorAll('[data-yer]').forEach(e => { e.hidden = !e.dataset.yer.split(' ').includes(ad); }); };
  T.forEach((t, i) => { t.addEventListener('click', () => { if (kok.dataset.sekme === t.dataset.sekme) return; ac(t.dataset.sekme); fn(t.dataset.sekme); });
    t.addEventListener('keydown', e => { const y = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (y) { const n = T[(i + y + T.length) % T.length]; n.focus(); n.click(); } }); });
  return { ac };
}

/* ---------- Sahne üstü ölçme araçları ----------
   Konumlar metre cinsinden tutulur; kamera dönse de araç yerinde kalır.
   d: { ekran(x,y) -> {x,y,ok}, dunya(px,py) -> {x,y}|null, noktalar() -> [{x,y,t?}], yol() -> aynı biçim (sık örnek) }
   İsteğe bağlı: birim ('cm'), kat (1 m kaç birim), taban (en düşük y), ilk ({serit:[p,p], nokta:p}), okuma(p) -> yazı */
export function araclar(sahne, d) {
  const kat = document.createElement('div'); kat.className = 'arac-kat';
  kat.innerHTML = `<svg class="arac-svg" aria-hidden="true"><g class="a-serit" hidden><line class="kalin"/><line class="ince"/></g></svg>
    <button type="button" class="a-uc" data-u="0" aria-label="Şerit metrenin başı"></button><button type="button" class="a-uc" data-u="1" aria-label="Şerit metrenin ucu"></button><span class="a-et a-uzunluk"></span>
    <button type="button" class="a-arti" aria-label="Ölçüm noktası"></button><span class="a-et a-okuma"></span>
    <div class="a-saat"><b>0,00</b><small>s</small><button type="button" data-s="git" aria-label="Kronometreyi başlat">${ikon('oynat')}</button><button type="button" data-s="sifir" aria-label="Kronometreyi sıfırla">${ikon('bastan')}</button></div>`;
  sahne.append(kat);
  const q = s => kat.querySelector(s), g = q('.a-serit'), L = [...g.children], uc = [...kat.querySelectorAll('.a-uc')], uz = q('.a-uzunluk'), arti = q('.a-arti'), ok = q('.a-okuma'), saat = q('.a-saat');
  const birim = d.birim || 'm', kat1 = d.kat || 1, taban = d.taban ?? 0;
  const acik = { serit: false, nokta: false, saat: false }, P = [{ x: 0, y: 0 }, { x: 10, y: 0 }], N = { x: 8, y: 4 };
  let sn = 0, calisir = false;
  const yakala = (px, py, liste, r) => { let iyi = null, m = r; for (const p of liste) { const e = d.ekran(p.x, p.y); if (!e.ok) continue; const u = Math.hypot(e.x - px, e.y - py); if (u < m) { m = u; iyi = p; } } return iyi; };
  function surukle(el, tasi) {
    let k = null;
    el.addEventListener('pointerdown', e => { if (e.target.closest('button') !== el && el === saat && e.target.closest('button')) return; e.preventDefault(); e.stopPropagation(); el.setPointerCapture(e.pointerId); const r = el.getBoundingClientRect(); k = { x: e.clientX - r.left - r.width / 2, y: e.clientY - r.top - r.height / 2 }; });
    el.addEventListener('pointermove', e => { if (!k) return; const r = sahne.getBoundingClientRect(); tasi(clamp(e.clientX - r.left - k.x, 4, r.width - 4), clamp(e.clientY - r.top - k.y, 4, r.height - 4)); ciz(); });
    ['pointerup', 'pointercancel'].forEach(o => el.addEventListener(o, () => { k = null; }));
  }
  const klavye = (el, p) => el.addEventListener('keydown', e => { const y = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (!y) return; e.preventDefault(); const a = (e.shiftKey ? .1 : 1) / kat1; p.x += y[0] * a; p.y = Math.max(taban, p.y + y[1] * a); delete p.t; ciz(); });
  uc.forEach((u, i) => { surukle(u, (x, y) => { const s = yakala(x, y, d.noktalar(), 14) || d.dunya(x, y); if (s) P[i] = { x: s.x, y: Math.max(taban, s.y) }; }); klavye(u, { get x() { return P[i].x; }, set x(v) { P[i].x = v; }, get y() { return P[i].y; }, set y(v) { P[i].y = v; } }); });
  surukle(arti, (x, y) => { const s = yakala(x, y, d.yol(), 24) || d.dunya(x, y); if (s) { N.x = s.x; N.y = Math.max(taban, s.y); N.t = s.t; } }); klavye(arti, N);
  surukle(saat, (x, y) => { saat.style.left = x + 'px'; saat.style.top = y + 'px'; });
  saat.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.s === 'git') { calisir = !calisir; b.innerHTML = ikon(calisir ? 'dur' : 'oynat'); b.setAttribute('aria-label', calisir ? 'Kronometreyi durdur' : 'Kronometreyi başlat'); } else sn = 0; saatYaz(); });
  const saatYaz = () => { saat.firstElementChild.textContent = tr(sn, 2); };
  const koy = (el, e) => { el.style.display = e.ok ? '' : 'none'; el.style.transform = `translate(${e.x.toFixed(1)}px,${e.y.toFixed(1)}px) translate(-50%,-50%)`; };
  let son = '';
  function ciz() {
    if (acik.serit) {
      const a = d.ekran(P[0].x, P[0].y), b = d.ekran(P[1].x, P[1].y); koy(uc[0], a); koy(uc[1], b);
      L.forEach(l => { l.setAttribute('x1', a.x); l.setAttribute('y1', a.y); l.setAttribute('x2', b.x); l.setAttribute('y2', b.y); });
      const m = tr(Math.hypot(P[1].x - P[0].x, P[1].y - P[0].y) * kat1, 1) + ' ' + birim; if (uz.textContent !== m) uz.textContent = m;
      const w = sahne.clientWidth; koy(uz, { x: clamp((a.x + b.x) / 2, 34, w - 34), y: Math.min(sahne.clientHeight - 16, Math.max(a.y, b.y) === Math.min(a.y, b.y) ? a.y + 22 : (a.y + b.y) / 2 + 22), ok: a.ok && b.ok });
    }
    if (acik.nokta) {
      const e = d.ekran(N.x, N.y); koy(arti, e); const yazi = d.okuma ? d.okuma(N) : (N.t != null ? `t = ${tr(N.t, 2)} s\n` : '') + `x = ${tr(N.x, 1)} m\ny = ${tr(N.y, 1)} m`;
      if (son !== yazi) { ok.textContent = son = yazi; } const w = sahne.clientWidth, sol = e.x > w - 120; koy(ok, { x: e.x + (sol ? -64 : 64), y: Math.max(34, e.y - 10), ok: e.ok });
    }
  }
  function goster() { g.toggleAttribute('hidden', !acik.serit); uc.forEach(u => u.hidden = !acik.serit); uz.hidden = !acik.serit; arti.hidden = ok.hidden = !acik.nokta; saat.hidden = !acik.saat; }
  goster();
  return {
    ac(ad, v) { acik[ad] = v; goster(); if (v && d.ilk && d.ilk[ad]) { if (ad === 'serit') d.ilk.serit.forEach((q, i) => P[i] = { ...q }); else Object.assign(N, d.ilk[ad]); } else if (v && ad === 'nokta') { const r = d.dunya(sahne.clientWidth * .5, sahne.clientHeight * .45); if (r) { N.x = r.x; N.y = Math.max(0, r.y); delete N.t; } }
      else if (v && ad === 'serit') { const r = d.dunya(sahne.clientWidth * .45, sahne.clientHeight * .6); P[0] = { x: 0, y: 0 }; P[1] = { x: r ? Math.max(5, Math.round(r.x)) : 10, y: 0 }; } ciz(); },
    kapat() { Object.keys(acik).forEach(k => acik[k] = false); sn = 0; if (calisir) saat.querySelector('[data-s=git]').click(); saatYaz(); goster(); },
    birak() { delete N.t; }, // iz silindi: süre artık geçerli değil
    kare(dtDeney) { if (calisir && dtDeney > 0) { sn += dtDeney; saatYaz(); } if (acik.serit || acik.nokta) ciz(); },
  };
}
