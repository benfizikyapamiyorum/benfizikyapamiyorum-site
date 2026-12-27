/* YKS 2028 Fizik Takip (2. sürüm). Kaynak: araclar/takip/ ; sayfayı araclar/takip/uret.py üretir.
   Konu listesi dijital kitabın kataloğundan (olustur/index.html içindeki BFY_KATALOG) alınır; kimlikler kitapla aynıdır.
   Her konuda üç basamak tutulur: 1 konu, 2 soru, 3 test. Veri yalnızca bu tarayıcıda (localStorage) durur. */
(() => {
  'use strict';
  const KEY = 'bfy_yks2028_takip_v2', ESKI = 'bfy_yks2028_takip_v1';
  const KATALOG = /*KATALOG*/[];
  const KOC = /*KOC*/[]; // 2028 Soru Koçu: [konu kimliği, soru kimliği, başlık]
  // Hedef bölüm verisi: YÖK Atlas, yerleşen son adayın netleri (araclar/takip/hedef_veri.py üretir). Yeni yılda ?v= artır.
  const HEDEF_VERI = 'veri/yks-hedef-netler.json?v=2025a';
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
  let st = { profil: null, b: {}, zor: {}, hafta: null, net: [], t: {}, r: {}, h: null, s: {} };
  try {
    const ham = localStorage.getItem(KEY);
    if (ham) { const p = JSON.parse(ham); if (p && typeof p === 'object') st = { profil: p.profil || null, b: p.b || {}, zor: p.zor || {}, hafta: p.hafta || null, net: Array.isArray(p.net) ? p.net : [], t: p.t || {}, r: p.r || {}, h: p.h && typeof p.h === 'object' && p.h.tyt ? p.h : null, s: p.s && typeof p.s === 'object' ? p.s : {} }; }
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
  let aktifDurum = 'all', duzenle = false, netTur = 'tyt', netForm = false, hedefForm = false;

  /* ---------- takvim ---------- */
  const simdi = () => new Date();
  const ogretimSonu = () => { const d = simdi(); return d.getMonth() >= 8 ? d.getFullYear() + 1 : d.getFullYear(); };
  const sinavYili = sinif => ogretimSonu() + (12 - sinif);
  const sinavTarihi = yil => new Date(yil, 5, 15); // tahmini: haziran ortası
  const kalanHafta = yil => Math.max(0, Math.ceil((sinavTarihi(yil) - simdi()) / HAFTA_MS));
  const haftaAnahtari = () => { const d = simdi(), g = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); const n = (g.getUTCDay() + 6) % 7; g.setUTCDate(g.getUTCDate() - n + 3); const y = new Date(Date.UTC(g.getUTCFullYear(), 0, 4)); return g.getUTCFullYear() + '-H' + (1 + Math.round(((g - y) / 864e5 - 3 + ((y.getUTCDay() + 6) % 7)) / 7)); };

  /* ---------- tekrar takvimi ----------
     Test basamağı bitince tarih tutulur (st.t, gün numarası). Konu 1 hafta sonra, 1 ay sonra ve sınava ~6 hafta
     kala "Bu haftanın işi"ne tekrar olarak döner (st.r: yapılan tekrar sayısı, 0-3). Haftada en fazla 3 tekrar gösterilir. */
  const GUN_MS = 864e5, gunNo = d => Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / GUN_MS), bugun = () => gunNo(simdi());
  const TEKRAR_EN_COK = 3, TEKRAR_AD = ['1. tekrar', '2. tekrar', 'Sınav öncesi tekrar'];
  const tarihAd = g => { const d = new Date(g * GUN_MS); return d.getUTCDate() + ' ' + AYLAR[d.getUTCMonth()]; };
  function tekrarVade(id) {
    const t = st.t[id], r = st.r[id] || 0; if (t == null || bas(id) < 3 || r >= 3) return null;
    if (r === 0) return t + 7; if (r === 1) return t + 30;
    const sinav = st.profil ? gunNo(sinavTarihi(sinavYili(st.profil.sinif))) : t + 60;
    return Math.max(t + 60, sinav - 42);
  }
  const tekrarlar = () => TUM.filter(k => kapsamda(k)).map(k => ({ k, v: tekrarVade(k.id) })).filter(x => x.v !== null && x.v <= bugun()).sort((a, b) => a.v - b.v).slice(0, TEKRAR_EN_COK);
  /* ---------- haftalık seri ----------
     st.s: hafta numarası -> o hafta bitirilen basamak ve tekrar sayısı. En az bir iş biten hafta seriye girer.
     Yanlışlıkla işaretleyip aynı açılışta geri alınan basamak sayılmaz (YAPILAN bunu tutar). */
  const haftaNo = () => Math.floor((bugun() + 3) / 7), YAPILAN = new Set(); // pazartesi başlar
  const isSay = n => { const h = haftaNo(), y = Math.max(0, (st.s[h] || 0) + n); if (y) st.s[h] = y; else delete st.s[h]; };
  function seri() { const h = haftaNo(), bu = !!st.s[h]; let n = bu ? 1 : 0; for (let i = h - 1; st.s[i]; i--) n++; return { n, bu, son: [7, 6, 5, 4, 3, 2, 1, 0].map(i => !!st.s[h - i]) }; }
  function basAyarla(id, n) {
    const once = bas(id); n = Math.max(0, Math.min(3, n));
    for (let i = once + 1; i <= n; i++) { YAPILAN.add(id + ':' + i); isSay(1); }
    for (let i = once; i > n; i--) if (YAPILAN.delete(id + ':' + i)) isSay(-1);
    if (n) st.b[id] = n; else delete st.b[id];
    if (n >= 3 && once < 3) { st.t[id] = bugun(); st.r[id] = 0; }
    if (n < 3) { delete st.t[id]; delete st.r[id]; }
  }
  // Takvimden önce bitirilmiş konular bugünden sayılır (tekrarlar haftada en fazla 3 olarak sıraya girer).
  Object.keys(st.b).forEach(id => { if (st.b[id] >= 3 && st.t[id] == null) { st.t[id] = bugun(); st.r[id] = 0; } });
  Object.keys(st.t).forEach(id => { if (!KONU[id] || bas(id) < 3) { delete st.t[id]; delete st.r[id]; } });

  /* ---------- yedek kodu ----------
     Kayıt sunucuya gitmez: bütün durum kısa bir koda sıkıştırılır, bağlantı ya da QR ile başka cihaza taşınır.
     Kodda ad, e-posta gibi kişisel bilgi yoktur. Biçim (sürüm 1): [1][profil][konu sayısı][konu: sıra, durum, (gün)]…
     [net sayısı][net: başlık, gün, değerler, ad]…[sağlama 2 bayt], base64url.
     YEDEK_SIRA'nın sırası DEĞİŞMEZ: yeni konu eklenirse listenin SONUNA yazılır, yoksa eski kodlar yanlış çözülür. */
  const YEDEK_SIRA = ["9.1.1", "9.1.2", "9.2.1", "9.2.2", "9.2.3", "9.2.4", "9.2.5", "9.2.6", "9.3.1", "9.3.2", "9.3.3", "9.3.4", "9.3.5", "9.3.6", "9.3.7", "9.4.1", "9.4.2", "9.4.3", "9.4.4", "9.4.5", "9.4.6", "10.1.1", "10.1.2", "10.1.3", "10.2.1", "10.2.2", "10.2.3", "10.2.4", "10.2.5", "10.3.1", "10.3.2", "10.3.3", "10.3.4", "10.3.5", "10.3.6", "10.4.1", "10.4.2", "10.4.3", "10.4.4", "10.4.5", "10.4.6", "11.1.1", "11.1.2", "11.1.3", "11.1.4", "11.1.5", "11.1.6", "11.2.1", "11.2.2", "11.2.3", "11.2.4", "11.3.1", "11.3.2", "11.3.3", "11.3.4", "11.3.5", "11.3.6", "11.3.7", "11.3.8", "T.1.1", "T.1.2", "T.1.3", "T.2.1", "T.2.2", "T.2.3", "T.2.4", "T.3.1", "T.3.2", "T.3.3", "T.4.1", "T.4.2", "T.4.3", "T.5.1", "T.5.2", "T.5.3", "T.5.4", "T.6.1", "T.6.2", "T.6.3", "T.7.1", "T.7.2", "T.7.3", "T.7.4"];
  const YEDEK_EPOCH = 20089; // 2025-01-01 gün numarası
  const NET_ALAN = { tyt: ['tr', 'sos', 'mat', 'fen', 'fiz'], ayt: ['mat', 'fiz', 'kim', 'biy'] };
  const b64 = { yaz: a => btoa(String.fromCharCode.apply(null, a)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), oku: s => { s = s.replace(/-/g, '+').replace(/_/g, '/'); const b = atob(s + '==='.slice((s.length + 3) % 4)); return Uint8Array.from(b, c => c.charCodeAt(0)); } };
  const saglama = a => { let x = 0, y = 0; for (const v of a) { x = (x + v) % 255; y = (y + x) % 255; } return [x, y]; };
  // Sürüm 2: netlerden sonra hedef bölüm eklenir [tür | AYT bayrağı][kılavuz kodu 4 bayt][TYT 4][AYT 4][program adı][üniversite adı].
  // Hedef yoksa kod sürüm 1 yazılır (eski sayfalar da okuyabilsin).
  const HEDEF_TUR = ['SAY', 'EA', 'SÖZ', 'DİL', 'TYT', ''], HEDEF_TYT = ['tr', 'sos', 'mat', 'fen'];
  const netBayt = v => v === undefined || v === null || v === '' ? 255 : Math.max(0, Math.min(200, Math.round(+v * 4) + 40));
  const yaziBayt = (o, s, n) => { let a = new TextEncoder().encode(String(s || '').slice(0, n)); if (a.length > 2 * n) a = a.slice(0, 2 * n); o.push(a.length); a.forEach(v => o.push(v)); };
  // Sürüm 5 ve 6: sürüm 1 ve 2'nin sonuna haftalık seri eklenmiş hâli [ilk hafta 2 bayt][hafta sayısı][hafta başına 1 bit]. Seri yoksa 1 ya da 2 yazılır.
  function yedekYaz() {
    const SH = Object.keys(st.s).map(Number).filter(h => st.s[h] > 0).sort((a, b) => a - b).filter((h, i, L) => h > L[L.length - 1] - 240);
    const o = [(st.h ? 2 : 1) + (SH.length ? 4 : 0)], p = st.profil, u16 = v => { v = Math.max(0, Math.min(65535, v)); o.push(v >> 8, v & 255); };
    o.push(p ? 128 | ((p.sinif - 9) << 5) | ((p.ayt ? 1 : 0) << 4) | ((p.hiz - 1) << 2) : 0);
    const K = YEDEK_SIRA.map((id, i) => ({ id, i })).filter(x => bas(x.id) || st.zor[x.id]);
    o.push(K.length);
    K.forEach(({ id, i }) => { const t = st.t[id]; o.push(i, bas(id) | (st.zor[id] ? 4 : 0) | ((st.r[id] || 0) << 3) | (t != null ? 128 : 0)); if (t != null) u16(t - YEDEK_EPOCH); });
    const N = st.net.slice(-200); o.push(N.length);
    N.forEach(e => {
      const al = NET_ALAN[e.tur] || NET_ALAN.tyt, fz = e.n.fiz !== undefined && e.n.fiz !== null && e.n.fiz !== '';
      o.push((e.tur === 'ayt' ? 128 : 0) | (fz || e.tur === 'ayt' ? 64 : 0));
      u16(gunNo(new Date(e.t + 'T12:00:00')) - YEDEK_EPOCH);
      al.forEach(a => o.push(e.n[a] === undefined || e.n[a] === null || e.n[a] === '' ? 255 : Math.max(0, Math.min(200, Math.round(+e.n[a] * 4) + 40))));
      let ad = new TextEncoder().encode(String(e.ad || '').slice(0, 24)); if (ad.length > 48) ad = ad.slice(0, 48); o.push(ad.length); ad.forEach(v => o.push(v));
    });
    if (st.h) {
      const h = st.h, ti = Math.max(0, HEDEF_TUR.indexOf(h.pt || '')), k = Math.max(0, Math.min(4294967295, +h.k || 0));
      o.push(ti | (h.ayt ? 8 : 0), (k >>> 24) & 255, (k >>> 16) & 255, (k >>> 8) & 255, k & 255);
      HEDEF_TYT.forEach(f => o.push(netBayt(h.tyt[f])));
      if (h.ayt) NET_ALAN.ayt.forEach(f => o.push(netBayt(h.ayt[f])));
      yaziBayt(o, h.ad, 60); yaziBayt(o, h.uni, 60);
    }
    if (SH.length) {
      const n = SH[SH.length - 1] - SH[0] + 1, B = Array(Math.ceil(n / 8)).fill(0); SH.forEach(h => { const i = h - SH[0]; B[i >> 3] |= 1 << (i & 7); });
      u16(SH[0]); o.push(n, ...B);
    }
    o.push(...saglama(o));
    return b64.yaz(Uint8Array.from(o));
  }
  function yedekOku(kod) {
    const m = String(kod || '').match(/(?:yedek=)?([A-Za-z0-9_-]{4,})\s*$/); if (!m) throw new Error('bicim');
    const a = b64.oku(m[1]); if (a.length < 6) throw new Error('kisa');
    const [x, y] = saglama(a.slice(0, -2)); if (x !== a[a.length - 2] || y !== a[a.length - 1]) throw new Error('saglama');
    if (![1, 2, 5, 6].includes(a[0])) throw new Error('surum');
    const surum = a[0] & 3;
    let i = 1; const al = () => { if (i >= a.length - 2) throw new Error('kisa'); return a[i++]; }, u16 = () => (al() << 8) | al();
    const yeni = { profil: null, b: {}, zor: {}, hafta: null, net: [], t: {}, r: {}, h: null, s: {} };
    const pb = al(); if (pb & 128) yeni.profil = { sinif: 9 + ((pb >> 5) & 3), ayt: !!(pb & 16), hiz: Math.min(3, 1 + ((pb >> 2) & 3)) };
    for (let n = al(); n > 0; n--) {
      const id = YEDEK_SIRA[al()], d = al(), t = d & 128 ? u16() + YEDEK_EPOCH : null;
      if (!id || !KONU[id]) continue;
      if (d & 3) yeni.b[id] = d & 3; if (d & 4) yeni.zor[id] = 1;
      if (t != null && (d & 3) === 3) { yeni.t[id] = t; yeni.r[id] = Math.min(3, (d >> 3) & 3); }
    }
    for (let n = al(), j = 0; n > 0; n--, j++) {
      const h = al(), tur = h & 128 ? 'ayt' : 'tyt', g = u16() + YEDEK_EPOCH, e = { id: Date.now().toString(36) + j, tur, t: new Date(g * GUN_MS).toISOString().slice(0, 10), ad: '', n: {} };
      NET_ALAN[tur].forEach(f => { const v = al(); if (v !== 255) e.n[f] = (v - 40) / 4; });
      const L = al(), ad = []; for (let k = 0; k < L; k++) ad.push(al()); e.ad = new TextDecoder().decode(Uint8Array.from(ad)).slice(0, 40);
      yeni.net.push(e);
    }
    if (surum === 2) {
      const f = al(), k = ((al() << 24) >>> 0) + (al() << 16) + (al() << 8) + al(), sayi = v => v === 255 ? null : (v - 40) / 4, yazi = () => { const L = al(), s = []; for (let j = 0; j < L; j++) s.push(al()); return new TextDecoder().decode(Uint8Array.from(s)); };
      const h = { k: k || 0, pt: HEDEF_TUR[f & 7] || '', tyt: {}, ayt: null };
      HEDEF_TYT.forEach(n => { const v = sayi(al()); if (v !== null) h.tyt[n] = v; });
      if (f & 8) { h.ayt = {}; NET_ALAN.ayt.forEach(n => { const v = sayi(al()); if (v !== null) h.ayt[n] = v; }); }
      h.ad = yazi().slice(0, 120); h.uni = yazi().slice(0, 120);
      yeni.h = h;
    }
    if (a[0] & 4) { const h = u16(), n = al(); for (let i = 0, b = 0; i < n; i++) { if (!(i & 7)) b = al(); if (b >> (i & 7) & 1) yeni.s[h + i] = 1; } }
    return yeni;
  }
  const yedekOzet = y => [y.profil ? y.profil.sinif + '. sınıf planı' : 'plan kurulmamış', Object.keys(y.b).filter(id => y.b[id] >= 3).length + ' konu hazır', Object.keys(y.b).length + ' konuda işaret', y.net.length + ' deneme neti'].concat(y.h ? ['hedef: ' + (y.h.ad || 'kendi hedefin')] : []).join(' · ');
  const kayitVar = () => !!st.profil || Object.keys(st.b).length > 0 || st.net.length > 0 || !!st.h;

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
  // Konunun 2028 tipi bağlam sorusu (Soru Koçu); TYT tekrarı konuları sınıf konularındaki soruyu gösterir.
  const kocSoru = k => { const L = k.s === 20 ? (TYT_ES[k.id] || []) : [k.id]; const q = KOC.find(x => L.includes(x[0])); return q ? { href: '2028-soru-kocu.html#soru=' + q[1], ad: q[2] } : null; };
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
        ${p ? '<button type="button" class="tk-vazgec" id="tk-vazgec">Vazgeç</button>' : '<p class="tk-ipucu">Kayıt yok. Seçimlerin ve işaretlerin yalnızca bu tarayıcıda saklanır. Başka cihazda planın varsa <button type="button" class="tk-link" id="tk-yedek">yedekten yükle</button>.</p>'}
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
      <div class="tk-sum-top"><span>Hazırlık</span><b>%${t.yuzde}</b></div>
      <div class="tk-bar"><i style="width:${t.yuzde}%"></i></div>
      ${t.metin ? `<p class="tk-tempo" data-durum="${t.durum}">${esc(t.metin)}</p>` : ''}
      <p class="tk-kapsam">Kapsam: ${p.sinif >= 11 ? (p.ayt ? '11. sınıf konuları ve TYT tekrarı (9 ve 10. sınıf konuları)' : 'TYT konuları (9 ve 10. sınıf; bugünkü TYT kapsamı)') : p.sinif + '. sınıfa kadar bütün konular'}${p.ayt && p.sinif === 11 ? '. 12. sınıf konuları seneye eklenir' : ''}.</p>
      <div class="tk-sum-actions"><button type="button" id="tk-duzenle">Planı düzenle</button><button type="button" id="tk-yedek">Başka cihaza taşı</button><button type="button" id="tk-print" class="is-reset">Yazdır</button><button type="button" id="tk-reset" class="is-reset">Sıfırla</button></div>`;
  }

  /* ---------- çizim: bu hafta ---------- */
  function seriHTML() {
    const { n, bu, son } = seri();
    const m = bu ? (n > 1 ? `<b>${n} haftadır düzenli çalışıyorsun.</b>` : '<b>Serin başladı.</b> Haftaya da bir basamak bitir, 2 olsun.')
      : n ? `<b>Serin ${n} hafta.</b> Bu hafta bir basamak bitirirsen ${n + 1} olur.` : 'Haftada en az bir basamak bitir, düzenli çalışma serin burada büyüsün.';
    return `<div class="tk-seri"><span class="tk-seri-n" aria-hidden="true">${son.map((v, i) => `<i class="${v ? 'v' : ''}${i === 7 ? ' bu' : ''}"></i>`).join('')}</span><p>${m}</p></div>`;
  }
  function cizHafta() {
    const el = $('tk-hafta'), p = st.profil;
    if (!p) { el.innerHTML = ''; return; }
    haftaHazirla();
    const ids = st.hafta.ids, hepsi = ids.length && ids.every(id => bas(id) >= 3), TK = tekrarlar();
    const kalanVar = kapsam().some(k => bas(k.id) < 3 && !ids.includes(k.id));
    let h = `<section class="tk-hafta" aria-labelledby="tk-hafta-bas"><div class="tk-hafta-ust"><div><small class="tk-ust koyu">BU HAFTANIN İŞİ</small><h2 id="tk-hafta-bas" tabindex="-1">${!ids.length ? 'Kapsamındaki konular tamam.' : hepsi ? 'Bu haftanın işi tamam.' : ids.length === 1 ? 'Bu hafta tek konu, üç basamak.' : 'Bu hafta ' + ids.length + ' konu.'}</h2></div>${hepsi && kalanVar ? '<button type="button" class="tk-ana kucuk" id="tk-sonraki">Sıradaki konuyu aç</button>' : ''}</div>${seriHTML()}`;
    if (ids.length) h += '<ul class="tk-is">' + ids.map(id => {
      const k = KONU[id], b = bas(id), l = sonraki(k), bitti = b >= 3;
      return `<li class="${bitti ? 'bitti' : ''}">
        <div class="tk-is-ad"><small>${k.s === 20 ? 'TYT tekrarı' : k.s + '. sınıf · ' + (rol(k.s) === 'tekrar' ? 'tekrar' : 'bu yıl')}</small><b>${esc(k.ad)}</b></div>
        <div class="tk-adim">${[1, 2, 3].map(n => `<i class="${b >= n ? 'd' : b === n - 1 ? 's' : ''}">${['Konu', 'Soru', 'Test'][n - 1]}</i>`).join('')}</div>
        ${bitti ? '<span class="tk-tamam">Hazır ✓</span>' : `<div class="tk-is-btn"><a class="tk-git" href="${l.href}" target="_blank" rel="noopener" data-bfy-event="takip_kaynak">${l.ad} →</a><button type="button" data-ileri="${id}" aria-label="${esc(k.ad)}: ${ISLER[b].toLowerCase()} basamağını bitirdim">Bitirdim ✓</button></div>`}
      </li>`;
    }).join('') + '</ul>';
    if (TK.length) h += `<div class="tk-tekrar"><div class="tk-tekrar-bas"><b>Tekrar zamanı</b><span>Bitirdiğin konuyu unutmaman için kısa bir tekrar: süreli testi bir kez daha çöz.</span></div><ul class="tk-is">${TK.map(({ k }) => {
      const r = st.r[k.id] || 0, g = bugun() - st.t[k.id];
      return `<li class="tekrar"><div class="tk-is-ad"><small>${TEKRAR_AD[r]} · ${g < 1 ? 'bugün' : g + ' gün önce'} bitirdin</small><b>${esc(k.ad)}</b></div>
        <div class="tk-is-btn"><a class="tk-git" href="${testLink(k).href}" target="_blank" rel="noopener" data-bfy-event="takip_kaynak">Testi çöz →</a><button type="button" data-tekrar="${k.id}" aria-label="${esc(k.ad)}: tekrarı bitirdim">Tekrar ettim ✓</button><button type="button" class="tk-tekrar-zor" data-tekrar="${k.id}" data-zorlandim="1" aria-label="${esc(k.ad)}: tekrarda zorlandım">Zorlandım</button></div></li>`;
    }).join('')}</ul></div>`;
    el.innerHTML = h + '</section>';
  }

  /* ---------- çizim: zorlandıklarım ---------- */
  function cizZor() {
    const el = $('tk-zor'), kutu = $('tk-zor-kutu'), zor = TUM.filter(k => st.zor[k.id] && (st.profil ? gruplar().includes(k.s) : k.s !== 20));
    kutu.hidden = !zor.length; $('tk-zor-ozet').textContent = zor.length + ' konu. Bunlardan PDF ve test hazırla';
    if (!zor.length) { el.innerHTML = ''; kutu.open = false; return; }
    const sinifa = {}; zor.forEach(k => (sinifa[k.s] = sinifa[k.s] || []).push(k));
    el.innerHTML = `<section class="tk-zor" aria-label="Zorlandıkların">
      ${Object.keys(sinifa).map(s => {
        const L = sinifa[s], u = URUN[s];
        return `<div class="tk-zor-sinif">
          <div class="tk-zor-bas"><b>${sinifAd(+s)} · ${L.length} konu</b><a class="tk-ana kucuk" href="${pdfLink(+s, L.map(k => k.id))}" target="_blank" rel="noopener" data-bfy-event="takip_pdf">Bu konulardan PDF hazırla</a></div>
          <ul>${L.map(k => { const kq = kocSoru(k); return `<li><span>${esc(k.ad)}</span><span class="tk-zor-btn"><a href="${testLink(k).href}" target="_blank" rel="noopener" data-bfy-event="takip_kaynak">Test çöz</a><a href="${soruLink(k).href}" target="_blank" rel="noopener" data-bfy-event="takip_kaynak">Sorular</a>${kq ? `<a class="tk-koc-link" href="${kq.href}" data-bfy-event="takip_koc" title="2028 tipi soru: ${esc(kq.ad)}">2028 tipi soru</a>` : ''}<button type="button" data-zor="${k.id}" aria-label="${esc(k.ad)}: listeden çıkar">✕</button></span></li>`; }).join('')}</ul>
          <p class="tk-ipucu">PDF; bu konuların notunu, sorularını ve çözümlerini tek kitapçıkta toplar (${u[0]} Not Oluşturucu). Ücretsiz sürümde örnek sayfalar açılır.</p>
        </div>`;
      }).join('')}
      <p class="tk-insta">Bir konuda hâlâ takılıyorsan <a href="https://www.instagram.com/benfizikyapamiyorum/" target="_blank" rel="noopener">Instagram’dan yaz</a>.</p>
    </section>`;
  }

  /* ---------- çizim: yol haritası ----------
     Her ünite bir durak; dokununca konuları açılır. acik: açık bırakılan üniteler (yalnız bu açılış için). */
  const acik = new Set(); let baski = false;
  const halka = (yuzde, ic) => { const C = 2 * Math.PI * 19; return `<svg class="tk-halka" viewBox="0 0 44 44" width="44" height="44" aria-hidden="true"><circle cx="22" cy="22" r="19" class="z"/>${yuzde ? `<circle cx="22" cy="22" r="19" class="d" stroke-dasharray="${(C * yuzde / 100).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 22 22)"/>` : ''}${ic === '✓' ? '<path d="M14.5 22.5l5 5 10-11" class="t"/>' : `<text x="22" y="27" text-anchor="middle">${ic}</text>`}</svg>`; };
  function konuHTML(k) {
    const b = bas(k.id), zor = !!st.zor[k.id], n = konuLink(k), v = tekrarVade(k.id), r = st.r[k.id] || 0, kq = kocSoru(k);
    return `<li class="tk-item${b >= 3 ? ' is-done' : ''}${zor ? ' is-hard' : ''}">
      <div class="tk-item-ust"><span class="tk-item-ad">${esc(k.ad)}</span><button type="button" class="tk-hard-btn" data-zor="${k.id}" aria-pressed="${zor}">${zor ? '★' : '☆'} Zorlandım</button></div>
      <div class="tk-bas" role="group" aria-label="${esc(k.ad)}: basamaklar">${[1, 2, 3].map(i => `<button type="button" data-bas="${k.id}" data-n="${i}" aria-pressed="${b >= i}"><i aria-hidden="true">${b >= i ? '✓' : i}</i>${['Konu', 'Soru', 'Test'][i - 1]}</button>`).join('')}</div>
      ${b >= 3 ? `<p class="tk-tekrar-bilgi">${r >= 3 ? '↻ Tekrarlar tamam ✓' : '↻ ' + TEKRAR_AD[r] + ': ' + (v <= bugun() ? 'zamanı geldi' : tarihAd(v))}</p>` : ''}
      <div class="tk-kaynak"><a href="${n.href}" target="_blank" rel="noopener" data-bfy-event="takip_kaynak">${n.ad === 'Notu aç (PDF)' ? 'Not (PDF)' : 'Konu notu'}</a><a href="${soruLink(k).href}" target="_blank" rel="noopener" data-bfy-event="takip_kaynak">Sorular</a><a href="${testLink(k).href}" target="_blank" rel="noopener" data-bfy-event="takip_kaynak">Süreli test</a>${kq ? `<a class="tk-koc-link" href="${kq.href}" data-bfy-event="takip_koc" title="${esc(kq.ad)}">2028 tipi soru</a>` : ''}</div>
    </li>`;
  }
  function cizListe() {
    const p = st.profil, hafta = p && st.hafta ? st.hafta.ids : [];
    const grup = s => {
      if (s === 12) return aktifDurum !== 'all' ? '' : `<section class="tk-yol-grup"><h3 class="tk-yol-sinif">12. sınıf <span>4 ünite</span></h3><div class="tk-onizle"><p><b>${ON_IKI.join(' · ')}</b></p><p>Maarif Modeli’nde 12. sınıf ilk kez 2027–2028 öğretim yılında okutulacak. Bu sınıfın konu listesi ve kaynakları hazır olduğunda buraya eklenir.</p></div></section>`;
      const g = KATALOG.find(x => x.s === s); if (!g) return '';
      let uh = '';
      g.u.forEach(u => {
        const kod = (s === 20 ? 'T' : s) + '.' + u.no, H = u.k.map(k => KONU[k[0]]);
        const L = H.filter(k => aktifDurum === 'done' ? bas(k.id) >= 3 : aktifDurum === 'todo' ? bas(k.id) < 3 : true);
        if (!L.length) return;
        const hazir = H.filter(k => bas(k.id) >= 3).length, y = Math.round(H.reduce((a, k) => a + bas(k.id), 0) / (3 * H.length) * 100), tam = hazir === H.length, bu = !tam && H.some(k => hafta.includes(k.id) && bas(k.id) < 3);
        uh += `<li class="tk-durak${tam ? ' tam' : ''}${bu ? ' bu' : ''}"><details data-unite="${kod}"${aktifDurum !== 'all' || baski || acik.has(kod) ? ' open' : ''}>
          <summary>${halka(y, tam ? '✓' : u.no)}<span class="tk-durak-ad"><b>${esc(u.ad)}</b><small>${tam ? 'Ünite hazır' : hazir ? hazir + '/' + H.length + ' konu hazır' : y ? 'Başladın · ' + H.length + ' konu' : H.length + ' konu'}</small></span>${bu ? '<em>Bu hafta</em>' : ''}</summary>
          <div class="tk-durak-ic">${HOCA[kod] ? `<div class="tk-hoca"><img src="img/hoca-hero.webp" width="34" height="34" alt="" loading="lazy" decoding="async"><p><b>Timur Hoca’nın notu</b>${esc(HOCA[kod])}</p></div>` : ''}<ul class="tk-list">${L.map(konuHTML).join('')}</ul></div>
        </details></li>`;
      });
      if (!uh) return '';
      const T = TUM.filter(k => k.s === s), hz = T.filter(k => bas(k.id) >= 3).length, disarida = p && !p.ayt && s > 10 && s !== 20;
      return `<section class="tk-yol-grup"><h3 class="tk-yol-sinif">${s === 20 ? 'TYT tekrarı' : s + '. sınıf'} <span>${s === 20 ? '9 ve 10. sınıf konuları · ' : ''}${hz}/${T.length} konu hazır</span></h3>
        ${disarida ? '<p class="tk-not-kapsam">Yalnızca TYT seçtiğin için bu sınıf planına dahil değil. Bugünkü sınavda TYT fiziği 9 ve 10. sınıf konularından geliyor; 2028 için resmî kapsam açıklanınca burası güncellenir.</p>' : ''}
        <ol class="tk-yol">${uh}</ol></section>`;
    };
    const sira = gruplar(), ana = sira.filter(s => !p || (s === 20 ? true : s <= p.sinif && !(!p.ayt && s > 10))), dis = sira.filter(s => !ana.includes(s));
    const Y = ana.map(grup).filter(Boolean); let h = Y.length ? `<div class="tk-yollar${Y.length > 1 ? ' cift' : ''}">${Y.join('')}</div>` : '';
    if (p && h && aktifDurum === 'all') { const y = sinavYili(p.sinif); h += `<div class="tk-varis"><svg viewBox="0 0 44 44" width="44" height="44" aria-hidden="true"><circle cx="22" cy="22" r="21" fill="#12241f"/><path d="M16 32V12" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M17 12.500q6-3 11 0v9q-5-3-11 0z" fill="#f1ca75"/></svg><p><b>YKS ${y}</b><span>Son haftalar tekrar ve deneme için</span></p></div>`; }
    const D = dis.map(grup).filter(Boolean);
    if (D.length) h += `<details class="tk-kutu tk-dis" data-unite="dis"${baski || acik.has('dis') ? ' open' : ''}><summary><b>Planında olmayan sınıflar</b><span>${dis.slice().sort((a, b) => a - b).map(sinifAd).join(', ')}</span></summary>${D.join('')}</details>`;
    $('tk-root').innerHTML = h || `<div class="tk-onizle"><p><b>${aktifDurum === 'done' ? 'Henüz hazır konu yok.' : 'Kalan konu yok.'}</b></p><p>${aktifDurum === 'done' ? 'Bir konunun üç basamağını da bitirince burada görünür.' : 'Bütün konular hazır.'}</p></div>`;
    $('tk-yol-ad').textContent = p ? 'Yol haritan' : 'Konu haritası';
    const t = p ? tempo() : null;
    $('tk-yol-alt').textContent = t && t.konu ? `${t.N} konunun ${t.konu} tanesini çalıştın, ${t.soru} tanesinin sorularını çözdün, ${t.test} tanesini test ettin.` : 'Üniteye dokun, konuları açılsın. Her konuda üç basamak var: konu, soru, test.';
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
  /* ---------- hedef bölüm: hedefle son denemeler arasındaki fark, ders ders ne yapmalı ---------- */
  const ORT_SAYI = 3; // "şu anki net" = son en çok 3 denemenin ortalaması (tek denemenin şansı yanıltmasın)
  const ceyrek = v => Math.round(v * 4) / 4;
  const sonOrt = (L, f) => { const d = L.map(e => e.n[f]).filter(v => v !== undefined && v !== null && v !== '').map(Number); if (!d.length) return null; const s = d.slice(-ORT_SAYI); return { v: s.reduce((a, b) => a + b, 0) / s.length, d }; };
  const dusuyor = d => d.length >= 3 && d[d.length - 1] < d[d.length - 2] && d[d.length - 2] < d[d.length - 3];
  const TUR_AD = { SAY: 'Sayısal', EA: 'Eşit ağırlık', 'SÖZ': 'Sözel', 'DİL': 'Dil', TYT: 'Önlisans · TYT' };
  const AYT_AD = { SAY: ['Mat', 'Fizik', 'Kimya', 'Biyoloji'], EA: ['Mat', 'Edebiyat', 'Tarih-1', 'Coğrafya-1'], 'SÖZ': ['Edebiyat', 'Tarih-1', 'Coğrafya-1', 'Tarih-2', 'Coğrafya-2', 'Felsefe', 'Din'], 'DİL': ['Yabancı dil'] };
  // Ders ders öneri. Fizik ayrıca takipteki konulardan somut iş çıkarır.
  const ONERI = {
    tyt: {
      tr: 'Her gün süre tutarak 20–25 paragraf sorusu çöz. Dil bilgisinde yanlış yaptığın konuyu not al; haftada bir o konudan 20 soru çöz.',
      sos: 'Tarih, coğrafya, felsefe ve din kültürünü konu konu bitir; her konunun sonunda 20 soru çöz. Denemeden önce kendi kısa özetine göz at.',
      mat: 'TYT matematikte netin büyük kısmı temel kavramlar, sayılar ve problemlerden gelir. Önce bunları sağlamlaştır; her gün süre tutarak 20 problem çöz.',
      fen: 'Fizik, kimya ve biyolojiyi ayrı izle. Hangisinde yanlış çoksa önce onun eksik konusunu kapat; her denemeden sonra fen yanlışlarını konu konu ayır.'
    },
    ayt: {
      mat: 'Eksik konuyu bitirmeden deneme sayısını artırma. Her konudan sonra 30–40 soru çöz, haftada bir AYT denemesine gir ve yanlışlarını konu konu ayır.',
      kim: 'Konu sırasıyla ilerle. Hesaplamalı konularda her gün 15–20 soru çöz; formülü ezberlemek yerine birimiyle birlikte yaz.',
      biy: 'Biyoloji çoğunlukla bilgiyi sorar. Konu bitince kısa özet çıkar, 20–30 soru çöz ve özeti haftada bir tekrar et.'
    }
  };
  const BUYUK = s => String(s || '').toLocaleLowerCase('tr').split(' ').map(w => ['ve', 'ile', 'de', 'da'].includes(w) ? w : w.split('-').map(p => p.replace(/^([("'\-]*)(\p{L})/u, (m, a, b) => a + b.toLocaleUpperCase('tr'))).join('-')).join(' ');
  function fizikIsleri(tur) {
    const uygun = k => (st.profil ? kapsamda(k) : k.s !== 20) && (tur === 'tyt' ? k.s === 20 || k.s <= 10 : k.s >= 11 && k.s !== 20);
    const L = TUM.filter(uygun), zor = L.filter(k => st.zor[k.id]), kalan = L.filter(k => !st.zor[k.id] && bas(k.id) < 3);
    const sec = zor.concat(kalan).slice(0, 3);
    if (!sec.length) return `<p>Fizik konuların hazır görünüyor. Netin hâlâ hedefin altındaysa bitirdiğin konuların süreli testlerini yeniden çöz ve yeni soru tipine geç: <a class="tk-koc-link" href="2028-soru-kocu.html" data-bfy-event="takip_koc">2028 Soru Koçu</a>.</p>`;
    return `<p>Takibine göre fizikte netin en hızlı şu konulardan artar:</p><ul class="tk-hedef-konu">${sec.map(k => { const l = st.zor[k.id] && bas(k.id) >= 3 ? testLink(k) : sonraki(k), kq = kocSoru(k); return `<li><span><b>${esc(k.ad)}</b><small>${st.zor[k.id] ? 'Zorlandığın konu' : sinifAd(k.s) + ' · ' + (bas(k.id) ? ['', 'notu bitti', 'soruları bitti'][bas(k.id)] : 'başlanmadı')}</small></span><span class="tk-zor-btn"><a href="${l.href}" target="_blank" rel="noopener" data-bfy-event="takip_kaynak">${l.ad}</a>${kq ? `<a class="tk-koc-link" href="${kq.href}" data-bfy-event="takip_koc">2028 tipi soru</a>` : ''}</span></li>`; }).join('')}</ul>`;
  }
  function hedefHtml(T, L) {
    const h = st.h;
    if (hedefForm) return hedefFormHtml();
    if (!h) return `<div class="tk-hedef bos"><div><small class="tk-ust koyu">HEDEFİN</small><h3>Hangi bölümü istiyorsun?</h3>
        <p>Bölümü seç; o bölüme geçen yıl yerleşen son öğrencinin netleriyle seninkileri ders ders karşılaştıralım, hangi dersi ne kadar artırman gerektiğini çıkaralım.</p></div>
        <div class="tk-hedef-btn"><button type="button" class="tk-ana" id="tk-hedef-sec">Hedef bölüm seç</button><button type="button" class="tk-link" id="tk-hedef-elle">Netleri kendim yazacağım</button></div></div>`;
    const tur = netTur, hed = tur === 'tyt' ? h.tyt : h.ayt;
    let s = `<div class="tk-hedef"><div class="tk-hedef-ust"><div><small class="tk-ust koyu">HEDEFİN${h.pt ? ' · ' + esc(TUR_AD[h.pt] || h.pt) : ''}</small><h3>${esc(h.ad || 'Kendi hedefin')}</h3>${h.uni ? `<p class="tk-hedef-uni">${esc(BUYUK(h.uni))}</p>` : ''}</div>
      <div class="tk-hedef-btn"><button type="button" class="tk-ana kucuk ikincil" id="tk-hedef-sec">Değiştir</button><button type="button" class="tk-link" id="tk-hedef-duzelt">Netleri düzelt</button></div></div>`;
    if (!hed) {
      const d = h.diger || [];
      s += `<p class="tk-hedef-not">Bu bölüm AYT’de ${d.length ? d.map(x => esc(x[0]) + ' ' + tr1(x[1])).join(' · ') + ' neti' : 'sayısal dışı testler'} istiyor. Bu takip AYT’de yalnızca sayısal netleri tutar; buradan TYT hedefini izle.</p></div>`;
      return s;
    }
    const D = T.d.map(d => { const o = sonOrt(L, d[0]); return { f: d[0], ad: d[1], maks: d[2], hedef: hed[d[0]], o }; }).filter(x => x.hedef !== undefined && x.hedef !== null);
    if (tur === 'tyt' && h.tyt.fen != null) { const o = sonOrt(L, 'fiz'); D.push({ f: 'fiz', ad: 'Fen içinde fizik', maks: 7, hedef: ceyrek(Math.min(7, h.tyt.fen * 7 / 20)), o, yaklasik: true }); }
    D.forEach(x => { x.fark = x.o ? x.hedef - x.o.v : null; });
    const ana = D.filter(x => x.f !== 'fiz' || tur === 'ayt'), girildi = ana.some(x => x.o);
    const acik = ana.reduce((a, x) => a + (x.fark > 0 ? x.fark : 0), 0);
    const oncelik = ana.filter(x => x.fark > .25).sort((a, b) => b.fark - a.fark).slice(0, 2).map(x => x.f);
    const yil = st.profil ? sinavYili(st.profil.sinif) : 2028, W = kalanHafta(yil), ay = Math.max(1, W / 4.35);
    if (!girildi) s += `<p class="tk-hedef-ozet">İlk denemenin ${T.ad} netlerini yukarıdan ekle; hedefle aranı ders ders çıkaralım.</p>`;
    else if (acik <= .25) s += `<p class="tk-hedef-ozet iyi">Son denemelerinde ${T.ad} netlerin bu hedefin üstünde. Şimdiki işin, bu seviyeyi her denemede tutturmak.</p>`;
    else s += `<p class="tk-hedef-ozet">${T.ad}’de hedefe <b>${tr1(ceyrek(acik))} net</b> açığın var. Sınava yaklaşık ${W} hafta var: ayda ortalama <b>${tr1(Math.max(.25, ceyrek(acik / ay)))} net</b> artış seni hedefe götürür.</p>`;
    s += `<div class="tk-hedef-satirlar">${D.map(x => {
      const yuzde = v => Math.max(0, Math.min(100, v / x.maks * 100)).toFixed(1);
      const durum = !x.o ? '<span class="tk-fark">Net yok</span>' : x.fark <= .25 ? '<span class="tk-fark iyi">Hedefte ✓</span>' : `<span class="tk-fark">+${tr1(ceyrek(x.fark))} net</span>`;
      return `<div class="tk-hedef-satir${oncelik.includes(x.f) ? ' oncelik' : ''}${x.f === 'fiz' && tur === 'tyt' ? ' alt' : ''}">
        <div class="tk-hedef-ad"><b>${esc(x.ad)}</b>${oncelik.includes(x.f) ? '<i>Öncelik</i>' : ''}${x.o && dusuyor(x.o.d) ? '<em>Son 3 denemede düşüyor</em>' : ''}</div>
        <div class="tk-hedef-cubuk" role="img" aria-label="${esc(x.ad)}: şu an ${x.o ? tr1(ceyrek(x.o.v)) : 'yok'}, hedef ${tr1(x.hedef)}"><span style="width:${x.o ? yuzde(x.o.v) : 0}%"></span><b style="left:${yuzde(x.hedef)}%"></b></div>
        <div class="tk-hedef-sayi"><span>${x.o ? tr1(ceyrek(x.o.v)) : '–'} → ${x.yaklasik ? '≈' : ''}${tr1(x.hedef)}</span>${durum}</div>
      </div>`;
    }).join('')}</div>`;
    // Ne yapmalı: açığı büyükten küçüğe en çok 3 ders. Fizik her zaman somut konu listesiyle gelir (TYT'de fen maddesinin içinde).
    const fzS = D.find(x => x.f === 'fiz'), fzAcik = fzS && fzS.fark > .25;
    let sira = ana.filter(x => x.fark > .25).sort((a, b) => b.fark - a.fark).slice(0, 3);
    if (tur === 'tyt' && fzAcik && !sira.some(x => x.f === 'fen')) sira = sira.slice(0, 2).concat(ana.filter(x => x.f === 'fen'));
    if (tur === 'ayt' && fzAcik && !sira.some(x => x.f === 'fiz')) sira = sira.slice(0, 2).concat([fzS]);
    if (girildi && sira.length) {
      s += `<div class="tk-hedef-oneri"><h4>Ne yapmalısın?</h4><ol>${sira.map(x => {
        if (x.f === 'fiz') return `<li class="fizik"><b>Fizik: +${tr1(ceyrek(x.fark))} net</b>${fizikIsleri('ayt')}</li>`;
        const fz = tur === 'tyt' && x.f === 'fen' ? (fzS && !fzS.o ? '<p class="tk-ipucu">Net eklerken “Fen içinde fizik” kutusunu da doldurursan fiziği ayrıca izleriz.</p>' : fzAcik ? `<div class="fizik"><b>Fen içinde fizik: +${tr1(ceyrek(fzS.fark))} net</b>${fizikIsleri('tyt')}</div>` : '') : '';
        return `<li><b>${esc(x.ad)}${x.fark > .25 ? ': +' + tr1(ceyrek(x.fark)) + ' net' : ''}</b><p>${ONERI[tur][x.f] || ''}</p>${fz}</li>`;
      }).join('')}</ol></div>`;
    }
    s += `<p class="tk-ipucu">${h.k ? `Hedef netler, ${h.yil || 2025} yerleştirmesinde bu programa yerleşen son adaya ait (kaynak: <a href="https://yokatlas.yok.gov.tr/detay/${+h.k}" target="_blank" rel="noopener">YÖK Atlas</a>). ` : ''}${tur === 'tyt' && h.tyt.fen != null ? 'Fizik hedefi, fen hedefinin fiziğe düşen payıdır (yaklaşık). ' : ''}“Şu an” son ${ORT_SAYI} denemenin ortalamasıdır. Yerleşmede OBP de etkilidir; 2028’de soru sayıları değişebilir, hedefi yol haritası olarak kullan.</p></div>`;
    return s;
  }
  function hedefFormHtml() {
    const h = st.h || { tyt: {}, ayt: null }, ayt = !st.profil || st.profil.ayt;
    const kutu = (tur, d, v) => `<label>${d[1]} <small>/ ${d[2]}</small><input type="number" name="${tur}_${d[0]}" inputmode="decimal" step="0.25" min="0" max="${d[2]}" value="${v == null ? '' : v}" placeholder="hedef"></label>`;
    return `<form class="tk-hedef tk-net-form tk-hedef-form" id="tk-hedef-form"><div class="genis-tam"><small class="tk-ust koyu">HEDEF NETLERİN</small><h3>${esc(h.ad || 'Kendi hedefin')}</h3></div>
      <label class="genis">Hedefin adı (isteğe bağlı)<input type="text" name="ad" maxlength="60" value="${esc(h.ad || '')}" placeholder="Örn. Tıp, Bilgisayar Mühendisliği"></label>
      <p class="genis-tam tk-ust koyu">TYT</p>${DERS.tyt.d.map(d => kutu('tyt', d, h.tyt[d[0]])).join('')}
      ${ayt ? `<p class="genis-tam tk-ust koyu">AYT (sayısal)</p>${DERS.ayt.d.map(d => kutu('ayt', d, h.ayt ? h.ayt[d[0]] : null)).join('')}` : ''}
      <div class="genis-tam tk-hedef-btn"><button type="submit" class="tk-ana">Hedefi kaydet</button><button type="button" class="tk-vazgec" id="tk-hedef-vazgec">Vazgeç</button>${st.h ? '<button type="button" class="tk-link" id="tk-hedef-sil">Hedefi kaldır</button>' : ''}</div></form>`;
  }

  /* hedef bölüm seçici: veri ilk açılışta yüklenir */
  let HV = null, hvYuk = null, hvAra = '', hvTur = '';
  const norm = s => String(s || '').toLocaleLowerCase('tr').replace(/\u0307/g, '').replace(/[ıî]/g, 'i').replace(/ğ/g, 'g').replace(/[üû]/g, 'u').replace(/ş/g, 's').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/â/g, 'a').replace(/[^a-z0-9 ]+/g, ' ');
  const KISA = { odtu: 'orta dogu teknik', itu: 'istanbul teknik', ytu: 'yildiz teknik', ktu: 'karadeniz teknik', gtu: 'gebze teknik', iyte: 'izmir yuksek teknoloji', deu: 'dokuz eylul', boun: 'bogazici', sau: 'sakarya universitesi', subu: 'sakarya uygulamali', ktun: 'konya teknik', estu: 'eskisehir teknik', iuc: 'cerrahpasa', muh: 'muhendisligi', muhendislik: 'muhendisligi' };
  const hvYukle = () => hvYuk || (hvYuk = fetch(HEDEF_VERI).then(r => { if (!r.ok) throw 0; return r.json(); }).then(d => { d.ix = d.r.map(r => norm(d.u[r[1]] + ' ' + d.p[r[2]])); HV = d; }).catch(e => { hvYuk = null; throw e; }));
  function hedefAc() {
    let m = $('tk-hedef-modal');
    if (!m) { m = document.createElement('div'); m.id = 'tk-hedef-modal'; m.className = 'tk-modal'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'tk-hedef-bas'); (document.getElementById('main') || document.body).appendChild(m);
      m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-kapat]')) hedefKapat(); const b = e.target.closest('[data-hedefsec]'); if (b) hedefSec(+b.dataset.hedefsec); const t = e.target.closest('[data-hvtur]'); if (t) { hvTur = t.dataset.hvtur; hvCiz(); } });
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && !m.hidden) hedefKapat(); }); }
    m.hidden = false; document.body.classList.add('tk-modal-acik');
    if (!hvTur && st.profil) hvTur = st.profil.ayt ? 'SAY' : '';
    m.innerHTML = `<div class="tk-modal-kutu genis"><button type="button" class="tk-modal-x" data-kapat aria-label="Kapat">✕</button>
      <small class="tk-ust koyu">HEDEF BÖLÜM</small><h2 id="tk-hedef-bas">Hangi bölümü istiyorsun?</h2>
      <input class="tk-hv-ara" id="tk-hv-ara" type="search" autocomplete="off" placeholder="Bölüm ya da üniversite yaz: tıp hacettepe, bilgisayar odtü…" aria-label="Bölüm ya da üniversite ara" value="${esc(hvAra)}">
      <div class="tk-hv-tur" role="group" aria-label="Puan türü">${[['', 'Hepsi'], ['SAY', 'Sayısal'], ['EA', 'Eşit ağırlık'], ['SÖZ', 'Sözel'], ['DİL', 'Dil'], ['TYT', 'Önlisans']].map(t => `<button type="button" data-hvtur="${t[0]}" aria-pressed="${hvTur === t[0]}">${t[1]}</button>`).join('')}</div>
      <div class="tk-hv-sonuc" id="tk-hv-sonuc" aria-live="polite"><p class="tk-ipucu">Bölümler yükleniyor…</p></div>
      <p class="tk-ipucu">Netler YÖK Atlas’tan: <span id="tk-hv-yil">son</span> yerleştirmede programa yerleşen son adayın netleri. Burslu, indirimli ve ücretli kontenjanlar ayrı listelenir.</p></div>`;
    const g = $('tk-hv-ara'); g.oninput = () => { hvAra = g.value; hvCiz(); }; g.focus({ preventScroll: true });
    hvYukle().then(hvCiz, () => { const k = $('tk-hv-sonuc'); if (k) k.innerHTML = '<p class="tk-ipucu">Bölüm listesi yüklenemedi. İnternet bağlantını kontrol edip yeniden dene.</p>'; });
  }
  const HV_EN_COK = 40;
  function hvCiz() {
    const k = $('tk-hv-sonuc'), m = $('tk-hedef-modal'); if (!k || !HV) return;
    m.querySelectorAll('[data-hvtur]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.hvtur === hvTur)));
    const yil = $('tk-hv-yil'); if (yil) yil.textContent = HV.yil;
    const parca = norm(hvAra).split(/\s+/).filter(Boolean).map(w => KISA[w] || w).join(' ').split(' ').filter(Boolean);
    if (!parca.length) { k.innerHTML = `<p class="tk-ipucu">Bölümün ya da üniversitenin adından birkaç harf yaz. ${HV.r.length.toLocaleString('tr-TR')} program arasından arar; sonuçlar taban puanı yüksekten düşüğe sıralanır.</p>`; return; }
    const ti = hvTur ? HV.t.indexOf(hvTur) : -1, bul = [];
    for (let i = 0; i < HV.r.length && bul.length < HV_EN_COK + 1; i++) { if (ti >= 0 && HV.r[i][3] !== ti) continue; const s = HV.ix[i]; if (parca.every(w => s.includes(w))) bul.push(i); }
    if (!bul.length) { k.innerHTML = '<p class="tk-ipucu">Bu aramayla program bulunamadı. Daha kısa yaz ya da puan türünü “Hepsi” yap.</p>'; return; }
    const q = v => tr1(v / 4);
    k.innerHTML = `<ul>${bul.slice(0, HV_EN_COK).map(i => {
      const r = HV.r[i], pt = HV.t[r[3]], a = r.slice(8);
      return `<li><button type="button" data-hedefsec="${i}"><span class="tk-hv-ad"><b>${esc(HV.p[r[2]])}</b><small>${esc(BUYUK(HV.u[r[1]]))} · ${esc(TUR_AD[pt])}</small></span>
        <span class="tk-hv-net">TYT: Tr ${q(r[4])} · Sos ${q(r[5])} · Mat ${q(r[6])} · Fen ${q(r[7])}${AYT_AD[pt] ? `<br>${pt === 'DİL' ? 'YDT' : 'AYT'}: ${AYT_AD[pt].map((n, j) => n + ' ' + q(a[j])).join(' · ')}` : ''}</span></button></li>`;
    }).join('')}</ul>${bul.length > HV_EN_COK ? '<p class="tk-ipucu">Daha fazla sonuç var; aramayı daralt (örneğin üniversitenin adını ekle).</p>' : ''}`;
  }
  function hedefKapat() { const m = $('tk-hedef-modal'); if (m) m.hidden = true; document.body.classList.remove('tk-modal-acik'); }
  function hedefSec(i) {
    const r = HV.r[i], pt = HV.t[r[3]], q = v => v / 4, a = r.slice(8);
    st.h = { k: r[0], ad: HV.p[r[2]], uni: HV.u[r[1]], pt, yil: HV.yil, tyt: { tr: q(r[4]), sos: q(r[5]), mat: q(r[6]), fen: q(r[7]) }, ayt: pt === 'SAY' ? { mat: q(a[0]), fiz: q(a[1]), kim: q(a[2]), biy: q(a[3]) } : null, diger: pt !== 'SAY' && AYT_AD[pt] ? AYT_AD[pt].map((n, j) => [n, q(a[j])]) : null };
    hedefForm = false; kaydet(); hedefKapat(); cizNet(); izle('takip_hedef');
    const n = $('tk-net'); if (n) n.querySelector('.tk-hedef').scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: 'nearest' });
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
    const sonNet = st.net.slice().sort((a, b) => a.t < b.t ? 1 : a.t > b.t ? -1 : 0)[0];
    $('tk-net-ozet').textContent = [sonNet ? 'Son ' + DERS[sonNet.tur].ad + ': ' + tr1(netToplam(sonNet)) + ' net' : '', st.h ? 'Hedef: ' + (st.h.ad || 'kendi hedefin') : ''].filter(Boolean).join(' · ') || 'Netini yaz, hedef bölümüne ne kaldığını gör';
    let h = `<section class="tk-net" aria-labelledby="tk-net-bas">
      <div class="tk-net-ust"><div><h2 id="tk-net-bas">Her denemeden sonra netini yaz, hedefine ne kaldığını gör.</h2></div>
        <div class="tk-net-sag">${turler.length > 1 ? `<div class="tk-net-tur" role="group" aria-label="Sınav türü">${turler.map(t => `<button type="button" data-nettur="${t}" aria-pressed="${t === netTur}">${DERS[t].ad}</button>`).join('')}</div>` : ''}<button type="button" class="tk-ana kucuk" id="tk-net-ekle">${netForm ? 'Vazgeç' : 'Net ekle'}</button></div></div>`;
    if (netForm) h += `<form class="tk-net-form" id="tk-net-form">
        <label>Tarih<input type="date" name="t" value="${bugun}" max="${bugun}" required></label>
        <label class="genis">Deneme adı (isteğe bağlı)<input type="text" name="ad" maxlength="40" placeholder="Örn. Okul denemesi 3"></label>
        ${T.d.concat(T.fiz ? [T.fiz] : []).map(d => `<label>${d[1]} <small>/ ${d[2]}</small><input type="number" name="${d[0]}" inputmode="decimal" step="0.25" min="${-d[2] / 4}" max="${d[2]}" ${d === T.fiz ? '' : 'required'} placeholder="net"></label>`).join('')}
        <button type="submit" class="tk-ana">Kaydet</button>
      </form>`;
    h += `<div class="tk-net-kartlar">${kart(T.ad + ' toplam net', L.map(netToplam), '#173f36', T.d.reduce((a, d) => a + d[2], 0))}${kart(netTur === 'tyt' ? 'TYT fizik neti' : 'AYT fizik neti', fz, '#b9782a', netTur === 'tyt' ? 7 : 14)}</div>`;
    h += hedefHtml(T, L);
    if (L.length) h += `<div class="tk-net-liste"><table><thead><tr><th>Tarih</th>${T.d.map(d => `<th>${d[1]}</th>`).join('')}${T.fiz ? '<th>Fizik</th>' : ''}<th>Toplam</th><th aria-label="Sil"></th></tr></thead><tbody>${L.slice().reverse().slice(0, 6).map(e => `<tr><td>${e.t.slice(8, 10)}.${e.t.slice(5, 7)}.${e.t.slice(0, 4)}${e.ad ? `<small>${esc(e.ad)}</small>` : ''}</td>${T.d.map(d => `<td>${tr1(+e.n[d[0]] || 0)}</td>`).join('')}${T.fiz ? `<td>${netFizik(e) === null ? '–' : tr1(netFizik(e))}</td>` : ''}<td><b>${tr1(netToplam(e))}</b></td><td><button type="button" data-netsil="${e.id}" aria-label="Bu denemeyi sil">✕</button></td></tr>`).join('')}</tbody></table></div>`;
    h += `<p class="tk-ipucu">Soru sayıları bugünkü YKS’ye göre. 2028 kılavuzu yayımlanınca güncellenir. Netlerin yalnızca bu tarayıcıda saklanır.</p></section>`;
    el.innerHTML = h;
  }

  function ciz() { cizDurum(); cizHafta(); cizZor(); cizNet(); cizListe(); $('tk-hero').classList.toggle('planli', !!st.profil && !duzenle); }
  // Listede işaretlenince üstteki kutular büyüyüp küçülebilir: dokunulan düğme ekranda yerinde kalır, odak kaybolmaz.
  function cizSabit(sec) { const e = document.querySelector(sec), y = e ? e.getBoundingClientRect().top : 0; ciz(); const s = document.querySelector(sec); if (e && s) { window.scrollBy({ top: s.getBoundingClientRect().top - y, behavior: 'instant' }); s.focus({ preventScroll: true }); } }
  document.addEventListener('toggle', e => { const d = e.target; if (!d.dataset || !d.dataset.unite || !d.isConnected || aktifDurum !== 'all' || baski) return; if (d.open) acik.add(d.dataset.unite); else acik.delete(d.dataset.unite); }, true);
  // Yazdırırken üniteler açık basılır
  window.addEventListener('beforeprint', () => { baski = true; cizListe(); });
  window.addEventListener('afterprint', () => { baski = false; cizListe(); });

  /* ---------- olaylar ---------- */
  document.addEventListener('submit', e => {
    if (e.target.id !== 'tk-kur' && e.target.id !== 'tk-net-form' && e.target.id !== 'tk-hedef-form') return;
    e.preventDefault();
    const f = new FormData(e.target);
    if (e.target.id === 'tk-hedef-form') {
      const oku = (tur, d) => { const v = String(f.get(tur + '_' + d[0]) || '').replace(',', '.'); return v !== '' && isFinite(+v) ? ceyrek(Math.max(0, Math.min(d[2], +v))) : undefined; };
      const tyt = {}, ayt = {}; DERS.tyt.d.forEach(d => { const v = oku('tyt', d); if (v !== undefined) tyt[d[0]] = v; }); DERS.ayt.d.forEach(d => { const v = oku('ayt', d); if (v !== undefined) ayt[d[0]] = v; });
      const once = st.h || {}, ad = String(f.get('ad') || '').trim().slice(0, 60), ayni = ad === (once.ad || '');
      if (!Object.keys(tyt).length && !Object.keys(ayt).length) { st.h = null; }
      else st.h = { k: ayni ? once.k || 0 : 0, ad: ad || 'Kendi hedefin', uni: ayni ? once.uni || '' : '', pt: ayni ? once.pt || '' : '', yil: once.yil, tyt, ayt: Object.keys(ayt).length ? ayt : null, diger: ayni ? once.diger || null : null };
      hedefForm = false; kaydet(); cizNet(); izle('takip_hedef'); return;
    }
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
    st.hafta = null; duzenle = false; kaydet(); ciz(); izle('takip_plan');
    const hf = $('tk-hafta'); if (hf && hf.firstElementChild && window.innerWidth < 960) hf.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  });
  document.addEventListener('click', e => {
    const t = e.target.closest('button,a'); if (!t) return;
    if (t.dataset.bas) { const id = t.dataset.bas, n = +t.dataset.n; basAyarla(id, bas(id) === n ? n - 1 : n); kaydet(); cizSabit(`[data-bas="${id}"][data-n="${n}"]`); return; }
    if (t.dataset.ileri) { const id = t.dataset.ileri; basAyarla(id, bas(id) + 1); kaydet(); ciz(); const o = document.querySelector(`[data-ileri="${id}"]`) || $('tk-hafta-bas'); if (o) o.focus({ preventScroll: true }); return; }
    if (t.dataset.tekrar) { const id = t.dataset.tekrar; st.r[id] = Math.min(3, (st.r[id] || 0) + 1); if (t.dataset.zorlandim) st.zor[id] = 1; isSay(1); kaydet(); ciz(); izle('takip_tekrar'); return; }
    if (t.id === 'tk-yedek') { yedekAc(); return; }
    if (t.dataset.zor) { const id = t.dataset.zor; if (st.zor[id]) delete st.zor[id]; else st.zor[id] = 1; kaydet(); cizSabit(`#tk-root [data-zor="${id}"]`); return; }
    if (t.dataset.status) { aktifDurum = t.dataset.status; document.querySelectorAll('.tk-filter').forEach(x => { x.classList.toggle('is-active', x === t); x.setAttribute('aria-pressed', String(x === t)); }); cizListe(); return; }
    if (t.dataset.nettur) { netTur = t.dataset.nettur; netForm = false; cizNet(); return; }
    if (t.id === 'tk-net-ekle') { netForm = !netForm; cizNet(); if (netForm) { const i = document.querySelector('#tk-net-form input[type=number]'); if (i) i.focus({ preventScroll: true }); } return; }
    if (t.id === 'tk-hedef-sec') { hedefForm = false; hedefAc(); return; }
    if (t.id === 'tk-hedef-elle' || t.id === 'tk-hedef-duzelt') { hedefForm = true; cizNet(); const i = document.querySelector('#tk-hedef-form input[type=number]'); if (i) i.focus({ preventScroll: true }); return; }
    if (t.id === 'tk-hedef-vazgec') { hedefForm = false; cizNet(); return; }
    if (t.id === 'tk-hedef-sil') { st.h = null; hedefForm = false; kaydet(); cizNet(); return; }
    if (t.dataset.netsil) { st.net = st.net.filter(x => x.id !== t.dataset.netsil); kaydet(); cizNet(); return; }
    if (t.id === 'tk-duzenle') { duzenle = true; ciz(); return; }
    if (t.id === 'tk-vazgec') { duzenle = false; ciz(); return; }
    if (t.id === 'tk-print') { window.print(); return; }
    if (t.id === 'tk-sonraki') { const h = {}; st.hafta.ids.forEach(id => { h[id] = 1; }); st.hafta.ids = st.hafta.ids.concat(siradakiler(st.profil.hiz, h)); kaydet(); ciz(); return; }
    if (t.id === 'tk-reset') {
      if (!t.dataset.onay) { t.dataset.onay = '1'; t.textContent = 'Emin misin? Tekrar dokun'; return; }
      st = { profil: null, b: {}, zor: {}, hafta: null, net: st.net, t: {}, r: {}, h: st.h, s: {} }; YAPILAN.clear(); acik.clear(); kaydet(); ciz();
    }
  });

  /* ---------- yedek paneli ---------- */
  let qrYuk = null;
  const qrHazir = () => qrYuk || (qrYuk = new Promise((ok, no) => { if (window.qrcode) return ok(); const sc = document.createElement('script'); sc.src = 'bfy-qrcode.js?v=1'; sc.onload = ok; sc.onerror = () => { qrYuk = null; no(); }; document.head.appendChild(sc); }));
  function yedekAc(gelen) {
    let m = $('tk-yedek-modal');
    if (!m) { m = document.createElement('div'); m.id = 'tk-yedek-modal'; m.className = 'tk-modal'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'tk-yedek-bas'); (document.getElementById('main') || document.body).appendChild(m);
      m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-kapat]')) yedekKapat(); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && !m.hidden) yedekKapat(); }); }
    m.hidden = false; document.body.classList.add('tk-modal-acik');
    if (gelen) return yedekOnay(m, gelen);
    const kod = yedekYaz(), link = location.origin + location.pathname + '#yedek=' + kod, ozet = yedekOzet(st);
    m.innerHTML = `<div class="tk-modal-kutu"><button type="button" class="tk-modal-x" data-kapat aria-label="Kapat">✕</button>
      <small class="tk-ust koyu">KAYDINI TAŞI</small><h2 id="tk-yedek-bas">Başka cihazda devam et</h2>
      ${kayitVar() ? `<p>Bu bağlantıyı diğer cihazında aç: planın, işaretlerin ve deneme netlerin oraya taşınır. Bağlantıda adın ya da kişisel bilgin yok. <b>${esc(ozet)}</b></p>
      <div class="tk-yedek-ust"><div class="tk-qr" id="tk-qr" aria-label="Yedek bağlantısının QR kodu"></div>
        <div class="tk-yedek-sag"><p class="tk-ipucu">Telefonla taşımak için kamerayla QR’ı okut ya da bağlantıyı kendine gönder.</p>
          <input class="tk-yedek-link" id="tk-yedek-link" readonly value="${esc(link)}" aria-label="Yedek bağlantısı">
          <div class="tk-yedek-btn"><button type="button" class="tk-ana kucuk" id="tk-kopyala">Bağlantıyı kopyala</button>${navigator.share ? '<button type="button" class="tk-ana kucuk ikincil" id="tk-paylas">Paylaş</button>' : ''}</div>
          <p class="tk-ipucu" id="tk-yedek-durum" role="status"></p></div></div>
      <p class="tk-ipucu">Bağlantı o anki kaydının kopyasıdır. Bu cihazda ilerledikçe yeniden al.</p>` : '<p>Bu cihazda henüz kayıt yok. Önce planını kur ya da başka cihazından aldığın bağlantıyı aşağıya yapıştır.</p>'}
      <form class="tk-yedek-yukle" id="tk-yedek-form"><label for="tk-yedek-giris"><b>Başka cihazdan bağlantı aldıysan</b> buraya yapıştır:</label>
        <div><input id="tk-yedek-giris" autocomplete="off" spellcheck="false" placeholder="https://benfizikyapamiyorum.com/yks-2028-takip.html#yedek=…"><button type="submit" class="tk-ana kucuk">Yükle</button></div>
        <p class="tk-ipucu" id="tk-yedek-hata" role="alert"></p></form></div>`;
    if (kayitVar()) {
      izle('takip_yedek');
      if (link.length <= 1400) qrHazir().then(() => { const q = window.qrcode(0, 'L'); q.addData(link); q.make(); const k = $('tk-qr'); if (k) k.innerHTML = q.createSvgTag({ cellSize: 3, margin: 2, scalable: true }); }).catch(() => { const k = $('tk-qr'); if (k) k.hidden = true; });
      else $('tk-qr').hidden = true;
      $('tk-kopyala').onclick = () => { const i = $('tk-yedek-link'), d = $('tk-yedek-durum'); const bitti = () => { d.textContent = 'Kopyalandı. Diğer cihazında aç.'; }; (navigator.clipboard ? navigator.clipboard.writeText(link) : Promise.reject()).then(bitti, () => { i.select(); try { document.execCommand('copy'); bitti(); } catch (x) { d.textContent = 'Bağlantıyı seçip kopyala.'; } }); };
      if ($('tk-paylas')) $('tk-paylas').onclick = () => navigator.share({ title: 'YKS 2028 Fizik Takip', text: 'Takip kaydımı bu cihazda açmak için:', url: link }).catch(() => { });
    }
    $('tk-yedek-form').onsubmit = e => { e.preventDefault(); const v = $('tk-yedek-giris').value.trim(); if (!v) return; try { yedekOnay(m, yedekOku(v)); } catch (x) { $('tk-yedek-hata').textContent = 'Bu bağlantı okunamadı. Bağlantının tamamını kopyaladığından emin ol.'; } };
    const ilk = m.querySelector(kayitVar() ? '#tk-kopyala' : '#tk-yedek-giris'); if (ilk) ilk.focus({ preventScroll: true });
  }
  function yedekOnay(m, y) {
    m.innerHTML = `<div class="tk-modal-kutu"><button type="button" class="tk-modal-x" data-kapat aria-label="Kapat">✕</button>
      <small class="tk-ust koyu">YEDEKTEN YÜKLE</small><h2 id="tk-yedek-bas">Bu kayıt yüklensin mi?</h2>
      <p class="tk-yedek-ozet"><b>Gelen kayıt:</b> ${esc(yedekOzet(y))}</p>
      ${kayitVar() ? `<p class="tk-uyari">Bu cihazda da bir kayıt var (${esc(yedekOzet(st))}). Yüklersen <b>bu cihazdaki kaydın yerini alır.</b></p>` : ''}
      <div class="tk-yedek-btn"><button type="button" class="tk-ana" id="tk-yukle-onay">Yükle</button><button type="button" class="tk-vazgec" data-kapat>Vazgeç</button></div></div>`;
    $('tk-yukle-onay').onclick = () => { st = y; YAPILAN.clear(); acik.clear(); kaydet(); duzenle = false; ciz(); izle('takip_yukle'); yedekKapat();
      const d = $('tk-durum'); if (d) { const n = document.createElement('p'); n.className = 'tk-tempo'; n.dataset.durum = 'iyi'; n.textContent = 'Kaydın bu cihaza taşındı.'; d.prepend(n); setTimeout(() => n.remove(), 6000); } };
    $('tk-yukle-onay').focus({ preventScroll: true });
  }
  function yedekKapat() { const m = $('tk-yedek-modal'); if (m) m.hidden = true; document.body.classList.remove('tk-modal-acik'); }

  ciz();
  // Bağlantıyla gelen yedek: #yedek=… (adres çubuğundan hemen silinir; kod geçmişte kalmasın)
  if (/^#yedek=/.test(location.hash)) {
    const h = location.hash; try { history.replaceState(null, '', location.pathname + location.search); } catch (x) { }
    try { yedekAc(yedekOku(h)); } catch (x) { yedekAc(); const e = $('tk-yedek-hata'); if (e) e.textContent = 'Açtığın yedek bağlantısı okunamadı. Bağlantının tamamını kopyaladığından emin ol.'; }
  }
  // Haftalık notlar: notlar/arsiv.json içindeki "konu" alanı notu takipteki konuya bağlar.
  fetch('notlar/arsiv.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : null).then(d => {
    if (!d || !Array.isArray(d.notlar)) return;
    d.notlar.forEach(n => (n.konu || []).forEach(id => { if (KONU[id]) (NOTLAR[id] = NOTLAR[id] || []).push({ slug: n.slug, baslik: n.baslik }); }));
    Object.keys(TYT_ES).forEach(t => { const L = [].concat(...TYT_ES[t].map(id => NOTLAR[id] || [])); if (L.length) NOTLAR[t] = L; });
    ciz();
  }).catch(() => { });
})();
