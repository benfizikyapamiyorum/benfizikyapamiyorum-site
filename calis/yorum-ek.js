/* ===========================================================
   Yapabilirim — Yorum isteği eki
   Kitabı satın almış ve bir süre kullanmış öğrenciye ana ekranda bir kez
   "Kitap işine yaradı mı?" kartı gösterir. Kart sitedeki yorum formunu o ürün
   seçili olarak açar (/yorum/?urun=Yapabilirim 11&s=11). Form, bu cihazdaki lisansı
   kendisi tanır; yorum "Doğrulanmış kullanıcı" olarak gider. Buradan hiçbir veri
   gönderilmez; yorum formda yazılır ve onaydan sonra yayımlanır.
   Yapabilirim 9-10-11 (/calis/) ile TYT, YKS 2027 TYT ve AYT kitaplarında çalışır.
   Lisanslı öğrencinin ana ekranında ayrıca kalıcı bir "Yorum yaz" satırı durur (soru şartı yok).
   Kitaba tek satırla bağlanır: <script defer src="/calis/yorum-ek.js?v=4"></script>
   (Kitap yeniden derlenirse bu satır derleme şablonunda, build.js içinde durur.)
   =========================================================== */
(function () {
  'use strict';
  var UR = window.BFY_URUN || null; // TYT / YKS 2027 kitaplarında tanımlı; Yapabilirim 9-10-11'de yok
  var UR_AD = { 20: 'Yapabilirim TYT', 21: 'Yapabilirim AYT', 22: 'YKS 2027 TYT', 23: 'YKS 2027 AYT' };
  var DEPO = 'bfy_yorum_v1' + (UR && UR.kod ? '_' + UR.kod : ''), GUN = 864e5, EN_AZ_SORU = 30, EN_AZ_KONU = 2;
  function oku() { try { return JSON.parse(localStorage.getItem(DEPO)) || {}; } catch (e) { return {}; } }
  function yaz(o) { try { localStorage.setItem(DEPO, JSON.stringify(o)); } catch (e) { } }
  function tumSorular(konu) { return (konu.sorular || []).concat((konu.setler || []).reduce(function (a, st) { return a.concat(st.sorular || []); }, [])); }

  // Öğrencinin en çok çalıştığı ve lisansı olan sınıf; koşullar sağlanmıyorsa null.
  function uygunSinif() {
    var DJ = window.BFY_DIJITAL, K = DJ && DJ.K, BANK = window.BFY_BANK, ORTAK = window.BFY_ORTAK;
    if (!K || !BANK || !K.q || !ORTAK || typeof ORTAK.sinifSeviye !== 'function') return null;
    if (UR) { // tek ürünlü kitap: bütün konular bu ürüne aittir
      if (!UR_AD[UR.sinif]) return null;
      var top = 0, konu = 0;
      Object.keys(BANK).forEach(function (kid) { var c = 0; tumSorular(BANK[kid]).forEach(function (q) { if (K.q[q.id]) c++; }); top += c; if (c) konu++; });
      if (top < EN_AZ_SORU || konu < EN_AZ_KONU) return null;
      try { return ORTAK.sinifSeviye(+UR.sinif) > 0 ? String(UR.sinif) : null; } catch (e) { return null; }
    }
    var say = {};
    Object.keys(BANK).forEach(function (kid) {
      var m = /^(9|10|11)\./.exec(kid); if (!m) return;
      var S = say[m[1]] || (say[m[1]] = { soru: 0, konu: 0 }), c = 0;
      tumSorular(BANK[kid]).forEach(function (q) { if (K.q[q.id]) c++; });
      S.soru += c; if (c) S.konu++;
    });
    var sn = null;
    ['9', '10', '11'].forEach(function (n) {
      var S = say[n]; if (!S || S.soru < EN_AZ_SORU || S.konu < EN_AZ_KONU) return;
      var lisans = 0; try { lisans = ORTAK.sinifSeviye(+n) > 0 ? 1 : 0; } catch (e) { }
      if (!lisans) return;
      if (sn == null || S.soru > say[sn].soru) sn = n;
    });
    return sn;
  }

  function kart(sn) {
    var urun = UR_AD[sn] || ('Yapabilirim ' + sn);
    return '<section class="yeni-kart" id="yorumKart" aria-label="Yorum yaz"><div class="yk-ust"><span class="yk-rozet">1 dakika</span><b>Kitap işine yaradı mı?</b>' +
      '<button type="button" class="yk-kapat" data-yorum-kapat aria-label="Kapat">✕</button></div>' +
      '<div class="yk-ozellik"><span class="yk-ik" aria-hidden="true">💬</span><div><b>Bir iki cümleyle yaz</b>' +
      '<p>Almayı düşünen arkadaşlarına yol gösterir. Beğenmediğin bir yer varsa onu da yaz, düzeltelim. Soyadın sitede görünmez, yalnızca baş harfi çıkar.</p></div></div>' +
      '<div class="yk-alt"><a class="btn yesil ince" href="/yorum/?urun=' + encodeURIComponent(urun) + '&s=' + encodeURIComponent(sn) + '" target="_blank" rel="noopener" data-yorum-yaz>Yorum yaz</a></div></section>';
  }

  // Lisansı olan sınıf (soru şartı aranmaz): ana ekrandaki kalıcı "Yorum yaz" satırı için.
  function lisansliSinif() {
    var ORTAK = window.BFY_ORTAK; if (!ORTAK || typeof ORTAK.sinifSeviye !== 'function') return null;
    var var_ = function (n) { try { return ORTAK.sinifSeviye(+n) > 0; } catch (e) { return false; } };
    if (UR) return UR_AD[UR.sinif] && var_(UR.sinif) ? String(UR.sinif) : null;
    var DJ = window.BFY_DIJITAL, K = DJ && DJ.K, BANK = window.BFY_BANK || {}, en = null, enSay = -1;
    ['9', '10', '11'].forEach(function (n) {
      if (!var_(n)) return;
      var c = 0; if (K && K.q) Object.keys(BANK).forEach(function (kid) { if (kid.indexOf(n + '.') === 0) tumSorular(BANK[kid]).forEach(function (q) { if (K.q[q.id]) c++; }); });
      if (c > enSay) { en = n; enSay = c; }
    });
    return en;
  }
  function satir(sn) {
    var urun = UR_AD[sn] || ('Yapabilirim ' + sn);
    return '<a class="yorum-satir" id="yorumSatir" href="/yorum/?urun=' + encodeURIComponent(urun) + '&s=' + encodeURIComponent(sn) + '" target="_blank" rel="noopener">' +
      '<span class="ys-ik" aria-hidden="true">💬</span><span class="ys-yazi"><b>Yorum yaz</b><small>' + urun + ' hakkındaki düşünceni paylaş</small></span><span class="ys-ok" aria-hidden="true">→</span></a>';
  }
  function stilEkle() {
    if (document.getElementById('yorumSatirStil')) return;
    var st = document.createElement('style'); st.id = 'yorumSatirStil';
    st.textContent = '.yorum-satir{display:flex;align-items:center;gap:12px;margin:12px 0;padding:12px 14px;border:1px solid rgba(23,63,54,.18);border-radius:14px;background:#fff;color:#173f36;text-decoration:none;-webkit-tap-highlight-color:transparent}' +
      '.yorum-satir .ys-ik{flex:none;width:38px;height:38px;border-radius:10px;background:#f3e7dc;display:grid;place-items:center;font-size:19px}' +
      '.yorum-satir .ys-yazi{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.3}.yorum-satir b{font-size:15px}.yorum-satir small{font-size:12.5px;opacity:.75}' +
      '.yorum-satir .ys-ok{flex:none;font-size:18px;opacity:.6}.yorum-satir:hover,.yorum-satir:focus-visible{border-color:#173f36}';
    document.head.appendChild(st);
  }

  function yerlestir() {
    var uyg = document.getElementById('uyg'); if (!uyg) return;
    var h = location.hash || '#/'; if (!(h === '#/' || h === '#' || h === '')) return;
    var hero0 = uyg.querySelector('.hero');
    if (hero0 && !document.getElementById('yorumSatir')) { var ls = lisansliSinif(); if (ls) { stilEkle(); hero0.insertAdjacentHTML('afterend', satir(ls)); } }
    if (document.getElementById('yorumKart')) return;
    if (uyg.querySelector('.yeni-kart')) return; // ana ekranda başka bir kart (veli karnesi, anket, yenilik) varken çıkma
    var a = oku(); if (a.yazdi || (a.sonra && Date.now() < a.sonra)) return;
    var hero = uyg.querySelector('.hero'); if (!hero) return;
    var sn = uygunSinif(); if (!sn) return;
    var ys = document.getElementById('yorumSatir'); if (ys) ys.remove(); // kart görünürken satır tekrar olmasın
    hero.insertAdjacentHTML('afterend', kart(sn));
  }

  document.addEventListener('click', function (e) {
    var t = e.target; if (!t || !t.closest) return;
    var k;
    if (t.closest('[data-yorum-yaz]')) { var a = oku(); a.yazdi = Date.now(); yaz(a); k = document.getElementById('yorumKart'); if (k) setTimeout(function () { k.remove(); }, 400); }
    else if (t.closest('[data-yorum-kapat]')) { var b = oku(); b.sonra = Date.now() + 30 * GUN; yaz(b); k = document.getElementById('yorumKart'); if (k) k.remove(); }
  });

  function basla() {
    var uyg = document.getElementById('uyg'); if (!uyg) return;
    var bekle = null, dene = function () { clearTimeout(bekle); bekle = setTimeout(function () { try { yerlestir(); } catch (e) { } }, 160); };
    try { new MutationObserver(dene).observe(uyg, { childList: true }); } catch (e) { }
    window.addEventListener('hashchange', dene); dene();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', basla); else basla();
})();
