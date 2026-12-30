(() => {
/*SORULAR*/
  // MEB 2026-2027 dağılım tablosu, 1. dönem 2. ortak yazılı (kaynak: _haftalik/senaryo.js; uret.py oradan okur)
  const AD = /*CIKTI*/;
  const SEN = /*SEN*/;
  const SORU_SAYI = /*KITAP*/;
  // Öğrenme çıktısı → dijital kitaptaki konu
  const KONU = { '9.1.2': '9.1.1', '9.1.4': '9.1.2', '9.2.1': '9.2.1', '9.2.2': '9.2.1', '9.2.3': '9.2.2', '9.2.4': '9.2.3', '9.2.5': '9.2.4', '9.2.6': '9.2.5', '9.2.7': '9.2.6',
    '11.1.1': '11.1.1', '11.1.2': '11.1.1', '11.1.3': '11.1.2', '11.1.4': '11.1.3', '11.1.5': '11.1.3', '11.1.6': '11.1.4', '11.1.7': '11.1.4', '11.1.8': '11.1.5', '11.1.9': '11.1.6', '11.1.10': '11.1.6', '11.2.1': '11.2.1', '11.2.2': '11.2.1' };
  const konu = c => KONU[c] || c;
  const KOK = document.getElementById('ka-kok'), HERO = document.getElementById('ka-hero'), KAYIT = 'bfy_kac_v1', ADRES = 'benfizikyapamiyorum.com/yazilidan-kac-alirim.html';
  const N = 10, ADET = {};
  SORULAR.forEach((q, i) => (ADET[q[0]] = ADET[q[0]] || []).push(i));
  const say = (ad, et) => { try { if (window.BFY && BFY.track) BFY.track(ad, et); } catch (e) { } };
  const kes = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  // Soru metninde işlem ve birimler satır sonunda bölünmesin
  const metin = s => kes(s).replace(/ ([−+=×]) /g, '\u00a0$1\u00a0').replace(/(\d) (?=(?:m|s|N|kg|km|C|W|J|dakika)(?![a-zçğıöşü]))/g, '$1\u00a0');
  const karis = L => { L = L.slice(); for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } return L; };
  let st = null;
  const oku = () => { try { const d = JSON.parse(localStorage.getItem(KAYIT)); return d && d.v === 1 && Array.isArray(d.q) && d.q.every(x => SORULAR[x.i]) ? d : null; } catch (e) { return null; } };
  const yaz = () => { try { localStorage.setItem(KAYIT, JSON.stringify(st)); } catch (e) { } };

  // Senaryonun dağılımı; senaryo bilinmiyorsa beş senaryonun ortalaması
  function dagilim(s, k) {
    if (k) return SEN[s][k - 1];
    const o = {}; SEN[s].forEach(x => { for (const c in x) o[c] = (o[c] || 0) + x[c] / 5; }); return o;
  }
  function sec(s, k) {
    const D = dagilim(s, k), sira = Object.keys(D).sort((a, b) => D[b] - D[a]), al = {}; let n = 0;
    for (const c of sira) if (n < N) { al[c] = 1; n++; }
    // Kalan sorular, senaryoda en çok yer tutan ve en az sorulmuş çıktıya gider
    while (n < N) { const c = sira.filter(x => al[x] && al[x] < ADET[x].length).sort((a, b) => D[b] / al[b] - D[a] / al[a] || ADET[b].length - ADET[a].length)[0]; if (!c) break; al[c]++; n++; }
    const eski = new Set(((oku() || {}).q || []).map(x => x.i)), L = [];
    for (const c in al) karis(ADET[c]).sort((a, b) => eski.has(a) - eski.has(b)).slice(0, al[c]).forEach(i => L.push(i));
    const no = c => c.split('.').map(Number), kr = (a, b) => { const x = no(SORULAR[a][0]), y = no(SORULAR[b][0]); return x[1] - y[1] || x[2] - y[2] || SORULAR[a][1] - SORULAR[b][1]; };
    return L.sort(kr).map(i => {
      const o = SORULAR[i][3], sayisal = o.every(x => /^[−\d\s,]+$/.test(x)), d = x => parseFloat(x.replace(/\s/g, '').replace('−', '-').replace(',', '.'));
      return { i, o: sayisal ? [0, 1, 2, 3].sort((a, b) => d(o[a]) - d(o[b])) : karis([0, 1, 2, 3]), c: null };
    });
  }

  // Tahmin: her çıktı senaryodaki payı kadar puan taşır. Yazılı açık uçlu olduğu için tam doğru da %93 sayılır.
  function hesap() {
    const D = dagilim(st.s, st.k), top = {}, L = [];
    st.q.forEach(x => { const q = SORULAR[x.i], t = top[q[0]] = top[q[0]] || { c: q[0], n: 0, d: 0, w: 0, a: 0 }; t.n++; t.w += q[1]; if (x.c === 0) { t.d++; t.a += q[1]; } });
    let pay = 0; for (const c in top) pay += D[c];
    let m = 0;
    for (const c in top) { const t = top[c]; t.pay = D[c] / pay * 100; t.o = t.a / t.w; t.kayip = t.pay * .85 * (1 - t.o); m += t.pay * (.08 + .85 * t.o); L.push(t); }
    let alt = Math.round((m - 7.5) / 5) * 5; alt = Math.max(0, Math.min(85, alt));
    L.sort((a, b) => b.kayip - a.kayip || a.o - b.o);
    const esik = [50, 70, 85].find(e => e > m), once = []; let g = m;
    // Aynı kitap konusuna düşen çıktılar tek çalışma konusu sayılır
    const grup = []; L.forEach(t => { if (t.kayip <= 0) return; let x = grup.find(y => y.k === konu(t.c)); if (!x) grup.push(x = { k: konu(t.c), ad: AD[st.s][t.c], c: t.c, kayip: 0 }); x.kayip += t.kayip; });
    grup.sort((a, b) => b.kayip - a.kayip);
    if (esik) for (const x of grup) { if (g >= esik || once.length === 3) break; once.push(x); g += x.kayip * .8; }
    return { m, alt, ust: alt + 15, L, grup, once, esik, yeter: esik && g >= esik && once.length < 3 && esik - m <= 25 };
  }
  const aralik = h => h.alt + '–' + h.ust;

  function ekranSec(s, k) {
    HERO.hidden = false;
    const yarim = oku(), ham = yarim && !yarim.b && yarim.q.some(x => x.c !== null);
    let S = s || 0, K = k === undefined ? -1 : k;
    const ciz = () => {
      KOK.innerHTML = `<div class="ka-dar"><p class="ka-adim">Kaçıncı sınıfsın?</p>
        <div class="ka-siniflar">${[9, 10, 11].map(x => `<button type="button" class="ka-sec" data-s="${x}" aria-pressed="${x === S}">${x}. sınıf</button>`).join('')}</div>
        ${S ? `<p class="ka-adim">Okulunun senaryosu hangisi?</p>
        <div class="ka-senler">${[1, 2, 3, 4, 5].map(x => `<button type="button" class="ka-sec" data-k="${x}" aria-pressed="${x === K}" aria-label="Senaryo ${x}">${x}</button>`).join('')}<button type="button" class="ka-sec genis" data-k="0" aria-pressed="${K === 0}">Senaryomu bilmiyorum</button></div>
        <p class="ka-kucuk">Yazılıda hangi konudan kaç soru geleceği senaryoya göre değişir. Öğretmenin genellikle numarasını söyler. Bilmiyorsan beş senaryonun ortalamasıyla sorarız.</p>` : ''}
        <div class="ka-basla"><button type="button" class="ka-btn" id="ka-basla" ${S && K >= 0 ? '' : 'disabled'}>10 soruya başla</button> ${ham ? `<button type="button" class="ka-duz" id="ka-devam">Yarım kalan teste devam et</button>` : ''}</div></div>`;
      KOK.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { S = +b.dataset.s; ciz(); KOK.querySelector(`[data-s="${S}"]`).focus({ preventScroll: true }); });
      KOK.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { K = +b.dataset.k; ciz(); KOK.querySelector(`[data-k="${K}"]`).focus({ preventScroll: true }); });
      document.getElementById('ka-basla').onclick = () => { st = { v: 1, s: S, k: K, q: sec(S, K), n: 0, b: 0 }; yaz(); say('kac_basla', S + '_' + K); ekranSoru(); };
      if (ham) document.getElementById('ka-devam').onclick = () => { st = yarim; ekranSoru(); };
    };
    ciz();
  }

  function ekranSoru() {
    HERO.hidden = true;
    const x = st.q[st.n], q = SORULAR[x.i], son = st.n === st.q.length - 1;
    KOK.innerHTML = `<div class="ka-dar" style="padding-top:26px"><div class="ka-ust"><span>Soru ${st.n + 1} / ${st.q.length}</span><span>${st.s}. sınıf${st.k ? ' · Senaryo ' + st.k : ''}</span></div>
      <div class="ka-cubuk"><i style="width:${(st.n + 1) / st.q.length * 100}%"></i></div>
      <h2 class="ka-metin" tabindex="-1">${metin(q[2])}</h2>${q[6] ? `<div class="ka-sekil">${q[6]}</div>` : ''}
      <div class="ka-siklar">${x.o.map((o, j) => `<button type="button" class="ka-sik" data-o="${o}" aria-pressed="${x.c === o}"><i>${'ABCD'[j]}</i>${kes(q[3][o])}</button>`).join('')}</div>
      <div class="ka-alt">${st.n ? '<button type="button" class="ka-duz" id="ka-geri">Geri</button>' : '<button type="button" class="ka-duz" id="ka-geri">Baştan seç</button>'}<span><button type="button" class="ka-duz" id="ka-bos">Bilmiyorum</button><button type="button" class="ka-btn" id="ka-ileri" ${x.c === null || x.c < 0 ? 'disabled' : ''}>${son ? 'Sonucumu göster' : 'Sonraki'}</button></span></div></div>`;
    const git = () => { yaz(); if (son) { st.b = 1; yaz(); say('kac_bitir', st.s + '_' + st.k); ekranSonuc(true); } else { st.n++; yaz(); ekranSoru(); } };
    KOK.querySelectorAll('.ka-sik').forEach(b => b.onclick = () => { x.c = +b.dataset.o; KOK.querySelectorAll('.ka-sik').forEach(c => c.setAttribute('aria-pressed', c === b)); document.getElementById('ka-ileri').disabled = false; yaz(); });
    document.getElementById('ka-ileri').onclick = git;
    document.getElementById('ka-bos').onclick = () => { x.c = -1; git(); };
    document.getElementById('ka-geri').onclick = () => { if (st.n) { st.n--; yaz(); ekranSoru(); } else ekranSec(st.s, st.k); };
    window.scrollTo(0, 0); KOK.querySelector('.ka-metin').focus({ preventScroll: true });
  }

  function planHTML(h) {
    const s = st.s, kitap = (k, son) => `/calis/?sinif=${s}#/konu/${k}/${son}`, iki = h.grup.slice(0, 2);
    const gun = x => `<ul><li><a href="${kitap(x.k, 'not')}" data-ka="not">Konu notunu oku<small>Ücretsiz, tamamı açık</small></a></li><li><a href="${kitap(x.k, 'sorular')}" data-ka="soru">Sorularını çöz<small>${kitapVar(s) ? `Kitabında ${SORU_SAYI[x.k]} soru açık` : `İlk 4 soru ücretsiz, ${SORU_SAYI[x.k] - 4} soru daha Yapabilirim ${s} ile açılır`}</small></a></li></ul>`;
    const dosya = st.k ? `/ucretsiz/senaryo/${s}-sinif-fizik-2-yazili-senaryo-${st.k}-dosyasi.pdf` : '/ucretsiz/pdf';
    const prova = `<li><a href="${dosya}" data-ka="dosya">${st.k ? `Senaryo ${st.k} Dosyası’ndaki provayı çöz` : 'Senaryonu öğren, dosyasındaki provayı çöz'}<small>Ücretsiz PDF, çözümleriyle</small></a></li>`;
    const gece = `<li><a href="/ucretsiz/${s}-sinif-fizik-2-yazili-son-gece.pdf" data-ka="gece">Son Gece Kâğıdı’nı oku<small>Ücretsiz, tek sayfa</small></a></li>`;
    const bas = (n, t) => `<h3><small>${n}. gün</small>${t}</h3>`;
    const G = iki.map((x, i) => `<div>${bas(i + 1, x.ad)}${gun(x)}</div>`);
    if (G.length === 2) G.push(`<div>${bas(3, 'Prova yap')}<ul>${prova}${gece}</ul></div>`);
    else { G.push(`<div>${bas(G.length + 1, 'Prova yap')}<ul>${prova}</ul></div>`); G.push(`<div>${bas(G.length + 1, 'Tekrar et')}<ul>${gece}<li><a href="/prova/" data-ka="prova">Türkiye Geneli Yazılı Provası’na gir<small>Ücretsiz, açık uçlu sorular</small></a></li></ul></div>`); if (G.length > 3) G.length = 3; }
    return G.join('');
  }

  // En çok puan kaybettiren konunun kitaptaki karşılığı. Fiyat değişirse burası da değişir.
  const FIYAT = '₺599';
  // Kitap bu cihazda zaten açıksa satış gösterilmez. Yalnızca sınıf bilgisine bakılır, hiçbir şey gönderilmez.
  const kitapVar = s => {
    try {
      if ((JSON.parse(localStorage.getItem('bfy_lisanslar') || '{}') || {})[s]) return true;
      const m = /([A-Za-z0-9_-]{8,})\.[A-Za-z0-9_-]{80,90}/.exec(localStorage.getItem('bfy_lisans') || ''); if (!m) return false;
      const v = atob(m[1].replace(/-/g, '+').replace(/_/g, '/')).split('|'); return (v[0] === 'B1' ? 11 : +v[1]) === s;
    } catch (e) { return false; }
  };
  // ₺199 kitapçık kartı (bfy-y3-teklif.js); dosya yüklü değilse ya da kitap bu cihazda açıksa hiçbir şey çıkmaz.
  const y3HTML = h => {
    if (!window.BFY_Y3 || kitapVar(st.s)) return '';
    const c = h.grup.slice(0, 2).map(x => x.ad);
    return window.BFY_Y3.kart(st.s, { yer: 'test', baslik: 'Bu planı tek kitapçıkla yürütmek ister misin?',
      metin: `Yazılıya 3 Gün Kala’da konu kartları, 10 çözümlü örnek ve ${st.k ? `Senaryo ${st.k} için` : 'her senaryo için'} 40 dakikalık deneme, gün gün sıralı. Telefonda da açılır.`,
      veli: c.length ? `Fizik yazılım için test çözdüm. Önce şu konulara çalışmam gerekiyor: ${c.join(', ')}.` : '' });
  };
  function kitapHTML(h) {
    const x = h.grup[0]; if (!x) return '';
    const s = st.s, t = h.L.find(y => y.c === x.c), top = SORU_SAYI[x.k], D = dagilim(s, st.k)[x.c], kac = SEN[s].filter(y => y[x.c]).length;
    const yer = st.k ? `Senaryo ${st.k}’${{ 1: 'de', 2: 'de', 3: 'te', 4: 'te', 5: 'te' }[st.k]} bu konudan ${D} soru var.` : kac === 5 ? 'Bu konu beş senaryonun hepsinde var.' : `Bu konu beş senaryonun ${{ 1: 'birinde', 2: 'ikisinde', 3: 'üçünde', 4: 'dördünde' }[kac]} var.`;
    const sonuc = t.d ? `Testte bu konudan ${t.n} soruda ${t.d} doğru yaptın.` : t.n === 1 ? 'Testte bu konudan gelen soruyu yapamadın.' : `Testte bu konudan gelen ${t.n} sorunun hiçbirini yapamadın.`;
    if (kitapVar(s)) return `<section class="ka-kutu ka-tam ka-oneri tek" aria-labelledby="ka-oneri-bas"><div><h2 id="ka-oneri-bas">Önce “${x.ad}” eksiğini kapat</h2>
      <p>${sonuc} ${yer} Kitabında bu konunun notu ve ${top} sorusu açık.</p>
      <div class="ka-dug"><a class="ka-btn" href="/calis/?sinif=${s}#/konu/${x.k}/sorular" data-ka="oneri">Kitabımda aç</a></div></div></section>`;
    return `<section class="ka-kutu ka-tam ka-oneri" aria-labelledby="ka-oneri-bas"><div><h2 id="ka-oneri-bas">Önce “${x.ad}” eksiğini kapat</h2>
      <p>${sonuc} ${yer} Yapabilirim ${s} kitabında bu konunun notu ve ${top} sorusu hazır.</p>
      <div class="ka-dug"><a class="ka-btn" href="/calis/?sinif=${s}#/konu/${x.k}/sorular" data-ka="oneri">4 soruyu ücretsiz çöz</a><a class="ka-btn ikincil" href="/${s}-sinif-fizik-paketi.html" data-ka="oneri_al">Kitabı incele, ${FIYAT}</a></div></div>
      <div class="ka-nokta"><div aria-hidden="true">${Array.from({ length: top }, (_, i) => `<i${i < 4 ? ' class="acik"' : ''}></i>`).join('')}</div><p><b>4 soru</b> şimdi açık. Kalan ${top - 4} soru kitapla açılır.</p></div></section>`;
  }

  function ekranSonuc(yeni) {
    HERO.hidden = true;
    const h = hesap(), dogru = st.q.filter(x => x.c === 0).length, bos = st.q.filter(x => x.c < 0).length, yanlis = st.q.length - dogru - bos;
    const adlar = h.once.map(x => '“' + x.ad + '”'), liste = adlar.length > 1 ? adlar.slice(0, -1).join(', ') + ' ve ' + adlar[adlar.length - 1] : adlar[0];
    const yon = !h.grup.length ? 'Bu 10 soruda eksik çıkmadı. Şimdi açık uçlu soruda işlem basamaklarını eksiksiz yazmaya çalış.'
      : h.yeter ? `${h.esik}’${{ 50: 'yi', 70: 'i', 85: 'i' }[h.esik]} geçmek için önce ${h.once.length > 1 ? 'şu ' + h.once.length + ' konuya' : 'şu konuya'} çalış: <strong style="color:#fff">${liste}</strong>.`
      : `En çok puanı şuradan toplarsın: <strong style="color:#fff">${liste || '“' + h.grup[0].ad + '”'}</strong>.`;
    // En pahalı hata: en çok puan kaybettiren çıktıdaki ilk yanlış; yanlış yoksa boş bırakılan soru
    const sira = c => h.L.findIndex(t => t.c === c), yan = st.q.filter(x => x.c !== 0).sort((a, b) => (a.c < 0) - (b.c < 0) || sira(SORULAR[a.i][0]) - sira(SORULAR[b.i][0]) || SORULAR[b.i][1] - SORULAR[a.i][1])[0];
    const hata = yan ? (() => { const q = SORULAR[yan.i]; return `<p class="ka-hata-soru">${metin(q[2])}</p>${yan.c > 0 ? `<p class="ka-hata-sen">Senin cevabın: <strong>${kes(q[3][yan.c])}</strong>. ${kes(q[4][yan.c - 1])}</p>` : '<p class="ka-hata-sen">Bu soruyu boş geçtin. Yazılıda bildiğin bağıntıyı yazmak bile puan getirebilir.</p>'}<p><strong>Doğrusu:</strong> ${kes(q[5])}</p>`; })() : '<p>Yanlışın yok. Yazılıda birimi ve işlem basamaklarını da yazmayı unutma.</p>';
    const satir = h.L.slice().sort((a, b) => a.o - b.o || b.pay - a.pay).map(t => { const y = Math.round(t.o * 100); return `<li class="${t.o < .5 ? 'zayif' : t.o < 1 ? 'orta' : ''}">${AD[st.s][t.c]}<em>${t.d} / ${t.n} doğru</em><span><i style="width:${Math.max(4, y)}%"></i></span></li>`; }).join('');
    const cvp = st.q.map((x, i) => { const q = SORULAR[x.i], d = x.c === 0 ? '<b>Doğru</b>' : x.c < 0 ? '<b class="b">Boş</b>' : '<b class="y">Yanlış</b>';
      return `<details><summary>${i + 1}. ${d} · ${metin(q[2])}</summary><div>${q[6] ? `<div class="ka-sekil">${q[6]}</div>` : ''}${x.c > 0 ? `<p>Senin cevabın: ${kes(q[3][x.c])}. ${kes(q[4][x.c - 1])}</p>` : ''}<p><strong>Doğru cevap: ${kes(q[3][0])}</strong></p><p>${kes(q[5])}</p></div></details>`; }).join('');
    KOK.innerHTML = `<div class="ka-sonuc" style="padding-top:26px">
      <section class="ka-not ka-tam"><div><small>Tahmini notun</small><b>${aralik(h)}</b></div><div><p>${dogru} doğru, ${yanlis} yanlış${bos ? ', ' + bos + ' boş' : ''}.</p><p>${yon}</p></div>
        <p class="ka-uyari">Bu bir tahmindir, söz değil. 10 kısa sorudan ve ${st.k ? 'Senaryo ' + st.k + '’' + { 1: 'in', 2: 'nin', 3: 'ün', 4: 'ün', 5: 'in' }[st.k] : 'beş senaryonun'} konu dağılımından hesaplanır. Yazılıda açıklaman ve işlem basamakların da puanlanır.</p></section>
      <section class="ka-kutu"><h2>Konu konu durumun</h2><ul class="ka-konular">${satir}</ul></section>
      <section class="ka-kutu"><h2>${yan && yan.c > 0 ? 'En çok puan kaybettiren hatan' : yan ? 'Önce bunu öğren' : 'Hatasız bitirdin'}</h2>${hata}</section>
      ${kitapHTML(h)}
      <section class="ka-kutu ka-tam"><h2>${h.grup.length ? 3 : 2} günlük planın</h2><div class="ka-plan">${planHTML(h)}</div>${h.grup.length ? '' : `<p class="ka-kitap">Soruların tamamı Yapabilirim ${st.s} dijital kitabında. <a href="/${st.s}-sinif-fizik-paketi.html" data-ka="kitap">Kitabı incele</a></p>`}${y3HTML(h)}</section>
      <section class="ka-kutu ka-tam"><div class="ka-pay"><canvas id="ka-cizim" width="1080" height="1920" role="img" aria-label="Hikâyede paylaşılacak sonuç kartı"></canvas><div><h2>Arkadaşın kaç alır?</h2><p>Kartı Instagram hikâyende paylaş ya da bağlantıyı gönder; aynı senaryoyla o da çözsün.</p>
        <label class="ka-gizle"><input type="checkbox" id="ka-gizle">Kartta notumu gösterme</label>
        <div class="ka-dug"><button type="button" class="ka-btn" id="ka-kart">Hikâye kartını paylaş</button><button type="button" class="ka-btn ikincil" id="ka-bag">Bağlantıyı gönder</button><button type="button" class="ka-btn ikincil" id="ka-veli">Sonucu velime gönder</button></div></div></div></section>
      <section class="ka-kutu ka-tam ka-cvp"><h2>Cevapların ve çözümler</h2>${cvp}</section>
      <div class="ka-tam ka-son"><button type="button" class="ka-btn ikincil" id="ka-yeni">Yeniden çöz</button><button type="button" class="ka-duz" id="ka-bas">Sınıf ya da senaryo değiştir</button></div></div>`;
    KOK.querySelectorAll('[data-ka]').forEach(a => a.addEventListener('click', () => say(/^oneri/.test(a.dataset.ka) ? 'kac_' + a.dataset.ka : /^(soru|kitap)$/.test(a.dataset.ka) ? 'kac_kitap' : 'kac_plan')));
    if (window.BFY_Y3) window.BFY_Y3.bagla(KOK);
    const cv = document.getElementById('ka-cizim'), gz = document.getElementById('ka-gizle'), ciz = () => kart(cv, h, gz.checked);
    ciz(); if (document.fonts && document.fonts.load) Promise.all([800, 700].map(w => document.fonts.load(w + ' 60px ' + getComputedStyle(KOK).fontFamily, 'ğışŞ–5'))).then(ciz, () => { });
    gz.onchange = ciz;
    const link = `https://${ADRES}?sinif=${st.s}${st.k ? '&senaryo=' + st.k : ''}`;
    const gonder = async (d, b) => { if (navigator.share) { try { await navigator.share(d); } catch (e) { } return; } try { await navigator.clipboard.writeText([d.text, d.url].filter(Boolean).join(' ')); const t = b.textContent; b.textContent = 'Kopyalandı'; setTimeout(() => b.textContent = t, 2000); } catch (e) { prompt('Kopyala:', [d.text, d.url].filter(Boolean).join(' ')); } };
    document.getElementById('ka-kart').onclick = () => { say('kac_paylas', 'kart'); cv.toBlob(async bl => {
      const f = new File([bl], 'yazilidan-kac-alirim.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f] }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
      const a = document.createElement('a'); a.href = URL.createObjectURL(bl); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    }, 'image/png'); };
    document.getElementById('ka-bag').onclick = e => { say('kac_paylas', 'link'); gonder({ text: gz.checked ? 'Fizik yazılısından kaç alacağını 10 soruda gör:' : `Fizik yazılısı için tahminim ${aralik(h)} çıktı. Sen kaç alırsın?`, url: link }, e.currentTarget); };
    document.getElementById('ka-veli').onclick = e => { say('kac_paylas', 'veli'); const c = h.grup.slice(0, 2).map(x => x.ad); gonder({ text: `Fizik yazılısı için 10 soruluk deneme testini çözdüm. ${dogru} doğru yaptım, tahmini not aralığım ${aralik(h)}. ${c.length ? 'Yazılıya kadar önce şunlara çalışacağım: ' + c.join(', ') + '.' : 'Bu testte eksik konum çıkmadı.'}` }, e.currentTarget); };
    document.getElementById('ka-yeni').onclick = () => { st = { v: 1, s: st.s, k: st.k, q: sec(st.s, st.k), n: 0, b: 0 }; yaz(); say('kac_basla', st.s + '_' + st.k); ekranSoru(); };
    document.getElementById('ka-bas').onclick = () => { ekranSec(st.s, st.k); window.scrollTo(0, 0); };
    if (yeni) window.scrollTo(0, 0);
  }

  function kart(cv, h, gizli) {
    const g = cv.getContext('2d'), F = getComputedStyle(KOK).fontFamily, yz = (t, x, y, b, w, r, a) => { g.font = `${w} ${b}px ${F}`; g.fillStyle = r; g.textAlign = a || 'left'; g.fillText(t, x, y); };
    const kutu = (x, y, w, hh, r, c) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + hh, r); g.arcTo(x + w, y + hh, x, y + hh, r); g.arcTo(x, y + hh, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); g.fillStyle = c; g.fill(); };
    const sigdir = (t, b, w, en) => { do { g.font = `${w} ${b}px ${F}`; if (g.measureText(t).width <= en) break; b -= 2; } while (b > 20); return b; };
    g.fillStyle = '#12241f'; g.fillRect(0, 0, 1080, 1920);
    yz(`${st.s}. sınıf fizik · 2. yazılı`, 90, 330, 42, 700, '#a9c4b6');
    if (gizli) { yz('10 soru çözdüm,', 90, 490, 96, 800, '#ffffff'); yz('eksiğimi gördüm.', 90, 610, 96, 800, '#f1ca75'); }
    else { yz('Tahmini notum', 90, 450, 64, 800, '#ffffff'); const t = aralik(h); yz(t, 80, 700, sigdir(t, 260, 800, 920), 800, '#f1ca75'); }
    const L = h.L.slice().sort((a, b) => b.o - a.o || b.pay - a.pay), G = gizli ? [] : L.length > 5 ? L.slice(0, 3).concat(L.slice(-2)) : L;
    G.forEach((t, i) => { const y = 850 + i * 118, r = t.o < .5 ? '#e08a4e' : t.o < 1 ? '#f1ca75' : '#6fc796', a = AD[st.s][t.c]; yz(a, 90, y, sigdir(a, 40, 700, 720), 700, '#e6eee9'); yz(`${t.d} / ${t.n}`, 990, y, 40, 800, r, 'right'); kutu(90, y + 24, 900, 14, 7, '#2a433a'); kutu(90, y + 24, Math.max(30, 900 * t.o), 14, 7, r); });
    if (gizli) { yz('Baktığım konular', 90, 780, 42, 700, '#a9c4b6'); h.L.slice().sort((a, b) => b.pay - a.pay).slice(0, 6).forEach((t, i) => { const a = AD[st.s][t.c]; yz(a, 90, 870 + i * 92, sigdir(a, 50, 800, 900), 800, '#ffffff'); }); }
    kutu(90, 1470, 900, 210, 36, '#f1ca75'); yz('Sen kaç alırsın?', 540, 1560, 66, 800, '#12241f', 'center'); yz('10 soru, yaklaşık 8 dakika, ücretsiz', 540, 1630, 38, 700, '#3f4a2c', 'center');
    yz('benfizikyapamiyorum.com', 540, 1755, 44, 800, '#ffffff', 'center');
  }

  const p = new URLSearchParams(location.search), ps = +p.get('sinif'), pk = +p.get('senaryo');
  const son = oku();
  if (son && son.b && !ps) { st = son; ekranSonuc(false); }
  else ekranSec([9, 10, 11].includes(ps) ? ps : (son ? son.s : 0), pk >= 1 && pk <= 5 ? pk : undefined);
})();
