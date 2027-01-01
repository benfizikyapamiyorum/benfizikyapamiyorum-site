/* ===========================================================
   Ben Fizik Yapamıyorum — Görünmez Ziyaret Sayacı v2 (REST)
   Firebase SDK YÜKLEMEZ: tek hafif istek ile sayar.
   • keepalive: sayfadan hemen çıkılsa bile istek tamamlanır
     (eski sürümdeki "eksik sayma" sorunu böylece çözüldü).
   • Sitede hiçbir şey göstermez; veriler gizli panelde:
     bfy-istatistik.html
   • Koleksiyonlar aynı: istatistik/ozet, istatistik_gun/<gün>,
     istatistik_sayfa/<sayfa> — panel değişmeden çalışır.
   • Her sayfa yüklemesi = 1 görüntüleme; her oturum = 1 ziyaret.
   =========================================================== */
(function () {
  // data-yalin: dijital kitapların içinde yalnızca sayar (ortaklık şeridi, reklam çerezi ve Cloudflare betiği yüklenmez).
  var YALIN = !!(document.currentScript && document.currentScript.hasAttribute('data-yalin'));
  // Hoca satış ortaklığı: ?ref= kodunu hatırlayan ve indirim kodu şeridini gösteren küçük betik.
  if (!YALIN) try { var rs = document.createElement('script'); rs.src = '/bfy-ref.js?v=20261104'; rs.async = true; document.head.appendChild(rs); } catch (e) { /* sessiz */ }
  // Local previews must not inflate the live website's counters.
  if (location.protocol !== "https:" || !/^(www\.)?benfizikyapamiyorum\.com$/.test(location.hostname)) {
    window.BFY = { track: function () { return Promise.resolve(false); } };
    return;
  }
  // Reklam çerezi izni: Meta pikselini (bfy-meta.js) yalnızca ziyaretçi kabul ederse yükler.
  if (!YALIN) try { var mp = document.createElement('script'); mp.src = '/bfy-cerez.js?v=1'; mp.async = true; document.head.appendChild(mp); } catch (e) { /* sessiz */ }
  var PID = "benfizikyapamiyorum-oyun";
  var KEY = "AIzaSyAeX9tk4zgoa5c5y2pVH3V4r9ip2mrlMvg"; // public web config — sır değil

  // (İsteğe bağlı) Cloudflare beacon — dursun, zararı yok
  var CF_TOKEN = "ad11ad4c9c7844e8a52aa51384c804fa";
  if (CF_TOKEN && !YALIN) {
    try {
      var cf = document.createElement("script");
      cf.defer = true;
      cf.src = "https://static.cloudflareinsights.com/beacon.min.js";
      cf.setAttribute("data-cf-beacon", JSON.stringify({ token: CF_TOKEN }));
      document.head.appendChild(cf);
    } catch (e) { /* sessiz */ }
  }

  try {
    if (!window.fetch) return; // çok eski tarayıcı — sessizce vazgeç

    var BASE = "projects/" + PID + "/databases/(default)/documents/";
    var URL_ = "https://firestore.googleapis.com/v1/" + BASE.slice(0, -1) + ":commit?key=" + KEY;

    var now = new Date();
    var dateParts = new Intl.DateTimeFormat('en-CA', {timeZone:'Europe/Istanbul',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);
    var part = function(type) { return dateParts.find(function(p) { return p.type === type; }).value; };
    var today = part('year') + '-' + part('month') + '-' + part('day');
    var key = (location.pathname.replace(/^\//, "") || "index.html")
                .replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 90) || "index.html";

    // oturumda bir kez: ziyaret
    var yeniOturum = false;
    try {
      if (!sessionStorage.getItem("bfy_v")) {
        sessionStorage.setItem("bfy_v", "1");
        yeniOturum = true;
      }
    } catch (e) { /* gizli mod vb. — sadece görüntüleme sayılır */ }

    // Keep only a fixed channel label; no raw referrer URLs or personal identifiers.
    var TAGGED = ['instagram','youtube','tiktok','ogretmen','paylasim','whatsapp'];
    function etiketli() { var q = new URLSearchParams(location.search); return q.has('wa') || TAGGED.indexOf(q.get('utm_source')) !== -1; }
    function channel() {
      var utm = new URLSearchParams(location.search).get('utm_source');
      if (utm === 'whatsapp' || new URLSearchParams(location.search).has('wa')) return 'whatsapp';
      if (utm === 'ogretmen' || utm === 'paylasim') return utm;
      if (utm === 'instagram' || utm === 'youtube' || utm === 'tiktok') return utm;
      var ref = '';
      try { ref = new URL(document.referrer).hostname; } catch (_) {}
      if (/(^|\.)google\.[a-z.]+$/.test(ref) || /(^|\.)bing\.com$/.test(ref)) return 'arama';
      if (/(^|\.)instagram\.com$/.test(ref)) return 'instagram';
      if (/(^|\.)youtube\.com$/.test(ref) || ref === 'youtu.be') return 'youtube';
      if (/(^|\.)tiktok\.com$/.test(ref)) return 'tiktok';
      return ref && !/^(www\.)?benfizikyapamiyorum\.com$/.test(ref) ? 'diger' : 'dogrudan';
    }
    var source = channel(), returning = false;
    try {
      if (yeniOturum) {
        sessionStorage.setItem('bfy_source_v1', source);
        returning = Boolean(localStorage.getItem('bfy_seen_v1'));
        localStorage.setItem('bfy_seen_v1', '1');
      } else {
        if (!etiketli()) source = sessionStorage.getItem('bfy_source_v1') || source;
        sessionStorage.setItem('bfy_source_v1', source);
      }
    } catch (_) {}

    // +1 transformu
    function art(alan) { return { fieldPath: alan, increment: { integerValue: "1" } }; }

    // merge'li upsert yazımı (SDK'daki set(..., {merge:true}) karşılığı)
    function yaz(doc, fields, mask, transforms) {
      return {
        update: { name: BASE + doc, fields: fields },
        updateMask: { fieldPaths: mask },
        updateTransforms: transforms
      };
    }

    var ts = { timestampValue: now.toISOString() };
    var ozetT = [art("goruntuleme")];
    var gunT  = [art("goruntuleme")];
    if (yeniOturum) { ozetT.push(art("ziyaret")); gunT.push(art("ziyaret")); }
    if (yeniOturum) {
      gunT.push(art('kaynak_' + source));
      if (returning) { gunT.push(art('geri_donen_oturum')); ozetT.push(art('geri_donen_oturum')); }
    }
    // gün-bazlı sayfa kırılımı: aynı gün dokümanına s_<sayfa> alanı olarak +1
    gunT.push(art("s_" + key.replace(/[^a-zA-Z0-9]/g, "_")));

    var govde = {
      writes: [
        yaz("istatistik/ozet",        { guncelleme: ts },                      ["guncelleme"], ozetT),
        yaz("istatistik_gun/" + today, { gun: { stringValue: today } },        ["gun"],        gunT),
        yaz("istatistik_sayfa/" + key, { yol: { stringValue: location.pathname } }, ["yol"],  [art("goruntuleme")])
      ]
    };

    fetch(URL_, {
      method: "POST",
      keepalive: true, // sayfa kapansa da istek yaşar
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(govde)
    }).catch(function () { /* sessiz — site asla etkilenmesin */ });

    // Bounded attribution labels only; never save arbitrary query strings or visitor details.
    var labs = ["basinc-kaldirma-3d", "basinc-kaldirma-laboratuvari", "carpisma-laboratuvari", "dalga-3d", "dalga-laboratuvari", "devre-laboratuvari", "egik-atis-3d", "egik-atis-laboratuvari", "enerji-sarkac-3d", "enerji-sarkac-laboratuvari", "hareket-grafikleri-3d", "hareket-grafikleri-laboratuvari", "manyetik-alan-3d", "manyetik-alan-laboratuvari", "optik-3d", "optik-laboratuvari", "vektor-3d", "vektor-laboratuvari"];
    var campaigns = ['simulasyon','haftalik-gorev','yazili','yapabilirim','ogretmen','sinif'];
    var creatives = ['carpisma','kaldirma','atis','devre','vektor','hareket','optik','manyetik','enerji','dalga'];
    var query = new URLSearchParams(location.search), campaign='', creative='', paid=false, activeLab='';
    try {
      if (yeniOturum || etiketli()) ['bfy_lab_v1','bfy_campaign_v1','bfy_creative_v1','bfy_paid_v1'].forEach(function(k){ sessionStorage.removeItem(k); });
      var fromQuery=query.get('utm_campaign'), content=query.get('utm_content');
      if(campaigns.indexOf(fromQuery)!==-1) sessionStorage.setItem('bfy_campaign_v1',fromQuery);
      if(creatives.indexOf(content)!==-1) sessionStorage.setItem('bfy_creative_v1',content);
      if(['cpc','paid_social','paid'].indexOf(query.get('utm_medium'))!==-1) sessionStorage.setItem('bfy_paid_v1','1');
      campaign=sessionStorage.getItem('bfy_campaign_v1')||''; creative=sessionStorage.getItem('bfy_creative_v1')||''; paid=sessionStorage.getItem('bfy_paid_v1')==='1';activeLab=sessionStorage.getItem('bfy_lab_v1')||'';
    } catch (_) { campaign=query.get('utm_campaign')||''; creative=query.get('utm_content')||''; }
    if(campaigns.indexOf(campaign)===-1) campaign=''; if(creatives.indexOf(creative)===-1) creative=''; if(labs.indexOf(activeLab)===-1) activeLab='';
    var allowed = ['home_student_offer','home_teacher_offer','test_offer_view','test_offer_click','game_student_offer','game_teacher_offer','whatsapp_order','student_start','test_start','test_complete','practice_click','lesson_lab','review_resource','share_open','share_copy','share_whatsapp','share_qr','shop_click','lab_open','lab_interact','lab_quiz_start','lab_quiz_complete','lab_product','lab_teacher','lab_share','product_view','challenge_open','challenge_start','challenge_complete','challenge_share','challenge_card','prova_start','prova_complete','prova_card','prova_upsell','prova_share','prova_duyuru','ref_visit','ref_code_copy','paket_view','ucretsiz_paket_9','ucretsiz_paket_10','ucretsiz_paket_11','paket_sayfa_sinif','paket_al_9','paket_al_9_2','paket_al_9_3','paket_not_9_3','paket_al_10_2','paket_al_10_3','paket_not_10_3','paket_al_11_2','paket_al_11_3','paket_not_9_2','paket_not_10_2','paket_not_11_2','paket_not_11_3','paket_al_10','paket_al_11','paket_not_9','paket_not_10','paket_not_11','paket_qr_not9','paket_qr_not10','paket_qr_not11','paket_qr_pdf9','paket_qr_pdf10','paket_qr_pdf11','free_pdf_download','pdf_upsell','takvim_ac','prova_paket','prova_veli','veli_view','veli_urun','veli_gonder','kanal_katil','yap_view','yap_ornek','yap_cozum','yap_sor_dene','yap_sor_al','yap_dene_9','yap_dene_10','yap_dene_11','yap_dene_12','yap_sinif_9','yap_sinif_10','yap_sinif_11','yap_sinif_12','yap_ask_ig','yap_ask_wa','yap_bundle_10','yap_bundle_11','yap_bundle_9','yap_buy_10','yap_buy_11','yap_buy_9','yap_buy_ayt27','yap_buy_tyt27','yap_buy_tytayt27','yap_buy_tytm','senaryo_sec','takip_plan','takip_yedek','takip_yukle','takip_tekrar','takip_hedef','takip_kaynak','takip_pdf','takip_net','takip_koc','kac_kutu','kac_basla','kac_bitir','kac_paylas','kac_plan','kac_kitap','koc_start','koc_complete','koc_kitap','pdf_2028_10soru','sinif_paketi_9','sinif_paketi_10','sinif_paketi_11','panel_sinif_paketi_9','panel_sinif_paketi_10','panel_sinif_paketi_11','kilit_gor','kilit_kod','kilit_al','kilit_veli','vitrin_coz','vitrin_kitap','kac_oneri','kac_oneri_al','y3t_gor_pdf','y3t_al_pdf','y3t_veli_pdf','y3t_bak_pdf','y3t_gor_test','y3t_al_test','y3t_veli_test','y3t_bak_test','hazir_basla','hazir_bitir','hazir_paylas','hazir_calis','y28_soru','y28_kart','y28_test','sinif_paketi_ust_9','sinif_paketi_ust_10','sinif_paketi_ust_11','yazili3_sinif_paketi_9','yazili3_sinif_paketi_10','yazili3_sinif_paketi_11','yazili3_sayfa_al_9','yazili3_sayfa_al_10','yazili3_sayfa_al_11','yazili3_sayfa_tek1_9','yazili3_sayfa_tek1_10','yazili3_sayfa_tek1_11','yazili3_sayfa_tek2_9','yazili3_sayfa_tek2_10','yazili3_sayfa_tek2_11'];
    window.BFY = {
      track: function(event, context) {
        if (allowed.indexOf(event) === -1) return Promise.resolve(false);
        context = context || {};
        if (labs.indexOf(context.lab) !== -1) { activeLab = context.lab; try { sessionStorage.setItem('bfy_lab_v1', activeLab); } catch (_) {} }
        var transforms = [art('e_' + event), art('e_' + event + '_' + source)];
        if (activeLab) transforms.push(art('l_' + activeLab.replace(/-/g,'_') + '_' + event));
        if (campaign) transforms.push(art('c_' + campaign.replace(/-/g,'_') + '_' + event));
        if (creative) transforms.push(art('v_' + creative + '_' + event));
        if (paid) transforms.push(art('ad_' + source + '_' + event));
        var rf = window.BFY_REF || '';
        if (!rf) { try { var rk = JSON.parse(localStorage.getItem('bfy_ref_v1')); if (rk && Date.now() - rk.t < 30 * 864e5) rf = rk.id || ''; } catch (_) {} }
        if (/^[a-z0-9]{2,30}$/.test(rf)) transforms.push(art('r_' + rf + '_' + event));
        var payload = {writes:[
          yaz('istatistik/ozet', {guncelleme:{timestampValue:new Date().toISOString()}}, ['guncelleme'], [art('e_' + event)]),
          yaz('istatistik_gun/' + today, {gun:{stringValue:today}}, ['gun'], transforms)
        ]};
        return fetch(URL_, {method:'POST',keepalive:true,headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)})
          .then(function(response) { return response.ok; }).catch(function() { return false; });
      }
    };
    if (/^(9|10|11)-sinif-fizik-paketi\.html$/.test(key) || /^yks2027-(tyt|ayt)-fizik\.html$/.test(key) || key === 'tyt-fizik-paketi.html' || key === 'materyaller.html') window.BFY.track('product_view');
    document.addEventListener('click', function(event) {
      var link = event.target.closest('a');
      if (!link) return;
      var ev = link.dataset.bfyEvent, magaza = false;
      try { magaza = /(^|\.)shopier\.com$/.test(new URL(link.href).hostname); } catch (_) {}
      if (ev) window.BFY.track(ev, {lab:link.dataset.bfyLab});
      if (magaza || ['home_student_offer','home_teacher_offer','test_offer_click','game_student_offer','game_teacher_offer'].indexOf(ev) !== -1) { if (ev !== 'shop_click') window.BFY.track('shop_click'); }
    });
  } catch (e) { /* sessiz */ }
})();
