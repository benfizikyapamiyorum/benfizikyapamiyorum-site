/* Ben Fizik Yapamıyorum hesabı (önizleme). Uygulamadaki hesapla aynıdır.
   Yalnız yayınlanabilir anahtar bulunur. Giriş zorunlu değildir; kodla açma aynen çalışır. */
(function () {
  'use strict';
  var C = window.BFY_HESAP_AYAR || {
    url: 'https://lnnghjmpyspzugpihuwj.supabase.co',
    anahtar: 'sb_publishable_vL80zxOK_SU5CXv4E8URPg_6nWZysK2',
    kodApi: 'https://bfy-geri.netlify.app/api/kod'
  };
  var OTURUM = 'bfy_hesap_oturum_v1';
  function oku(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function yaz(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
  function bas(jeton) { var h = { apikey: C.anahtar, 'Content-Type': 'application/json' }; if (jeton) h.Authorization = 'Bearer ' + jeton; return h; }
  function ag(yol, govde, jeton) {
    return fetch(C.url + yol, { method: 'POST', headers: bas(jeton), body: JSON.stringify(govde || {}) }).then(function (r) {
      return r.text().then(function (t) { var d = {}; try { d = t ? JSON.parse(t) : {}; } catch (e) { } return { ok: r.ok, durum: r.status, veri: d }; });
    }, function () { throw new Error('Bağlantı kurulamadı. İnternetini kontrol edip yeniden dene.'); });
  }
  function oturumYaz(d) { yaz(OTURUM, d ? { access_token: d.access_token, refresh_token: d.refresh_token, bitis: Date.now() + (d.expires_in || 3600) * 1000, eposta: (d.user && d.user.email) || '' } : null); }
  function erisim() {
    var s = oku(OTURUM); if (!s) return Promise.resolve(null);
    if (s.bitis - Date.now() > 60000) return Promise.resolve(s.access_token);
    return ag('/auth/v1/token?grant_type=refresh_token', { refresh_token: s.refresh_token }).then(function (r) {
      if (!r.ok || !r.veri.access_token) { if (r.durum === 400 || r.durum === 401) oturumYaz(null); return null; }
      if (!r.veri.user) r.veri.user = { email: s.eposta };
      oturumYaz(r.veri); return r.veri.access_token;
    });
  }
  function islev(govde) {
    return erisim().then(function (j) {
      if (!j) throw new Error('Önce giriş yap.');
      return ag('/functions/v1/bfy-lisans', govde, j).then(function (r) {
        if (!r.ok) throw new Error(r.veri.hata || 'Şu an işlem yapılamadı. Biraz sonra yeniden dene.');
        return r.veri;
      });
    });
  }
  /* Yalnız lisansın kendisi gönderilir. Hoca Kiti linkindeki cihaz anahtarı (a=...) bu cihazdan çıkmaz. */
  function lisansAyikla(t) { var m = String(t || '').match(/[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{80,}/); if (!m) throw new Error('Bu bir lisans linki ya da kodu değil. E-postandaki linkin tamamını yapıştır.'); return m[0]; }
  function kitOku() { var o = oku('bfy_hoca_kiti'); return o && typeof o === 'object' ? o : {}; }
  function cihazOku() { var o = oku('bfy_lisanslar'); return o && typeof o === 'object' ? o : {}; }

  window.BFY_HESAP = {
    eposta: function () { var s = oku(OTURUM); return s ? s.eposta : ''; },
    kodIste: function (eposta) {
      eposta = String(eposta || '').trim();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(eposta)) return Promise.reject(new Error('E-posta adresini kontrol et.'));
      return ag('/auth/v1/otp', { email: eposta, create_user: true }).then(function (r) {
        if (r.ok) return true;
        throw new Error(r.durum === 429 ? 'Çok fazla kod istendi. Biraz bekleyip yeniden dene.' : 'Kod gönderilemedi. Biraz sonra yeniden dene.');
      });
    },
    kodDogrula: function (eposta, kod) {
      kod = String(kod || '').replace(/\s/g, '');
      if (!/^\d{6,10}$/.test(kod)) return Promise.reject(new Error('E-postadaki sayısal kodu eksiksiz yaz.'));
      return ag('/auth/v1/verify', { email: String(eposta || '').trim(), token: kod, type: 'email' }).then(function (r) {
        if (!r.ok || !r.veri.access_token) throw new Error(r.durum === 429 ? 'Çok fazla deneme yapıldı. Biraz bekleyip yeniden dene.' : 'Kod geçersiz ya da süresi dolmuş. Yeni kod iste.');
        oturumYaz(r.veri); return true;
      });
    },
    cikis: function () { var s = oku(OTURUM); oturumYaz(null); return s ? ag('/auth/v1/logout', {}, s.access_token).then(function () { }, function () { }) : Promise.resolve(); },
    /* 8 haneli kod, lisans linki ya da jeton kabul eder. */
    bagla: function (girdi) {
      girdi = String(girdi || '').trim();
      var kisa = girdi.toUpperCase().replace(/[^A-Z0-9]/g, '');
      var hazir = (girdi.indexOf('.') < 0 && kisa.length === 8)
        ? fetch(C.kodApi + '?k=' + kisa, { cache: 'no-store' }).then(function (r) { return r.json().then(function (d) { if (!r.ok || !d.link) throw new Error(d.hata || 'Bu kod bulunamadı.'); return d.link; }); }, function () { throw new Error('Bağlantı kurulamadı. İnternetini kontrol edip yeniden dene.'); })
        : Promise.resolve(girdi);
      return hazir.then(function (lisans) { return islev({ islem: 'bagla', lisans: lisansAyikla(lisans) }); });
    },
    /* Hesaptaki lisansları getirir ve bu cihaza yazar; kitaplar kendiliğinden açılır. Cihazdaki başka lisans silinmez. */
    cihazaGetir: function () {
      return islev({ islem: 'liste' }).then(function (d) {
        var o = cihazOku(), yeni = 0;
        (d.lisanslar || []).forEach(function (l) { if (l.sinif > 30) return; /* kitler kendi kaydında */ if (o[l.sinif] !== l.jeton) { if (!o[l.sinif]) yeni++; o[l.sinif] = l.jeton; } });
        yaz('bfy_lisanslar', o);
        return { lisanslar: d.lisanslar || [], yeni: yeni };
      });
    },
    /* Bu cihazda kayıtlı, henüz hesaba bağlanmamış olabilecek lisanslar. */
    cihazdakiler: function () { var o = cihazOku(); return Object.keys(o).filter(function (s) { return typeof o[s] === 'string' && o[s].indexOf('.') > 0; }).map(function (s) { return { sinif: +s, jeton: o[s] }; }).concat(this.cihazKitleri()); },
    /* Bu cihazda açılmış Hoca Kitleri (31-34 = 9-12. sınıf). */
    cihazKitleri: function () { var k = kitOku(); return Object.keys(k).filter(function (s) { return k[s] && typeof k[s].j === 'string'; }).map(function (s) { return { sinif: +s + 22, jeton: k[s].j }; }); }
  };
})();
