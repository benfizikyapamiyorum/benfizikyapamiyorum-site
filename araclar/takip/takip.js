/* YKS 2028 Fizik Takip (2. sürüm). Kaynak: araclar/takip/ ; sayfayı araclar/takip/uret.py üretir.
   Konu listesi dijital kitabın kataloğundan (olustur/index.html içindeki BFY_KATALOG) alınır; kimlikler kitapla aynıdır.
   Her konuda üç basamak tutulur: 1 konu, 2 soru, 3 test. Veri yalnızca bu tarayıcıda (localStorage) durur. */
(() => {
  'use strict';
  const KEY = 'bfy_yks2028_takip_v2', ESKI = 'bfy_yks2028_takip_v1';
  const KATALOG = /*KATALOG*/[];
  // Ünite başındaki kısa notlar. Timur Yıldırım'ın onayıyla yayımlanır.
  const HOCA = {
    '9.1': 'Bu ünite bilgi ağırlıklıdır. Fiziğin alt dallarını günlük yaşamdan örneklerle eşleştirebiliyorsan tamamdır; asıl emeği ikinci üniteye sakla.',
    '9.2': 'Vektör toplarken önce şekli çiz; uç uca ekleme ile bileşenlere ayırmayı karıştırma. Yol ile yer değiştirmeyi, sürat ile hızı ayırmadan hareket sorusuna geçme.',
    '9.3': 'Katı basıncında ağırlığa ve yüzey alanına, sıvı basıncında yalnızca derinliğe ve yoğunluğa bakılır; kabın şekli sıvı basıncını değiştirmez. Kaldırma kuvvetinde cismin tüm hacmini değil, batan hacmini kullan.',
    '9.4': 'Isı ile sıcaklık aynı şey değildir: hâl değişimi sırasında madde ısı alır ama sıcaklığı değişmez. Isıl denge sorularında “alınan ısı = verilen ısı” eşitliğini yazmadan işleme başlama.',
    '10.1': 'Grafikte önce eğimin ve alanın neyi verdiğini yaz: konum–zaman grafiğinde eğim hızı, hız–zaman grafiğinde eğim ivmeyi, alan yer değiştirmeyi verir. Hızın azalması ivmenin negatif olması demek değildir; seçtiğin yöne bak.',
    '10.2': 'İş hesabında kuvvetin yol doğrultusundaki bileşeni alınır; yola dik kuvvet iş yapmaz. Sürtünme yoksa mekanik enerji korunur; soruda sürtünme olup olmadığını ilk satırda işaretle.',
    '10.3': 'Seri bağlı dirençlerde akım, paralel bağlı dirençlerde potansiyel fark ortaktır. Devreyi sadeleştirirken her adımda yeniden çiz; hataların çoğu akıldan yapılan sadeleştirmede çıkar.',
    '10.4': 'Frekansı kaynak belirler, ortam değişince değişmez. Hız ortama bağlıdır; dalga boyu bu ikisine göre ayarlanır. Bu üç cümleyi bilen, kırılma sorularının çoğunu çözer.',
    '11.1': 'Atışlarda yatay ve düşey hareketi ayrı ayrı yaz; ikisini bağlayan tek şey süredir. Kuvvet sorularında serbest cisim diyagramını çizmeden F = m·a yazma. Statik sürtünme sabit değildir; uygulanan kuvvete göre sıfırdan en büyük değerine kadar değişir.',
    '11.2': 'Elektriksel kuvvet ve alan vektördür; büyüklükleri toplamadan önce yönleri çiz. Manyetik kuvvette yön için sağ el kuralını her soruda elinle uygula. İndüksiyon akımını alanın kendisi değil, akıdaki değişim doğurur.',
    'T.1': 'Vektör toplarken önce şekli çiz; uç uca ekleme ile bileşenlere ayırmayı karıştırma. Birim ve büyüklük sorularında skaler–vektörel, temel–türetilmiş ayrımını örnekle hatırla.',
    'T.2': 'Yol ile yer değiştirmeyi, sürat ile hızı ayır. Grafikte önce eğimin ve alanın neyi verdiğini yaz: konum–zaman grafiğinde eğim hızı, hız–zaman grafiğinde eğim ivmeyi, alan yer değiştirmeyi verir.',
    'T.3': 'İş hesabında kuvvetin yol doğrultusundaki bileşeni alınır; yola dik kuvvet iş yapmaz. Sürtünme yoksa mekanik enerji korunur; soruda sürtünme olup olmadığını ilk satırda işaretle.',
    'T.4': 'Isı ile sıcaklık aynı şey değildir: hâl değişimi sırasında madde ısı alır ama sıcaklığı değişmez. Isıl denge sorularında “alınan ısı = verilen ısı” eşitliğini yazmadan işleme başlama.',
    'T.5': 'Katı basıncında ağırlığa ve yüzey alanına, sıvı basıncında yalnızca derinliğe ve yoğunluğa bakılır; kabın şekli sıvı basıncını değiştirmez. Kaldırma kuvvetinde cismin tüm hacmini değil, batan hacmini kullan.',
    'T.6': 'Seri bağlı dirençlerde akım, paralel bağlı dirençlerde potansiyel fark ortaktır. Devreyi sadeleştirirken her adımda yeniden çiz; hataların çoğu akıldan yapılan sadeleştirmede çıkar.',
    'T.7': 'Frekansı kaynak belirler, ortam değişince değişmez. Hız ortama bağlıdır; dalga boyu bu ikisine göre ayarlanır. Bu üç cümleyi bilen, kırılma sorularının çoğunu çözer.',
    '11.3': 'Işın çizemeyen optik sorusu çözemez; her soruda en az iki özel ışın çiz. Görüntünün gerçek mi sanal mı olduğunu ezberden değil, çizimden oku.'
  };
  // Yapabilirim TYT kitabının konuları (tyt/). 11 ve 12. sınıf öğrencisi 9-10 konularını bu sırayla tekrar eder.
  const TYT = {"s":20,"u":[{"no":1,"ad":"Fizik Bilimi, Nicelikler ve Vektörler","k":[["T.1.1","Fizik Bilimi"],["T.1.2","Nicelikler ve Birimler"],["T.1.3","Vektörler"]]},{"no":2,"ad":"Kuvvet ve Hareket","k":[["T.2.1","Doğadaki Temel Kuvvetler"],["T.2.2","Hareketin Temel Kavramları"],["T.2.3","Sabit Hızlı Hareket"],["T.2.4","İvmeli Hareket ve Grafikler"]]},{"no":3,"ad":"Enerji","k":[["T.3.1","İş ve Güç"],["T.3.2","Enerji Biçimleri ve Mekanik Enerji"],["T.3.3","Enerji Kaynakları"]]},{"no":4,"ad":"Isı ve Sıcaklık","k":[["T.4.1","Isı, Sıcaklık ve Öz Isı"],["T.4.2","Hâl Değişimi ve Isıl Denge"],["T.4.3","Isı Aktarımı"]]},{"no":5,"ad":"Akışkanlar","k":[["T.5.1","Katı Basıncı"],["T.5.2","Sıvı Basıncı ve Sistemler"],["T.5.3","Açık Hava Basıncı ve Bernoulli"],["T.5.4","Kaldırma Kuvveti"]]},{"no":6,"ad":"Elektrik","k":[["T.6.1","Akım, Direnç ve Ohm Yasası"],["T.6.2","Dirençlerin Bağlanması"],["T.6.3","Üreteçler ve Elektrik Güvenliği"]]},{"no":7,"ad":"Dalgalar","k":[["T.7.1","Periyodik Hareket ve Dalga Kavramları"],["T.7.2","Dalgaların Yayılma Sürati"],["T.7.3","Su Dalgaları"],["T.7.4","Rezonans ve Deprem"]]}]};
  // TYT konusunun 9-10. sınıf kataloğundaki karşılıkları: eski işaretleri taşımak ve haftalık notları bağlamak için.
  const TYT_ES = { 'T.1.1': ['9.1.1', '9.1.2'], 'T.1.2': ['9.2.1'], 'T.1.3': ['9.2.2', '9.2.3'], 'T.2.1': ['9.2.4'], 'T.2.2': ['9.2.5', '9.2.6'], 'T.2.3': ['10.1.1'], 'T.2.4': ['10.1.2', '10.1.3'], 'T.3.1': ['10.2.1', '10.2.2'], 'T.3.2': ['10.2.3', '10.2.4'], 'T.3.3': ['10.2.5'], 'T.4.1': ['9.4.1', '9.4.2'], 'T.4.2': ['9.4.3', '9.4.4'], 'T.4.3': ['9.4.5', '9.4.6'], 'T.5.1': ['9.3.1'], 'T.5.2': ['9.3.2', '9.3.3'], 'T.5.3': ['9.3.4', '9.3.7'], 'T.5.4': ['9.3.5', '9.3.6'], 'T.6.1': ['10.3.1', '10.3.2', '10.3.3'], 'T.6.2': ['10.3.4'], 'T.6.3': ['10.3.5', '10.3.6'], 'T.7.1': ['10.4.1', '10.4.2', '10.4.3'], 'T.7.2': ['10.4.4'], 'T.7.3': ['10.4.5'], 'T.7.4': ['10.4.6'] };
  const ON_IKI = ['Kuvvet ve Hareket', 'Enerji', 'Dalgalar', 'Madde ve Doğası'];
  const URUN = { 20: ['Yapabilirim TYT', 'tyt-fizik-paketi.html'], 9: ['Yapabilirim 9', '9-sinif-fizik-paketi.html'], 10: ['Yapabilirim 10', '10-sinif-fizik-paketi.html'], 11: ['Yapabilirim 11', '11-sinif-fizik-paketi.html'] };
  const AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  const HAFTA_MS = 6048e5, TEKRAR_PAYI = 12;
  // Eski sürümdeki işaretlerin yeni konu kimliklerine karşılığı (liste değiştiği için yaklaşık).
  const ESKI_HARITA = { '9-1-1': ['9.1.1'], '9-1-2': ['9.1.2'], '9-1-3': ['9.1.2'], '9-2-1': ['9.2.1'], '9-2-2': ['9.2.2', '9.2.3'], '9-2-3': ['9.2.4'], '9-2-4': ['9.2.5', '9.2.6'], '9-3-1': ['9.3.1', '9.3.2', '9.3.3'], '9-3-2': ['9.3.4'], '9-3-3': ['9.3.5', '9.3.6'], '9-3-4': ['9.3.7'], '9-4-1': ['9.4.1'], '9-4-2': ['9.4.2', '9.4.3'], '9-4-3': ['9.4.4', '9.4.5', '9.4.6'], '10-1-1': ['10.1.1'], '10-1-2': ['10.1.2', '10.1.3'], '10-1-3': ['11.1.1'], '10-1-4': ['11.1.2'], '10-2-1': ['10.2.1', '10.2.2'], '10-2-2': ['10.2.3', '10.2.4'], '10-2-3': ['10.2.5'], '10-3-1': ['10.3.1', '10.3.2', '10.3.3'], '10-3-2': ['10.3.4', '10.3.5'], '10-3-3': ['10.3.6'], '10-4-1': ['10.4.1', '10.4.2'], '10-4-2': ['10.4.3', '10.4.4'], '10-4-3': ['10.4.5'], '10-4-4': ['10.4.6'], '11-1-1': ['11.1.3'], '11-1-2': ['11.1.4'], '11-1-3': ['11.1.5'], '11-1-4': ['11.1.6'], '11-2-1': ['11.2.1'], '11-2-2': ['11.2.2'], '11-2-3': ['11.2.3'], '11-2-4': ['11.2.4'], '11-4-1': ['11.3.1'], '11-4-2': ['11.3.2', '11.3.3'], '11-4-3': ['11.3.4', '11.3.5', '11.3.6'], '11-4-4': ['11.3.7', '11.3.8'] };

  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const TUM = []; // düz konu listesi: {id, ad, s, u, uad}
  KATALOG.push(TYT);
  KATALOG.forEach(g => g.u.forEach(u => u.k.forEach(k => TUM.push({ id: k[0], ad: k[1], s: g.s, u: (g.s === 20 ? 'T' : g.s) + '.' + u.no, uad: u.ad }))));
  const izle = (olay) => { try { if (window.BFY && window.BFY.track) window.BFY.track(olay); } catch (x) { } };
  const KONU = {}; TUM.forEach(k => { KONU[k.id] = k; });

  /* ---------- durum ---------- */
  let st = { profil: null, b: {}, zor: {}, hafta: null, net: [] };
  try {
    const ham = localStorage.getItem(KEY);
    if (ham) { const p = JSON.parse(ham); if (p && typeof p === 'object') st = { profil: p.profil || null, b: p.b || {}, zor: p.zor || {}, hafta: p.hafta || null, net: Array.isArray(p.net) ? p.net : [] }; }
    else {
      const e = JSON.parse(localStorage.getItem(ESKI) || 'null');
      if (e && typeof e === 'object') {
        Object.keys(e.done || {}).forEach(o => (ESKI_HARITA[o] || []).forEach(id => { st.b[id] = Math.max(st.b[id] || 0, 1); }));
        Object.keys(e.hard || {}).forEach(o => (ESKI_HARITA[o] || []).slice(0, 1).forEach(id => { st.zor[id] = 1; }));
      }
    }
  } catch (x) { }
  Object.keys(st.b).forEach(id => { if (!KONU[id]) delete st.b[id]; });
  Object.keys(st.zor).forEach(id => { if (!KONU[id]) delete st.zor[id]; });
  const kaydet = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (x) { } };
  const bas = id => st.b[id] || 0;

  let NOTLAR = {}; // konu kimliği -> [{slug, baslik}]
  let aktifSinif = 'sira', aktifDurum = 'all', duzenle = false, netTur = 'tyt', netForm = false;

  /* ---------- takvim ---------- */
  const simdi = () => new Date();
  const ogretimSonu = () => { const d = simdi(); return d.getMonth() >= 8 ? d.getFullYear() + 1 : d.getFullYear(); };
  const sinavYili = sinif => ogretimSonu() + (12 - sinif);
  const sinavTarihi = yil => new Date(yil, 5, 15); // tahmini: haziran ortası
  const kalanHafta = yil => Math.max(0, Math.ceil((sinavTarihi(yil) - simdi()) / HAFTA_MS));
  const haftaAnahtari = () => { const d = simdi(), g = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); const n = (g.getUTCDay() + 6) % 7; g.setUTCDate(g.getUTCDate() - n + 3); const y = new Date(Date.UTC(g.getUTCFullYear(), 0, 4)); return g.getUTCFullYear() + '-H' + (1 + Math.round(((g - y) / 864e5 - 3 + ((y.getUTCDay() + 6) % 7)) / 7)); };

  /* ---------- plan ---------- */
  // Aday (11 ve 12. sınıf) 9-10 konularını TYT kitabının 24 konusuyla tekrar eder; 9 ve 10. sınıf öğrencisi kendi sınıf kitabını görür.
  const gruplar = () => { const p = st.profil; if (!p) return [9, 10, 11, 12]; if (p.sinif >= 11) return p.sinif === 12 ? [12, 11, 20] : [11, 20, 12]; return p.sinif === 10 ? [10, 9, 11, 12] : [9, 10, 11, 12]; };
  const rol = s => { const p = st.profil; if (!p) return ''; if (s === 20) return 'tekrar'; return s === p.sinif ? 'bu' : s < p.sinif ? 'tekrar' : 'sonra'; };
  const kapsamda = k => { const p = st.profil; if (!p) return k.s !== 20; if (p.sinif >= 11) return k.s === 20 || (p.ayt && k.s >= 11 && k.s <= p.sinif); return k.s !== 20 && k.s <= p.sinif; };
  const sinifAd = s => s === 20 ? 'TYT tekrarı' : s + '. sınıf';
  const kapsam = () => TUM.filter(kapsamda);
  function siradakiler(adet, haric) {
    const p = st.profil, h = haric || {};
    const bu = TUM.filter(k => kapsamda(k) && k.s === p.sinif && bas(k.id) < 3 && !h[k.id]);
    const tk = TUM.filter(k => kapsamda(k) && k.s !== p.sinif && bas(k.id) < 3 && !h[k.id]);
    const out = [];
    const buAdet = tk.length ? Math.ceil(adet / 2) : adet;
    bu.slice(0, buAdet).forEach(k => out.push(k.id));
    tk.slice(0, adet - out.length).forEach(k => out.push(k.id));
    bu.slice(buAdet, buAdet + adet - out.length).forEach(k => out.push(k.id));
    return out;
  }
  function haftaHazirla() {
    const p = st.profil; if (!p) return;
    const k = haftaAnahtari();
    if (!st.hafta || st.hafta.k !== k) { st.hafta = { k, ids: siradakiler(p.hiz) }; kaydet(); }
    st.hafta.ids = st.hafta.ids.filter(id => KONU[id]);
  }
  function tempo() {
    const p = st.profil, yil = sinavYili(p.sinif), W = kalanHafta(yil), K = kapsam(), N = K.length;
    const top = K.reduce((a, k) => a + bas(k.id), 0), R = (3 * N - top) / 3, U = Math.max(1, W - TEKRAR_PAYI);
    const say = n => K.filter(k => bas(k.id) >= n).length;
    const o = { yil, W, N, yuzde: N ? Math.round(top / (3 * N) * 100) : 0, konu: say(1), soru: say(2), test: say(3) };
    if (!N) { o.durum = 'bos'; return o; }
    if (R <= 0) { o.durum = 'bitti'; o.metin = 'Kapsamındaki bütün konular hazır. Bundan sonrası deneme ve tekrar.'; return o; }
    const sure = Math.ceil(R / p.hiz);
    if (sure <= U) {
      const bitis = new Date(simdi().getTime() + sure * HAFTA_MS);
      o.durum = 'iyi';
      o.metin = 'Haftada ' + p.hiz + ' konuyla ' + AYLAR[bitis.getMonth()] + ' ' + bitis.getFullYear() + ' civarında bitirirsin. Sınavdan önce tekrar ve denemeye ' + (W - sure) + ' hafta kalır.';
    } else {
      o.durum = 'artir';
      o.metin = 'Bu tempoyla konular sınava yetişmiyor. Haftada en az ' + Math.ceil(R / U) + ' konu gerekiyor; şu an planın ' + p.hiz + ' konu.';
    }
    return o;
  }

  /* ---------- bağlantılar ---------- */
  const kitap = (k, yol) => (k.s === 20 ? 'tyt/#/' : 'calis/?sinif=' + k.s + '#/') + yol;
  const pdfLink = (s, ids) => s === 20 ? 'tyt/olustur/#konu=' + ids.join(',') + '&icerik=tam' : 'olustur/#sinif=' + s + '&konu=' + ids.join(',') + '&icerik=tam';
  const konuLink = k => NOTLAR[k.id] && NOTLAR[k.id].length ? { href: 'notlar/' + NOTLAR[k.id][0].slug + '.pdf', ad: 'Notu aç (PDF)' } : { href: kitap(k, 'konu/' + k.id + '/not'), ad: 'Konu notunu aç' };
  const soruLink = k => ({ href: kitap(k, 'konu/' + k.id + '/sorular'), ad: 'Soruları çöz' });
  const testLink = k => ({ href: kitap(k, 'kt/' + k.id), ad: 'Süreli testi çöz' });
  const sonraki = k => [konuLink, soruLink, testLink][Math.min(bas(k.id), 2)](k);
  const ISLER = ['Konuyu çalış', 'Sorularını çöz', 'Süreli testte dene'];

  /* ---------- çizim: durum kartı ---------- */
  function cizDurum() {
    const el = $('tk-durum'), p = st.profil;
    if (!p || duzenle) {
      const v = p || { sinif: 11, ayt: true, hiz: 1 };
      const sec = (ad, deger, etiket, secili) => `<label class="tk-sec"><input type="radio" name="${ad}" value="${deger}" ${secili ? 'checked' : ''}><span>${etiket}</span></label>`;
      el.innerHTML = `<form class="tk-kur" id="tk-kur">
        <small class="tk-ust">PLANINI KUR</small>
        <h2>Üç soru, sonra plan hazır.</h2>
        <fieldset><legend>Kaçıncı sınıftasın?</legend><div class="tk-secler">${[9, 10, 11, 12].map(s => sec('sinif', s, s + '. sınıf', v.sinif === s)).join('')}</div></fieldset>
        <fieldset><legend>AYT’de fizik çözecek misin?</legend><div class="tk-secler">${sec('ayt', 1, 'Evet (sayısal)', v.ayt)}${sec('ayt', 0, 'Hayır, yalnızca TYT', !v.ayt)}</div></fieldset>
        <fieldset><legend>Haftada fiziğe ne kadar vakit ayırabilirsin?</legend><div class="tk-secler">${sec('hiz', 1, '1 konu', v.hiz === 1)}${sec('hiz', 2, '2 konu', v.hiz === 2)}${sec('hiz', 3, '3 konu', v.hiz === 3)}</div><p class="tk-ipucu">Bir konu; notu, soruları ve süreli testiyle yaklaşık 2 saat tutar.</p></fieldset>
        <button type="submit" class="tk-ana">Planımı kur</button>
        ${p ? '<button type="button" class="tk-vazgec" id="tk-vazgec">Vazgeç</button>' : '<p class="tk-ipucu">Kayıt yok. Seçimlerin ve işaretlerin yalnızca bu tarayıcıda saklanır.</p>'}
      </form>`;
      return;
    }
    const t = tempo();
    const eskiSistem = t.yil < 2028;
    el.innerHTML = `<div class="tk-sayac">
        <div><small class="tk-ust">YKS ${t.yil}’E KALAN</small><strong>${t.W} <span>hafta</span></strong></div>
        <span class="tk-rozet" data-durum="${t.durum}">${{ iyi: 'Yoldasın', artir: 'Tempoyu artır', bitti: 'Konular hazır', bos: '' }[t.durum]}</span>
      </div>
      <p class="tk-tarih">Sınav tarihi açıklanmadı; sayaç Haziran ${t.yil} ortasına göre tahminidir.</p>
      ${eskiSistem ? `<p class="tk-uyari">Bu takip, liseyi Maarif Modeli ile okuyanlar için (ilk sınav YKS 2028). Sen YKS ${t.yil}’ye giriyorsan <a href="yks2027-tyt-fizik.html">YKS 2027 kaynaklarına</a> bak.</p>` : ''}
      <div class="tk-sum-top"><small>HAZIRLIK</small><b>%${t.yuzde}</b></div>
      <div class="tk-bar"><i style="width:${t.yuzde}%"></i></div>
      <div class="tk-mini-stats">
        <div><span>Konu</span><b>${t.konu}/${t.N}</b></div>
        <div><span>Soru</span><b>${t.soru}/${t.N}</b></div>
        <div><span>Test</span><b>${t.test}/${t.N}</b></div>
      </div>
      ${t.metin ? `<p class="tk-tempo" data-durum="${t.durum}">${esc(t.metin)}</p>` : ''}
      <p class="tk-kapsam">Kapsam: ${p.sinif >= 11 ? (p.ayt ? '11. sınıf konuları ve TYT tekrarı (9 ve 10. sınıf konuları)' : 'TYT konuları (9 ve 10. sınıf; bugünkü TYT kapsamı)') : p.sinif + '. sınıfa kadar bütün konular'}${p.ayt && p.sinif === 11 ? '. 12. sınıf konuları seneye eklenir' : ''}.</p>
      <div class="tk-sum-actions"><button type="button" id="tk-duzenle">Planı düzenle</button><button type="button" id="tk-print">Yazdır / PDF</button><button type="button" id="tk-reset" class="is-reset">Sıfırla</button></div>`;
  }

  /* ---------- çizim: bu hafta ---------- */
  function cizHafta() {
    const el = $('tk-hafta'), p = st.profil;
    if (!p) { el.innerHTML = ''; return; }
    haftaHazirla();
    const ids = st.hafta.ids, hepsi = ids.length && ids.every(id => bas(id) >= 3);
    const kalanVar = kapsam().some(k => bas(k.id) < 3 && !ids.includes(k.id));
    let h = `<section class="tk-hafta" aria-labelledby="tk-hafta-bas"><div class="tk-hafta-ust"><div><small class="tk-ust koyu">BU HAFTANIN İŞİ</small><h2 id="tk-hafta-bas">${!ids.length ? 'Kapsamındaki konular tamam.' : hepsi ? 'Bu haftanın işi tamam.' : ids.length === 1 ? 'Bu hafta tek konu, üç basamak.' : 'Bu hafta ' + ids.length + ' konu.'}</h2></div>${hepsi && kalanVar ? '<button type="button" class="tk-ana kucuk" id="tk-sonraki">Sıradaki konuyu aç</button>' : ''}</div>`;
    if (ids.length) h += '<ul class="tk-is">' + ids.map(id => {
      const k = KONU[id], b = bas(id), l = sonraki(k), bitti = b >= 3;
      return `<li class="${bitti ? 'bitti' : ''}">
        <div class="tk-is-ad"><small>${k.s === 20 ? 'TYT tekrarı' : k.s + '. sınıf · ' + (rol(k.s) === 'tekrar' ? 'tekrar' : 'bu yıl')}</small><b>${esc(k.ad)}</b></div>
        <div class="tk-adim">${[1, 2, 3].map(n => `<i class="${b >= n ? 'd' : b === n - 1 ? 's' : ''}">${['Konu', 'Soru', 'Test'][n - 1]}</i>`).join('')}</div>
        ${bitti ? '<span class="tk-tamam">Hazır ✓</span>' : `<div class="tk-is-btn"><a class="tk-git" href="${l.href}" target="_blank" rel="noopener" data-bfy-event="takip_kaynak">${l.ad} →</a><button type="button" data-ileri="${id}" aria-label="${esc(k.ad)}: ${ISLER[b].toLowerCase()} basamağını bitirdim">Bitirdim ✓</button></div>`}
      </li>`;
    }).join('') + '</ul>';
    el.innerHTML = h + '</section>';
  }

  /* ---------- çizim: zorlandıklarım ---------- */
  function cizZor() {
    const el = $('tk-zor'), zor = TUM.filter(k => st.zor[k.id] && (st.profil ? gruplar().includes(k.s) : k.s !== 20));
    $('tk-hard-count').textContent = zor.length;
    if (!zor.length) { el.innerHTML = ''; return; }
    const sinifa = {}; zor.forEach(k => (sinifa[k.s] = sinifa[k.s] || []).push(k));
    el.innerHTML = `<section class="tk-zor" aria-labelledby="tk-zor-bas">
      <div class="tk-zor-ust"><small class="tk-ust koyu">ZORLANDIKLARIN</small><h2 id="tk-zor-bas">${zor.length} konuda zorlanıyorsun. Bunlara özel çalış.</h2></div>
      ${Object.keys(sinifa).map(s => {
        const L = sinifa[s], u = URUN[s];
        return `<div class="tk-zor-sinif">
          <div class="tk-zor-bas"><b>${sinifAd(+s)} · ${L.length} konu</b><a class="tk-ana kucuk" href="${pdfLink(+s, L.map(k => k.id))}" target="_blank" rel="noopener" data-bfy-event="takip_pdf">Bu konulardan PDF hazırla</a></div>
          <ul>${L.map(k => `<li><span>${esc(k.ad)}</span><span class="tk-zor-btn"><a href="${testLink(k).href}" target="_blank" rel="noopener" data-bfy-event="takip_kaynak">Test çöz</a><a href="${soruLink(k).href}" target="_blank" rel="noopener" data-bfy-event="takip_kaynak">Sorular</a><button type="button" data-zor="${k.id}" aria-label="${esc(k.ad)}: listeden çıkar">✕</button></span></li>`).join('')}</ul>
          <p class="tk-ipucu">PDF; bu konuların notunu, sorularını ve çözümlerini tek kitapçıkta toplar (${u[0]} Not Oluşturucu). Ücretsiz sürümde örnek sayfalar açılır.</p>
        </div>`;
      }).join('')}
      <p class="tk-insta">Bir konuda hâlâ takılıyorsan <a href="https://www.instagram.com/benfizikyapamiyorum/" target="_blank" rel="noopener">Instagram’dan yaz</a>.</p>
    </section>`;
  }

  /* ---------- çizim: konu listesi ---------- */
  function cizListe() {
    const p = st.profil;
    const sira = gruplar();
    if (aktifSinif !== 'sira' && !sira.includes(+aktifSinif)) aktifSinif = 'sira';
    $('tk-tabs').innerHTML = [['sira', p ? 'Benim sıram' : 'Tüm sınıflar']].concat(sira.slice().sort((a, b) => a - b).map(s => [String(s), sinifAd(s)])).map(t => `<button type="button" class="tk-tab${aktifSinif === t[0] ? ' is-active' : ''}" data-sinif="${t[0]}">${t[1]}</button>`).join('');
    let h = '';
    sira.forEach(s => {
      if (aktifSinif !== 'sira' && String(s) !== aktifSinif) return;
      const etiket = s === 20 ? '9 ve 10. sınıf konuları, TYT sırasıyla' : ({ bu: 'Bu yıl', tekrar: 'Tekrar', sonra: 'Sonraki yıl' }[rol(s)] || '');
      if (s === 12) {
        if (aktifDurum !== 'all') return;
        h += `<section class="tk-grade-block"><div class="tk-grade-head"><h2>12. sınıf fizik</h2><span>${etiket ? etiket + ' · ' : ''}4 ünite</span></div>
          <div class="tk-onizle"><p><b>${ON_IKI.join(' · ')}</b></p><p>Maarif Modeli’nde 12. sınıf ilk kez 2027–2028 öğretim yılında okutulacak. Bu sınıfın konu listesi ve kaynakları hazır olduğunda buraya eklenir.</p></div></section>`;
        return;
      }
      const g = KATALOG.find(x => x.s === s); if (!g) return;
      const disarida = p && !p.ayt && s > 10 && s !== 20;
      let uh = '';
      g.u.forEach(u => {
        const kod = (s === 20 ? 'T' : s) + '.' + u.no;
        const L = u.k.map(k => KONU[k[0]]).filter(k => aktifDurum === 'done' ? bas(k.id) >= 3 : aktifDurum === 'todo' ? bas(k.id) < 3 : aktifDurum === 'hard' ? !!st.zor[k.id] : true);
        if (!L.length) return;
        const hazir = u.k.filter(k => bas(k[0]) >= 3).length;
        uh += `<article class="tk-unit">
          <div class="tk-unit-head"><div><small>${s === 20 ? 'TYT · ÜNİTE ' + u.no : 'ÜNİTE ' + kod}</small><h3>${esc(u.ad)}</h3></div><span class="tk-unit-pct">${hazir}/${u.k.length} hazır</span></div>
          ${HOCA[kod] ? `<div class="tk-hoca"><img src="img/hoca-hero.webp" width="34" height="34" alt="" loading="lazy" decoding="async"><p><b>Timur Hoca’nın notu</b>${esc(HOCA[kod])}</p></div>` : ''}
          <ul class="tk-list">${L.map(k => {
            const b = bas(k.id), zor = !!st.zor[k.id], n = konuLink(k);
            return `<li class="tk-item${b >= 3 ? ' is-done' : ''}${zor ? ' is-hard' : ''}">
              <div class="tk-item-ust"><span class="tk-item-ad">${esc(k.ad)}</span><button type="button" class="tk-hard-btn" data-zor="${k.id}" aria-pressed="${zor}">${zor ? '★' : '☆'} Zorlandım</button></div>
              <div class="tk-bas" role="group" aria-label="${esc(k.ad)}: basamaklar">${[1, 2, 3].map(i => `<button type="button" data-bas="${k.id}" data-n="${i}" aria-pressed="${b >= i}"><i aria-hidden="true">${b >= i ? '✓' : i}</i>${['Konu', 'Soru', 'Test'][i - 1]}</button>`).join('')}</div>
              <div class="tk-kaynak"><a href="${n.href}" target="_blank" rel="noopener" data-bfy-event="takip_kaynak">${n.ad === 'Notu aç (PDF)' ? 'Not (PDF)' : 'Konu notu'}</a><a href="${soruLink(k).href}" target="_blank" rel="noopener" data-bfy-event="takip_kaynak">Sorular</a><a href="${testLink(k).href}" target="_blank" rel="noopener" data-bfy-event="takip_kaynak">Süreli test</a></div>
            </li>`;
          }).join('')}</ul>
        </article>`;
      });
      if (!uh) return;
      const N = g.u.reduce((a, u) => a + u.k.length, 0), hz = TUM.filter(k => k.s === s && bas(k.id) >= 3).length;
      h += `<section class="tk-grade-block${disarida ? ' disarida' : ''}">
        <div class="tk-grade-head"><h2>${s === 20 ? 'TYT tekrarı' : s + '. sınıf fizik'}</h2><span>${etiket ? etiket + ' · ' : ''}${g.u.length} ünite · ${hz}/${N} konu hazır</span></div>
        ${disarida ? '<p class="tk-not-kapsam">Yalnızca TYT seçtiğin için bu sınıf planına dahil değil. Bugünkü sınavda TYT fiziği 9 ve 10. sınıf konularından geliyor; 2028 için resmî kapsam açıklanınca burası güncellenir.</p>' : ''}
        <div class="tk-units">${uh}</div>
      </section>`;
    });
    $('tk-root').innerHTML = h || '<div class="empty-state"><h3>Bu filtrede konu yok</h3><p>Başka bir sınıf ya da durum seç.</p></div>';
  }

  /* ---------- çizim: deneme netleri (bütün dersler; yalnızca sayı tutulur) ---------- */
  // Soru sayıları bugünkü YKS'ye göredir; 2028 kılavuzu yayımlanınca güncellenir.
  const DERS = {
    tyt: { ad: 'TYT', d: [['tr', 'Türkçe', 40], ['sos', 'Sosyal', 20], ['mat', 'Matematik', 40], ['fen', 'Fen', 20]], fiz: ['fiz', 'Fen içinde fizik', 7] },
    ayt: { ad: 'AYT', d: [['mat', 'Matematik', 40], ['fiz', 'Fizik', 14], ['kim', 'Kimya', 13], ['biy', 'Biyoloji', 13]], fiz: null }
  };
  const tr1 = n => (Math.round(n * 100) / 100).toLocaleString('tr-TR', { maximumFractionDigits: 2 });
  const netToplam = e => DERS[e.tur].d.reduce((a, d) => a + (+e.n[d[0]] || 0), 0);
  const netFizik = e => (e.n.fiz === undefined || e.n.fiz === null || e.n.fiz === '') ? null : +e.n.fiz;
  function cizgi(deg, renk) {
    if (deg.length < 2) return '';
    const W = 260, H = 64, mn = Math.min(...deg), mx = Math.max(...deg), ar = mx - mn || 1;
    const P = deg.map((v, i) => [8 + i * (W - 16) / (deg.length - 1), H - 10 - (v - mn) / ar * (H - 22)]);
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Net değişimi grafiği" preserveAspectRatio="none"><polyline fill="none" stroke="${renk}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" points="${P.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')}"/>${P.map(p => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.2" fill="${renk}"/>`).join('')}</svg>`;
  }
  function cizNet() {
    const el = $('tk-net'); if (!el) return;
    const p = st.profil, turler = p && !p.ayt ? ['tyt'] : ['tyt', 'ayt'];
    if (!turler.includes(netTur)) netTur = 'tyt';
    const T = DERS[netTur], L = st.net.filter(e => e.tur === netTur).sort((a, b) => a.t < b.t ? -1 : a.t > b.t ? 1 : 0);
    const kart = (bas, deg, renk, maks) => {
      if (!deg.length) return `<div class="tk-net-kart"><small>${bas}</small><b>–</b><p>Henüz net girilmedi.</p></div>`;
      const son = deg[deg.length - 1], fark = deg.length > 1 ? son - deg[0] : null;
      return `<div class="tk-net-kart"><small>${bas}</small><b>${tr1(son)}<span> / ${maks}</span></b>${fark === null ? '<p>İkinci denemeden sonra grafik çıkar.</p>' : `<p class="${fark >= 0 ? 'art' : 'az'}">İlk denemeye göre ${fark >= 0 ? '+' : '−'}${tr1(Math.abs(fark))} net</p>`}${cizgi(deg, renk)}</div>`;
    };
    const fz = L.map(netFizik).filter(v => v !== null), bugun = new Date(simdi().getTime() - simdi().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
    let h = `<section class="tk-net" aria-labelledby="tk-net-bas">
      <div class="tk-net-ust"><div><small class="tk-ust koyu">DENEME NETLERİM · BÜTÜN DERSLER</small><h2 id="tk-net-bas">Her denemeden sonra netini yaz, gidişi gör.</h2></div>
        <div class="tk-net-sag">${turler.length > 1 ? `<div class="tk-net-tur" role="group" aria-label="Sınav türü">${turler.map(t => `<button type="button" data-nettur="${t}" aria-pressed="${t === netTur}">${DERS[t].ad}</button>`).join('')}</div>` : ''}<button type="button" class="tk-ana kucuk" id="tk-net-ekle">${netForm ? 'Vazgeç' : 'Net ekle'}</button></div></div>`;
    if (netForm) h += `<form class="tk-net-form" id="tk-net-form">
        <label>Tarih<input type="date" name="t" value="${bugun}" max="${bugun}" required></label>
        <label class="genis">Deneme adı (isteğe bağlı)<input type="text" name="ad" maxlength="40" placeholder="Örn. Okul denemesi 3"></label>
        ${T.d.concat(T.fiz ? [T.fiz] : []).map(d => `<label>${d[1]} <small>/ ${d[2]}</small><input type="number" name="${d[0]}" inputmode="decimal" step="0.25" min="${-d[2] / 4}" max="${d[2]}" ${d === T.fiz ? '' : 'required'} placeholder="net"></label>`).join('')}
        <button type="submit" class="tk-ana">Kaydet</button>
      </form>`;
    h += `<div class="tk-net-kartlar">${kart(T.ad + ' toplam net', L.map(netToplam), '#173f36', T.d.reduce((a, d) => a + d[2], 0))}${kart(netTur === 'tyt' ? 'TYT fizik neti' : 'AYT fizik neti', fz, '#b9782a', netTur === 'tyt' ? 7 : 14)}</div>`;
    if (L.length) h += `<div class="tk-net-liste"><table><thead><tr><th>Tarih</th>${T.d.map(d => `<th>${d[1]}</th>`).join('')}${T.fiz ? '<th>Fizik</th>' : ''}<th>Toplam</th><th aria-label="Sil"></th></tr></thead><tbody>${L.slice().reverse().slice(0, 6).map(e => `<tr><td>${e.t.slice(8, 10)}.${e.t.slice(5, 7)}.${e.t.slice(0, 4)}${e.ad ? `<small>${esc(e.ad)}</small>` : ''}</td>${T.d.map(d => `<td>${tr1(+e.n[d[0]] || 0)}</td>`).join('')}${T.fiz ? `<td>${netFizik(e) === null ? '–' : tr1(netFizik(e))}</td>` : ''}<td><b>${tr1(netToplam(e))}</b></td><td><button type="button" data-netsil="${e.id}" aria-label="Bu denemeyi sil">✕</button></td></tr>`).join('')}</tbody></table></div>`;
    h += `<p class="tk-ipucu">Soru sayıları bugünkü YKS’ye göre. 2028 kılavuzu yayımlanınca güncellenir. Netlerin yalnızca bu tarayıcıda saklanır.</p></section>`;
    el.innerHTML = h;
  }

  function ciz() { cizDurum(); cizHafta(); cizZor(); cizNet(); cizListe(); }

  /* ---------- olaylar ---------- */
  document.addEventListener('submit', e => {
    if (e.target.id !== 'tk-kur' && e.target.id !== 'tk-net-form') return;
    e.preventDefault();
    const f = new FormData(e.target);
    if (e.target.id === 'tk-net-form') {
      const T = DERS[netTur], n = {};
      T.d.concat(T.fiz ? [T.fiz] : []).forEach(d => { const v = String(f.get(d[0]) || '').replace(',', '.'); if (v !== '' && isFinite(+v)) n[d[0]] = Math.max(-d[2] / 4, Math.min(d[2], +v)); });
      st.net.push({ id: Date.now().toString(36), tur: netTur, t: String(f.get('t') || '').slice(0, 10), ad: String(f.get('ad') || '').trim().slice(0, 40), n });
      if (st.net.length > 200) st.net.shift();
      netForm = false; kaydet(); cizNet(); izle('takip_net'); return;
    }
    st.profil = { sinif: +f.get('sinif') || 11, ayt: f.get('ayt') !== '0', hiz: Math.min(3, Math.max(1, +f.get('hiz') || 1)) };
    if (st.profil.sinif >= 11) Object.keys(TYT_ES).forEach(t => { // sınıf kitabındaki işaretleri TYT konularına taşı
      const b = Math.max(bas(t), Math.min(...TYT_ES[t].map(bas))); if (b) st.b[t] = b;
      if (TYT_ES[t].some(id => st.zor[id])) st.zor[t] = 1;
    });
    st.hafta = null; duzenle = false; aktifSinif = 'sira'; kaydet(); ciz(); izle('takip_plan');
    const hf = $('tk-hafta'); if (hf && hf.firstElementChild && window.innerWidth < 960) hf.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  });
  document.addEventListener('click', e => {
    const t = e.target.closest('button,a'); if (!t) return;
    if (t.dataset.bas) { const id = t.dataset.bas, n = +t.dataset.n; st.b[id] = bas(id) === n ? n - 1 : n; if (!st.b[id]) delete st.b[id]; kaydet(); ciz(); return; }
    if (t.dataset.ileri) { const id = t.dataset.ileri; st.b[id] = Math.min(3, bas(id) + 1); kaydet(); ciz(); return; }
    if (t.dataset.zor) { const id = t.dataset.zor; if (st.zor[id]) delete st.zor[id]; else st.zor[id] = 1; kaydet(); ciz(); return; }
    if (t.dataset.sinif) { aktifSinif = t.dataset.sinif; cizListe(); return; }
    if (t.dataset.status) { aktifDurum = t.dataset.status; document.querySelectorAll('.tk-filter').forEach(x => x.classList.toggle('is-active', x === t)); cizListe(); return; }
    if (t.dataset.nettur) { netTur = t.dataset.nettur; netForm = false; cizNet(); return; }
    if (t.id === 'tk-net-ekle') { netForm = !netForm; cizNet(); if (netForm) { const i = document.querySelector('#tk-net-form input[type=number]'); if (i) i.focus({ preventScroll: true }); } return; }
    if (t.dataset.netsil) { st.net = st.net.filter(x => x.id !== t.dataset.netsil); kaydet(); cizNet(); return; }
    if (t.id === 'tk-duzenle') { duzenle = true; cizDurum(); return; }
    if (t.id === 'tk-vazgec') { duzenle = false; cizDurum(); return; }
    if (t.id === 'tk-print') { window.print(); return; }
    if (t.id === 'tk-sonraki') { const h = {}; st.hafta.ids.forEach(id => { h[id] = 1; }); st.hafta.ids = st.hafta.ids.concat(siradakiler(st.profil.hiz, h)); kaydet(); ciz(); return; }
    if (t.id === 'tk-reset') {
      if (!t.dataset.onay) { t.dataset.onay = '1'; t.textContent = 'Emin misin? Tekrar dokun'; return; }
      st = { profil: null, b: {}, zor: {}, hafta: null, net: st.net }; kaydet(); ciz();
    }
  });

  ciz();
  // Haftalık notlar: notlar/arsiv.json içindeki "konu" alanı notu takipteki konuya bağlar.
  fetch('notlar/arsiv.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : null).then(d => {
    if (!d || !Array.isArray(d.notlar)) return;
    d.notlar.forEach(n => (n.konu || []).forEach(id => { if (KONU[id]) (NOTLAR[id] = NOTLAR[id] || []).push({ slug: n.slug, baslik: n.baslik }); }));
    Object.keys(TYT_ES).forEach(t => { const L = [].concat(...TYT_ES[t].map(id => NOTLAR[id] || [])); if (L.length) NOTLAR[t] = L; });
    ciz();
  }).catch(() => { });
})();
