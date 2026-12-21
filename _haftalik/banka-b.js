// Senaryo Dosyası'ndaki "2. Prova" (B kâğıdı) soru bankası.
// A kâğıdındaki (senaryo.js YENI + banka-ek.js + sitedeki 4 soru) hiçbir soruyu tekrar etmez.
// Biçim banka-ek.js ile aynı: { b, p: 2 (hesap) | 1 (bilgi), g, sekil?, s: [[soru, çözüm, ağırlık], ...] }
// Sıra önemlidir: senaryolar soruları bu sırayla tüketir; art arda gelen iki soru farklı tipte olmalı.
const { ok, txt } = require('./lib');
module.exports = ({ kare, grafik, tablo, C }) => {
  const svg = (b, w, h, mm) => `<svg class="sk" viewBox="0 0 ${w} ${h}" style="width:${mm}mm;max-width:100%">${b}</svg>`;
  // Sayı doğrusu: noktalar [[değer, etiket]], birim px
  const dogru = (min, max, adim, px, noktalar, birim) => {
    const L = 40, X = v => L + (v - min) * px, y = 62, W = (max - min) * px + 2 * L;
    let b = ok(L - 22, y, X(max) + 58, y, '#1d2b53', 2, 10);
    for (let v = min; v <= max; v += adim) b += `<line x1="${X(v)}" y1="${y - 6}" x2="${X(v)}" y2="${y + 6}" stroke="#1d2b53" stroke-width="1.6"/>` + txt(X(v), y + 25, (v > 0 ? '+' : '') + v, { size: 14, w: 600, c: '#475569' });
    noktalar.forEach(([v, t, c]) => { b += `<circle cx="${X(v)}" cy="${y}" r="6" fill="${c || C.t}"/>` + txt(X(v), y - 16, t, { size: 18, c: c || C.t }); });
    b += txt(X(max) + 58, y + 25, birim, { size: 13, w: 600, c: '#475569', a: 'end' });
    return svg(b, W + 44, 100, 112);
  };
  const g2 = (o) => grafik(Object.assign({ tmax: 10, dt: 2, sx: 30, width: 92 }, o));
  const ctx = { kare, grafik, g2, tablo, C, svg, ok, txt, dogru };
  const ek = (g) => { try { return require('./banka-b' + g)(ctx); } catch (e) { if (e.code === 'MODULE_NOT_FOUND' && /banka-b\d+/.test(e.message)) return undefined; throw e; } };
  return {
    10: ek(10),
    11: ek(11),
    9: {
      '9.1.2': [
        { b: 'Futbol maçındaki fizik', p: 1, g: 'Bir futbol maçında gözlenen aşağıdaki olayların her birinin fizik biliminin en çok hangi alt dalıyla ilgili olduğunu yazınız.', s: [
          ['Serbest vuruşta topun havada izlediği yol.', '<b>Mekanik.</b> Kuvvet ve hareketi inceler.', 1],
          ['Gece maçında projektörlerin sahayı aydınlatması ve oyuncuların gölgelerinin oluşması.', '<b>Optik.</b> Işığın davranışını inceler.', 1],
          ['Maç görüntüsünün uydu sinyalleriyle evlerdeki televizyonlara ulaşması.', '<b>Elektromanyetizma.</b> Elektrik, manyetizma ve elektromanyetik dalgaları inceler.', 1],
          ['Soğuk havada oyuncuların vücut ısısını korumak için termal içlik giymesi.', '<b>Termodinamik.</b> Isı, sıcaklık ve enerji aktarımını inceler.', 1]] },
        { b: 'Tanımdan alt dala', p: 1, g: 'Aşağıda fizik biliminin dört alt dalının inceleme alanı verilmiştir. Her birinin hangi alt dal olduğunu yazınız.', s: [
          ['Atomun yapısını, elektronların enerji düzeylerini ve atomların birbiriyle etkileşimini inceler.', '<b>Atom fiziği.</b>', 1],
          ['Kristal yapılı katı maddelerin elektriksel, manyetik ve optik özelliklerini inceler.', '<b>Katıhâl fiziği.</b>', 1],
          ['Atom çekirdeğinin yapısını ve kararsız çekirdeklerin yaptığı ışımaları inceler.', '<b>Nükleer fizik.</b>', 1],
          ['Atom altı parçacıkları, bunların etkileşimlerini ve maddenin plazma hâlini inceler.', '<b>Yüksek enerji ve plazma fiziği.</b>', 1]] },
      ],
      '9.1.4': [
        { b: 'Kurumu tanı', p: 1, g: 'Aşağıda bilim ve teknoloji alanında çalışan üç kurum tanıtılmıştır.', s: [
          ['“Türkiye’nin uzay çalışmalarını planlar ve Millî Uzay Programı’nı yürütür.” Bu kurum hangisidir?', '<b>Türkiye Uzay Ajansı (TUA).</b>', 2],
          ['“İsviçre-Fransa sınırındaki dev parçacık hızlandırıcısında maddenin temel yapısını araştırır.” Bu kurum hangisidir?', '<b>CERN</b> (Avrupa Nükleer Araştırma Merkezi).', 2],
          ['“Türkiye’de bilimsel araştırmaları destekler, araştırma enstitüleri ve bilim insanı yetiştirme programları vardır.” Bu kurum hangisidir?', '<b>TÜBİTAK</b> (Türkiye Bilimsel ve Teknolojik Araştırma Kurumu).', 2],
          ['Bu üç kurumda da fizikçiler çalışır. Fizik eğitimi alan birinin bu kurumlarda işe yarayan iki becerisini yazınız.', 'Örnek cevap: <b>ölçme ve veri analizi</b>, <b>matematiksel model kurma</b>. Problem çözme, deney tasarlama ve ekip çalışması da doğru cevaptır.', 2]] },
        { b: 'Rüzgâr türbini şirketindeki fizikçi', p: 1, g: 'Rüzgâr türbini üreten bir şirket, türbin kanatlarının tasarım ekibine fizik eğitimi almış bir uzman arıyor. Ekipte makine mühendisleri ve yazılımcılar da var.', s: [
          ['Fizikçi bu ekipte hangi işleri yapabilir? İki örnek yazınız.', 'Örnek cevap: rüzgârın kanada uyguladığı kuvveti <b>modellemek ve hesaplamak</b>, deneme türbininden alınan <b>ölçümleri analiz etmek</b>.', 3],
          ['Bu iş fizik biliminin en çok hangi alt dalıyla ilgilidir? Türbinin elektrik üreten jeneratörü hangi alt dalın konusudur?', 'Kanat ve hava hareketi <b>mekanik</b>; jeneratörde elektrik üretimi <b>elektromanyetizma</b> konusudur.', 3],
          ['Fizik eğitimi alan biri enerji sektörü dışında hangi alanlarda çalışabilir? İki örnek yazınız.', 'Örnek cevap: <b>sağlık</b> (görüntüleme ve ışın tedavisi cihazları), <b>savunma ve uzay</b>, <b>yazılım ve veri analizi</b>, <b>eğitim</b>, <b>üniversitede araştırma</b>.', 2]] },
      ],
      '9.2.1': [
        { b: 'Yedi temel nicelik', p: 1, g: 'SI birim sisteminde yedi temel nicelik vardır. Aşağıdaki tabloda bazı kutular boş bırakılmıştır.' + tablo(['Temel nicelik', 'SI birimi', 'Sembolü'], [['Uzunluk', 'metre', 'm'], ['Elektrik akımı', '', ''], ['Madde miktarı', '', ''], ['Işık şiddeti', '', ''], ['Sıcaklık', '', '']]), s: [
          ['Tablodaki boş kutuları doldurunuz.', 'Elektrik akımı: <b>amper (A)</b>. Madde miktarı: <b>mol (mol)</b>. Işık şiddeti: <b>kandela (cd)</b>. Sıcaklık: <b>kelvin (K)</b>.', 4],
          ['Tabloda yer almayan iki temel niceliği SI birimleriyle yazınız.', '<b>Kütle: kilogram (kg)</b> ve <b>zaman: saniye (s)</b>.', 2],
          ['Ağırlık temel bir nicelik midir? Birimini yazarak açıklayınız.', '<b>Değildir.</b> Ağırlık bir kuvvettir, birimi newtondur (N = kg · m/s²). Temel niceliklerden türetilir.', 2]] },
        { b: 'Mermer bloğun yoğunluğu', p: 2, g: 'Bir mermer ocağında kesilen dikdörtgenler prizması biçimindeki bloğun kenarları 2 m, 1 m ve 0,5 m’dir. Bloğun kütlesi 2700 kg’dır.', s: [
          ['Bloğun hacmini bulunuz. Hacim hangi temel nicelikten türetilir?', 'V = 2 × 1 × 0,5 = <b>1 m³</b>. Hacim <b>uzunluktan</b> türetilir (uzunluğun küpü).', 3],
          ['Mermerin yoğunluğunu bulunuz.', 'd = m / V = 2700 / 1 = <b>2700 kg/m³</b>.', 3],
          ['Yoğunluk hangi temel niceliklerden türetilmiştir? Sürat için de aynı soruyu cevaplayınız.', 'Yoğunluk <b>kütle ve uzunluktan</b> (kg/m³), sürat <b>uzunluk ve zamandan</b> (m/s) türetilir.', 2]] },
        { b: 'Rapordaki hataları bul', p: 1, g: 'Bir öğrenci deney raporuna aşağıdaki cümleleri yazmıştır. Her cümlenin doğru ya da yanlış olduğunu yazınız. Yanlış olanların doğrusunu yazınız.', s: [
          ['“Kuvvet dinamometreyle doğrudan ölçülebildiği için temel bir niceliktir.”', '<b>Yanlış.</b> Bir niceliğin doğrudan ölçülebilmesi onu temel yapmaz. Kuvvet, kütle, uzunluk ve zamandan türetilir (N = kg · m/s²).', 2],
          ['“Türetilmiş niceliklerin birimleri temel niceliklerin birimleri cinsinden yazılabilir.”', '<b>Doğru.</b> Örneğin sürat m/s, alan m² olarak yazılır.', 2],
          ['“Kütle ile ağırlık aynı niceliktir, ikisi de kilogramla ölçülür.”', '<b>Yanlış.</b> Kütle temel bir niceliktir, birimi kilogramdır. Ağırlık bir kuvvettir, birimi newtondur.', 2],
          ['“Sıcaklığın SI birimi santigrat derecedir (°C).”', '<b>Yanlış.</b> Sıcaklığın SI birimi <b>kelvindir (K)</b>.', 2]] },
      ],
      '9.2.2': [
        { b: 'Nicelik kartları', p: 1, g: 'Altı kartın üzerinde şu nicelikler yazılıdır: <b>enerji, ivme, hacim, ağırlık, zaman, yer değiştirme</b>.', s: [
          ['Kartları skaler ve vektörel olarak iki gruba ayırınız.', 'Skaler: <b>enerji, hacim, zaman</b>. Vektörel: <b>ivme, ağırlık, yer değiştirme</b>.', 3],
          ['Ağırlık neden vektörel bir niceliktir? Yönünü yazınız.', 'Ağırlık bir kuvvettir ve yönü vardır: her zaman <b>yerin merkezine doğrudur</b> (düşey aşağı).', 2],
          ['3 kg ile 4 kg’lık iki kütle bir araya getirilince toplam kütle her zaman 7 kg olur. 3 N ile 4 N’lık iki kuvvetin bileşkesi her zaman 7 N olur mu? Nedenini yazınız.', '<b>Olmaz.</b> Skalerler sayı gibi toplanır. Vektörlerin toplamı yönlere bağlıdır: kuvvetler aynı yönlüyse 7 N, zıt yönlüyse 1 N olur.', 3]] },
        { b: 'Bir vektörü tanıtmak', p: 1, g: 'Bir cisme uygulanan kuvvet “20 N, kuzey” olarak veriliyor ve bir okla gösteriliyor.', s: [
          ['Bir vektörü tam olarak tanıtmak için hangi dört bilgi gerekir?', '<b>Başlangıç (uygulama) noktası, doğrultu, yön ve büyüklük.</b>', 3],
          ['Bu kuvvetin doğrultusunu ve yönünü ayrı ayrı yazınız. Doğrultu ile yön arasındaki fark nedir?', 'Doğrultusu <b>kuzey-güney</b>, yönü <b>kuzey</b>. Bir doğrultuda iki zıt yön vardır, yön bunlardan hangisi olduğunu söyler.', 3],
          ['Çizimde 1 cm’lik ok 5 N’ı gösteriyorsa bu kuvvet kaç cm’lik okla çizilir?', '20 / 5 = <b>4 cm</b>.', 2]] },
      ],
      '9.2.3': [
        { b: 'Halat çekme yarışı', p: 2, g: 'Halat çekme yarışında sol taraftaki üç öğrenci halata 200 N, 250 N ve 150 N büyüklüğünde, sağ taraftaki iki öğrenci 350 N ve 300 N büyüklüğünde kuvvet uyguluyor. Bütün kuvvetler halat doğrultusundadır.', s: [
          ['Her takımın halata uyguladığı toplam kuvveti bulunuz.', 'Sol: 200 + 250 + 150 = <b>600 N</b>. Sağ: 350 + 300 = <b>650 N</b>.', 3],
          ['Halata etki eden bileşke kuvveti büyüklük ve yönüyle bulunuz.', 'Zıt yönlü kuvvetlerde büyükten küçük çıkarılır: 650 − 600 = <b>50 N, sağa</b>.', 4],
          ['Bileşke kuvvetin sıfır olması için sol takıma katılacak dördüncü öğrenci kaç newton kuvvet uygulamalıdır?', '<b>50 N, sola.</b> Böylece iki taraf da 650 N olur.', 3]] },
        { b: 'Eşit vektörü bul', p: 1, g: 'Kareli düzlemde A, B, C ve D vektörleri verilmiştir. Vektörlerin dördü de doğu-batı doğrultusundadır.', sekil: () => kare({ cols: 9, rows: 6, s: 32, olcek: true, width: 80, vecs: [{ x: 1, y: 5, dx: 3, dy: 0, lab: 'A', c: C.m, lp: 'u' }, { x: 5, y: 4, dx: 3, dy: 0, lab: 'B', c: C.y, lp: 'u' }, { x: 4, y: 2, dx: -3, dy: 0, lab: 'C', c: C.t, lp: 'u' }, { x: 2, y: 1, dx: 6, dy: 0, lab: 'D', c: '#7c3aed', lp: 'd' }] }), s: [
          ['Hangi iki vektör birbirine eşittir? İki vektörün eşit olması için başlangıç noktalarının aynı olması gerekir mi?', '<b>A ile B.</b> Büyüklükleri (3 birim) ve yönleri (doğu) aynıdır. Başlangıç noktalarının aynı olması <b>gerekmez</b>.', 3],
          ['C ve D vektörlerini A vektörü cinsinden yazınız.', 'C batıya 3 birimdir: <b>C = −A</b>. D doğuya 6 birimdir: <b>D = 2A</b>.', 3],
          ['A + C + D vektörünü büyüklük ve yönüyle bulunuz.', 'A + C = 0 olduğundan geriye D kalır: <b>6 birim, doğu</b>.', 2]] },
        { b: 'Cetvel üzerindeki karınca', p: 2, g: 'Bir karınca, doğu-batı doğrultusunda duran uzun bir cetvelin üzerinde art arda üç yer değiştirme yapıyor: önce doğuya 8 cm, sonra batıya 5 cm, sonra yine batıya 6 cm. Doğu yönü artı alınıyor.', s: [
          ['Karıncanın toplam yer değiştirmesini büyüklük ve yönüyle bulunuz.', '(+8) + (−5) + (−6) = −3 cm: <b>3 cm, batı</b>.', 4],
          ['Karıncanın aldığı toplam yol kaç santimetredir?', 'Yol yönden bağımsızdır: 8 + 5 + 6 = <b>19 cm</b>.', 3],
          ['Karınca aynı üç yer değiştirmeyi başka bir sırayla yapsaydı toplam yer değiştirme değişir miydi?', '<b>Değişmezdi.</b> Vektörlerin toplamı toplama sırasına bağlı değildir.', 3]] },
        { b: 'Vektörlerde çıkarma', p: 2, g: 'A vektörü doğu yönünde 7 birim, B vektörü doğu yönünde 3 birimdir.', s: [
          ['A − B vektörünü büyüklük ve yönüyle bulunuz. İşlemi “zıt vektörle toplama” olarak yazınız.', 'A − B = A + (−B). −B batıya 3 birimdir: 7 − 3 = <b>4 birim, doğu</b>.', 4],
          ['B − A vektörünü büyüklük ve yönüyle bulunuz.', 'B − A = B + (−A). −A batıya 7 birimdir: <b>4 birim, batı</b>.', 3],
          ['A − B ile B − A vektörleri arasında nasıl bir ilişki vardır?', 'Büyüklükleri eşit, yönleri zıttır: <b>B − A = −(A − B)</b>.', 3]] },
        { b: 'Aynı doğrultuda iki kuvvet', p: 2, g: 'Bir sandığa aynı doğrultuda 12 N ve 5 N büyüklüğünde iki kuvvet uygulanıyor.', s: [
          ['Kuvvetler aynı yönlüyse bileşke kuvvet kaç newtondur?', '12 + 5 = <b>17 N</b>, kuvvetlerle aynı yönde.', 3],
          ['Kuvvetler zıt yönlüyse bileşke kuvvet kaç newtondur, yönü hangi kuvvetin yönündedir?', '12 − 5 = <b>7 N</b>, büyük olan <b>12 N’lık kuvvetin yönünde</b>.', 4],
          ['Bu iki kuvvet aynı doğrultuda kaldıkça bileşke 10 N olabilir mi? Nedenini yazınız.', '<b>Olamaz.</b> Aynı doğrultuda yalnızca iki durum vardır: aynı yön (17 N) ve zıt yön (7 N).', 3]] },
      ],
      '9.2.4': [
        { b: 'Bileşkesi bilinen iki vektör', p: 2, g: 'Kareli düzlemde aynı noktadan başlayan A vektörü ile A ve B vektörlerinin bileşkesi olan R vektörü verilmiştir (R = A + B). B vektörü şekilde çizilmemiştir.', sekil: () => kare({ cols: 8, rows: 5, s: 34, olcek: true, width: 76, vecs: [{ x: 1, y: 1, dx: 2, dy: 3, lab: 'A', c: C.m, lp: 'l' }, { x: 1, y: 1, dx: 6, dy: 1, lab: 'R', c: C.t, lp: 'd' }] }), s: [
          ['A ve R vektörlerinin yatay ve düşey bileşenlerini yazınız.', 'A: yatay <b>+2</b>, düşey <b>+3</b>. R: yatay <b>+6</b>, düşey <b>+1</b>.', 3],
          ['B vektörünün bileşenlerini bulunuz.', 'B = R − A. Yatay: 6 − 2 = <b>+4</b>. Düşey: 1 − 3 = <b>−2</b>.', 4],
          ['B vektörünü kelimelerle tarif ediniz ve uç uca ekleme yöntemiyle sonucu kontrol ediniz.', 'B, <b>4 birim sağa ve 2 birim aşağı</b> giden vektördür. A’nın ucundan (3, 4 noktasından) 4 sağa 2 aşağı gidilirse R’nin ucuna (7, 2) varılır.', 3]] },
        { b: 'Okul gezisinde yürüyüş', p: 2, g: 'Bir öğrenci grubu kamp alanından çıkıp önce doğuya 12 m, sonra kuzeye 5 m yürüyor.', s: [
          ['Grubun yer değiştirmesinin büyüklüğünü bulunuz.', 'İki yer değiştirme birbirine diktir: 5, 12, 13 üçgeninden <b>13 m</b>.', 4],
          ['Bu yer değiştirme vektörünün doğu ve kuzey bileşenlerini yazınız.', 'Doğu bileşeni <b>12 m</b>, kuzey bileşeni <b>5 m</b>.', 2],
          ['Grup bu noktadan batıya 12 m daha yürürse başlangıca göre toplam yer değiştirme ne olur?', 'Doğu ve batı yönündeki 12 m’ler birbirini götürür. Geriye <b>5 m, kuzey</b> kalır.', 4]] },
        { b: 'Halkaya uygulanan üç kuvvet', p: 2, g: 'Bir halkaya aynı noktadan F₁, F₂ ve F₃ kuvvetleri uygulanıyor. Şekilde 1 kare 1 N’ı gösteriyor.', sekil: () => kare({ cols: 8, rows: 8, s: 26, width: 62, vecs: [{ x: 4, y: 4, dx: 3, dy: 0, lab: 'F₁', c: C.m, lp: 'u', it: false }, { x: 4, y: 4, dx: 0, dy: 4, lab: 'F₂', c: C.y, lp: 'r', it: false }, { x: 4, y: 4, dx: -3, dy: -4, lab: 'F₃', c: C.t, lp: 'l', it: false }], notes: [{ x: 8, y: -0.45, t: '1 kare = 1 N', size: 11.5, w: 600, c: '#64748b', a: 'end' }] }), s: [
          ['F₁ + F₂ bileşkesinin bileşenlerini ve büyüklüğünü bulunuz.', 'Yatay 3 N (sağa), düşey 4 N (yukarı). Büyüklük: 3, 4, 5 üçgeninden <b>5 N</b>.', 4],
          ['F₃ kuvvetinin bileşenlerini yazınız. F₃ ile F₁ + F₂ arasında nasıl bir ilişki vardır?', 'F₃: yatay <b>3 N sola</b>, düşey <b>4 N aşağı</b>. F₁ + F₂ ile büyüklüğü eşit, yönü zıttır: <b>F₃ = −(F₁ + F₂)</b>.', 3],
          ['Halkaya etki eden bileşke kuvvet kaç newtondur?', 'F₁ + F₂ + F₃ = <b>0</b>. Kuvvetler birbirini dengeler.', 3]] },
        { b: 'Bileşenlerden vektöre', p: 2, g: 'Bir kuvvetin yatay bileşeni 8 N doğu, düşey bileşeni 6 N güneydir.', s: [
          ['Kuvvetin büyüklüğünü bulunuz.', 'Bileşenler diktir: 6, 8, 10 üçgeninden <b>10 N</b>.', 4],
          ['Kuvvetin yönünü ana yönleri kullanarak tarif ediniz.', '<b>Güneydoğuya doğru</b>, doğu yönüne daha yakın (doğu bileşeni daha büyük).', 3],
          ['İki bileşen de 2 katına çıkarılırsa kuvvetin büyüklüğü ve yönü nasıl değişir?', 'Bileşenler 16 N ve 12 N olur. Büyüklük <b>2 katına çıkar (20 N)</b>, yön <b>değişmez</b>.', 3]] },
        { b: 'Hangisi bileşke?', p: 2, g: 'Kareli düzlemde K, L ve M vektörleri verilmiştir.', sekil: () => kare({ cols: 9, rows: 6, s: 32, olcek: true, width: 80, vecs: [{ x: 1, y: 3, dx: 2, dy: 2, lab: 'K', c: C.m, lp: 'l' }, { x: 5, y: 5, dx: 3, dy: -1, lab: 'L', c: C.y, lp: 'u' }, { x: 2, y: 1, dx: 5, dy: 1, lab: 'M', c: C.t, lp: 'd' }] }), s: [
          ['K, L ve M vektörlerinin yatay ve düşey bileşenlerini yazınız.', 'K: <b>+2, +2</b>. L: <b>+3, −1</b>. M: <b>+5, +1</b>.', 3],
          ['M vektörünün K + L’ye eşit olduğunu bileşenlerle gösteriniz.', 'Yatay: 2 + 3 = 5. Düşey: 2 + (−1) = 1. Bileşenler M’ninkilerle aynıdır: <b>M = K + L</b>.', 4],
          ['K − L vektörünün bileşenlerini bulunuz.', 'Yatay: 2 − 3 = <b>−1</b>. Düşey: 2 − (−1) = <b>+3</b>. Yani 1 birim sola, 3 birim yukarı.', 3]] },
      ],
      '9.2.5': [
        { b: 'Atomun içindeki kuvvetler', p: 1, g: 'Bir atomla ilgili aşağıdaki durumların her birinde etkili olan temel kuvveti yazınız.', s: [
          ['Eksi yüklü elektronların artı yüklü çekirdeğin çevresinde tutulması.', '<b>Elektromanyetik kuvvet.</b> Zıt yükler birbirini çeker.', 1],
          ['Yüksüz nötronların çekirdekte protonlara bağlı kalması.', '<b>Güçlü nükleer kuvvet.</b> Yüke bağlı değildir, proton ve nötronları bir arada tutar.', 1],
          ['Kararsız bir çekirdeğin bozunarak başka bir elementin çekirdeğine dönüşmesi.', '<b>Zayıf nükleer kuvvet.</b>', 1],
          ['Atomun parçacıkları arasındaki kütle çekim kuvveti hesaplarda neden dikkate alınmaz?', 'Parçacıkların kütlesi çok küçüktür ve <b>kütle çekim dört kuvvetin en zayıfıdır</b>. Diğer kuvvetlerin yanında etkisi yok sayılacak kadar küçük kalır.', 2]] },
        { b: 'Güneş sistemi', p: 1, g: 'Güneş sistemiyle ilgili aşağıdaki soruları temel kuvvetleri düşünerek cevaplayınız.', s: [
          ['Gezegenleri Güneş’in çevresindeki yörüngelerinde tutan temel kuvvet hangisidir?', '<b>Kütle çekim kuvveti.</b>', 2],
          ['Bu kuvvet itici olabilir mi? Menzili için ne söylenebilir?', 'Olamaz, <b>yalnızca çekicidir</b>. Menzili <b>sonsuzdur</b>; uzaklık arttıkça zayıflar ama sıfıra inmez.', 3],
          ['Kütle çekim en zayıf temel kuvvettir. Buna rağmen gezegenlerin hareketini neden o belirler?', 'Gezegenler ve Güneş <b>çok büyük kütlelidir</b>. Ayrıca gök cisimleri elektrik yükü bakımından nötrdür, bu yüzden aralarında net elektromanyetik kuvvet oluşmaz. Nükleer kuvvetlerin menzili de çok kısadır.', 3]] },
        { b: 'Temas kuvvetlerinin kökeni', p: 1, g: 'Günlük yaşamda karşılaştığımız birçok kuvvet aslında dört temel kuvvetten birinin sonucudur.', s: [
          ['Sürtünme kuvveti, ip gerilmesi ve yayın uyguladığı kuvvet hangi temel kuvvetten kaynaklanır?', 'Üçü de <b>elektromanyetik kuvvetten</b> kaynaklanır. Bu kuvvetler, maddeyi oluşturan atom ve moleküller arasındaki elektriksel etkileşimin sonucudur.', 3],
          ['Elinizle duvarı ittiğinizde eliniz duvarın içinden geçmez. Bunu sağlayan temel kuvvet hangisidir?', '<b>Elektromanyetik kuvvet.</b> Elin ve duvarın atomlarındaki elektronlar birbirini iter.', 2],
          ['Bir cismin ağırlığı hangi temel kuvvetin sonucudur?', '<b>Kütle çekim kuvveti.</b> Ağırlık, Dünya’nın cisme uyguladığı kütle çekim kuvvetidir.', 2]] },
        { b: 'Boşlukları doldur', p: 1, g: 'Aşağıdaki cümlelerde boş bırakılan yerlere uygun temel kuvvetin adını yazınız.', s: [
          ['“______ kuvvet yalnızca çekicidir, itici olamaz.”', '<b>Kütle çekim</b> kuvveti.', 1],
          ['“______ kuvvetin menzili sonsuzdur, hem itici hem çekici olabilir.”', '<b>Elektromanyetik</b> kuvvet.', 1],
          ['“______ kuvvet dört temel kuvvetin en şiddetlisidir, yalnızca çekirdek boyutundaki uzaklıklarda etkilidir.”', '<b>Güçlü nükleer</b> kuvvet.', 1],
          ['“______ kuvvet bazı çekirdeklerin bozunmasından sorumludur.”', '<b>Zayıf nükleer</b> kuvvet.', 1]] },
        { b: 'Mıknatıs ve ataş', p: 1, g: 'Masanın üzerinde duran çelik bir ataşa yukarıdan küçük bir mıknatıs yaklaştırılıyor. Ataş masadan havalanıp mıknatısa yapışıyor.', s: [
          ['Ataş havalanırken ona etki eden iki temel kuvveti yönleriyle yazınız.', '<b>Kütle çekim kuvveti</b> (Dünya’nın çekimi, aşağı) ve <b>elektromanyetik kuvvet</b> (mıknatısın çekimi, yukarı).', 3],
          ['Ataş yukarı doğru hareket ettiğine göre bu iki kuvvetten hangisi daha büyüktür?', '<b>Elektromanyetik kuvvet</b> daha büyüktür.', 2],
          ['Bu gözlem, kütle çekim ve elektromanyetik kuvvetin şiddetleri hakkında ne gösterir?', 'Küçücük bir mıknatısın uyguladığı kuvvet, koca Dünya’nın ataşa uyguladığı çekimi yenebilmektedir. <b>Elektromanyetik kuvvet kütle çekimden çok daha şiddetlidir.</b>', 3]] },
      ],
      '9.2.6': [
        { b: 'Sayı doğrusundaki koşucu', p: 2, g: 'Düz bir koşu yolunda O noktası referans noktası seçilmiş ve doğu yönü artı alınmıştır. A noktasının konumu −20 m, B noktasının konumu +40 m’dir. Bir koşucu A’dan başlayıp önce B’ye gidiyor, sonra geri dönüp O’da duruyor. Koşu 50 s sürüyor.', sekil: () => dogru(-20, 40, 20, 5.4, [[-20, 'A', C.t], [0, 'O', C.k], [40, 'B', C.m]], 'x (m)'), s: [
          ['Koşucunun aldığı yolu bulunuz.', 'A’dan B’ye 60 m, B’den O’ya 40 m: <b>100 m</b>.', 3],
          ['Koşucunun yer değiştirmesini büyüklük ve yönüyle bulunuz.', 'Δx = x<sub>son</sub> − x<sub>ilk</sub> = 0 − (−20) = <b>+20 m</b> (20 m, doğu).', 4],
          ['Ortalama süratini ve ortalama hızının büyüklüğünü bulunuz.', 'Ortalama sürat = 100 / 50 = <b>2 m/s</b>. Ortalama hızın büyüklüğü = 20 / 50 = <b>0,4 m/s</b>.', 3]] },
        { b: 'Referans noktası değişirse', p: 1, g: 'Düz bir cadde üzerinde okul, ev ve market bulunuyor. Ev okulun 3 km doğusunda, market okulun 1 km batısındadır.', s: [
          ['Okul referans noktası seçilirse evin ve marketin konumunu yazınız.', 'Ev: <b>3 km, doğu</b>. Market: <b>1 km, batı</b>.', 3],
          ['Ev referans noktası seçilirse okulun ve marketin konumunu yazınız.', 'Okul: <b>3 km, batı</b>. Market: <b>4 km, batı</b>.', 3],
          ['Referans noktası değişince ev ile market arasındaki uzaklık değişir mi? Bu durum konum kavramı hakkında ne söyler?', 'Uzaklık değişmez, <b>4 km</b>’dir. Konum ise referans noktasına göre tanımlanır: referans değişince <b>konum değişir</b>.', 2]] },
        { b: 'Havuzda dört boy', p: 2, g: 'Bir yüzücü 50 m uzunluğundaki havuzda hiç durmadan dört boy yüzüyor (iki gidiş, iki dönüş). Yüzme 100 s sürüyor.', s: [
          ['Yüzücünün aldığı yolu ve yer değiştirmesini bulunuz.', 'Yol = 4 × 50 = <b>200 m</b>. Başladığı duvara döndüğü için yer değiştirme <b>sıfırdır</b>.', 3],
          ['Ortalama süratini ve ortalama hızını bulunuz.', 'Ortalama sürat = 200 / 100 = <b>2 m/s</b>. Ortalama hız = 0 / 100 = <b>0</b>.', 3],
          ['Yüzücü üç boy yüzüp karşı duvarda dursaydı yer değiştirmesinin büyüklüğü kaç metre olurdu? Ortalama hızı yine sıfır olur muydu?', 'Yer değiştirme <b>50 m</b> olurdu. Yer değiştirme sıfır olmadığı için ortalama hız da <b>sıfır olmazdı</b>.', 4]] },
        { b: 'Aynı yere iki farklı yoldan', p: 2, g: 'Deniz ve Kerem aynı anda okul kapısından çıkıp kütüphaneye gidiyor. Deniz 120 m uzunluğundaki kestirme yoldan, Kerem 200 m uzunluğundaki cadde yolundan yürüyor. İkisi de kütüphaneye 100 s sonra varıyor. Okul kapısı ile kütüphane arasındaki kuş uçuşu uzaklık 100 m’dir.', s: [
          ['Deniz ve Kerem’in yer değiştirmelerini karşılaştırınız.', 'Başlangıç ve bitiş noktaları aynıdır. İkisinin de yer değiştirmesi <b>100 m</b>’dir ve <b>eşittir</b>.', 3],
          ['İkisinin ortalama süratlerini bulunuz.', 'Deniz: 120 / 100 = <b>1,2 m/s</b>. Kerem: 200 / 100 = <b>2 m/s</b>.', 4],
          ['İkisinin ortalama hızlarının büyüklüğünü bulunuz. Sonuç neden aynı çıkar?', 'İkisi de 100 / 100 = <b>1 m/s</b>. Ortalama hız yer değiştirmeye bağlıdır, izlenen yolun uzunluğuna bağlı değildir.', 3]] },
        { b: 'Kareli haritada bisiklet turu', p: 2, g: 'Bir bisikletli kareli haritada A noktasından başlayıp sırasıyla B, C ve D noktalarına gidiyor. Haritada 1 kare 5 m’yi gösteriyor. Tur 40 s sürüyor.', sekil: () => kare({ cols: 8, rows: 6, s: 32, width: 74, vecs: [{ x: 1, y: 1, dx: 6, dy: 0, c: C.m }, { x: 7, y: 1, dx: 0, dy: 4, c: C.m }, { x: 7, y: 5, dx: -6, dy: 0, c: C.m }], notes: [{ x: 0.55, y: 0.5, t: 'A', size: 17, w: 800, c: C.k }, { x: 7.45, y: 0.5, t: 'B', size: 17, w: 800, c: C.k }, { x: 7.45, y: 5.3, t: 'C', size: 17, w: 800, c: C.k }, { x: 0.55, y: 5.3, t: 'D', size: 17, w: 800, c: C.k }, { x: 8, y: -0.45, t: '1 kare = 5 m', size: 11.5, w: 600, c: '#64748b', a: 'end' }] }), s: [
          ['Bisikletlinin aldığı yolu bulunuz.', '6 + 4 + 6 = 16 kare. 16 × 5 = <b>80 m</b>.', 3],
          ['Yer değiştirmesini büyüklük ve yönüyle bulunuz.', 'A’dan D’ye çizilen ok 4 kare yukarıdır: <b>20 m, kuzey</b> (haritada yukarı).', 4],
          ['Ortalama süratini ve ortalama hızının büyüklüğünü bulunuz.', 'Ortalama sürat = 80 / 40 = <b>2 m/s</b>. Ortalama hızın büyüklüğü = 20 / 40 = <b>0,5 m/s</b>.', 3]] },
        { b: 'Hangisi daha süratli?', p: 2, g: 'Bir pistte iki araç test ediliyor. Birinci araç 150 m’lik düz parkuru 10 s’de geçiyor. İkinci aracın göstergesi parkur boyunca 54 km/h değerini gösteriyor.', s: [
          ['Birinci aracın süratini m/s cinsinden bulunuz.', '150 / 10 = <b>15 m/s</b>.', 3],
          ['İkinci aracın süratini m/s cinsine çeviriniz ve iki aracı karşılaştırınız.', '54 km/h = 54 000 m / 3600 s = <b>15 m/s</b>. İki aracın sürati <b>eşittir</b>.', 4],
          ['Bu süratle giden bir araç 1 dakikada kaç metre yol alır?', '15 × 60 = <b>900 m</b>.', 3]] },
        { b: 'Şimşek ve gök gürültüsü', p: 2, g: 'Bir öğrenci şimşeği gördükten 6 s sonra gök gürültüsünü duyuyor. Sesin havadaki sürati 340 m/s alınıyor.', s: [
          ['Şimşek öğrenciden kaç metre uzakta çakmıştır?', 'Yol = sürat × süre = 340 × 6 = <b>2040 m</b>.', 4],
          ['Şimşek 1020 m uzakta çaksaydı gök gürültüsü kaç saniye sonra duyulurdu?', 'Süre = yol / sürat = 1020 / 340 = <b>3 s</b>.', 3],
          ['Bu hesapta ışığın öğrenciye ulaşma süresi neden hesaba katılmaz?', 'Işığın sürati sesin süratinden çok büyüktür (yaklaşık 300 000 km/s). Işık bu uzaklığı <b>göz ardı edilecek kadar kısa sürede</b> alır.', 3]] },
        { b: 'Çözümdeki hatayı bul', p: 2, g: 'Soru: “Ali, çevresi 400 m olan koşu pistinde tam bir tur atarak başladığı noktaya 80 s’de dönüyor. Ali’nin ortalama hızını bulunuz.” Bir öğrencinin çözümü: “Ortalama hız = 400 / 80 = 5 m/s.”', s: [
          ['Öğrencinin çözümündeki hatayı açıklayınız.', 'Öğrenci <b>yolu</b> süreye bölmüştür. Yol / süre ortalama <b>sürati</b> verir. Ortalama hız için <b>yer değiştirme</b> süreye bölünür.', 4],
          ['Ali’nin ortalama hızını ve ortalama süratini doğru olarak bulunuz.', 'Başladığı noktaya döndüğü için yer değiştirme sıfırdır: ortalama hız <b>0</b>. Ortalama sürat = 400 / 80 = <b>5 m/s</b>.', 3],
          ['Bir hareketlinin ortalama sürati ile ortalama hızının büyüklüğü hangi durumda birbirine eşit olur?', 'Hareketli <b>doğrusal yolda, yön değiştirmeden</b> ilerlerse. O zaman aldığı yol, yer değiştirmesinin büyüklüğüne eşittir.', 3]] },
      ],
      '9.2.7': [
        { b: 'Otomobildeki hareketler', p: 1, g: 'Düz yolda ilerleyen bir otomobille ilgili aşağıdaki hareketlerin türünü (öteleme, dönme, titreşim) yazınız. Birden fazla hareket türü varsa hepsini belirtiniz.', s: [
          ['Otomobilin gövdesi.', '<b>Öteleme.</b> Gövdenin bütün noktaları aynı yönde, aynı miktarda yer değiştirir.', 1],
          ['Otomobilin tekerleği.', '<b>Dönme ve öteleme.</b> Tekerlek kendi ekseni çevresinde dönerken otomobille birlikte ilerler.', 1],
          ['Sürücünün viraja girerken çevirdiği direksiyon simidi.', '<b>Dönme.</b> Simit sabit bir eksen çevresinde döner.', 1],
          ['Otomobil dururken motor çalıştığında titreyen dikiz aynası.', '<b>Titreşim.</b> Ayna denge konumunun iki yanında küçük gidiş gelişler yapar.', 1]] },
        { b: 'Tanımdan hareket türüne', p: 1, g: 'Aşağıda üç hareket türünün tanımı verilmiştir.', s: [
          ['“Cismin bütün noktalarının aynı yönde, aynı miktarda yer değiştirdiği hareket.” Türünü yazınız ve bir örnek veriniz.', '<b>Öteleme.</b> Örnek: açılan çekmece, düz yolda kayan kızak.', 2],
          ['“Cismin sabit bir eksen çevresinde yaptığı hareket.” Türünü yazınız ve bir örnek veriniz.', '<b>Dönme.</b> Örnek: menteşesi çevresinde açılan kapı, dönen çark.', 2],
          ['“Cismin bir denge konumunun iki yanında yaptığı gidiş geliş hareketi.” Türünü yazınız ve bir örnek veriniz.', '<b>Titreşim.</b> Örnek: çalınan gitar teli, yayın ucunda inip çıkan cisim.', 2],
          ['Bir kapı açılırken kapının kolu ile menteşeye yakın bir nokta aynı sürede aynı uzunlukta yol alır mı? Bu durum dönme hareketini ötelemeden nasıl ayırır?', '<b>Almaz.</b> Kol menteşeden uzaktadır, daha büyük bir yay çizer ve daha uzun yol alır. Ötelemede cismin bütün noktaları aynı miktarda yer değiştirir, dönmede eksenden uzak noktalar daha çok yol alır.', 2]] },
        { b: 'Parktaki hareketler', p: 1, g: 'Bir parkta gözlemlenen aşağıdaki hareketlerin türünü (öteleme, dönme, titreşim) yazınız.', s: [
          ['Kaydıraktan aşağı kayan çocuk.', '<b>Öteleme.</b>', 1],
          ['Rüzgârda dönen rüzgâr gülü.', '<b>Dönme.</b>', 1],
          ['Vurulduktan sonra davulun derisi.', '<b>Titreşim.</b>', 1],
          ['Yerde yuvarlanarak ilerleyen top.', '<b>Dönme ve öteleme.</b> Top hem kendi çevresinde döner hem de yer değiştirir.', 1]] },
      ],
    },
  };
};
