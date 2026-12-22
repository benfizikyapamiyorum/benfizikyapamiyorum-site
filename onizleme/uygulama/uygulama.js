/* Ben Fizik Yapamıyorum: uygulama ana menüsü (önizleme).
   İlerleme bu cihazda, hesaba göre ayrı tutulur (bfy_uyg_v1:<e-posta ya da misafir>). Kitap kayıtlarını yalnız OKUR. */
(function () {
'use strict';
const H = window.BFY_HESAP, V = window.BFY_UYG_VERI;
const $ = (s, k) => (k || document).querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const kacir = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const oku = (k, y) => { try { const v = JSON.parse(localStorage.getItem(k)); return v && typeof v === 'object' ? v : y; } catch (e) { return y; } };
const sakla = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
const bin = n => n.toLocaleString('tr-TR');

/* Karakter */
const GOZ = [[97, 172], [164, 172]];
const yuz = '<img src="logo.png" alt=""><svg viewBox="0 0 256 256" aria-hidden="true">' +
  GOZ.map(([x, y]) => `<ellipse class="kapak2" cx="${x}" cy="${y}" rx="26" ry="27" fill="#f3b61f"/>`).join('') +
  '<g class="mutlu">' + GOZ.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="26" fill="#fbc72b"/><path d="M${x - 15} ${y + 7}q15 -24 30 0" fill="none" stroke="#1b1b1b" stroke-width="8" stroke-linecap="round"/>`).join('') + '</g>' +
  '<g class="uzgun">' + GOZ.map(([x, y], i) => `<path d="M${x - 26} ${y - 2 + (i ? -14 : 0)}L${x + 26} ${y - 2 + (i ? 0 : -14)}A26 27 0 0 0 ${x - 26} ${y - 2 + (i ? -14 : 0)}Z" fill="#f3b61f"/>`).join('') + '</g></svg>';
$$('.bfy').forEach(e => { e.innerHTML = yuz; });
const his = (ad, k = $('#bfy')) => { if (!k) return; k.classList.remove('sevin', 'uzul'); void k.offsetWidth; k.classList.add(ad); setTimeout(() => k.classList.remove(ad), 1500); };
const soyle = t => { const s = $('#soz'), y = s.cloneNode(); y.textContent = t; s.replaceWith(y); };
const SAKA = ['Fizik yapamıyorum demeyi bırak, üç soru yeter.', 'Dokunma, gözlüğüm kayıyor!', 'Etki varsa tepki de var. Sen dokundun, ben zıpladım.', 'Elma düştü, Newton kalktı. Sıra sende.'];
let sk = 0;

/* Durum */
const ON = 'bfy_uyg_v1:', XP = { soru: 30, kitap: 20, oyun: 10 }, SEVIYE = 200, KITAP_HEDEF = 5, OYUN_SURE = 45;
const kim = () => H.eposta() || 'misafir';
const temiz = d => ({ sinif: +d.sinif || 0, xp: +d.xp || 0, soru: +d.soru || 0, gun: d.gun || {}, yanlis: Array.isArray(d.yanlis) ? d.yanlis : [], oyun: d.oyun || {}, lab: d.lab || {}, rozet: d.rozet || {}, kitap: Array.isArray(d.kitap) ? d.kitap : [] });
let D = temiz(oku(ON + kim(), {}));
const yazD = () => sakla(ON + kim(), D);
const gunAd = (t = new Date()) => t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0');
const gun = () => D.gun[gunAd()] || (D.gun[gunAd()] = {});
const tamamMi = g => !!(g && g.soru && g.kitap && g.oyun);
const gunSay = g => ['soru', 'kitap', 'oyun'].filter(k => g[k]).length;
function seri() { const t = new Date(); let n = 0; if (!tamamMi(D.gun[gunAd(t)])) t.setDate(t.getDate() - 1); while (tamamMi(D.gun[gunAd(t)])) { n++; t.setDate(t.getDate() - 1); } return n; }

/* Kitaplar */
const AD = { 9: 'Yapabilirim 9', 10: 'Yapabilirim 10', 11: 'Yapabilirim 11', 20: 'Yapabilirim TYT Maarif', 22: 'Yapabilirim YKS 2027 TYT', 23: 'Yapabilirim YKS 2027 AYT' };
const KIT = { 9: ['dj', '/calis/?sinif=9', '9', '#3d6f8f'], 10: ['dj', '/calis/?sinif=10', '10', '#7a4b8a'], 11: ['dj', '/calis/?sinif=11', '11', '#173f36'], 20: ['tyt', '/tyt/', 'TYT', '#b8742b'], 22: ['y27t', '/yks2027-tyt/', 'TYT', '#8a4a3a'], 23: ['y27a', '/yks2027-ayt/', 'AYT', '#35507a'] };
const KAYIT = { dj: 'bfy_dj_v1', tyt: 'bfy_tyt_v1', y27t: 'bfy_y27t_v1', y27a: 'bfy_y27a_v1' };
const konular = s => V.konular[KIT[s][0]].filter(k => KIT[s][0] !== 'dj' || k[0].startsWith(s + '.'));
let K = {};
function kitapOku() { K = {}; for (const u in KAYIT) K[u] = oku(KAYIT[u], {}); }
const sorulari = u => (K[u] && K[u].q && typeof K[u].q === 'object' ? K[u].q : {});
function kitapDurum(s) {
  const q = sorulari(KIT[s][0]); let c = 0, n = 0, son = 0, sonKonu = null;
  konular(s).forEach(k => { const ids = k[2].split(' '); n += ids.length; ids.forEach(i => { if (q[i]) { c++; if ((q[i].t || 0) >= son) { son = q[i].t || 0; sonKonu = k; } } }); });
  return { c, n, son, sonKonu, yuzde: n ? Math.round(100 * c / n) : 0 };
}
const kitapSoru = () => Object.keys(KAYIT).reduce((t, u) => t + Object.keys(sorulari(u)).length, 0);
function bugunKitap() { const b = new Date(); b.setHours(0, 0, 0, 0); let n = 0; for (const u in KAYIT) for (const r of Object.values(sorulari(u))) if (r && r.t >= +b) n++; return n; }
const benim = () => [...new Set([...D.kitap, ...H.cihazdakiler().map(l => l.sinif)])].filter(s => KIT[s]).sort((a, b) => a - b);
function devamBul() {
  const b = benim(), aday = (b.length ? b : [KIT[D.sinif] ? D.sinif : 20]).map(s => ({ s, d: kitapDurum(s) })).sort((x, y) => y.d.son - x.d.son || (y.s === D.sinif) - (x.s === D.sinif))[0];
  const konu = aday.d.sonKonu || konular(aday.s)[0], q = sorulari(KIT[aday.s][0]), ids = konu[2].split(' ');
  return { s: aday.s, konu, c: ids.filter(i => q[i]).length, n: ids.length, basladi: !!aday.d.sonKonu, var: b.includes(aday.s) };
}
/* Öğrencinin adı yalnız kitap lisansından okunur; öğretmen lisansı sayılmaz. */
function ad() {
  for (const l of H.cihazdakiler()) try {
    let t = l.jeton.split('.')[0].replace(/-/g, '+').replace(/_/g, '/'); while (t.length % 4) t += '=';
    const p = new TextDecoder().decode(Uint8Array.from(atob(t), c => c.charCodeAt(0))).split('|');
    if (p[0] === 'B2' && +p[2] === 1 && p[4]) return p[4].trim();
  } catch (e) { }
  return '';
}
const ilkAd = () => { const a = ad().split(/\s+/)[0]; return a ? a.charAt(0).toLocaleUpperCase('tr') + a.slice(1).toLocaleLowerCase('tr') : ''; };

/* Oyunlar ve laboratuvarlar: sitedeki gerçek sayfalar */
const OYUN = {
  sahin: ['Şahin Pist Yarışı', 'Sürtünme, fren, viraj', 'sahin-yaris'], roket: ['Roket İnişi', "Ay'a yumuşak in", 'roket-oyunu'],
  egik: ['Eğik Atış Nişancı', 'Balonları vur', 'egik-atis'], denizalti: ['Denizaltı Kaptanı', 'Kaldırma kuvveti', 'denizalti-kaptani'],
  mercek: ['Mercek Keskin Nişancı', 'Lazeri hedefe ulaştır', 'mercek-nisanci'], devre: ['Devre Ustası', 'Ampulü yak, patlatma', 'devre-ustasi'],
  grafik: ['Grafik Yarışı', 'Hız çizgisini tuttur', 'grafik-yarisi'], dusus: ['Düşüş Görevi', 'Önce tahmin et', 'dusus-gorevi']
};
const DIK = ['mercek', 'dusus'], ANAHTAR = Object.keys(OYUN);
const gunNo = () => { const t = new Date(); return Math.floor(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()) / 864e5); };
const gunOyun = () => ANAHTAR[gunNo() % ANAHTAR.length], haftaOyun = () => ANAHTAR[Math.floor((gunNo() + 3) / 7) % ANAHTAR.length];
const LAB = [['Çarpışma', 'Momentum ve enerji', 'carpisma'], ['Devre', 'Ohm yasası, seri ve paralel', 'devre'], ['Dalga', 'Dalga grafikleri ve duran dalga', 'dalga'], ['Vektör', 'Toplama ve bileşenler', 'vektor'], ['Optik', 'Mercek ve aynada ışın çizimi', 'optik'], ['Sarkaç', 'Enerji grafikleri ve sönüm', 'enerji-sarkac'], ['Eğik atış', 'İki atışı karşılaştır', 'egik-atis'], ['Hareket grafikleri', 'Konum, hız ve ivme', 'hareket-grafikleri'], ['Basınç ve kaldırma', 'Özkütle ve batan hacim', 'basinc-kaldirma'], ['Manyetik alan', 'Alan ölçümü', 'manyetik-alan']];

/* Rozetler: ad, nasıl kazanılır, çizim, koşul */
const say = o => Object.keys(o).length, tumSoru = () => D.soru + kitapSoru();
const ROZET = [
  ['İlk adım', 'İlk sorunu çöz.', '<path d="M5 13l4 4L19 7"/>', () => tumSoru() > 0],
  ['Hedef avcısı', 'Günlük hedefin üçünü de bitir.', '<path d="M6 21V4M6 4h11l-3 4 3 4H6"/>', () => Object.values(D.gun).some(tamamMi)],
  ['Üçte üç', 'Günün üç sorusunu da doğru çöz.', '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>', () => Object.values(D.gun).some(g => g.soru && g.d === 3)],
  ['Oyuncu', 'Üç farklı oyun oyna.', '<path d="M12 3c3 3 4 7 3 11H9c-1-4 0-8 3-11zM9 14l-3 4M15 14l3 4M12 17v3"/>', () => say(D.oyun) >= 3],
  ['Kâşif', 'Üç farklı laboratuvarı gez.', '<path d="M9 18h6M10 21h4M8 14a6 6 0 118 0c-1 1-1 2-1 4H9c0-2 0-3-1-4z"/>', () => say(D.lab) >= 3],
  ['5 gün seri', 'Günlük hedefini 5 gün üst üste bitir.', '<path d="M12 3c1 4 5 6 5 10a5 5 0 01-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-9z"/>', () => seri() >= 5],
  ['200 soru', 'Toplam 200 soru çöz.', '<path d="M7 4h10v5a5 5 0 01-10 0zM7 6H4c0 3 1 4 3 4M17 6h3c0 3-1 4-3 4M12 14v4M8 21h8"/>', () => tumSoru() >= 200],
  ['30 gün', 'Günlük hedefini 30 gün üst üste bitir.', '<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1L3.2 9.4l6.1-.8z"/>', () => seri() >= 30]
];
function rozetBak() { const y = []; ROZET.forEach(r => { if (!D.rozet[r[0]] && r[3]()) { D.rozet[r[0]] = gunAd(); y.push(r[0]); } }); return y; }

/* Çizim */
const sinifYazi = () => D.sinif === 12 ? '12. sınıf / YKS' : D.sinif + '. sınıf';
function ciz() {
  kitapOku(); const g = gun(), n = gunSay(g), s = seri(), a = ilkAd(), e = H.eposta();
  $$('[data-xp]').forEach(x => { x.textContent = bin(D.xp); }); $$('[data-seri]').forEach(x => { x.textContent = s; });
  $('#halka').style.strokeDashoffset = 150.8 * (1 - n / 3); $('#halka-y').textContent = n + '/3';
  $('#hedef-alt').textContent = n === 3 ? 'Bugün tamam, yarın görüşürüz.' : s ? `Üçünü bitir, serin ${s + 1} güne çıksın.` : 'Üçünü bitir, serini başlat.';
  $$('.gorev').forEach(x => x.classList.toggle('tamam', !!g[x.dataset.g]));
  $('#g-soru').textContent = g.soru ? `${g.d} doğru` : (g.c && g.c.length) ? `${g.c.length}/3 çözüldü` : 'Yaklaşık 2 dakika';
  $('#g-kitap').textContent = g.kitap ? 'Bugünkü tamam' : `Bugün ${Math.min(bugunKitap(), KITAP_HEDEF)}/${KITAP_HEDEF}`;
  $('#g-oyun').textContent = g.oyun ? 'Bugünkü tamam' : 'Bugünkü: ' + OYUN[gunOyun()][0]; $('#g-oyun-dugme').dataset.ac = 'oyun:' + gunOyun();
  const v = devamBul(); $('#devam-baslik').textContent = v.basladi ? 'Kaldığın yerden' : 'Buradan başla';
  $('#devam-ad').textContent = v.konu[1]; $('#devam-alt').textContent = `${AD[v.s]}, ${v.c}/${v.n} soru`;
  setTimeout(() => { $('#devam-cubuk').style.width = Math.round(100 * v.c / v.n) + '%'; }, 60);
  haftaCiz(); kitapCiz(v);
  $('#ben-ad').textContent = ad() || (e ? 'Hesabım' : 'Misafir'); $('#ben-alt').textContent = e || 'Giriş yapılmadı';
  $('#avatar').textContent = (a || e || 'M').charAt(0).toLocaleUpperCase('tr');
  const sv = Math.floor(D.xp / SEVIYE) + 1; $('#sev-ad').textContent = 'Seviye ' + sv; $('#sev-cubuk').style.width = (D.xp % SEVIYE) / SEVIYE * 100 + '%';
  $('#sev-yazi').textContent = `Seviye ${sv + 1} için ${SEVIYE - D.xp % SEVIYE} XP kaldı`; $('#soru-say').textContent = bin(tumSoru());
  $('#ben-sinif').textContent = D.sinif ? sinifYazi() : 'Seçilmedi';
  $('#hesap-yazi').textContent = e ? 'Çıkış yap' : 'Giriş yap'; $('#hesap-alt').textContent = e ? 'Kitapların bu cihazda açık kalır' : 'Kitapların kendiliğinden gelsin';
  $('#rozetler').innerHTML = ROZET.map((r, i) => `<button class="rz ${D.rozet[r[0]] ? '' : 'kilit'}" data-ac="rozet:${i}"><i><svg viewBox="0 0 24 24" aria-hidden="true">${r[2]}</svg></i>${r[0]}</button>`).join('');
}
function haftaCiz() {
  const b = new Date(), i0 = (b.getDay() + 6) % 7;
  $('#hafta').innerHTML = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'].map((x, i) => {
    const t = new Date(b.getFullYear(), b.getMonth(), b.getDate() - i0 + i), ok = tamamMi(D.gun[gunAd(t)]);
    return `<div class="${ok ? 'd' : i === i0 ? 'b' : ''}"><b>${ok ? '✓' : t.getDate()}</b>${i === i0 ? 'Bugün' : x}</div>`;
  }).join('');
}
const kapak = s => `<span class="kapak" style="background:${KIT[s][3]}">${KIT[s][2]}</span>`;
function kitapCiz(v) {
  const b = benim();
  $('#kitap-soz').textContent = !b.length ? 'Kitabın yoksa da her konudan 4 soru benden.' : v.basladi && v.c < v.n ? `${v.konu[1]} konusunda ${v.n - v.c} soru kaldı. Devam mı?` : 'Hangisinden başlayalım?';
  $('#kitaplar').innerHTML = b.map(s => { const d = kitapDurum(s); return `<button class="kart kitap" data-ac="ackitap:${s}">${kapak(s)}<span style="flex:1"><strong>${AD[s]}</strong><span class="soluk">${d.c ? `${bin(d.c)} soru çözüldü, %${d.yuzde}` : 'Henüz başlamadın'}</span><div class="ince"><i style="width:${d.yuzde}%"></i></div></span></button>`; }).join('');
  const x = [9, 10, 11, 20].filter(s => !b.includes(s)); $('#dene-alan').hidden = !x.length;
  $('#dene').innerHTML = x.map(s => `<button class="kart kitap" data-ac="ackitap:${s}">${kapak(s)}<span style="flex:1"><strong>${AD[s]}</strong><span class="soluk">Her konudan 4 soru ücretsiz</span></span><span class="ok">›</span></button>`).join('');
}
const oyunKart = (k, b) => `<button class="oyna-kart ${b ? 'buyuk' : ''}" data-ac="oyun:${k}"><img src="oyun/${k}.webp" alt="" loading="lazy">${b ? '<span class="etiket">Haftanın oyunu</span>' : ''}<span class="yazi"><strong>${OYUN[k][0]}</strong><span>${OYUN[k][1]}</span></span></button>`;
$('#buyuk-oyun').innerHTML = oyunKart(haftaOyun(), 1);
$('#oyunlar').innerHTML = ANAHTAR.filter(k => k !== haftaOyun()).map(k => oyunKart(k)).join('');
$('#lablar').innerHTML = LAB.map((l, i) => `<button class="kart" data-ac="lab:${i}"><span><strong>${l[0]}</strong><span class="soluk">${l[1]}</span></span><span class="ok">›</span></button>`).join('');

/* Görev bitince */
const SOZ = { 1: 'Biri tamam! Isındık.', 2: 'Son bir iş kaldı, bırakma.' };
function bitir(is) {
  const g = gun(); if (g[is]) { ciz(); return; }
  g[is] = 1; D.xp += XP[is]; if (is === 'soru') D.soru += 3;
  kitapOku(); const yeni = rozetBak(); yazD(); sekme('bugun'); ciz();
  const f = document.createElement('div'); f.className = 'artixp'; f.textContent = `+${XP[is]} XP`; $('.app').append(f); setTimeout(() => f.remove(), 1200);
  his('sevin');
  if (tamamMi(g)) { soyle('Üçte üç! Seninle gurur duyuyorum.'); setTimeout(() => kutla(yeni), 1100); }
  else soyle(yeni.length ? `Yeni rozet: ${yeni[0]}!` : SOZ[gunSay(g)]);
}
function kutla(yeni) {
  const r = ['#f1ca75', '#e8825f', '#fffefa', '#7fc7a6', '#6db3d6'];
  $$('.konfeti').forEach(k => k.remove());
  for (let i = 0; i < 46; i++) { const k = document.createElement('i'); k.className = 'konfeti'; k.style.cssText = `left:${Math.random() * 100}%;background:${r[i % 5]};animation-duration:${2.4 + Math.random() * 2.4}s;animation-delay:${-Math.random() * 3}s`; $('#bayram').prepend(k); }
  $('#b-alt').textContent = yeni.length ? 'Yeni rozet: ' + yeni.join(', ') : 'Yarın yeni üç soru seni bekliyor.';
  $('#bayram').classList.add('acik'); $('#bayram-kapat').focus({ preventScroll: true });
}
$('#bayram-kapat').addEventListener('click', () => { $('#bayram').classList.remove('acik'); $$('.konfeti').forEach(k => k.remove()); });
/* Kitaptan ya da arka plandan dönünce: 5 soru doldu mu, gün değişti mi? */
function tazele() { kitapOku(); if (!gun().kitap && bugunKitap() >= KITAP_HEDEF) return bitir('kitap'); if (rozetBak().length) yazD(); ciz(); }
document.addEventListener('visibilitychange', () => { if (!document.hidden && !$('#pencere').classList.contains('acik')) tazele(); });

/* Tam ekran pencere: kitap, oyun, laboratuvar */
let P = null;
/* Oyun ve laboratuvar sayfaları sitede yaşar. Pencerede uygulama görünümü (pencere.css) eklenir, sayfalar değişmez. */
const bekle = '<div class="yukle"><div class="bfy sevin"></div><p>Hazırlanıyor…</p></div>';
function giydir(f, tur) {
  const ek = () => {
    let d; try { d = f.contentDocument; } catch (e) { return; }
    if (!d || !d.head || d.URL === 'about:blank') return;
    if (tur && !d.getElementById('bfy-uyg')) {
      const l = d.createElement('link'); l.id = 'bfy-uyg'; l.rel = 'stylesheet'; l.href = '/onizleme/uygulama/pencere.css?v=1';
      d.documentElement.classList.add('uyg-' + tur); (d.body || d.head).append(l);
    }
    const s = tur === 'oyun' && d.querySelector('.stage-wrap');
    if (s && !d.documentElement.classList.contains('kalip')) { d.documentElement.classList.add('kalip'); (d.getElementById('fsWrap') || s).classList.add('stage-fs'); }
  };
  const z = setInterval(() => { if (!f.isConnected) return clearInterval(z); ek(); }, 50);
  const ac = () => { const y = $('#p-ic .yukle'); if (y) { y.classList.add('bitti'); setTimeout(() => y.remove(), 350); } };
  f.addEventListener('load', () => { ek(); try { f.contentWindow.dispatchEvent(new Event('resize')); } catch (e) { } yardimHazirla(f); setTimeout(ac, 350); });
  setTimeout(ac, 9000);
}
/* "?" düğmesi: sayfanın kendi açıklaması, sade metin olarak. */
let yardim = '';
function yardimHazirla(f) {
  yardim = ''; let d; try { d = f.contentDocument; } catch (e) { }
  if (P && P.tur && d) {
    const al = s => [...d.querySelectorAll(s)].map(e => e.textContent.replace(/\s+/g, ' ').trim()).filter(Boolean);
    const p = [...al('.help>span:last-child,.lab-help,.game-head p,#ovlStart>p,.intro-desc,.intro>div>p,.lede')].filter((x, i, l) => l.indexOf(x) === i).map(x => `<p>${kacir(x.replace(/^\W*Nasıl kullanılır:\s*/, ''))}</p>`).join('');
    const l = al('.discover li,.container>div:not([class]):not([id]) li,.story section p').slice(0, 5).map(x => `<li>${kacir(x)}</li>`).join('');
    yardim = p + (l ? `<h4>Neyi keşfedeceksin?</h4><ul>${l}</ul>` : '');
  }
  $('#p-yardim').hidden = !yardim;
}
function pencere(ad, yol, sec) {
  kapat(); clearInterval(P && P.z); const oyun = sec && sec.oyun, tur = !sec ? '' : oyun === 'dusus' ? 'dusus' : oyun ? 'oyun' : 'lab';
  $('#p-ad').textContent = ad; $('#p-sure').textContent = ''; $('#p-yardim').hidden = true;
  $('#p-ic').innerHTML = `<iframe title="${kacir(ad)}" src="${kacir(yol)}" allow="fullscreen; autoplay; accelerometer; gyroscope" allowfullscreen></iframe>` + bekle + (oyun && !DIK.includes(oyun) ? '<div class="cevir"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2.5" width="10" height="19" rx="2.4"/><path d="M11 18.8h2"/></svg><h3>Telefonu yan çevir</h3><p>Bu oyun yan ekranda daha rahat oynanır.</p><button class="dugme" id="p-dik">Dik devam et</button></div>' : '');
  $('#p-ic .bfy').innerHTML = yuz; $('#pencere').dataset.tur = tur;
  $('#pencere').classList.remove('dik'); $('#pencere').classList.add('acik');
  P = { oyun, tur, sn: 0 }; giydir($('#p-ic iframe'), tur);
  if (oyun && !gun().oyun) {
    const yaz = () => { $('#p-sure').textContent = P.sn >= OYUN_SURE ? 'Görev tamam ✓' : `${OYUN_SURE - P.sn} sn`; }; yaz();
    P.z = setInterval(() => { const c = $('#p-ic .cevir'); if (document.hidden || (c && getComputedStyle(c).display !== 'none')) return; if (P.sn < OYUN_SURE) { P.sn++; yaz(); } }, 1000);
  }
}
function pencereKapat() {
  const p = P; if (!p) return; clearInterval(p.z); P = null;
  $('#pencere').classList.remove('acik'); $('#p-ic').innerHTML = '';
  if (p.oyun && p.sn >= OYUN_SURE) return bitir('oyun');
  tazele();
}
$('#p-cik').addEventListener('click', pencereKapat);
$('#p-yardim').addEventListener('click', () => ac(`<h3 id="c-baslik">${kacir($('#p-ad').textContent)}</h3><div class="yardim">${yardim}</div><button class="dugme" data-kapat>Anladım</button>`));
/* 9, 10 ve 11 aynı kitap dosyasıdır; kitap son seçilen sınıfı kaydından okur. Yalnız o seçim değiştirilir. */
function kitapAc(s, konu) {
  if (KIT[s][0] === 'dj') try { const k = JSON.parse(localStorage.getItem(KAYIT.dj) || '{}'); if (k && typeof k === 'object' && k.sinif !== s) { k.sinif = s; localStorage.setItem(KAYIT.dj, JSON.stringify(k)); } } catch (e) { }
  pencere(AD[s], KIT[s][1] + (konu ? `#/konu/${konu}/sorular` : ''));
}

/* Sekmeler ve çekmece */
function sekme(a) { $$('nav button').forEach(b => b.setAttribute('aria-selected', b.dataset.sekme === a)); $$('.ekran').forEach(e => e.classList.toggle('acik', e.id === 'e-' + a)); $('#e-' + a).scrollTop = 0; }
$$('nav button').forEach(b => b.addEventListener('click', () => sekme(b.dataset.sekme)));
function ac(h) { $('#c-ic').innerHTML = h; $('#cekmece').scrollTop = 0; $('#perde').classList.add('acik'); $('#cekmece').classList.add('acik'); $$('#c-ic .bfy').forEach(e => { e.innerHTML = yuz; }); }
function kapat() { $('#perde').classList.remove('acik'); $('#cekmece').classList.remove('acik'); if (!P) ciz(); }
$('#perde').addEventListener('click', kapat);
document.addEventListener('keydown', e => { if (e.key === 'Escape') { if ($('#cekmece').classList.contains('acik')) kapat(); $('#bayram').classList.remove('acik'); } });
const bilgi = (b, p, d) => `<h3 id="c-baslik">${b}</h3><p>${p}</p>${d || '<button class="dugme" data-kapat>Tamam</button>'}`;

/* Günün 3 sorusu: önceki günlerde yanlış yapılan bir soru başa gelir; gerisi sırayla döner. */
const HAVUZ = () => D.sinif === 12 ? [...V.sorular[9], ...V.sorular[10], ...V.sorular[11]] : V.sorular[D.sinif] || V.sorular[9];
const karma = (id) => { let h = 2166136261; for (const c of id) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const bul = id => { for (const s in V.sorular) { const q = V.sorular[s].find(x => x.id === id); if (q) return q; } return null; };
function gunSorular() {
  const g = gun();
  if (!g.s || !g.s.every(bul)) {
    const h = HAVUZ().slice().sort((a, b) => karma(a.id) - karma(b.id)), y = D.yanlis.map(bul).find(Boolean), l = y ? [y.id] : [];
    for (let i = gunNo() * 3; l.length < 3; i++) { const id = h[i % h.length].id; if (!l.includes(id)) l.push(id); }
    g.s = l; g.c = []; yazD();
  }
  return g.s.map(bul);
}
const solo = t => `<div class="solo"><div class="bfy"></div><div class="balon"><span id="c-soz">${t}</span></div></div>`;
function soruCiz() {
  const L = gunSorular(), g = gun(), n = g.c.length; if (n >= 3) return sonuc();
  const q = L[n];
  ac('<div class="ilerle">' + L.map((_, i) => `<i class="${i <= n ? 'd' : ''}"></i>`).join('') + '</div>' + solo(D.yanlis.includes(q.id) ? 'Bunu geçen sefer kaçırmıştın.' : ['Kolaydan başlayalım.', 'Güzel gidiyorsun.', 'Son soru. Acele etme.'][n]) +
    `<h3 id="c-baslik" class="soru-m">${kacir(q.s)}</h3>` + q.c.map((c, i) => `<button class="sik" data-i="${i}"><b>${'ABCDE'[i]}</b><span>${kacir(c)}</span></button>`).join('') + '<div id="acik"></div>');
}
function cevapla(i) {
  const g = gun(), q = gunSorular()[g.c.length], ok = i === q.d; g.c.push(i);
  if (ok) D.yanlis = D.yanlis.filter(x => x !== q.id); else if (!D.yanlis.includes(q.id)) D.yanlis = [...D.yanlis, q.id].slice(-30);
  yazD();
  $$('.sik').forEach((x, j) => { x.disabled = true; if (j === q.d) x.classList.add('dogru'); else if (j === i) x.classList.add('yanlis'); });
  his(ok ? 'sevin' : 'uzul', $('#c-ic .bfy')); $('#c-soz').textContent = ok ? 'İşte bu!' : 'Olsun, bak neden:';
  $('#acik').innerHTML = `<div class="aciklama">${kacir(q.a)}</div><button class="dugme" id="sonraki">${g.c.length < 3 ? 'Sonraki soru' : 'Bitir'}</button>`;
  $('#sonraki').addEventListener('click', soruCiz); $('#sonraki').scrollIntoView({ block: 'nearest' });
}
function sonuc() {
  const g = gun(), L = gunSorular(), d = L.filter((q, i) => g.c[i] === q.d).length; g.d = d; yazD();
  ac(`<div class="kutla"><div class="daire">${d}/3</div><h3 id="c-baslik">${d === 3 ? 'Üçte üç!' : d ? 'Bugünkü sorular tamam.' : 'Olsun, öğrendin.'}</h3><p class="soluk">${d === 3 ? 'Hepsi doğru.' : 'Kaçırdığın soru yarın yeniden gelecek.'}</p></div>` + (g.soru ? '<button class="dugme" data-kapat>Tamam</button>' : '<button class="dugme" data-odul>30 XP\'yi al</button>'));
}

const SAYFA = {
  soru: () => soruCiz(),
  devam: () => { const v = devamBul(); kitapAc(v.s, v.konu[0]); },
  ackitap: s => kitapAc(+s),
  hesap: () => ac(H.eposta()
    ? bilgi('Kitabını göremiyor musun?', 'Kitaplar hesabına bağlıdır. Kitabı başka bir e-postayla aldıysan onunla giriş yap.', `<div class="aciklama">Şu an ${kacir(H.eposta())} ile giriş yaptın.</div><a class="dugme" style="text-decoration:none" href="/onizleme/hesap.html">Kitabımı hesabıma bağla</a><button class="dugme ikincil" data-kapat>Kapat</button>`)
    : bilgi('Kitabını göremiyor musun?', 'Kitabını bağladığın hesapla giriş yap, burada kendiliğinden görünsün.', '<button class="dugme" data-giris>Giriş yap</button><button class="dugme ikincil" data-kapat>Kapat</button>')),
  oyun: k => ac(`<img class="oyun-resim" src="oyun/${k}.webp" alt="">` + bilgi(OYUN[k][0], OYUN[k][1] + '. ' + (DIK.includes(k) ? 'Telefonu dik tutarak oynanır.' : 'Telefonu yan çevirerek oynanır.') + (gun().oyun ? '' : ` ${OYUN_SURE} saniye oynayınca günün oyun görevi tamamlanır.`), `<button class="dugme" data-oynat="${k}">Oyna</button>`)),
  lab: i => { D.lab[LAB[i][2]] = 1; rozetBak(); yazD(); pencere(LAB[i][0], '/' + LAB[i][2] + '-laboratuvari.html', {}); },
  rozet: i => { const r = ROZET[i], v = D.rozet[r[0]]; ac(`<div class="kutla"><div class="buyuk-rz ${v ? '' : 'kilit'}"><svg viewBox="0 0 24 24" aria-hidden="true">${r[2]}</svg></div><h3 id="c-baslik">${r[0]}</h3><p>${r[1]}</p><p class="soluk">${v ? 'Kazandın.' : 'Henüz kazanılmadı.'}</p></div><button class="dugme" data-kapat>Tamam</button>`); }
};
document.addEventListener('click', e => {
  const h = s => e.target.closest(s), t = h('[data-ac]');
  if (t) { const [a, p] = t.dataset.ac.split(':'); return SAYFA[a](p); }
  const o = h('[data-oynat]'); if (o) { const k = o.dataset.oynat; D.oyun[k] = 1; rozetBak(); yazD(); return pencere(OYUN[k][0], '/' + OYUN[k][2] + '.html', { oyun: k }); }
  if (h('#p-dik')) return $('#pencere').classList.add('dik');
  if (h('[data-odul]')) { kapat(); return bitir('soru'); }
  if (h('[data-giris]')) { kapat(); return girisAc(); }
  if (h('[data-kapat]')) return kapat();
  if (h('#bfy')) { his('sevin'); return soyle(SAKA[sk++ % SAKA.length]); }
  const s = h('.sik'); if (s && !s.disabled) return cevapla(+s.dataset.i);
  const n = h('[data-sinif]'); if (n) { const g = gun(); if (D.sinif !== +n.dataset.sinif && !g.soru && !(g.c && g.c.length)) delete g.s; D.sinif = +n.dataset.sinif; yazD(); $('#k-sinif').classList.remove('acik'); selam(); return ciz(); }
});

/* Giriş */
const dur = (t, k) => { const e = $('#d-giris'); e.textContent = t || ''; e.className = 'durum' + (k ? ' hata' : ''); };
let eposta = '';
function girisAc() { $('#f-kod').hidden = true; $('#f-eposta').hidden = false; dur(''); $('#k-giris').classList.add('acik'); }
const isle = (f, is) => { const b = $('button[type=submit]', f); b.disabled = true; is().catch(h => dur(h.message, 1)).then(() => { b.disabled = false; }); };
$('#f-eposta').addEventListener('submit', e => { e.preventDefault(); isle(e.target, () => { eposta = $('#eposta').value.trim(); dur('Kod gönderiliyor…'); return H.kodIste(eposta).then(() => { $('#f-eposta').hidden = true; $('#f-kod').hidden = false; dur(eposta + ' adresine kod gönderdik. Gelmediyse spam klasörüne de bak.'); $('#kod').focus(); }); }); });
$('#f-kod').addEventListener('submit', e => { e.preventDefault(); isle(e.target, () => { const m = D; dur('Kontrol ediliyor…'); return H.kodDogrula(eposta, $('#kod').value).then(() => {
  $('#kod').value = ''; const eski = localStorage.getItem(ON + kim()); D = temiz(eski ? oku(ON + kim(), {}) : JSON.parse(JSON.stringify(m))); yazD();
  if (!eski) try { localStorage.removeItem(ON + 'misafir'); } catch (x) { } // misafirken yapılanlar hesaba geçti
  $('#k-giris').classList.remove('acik'); return getir().then(basla);
}); }); });
$('#baska').addEventListener('click', girisAc);
$('#misafir').addEventListener('click', () => { $('#k-giris').classList.remove('acik'); D.misafir = 1; try { sessionStorage.setItem('bfy_uyg_misafir', '1'); } catch (e) { } basla(); });
$('#sinif-degis').addEventListener('click', () => $('#k-sinif').classList.add('acik'));
$('#hesap-dugme').addEventListener('click', () => { if (!H.eposta()) return girisAc(); H.cikis(); /* oturum hemen silinir, sunucu yanıtı beklenmez */ D = temiz(oku(ON + kim(), {})); sekme('bugun'); ciz(); girisAc(); });

function getir() {
  if (!H.eposta()) return Promise.resolve();
  const e = $('#d-kitap'); e.className = 'durum'; e.textContent = D.kitap.length ? '' : 'Kitapların getiriliyor…';
  return H.cihazaGetir().then(r => { D.kitap = r.lisanslar.map(l => l.sinif); yazD(); e.textContent = ''; }, h => {
    if (!H.eposta()) { D = temiz(oku(ON + kim(), {})); girisAc(); return; }
    e.className = 'durum hata'; e.textContent = h.message;
  }).then(ciz);
}
function selam() { const a = ilkAd(), n = gunSay(gun()); soyle((a ? `Selam ${a}! ` : 'Selam! ') + (n === 3 ? 'Bugünkü işlerin tamam.' : n ? `Bugün ${3 - n} iş kaldı.` : 'Bugün üç küçük iş var.')); }
function basla() { ciz(); selam(); if (!D.sinif) $('#k-sinif').classList.add('acik'); else tazele(); }

let misafir = false; try { misafir = !!sessionStorage.getItem('bfy_uyg_misafir'); } catch (e) { }
if (!H.eposta() && !misafir && !D.sinif) { ciz(); girisAc(); } else { basla(); getir(); }
})();
