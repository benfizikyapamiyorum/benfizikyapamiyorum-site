/* BFY blog yorumları: onaylı yorumları gösterir, yeni yorumu onaya gönderir. */
(function () {
  'use strict';
  var kutu = document.querySelector('[data-blog-yorum]');
  if (!kutu) return;
  var slug = kutu.getAttribute('data-blog-yorum');
  var baslik = kutu.getAttribute('data-baslik') || document.title;
  var soru = kutu.getAttribute('data-soru') || '';
  var UC = 'https://formspree.io/f/xykqweby';
  var AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function tarih(t) {
    var m = /^(\d{4})-(\d{2})/.exec(t || '');
    return m ? AYLAR[parseInt(m[2], 10) - 1] + ' ' + m[1] : '';
  }

  kutu.innerHTML =
    '<h2>Sen ne düşünüyorsun?</h2>' +
    (soru ? '<p class="by-soru">' + esc(soru) + '</p>' : '') +
    '<div class="by-liste" id="by-liste" aria-live="polite"></div>' +
    '<form class="by-form" id="by-form" novalidate>' +
      '<h3>Yorumunu ya da tahminini yaz</h3>' +
      '<div class="by-satir">' +
        '<label>Adın<input name="ad" required maxlength="24" autocomplete="given-name" placeholder="Örn. Elif"></label>' +
        '<label>Sınıfın (istersen)<select name="sinif"><option value="">Seçme</option><option>9. Sınıf</option><option>10. Sınıf</option><option>11. Sınıf</option><option>12. Sınıf</option><option>Mezun</option><option>Öğretmen</option><option>Veli</option></select></label>' +
      '</div>' +
      '<label>Yorumun<textarea name="metin" required minlength="5" maxlength="800" placeholder="Tahminin, sorun ya da eklemek istediğin bir şey"></textarea></label>' +
      '<div class="by-bal" aria-hidden="true"><label>Bu alanı boş bırak<input name="_gotcha" tabindex="-1" autocomplete="off"></label></div>' +
      '<p class="by-not">Yorumun Timur Yıldırım’ın onayından sonra burada görünür. Soyadını, telefonunu ya da okulunu yazma.</p>' +
      '<button type="submit">Yorumu gönder</button>' +
      '<p class="by-durum" id="by-durum" role="status"></p>' +
    '</form>';

  var liste = document.getElementById('by-liste');
  var form = document.getElementById('by-form');
  var durum = document.getElementById('by-durum');

  function ciz(yorumlar) {
    if (!yorumlar.length) {
      liste.outerHTML = '<p class="by-bos" id="by-liste">Bu yazıya henüz yorum yazılmadı. İlk yazan sen ol.</p>';
      return;
    }
    liste.innerHTML = yorumlar.map(function (y) {
      return '<article class="by-kart"><header><strong>' + esc(y.ad) + '</strong>' +
        (y.sinif ? '<small>' + esc(y.sinif) + '</small>' : '') +
        (tarih(y.tarih) ? '<small>' + tarih(y.tarih) + '</small>' : '') + '</header>' +
        '<p>' + esc(y.metin) + '</p>' +
        (y.cevap ? '<div class="by-cevap"><strong>Timur Hoca</strong><p>' + esc(y.cevap) + '</p></div>' : '') +
        '</article>';
    }).join('');
  }

  var xhr = new XMLHttpRequest();
  xhr.open('GET', 'yorumlar.json?v=' + new Date().toISOString().slice(0, 10));
  xhr.onload = function () {
    var d = [];
    try { d = (JSON.parse(xhr.responseText).yorumlar || []).filter(function (y) { return y.yazi === slug; }); } catch (e) {}
    ciz(d);
  };
  xhr.onerror = function () { ciz([]); };
  xhr.send();

  var gonderiliyor = false;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (gonderiliyor) return;
    if (form.elements._gotcha.value) return;
    var ad = form.elements.ad.value.trim();
    var metin = form.elements.metin.value.trim();
    durum.className = 'by-durum hata';
    if (ad.length < 2) { durum.textContent = 'Adını yazar mısın?'; form.elements.ad.focus(); return; }
    if (metin.length < 5) { durum.textContent = 'Yorumun biraz kısa kaldı.'; form.elements.metin.focus(); return; }
    gonderiliyor = true;
    var btn = form.querySelector('button');
    btn.disabled = true; btn.textContent = 'Gönderiliyor…';
    durum.textContent = '';
    var veri = new FormData();
    veri.append('ad', ad);
    veri.append('sinif', form.elements.sinif.value);
    veri.append('metin', metin);
    veri.append('yazi', slug);
    veri.append('yazi_basligi', baslik);
    veri.append('tur', 'blog-yorumu');
    veri.append('sayfa_url', location.href.split('?')[0]);
    veri.append('_subject', 'BFY · Onay bekleyen blog yorumu');
    var p = new XMLHttpRequest();
    p.open('POST', UC);
    p.setRequestHeader('Accept', 'application/json');
    p.timeout = 15000;
    function bitti(ok) {
      gonderiliyor = false; btn.disabled = false; btn.textContent = 'Yorumu gönder';
      if (ok) {
        form.reset();
        durum.className = 'by-durum ok';
        durum.textContent = 'Yorumun ulaştı. Onaylanınca burada görünecek, teşekkürler.';
      } else {
        durum.className = 'by-durum hata';
        durum.textContent = 'Gönderilemedi. İnternetini kontrol edip tekrar dener misin?';
      }
    }
    p.onload = function () { bitti(p.status >= 200 && p.status < 300); };
    p.onerror = p.ontimeout = function () { bitti(false); };
    p.send(veri);
  });
})();
