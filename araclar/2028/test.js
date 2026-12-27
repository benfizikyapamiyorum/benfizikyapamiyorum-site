(() => {
/*SORULAR*/
/*SEKIL*/
/*BECERI*/
  const KOK = document.getElementById('ka-kok'), HERO = document.getElementById('ka-hero'), KAYIT = 'bfy_hazir28_v1', ADRES = 'benfizikyapamiyorum.com/2028e-hazir-misin.html';
  const N = SORULAR.length, BS = Object.keys(BECERI);
  const say = (ad, et) => { try { if (window.BFY && BFY.track) BFY.track(ad, et); } catch (e) { } };
  const kes = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const metin = s => kes(s).replace(/ ([−+=×/]) /g, '\u00a0$1\u00a0').replace(/(\d) (?=(?:m|s|N|kg|km|cm|W|Wh|°C|cm²)(?![a-zçğıöşü]))/g, '$1\u00a0');
  const karis = L => { L = L.slice(); for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } return L; };
  const oku = () => { try { const d = JSON.parse(localStorage.getItem(KAYIT)); return d && d.v === 1 && Array.isArray(d.q) && d.q.length === N && d.q.every(x => Array.isArray(x.o) && x.o.length === 5) ? d : null; } catch (e) { return null; } };
  const yaz = () => { try { localStorage.setItem(KAYIT, JSON.stringify(st)); } catch (e) { } };
  let st = null;
  // Sorular becerilere göre dönüşümlü gelir; sayılı seçenekler küçükten büyüğe, öbürleri karışık dizilir
  const kur = () => ({ v: 1, n: 0, b: 0, q: [0, 2, 4, 6, 1, 3, 5, 7].map(i => { const o = SORULAR[i].sec, say = o.every(x => /^\d+$/.test(x)); return { i, c: null, o: say ? [0, 1, 2, 3, 4].sort((a, b) => o[a] - o[b]) : karis([0, 1, 2, 3, 4]) }; }) });
  const basla = () => { st = kur(); yaz(); say('hazir_basla'); ekranSoru(); };

  function ekranGiris() {
    HERO.hidden = false;
    const y = oku(), ham = y && !y.b && y.q.some(x => x.c !== null);
    KOK.innerHTML = `<div class="hz-dort">${BS.map(b => `<div>${ikon(b)}<b>${BECERI[b].ad}</b><span>${BECERI[b].kisa}</span></div>`).join('')}</div>
      <div class="ka-basla"><button type="button" class="ka-btn" id="hz-basla">Teste başla</button> ${ham ? '<button type="button" class="ka-duz" id="hz-devam">Yarım kalan teste devam et</button>' : ''}</div>
      <p class="hz-kucuk">Sorular 9 ve 10. sınıf fizik konularından, Timur Yıldırım tarafından hazırlandı. Resmî sınav sorusu değildir.</p>`;
    document.getElementById('hz-basla').onclick = basla;
    if (ham) document.getElementById('hz-devam').onclick = () => { st = y; ekranSoru(); };
  }

  const veri = q => (q.sekil ? `<div class="ka-sekil">${SEKIL[q.sekil]()}</div>` : '') + (q.tablo ? `<table class="hz-tablo"><thead><tr>${q.tablo.bas.map(x => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${q.tablo.satir.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>` : '');

  function ekranSoru() {
    HERO.hidden = true;
    const x = st.q[st.n], q = SORULAR[x.i], son = st.n === N - 1;
    KOK.innerHTML = `<div class="ka-dar" style="padding-top:26px"><div class="ka-ust"><span>Soru ${st.n + 1} / ${N}</span><span>${q.s}. sınıf konusu</span></div>
      <div class="ka-cubuk"><i style="width:${(st.n + 1) / N * 100}%"></i></div>
      <p class="hz-durum">${metin(q.m)}</p>${veri(q)}
      <h2 class="hz-kok" tabindex="-1">${metin(q.kok)}</h2>
      <div class="ka-siklar">${x.o.map((o, j) => `<button type="button" class="ka-sik" data-o="${o}" aria-pressed="${x.c === o}"><i>${'ABCDE'[j]}</i>${kes(q.sec[o])}</button>`).join('')}</div>
      <div class="ka-alt"><button type="button" class="ka-duz" id="ka-geri">${st.n ? 'Geri' : 'Girişe dön'}</button><span><button type="button" class="ka-duz" id="ka-bos">Bilmiyorum</button><button type="button" class="ka-btn" id="ka-ileri" ${x.c === null || x.c < 0 ? 'disabled' : ''}>${son ? 'Sonucumu göster' : 'Sonraki'}</button></span></div></div>`;
    const git = () => { if (son) { st.b = 1; yaz(); say('hazir_bitir', String(st.q.filter(y => y.c === 0).length)); ekranSonuc(); window.scrollTo(0, 0); } else { st.n++; yaz(); ekranSoru(); } };
    KOK.querySelectorAll('.ka-sik').forEach(b => b.onclick = () => { x.c = +b.dataset.o; KOK.querySelectorAll('.ka-sik').forEach(c => c.setAttribute('aria-pressed', c === b)); document.getElementById('ka-ileri').disabled = false; yaz(); });
    document.getElementById('ka-ileri').onclick = git;
    document.getElementById('ka-bos').onclick = () => { x.c = -1; git(); };
    document.getElementById('ka-geri').onclick = () => { if (st.n) { st.n--; yaz(); ekranSoru(); } else { ekranGiris(); window.scrollTo(0, 0); } };
    window.scrollTo(0, 0);
  }

  function hesap() {
    const d = {}; BS.forEach(b => d[b] = 0);
    st.q.forEach(x => { if (x.c === 0) d[SORULAR[x.i].b]++; });
    const top = BS.reduce((a, b) => a + d[b], 0), guclu = BS.filter(b => d[b] === 2), zayif = BS.filter(b => d[b] < 2).sort((a, b) => d[a] - d[b]);
    const unvan = top === N ? 'Dörtte dört' : guclu.length ? BECERI[guclu[0]].unvan : top >= 3 ? 'Yolun ortasında' : 'Isınma turunda';
    return { d, top, guclu, zayif, unvan };
  }
  const ve = L => L.length > 1 ? L.slice(0, -1).join(', ') + ' ve ' + L[L.length - 1] : L[0];
  const kucuk = b => BECERI[b].ad.toLocaleLowerCase('tr');

  function ekranSonuc() {
    HERO.hidden = true;
    const h = hesap(), z = h.zayif[0];
    const yorum = h.top === N ? 'Sekiz sorunun hepsini doğru yaptın. Bu soru tipini tanıyorsun. Şimdi aynı dikkati bütün konulara taşı.'
      : `${h.guclu.length ? (h.guclu.length > 1 ? 'Güçlü olduğun beceriler: ' : 'Güçlü olduğun beceri: ') + ve(h.guclu.map(kucuk)) + '. ' : ''}Önce çalışacağın beceri: <strong style="color:#fff">${kucuk(z)}</strong>.`;
    const etk = ['Buradan başla', 'Yarı yoldasın', 'Tamam'], snf = ['zayif', 'orta', ''];
    const yanlis = st.q.filter(x => x.c !== 0), konu = []; yanlis.forEach(x => { const q = SORULAR[x.i]; if (!konu.find(y => y.k === q.k)) konu.push(q); });
    konu.sort((a, b) => h.d[a.b] - h.d[b.b]);
    const B = z ? BECERI[z] : null;
    const cvp = st.q.map((x, i) => { const q = SORULAR[x.i], d = x.c === 0 ? '<b>Doğru</b>' : x.c < 0 ? '<b class="b">Boş</b>' : '<b class="y">Yanlış</b>';
      return `<details><summary>${i + 1}. ${d} · ${BECERI[q.b].ad} · ${q.ad}</summary><div><p>${metin(q.m)}</p><div style="height:12px"></div>${veri(q)}<p><strong>${metin(q.kok)}</strong></p>${x.c > 0 ? `<p>Senin cevabın: <strong>${kes(q.sec[x.c])}</strong></p><p>${metin(q.neden[x.c - 1])}</p>` : ''}<p><strong>Doğru cevap: ${kes(q.sec[0])}</strong></p><p>${metin(q.coz)}</p></div></details>`; }).join('');
    KOK.innerHTML = `<div class="ka-sonuc" style="padding-top:26px">
      <section class="ka-not ka-tam"><h1 class="hz-ad">${h.unvan}</h1><div><p class="hz-skor">8 soruda ${h.top} doğru</p><p>${yorum}</p></div>
        <p class="ka-uyari">Beceri başına iki soru var; bu bir ön bakıştır, sınav tahmini değildir. 2028 YKS’de fizikten kaç soru çıkacağı henüz açıklanmadı.</p></section>
      <section class="ka-kutu ka-tam"><h2>Dört becerin</h2><ul class="hz-beceri">${BS.map(b => `<li class="${snf[h.d[b]]}">${ikon(b)}<b>${BECERI[b].ad}</b><em>${etk[h.d[b]]}</em><i class="${h.d[b] > 0 ? 'd' : ''}"></i><i class="${h.d[b] > 1 ? 'd' : ''}"></i></li>`).join('')}</ul></section>
      ${B ? `<section class="ka-kutu"><h2>${B.ad}: böyle çalış</h2><ol class="hz-yol">${B.yol.map(y => `<li>${y}</li>`).join('')}</ol></section>
      <section class="ka-kutu"><h2>Şimdi dene</h2><ul class="hz-bag">${B.koc.map(k => `<li><a href="/2028-soru-kocu.html#soru=${k[0]}" data-hz="koc">Soru Koçu: ${k[1]}<small>2028 tipi soruyu dört adımda çöz</small></a></li>`).join('')}${konu.slice(0, 2).map(q => `<li><a href="/calis/?sinif=${q.s}#/konu/${q.k}/not" data-hz="not">${q.ad} notunu oku<small>${q.s}. sınıf, bu konudan soruda takıldın</small></a></li>`).join('')}</ul></section>`
      : `<section class="ka-kutu ka-tam"><h2>Sırada ne var?</h2><ul class="hz-bag"><li><a href="/2028-soru-kocu.html" data-hz="koc">2028 Soru Koçu’ndaki 30 soruyu çöz<small>Daha uzun ve daha zor sorular</small></a></li></ul></section>`}
      <section class="ka-kutu ka-tam"><div class="ka-pay"><canvas id="ka-cizim" width="1080" height="1920" role="img" aria-label="Hikâyede paylaşılacak sonuç kartı"></canvas><div><h2>Arkadaşın hazır mı?</h2><p>Kartını Instagram hikâyende paylaş ya da testi arkadaşına gönder.</p>
        <label class="ka-gizle"><input type="checkbox" id="ka-gizle">Kartta doğru sayımı gösterme</label>
        <div class="ka-dug"><button type="button" class="ka-btn" id="ka-kart">Hikâye kartını paylaş</button><button type="button" class="ka-btn ikincil" id="ka-bag">Testi gönder</button></div></div></div></section>
      <section class="ka-kutu ka-tam ka-cvp"><h2>Cevapların ve çözümler</h2>${cvp}</section>
      <section class="ka-kutu ka-tam"><h2>2028’e kadar planın olsun</h2><p>YKS 2028 Takip’te konularını işaretle, her hafta ne çalışacağını gör. Ücretsiz, üyelik yok.</p><div class="ka-basla" style="margin-top:16px"><a class="ka-btn" href="/yks-2028-takip.html" data-hz="takip">Takip’i aç</a> <a class="ka-duz" href="/2028-yks-fizik.html">2028’de ne belli, ne belli değil?</a></div></section>
      <div class="ka-tam ka-son"><button type="button" class="ka-btn ikincil" id="ka-yeni">Testi yeniden çöz</button></div></div>`;
    KOK.querySelectorAll('[data-hz]').forEach(a => a.addEventListener('click', () => say('hazir_calis', a.dataset.hz)));
    const cv = document.getElementById('ka-cizim'), gz = document.getElementById('ka-gizle'), ciz = () => kart(cv, h, gz.checked);
    ciz(); if (document.fonts && document.fonts.load) Promise.all([800, 700].map(w => document.fonts.load(w + ' 60px ' + getComputedStyle(KOK).fontFamily, 'ğışŞ–5'))).then(ciz, () => { });
    gz.onchange = ciz;
    const link = `https://${ADRES}`;
    document.getElementById('ka-kart').onclick = () => { say('hazir_paylas', 'kart'); cv.toBlob(async bl => {
      const f = new File([bl], '2028e-hazir-misin.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f] }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
      const a = document.createElement('a'); a.href = URL.createObjectURL(bl); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    }, 'image/png'); };
    document.getElementById('ka-bag').onclick = async e => { say('hazir_paylas', 'link'); const b = e.currentTarget, t = gz.checked ? 'YKS 2028 tipi 8 fizik sorusu. Sen hazır mısın?' : `YKS 2028 tipi 8 fizik sorusunda ${h.top} doğru yaptım. Sen hazır mısın?`;
      if (navigator.share) { try { await navigator.share({ text: t, url: link }); } catch (x) { } return; }
      try { await navigator.clipboard.writeText(t + ' ' + link); const o = b.textContent; b.textContent = 'Kopyalandı'; setTimeout(() => b.textContent = o, 2000); } catch (x) { prompt('Kopyala:', t + ' ' + link); } };
    document.getElementById('ka-yeni').onclick = basla;
  }

  function kart(cv, h, gizli) {
    const g = cv.getContext('2d'), F = getComputedStyle(KOK).fontFamily, yz = (t, x, y, b, w, r, a) => { g.font = `${w} ${b}px ${F}`; g.fillStyle = r; g.textAlign = a || 'left'; g.fillText(t, x, y); };
    const kutu = (x, y, w, hh, r, c) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + hh, r); g.arcTo(x + w, y + hh, x, y + hh, r); g.arcTo(x, y + hh, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); g.fillStyle = c; g.fill(); };
    const sigdir = (t, b, w, en) => { do { g.font = `${w} ${b}px ${F}`; if (g.measureText(t).width <= en) break; b -= 2; } while (b > 20); return b; };
    g.fillStyle = '#12241f'; g.fillRect(0, 0, 1080, 1920);
    yz('YKS 2028 fizik', 90, 330, 42, 700, '#a9c4b6'); yz('2028’e hazır mısın?', 90, 430, sigdir('2028’e hazır mısın?', 84, 800, 900), 800, '#ffffff');
    if (gizli) { yz('Dört becerimi', 90, 640, 108, 800, '#f1ca75'); yz('gördüm.', 90, 760, 108, 800, '#f1ca75'); }
    else { yz(h.unvan, 90, 640, sigdir(h.unvan, 128, 800, 900), 800, '#f1ca75'); yz(`8 soruda ${h.top} doğru`, 90, 735, 52, 700, '#e6eee9'); }
    BS.forEach((b, i) => { const y = 890 + i * 134, n = h.d[b], r = ['#e08a4e', '#f1ca75', '#6fc796'][n]; yz(BECERI[b].ad, 90, y, 46, 700, '#e6eee9');
      if (gizli) return; [0, 1].forEach(k => kutu(90 + k * 455, y + 28, 445, 18, 9, k < n ? r : '#2a433a')); });
    kutu(90, 1470, 900, 210, 36, '#f1ca75'); yz('Sen hazır mısın?', 540, 1560, 66, 800, '#12241f', 'center'); yz('8 soru, yaklaşık 10 dakika, ücretsiz', 540, 1630, 38, 700, '#3f4a2c', 'center');
    yz('benfizikyapamiyorum.com', 540, 1755, 44, 800, '#ffffff', 'center');
  }

  const son = oku();
  if (son && son.b) { st = son; ekranSonuc(); } else ekranGiris();
})();
