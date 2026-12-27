(() => {
  const say = (ad, et) => { try { if (window.BFY && BFY.track) BFY.track(ad, et); } catch (e) { } };
  const el = id => document.getElementById(id);
  // Açılış sorusu
  const NEDEN = {
    40: ['40, sorunun tuzağı', 'Bu yalnızca frende alınan yol. Sürücü engeli görüyor ama yarım saniye sonra frene basıyor. O yarım saniyede araç 20 × 0,5 = 10 m daha gidiyor. Doğru cevap 50 m.'],
    50: ['Doğru, 50 m', 'Tepki süresindeki 20 × 0,5 = 10 m’yi unutmadın. Frendeki yol 20 × 4 / 2 = 40 m. Toplam 50 m.'],
    60: ['60 değil', 'Grafiğin altındaki alanı iki parçaya ayır. Dikdörtgen 20 × 0,5 = 10 m, üçgen 20 × 4 / 2 = 40 m. Doğru cevap 50 m.'],
    80: ['80, üçgeni dikdörtgen saymak', 'Frende hız sabit değil, azalıyor. Alan 20 × 4’ün yarısı, yani 40 m. Tepki süresindeki 10 m ile birlikte doğru cevap 50 m.'],
    90: ['90, hız hiç azalmasaydı', '4,5 saniye boyunca 20 m/s ile gitseydi 90 m alırdı. Araç frende yavaşladığı için alan daha küçük: 10 + 40 = 50 m.']
  };
  const S = document.querySelectorAll('.g8-sik button');
  S.forEach(b => b.onclick = () => {
    const c = b.dataset.c, ok = c === '50', g = el('g8-geri');
    S.forEach(x => { x.disabled = true; x.className = x.dataset.c === '50' ? 'dogru' : x === b ? 'yanlis' : ''; });
    g.className = 'g8-geri' + (ok ? '' : ' kotu'); g.hidden = false;
    g.innerHTML = `<b>${NEDEN[c][0]}</b><p>${NEDEN[c][1]}</p><a class="ka-btn" href="2028e-hazir-misin.html" data-bfy-event="y28_test">${ok ? 'Sekiz soru daha çöz' : 'Sekiz soruyla kendini dene'}</a>`;
    say('y28_soru', c);
  });

  // Doğru mu, söylenti mi?  d: 'd' doğru, 'y' yanlış, 'b' henüz belli değil
  const M = '<a href="https://www.meb.gov.tr/yks-ve-lgsde-yeni-mufredata-uyumlu-soru-modeli-2028de-hayata-gececek/haber/39265/tr" target="_blank" rel="noopener">MEB, 15 Aralık 2025</a>';
  const K = [
    ['2028’de YKS kalkıyor, yerine başka bir sınav geliyor.', 'y', 'Bakan Yardımcısı Ömer Faruk Yelkenci, yapılanın “sınav sistemi veya sınav modeli değişikliği” olmadığını söyledi.', M],
    ['TYT’de fizik soru sayısı artıyor.', 'b', 'Fizikten kaç soru çıkacağı açıklanmadı. Soru sayılarını ÖSYM’nin 2028 YKS kılavuzu belirleyecek. İnternetteki dağılım tabloları resmî değil.', ''],
    ['Sorular bir deney, tablo ya da günlük olay üzerinden sorulacak.', 'd', 'MEB bunu “bağlam üzerinden becerilerin ölçüldüğü” sorular diye anlatıyor. Bilgini bir durumun içinde kullanman istenecek.', M],
    ['Bazı fizik konuları sınavdan çıkarıldı.', 'b', 'ÖSYM’nin yayımladığı bir konu listesi yok. “Şu konular kaldırıldı” diyen listelerin resmî dayanağı bulunmuyor.', ''],
    ['Çoktan seçmeli sorular kalkıyor, cevabı kendin yazacaksın.', 'y', 'Geçiş sınavlarında çoktan seçmeli sorular sorulmaya devam edecek. Açık uçlu sorular okul yazılılarında.', M],
    ['Yeni soru tipi öğrencilerle denendi.', 'd', '24 Kasım–5 Aralık 2025’te iki pilot uygulama yapıldı. Basına yansıyan MEB raporuna göre 12 ilde 14.556 öğrenci katıldı.', 'MEB, “Becerilerin Ölçülmesine İlişkin Araştırma Raporu” (2026)'],
    ['2028 YKS haziranın üçüncü hafta sonu yapılacak.', 'b', 'Tarih açıklanmadı. ÖSYM 2028 sınav takvimini yayımladığında belli olacak.', ''],
    ['Kapağında “Maarif Modeli’ne uygundur” yazan kitap kesin uygundur.', 'y', 'Bakan Yardımcısı, bazı kitaplardaki bu ifadenin gerçeği yansıtmadığını söyledi. Kapağa değil içeriğe bak: tablo, grafik ve deney verisi okutuyor mu?', 'MEB açıklaması']
  ];
  const AD = { d: 'Doğru', y: 'Yanlış', b: 'Henüz belli değil' }, D = el('g8-deste'), R = [];
  let n = 0;
  const cubuk = () => `<div class="g8-ilerle" aria-hidden="true">${K.map((k, i) => `<i class="${R[i] ? (R[i] === k[1] ? 'd' : 'y') : i === n ? 's' : ''}"></i>`).join('')}</div>`;
  const odak = () => { const b = D.querySelector('[data-odak]'); if (b) b.focus({ preventScroll: true }); };
  function sor() {
    D.innerHTML = cubuk() + `<blockquote>${K[n][0]}</blockquote><div class="g8-tahmin" role="group" aria-label="Tahminin"><button type="button" data-t="d">Doğru</button><button type="button" data-t="y">Yanlış</button><button type="button" data-t="b">Henüz belli değil</button></div>`;
    D.querySelectorAll('[data-t]').forEach(b => b.onclick = () => {
      R[n] = b.dataset.t; if (!n) say('y28_kart', 'basla');
      const k = K[n], ok = R[n] === k[1], son = n === K.length - 1, d = R.filter((x, i) => x === K[i][1]).length;
      D.innerHTML = cubuk() + `<blockquote>${k[0]}</blockquote><h3 class="${ok ? '' : 'kotu'}">${ok ? 'Bildin: ' : 'Cevap: '}${AD[k[1]].toLocaleLowerCase('tr')}</h3><p>${k[2]}</p>${k[3] ? `<p>Kaynak: ${k[3]}</p>` : ''}<button type="button" class="ka-btn" data-odak>${son ? 'Sonucu gör' : 'Sonraki cümle'}</button>`;
      D.querySelector('[data-odak]').onclick = () => { if (son) bit(d); else { n++; sor(); } }; odak();
    });
  }
  function bit(d) {
    say('y28_kart', 'bitti_' + d); n = -1;
    D.innerHTML = cubuk() + `<blockquote>${d} / ${K.length} doğru tahmin</blockquote><p>${d >= 7 ? 'Söylentilere kolay kanmıyorsun.' : d >= 4 ? 'Çoğunu ayırt ettin. Kalanını artık biliyorsun.' : 'Söylentiler çok yaygın, yalnız değilsin. Artık doğrusunu biliyorsun.'}</p><p>Aklında kalsın: soru tipi değişiyor, sınav sistemi değişmiyor. Fizik soru sayısı, konu kapsamı ve tarih henüz açıklanmadı.</p><a class="ka-btn" href="2028e-hazir-misin.html" data-odak data-bfy-event="y28_test">Şimdi soru tipini dene</a>`;
    odak();
  }
  D.hidden = false; sor();
  const H = el('belli-degil'), ac = () => { if (location.hash === '#belli-degil') { H.open = true; H.scrollIntoView(); } };
  addEventListener('hashchange', ac); ac();

  // Sınıf sekmeleri
  const kap = document.querySelector('.g8-sekme'), T = [...kap.children], goster = t => T.forEach(x => { const s = x === t; x.setAttribute('aria-selected', s); x.tabIndex = s ? 0 : -1; el(x.getAttribute('aria-controls')).hidden = !s; });
  kap.hidden = false; goster(T[0]);
  T.forEach((t, i) => { t.onclick = () => goster(t); t.onkeydown = e => { const y = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (y) { const z = T[(i + y + T.length) % T.length]; goster(z); z.focus(); } }; });
})();
