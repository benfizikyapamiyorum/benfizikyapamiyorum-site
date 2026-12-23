/* Ben Fizik Yapamıyorum: reklam çerezi izni.
   Meta pikseli (bfy-meta.js) yalnızca ziyaretçi kabul ederse yüklenir.
   Tercih tarayıcıda durur: bfy_cerez_v1 = {k:'evet'|'hayir', t:zaman}. 6 ay sonra yeniden sorulur.
   Şerit yalnızca alt bilgisi olan sayfalarda çıkar; oyunların ve dijital kitabın üstüne binmez.
   gizlilik.html içindeki [data-cerez-tercih] kutusu tercihi değiştirir. */
(function () {
  if (window.BFYCerez) return;
  var LS = 'bfy_cerez_v1', SURE = 182 * 864e5, serit = null, bellek = null;
  function oku() {
    var v = bellek;
    try { v = JSON.parse(localStorage.getItem(LS)) || bellek; } catch (e) { /* sessiz */ }
    return v && (v.k === 'evet' || v.k === 'hayir') && Date.now() - v.t < SURE ? v.k : '';
  }
  function pikseliYukle() {
    if (window.BFYMeta || document.getElementById('bfy-meta-js')) return;
    var s = document.createElement('script');
    s.id = 'bfy-meta-js'; s.src = '/bfy-meta.js?v=20261121'; s.async = true;
    document.head.appendChild(s);
  }
  function metaCerezleriniSil() {
    var alan = location.hostname.replace(/^www\./, '');
    ['_fbp', '_fbc'].forEach(function (ad) {
      ['', ';domain=' + alan, ';domain=.' + alan].forEach(function (d) {
        document.cookie = ad + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/' + d;
      });
    });
  }
  function sec(k) {
    bellek = { k: k, t: Date.now() };
    try { localStorage.setItem(LS, JSON.stringify(bellek)); } catch (e) { /* sessiz */ }
    if (serit) { serit.remove(); serit = null; document.documentElement.classList.remove('bfy-cerez-acik'); }
    if (k === 'evet') pikseliYukle();
    else {
      metaCerezleriniSil();
      // Piksel bu sayfada çalışıyorsa durdurmanın kesin yolu sayfayı yenilemek.
      if (window.fbq) { location.reload(); return; }
    }
    kutulariCiz();
  }
  function stil() {
    if (document.getElementById('bfy-cerez-css')) return;
    var st = document.createElement('style'); st.id = 'bfy-cerez-css';
    st.textContent =
      '#bfy-cerez{position:fixed;left:16px;bottom:16px;z-index:9000;width:min(430px,calc(100vw - 32px));box-sizing:border-box;padding:16px 18px;border:1px solid #dbe3da;border-radius:16px;background:#fff;color:#253d35;box-shadow:0 14px 40px rgba(23,63,54,.18);font:500 14px/1.55 "Plus Jakarta Sans",system-ui,sans-serif;text-align:left}' +
      '#bfy-cerez p{margin:0 0 12px;font:inherit;color:inherit}#bfy-cerez a{color:#173f36;font-weight:700;text-decoration:underline;text-underline-offset:3px}' +
      '.bfy-cerez-dugmeler{display:flex;gap:10px}' +
      '.bfy-cerez-dugmeler button{flex:1 1 0;min-height:44px;padding:8px 14px;border:1px solid #173f36;border-radius:10px;background:#fff;color:#173f36;font:700 14px/1.3 "Plus Jakarta Sans",system-ui,sans-serif;cursor:pointer}' +
      '.bfy-cerez-dugmeler button:hover{background:#eef3ea}.bfy-cerez-dugmeler button:focus-visible{outline:3px solid #f1ca75;outline-offset:2px}' +
      '.bfy-cerez-dugmeler button[aria-pressed="true"]{background:#173f36;color:#fff}' +
      '@media(max-width:600px){#bfy-cerez{left:12px;right:12px;bottom:12px;width:auto}html.bfy-cerez-acik .clarity-wa{display:none!important}}@media print{#bfy-cerez{display:none}}';
    document.head.appendChild(st);
  }
  function dugmeler(yer) {
    yer.querySelectorAll('[data-cerez]').forEach(function (b) {
      b.addEventListener('click', function () { sec(b.getAttribute('data-cerez')); });
    });
  }
  function seritCiz() {
    if (serit || oku() || !document.querySelector('.bfy-alt,[data-cerez-serit]') || document.querySelector('[data-cerez-tercih]')) return;
    stil();
    serit = document.createElement('section');
    serit.id = 'bfy-cerez'; serit.setAttribute('aria-label', 'Reklam çerezi tercihi');
    serit.innerHTML = '<p>Instagram reklamlarımızın işe yarayıp yaramadığını görmek için Meta çerezi kullanmak istiyoruz. İstemezsen site aynen çalışır. <a href="' + (/^\/onizleme\//.test(location.pathname) ? '/onizleme/gizlilik.html' : '/gizlilik.html') + '">Ayrıntılar</a></p>' +
      '<div class="bfy-cerez-dugmeler"><button type="button" data-cerez="hayir">İstemiyorum</button><button type="button" data-cerez="evet">Kabul ediyorum</button></div>';
    document.body.appendChild(serit); document.documentElement.classList.add('bfy-cerez-acik'); dugmeler(serit);
  }
  function kutulariCiz() {
    document.querySelectorAll('[data-cerez-tercih]').forEach(function (y) {
      stil(); var k = oku();
      y.innerHTML = '<p role="status">' + (k === 'evet' ? 'Şu anki tercihin: reklam çerezine izin verdin.' : k === 'hayir' ? 'Şu anki tercihin: reklam çerezi kapalı.' : 'Henüz seçim yapmadın. Reklam çerezi şu an kapalı.') + '</p>' +
        '<div class="bfy-cerez-dugmeler"><button type="button" data-cerez="hayir" aria-pressed="' + (k === 'hayir') + '">İstemiyorum</button><button type="button" data-cerez="evet" aria-pressed="' + (k === 'evet') + '">Kabul ediyorum</button></div>';
      dugmeler(y);
    });
  }
  window.BFYCerez = { durum: oku, sec: sec };
  if (oku() === 'evet') pikseliYukle();
  function basla() { kutulariCiz(); seritCiz(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', basla); else basla();
})();
