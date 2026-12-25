/* Ürün sayfası vitrini: soruyu cevaplama, yanlışın nedeni, çözüm. İçerik sayfada yazılıdır (araclar/urun/soru.py). */
(function () {
  'use strict';
  var kart = document.querySelector('[data-us-soru]'); if (!kart) return;
  var dugme = [].slice.call(kart.querySelectorAll('.us-sik')), kutu = kart.querySelector('.us-sonuc'), bas = kutu.querySelector('.us-bas2'), yazi = kutu.querySelector('.us-neden');
  var ilk = -1, dogru = dugme.findIndex(function (b) { return b.hasAttribute('data-dogru'); });
  function say(ad) { if (window.BFY && window.BFY.track) window.BFY.track(ad); }
  dugme.forEach(function (b, i) {
    b.addEventListener('click', function () {
      var yeni = ilk < 0, d = i === dogru, h = 'ABCDE'.charAt(i);
      if (yeni) { ilk = i; say('vitrin_coz'); kart.classList.add('us-bitti'); }
      dugme.forEach(function (x, j) { x.classList.toggle('us-y', j === i && !d); x.classList.toggle('us-d', j === dogru); x.setAttribute('aria-pressed', String(j === i)); });
      bas.textContent = d ? (yeni ? 'Doğru!' : h + ' doğru cevap') : (yeni ? 'Olmadı. Senin seçimin neden yanlış?' : h + ' neden yanlış?');
      yazi.textContent = b.getAttribute('data-neden');
      kutu.classList.toggle('us-sd', d);
      [].forEach.call(kart.querySelectorAll('[data-us-sonra]'), function (x) { x.hidden = false; });
      if (yeni) { // sonuç ekranın altında kalıyorsa yumuşakça getir
        var r = kutu.getBoundingClientRect(), tas = r.bottom - (window.innerHeight - 16);
        if (tas > 0) window.scrollBy({ top: tas, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
      }
    });
  });
  kart.addEventListener('click', function (e) { if (e.target.closest('[data-us-kitap]')) say('vitrin_kitap'); });
})();
