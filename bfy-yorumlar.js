/* BFY · Ortak Yorum & Sosyal Kanıt Sistemi
   Kullanım: Herhangi bir sayfaya <div class="clarity-wrap" data-bfy-yorumlar data-sayfa="ana"></div> ekle.
   Onaylanan yorumlar bfy-yorumlar.json dosyasından okunur; yeni yorumlar özel form gelen kutusuna gönderilir. */
(() => {
  'use strict';
  const slots = [...document.querySelectorAll('[data-bfy-yorumlar]')];
  if (!slots.length) return;

  const ROL_AD = { ogrenci: 'Öğrenci', veli: 'Veli', ogretmen: 'Öğretmen' };
  // Ürün yorumlarına ayrılmış Formspree formu ("Ürün yorumları"). reCAPTCHA ve alan adı kısıtı bu formda açık;
  // blog, oyun, yıllık plan ve Hoca Kiti deneme formları eski formda (xykqweby) kalır, onlarda reCAPTCHA açılmamalı.
  const FORM_ENDPOINT = 'https://formspree.io/f/xkjbvyko';
  // Spam koruması: Google reCAPTCHA v2 "site key" (herkese açık anahtar). Boşken kutu görünmez.
  // Doldurulunca: Formspree → form → Settings → CAPTCHA → Custom reCAPTCHA alanına GİZLİ anahtarı gir.
  const RECAPTCHA_SITE_KEY = '6LfzmksuAAAAAN8n4bOjwL8W_LxNOKJlhtXiWaJU';
  // Aynı tarayıcıdan gönderim sınırı: iki gönderim arası 60 sn, günde en fazla 5; form açıldıktan sonra en az 4 sn.
  const SINIR = { ara: 60e3, gun: 5, enAz: 4e3 }, SINIR_KEY = 'bfy_yorum_gonderim';
  const gonderimler = () => { try { return (JSON.parse(localStorage.getItem(SINIR_KEY) || '[]') || []).filter(t => Date.now() - t < 864e5); } catch (e) { return []; } };
  const gonderimYaz = () => { try { localStorage.setItem(SINIR_KEY, JSON.stringify(gonderimler().concat(Date.now()))); } catch (e) { } };
  let acilisAni = 0, rcId = null, rcYuk = null;
  const rcHazirla = kutu => {
    if (!RECAPTCHA_SITE_KEY || rcId !== null) return;
    if (!rcYuk) rcYuk = new Promise((ok, no) => {
      window.__bfyRc = ok; const sc = document.createElement('script');
      sc.src = 'https://www.google.com/recaptcha/api.js?render=explicit&hl=tr&onload=__bfyRc'; sc.async = true; sc.onerror = no; document.head.appendChild(sc);
    });
    rcYuk.then(() => { if (rcId === null) { kutu.hidden = false; rcId = window.grecaptcha.render(kutu, { sitekey: RECAPTCHA_SITE_KEY }); } }).catch(() => { rcYuk = null; });
  };
  const esc = s => String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // Puan yazmayan yorum yıldızsız çıkar ve ortalamaya katılmaz.
  const ortalama = l => { const p = l.map(r => Number(r.puan)).filter(Boolean); return p.length ? (p.reduce((a, b) => a + b, 0) / p.length).toFixed(1) : null; };
  const stars = n => '★'.repeat(Math.max(1, Math.min(5, Number(n) || 5))) + '☆'.repeat(5 - Math.max(1, Math.min(5, Number(n) || 5)));

  // Doğrulanmış kullanıcı mührü: tırtıklı mühür + beyaz tik (yazı karakteri değil, çizim; her cihazda aynı görünür).
  const MUHUR = '<svg class="bfy-muhur" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8.88 2.39A3.55 3.55 0 0 1 15.12 2.39A3.55 3.55 0 0 1 20.17 6.06A3.55 3.55 0 0 1 22.1 12A3.55 3.55 0 0 1 20.17 17.94A3.55 3.55 0 0 1 15.12 21.61A3.55 3.55 0 0 1 8.88 21.61A3.55 3.55 0 0 1 3.83 17.94A3.55 3.55 0 0 1 1.9 12A3.55 3.55 0 0 1 3.83 6.06A3.55 3.55 0 0 1 8.88 2.39z"/><path fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" d="M7.2 12.4l3.3 3.3 6.3-6.9"/></svg>';

  // Sitede soyadın yalnızca baş harfi görünür: "Elif Kaya" -> "Elif K."
  const basHarf = w => { const c = [...String(w || '').trim()][0]; return c ? c.toLocaleUpperCase('tr-TR') + '.' : ''; };
  const maskAd = ad => {
    const p = String(ad || '').trim().split(/\s+/).filter(Boolean);
    if (p.length < 2) return p[0] || '';
    return p.slice(0, -1).join(' ') + ' ' + basHarf(p[p.length - 1]);
  };

  const buyukBas = t => String(t || '').trim().split(/\s+/).filter(Boolean).map(w => { const c = [...w]; return c[0].toLocaleUpperCase('tr-TR') + c.slice(1).join('').toLocaleLowerCase('tr-TR'); }).join(' ');
  // Formdan gelen ad + soyad: "zeynep", "arslan kaya" -> "Zeynep A."
  const gorunenAd = (ad, soyad) => (buyukBas(ad) + ' ' + basHarf(soyad)).trim();

  /* ---- Satın alma doğrulaması ----
     Dijital kitap lisansı imzalı bir koddur (ECDSA P-256); kitabı açan cihazda tarayıcı deposunda durur.
     Ürün yorumu yalnızca geçerli lisansla gönderilir. Buradaki kontrol kolaylık içindir; asıl kontrol,
     yorum yayımlanmadan önce araclar/yorum/dogrula.js ile yeniden yapılır. */
  const LISANS_PUB = [
    { kty: 'EC', crv: 'P-256', x: '_TaTTBflkNhET_aI5hsfW9UGRrxkG8CSUZ6NuZht-TQ', y: 'qBWA-eJwvUagRLMiCF_HbuHx-L_uPfA1FRcHd0hwDUU' },
    { kty: 'EC', crv: 'P-256', x: 'vmG6TPdeE0BDMUH0-KXeZpGziz15ZXnV4HluaZ1R8a4', y: 'nAUayVW3k26LUy5pjX9EcNgqKx0-jNVwF9F1qx6-H0g' },
    { kty: 'EC', crv: 'P-256', x: 'A8g56joCkHa8ofk4AssLijcRWEl_n1s9hvi15ytbigA', y: 'mZ1-1ultGhMPqNZcnqsf0vP63Fhhd_I_mZy60SXlIgM' }
  ];
  const URUN_AD = { 9: 'Yapabilirim 9', 10: 'Yapabilirim 10', 11: 'Yapabilirim 11', 12: 'Yapabilirim 12', 20: 'Yapabilirim TYT (Maarif)', 21: 'Yapabilirim AYT (Maarif)', 22: 'YKS 2027 TYT', 23: 'YKS 2027 AYT', 24: 'YKS 2027 TYT Deneme Paketi', 25: 'YKS 2027 AYT Deneme Paketi', 26: 'TYT Deneme Paketi' };
  const SAYFA_SINIF = { y9: [9], y10: [10], y11: [11], tyt: [20, 26], yks2027: [22, 23, 24, 25] };
  const KOD_API = 'https://bfy-geri.netlify.app/api/kod?k=';
  const b64uBayt = t => { t = t.replace(/-/g, '+').replace(/_/g, '/'); while (t.length % 4) t += '='; return Uint8Array.from(atob(t), c => c.charCodeAt(0)); };
  async function lisansCoz(metin) {
    const m = String(metin || '').match(/([A-Za-z0-9_-]{8,})\.([A-Za-z0-9_-]{80,90})/);
    if (!m || !window.crypto || !crypto.subtle) return null;
    try {
      const veri = b64uBayt(m[1]), imza = b64uBayt(m[2]);
      let p = new TextDecoder().decode(veri).split('|'), sinif;
      if (p[0] === 'B1' && p.length >= 4) sinif = 11;
      else if (p[0] === 'B2' && p.length >= 5 && URUN_AD[p[1]]) { sinif = +p[1]; p = p.slice(1); }
      else return null;
      for (const jwk of [].concat(window.BFY_LISANS_PUB || LISANS_PUB)) {
        const anahtar = await crypto.subtle.importKey('jwk', jwk, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
        if (await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, anahtar, imza, veri))
          return { tur: 'lisans', sinif, seviye: p[1] === '2' ? 2 : 1, no: p[2], jeton: m[0], urun: URUN_AD[sinif] + (p[1] === '2' ? ' (öğretmen)' : '') };
      }
    } catch (e) { }
    return null;
  }
  // Bu cihazda kayıtlı lisanslar: dijital kitaplar (imzalı kod) ve Hoca Kiti (yalnız lisans numarası okunur).
  async function cihazLisanslari() {
    const liste = [], gor = {};
    const ekle = l => { if (l && !gor[l.tur + l.sinif]) { gor[l.tur + l.sinif] = 1; liste.push(l); } };
    try {
      const o = JSON.parse(localStorage.getItem('bfy_lisanslar') || '{}') || {};
      for (const k of Object.keys(o)) ekle(await lisansCoz(o[k]));
      ekle(await lisansCoz(localStorage.getItem('bfy_lisans') || ''));
    } catch (e) { }
    try {
      const h = JSON.parse(localStorage.getItem('bfy_hoca_kiti') || '{}') || {};
      Object.keys(h).forEach(S => { if (/^(9|10|11|12)$/.test(S) && h[S] && h[S].a && h[S].no) ekle({ tur: 'hocakiti', sinif: +S, seviye: 2, no: String(h[S].no).slice(0, 40), urun: 'Hoca Kiti ' + S }); });
    } catch (e) { }
    return liste;
  }
  let lisanslar = [];          // bu cihazda ya da kodla doğrulanan lisanslar
  let lisansHazir = null;      // cihaz taramasının sözü (bir kez)
  let konuElle = false;        // "Ne hakkında" seçimini kullanıcı değiştirdi mi

  let modalEl = null;
  let pickedStar = 5;
  let activePage = 'ana';
  let opener = null;
  let sending = false;

  function ensureModal() {
    if (modalEl) return modalEl;
    modalEl = document.createElement('div');
    modalEl.className = 'bfy-rev-modal';
    modalEl.hidden = true;
    modalEl.setAttribute('role', 'dialog');
    modalEl.setAttribute('aria-modal', 'true');
    modalEl.setAttribute('aria-label', 'Deneyimini paylaş');
    modalEl.innerHTML = `
      <div class="bfy-rev-dialog">
        <button type="button" class="bfy-rev-close" aria-label="Kapat">×</button>
        <h3>Deneyimini paylaş</h3>
        <p>Yorumun Timur Yıldırım’ın onayından sonra sitede yayınlanır. Soyadın sitede görünmez, yalnızca baş harfi yazılır.</p>
        <form id="bfy-rev-form" action="${FORM_ENDPOINT}" method="POST">
          <div class="bfy-rev-field">
            <label for="bfy-r-konu">Ne hakkında yazıyorsun?</label>
            <select id="bfy-r-konu" name="konu">
              <option value="urun">Satın aldığım dijital kitap ya da Hoca Kiti</option>
              <option value="pdf">Satın aldığım PDF ürünü (Yazılıya 3 Gün Kala, Konu Soru Paketi)</option>
            </select>
          </div>
          <div class="bfy-rev-dg" id="bfy-r-dg">
            <div class="bfy-rev-dg-var" id="bfy-r-dg-var" hidden>
              <b>${MUHUR} Ürünün doğrulandı</b>
              <label for="bfy-r-lisans" class="bfy-rev-dg-et">Yorum yazdığın ürün</label>
              <select id="bfy-r-lisans"></select>
              <small>Yorumun sitede “Doğrulanmış kullanıcı” rozetiyle görünür.</small>
            </div>
            <div class="bfy-rev-dg-yok" id="bfy-r-dg-yok">
              <b>Yorumu yalnızca ürünü satın alanlar yazabilir</b>
              <label for="bfy-r-kod" class="bfy-rev-dg-et">8 haneli kodun ya da lisans linkin</label>
              <div class="bfy-rev-dg-satir">
                <input id="bfy-r-kod" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="400" placeholder="ABCD-EFGH">
                <button type="button" id="bfy-r-kod-btn">Doğrula</button>
              </div>
              <small id="bfy-r-dg-msg" role="status" aria-live="polite">Kodun, satın aldıktan sonra gelen “Kitabın hazır” e-postasında yazar. Kitabı bu cihazda açtıysan kendiliğinden tanınır.</small>
              <small>Kodunu bulamıyor musun? <a href="/kod/" target="_blank" rel="noopener">Sipariş numaranla öğren</a></small>
            </div>
          </div>
          <div class="bfy-rev-field" id="bfy-r-siparis-kutu" hidden>
            <label for="bfy-r-siparis">Shopier sipariş numaran</label>
            <input id="bfy-r-siparis" inputmode="numeric" autocomplete="off" maxlength="14" placeholder="Örn. 316350204">
            <small class="bfy-rev-onizle">Sipariş e-postanda yazar. Yalnızca satın aldığını doğrulamak için kullanılır, sitede görünmez.</small>
          </div>
          <div class="bfy-rev-field">
            <label for="bfy-r-ad">Adın</label>
            <input id="bfy-r-ad" name="ad" required maxlength="30" autocomplete="given-name" placeholder="Örn. Zeynep">
          </div>
          <div class="bfy-rev-field">
            <label for="bfy-r-soyad">Soyadın</label>
            <input id="bfy-r-soyad" required maxlength="30" autocomplete="family-name" placeholder="Örn. Arslan">
            <small class="bfy-rev-onizle" id="bfy-r-onizle" aria-live="polite">Sitede yalnızca baş harfi görünür.</small>
          </div>
          <div class="bfy-rev-field">
            <label for="bfy-r-rol">Kimsin?</label>
            <select id="bfy-r-rol" name="rol">
              <option value="ogrenci">Öğrenci</option>
              <option value="veli">Veli</option>
              <option value="ogretmen">Fizik Öğretmeni</option>
            </select>
          </div>
          <div class="bfy-rev-field">
            <label for="bfy-r-urun" id="bfy-r-urun-et">Sınıfın (isteğe bağlı)</label>
            <input id="bfy-r-urun" name="etiket" maxlength="60" placeholder="Örn. 11. sınıf, mezun">
          </div>
          <div class="bfy-rev-field">
            <label>Puanın</label>
            <div class="bfy-rev-star-pick" id="bfy-r-stars">
              ${[1,2,3,4,5].map(n => `<button type="button" data-star="${n}" class="is-on" aria-label="${n} yıldız" aria-pressed="${n === 5}">★</button>`).join('')}
            </div>
          </div>
          <div class="bfy-rev-field">
            <label for="bfy-r-metin">Yorumun</label>
            <textarea id="bfy-r-metin" name="metin" required maxlength="320" placeholder="Sitedeki simülasyonlar, notlar veya dijital kitap sana nasıl yardımcı oldu?"></textarea>
          </div>
          <div class="bfy-rev-honey" aria-hidden="true"><label>Bu alanı boş bırak<input name="_gotcha" tabindex="-1" autocomplete="off"></label></div>
          <div class="bfy-rev-rc" id="bfy-r-rc" hidden></div>
          <button type="submit" class="bfy-rev-submit">Yorumu gönder</button>
          <p class="bfy-rev-note">Yorumun, adın ve soyadının baş harfi onaylandıktan sonra sitede görünür. Soyadının tamamı gönderilmez. Lisans kodun ya da sipariş numaran yalnızca satın aldığını doğrulamak için iletilir, sitede görünmez.</p>
        </form>
        <div class="bfy-rev-status" role="status" aria-live="polite" tabindex="-1" hidden></div>
      </div>`;
    document.body.appendChild(modalEl);

    const close = () => { modalEl.hidden = true; if (opener && opener.isConnected) opener.focus(); };
    modalEl.querySelector('.bfy-rev-close').addEventListener('click', close);
    modalEl.addEventListener('click', e => { if (e.target === modalEl) close(); });
    document.addEventListener('keydown', e => {
      if (modalEl.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') {
        const controls = [...modalEl.querySelectorAll('button:not(:disabled),input:not(:disabled),select:not(:disabled),textarea:not(:disabled)')].filter(x => x.tabIndex >= 0 && x.getClientRects().length);
        const first = controls[0], last = controls[controls.length - 1];
        if (e.shiftKey && (document.activeElement === first || !controls.includes(document.activeElement))) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && (document.activeElement === last || !controls.includes(document.activeElement))) { e.preventDefault(); first.focus(); }
      }
    });

    const $m = q => modalEl.querySelector(q);
    const konuEl = $m('#bfy-r-konu'), dgKutu = $m('#bfy-r-dg'), dgVar = $m('#bfy-r-dg-var'), dgYok = $m('#bfy-r-dg-yok');
    const lisansSec = $m('#bfy-r-lisans'), kodEl = $m('#bfy-r-kod'), kodBtn = $m('#bfy-r-kod-btn'), dgMsg = $m('#bfy-r-dg-msg');
    const sipKutu = $m('#bfy-r-siparis-kutu'), sipEl = $m('#bfy-r-siparis'), urunEt = $m('#bfy-r-urun-et'), urunEl = $m('#bfy-r-urun'), metinEl = $m('#bfy-r-metin');
    const lisansCiz = () => {
      const onceki = lisansSec.value;
      lisansSec.innerHTML = lisanslar.map((l, i) => `<option value="${i}">${esc(l.urun)}</option>`).join('');
      let sec = lisanslar.findIndex((l, i) => String(i) === onceki);
      const ist = modalEl._istenen || [];
      if (sec < 0) sec = lisanslar.findIndex(l => (ist.tur ? l.tur === ist.tur : true) && (ist.sinif || []).includes(l.sinif));
      if (sec < 0 && ist.tur) sec = lisanslar.findIndex(l => l.tur === ist.tur);
      lisansSec.value = String(Math.max(sec, 0));
    };
    const konuCiz = () => {
      const k = konuEl.value, var_ = lisanslar.length > 0;
      dgKutu.hidden = k !== 'urun';
      dgVar.hidden = !var_; dgYok.hidden = var_;
      if (var_) lisansCiz();
      sipKutu.hidden = k !== 'pdf'; sipEl.required = k === 'pdf';
      urunEl.required = k === 'pdf';
      urunEt.textContent = k === 'pdf' ? 'Hangi ürün ve sınıf?' : 'Sınıfın (isteğe bağlı)';
      urunEl.placeholder = k === 'pdf' ? 'Örn. 10. sınıf · Yazılıya 3 Gün Kala' : 'Örn. 11. sınıf, mezun';
      metinEl.placeholder = 'Bu kaynak sana ne kattı? Beğenmediğin bir yer varsa onu da yaz.';
    };
    modalEl._konuCiz = konuCiz;
    konuEl.addEventListener('change', () => { konuElle = true; konuCiz(); });
    const kodDogrula = async () => {
      const ham = kodEl.value.trim();
      if (!ham || kodBtn.disabled) return;
      const hata = t => { dgMsg.textContent = t; dgMsg.dataset.state = 'error'; };
      kodBtn.disabled = true; kodBtn.textContent = 'Bakılıyor…'; dgMsg.dataset.state = ''; dgMsg.textContent = 'Kodun kontrol ediliyor…';
      try {
        let l = await lisansCoz(ham);
        const kisa = ham.toUpperCase().replace(/[^A-Z0-9]/g, '');
        if (!l && kisa.length === 8 && ham.length <= 12) {
          const r = await fetch(KOD_API + kisa, { cache: 'no-store' });
          const d = await r.json().catch(() => ({}));
          if (!r.ok || !d.link) { hata(r.status >= 500 ? 'Şu an kontrol edilemedi. Biraz sonra yeniden dene.' : 'Bu kod bulunamadı. Harfleri kontrol edip yeniden dene.'); return; }
          l = await lisansCoz(d.link);
          if (!l) { hata('Bu kod bir Hoca Kiti ya da PDF ürününe ait görünüyor. Kiti bu cihazda bir kez aç, sonra yorum yaz; PDF ürünleri için yukarıdan “Satın aldığım PDF ürünü”nü seç.'); return; }
        }
        if (!l) { hata('Bu kod ya da link geçerli değil. 8 haneli kodu (ör. ABCD-EFGH) ya da e-postadaki linkin tamamını yaz.'); return; }
        lisanslar = lisanslar.filter(x => !(x.tur === l.tur && x.sinif === l.sinif)).concat(l);
        kodEl.value = ''; konuCiz(); lisansSec.value = String(lisanslar.length - 1);
      } catch (e) { hata('Bağlantı kurulamadı. İnternetini kontrol edip yeniden dene.'); }
      finally { kodBtn.disabled = false; kodBtn.textContent = 'Doğrula'; }
    };
    kodBtn.addEventListener('click', kodDogrula);
    kodEl.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); kodDogrula(); } });

    const starBtns = [...modalEl.querySelectorAll('#bfy-r-stars button')];
    function updateStars() {
      starBtns.forEach(x => {
        x.classList.toggle('is-on', Number(x.dataset.star) <= pickedStar);
        x.setAttribute('aria-pressed', String(Number(x.dataset.star) === pickedStar));
      });
    }
    starBtns.forEach(b => b.addEventListener('click', () => {
      pickedStar = Number(b.dataset.star);
      updateStars();
    }));

    const form = modalEl.querySelector('#bfy-rev-form');
    const status = modalEl.querySelector('.bfy-rev-status');
    const adEl = modalEl.querySelector('#bfy-r-ad'), soyEl = modalEl.querySelector('#bfy-r-soyad'), onizle = modalEl.querySelector('#bfy-r-onizle');
    const onizleCiz = () => {
      const a = adEl.value.trim(), b = soyEl.value.trim();
      onizle.textContent = a && b ? 'Sitede böyle görünecek: ' + gorunenAd(a, b) : 'Sitede yalnızca baş harfi görünür.';
    };
    adEl.addEventListener('input', onizleCiz); soyEl.addEventListener('input', onizleCiz);
    form.addEventListener('reset', () => setTimeout(onizleCiz, 0));
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (sending || !form.reportValidity() || form.elements._gotcha.value) return;
      const ad = gorunenAd(modalEl.querySelector('#bfy-r-ad').value, modalEl.querySelector('#bfy-r-soyad').value);
      const rol = modalEl.querySelector('#bfy-r-rol').value;
      const konu = konuEl.value, ek = urunEl.value.trim();
      const lis = konu === 'urun' ? lisanslar[Number(lisansSec.value)] || null : null;
      const siparis = sipEl.value.replace(/\D/g, '');
      const metin = modalEl.querySelector('#bfy-r-metin').value.trim();
      const uyar = (t, odak) => { status.hidden = false; status.dataset.state = 'error'; status.textContent = t; (odak || status).focus(); };
      if (!ad || !metin) { uyar('Lütfen adını ve yorumunu yaz.'); return; }
      if (konu === 'urun' && !lis) { uyar('Ürün yorumu için önce satın aldığını doğrula: yukarıya 8 haneli kodunu yazıp “Doğrula”ya bas.', kodEl); return; }
      if (konu !== 'urun' && konu !== 'pdf') { uyar('Yorum yazabilmek için ürünü satın almış olman gerekir.'); return; }
      if (konu === 'pdf' && (siparis.length < 6 || siparis.length > 12)) { uyar('Sipariş numaranı yaz. Shopier’in gönderdiği sipariş e-postasında yazar.', sipEl); return; }
      const gecmis = gonderimler(), simdi = Date.now();
      if (simdi - acilisAni < SINIR.enAz) { uyar('Yorumunu bir kez daha gözden geçir, sonra gönder.'); return; }
      if (gecmis.length && simdi - gecmis[gecmis.length - 1] < SINIR.ara) { uyar('Az önce bir yorum gönderdin. Bir dakika sonra yeniden deneyebilirsin.'); return; }
      if (gecmis.length >= SINIR.gun) { uyar('Bugün için yorum gönderme sınırına ulaştın. Yarın yeniden deneyebilirsin.'); return; }
      let rcCevap = '';
      if (RECAPTCHA_SITE_KEY) {
        rcCevap = rcId !== null && window.grecaptcha ? window.grecaptcha.getResponse(rcId) : '';
        if (!rcCevap) { uyar(rcId === null ? 'Güvenlik kutusu yüklenemedi. Sayfayı yenileyip yeniden dene.' : '“Ben robot değilim” kutusunu işaretle, sonra gönder.'); return; }
      }
      const urun = konu === 'urun' ? [ek, lis.urun].filter(Boolean).join(' · ') : ek;
      const body = new FormData(form);
      if (rcCevap) body.set('g-recaptcha-response', rcCevap);
      body.set('ad', ad); body.set('metin', metin); body.set('etiket', urun);
      body.set('konu', konu === 'urun' ? 'Satın alınan ürün (lisanslı)' : 'Satın alınan PDF ürünü');
      if (lis) {
        body.set('dogrulama', lis.tur === 'lisans' ? 'imzali-lisans' : 'hoca-kiti-cihaz-kaydi');
        body.set('lisans_urun', lis.urun); body.set('lisans_sinif', String(lis.sinif)); body.set('lisans_no', lis.no);
        if (lis.jeton) body.set('lisans_kodu', lis.jeton);
      } else { body.set('dogrulama', 'siparis-no'); body.set('siparis_no', siparis); }
      body.set('puan', String(pickedStar)); body.set('rol_adi', ROL_AD[rol]);
      body.set('tur', 'site-yorumu'); body.set('sayfa', activePage);
      body.set('sayfa_url', location.origin + location.pathname);
      body.set('_subject', lis ? 'BFY · Onay bekleyen ürün yorumu (lisanslı alıcı)' : 'BFY · Onay bekleyen ürün yorumu (sipariş no kontrol edilecek)');
      const submit = form.querySelector('[type="submit"]');
      const controls = [...form.querySelectorAll('input,textarea,select,button')];
      sending = true; form.setAttribute('aria-busy', 'true');
      controls.forEach(x => { x.disabled = true; }); submit.textContent = 'Gönderiliyor…';
      status.hidden = false; status.dataset.state = 'pending'; status.textContent = 'Yorumun gönderiliyor…';
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 20000);
      try {
        const response = await fetch(FORM_ENDPOINT, { method: 'POST', body, headers: { Accept: 'application/json' }, signal: controller.signal });
        const result = await response.json();
        if (!response.ok || result.ok === false || result.error || (result.errors && result.errors.length)) throw new Error('submission-failed');
        gonderimYaz();
        form.reset(); pickedStar = 5; updateStars(); konuEl.value = konu; konuCiz(); form.hidden = true;
        status.dataset.state = 'success';
        status.textContent = 'Teşekkürler! Yorumun inceleme için alındı. Onaylandıktan sonra sitede görünecek.';
      } catch (error) {
        status.dataset.state = 'error';
        status.textContent = error.name === 'AbortError'
          ? 'Gönderim henüz doğrulanamadı. Yazdıkların korunuyor; bir süre sonra tekrar deneyebilirsin.'
          : 'Yorum gönderilemedi. Yazdıkların korunuyor; bağlantını kontrol edip tekrar deneyebilirsin.';
      } finally {
        clearTimeout(timer); sending = false; form.removeAttribute('aria-busy');
        if (rcId !== null && window.grecaptcha) window.grecaptcha.reset(rcId); // reCAPTCHA cevabı tek kullanımlık
        controls.forEach(x => { x.disabled = false; }); submit.textContent = 'Yorumu gönder';
        if (!modalEl.hidden) status.focus();
      }
    });
    return modalEl;
  }

  // Ürüne özel bağlantı: /yorum/?urun=Yapabilirim%2011 formu ürün adı yazılı açar (&rol=ogretmen: öğretmen seçili).
  // &s=11: kitabın içinden gelen bağlantı, o sınıfın lisansını seçili açar.
  const linkten = (() => { try { const q = new URLSearchParams(location.search); return { urun: (q.get('urun') || '').replace(/[<>]/g, '').trim().slice(0, 60), rol: q.get('rol') === 'ogretmen' ? 'ogretmen' : '', s: URUN_AD[q.get('s')] ? +q.get('s') : 0 }; } catch (e) { return { urun: '', rol: '', s: 0 }; } })();
  function openModal(event) {
    opener = event.currentTarget;
    if (!sending) activePage = opener.closest('[data-bfy-yorumlar]').dataset.sayfa || 'ana';
    const modal = ensureModal();
    const form = modal.querySelector('form');
    if (form.hidden) { form.hidden = false; modal.querySelector('.bfy-rev-status').hidden = true; }
    if (!sending && activePage === 'hocakiti') modal.querySelector('#bfy-r-rol').value = 'ogretmen';
    if (!sending && linkten.rol) modal.querySelector('#bfy-r-rol').value = linkten.rol;
    if (!sending) {
      // Hangi ürün için açıldı: kitabın içinden gelen bağlantı ya da ürün sayfası.
      const hoca = activePage === 'hocakiti' || /hoca kiti/i.test(linkten.urun);
      modal._istenen = { tur: hoca ? 'hocakiti' : '', sinif: linkten.s ? [linkten.s] : (SAYFA_SINIF[activePage] || []) };
      const urunSayfasi = hoca || !!linkten.urun || !!SAYFA_SINIF[activePage];
      const konuEl = modal.querySelector('#bfy-r-konu');
      if (!konuElle) konuEl.value = (!urunSayfasi && (activePage === 'yazili' || activePage === 'paket')) ? 'pdf' : 'urun';
      modal._konuCiz();
      if (!lisansHazir) lisansHazir = cihazLisanslari().then(l => {
        l.forEach(x => { if (!lisanslar.some(y => y.tur === x.tur && y.sinif === x.sinif)) lisanslar.push(x); });
        modal._konuCiz();
      }).catch(() => { });
    }
    modal.hidden = false;
    if (!sending) { acilisAni = Date.now(); rcHazirla(modal.querySelector('#bfy-r-rc')); }
    modal.querySelector(sending ? '.bfy-rev-close' : '#bfy-r-ad').focus();
  }

  function renderSlot(el, allReviews) {
    const sayfa = el.dataset.sayfa || 'ana';
    const limit = Number(el.dataset.limit || 6);
    const list = allReviews.filter(r => !r.sayfa || r.sayfa.includes(sayfa));
    let activeRole = 'all';

    function draw() {
      const filtered = activeRole === 'all' ? list : list.filter(r => r.rol === activeRole);
      const shown = filtered.slice(0, limit);
      const avg = list.length ? ortalama(list) : null;

      if (!list.length) {
        el.innerHTML = `
          <section class="bfy-rev" aria-label="Kullanıcı yorumları">
            <div class="bfy-rev-empty">
              <div>
                <p class="overline" style="margin-bottom:6px!important">GERÇEK DENEYİMLER</p>
                <h3>${sayfa === 'hocakiti' ? 'Kiti kullanan öğretmenler ne diyor? İlk yorumu siz bırakın.' : 'Kullananlar ne diyor? İlk yorumu sen bırak.'}</h3>
                <p>${sayfa === 'hocakiti' ? 'Hoca Kiti’ni derste kullandıysanız kısa bir yorumla meslektaşlarınıza yol gösterebilirsiniz. Yorumlar onaylandıktan sonra yayınlanır.' : 'Simülasyonları, ücretsiz notları, Yapabilirim dijital kitaplarını veya Hoca Kiti’ni kullandıysan kısa bir yorumla diğer öğrencilere ve öğretmenlere yol gösterebilirsin.'}</p>
              </div>
              <button type="button" class="bfy-rev-write-btn" data-open-rev>✍️ Deneyimini paylaş →</button>
            </div>
          </section>`;
        el.querySelector('[data-open-rev]').addEventListener('click', openModal);
        return;
      }

      const rolesPresent = [...new Set(list.map(r => r.rol))];
      el.innerHTML = `
        <section class="bfy-rev" aria-label="Öğrenci, veli ve öğretmen yorumları">
          <div class="bfy-rev-head">
            <div>
              <p class="overline">GERÇEK KULLANICI YORUMLARI</p>
              <h2>Kullananlar ne diyor?</h2>
              <p class="bfy-rev-sub">Öğrencilerden, velilerden ve fizik öğretmenlerinden gelen, onaylanarak yayımlanan yorumlar.${list.some(r => r.dogrulanmis) ? ' “Doğrulanmış kullanıcı” rozeti, yorumu yazanın ürünü kullandığının doğrulandığını gösterir.' : ''}</p>
            </div>
            <div class="bfy-rev-actions">
              <span class="bfy-rev-avg">${avg ? `<b>★ ${avg}</b> / 5 · ` : ''}${list.length} yorum</span>
              <button type="button" class="bfy-rev-write-btn" data-open-rev>✍️ Yorum bırak</button>
            </div>
          </div>
          ${rolesPresent.length > 1 ? `
            <div class="bfy-rev-filters">
              <button type="button" class="bfy-rev-pill${activeRole === 'all' ? ' is-active' : ''}" data-rol="all">Tümü (${list.length})</button>
              ${rolesPresent.map(r => `<button type="button" class="bfy-rev-pill${activeRole === r ? ' is-active' : ''}" data-rol="${r}">${ROL_AD[r] || r}</button>`).join('')}
            </div>` : ''}
          <div class="bfy-rev-grid">
            ${shown.map(r => `
              <article class="bfy-rev-card">
                <div class="bfy-rev-top">
                  ${Number(r.puan) ? `<span class="bfy-rev-stars" aria-label="5 üzerinden ${Number(r.puan)} yıldız">${stars(r.puan)}</span>` : '<span></span>'}
                  <span class="bfy-rev-role is-${esc(r.rol)}">${esc(ROL_AD[r.rol] || 'Kullanıcı')}</span>
                </div>
                ${uzunMetin(r.metin)}
                <div class="bfy-rev-foot">
                  <div>
                    <strong>${esc(maskAd(r.ad))}${r.dogrulanmis ? MUHUR : ''}</strong>
                    <small>${esc(r.etiket || '')}</small>
                  </div>
                  ${r.dogrulanmis ? '<span class="bfy-rev-dogru" title="Bu yorumu yazanın ürünü kullandığı doğrulandı.">Doğrulanmış kullanıcı</span>' : ''}
                </div>
              </article>`).join('')}
          </div>
        </section>`;

      el.querySelector('[data-open-rev]').addEventListener('click', openModal);
      el.querySelectorAll('[data-rol]').forEach(b => b.addEventListener('click', () => {
        activeRole = b.dataset.rol;
        draw();
      }));
    }
    draw();
  }

  // Fiyat kutusundaki kısa özet: <div data-bfy-yorum-ozet data-sayfa="y10" hidden></div>
  // O sayfa için onaylı yorum yoksa hiç görünmez.
  const ozetler = [...document.querySelectorAll('[data-bfy-yorum-ozet]')];
  const kisalt = (t, n) => { t = String(t || '').trim(); if (t.length <= n) return t; const k = t.slice(0, n); return k.slice(0, Math.max(k.lastIndexOf(' '), 40)).replace(/[\s,.;:]+$/, '') + '…'; };
  function renderOzet(el, allReviews) {
    const sayfa = el.dataset.sayfa || 'ana';
    const list = allReviews.filter(r => !r.sayfa || r.sayfa.includes(sayfa));
    if (!list.length) { el.hidden = true; el.innerHTML = ''; return; }
    const avg = ortalama(list);
    const r = list[0];
    const hedef = slots.find(x => (x.dataset.sayfa || 'ana') === sayfa) || slots[0];
    if (!hedef.id) hedef.id = 'yorumlar';
    el.innerHTML = `
      <a class="bfy-rev-ozet" href="#${esc(hedef.id)}">
        <span class="bfy-rev-ozet-ust">${avg ? `<span class="bfy-rev-stars" aria-hidden="true">${stars(Math.round(avg))}</span><b>${avg}</b>` : ''}<span>${list.length} yorum</span><span class="bfy-rev-ozet-oku">Yorumları oku ↓</span></span>
        <span class="bfy-rev-ozet-soz">“${esc(kisalt(r.metin, 120))}”</span>
        <span class="bfy-rev-ozet-kim">${esc(maskAd(r.ad))} · ${esc(ROL_AD[r.rol] || 'Kullanıcı')}${r.dogrulanmis ? ` <span class="bfy-rev-ozet-dogru">${MUHUR}Doğrulanmış kullanıcı</span>` : ''}</span>
      </a>`;
    el.hidden = false;
  }

  // Öne çıkan yorum şeridi: <section data-bfy-yorum-serit data-sayfa="ana" hidden></section>
  // Uzun yorum kartı şişirmesin: ilk cümleler görünür, gerisi "Devamını oku" ile açılır.
  function uzunMetin(m) {
    m = String(m);
    if (m.length <= 400) return `<p class="bfy-rev-text">“${esc(m)}”</p>`;
    let k = m.slice(0, 330).search(/[.!?][^.!?]*$/) + 1;
    if (k < 150) k = m.lastIndexOf(' ', 330);
    return `<div class="bfy-rev-text bfy-rev-uzun">“${esc(m.slice(0, k))}<details><summary><span>Devamını oku</span></summary>${esc(m.slice(k).trim())}”</details></div>`;
  }

  // "one" alanı yorumun içinden aynen alınır; metinde geçmiyorsa gösterilmez.
  const seritler = [...document.querySelectorAll('[data-bfy-yorum-serit]')];
  function renderSerit(el, allReviews) {
    const sayfa = el.dataset.sayfa || 'ana';
    const list = allReviews.filter(r => !r.sayfa || r.sayfa.includes(sayfa));
    const secili = list.filter(r => r.one && String(r.metin).includes(r.one)).slice(0, 3);
    const hedef = slots.find(x => (x.dataset.sayfa || 'ana') === sayfa) || slots[0];
    if (secili.length < 3) { el.hidden = true; el.innerHTML = ''; return; }
    if (!hedef.id) hedef.id = 'yorumlar';
    // Cümle yarıda kesildiyse sonuna … konur.
    const alinti = r => { const t = r.one.trim(), son = String(r.metin).charAt(String(r.metin).indexOf(r.one) + r.one.length); return t.charAt(0).toLocaleUpperCase('tr') + t.slice(1) + (/[.!?]$/.test(t) ? '' : /[.!?]/.test(son) ? son : '…'); };
    const avg = (ortalama(list) || '').replace('.', ',');
    const hepsi = list.every(r => r.dogrulanmis);
    el.setAttribute('aria-label', 'Kullananların yorumları');
    el.innerHTML = `
      <div class="bfy-serit-ust"><h2>Kullananlar ne diyor?</h2><p>${avg ? `<span class="bfy-rev-stars" aria-hidden="true">★</span> <b>${avg}</b> / 5 · ` : ''}${list.length} yorum${hepsi ? ` <span class="bfy-serit-dogru">${MUHUR}Hepsi doğrulanmış kullanıcı</span>` : ''}</p><a href="${location.pathname}#${esc(hedef.id)}">Yorumların tamamını oku ↓</a></div>
      <ul class="bfy-serit-liste">${secili.map(r => `<li><blockquote>“${esc(alinti(r))}”</blockquote><p><strong>${esc(maskAd(r.ad))}${r.dogrulanmis ? MUHUR : ''}</strong> ${esc(ROL_AD[r.rol] || 'Kullanıcı')} · ${esc(r.etiket || '')}</p></li>`).join('')}</ul>`;
    el.hidden = false;
  }

  const jsonUrl = document.currentScript && document.currentScript.src
    ? new URL('bfy-yorumlar.json?v=20261228c', document.currentScript.src).href
    : 'bfy-yorumlar.json?v=20261228c';
  const kendiligindenAc = () => {
    const ister = location.hash === '#yorum-yaz' || /[?&]yorum=1\b/.test(location.search) || document.body.hasAttribute('data-yorum-ac');
    const btn = ister && document.querySelector('[data-bfy-yorumlar] [data-open-rev]');
    if (btn) btn.click();
  };
  fetch(jsonUrl)
    .then(r => r.ok ? r.json() : { yorumlar: [] })
    .then(d => {
      const items = Array.isArray(d) ? d : (Array.isArray(d && d.yorumlar) ? d.yorumlar : []);
      slots.forEach(s => renderSlot(s, items));
      ozetler.forEach(o => renderOzet(o, items));
      seritler.forEach(o => renderSerit(o, items));
      kendiligindenAc();
    })
    .catch(() => {
      slots.forEach(s => renderSlot(s, []));
      kendiligindenAc();
    });
})();
