/* Yazılıya 3 Gün Kala teklif kartı (₺199, 1. dönem 2. yazılı).
   1) /ucretsiz/pdf: öğrenci bir PDF indirince, indirdiği düğmenin bölümünün hemen altında bir kez açılır.
   2) Yazılıdan Kaç Alırım?: sonuç sayfasındaki 3 günlük planın altında (araclar/kac/kac.js çağırır).
   Fiyat ya da ürün numarası değişirse URUN; dönem bitince SON tarihi. Sayaçlar: y3t_gor|al|veli|bak + _pdf ya da _test. */
(function () {
  'use strict';
  var URUN = { 9: '52097230', 10: '52097345', 11: '52097395' }, FIYAT = '₺199', SON = new Date(2027, 0, 23);
  var ONIZ = location.pathname.indexOf('/onizleme/') === 0, SITE = 'https://benfizikyapamiyorum.com';
  function say(ad, et) { if (!ONIZ && window.BFY && window.BFY.track) window.BFY.track(ad + '_' + et.split('_')[0]); }
  function acik(s) { return !!URUN[s] && new Date() < SON; }
  function stil() {
    if (document.getElementById('y3t-stil')) return;
    var e = document.createElement('style'); e.id = 'y3t-stil';
    e.textContent = '.y3t{position:relative;display:grid;grid-template-columns:104px minmax(0,1fr);gap:20px;align-items:center;margin:18px 0 0;padding:20px;border-radius:16px;background:#fdf6e3;border:1px solid #ecd9a6;color:#253d35;text-align:left}' +
      '.y3t img{display:block;width:104px;height:auto;border-radius:8px;box-shadow:0 6px 16px rgba(23,63,54,.22)}' +
      '#main .y3t h3{margin:0 34px 6px 0;font-size:20px;line-height:1.3;font-weight:800;color:#173f36;letter-spacing:-.01em}' +
      '#main .y3t p{margin:0;font-size:15.5px;line-height:1.55;color:#253d35}' +
      '.y3t-dug{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}' +
      '#main .y3t-dug a{display:inline-flex;align-items:center;justify-content:center;min-height:46px;box-sizing:border-box;padding:10px 18px;border-radius:12px;font-size:15.5px;font-weight:800;line-height:1.25;text-decoration:none;border:1.5px solid #173f36}' +
      '#main .y3t-dug .y3t-al{background:#173f36;color:#fff}#main .y3t-dug .y3t-al:hover{background:#225246}#main .y3t-dug .y3t-veli{background:#fff;color:#173f36}#main .y3t-dug .y3t-veli:hover{background:#f4f1e4}' +
      '#main .y3t .y3t-alt{margin-top:10px;font-size:14px;color:#596a62}#main .y3t-alt a{color:#173f36;font-weight:700;text-decoration:underline;text-underline-offset:3px;display:inline-block;padding:6px 0}' +
      '#main .y3t-kapat{position:absolute;top:8px;right:8px;width:44px;height:44px;border:0;background:none;color:#596a62;font:400 26px/1 inherit;font-size:26px;cursor:pointer;border-radius:10px}' +
      '#main .y3t a:focus-visible,#main .y3t-kapat:focus-visible{outline:3px solid #e0a93a;outline-offset:2px}' +
      '@media(max-width:560px){.y3t{grid-template-columns:72px minmax(0,1fr);gap:14px;padding:16px;align-items:start}.y3t img{width:72px}.y3t-metin{display:contents}.y3t-ic{display:contents}.y3t-bas{align-self:center}.y3t-govde{grid-column:1/-1}#main .y3t h3{font-size:18px;margin-bottom:0}#main .y3t-dug a{flex:1 1 100%}}';
    document.head.appendChild(e);
  }
  // o: { yer: 'pdf' | 'test', baslik, metin, veli, kapat }
  function kart(s, o) {
    if (!acik(s)) return '';
    stil();
    var mesaj = (o.veli || 'Fizik yazılım yaklaşıyor.') + ' Yazılıya 3 Gün Kala kitapçığıyla hazırlanmak istiyorum: 3 günlük plan, çözümlü örnekler ve okulumun senaryosuna göre deneme var. ' + s + '. sınıf 2. yazılı kitapçığı ' + FIYAT + ', tek ödeme. Bilgi: ' + SITE + '/yazili-3-gun-kala.html#yazili-' + s;
    var et = o.yer + '_' + s;
    return '<aside class="y3t" data-y3t="' + et + '" aria-label="Yazılıya 3 Gün Kala kitapçığı"><img src="/img/yazili3gun/kapak-' + s + '-2y.webp" width="360" height="509" alt="' + s + '. sınıf 2. yazılı kitapçığının kapağı">' +
      '<div class="y3t-ic"><div class="y3t-bas"><h3>' + o.baslik + '</h3></div><div class="y3t-govde"><p>' + o.metin + '</p>' +
      '<div class="y3t-dug"><a class="y3t-al" href="https://www.shopier.com/benfizikyapamiyorum/' + URUN[s] + '" target="_blank" rel="noopener" data-y3="al">Kitapçığı al, ' + FIYAT + '</a>' +
      '<a class="y3t-veli" href="https://wa.me/?text=' + encodeURIComponent(mesaj) + '" target="_blank" rel="noopener noreferrer" data-y3="veli">Velime gönder</a></div>' +
      '<p class="y3t-alt">Tek ödeme, abonelik yok. <a href="/yazili-3-gun-kala.html" data-y3="bak">Önce içine bak</a></p></div></div>' +
      (o.kapat ? '<button type="button" class="y3t-kapat" aria-label="Kapat">×</button>' : '') + '</aside>';
  }
  function bagla(kok) {
    var k = kok.querySelector('.y3t'); if (!k) return;
    var et = k.getAttribute('data-y3t'); say('y3t_gor', et);
    k.addEventListener('click', function (e) { var a = e.target.closest('[data-y3]'); if (a) say('y3t_' + a.getAttribute('data-y3'), et); });
  }
  window.BFY_Y3 = { kart: kart, bagla: bagla };

  // Ücretsiz PDF sayfası: 2. yazılıyla ilgili bir dosya indirildikten sonra
  var kapali = 'bfy_y3t_kapat';
  function kapandiMi() { try { return Date.now() - (+localStorage.getItem(kapali) || 0) < 7 * 864e5; } catch (e) { return false; } }
  if (document.querySelector('.un-s[data-g]')) document.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-bfy-event="free_pdf_download"]'); if (!a) return;
    var m = /^(senaryo|senaryo_dosya|dosya|songece)_(9|10|11)(_|$)/.exec(a.getAttribute('data-bfy-lab') || ''); if (!m) return;
    var s = +m[2], blok = a.closest('.un-blok,.un-dosya'); if (!blok || !acik(s) || kapandiMi() || document.querySelector('.y3t')) return;
    var kap = document.createElement('div'); kap.innerHTML = kart(s, {
      yer: 'pdf', kapat: true, baslik: 'Dosyan iniyor. 3 günlük plana da ihtiyacın var mı?',
      metin: 'Yazılıya 3 Gün Kala kitapçığında hangi gün neyi okuyacağın, hangi soruyu çözeceğin sayfa sayfa yazılı. 10 çözümlü örnek ve her senaryo için 40 dakikalık deneme içinde. Telefonda da açılır.'
    });
    // İndirme düğmesinin hemen altı: kağıt seçme kutusunda seçili dosyanın sonuna, büyük dosya kartında kartın altına.
    var yer = a.closest('.un-szk'); if (yer) yer.appendChild(kap); else if (a.matches('.un-sg')) a.after(kap); else blok.after(kap);
    bagla(kap);
    kap.querySelector('.y3t-kapat').onclick = function () { try { localStorage.setItem(kapali, Date.now()); } catch (e) { } kap.remove(); a.focus(); };
  });
})();
