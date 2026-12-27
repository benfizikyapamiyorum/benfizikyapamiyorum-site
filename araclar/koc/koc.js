/* 2028 Soru Koçu. Kaynak: araclar/koc/ ; sayfayı araclar/koc/uret.py üretir.
   Her soruda dört adım: soru ne istiyor, veri nerede, en kolay düşülen hata, çöz. Veri yalnızca bu tarayıcıda durur. */
(() => {
  'use strict';
  /*SORULAR*/
  // Sınıf sırasına göre tek liste (aynı sınıfta dosyadaki sıra korunur)
  const TUM = SORULAR.concat(SORULAR2).map((q, i) => [q, i]).sort((a, b) => a[0].sinif - b[0].sinif || a[1] - b[1]).map(x => x[0]);
  const BECERI = { grafik: 'Grafik okuma', tablo: 'Tablo okuma', deney: 'Deney yorumlama', tuzak: 'Tuzağı görme' };
  const KEY = 'bfy_soru_kocu_v1';
  const ADIM = ['Ne isteniyor', 'Veri', 'Tuzak', 'Çöz'];
  const SORU_ADIM = ['Soru senden ne istiyor?', 'Gereken veriyi nereden, nasıl okuyacaksın?', 'Bu soruda en kolay düşülen hata hangisi?', 'Şimdi çöz.'];
  const HARF = ['A', 'B', 'C', 'D', 'E'], ROMA = ['I', 'II', 'III', 'IV'];
  const kok = document.getElementById('kc-kok'); if (!kok) return;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let kayit = {}; try { kayit = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (x) { }
  const yaz = () => { try { localStorage.setItem(KEY, JSON.stringify(kayit)); } catch (x) { } };
  const karistir = n => { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const izle = (olay) => { try { if (window.BFY && window.BFY.track) window.BFY.track(olay); } catch (x) { } };
  let S = null; // açık soru durumu: {q, adim, sira[3], ilk[3], bitti, cevap}
  const F = { s: 0, b: '' }; // seçili sınıf ve beceri
  const uyan = () => TUM.filter(q => (!F.s || q.sinif === F.s) && (!F.b || q.beceri === F.b));
  // Haftanın sorusu: her pazartesi değişir, 30 hafta boyunca tekrar etmez
  const haftaninSorusu = () => { const d = new Date(), g = Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2026, 11, 28)) / 6048e5), n = TUM.length; return TUM[(((g * 7 + 16) % n) + n) % n]; };
  const durum = q => { const k = kayit[q.id]; return k ? (k.ok ? ['ok', 'Çözüldü ✓'] : ['tek', 'Tekrar dene']) : ['', 'Başla →']; };

  function listeHTML() {
    const L = uyan(), say = (f) => TUM.filter(f), oran = X => X.filter(q => kayit[q.id] && kayit[q.id].ok).length + '/' + X.length;
    const dugme = (tur, deger, ad, X, secili) => `<button type="button" data-f="${tur}" data-v="${deger}" aria-pressed="${secili}">${ad}<small>${oran(X)}</small></button>`;
    return `<div class="kc-liste-bas"><h2>Bir soru seç</h2><span>${oran(TUM)} soru doğru çözüldü</span></div>
      <div class="kc-suz" role="group" aria-label="Sınıf">${[0, 9, 10, 11].map(c => dugme('s', c, c ? c + '. sınıf' : 'Bütün sınıflar', say(q => !c || q.sinif === c), F.s === c)).join('')}</div>
      <div class="kc-suz" role="group" aria-label="Beceri">${['', ...Object.keys(BECERI)].map(b => dugme('b', b, b ? BECERI[b] : 'Bütün beceriler', say(q => !b || q.beceri === b), F.b === b)).join('')}</div>
      <p class="kc-suz-say" role="status">${L.length} soru${F.s || F.b ? ' bu seçime uyuyor' : ''}</p>
      <div class="kc-liste">${L.map(q => { const d = durum(q); return `<button type="button" class="kc-kart" data-ac="${q.id}"><small>${q.sinif}. sınıf · ${esc(q.unite)}</small><b>${esc(q.baslik)}</b><span>${BECERI[q.beceri]}</span><em class="${d[0]}">${d[1]}</em></button>`; }).join('')}</div>`;
  }

  function liste() {
    S = null;
    const h = haftaninSorusu(), hd = durum(h);
    kok.innerHTML = `<button type="button" class="kc-hafta" data-ac="${h.id}"><span class="kc-hafta-et">Haftanın sorusu</span><b>${esc(h.baslik)}</b><span class="kc-hafta-alt">${h.sinif}. sınıf · ${BECERI[h.beceri]}. Yeni soru her pazartesi.</span><em>${hd[0] ? hd[1] : 'Bu haftakini çöz →'}</em></button>
      <div class="kc-adimlar-ozet">${[['Soru ne istiyor?', 'Hesaba girmeden önce istenen şeyi tek cümleyle söyle.'], ['Veri nerede?', 'Grafikten, tablodan ya da şekilden neyi okuyacağını bul.'], ['Tuzak ne?', 'Çoğu öğrencinin düştüğü hatayı önceden gör.'], ['Şimdi çöz', 'Seçenekleri işaretle, adım adım çözümle karşılaştır.']].map((a, i) => `<div><i>${i + 1}</i><b>${a[0]}</b><span>${a[1]}</span></div>`).join('')}</div>
      <div id="kc-secim">${listeHTML()}</div>
      <aside class="kc-alt"><div><h2>Kâğıt üzerinde çalışmak istersen</h2><p>“2028 Tipi 10 Fizik Sorusu” PDF’i ücretsiz. Her konuda bir alıştığın soru, bir yeni tip soru ve adım adım çözüm var. Her konunun bağlam setleri Yapabilirim dijital kitabında.</p></div><div class="kc-alt-btn"><a class="kc-btn" href="ucretsiz/BFY-2028-Tipi-10-Fizik-Sorusu.pdf">10 soruluk PDF’i indir</a><a class="kc-btn ikincil" href="yks-2028-takip.html">YKS 2028 Takip</a></div></aside>`;
  }

  function ac(id) {
    const q = TUM.find(x => x.id === id); if (!q) return liste();
    if (!uyan().includes(q)) { F.s = 0; F.b = ''; } // haftanın sorusu ya da dış bağlantı seçimin dışındaysa seçim kalkar
    izle('koc_start');
    S = { q, adim: 0, sira: [karistir(3), karistir(3), karistir(3)], ilk: [null, null, null], yanlis: {}, bitti: false, cevap: null };
    ciz(); window.scrollTo({ top: kok.getBoundingClientRect().top + window.scrollY - 12, behavior: 'auto' });
  }
  // Sıradaki: seçime uyanlardan bundan sonraki ilk çözülmemiş soru; hepsi çözüldüyse sıradaki
  function siradaki() {
    const L = uyan(), i = L.indexOf(S.q), D = L.slice(i + 1).concat(L.slice(0, i));
    return D.find(q => !(kayit[q.id] && kayit[q.id].ok)) || D[0] || null;
  }

  function soruHTML(q) {
    let h = `<div class="kc-soru-et">${q.sinif}. sınıf · ${esc(q.unite)} · ${q.kod}</div>
      <details class="kc-klasik"><summary>Aynı konunun alıştığın sorusu</summary><p>${q.klasik.s}</p><p><b>Cevap:</b> ${q.klasik.c}</p></details>`;
    h += q.metin.map(p => `<p>${p}</p>`).join('');
    if (q.ciz) h += `<div class="kc-sekil kc-cizim">${SEKIL[q.ciz]()}</div>`;
    if (q.sekil) h += `<div class="kc-sekil"><img src="${q.sekil.src}" width="${q.sekil.w}" height="${q.sekil.h}" alt="${esc(q.sekil.alt)}" decoding="async"></div>`;
    if (q.tablo) h += `<div class="kc-tablo"><table><thead><tr>${q.tablo.bas.map(b => `<th>${b}</th>`).join('')}</tr></thead><tbody>${q.tablo.satir.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    if (q.ek) h += q.ek.map(p => `<p>${p}</p>`).join('');
    h += `<p class="kc-kok">${q.kok}</p>`;
    if (q.oncul) h += `<ol class="kc-oncul">${q.oncul.map((o, j) => `<li><b>${ROMA[j]}.</b><span>${o}</span></li>`).join('')}</ol>`;
    return h;
  }

  function kocHTML() {
    const q = S.q, a = S.adim;
    let h = `<ol class="kc-basamak" aria-hidden="true">${ADIM.map((x, j) => `<li data-d="${j < a || S.bitti ? 'bitti' : j === a ? 'simdi' : ''}">${j + 1} ${x}</li>`).join('')}</ol>
      <div class="kc-adim-no">ADIM ${a + 1} / 4</div><h2 id="kc-soru-bas">${a === 1 && q.adim2 ? q.adim2 : SORU_ADIM[a]}</h2>`;
    if (a < 3) {
      const sec = S.sira[a].map(n => ({ n, ...q.adimlar[a][n] })), dogruBulundu = S.ilk[a] !== null && S.gecti;
      h += `<div class="kc-sec" role="group" aria-labelledby="kc-soru-bas">${sec.map((s, j) => { const y = S.yanlis[a + '-' + s.n], d = dogruBulundu && s.d; return `<button type="button" data-sec="${s.n}" ${d ? 'data-s="dogru"' : y ? 'data-s="yanlis"' : dogruBulundu ? 'data-s="sonuk"' : ''} ${dogruBulundu || y ? 'disabled' : ''}><i aria-hidden="true">${d ? '✓' : y ? '✕' : HARF[j].toLowerCase()}</i><span>${s.t}</span></button>`; }).join('')}</div>`;
      h += `<div class="kc-geri-bildirim" role="status" aria-live="polite" data-t="${S.gb ? S.gb.t : ''}">${S.gb ? S.gb.h : ''}</div>`;
      if (dogruBulundu) h += `<div class="kc-devam"><button type="button" class="kc-btn" id="kc-ileri">${a === 2 ? 'Şimdi çöz →' : 'Devam →'}</button></div>`;
    } else {
      h += (q.secBas ? `<div class="kc-sec-bas">${q.secBas}</div>` : '') + `<div class="kc-sec" role="group" aria-labelledby="kc-soru-bas">${q.sec.map((s, j) => { const d = S.bitti && j === q.dogru, y = S.bitti && j === S.cevap && j !== q.dogru; return `<button type="button" data-cevap="${j}" ${d ? 'data-s="dogru"' : y ? 'data-s="yanlis"' : S.bitti ? 'data-s="sonuk"' : ''} ${S.bitti ? 'disabled' : ''}><i aria-hidden="true">${HARF[j]}</i><span>${s}</span></button>`; }).join('')}</div>`;
      if (S.bitti) {
        const ok = S.cevap === q.dogru, ilkSay = S.ilk.filter(x => x === true).length, sn = siradaki();
        h += `<div class="kc-geri-bildirim" role="status" aria-live="polite" data-t="${ok ? 'iyi' : 'kotu'}">${ok ? '<b>Doğru.</b> Cevap ' + HARF[q.dogru] + '.' : '<b>Bu değil.</b> Doğru cevap ' + HARF[q.dogru] + '. Çözümü oku, hangi adımda ayrıldığına bak.'}</div>
          <div class="kc-karne">${S.ilk.map((x, j) => `<span class="${x ? 'ok' : ''}">${j + 1}. adım: ${x ? 'ilk seferde' : 'sonraki denemede'}</span>`).join('')}<span class="${ok ? 'ok' : ''}">Cevap: ${ok ? 'doğru' : 'yanlış'}</span></div>
          <div class="kc-cozum"><h3>Adım adım çözüm</h3>${q.cozum.map(p => `<p>${p}</p>`).join('')}<div class="kc-olculen"><b>Bu soruda ölçülen:</b> ${esc(q.olculen)}</div></div>
          <div class="kc-devam">${sn ? `<button type="button" class="kc-btn" data-ac="${sn.id}">Sıradaki: ${esc(sn.baslik)} →</button>` : ''}<button type="button" class="kc-btn ikincil" id="kc-liste">Bütün sorular</button>${ok ? '' : `<button type="button" class="kc-btn ikincil" data-ac="${S.q.id}">Baştan dene</button>`}</div>
          <p class="kc-kitap">${ilkSay < 3 || !ok ? 'Bu konuda biraz daha çalışmak iyi olur. ' : ''}Bu konunun bütün soruları ve çözümleri: <a data-bfy-event="koc_kitap" href="calis/?sinif=${q.sinif}#/konu/${q.konu}/sorular" target="_blank" rel="noopener">Yapabilirim ${q.sinif} · konuyu aç</a>.</p>`;
      }
    }
    return h;
  }

  function ciz(yalnizKoc) {
    const q = S.q;
    if (!yalnizKoc) kok.innerHTML = `<div class="kc-ust"><button type="button" class="kc-geri" id="kc-liste">← Bütün sorular</button><span>${F.s ? F.s + '. sınıf · ' : ''}${F.b ? BECERI[F.b] + ' · ' : ''}Soru ${uyan().indexOf(q) + 1} / ${uyan().length}</span></div>
      <div class="kc-iki"><article class="kc-soru">${soruHTML(q)}</article><section class="kc-koc" id="kc-koc" aria-label="Koç"></section></div>`;
    document.getElementById('kc-koc').innerHTML = kocHTML();
  }

  document.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t || !kok.contains(t)) return;
    if (t.dataset.ac !== undefined) { const y = '#soru=' + t.dataset.ac; if (location.hash === y) ac(t.dataset.ac); else location.hash = y; return; }
    if (t.dataset.f) {
      if (t.dataset.f === 's') F.s = +t.dataset.v; else F.b = t.dataset.v;
      document.getElementById('kc-secim').innerHTML = listeHTML();
      const b = kok.querySelector(`[data-f="${t.dataset.f}"][data-v="${t.dataset.v}"]`); if (b) b.focus({ preventScroll: true }); return;
    }
    if (t.id === 'kc-liste') { history.pushState(null, '', location.pathname + location.search); listeyeDon(); return; }
    if (!S) return;
    if (t.dataset.sec !== undefined) {
      const a = S.adim, n = +t.dataset.sec, s = S.q.adimlar[a][n];
      if (S.ilk[a] === null) S.ilk[a] = !!s.d;
      if (s.d) { S.gecti = true; S.gb = { t: 'iyi', h: s.g.replace(/^([^.!?]+[.!?])/, '<b>$1</b>') }; }
      else { S.yanlis[a + '-' + n] = 1; S.gb = { t: 'kotu', h: '<b>Bu değil.</b> ' + s.g + ' Bir daha dene.' }; }
      ciz(true); const b = document.getElementById('kc-ileri'); if (b) b.focus({ preventScroll: true }); return;
    }
    if (t.id === 'kc-ileri') { S.adim++; S.gecti = false; S.gb = null; ciz(true); const k = document.getElementById('kc-koc'); if (window.innerWidth < 960) k.scrollIntoView({ block: 'start', behavior: 'auto' }); return; }
    if (t.dataset.cevap !== undefined && !S.bitti) {
      S.cevap = +t.dataset.cevap; S.bitti = true; izle('koc_complete');
      const ok = S.cevap === S.q.dogru; kayit[S.q.id] = { ok: ok || !!(kayit[S.q.id] && kayit[S.q.id].ok), t: Date.now() }; yaz();
      ciz(true);
    }
  });

  // Listeye dönünce açılan sorunun kartına gel (haftanın sorusundan ya da dışarıdan gelindiyse de aynı)
  function listeyeDon() { const id = S && S.q.id; liste(); const k = id && kok.querySelector(`.kc-kart[data-ac="${id}"]`); if (k) { k.scrollIntoView({ block: 'center', behavior: 'auto' }); k.focus({ preventScroll: true }); } }
  const adres = () => { const m = location.hash.match(/^#soru=([a-z]+)$/); return m ? m[1] : ''; };
  window.addEventListener('popstate', () => { const id = adres(); if (id) { if (!S || S.q.id !== id) ac(id); } else if (S) listeyeDon(); });
  window.addEventListener('hashchange', () => { const id = adres(); if (id && (!S || S.q.id !== id)) ac(id); });
  if (adres()) ac(adres()); else liste();
})();
