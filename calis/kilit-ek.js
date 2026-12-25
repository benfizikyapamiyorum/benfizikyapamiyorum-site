/* ===========================================================
   Yapabilirim — Kilit ekranı eki
   Lisansı olmayan öğrenci kilitli bir soruya ya da çözüme geldiğinde satın alma yolunu
   açıkça gösterir: doğru sınıfın sayfası, fiyat, "Velime gönder" ve "Lisansım var".
   Dört kitapta da çalışır (/calis/, /tyt/, /yks2027-tyt/, /yks2027-ayt/).
   YAYINDA = false iken yeni görünüm yalnızca adreste ?kilit=yeni varsa açılır;
   sayaçlar (kilit_*) her durumda çalışır, önizlemede çalışmaz.
   Fiyat değişirse aşağıdaki URUN tablosu da değişmeli.
   Kitaba tek satırla bağlanır: <script defer src="/calis/kilit-ek.js?v=1"></script>
   (Kitap yeniden derlenirse bu satır derleme şablonunda da durmalı.)
   =========================================================== */
(function () {
  'use strict';
  var YAYINDA = false;
  var URUN = {
    9: { ad: 'Yapabilirim 9', yol: '/9-sinif-fizik-paketi.html', f: 599 },
    10: { ad: 'Yapabilirim 10', yol: '/10-sinif-fizik-paketi.html', f: 599 },
    11: { ad: 'Yapabilirim 11', yol: '/11-sinif-fizik-paketi.html', f: 599 },
    20: { ad: 'Yapabilirim TYT', yol: '/tyt-fizik-paketi.html', f: 799 },
    22: { ad: 'Yapabilirim YKS 2027 TYT', yol: '/yks2027-tyt-fizik.html', f: 599 },
    23: { ad: 'Yapabilirim YKS 2027 AYT', yol: '/yks2027-ayt-fizik.html', f: 599 }
  };
  var SITE = 'https://benfizikyapamiyorum.com', UR = window.BFY_URUN || null, onizle = false;
  try {
    if (/[?&]kilit=yeni\b/.test(location.search)) sessionStorage.setItem('bfy_kilit_onizle', '1');
    onizle = !YAYINDA && sessionStorage.getItem('bfy_kilit_onizle') === '1';
  } catch (e) { }
  var ACIK = YAYINDA || onizle;
  function say(ad) { if (!onizle && window.BFY && window.BFY.track) window.BFY.track(ad); }

  // Kilidin hangi sınıfa ait olduğu: önce kilidin kendi yazısı, sonra açık konu, sonra seçili sınıf.
  function sinifBul(el) {
    if (UR) return +UR.sinif;
    var m = el && /(^|\D)(9|10|11)\. sınıf/i.exec(el.textContent || ''); if (m) return +m[2];
    m = /^#\/[a-z]+\/(9|10|11)\./.exec(location.hash); if (m) return +m[1];
    var K = window.BFY_DIJITAL && window.BFY_DIJITAL.K, s = K && +K.sinif;
    return URUN[s] ? s : 11;
  }
  function lisansli(sn) { try { return window.BFY_ORTAK.sinifSeviye(sn) > 0; } catch (e) { return false; } }
  function alLink(u, cls) { return '<a class="' + cls + '" href="' + u.yol + '#fiyat" target="_blank" rel="noopener" data-kilit-al>Tam kitabı aç · ₺' + u.f + '</a>'; }
  function veliLink(sn, cls) {
    var u = URUN[sn], m = 'Fizik çalışmak için ' + u.ad + ' dijital kitabını kullanmak istiyorum. Ücretsiz bölümünü denedim. Tek ödeme, ₺' + u.f + '; abonelik yok, 3 gün içinde iade edilebiliyor. Veliler için bilgi: ' + SITE + u.yol + '#veliler';
    try { // aynı sınıfta yeterince soru çözdüyse karnesi de eklenir
      var o = !UR && window.BFY_VELI && window.BFY_VELI.karne();
      if (o && +o.s === sn && o.c >= 5) m += '\n\nŞimdiye kadarki çalışma karnem: ' + window.BFY_VELI.baglanti(o);
    } catch (e) { }
    return '<a class="' + cls + '" href="https://wa.me/?text=' + encodeURIComponent(m) + '" target="_blank" rel="noopener noreferrer" data-kilit-veli>Velime gönder</a>';
  }
  var GUVEN = '<p class="ke-guven">Tek ödeme, abonelik yok. 3 gün iade güvencesi.</p>';

  function stil() {
    if (document.getElementById('kilitEkStil')) return;
    var st = document.createElement('style'); st.id = 'kilitEkStil';
    st.textContent = '.kilit-bant.ke{display:block;padding:14px}.kilit-bant.ke>span{display:block;line-height:1.45}' +
      '.ke-dug{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.ke-dug a{flex:1 1 auto;min-height:44px;display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;padding:10px 14px;border-radius:12px;font-size:14.5px;font-weight:800;text-decoration:none;text-align:center;white-space:nowrap}' +
      '#uyg .ke-dug a.ke-al,#kodPencere .ke-dug a.ke-al{color:#fffef4}#uyg .ke-dug a.ke-veli{color:inherit}.ke-al{background:#244f40;border:1.5px solid #244f40}.ke-al:hover{background:#1b3b31}' +
      '.ke-veli{background:transparent;color:inherit;border:1.5px solid currentColor}' +
      '.ke-dug a:focus-visible,.ke-kod:focus-visible{outline:3px solid #e7a93b;outline-offset:2px}' +
      '.ke-alt{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:2px 12px;margin-top:8px}.ke-guven{margin:0;font-size:12.5px;font-weight:600;line-height:1.4}' +
      '.kilit-bant.ke button.ke-kod,.kilit-soru button.ke-kod{margin:0;background:none;border:0;color:inherit;font:inherit;font-size:13px;font-weight:700;text-decoration:underline;text-underline-offset:3px;padding:10px 0;min-height:44px;width:auto;cursor:pointer}' +
      '.kilit-soru .ke-dug{max-width:380px;margin:16px auto 0}.kilit-soru .ke-guven{margin-top:10px;color:inherit;opacity:.8}' +
      '#kodPencere .ke-dug{margin-top:8px}#kodPencere .ke-yok{margin:14px 0 0;font-weight:700;font-size:14px}#kodPencere .kod-al .ke-dug a{display:inline-flex;border-radius:12px}#kodPencere .kod-al .ke-al{color:#fffef4;border-color:#244f40}#kodPencere .kod-al .ke-veli{color:inherit}';
    document.head.appendChild(st);
  }
  function giydir() {
    var uyg = document.getElementById('uyg'); if (!uyg) return;
    [].forEach.call(uyg.querySelectorAll('.kilit-bant:not(.ke)'), function (b) {
      var d = b.querySelector('[data-kod]'); if (!d) return;
      var sn = sinifBul(b), u = URUN[sn]; if (!u || lisansli(sn)) return;
      var kisa = !!b.closest('.cozum-dj'), alt = document.createElement('div'); alt.className = 'ke-alt';
      b.classList.add('ke'); d.className = 'ke-kod';
      d.insertAdjacentHTML('beforebegin', '<div class="ke-dug">' + alLink(u, 'ke-al') + (kisa ? '' : veliLink(sn, 'ke-veli')) + '</div>');
      if (!kisa) alt.innerHTML = GUVEN;
      b.appendChild(alt); alt.appendChild(d);
    });
    [].forEach.call(uyg.querySelectorAll('.kilit-soru:not(.ke)'), function (b) {
      var d = b.querySelector('button[data-kod]'); if (!d) return;
      var sn = sinifBul(b), u = URUN[sn]; if (!u || lisansli(sn)) return;
      b.classList.add('ke'); d.className = 'ke-kod';
      d.insertAdjacentHTML('beforebegin', '<div class="ke-dug">' + alLink(u, 'ke-al') + veliLink(sn, 'ke-veli') + '</div>' + GUVEN);
    });
  }
  function pencere(el) {
    var k = document.querySelector('#kodPencere .kod-al'); if (!k) return;
    var kap = el.closest('.kilit-bant,.kilit-soru,.ayar-sat,.ipucu-alan') || el, sn = sinifBul(kap), u = URUN[sn]; if (!u) return;
    k.innerHTML = '<p class="ke-yok">Lisansın yok mu? ' + u.ad + ':</p><div class="ke-dug">' + alLink(u, 'ke-al') + veliLink(sn, 'ke-veli') + '</div>' + GUVEN;
  }
  function gorduMu() { // oturumda bir kez: kilitli soru ya da kilitli çözüm gördü
    var uyg = document.getElementById('uyg'); if (!uyg || onizle || !uyg.querySelector('.kilit-soru [data-kod],.cozum-dj .kilit-bant')) return;
    try { if (sessionStorage.getItem('bfy_kilit_gor')) return; sessionStorage.setItem('bfy_kilit_gor', '1'); } catch (e) { return; }
    say('kilit_gor');
  }
  document.addEventListener('click', function (e) {
    var t = e.target; if (!t || !t.closest) return;
    var kod = t.closest('[data-kod]');
    if (kod) { if (ACIK) pencere(kod); say('kilit_kod'); }
    else if (t.closest('[data-kilit-al],#kodPencere .kod-al a:not([data-kilit-veli])')) say('kilit_al');
    else if (t.closest('[data-kilit-veli]')) say('kilit_veli');
  }, true);
  function basla() {
    var uyg = document.getElementById('uyg'); if (!uyg) return;
    if (ACIK) stil();
    var isle = function () { try { if (ACIK) giydir(); gorduMu(); } catch (e) { } };
    try { new MutationObserver(isle).observe(uyg, { childList: true, subtree: true }); } catch (e) { }
    isle();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', basla); else basla();
})();
