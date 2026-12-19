/* 2028 Soru Koçu. Kaynak: araclar/koc/ ; sayfayı araclar/koc/uret.py üretir.
   Her soruda dört adım: soru ne istiyor, veri nerede, en kolay düşülen hata, çöz. Veri yalnızca bu tarayıcıda durur. */
(() => {
  'use strict';
  /*SORULAR*/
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
  let S = null; // açık soru durumu: {q, i (soru sırası), adim, sira[3], ilk[3], secilen, bitti, cevap}

  function liste() {
    S = null;
    const cozulen = SORULAR.filter(q => kayit[q.id]).length;
    kok.innerHTML = `<div class="kc-adimlar-ozet">${[['Soru ne istiyor?', 'Hesaba girmeden önce istenen şeyi tek cümleyle söyle.'], ['Veri nerede?', 'Grafikten, tablodan ya da şekilden neyi okuyacağını bul.'], ['Tuzak ne?', 'Çoğu öğrencinin düştüğü hatayı önceden gör.'], ['Şimdi çöz', 'Seçenekleri işaretle, adım adım çözümle karşılaştır.']].map((a, i) => `<div><i>${i + 1}</i><b>${a[0]}</b><span>${a[1]}</span></div>`).join('')}</div>
      <div class="kc-liste-bas"><h2>Bir soru seç</h2><span>${cozulen}/${SORULAR.length} soru çözüldü</span></div>
      <div class="kc-liste">${SORULAR.map((q, i) => { const k = kayit[q.id]; return `<button type="button" class="kc-kart" data-ac="${i}"><small>${q.sinif}. sınıf · ${esc(q.unite)}</small><b>${esc(q.baslik)}</b><span>${q.sekil ? (/grafi/i.test(q.sekil.alt) ? 'Grafik okuma' : 'Şekil ve deney verisi') : 'Tablo okuma'} · ${q.oncul ? 'öncüllü' : 'tek cevaplı'}</span><em class="${k ? (k.ok ? 'ok' : 'tek') : ''}">${k ? (k.ok ? 'Çözüldü ✓' : 'Tekrar dene') : 'Başla →'}</em></button>`; }).join('')}</div>
      <aside class="kc-alt"><div><h2>Daha fazla bağlam sorusu</h2><p>Bu sorular “2028 Tipi 10 Fizik Sorusu” çalışma kâğıdından. Kâğıdın tamamı ücretsiz. Her konunun bağlam setleri ve çözümleri Yapabilirim dijital kitabında.</p></div><div class="kc-alt-btn"><a class="kc-btn" href="ucretsiz/BFY-2028-Tipi-10-Fizik-Sorusu.pdf">10 soruluk PDF’i indir</a><a class="kc-btn ikincil" href="yks-2028-takip.html">YKS 2028 Takip</a></div></aside>`;
  }

  function ac(i) {
    const q = SORULAR[i];
    izle('koc_start');
    S = { q, i, adim: 0, sira: [karistir(3), karistir(3), karistir(3)], ilk: [null, null, null], yanlis: {}, bitti: false, cevap: null };
    ciz(); window.scrollTo({ top: kok.getBoundingClientRect().top + window.scrollY - 12, behavior: 'auto' });
  }

  function soruHTML(q) {
    let h = `<div class="kc-soru-et">${q.sinif}. sınıf · ${esc(q.unite)} · ${q.kod}</div>
      <details class="kc-klasik"><summary>Aynı konunun alıştığın sorusu</summary><p>${q.klasik.s}</p><p><b>Cevap:</b> ${q.klasik.c}</p></details>`;
    h += q.metin.map(p => `<p>${p}</p>`).join('');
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
        const ok = S.cevap === q.dogru, ilkSay = S.ilk.filter(x => x === true).length;
        h += `<div class="kc-geri-bildirim" role="status" aria-live="polite" data-t="${ok ? 'iyi' : 'kotu'}">${ok ? '<b>Doğru.</b> Cevap ' + HARF[q.dogru] + '.' : '<b>Bu değil.</b> Doğru cevap ' + HARF[q.dogru] + '. Çözümü oku, hangi adımda ayrıldığına bak.'}</div>
          <div class="kc-karne">${S.ilk.map((x, j) => `<span class="${x ? 'ok' : ''}">${j + 1}. adım: ${x ? 'ilk seferde' : 'sonraki denemede'}</span>`).join('')}<span class="${ok ? 'ok' : ''}">Cevap: ${ok ? 'doğru' : 'yanlış'}</span></div>
          <div class="kc-cozum"><h3>Adım adım çözüm</h3>${q.cozum.map(p => `<p>${p}</p>`).join('')}<div class="kc-olculen"><b>Bu soruda ölçülen:</b> ${esc(q.olculen)}</div></div>
          <div class="kc-devam">${S.i < SORULAR.length - 1 ? `<button type="button" class="kc-btn" data-ac="${S.i + 1}">Sıradaki soru →</button>` : ''}<button type="button" class="kc-btn ikincil" id="kc-liste">Bütün sorular</button>${ok ? '' : `<button type="button" class="kc-btn ikincil" data-ac="${S.i}">Baştan dene</button>`}</div>
          <p class="kc-kitap">${ilkSay < 3 || !ok ? 'Bu konuda biraz daha çalışmak iyi olur. ' : ''}Bu konunun bütün soruları ve çözümleri: <a data-bfy-event="koc_kitap" href="calis/?sinif=${q.sinif}#/konu/${q.konu}/sorular" target="_blank" rel="noopener">Yapabilirim ${q.sinif} · konuyu aç</a>.</p>`;
      }
    }
    return h;
  }

  function ciz(yalnizKoc) {
    const q = S.q;
    if (!yalnizKoc) kok.innerHTML = `<div class="kc-ust"><button type="button" class="kc-geri" id="kc-liste">← Bütün sorular</button><span>Soru ${S.i + 1} / ${SORULAR.length}</span></div>
      <div class="kc-iki"><article class="kc-soru">${soruHTML(q)}</article><section class="kc-koc" id="kc-koc" aria-label="Koç"></section></div>`;
    document.getElementById('kc-koc').innerHTML = kocHTML();
  }

  document.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t || !kok.contains(t)) return;
    if (t.dataset.ac !== undefined) { ac(+t.dataset.ac); return; }
    if (t.id === 'kc-liste') { liste(); window.scrollTo({ top: 0, behavior: 'auto' }); return; }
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

  const m = location.hash.match(/^#soru=([a-z]+)$/), bas = m ? SORULAR.findIndex(q => q.id === m[1]) : -1;
  if (bas >= 0) ac(bas); else liste();
})();
