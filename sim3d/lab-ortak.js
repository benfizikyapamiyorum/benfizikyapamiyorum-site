// BFY · Simülasyon panelinin laboratuvarlar arası ortak işleri: denetim kaydı, bildirim, değer kutusu, defter, görevler.
import { ikon, ikonlar, sayi, secim, sekmeler, tr } from './panel.js?v=2';
export { ikon, tr };
import { araclar } from './panel.js?v=2';
const $ = id => document.getElementById(id);

let bT = 0;
export function bildir(m, ms = 3600) { const e = $('toast'); e.textContent = m; e.classList.add('on'); clearTimeout(bT); bT = setTimeout(() => e.classList.remove('on'), ms); }

/* Denetimler tek yerde tutulur: "Deneyi kur", görevler ve "Baştan başla" hepsini adıyla ayarlar */
export function denetimler() {
  const D = {}, ilk = {}, ekle = (ad, d) => { D[ad] = d; ilk[ad] = d.oku(); };
  const o = {
    sayi(ad, ver) { const el = document.querySelector(`[data-sayi="${ad}"]`); let v = +el.dataset.deger; const s = sayi(el, n => { v = n; ver(n, true); o.elle(ad); }); ekle(ad, { oku: () => v, goster(n) { v = n; s.ayarla(n); }, yaz(n) { v = n; s.ayarla(n); ver(n); }, kilit: s.kilit }); },
    secim(ad, ver) { const el = $('sec-' + ad); let v = el.querySelector('.on').dataset.v; const s = secim(el, n => { v = n; ver(n, true); o.elle(ad); }); ekle(ad, { oku: () => v, goster(n) { v = n; s.ayarla(n); }, yaz(n) { v = n; s.ayarla(n); ver(n); } }); },
    kutu(ad, ver) { const el = $('i-' + ad); el.addEventListener('change', () => { ver(el.checked, true); o.elle(ad); }); ekle(ad, { oku: () => el.checked, goster(n) { el.checked = n; }, yaz(n) { el.checked = n; ver(n); } }); },
    elle() { }, // kullanıcı bir ayarı değiştirince
    oku: ad => D[ad].oku(), goster(ad, v) { D[ad].goster(v); }, kilit(ad, k) { D[ad].kilit(k); },
    ayarla(a) { for (const k in a) if (D[k]) D[k].yaz(a[k]); },
    bastan(a = {}) { o.ayarla({ ...ilk, ...a }); },
  };
  return o;
}

export function dugme(el, ik, yazi) { const k = ik + yazi; if (el._k === k) return; el._k = k; el.innerHTML = ikon(ik) + (yazi ? `<span>${yazi}</span>` : ''); }

let vSon = '';
export function veri(L) { const e = $('veri'); if (!L || !L.length) { e.hidden = true; return; } e.hidden = false; const h = L.map(a => `<dt>${a[0]}</dt><dd>${a[1]}</dd>`).join(''); if (h !== vSon) e.innerHTML = vSon = h; }
export function tablo(el, L) { const h = L.map(a => `<tr><td>${a[0]}</td><td>${a[1]}</td></tr>`).join(''); if (el._h !== h) el.innerHTML = el._h = h; }

/* Ölçüm defteri: öğrenci o anki değerleri kaydeder, tabloda karşılaştırır */
export function defter(kolon, satir) {
  const K = [], el = $('kayitlar'); let no = 0;
  const yaz = () => { el.innerHTML = K.length ? `<table><thead><tr><th>No</th>${kolon.map(k => `<th>${k}</th>`).join('')}</tr></thead><tbody>${K.map(k => `<tr><td>${k[0]}</td>${k[1].map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table>` : '<p>Bir ölçüm yapınca “Kaydet”e bas. Son altı ölçüm burada yan yana durur.</p>'; };
  $('btn-kaydet').onclick = () => { const s = satir(); if (!s) return; K.push([++no, s]); if (K.length > 6) K.shift(); yaz(); };
  $('btn-defter-sil').onclick = () => { K.length = 0; no = 0; yaz(); };
  yaz(); return { bosalt() { K.length = 0; no = 0; yaz(); } };
}

/* Görevler: {m: soru, kur: başlangıç ayarı, bak() -> true | ipucu yazısı} */
export function gorevler(L, kur) {
  let i = 0; const bitti = new Set(), son = $('m-sonuc');
  const dizi = () => { $('m-sira').textContent = `${i + 1} / ${L.length}`; $('m-dizi').innerHTML = L.map((_, k) => `<i class="${k === i ? 'simdi' : bitti.has(k) ? 'bitti' : ''}"></i>`).join(''); };
  const ac = n => { i = n; $('m-text').innerHTML = L[i].m; son.hidden = true; $('btn-kontrol').disabled = false; dizi(); kur(L[i].kur || {}); };
  $('btn-kontrol').onclick = () => { const s = L[i].bak(), ok = s === true; son.hidden = false; son.className = 'sonuc ' + (ok ? 'iyi' : 'kotu'); son.innerHTML = ok ? '<b>Doğru.</b> ' + (L[i].neden || '') : s; if (ok) { bitti.add(i); $('btn-kontrol').disabled = true; L[i].sonra && L[i].sonra(); } dizi(); };
  $('btn-sonraki').onclick = () => ac((i + 1) % L.length);
  return { ac: () => ac(i), L };
}

/* Sekmeler ve "Deneyi kur" düğmeleri. degis(sekme) her sekme açılışında çağrılır. */
export function kabuk(W, { degis, kur }) {
  ikonlar(); const kok = $('a3-wrap'), s = sekmeler(kok, degis); s.ac('kesfet');
  document.querySelectorAll('[data-kur]').forEach(b => b.addEventListener('click', () => { const k = JSON.parse(b.dataset.kur), ad = k.sekme || 'kesfet'; if (kok.dataset.sekme !== ad) { s.ac(ad); degis(ad); } kur(k.ayar); kok.scrollIntoView({ behavior: 'smooth', block: 'start' }); }));
  W.bindFullscreen($('btn-tam'));
  return { ac(ad) { if (kok.dataset.sekme !== ad) { s.ac(ad); degis(ad); } }, get simdi() { return kok.dataset.sekme; } };
}

/* Şerit metre, ölçüm noktası ve kronometreyi sahnedeki bir düzleme bağlar.
   eksen 'z': dik düzlem (x, y); eksen 'y': yatay düzlem (x, −z). konum: düzlemin yeri. */
export function aracKur(W, THREE, D, { eksen, konum, tut = ['serit', 'saat'], ...o }) {
  const sahne = $('stage'), t = new THREE.Vector3(), rc = new THREE.Raycaster(), v2 = new THREE.Vector2(), pl = new THREE.Plane(new THREE.Vector3(0, eksen === 'y' ? 1 : 0, eksen === 'y' ? 0 : 1), -konum);
  const a = araclar(sahne, { taban: -1e4, noktalar: () => [], yol: () => [], ...o,
    ekran: (x, y) => W.toScreen(eksen === 'y' ? t.set(x, konum, -y) : t.set(x, y, konum)),
    dunya: (px, py) => { rc.setFromCamera(v2.set(px / sahne.clientWidth * 2 - 1, 1 - py / sahne.clientHeight * 2), W.camera); return rc.ray.intersectPlane(pl, t) ? (eksen === 'y' ? { x: t.x, y: -t.z } : { x: t.x, y: t.y }) : null; } });
  for (const k of tut) D.kutu(k, v => a.ac(k, v));
  return { kare: a.kare, kapat() { a.kapat(); tut.forEach(k => D.goster(k, false)); } };
}
