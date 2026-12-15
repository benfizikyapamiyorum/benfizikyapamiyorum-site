// Senaryo çalışma kâğıtları için ek soru bankası: 5 senaryoda hiçbir soru tekrar etmesin diye.
// Biçim: { b: başlık, p: 2 (hesap) | 1 (bilgi), g: giriş, sekil?: () => svg, s: [[soru, çözüm, ağırlık], ...] }
// Sıra önemlidir: senaryolar soruları bu sırayla tüketir; art arda gelen iki soru farklı tipte olmalı.
module.exports = ({ kare, grafik, tablo, C }) => {
  const g2 = (o) => grafik(Object.assign({ tmax: 10, dt: 2, sx: 30, width: 92 }, o));
  return {
    9: {
      '9.1.2': [{ b: 'Akıllı telefondaki fizik', p: 1, g: 'Bir akıllı telefonla ilgili aşağıdaki olayların her birinin fizik biliminin en çok hangi alt dalıyla ilgili olduğunu yazınız.', s: [
        ['Kamera merceklerinin görüntü oluşturması.', '<b>Optik.</b>', 1],
        ['Uzun süre oyun oynanınca telefonun ısınması ve ısının gövdeden yayılması.', '<b>Termodinamik.</b>', 1],
        ['Kablosuz şarj sırasında bobinler arasında enerji aktarılması.', '<b>Elektromanyetizma.</b>', 1],
        ['İşlemcideki yarı iletken çiplerin elektriği iletme özelliği.', '<b>Katıhâl fiziği.</b> Katıların yapısını ve özelliklerini inceler.', 1],
        ['Elden kayan telefonun yere düşerken hızlanması.', '<b>Mekanik.</b>', 1]] }],
      '9.1.4': [{ b: 'Hastanedeki fizikçi', p: 1, g: 'Bir hastanenin görüntüleme biriminde röntgen ve MR cihazları kullanılıyor. Bu birimde doktorlar ve teknisyenlerle birlikte fizik eğitimi almış uzmanlar da çalışıyor.', s: [
        ['Fizik eğitimi almış bir uzman bu birimde hangi işleri yapabilir? İki örnek yazınız.', 'Örnek cevap. Cihazların ölçüm ve ayarlarını (kalibrasyon) yapmak, hastaya verilecek ışınım miktarını hesaplamak, görüntü kalitesini denetlemek.', 3],
        ['Ülkemizde nükleer ve ışınım (radyasyon) alanında araştırma yapan bir kurum yazınız.', 'Örnek cevap. <b>TENMAK</b> (Türkiye Enerji, Nükleer ve Maden Araştırma Kurumu).', 2],
        ['Bu alanda çalışmak isteyen bir öğrencinin fizik dışında hangi alanlardan bilgiye ihtiyacı olur? Bir örnek vererek açıklayınız.', 'Örnek cevap. Biyoloji ve sağlık bilgisi (ışınımın vücuda etkisini anlamak için) ya da bilgisayar bilgisi (görüntüleri işlemek için). Fizik başka alanlarla birlikte çalışan bir bilimdir.', 3]] }],
      '9.2.1': [{ b: 'Birimden niceliğe', p: 1, g: 'Aşağıdaki soruları SI birim sistemine göre cevaplayınız.', s: [
        ['Yedi temel nicelikten dördünü SI birimleriyle yazınız.', 'Örnek cevap. Uzunluk (metre, m), kütle (kilogram, kg), zaman (saniye, s), sıcaklık (kelvin, K). Diğerleri: elektrik akımı (amper, A), madde miktarı (mol), ışık şiddeti (kandela, cd).', 3],
        ['Bir odanın tabanı 4 m ve 2,5 m kenarlı dikdörtgendir. Taban alanını bulunuz. Alan temel mi, türetilmiş bir nicelik midir?', 'Alan = 4 × 2,5 = <b>10 m²</b>. Alan, uzunluktan elde edildiği için <b>türetilmiş</b> bir niceliktir.', 3],
        ['Birimi kg · m/s² olan nicelik hangisidir? Bu birimin özel adını yazınız.', '<b>Kuvvet.</b> Birimin özel adı <b>newton</b>’dır (N). Kuvvet türetilmiş bir niceliktir.', 2]] },
      { b: 'Kutunun üzerindeki bilgiler', p: 1, g: 'Bir su ısıtıcısının kutusunda şu bilgiler yazılıdır: <b>kütle 1,2 kg</b>, <b>hacim 1,7 L</b>, <b>güç 2000 W</b>, <b>kablo uzunluğu 0,75 m</b>.', s: [
        ['Bu niceliklerden temel olanları yazınız.', '<b>Kütle</b> ve <b>uzunluk</b>.', 3],
        ['Türetilmiş olanları yazınız.', '<b>Hacim</b> ve <b>güç</b>.', 3],
        ['Litre (L) SI birimi midir? Hacmin SI birimini yazınız.', '<b>Değildir.</b> Hacmin SI birimi <b>metreküp</b>’tür (m³). Litre günlük hayatta kullanılan bir birimdir.', 2]] }],
      '9.2.2': [{ b: 'Hava durumu raporu', p: 1, g: 'Bir hava durumu raporunda şu bilgiler veriliyor: “Sıcaklık 12 °C. Rüzgâr 30 km/h hızla kuzeyden güneye doğru esiyor. Yağış 2 saat sürecek.”', s: [
        ['Rapordaki nicelikleri skaler ve vektörel olarak sınıflandırınız.', 'Skaler: <b>sıcaklık, süre</b>. Vektörel: <b>rüzgârın hızı</b>.', 3],
        ['Raporda rüzgâr için yalnızca “30 km/h” denseydi bu bilgi bir yelkenli kaptanı için neden yetersiz olurdu?', 'Kaptan rüzgârın yalnızca büyüklüğünü değil <b>yönünü</b> de bilmelidir. Hız vektörel bir niceliktir, yönü belirtilmeden tam ifade edilmiş olmaz.', 3],
        ['Raporda olmayan bir skaler ve bir vektörel nicelik örneği yazınız.', 'Örnek cevap. Skaler: kütle (ya da hacim, enerji). Vektörel: kuvvet (ya da yer değiştirme).', 2]] }],
      '9.2.3': [{ b: 'Sandığı iten iki öğrenci', p: 2, g: 'İki öğrenci yerdeki sandığa aynı doğrultuda kuvvet uyguluyor. Birinci öğrencinin kuvveti 40 N doğu yönündedir.', s: [
        ['İkinci öğrenci 25 N doğu yönünde kuvvet uygularsa bileşke kuvvet ne olur?', 'Aynı yönlü kuvvetler toplanır: 40 + 25 = <b>65 N, doğu</b>.', 3],
        ['İkinci öğrenci 25 N batı yönünde kuvvet uygularsa bileşke kuvvet ne olur?', 'Zıt yönlü kuvvetler çıkarılır: 40 − 25 = <b>15 N, doğu</b> (büyük olanın yönünde).', 3],
        ['Bileşke kuvvetin sıfır olması için ikinci öğrenci hangi yönde kaç newtonluk kuvvet uygulamalıdır?', '<b>40 N, batı.</b> Büyüklüğü eşit, yönü zıt olmalıdır.', 4]] },
      { b: 'Üç vektörün toplamı', p: 2, g: 'Kareli düzlemdeki A, B ve C vektörleri doğu-batı doğrultusundadır.', sekil: () => kare({ cols: 8, rows: 6, s: 34, olcek: true, width: 78, vecs: [{ x: 1, y: 5, dx: 3, dy: 0, lab: 'A', c: C.m, lp: 'u' }, { x: 7, y: 3, dx: -5, dy: 0, lab: 'B', c: C.t, lp: 'u' }, { x: 1, y: 1, dx: 2, dy: 0, lab: 'C', c: C.y, lp: 'u' }], notes: [{ x: 7.4, y: 5.35, t: 'doğu →', size: 12 }] }), s: [
        ['A + B vektörünü büyüklük ve yönüyle bulunuz.', 'A doğuya 3, B batıya 5 birimdir: 5 − 3 = <b>2 birim, batı</b>.', 3],
        ['A + C vektörünü bulunuz. Bu vektör ile B vektörü arasında nasıl bir ilişki vardır?', '3 + 2 = <b>5 birim, doğu</b>. B ile aynı büyüklükte ve zıt yönlüdür: <b>A + C = −B</b>.', 4],
        ['A + B + C vektörünü bulunuz.', 'Doğuya 5 birim, batıya 5 birim: bileşke <b>sıfırdır</b>.', 3]] },
      { b: 'Vektörü sayıyla çarpmak', p: 2, g: 'Kareli düzlemde P vektörü kuzey yönünde 2 birimdir.', sekil: () => kare({ cols: 6, rows: 6, s: 34, olcek: true, width: 60, vecs: [{ x: 3, y: 1, dx: 0, dy: 2, lab: 'P', c: C.m, lp: 'r' }], notes: [{ x: 5.2, y: 5.4, t: 'kuzey ↑', size: 12 }] }), s: [
        ['3P vektörünü büyüklük ve yönüyle yazınız.', '<b>6 birim, kuzey.</b> Artı sayıyla çarpınca yön değişmez, büyüklük 3 katına çıkar.', 3],
        ['−2P vektörünü büyüklük ve yönüyle yazınız.', '<b>4 birim, güney.</b> Eksi sayıyla çarpınca yön ters döner.', 4],
        ['P + (−P) işleminin sonucu nedir? −P vektörüne ne ad verilir?', 'Sonuç <b>sıfırdır</b>. −P, P’nin <b>zıt vektörüdür</b>: büyüklüğü aynı, yönü zıttır.', 3]] },
      { b: 'Asansör kabinine etki eden kuvvetler', p: 2, g: 'Bir asansör kabinine düşey doğrultuda iki kuvvet etki ediyor: halatın uyguladığı yukarı yönlü kuvvet ve kabinin 8000 N büyüklüğündeki aşağı yönlü ağırlığı.', s: [
        ['Halat 9000 N kuvvet uyguluyorsa bileşke kuvvet ne olur?', '9000 − 8000 = <b>1000 N, yukarı</b>.', 3],
        ['Halat 8000 N kuvvet uyguluyorsa bileşke kuvvet ne olur?', 'Kuvvetler eşit büyüklükte ve zıt yönlüdür: bileşke <b>sıfırdır</b>.', 3],
        ['Halat 7000 N kuvvet uyguluyorsa bileşke kuvvet ne olur?', '8000 − 7000 = <b>1000 N, aşağı</b>.', 4]] }],
      '9.2.4': [{ b: 'Bileşenlerle toplama', p: 2, g: 'Kareli düzlemde K ve L vektörleri verilmiştir.', sekil: () => kare({ cols: 7, rows: 6, s: 34, olcek: true, width: 70, vecs: [{ x: 1, y: 1, dx: 3, dy: 1, lab: 'K', c: C.m, lp: 'd' }, { x: 1, y: 2, dx: 1, dy: 3, lab: 'L', c: C.t, lp: 'l' }] }), s: [
        ['K ve L vektörlerinin yatay ve düşey bileşenlerini yazınız.', 'K: yatay 3 birim sağa, düşey 1 birim yukarı. L: yatay 1 birim sağa, düşey 3 birim yukarı.', 3],
        ['K + L vektörünün bileşenlerini bulunuz.', 'Yatay: 3 + 1 = <b>4 birim sağa</b>. Düşey: 1 + 3 = <b>4 birim yukarı</b>.', 3],
        ['K − L vektörünün bileşenlerini bulunuz.', 'K − L = K + (−L). Yatay: 3 − 1 = <b>2 birim sağa</b>. Düşey: 1 − 3 = −2, yani <b>2 birim aşağı</b>.', 4]] },
      { b: 'Birbirine dik iki kuvvet', p: 2, g: 'Bir halkaya aynı noktadan iki kuvvet uygulanıyor: 6 N doğu ve 8 N kuzey. Şekilde 1 kare 2 N’ı gösteriyor.', sekil: () => kare({ cols: 6, rows: 6, s: 34, width: 60, vecs: [{ x: 1, y: 1, dx: 3, dy: 0, lab: '6 N', c: C.m, lp: 'd', it: false }, { x: 1, y: 1, dx: 0, dy: 4, lab: '8 N', c: C.t, lp: 'l', it: false }], notes: [{ x: 4.8, y: 0.35, t: '1 kare = 2 N', size: 12 }] }), s: [
        ['Paralelkenar yöntemiyle bileşkenin nasıl çizileceğini anlatınız.', 'İki kuvvet kenar kabul edilerek paralelkenar (burada dikdörtgen) tamamlanır. Bileşke, kuvvetlerin ortak başlangıç noktasından çıkan <b>köşegendir</b>.', 3],
        ['Bileşke kuvvetin büyüklüğü kaç newtondur?', 'Kuvvetler diktir: 6, 8, 10 üçgeninden <b>10 N</b>.', 4],
        ['8 N’lık kuvvetin yönü güneye çevrilirse bileşkenin büyüklüğü ve yönü nasıl değişir?', 'Büyüklük değişmez, yine <b>10 N</b> olur. Yön değişir: bileşke doğu ile güney arasına döner.', 3]] },
      { b: 'Uç uca üç vektör', p: 2, g: 'Kareli düzlemde A, B ve C vektörleri uç uca eklenmiştir.', sekil: () => kare({ cols: 7, rows: 6, s: 34, olcek: true, width: 70, vecs: [{ x: 1, y: 1, dx: 2, dy: 0, lab: 'A', c: C.m, lp: 'd' }, { x: 3, y: 1, dx: 0, dy: 3, lab: 'B', c: C.t, lp: 'r' }, { x: 3, y: 4, dx: 2, dy: 0, lab: 'C', c: C.y, lp: 'u' }] }), s: [
        ['Bileşke vektörün nereden nereye çizileceğini ve bileşenlerini yazınız.', 'Bileşke, A’nın başlangıcından C’nin ucuna çizilir. Yatay: 2 + 2 = <b>4 birim sağa</b>. Düşey: <b>3 birim yukarı</b>.', 4],
        ['Bileşke vektörün büyüklüğü kaç birimdir?', '3, 4, 5 üçgeninden <b>5 birim</b>.', 3],
        ['Vektörler C, A, B sırasıyla uç uca eklenseydi bileşke değişir miydi?', '<b>Değişmezdi.</b> Vektörlerin toplanma sırası bileşkeyi değiştirmez.', 3]] },
      { b: 'Vektörü bileşenlerine ayırmak', p: 2, g: 'Kareli düzlemde F kuvvet vektörü verilmiştir. 1 kare 5 N’ı gösteriyor.', sekil: () => kare({ cols: 8, rows: 10, s: 26, width: 62, vecs: [{ x: 1, y: 1, dx: 6, dy: 8, lab: 'F', c: C.m, lp: 'l' }], notes: [{ x: 6.2, y: 0.35, t: '1 kare = 5 N', size: 12 }] }), s: [
        ['F vektörünün yatay ve düşey bileşenlerini kare cinsinden yazınız.', 'Yatay <b>6 kare</b>, düşey <b>8 kare</b>.', 3],
        ['Bileşenlerin büyüklüğünü newton cinsinden bulunuz.', 'Yatay: 6 × 5 = <b>30 N</b>. Düşey: 8 × 5 = <b>40 N</b>.', 3],
        ['F kuvvetinin büyüklüğü kaç newtondur?', '30, 40, 50 üçgeninden <b>50 N</b>.', 4]] }],
      '9.2.5': [{ b: 'Kuvvetlerin menzili ve büyüklüğü', p: 1, g: 'Doğadaki dört temel kuvvet: kütle çekim, elektromanyetik, güçlü nükleer ve zayıf nükleer kuvvettir.', s: [
        ['Yalnızca atom çekirdeği boyutundaki uzaklıklarda etkili olan iki kuvveti yazınız.', '<b>Güçlü nükleer kuvvet</b> ve <b>zayıf nükleer kuvvet</b>.', 3],
        ['Çok uzak mesafelerde de etkili olan iki kuvveti yazınız.', '<b>Kütle çekim kuvveti</b> ve <b>elektromanyetik kuvvet</b>.', 3],
        ['Dört kuvveti şiddetine göre en büyükten en küçüğe doğru sıralayınız.', 'Güçlü nükleer > elektromanyetik > zayıf nükleer > kütle çekim.', 4]] },
      { b: 'Günlük olaylar, temel kuvvetler', p: 1, g: 'Aşağıdaki olayların her birini açıklayan temel kuvveti yazınız.', s: [
        ['Süs mıknatısının buzdolabı kapağına yapışması.', '<b>Elektromanyetik kuvvet.</b>', 1],
        ['Ay’ın etkisiyle denizlerde suların yükselip alçalması (gelgit).', '<b>Kütle çekim kuvveti.</b>', 1],
        ['Masaya konan kitabın masanın içinden geçmeyip üzerinde durması.', '<b>Elektromanyetik kuvvet.</b> Kitabın ve masanın atomlarındaki elektronlar birbirini iter.', 1],
        ['Nötronların ve protonların çekirdekte bir arada tutulması.', '<b>Güçlü nükleer kuvvet.</b>', 1],
        ['Bazı kararsız çekirdeklerin zamanla bozunarak başka çekirdeklere dönüşmesi.', '<b>Zayıf nükleer kuvvet.</b>', 1]] },
      { b: 'Doğru mu, yanlış mı?', p: 1, g: 'Aşağıdaki ifadelerin doğru ya da yanlış olduğunu yazınız. Yanlış olanların doğrusunu yazınız.', s: [
        ['Kütle çekim kuvveti hem itici hem çekici olabilir.', '<b>Yanlış.</b> Kütle çekim kuvveti yalnızca çekicidir.', 1],
        ['Elektromanyetik kuvvet hem itici hem çekici olabilir.', '<b>Doğru.</b> Aynı cins yükler birbirini iter, zıt cins yükler çeker.', 1],
        ['Güçlü nükleer kuvvet atomlar arasındaki uzaklıklarda da etkilidir.', '<b>Yanlış.</b> Yalnızca çekirdek boyutundaki çok kısa mesafelerde etkilidir.', 1],
        ['Zayıf nükleer kuvvet bazı çekirdeklerin bozunmasında rol oynar.', '<b>Doğru.</b>', 1]] },
      { b: 'Daldaki elma', p: 1, g: 'Bir elma, ağacın dalına sapıyla bağlıdır. Sap koptuğunda elma yere düşer.', s: [
        ['Elmayı yere düşüren temel kuvvet hangisidir?', '<b>Kütle çekim kuvveti.</b> Dünya ile elma birbirini çeker.', 2],
        ['Sap kopmadan önce elmayı dalda tutan, sapı oluşturan atom ve molekülleri birbirine bağlayan temel kuvvet hangisidir?', '<b>Elektromanyetik kuvvet.</b>', 3],
        ['Elmayı oluşturan atomların çekirdeklerini bir arada tutan temel kuvvet hangisidir?', '<b>Güçlü nükleer kuvvet.</b>', 2],
        ['Kütle çekim dört kuvvetin en zayıfıdır. Buna rağmen elmayı düşürebilmesini nasıl açıklarsınız?', 'Dünya’nın kütlesi çok büyüktür. Kütle çekim kuvveti kütleyle arttığı için Dünya’nın elmaya uyguladığı çekim fark edilir büyüklüktedir.', 3]] }],
      '9.2.6': [{ b: 'Konum-zaman tablosu', p: 2, g: 'Doğrusal bir yolda hareket eden oyuncak arabanın konumu 2 saniye aralıklarla ölçülmüştür.' + tablo(['t (s)', '0', '2', '4', '6'], [['x (m)', '0', '6', '12', '12']]), s: [
        ['0–4 s aralığında arabanın yer değiştirmesini ve ortalama hızını bulunuz.', 'Yer değiştirme: 12 − 0 = <b>12 m</b>. Ortalama hız: 12 / 4 = <b>3 m/s</b>.', 4],
        ['4–6 s aralığında araba için ne söylenebilir?', 'Konumu değişmemiştir: araba <b>durmaktadır</b>.', 3],
        ['0–6 s aralığında ortalama hızın büyüklüğünü bulunuz.', '12 / 6 = <b>2 m/s</b>.', 3]] },
      { b: 'Asansörle iki durak', p: 2, g: 'Bir asansör zemin kattan 24 m yukarıdaki 8. kata çıkıyor, sonra zeminden 9 m yukarıdaki 3. kata iniyor. Hareket toplam 30 s sürüyor. Duraklama süresini hesaba katmayınız.', s: [
        ['Asansörün aldığı yolu bulunuz.', 'Çıkışta 24 m, inişte 24 − 9 = 15 m: toplam <b>39 m</b>.', 3],
        ['Asansörün yer değiştirmesini büyüklük ve yönüyle bulunuz.', 'İlk konum zemin, son konum 9 m yukarısı: <b>9 m, yukarı</b>.', 3],
        ['Ortalama süratini ve ortalama hızının büyüklüğünü bulunuz.', 'Ortalama sürat: 39 / 30 = <b>1,3 m/s</b>. Ortalama hızın büyüklüğü: 9 / 30 = <b>0,3 m/s</b>.', 4]] },
      { b: 'Otobüsteki yolcu', p: 1, g: 'Hareket hâlindeki bir otobüste Elif koltuğunda oturuyor. Otobüs bir durağın önünden geçerken durakta bekleyen Mert, Elif’i görüyor.', s: [
        ['Otobüsün şoförüne göre Elif hareketli midir? Nedenini yazınız.', '<b>Hareketli değildir.</b> Elif’in şoföre göre konumu değişmemektedir.', 3],
        ['Mert’e göre Elif hareketli midir? Nedenini yazınız.', '<b>Hareketlidir.</b> Elif’in Mert’e göre konumu zamanla değişmektedir.', 3],
        ['Bu iki cevap hareket kavramı hakkında ne söyler?', 'Hareket <b>görecelidir</b>. Bir cismin hareketli olup olmadığı seçilen <b>referans noktasına</b> göre değişir.', 4]] },
      { b: 'Sürat göstergesi ne söyler?', p: 2, g: 'Bir otomobil iki şehir arasındaki 120 km’lik yolu 2 saatte tamamlıyor. Yolculuğun bir anında sürücü sürat göstergesinde 90 km/h değerini görüyor.', s: [
        ['Otomobilin ortalama süratini bulunuz.', '120 / 2 = <b>60 km/h</b>.', 3],
        ['Göstergede görülen 90 km/h hangi sürattir? Ortalama süratten farkını yazınız.', '<b>Anlık sürattir.</b> Yalnızca o andaki sürati gösterir. Ortalama sürat ise bütün yolun toplam süreye oranıdır.', 4],
        ['Otomobil ilk 1 saatte 80 km yol aldıysa ikinci 1 saatteki ortalama sürati kaç km/h’tir?', 'Kalan yol 120 − 80 = 40 km, süre 1 saat: <b>40 km/h</b>.', 3]] },
      { b: 'Dairesel pistte yarım tur', p: 2, g: 'Yarıçapı 50 m olan dairesel pistte bir bisikletli yarım tur atıyor. Hareket 50 s sürüyor. (π = 3 alınız.)', s: [
        ['Bisikletlinin aldığı yolu bulunuz.', 'Tam çevre 2 π r = 2 × 3 × 50 = 300 m. Yarım tur: <b>150 m</b>.', 3],
        ['Yer değiştirmesinin büyüklüğünü bulunuz.', 'Yarım turda başlangıç ve bitiş noktaları çapın iki ucundadır: 2 × 50 = <b>100 m</b>.', 4],
        ['Ortalama süratini ve ortalama hızının büyüklüğünü bulunuz.', 'Ortalama sürat: 150 / 50 = <b>3 m/s</b>. Ortalama hızın büyüklüğü: 100 / 50 = <b>2 m/s</b>.', 3]] },
      { b: 'Hareket kavramları: doğru mu, yanlış mı?', p: 1, g: 'Aşağıdaki ifadelerin doğru ya da yanlış olduğunu yazınız. Yanlış olanların doğrusunu yazınız.', s: [
        ['Yer değiştirmenin büyüklüğü alınan yoldan büyük olabilir.', '<b>Yanlış.</b> Yer değiştirmenin büyüklüğü alınan yoldan büyük olamaz, en çok ona eşit olur.', 1],
        ['Sürat skaler, hız vektörel bir niceliktir.', '<b>Doğru.</b>', 1],
        ['Başladığı noktaya dönen bir koşucunun ortalama hızı sıfırdır, ortalama sürati sıfır değildir.', '<b>Doğru.</b> Yer değiştirme sıfırdır ama alınan yol sıfır değildir.', 1],
        ['Konum, seçilen referans noktasına bağlı değildir.', '<b>Yanlış.</b> Konum referans noktasına göre belirlenir. Referans noktası değişirse konum da değişir.', 1]] }],
      '9.2.7': [{ b: 'Evdeki hareketler', p: 1, g: 'Aşağıdaki hareketlerin türünü (öteleme, dönme, titreşim) yazınız. Birden fazla hareket türü varsa hepsini belirtiniz.', s: [
        ['Duvar saatinin sarkacı.', '<b>Titreşim.</b>', 1],
        ['Duvar saatinin akrebi.', '<b>Dönme.</b>', 1],
        ['Katlar arasında inip çıkan asansör kabini.', '<b>Öteleme.</b>', 1],
        ['Duvarı delen matkabın ucu.', '<b>Hem dönme hem öteleme.</b> Uç kendi ekseni etrafında dönerken duvarın içine doğru ilerler.', 1]] },
      { b: 'Lunaparkta hareket türleri', p: 1, g: 'Lunaparkta gözlemlenen hareketlerle ilgili soruları cevaplayınız.', s: [
        ['Salıncakta sallanan çocuğun hareket türünü yazınız.', '<b>Titreşim.</b>', 2],
        ['Dönen atlıkarınca platformunun hareket türünü yazınız.', '<b>Dönme.</b>', 2],
        ['Düz rayda ilerleyen trenin vagonunun hareket türünü yazınız.', '<b>Öteleme.</b>', 2],
        ['Titreşim hareketini diğer iki hareket türünden ayıran özellik nedir?', 'Cisim bir <b>denge konumunun</b> iki yanında gidip gelir. Hareket aynı yol üzerinde tekrar eder.', 4]] }],
    },
    10: {
      '10.1.1': [{ b: 'Sabit hızla koşan sporcu', p: 2, g: 'Düz bir parkurda koşan sporcunun konumu 5 saniye aralıklarla ölçülmüştür.' + tablo(['t (s)', '0', '5', '10', '15'], [['x (m)', '0', '20', '40', '60']]), s: [
        ['Sporcunun hızının sabit olduğunu verilerle gösteriniz ve hızını bulunuz.', 'Eşit sürelerde eşit yer değiştirme yapıyor: her 5 s’de 20 m. v = 20 / 5 = <b>4 m/s</b>.', 4],
        ['Sporcu aynı hızla 60 s koşarsa kaç metre yol alır?', 'x = v t = 4 × 60 = <b>240 m</b>.', 3],
        ['Aynı noktadan aynı anda, aynı yönde 2 m/s sabit hızla yürüyen biri 30 s sonra sporcudan kaç metre geride kalır?', 'Sporcu 4 × 30 = 120 m, yürüyen 2 × 30 = 60 m yol alır. Fark <b>60 m</b>.', 3]] }],
      '10.1.2': [{ b: 'İstasyona yaklaşan tren', p: 2, g: 'İstasyona yaklaşan bir tren düzgün yavaşlıyor. Trenin hızı 6 s içinde 20 m/s’den 8 m/s’ye düşüyor.', s: [
        ['Trenin ivmesini bulunuz.', 'a = Δv / Δt = (8 − 20) / 6 = <b>−2 m/s²</b>.', 4],
        ['Tren aynı ivmeyle yavaşlamayı sürdürürse kaç saniye sonra durur?', 'Hız her saniye 2 m/s azalır. 8 m/s’den sıfıra inmesi 8 / 2 = <b>4 s</b> sürer.', 3],
        ['İvmenin eksi işaretli çıkması ne anlama gelir?', 'İvme hareket yönüne <b>zıttır</b>. Trenin hızı azalmaktadır.', 3]] },
      { b: 'Hangi otomobilin ivmesi büyük?', p: 2, g: 'A otomobili 8 s içinde duruştan 24 m/s hıza, B otomobili 5 s içinde 10 m/s’den 30 m/s hıza ulaşıyor. İkisi de düzgün hızlanıyor.', s: [
        ['Otomobillerin ivmelerini bulunuz.', 'A: 24 / 8 = <b>3 m/s²</b>. B: (30 − 10) / 5 = <b>4 m/s²</b>.', 4],
        ['Hangi otomobilin hız değişimi, hangisinin ivmesi daha büyüktür?', 'Hız değişimi A’da daha büyüktür (24 m/s, B’de 20 m/s). İvme B’de daha büyüktür.', 3],
        ['“Hız değişimi büyük olan cismin ivmesi de büyüktür.” ifadesi doğru mudur? Açıklayınız.', '<b>Her zaman doğru değildir.</b> İvme, hız değişiminin geçen süreye oranıdır. B’nin hız değişimi daha küçük olsa da daha kısa sürede gerçekleştiği için ivmesi büyüktür.', 3]] }],
      '10.1.3': [{ b: 'Frene basan sürücü', p: 2, g: 'Frene basan bir sürücünün otomobiline ait hız-zaman grafiği şekildeki gibidir.', sekil: () => g2({ tmax: 6, dt: 1, sx: 46, ymax: 35, dy: 5, sy: 5.2, xlab: 't (s)', ylab: 'v (m/s)', cizgi: [{ pts: [[0, 30], [6, 0]], c: C.m }] }), s: [
        ['Otomobilin ivmesini bulunuz.', 'Grafiğin eğimi ivmeyi verir: (0 − 30) / 6 = <b>−5 m/s²</b>.', 3],
        ['Otomobil durana kadar kaç metre yol alır?', 'Grafiğin altındaki alan: 6 × 30 / 2 = <b>90 m</b>.', 4],
        ['t = 2 s anında otomobilin hızı kaç m/s’dir?', 'v = 30 − 5 × 2 = <b>20 m/s</b>.', 3]] }],
      '10.2.1': [{ b: 'İş yapılır mı?', p: 1, g: 'Aşağıdaki durumların her birinde belirtilen kuvvetin iş yapıp yapmadığını yazınız. İş yapılıyorsa büyüklüğünü ve işaretini bulunuz.', s: [
        ['Bir halterci, halteri başının üzerinde 5 s boyunca hareketsiz tutuyor.', '<b>İş yapılmaz.</b> Yer değiştirme yoktur.', 1],
        ['Bir garson, tepsiyi yatay yolda sabit hızla taşıyor (tepsiye uyguladığı kuvvet yukarı yönlü).', '<b>İş yapılmaz.</b> Kuvvet yer değiştirmeye diktir.', 1],
        ['Bir müşteri, market arabasını 30 N’lık yatay kuvvetle kuvvet yönünde 12 m itiyor.', 'W = 30 × 12 = <b>360 J</b> (pozitif).', 1],
        ['Aynı arabaya 12 m boyunca 5 N’lık sürtünme kuvveti etki ediyor.', 'Sürtünme harekete zıttır: W = −5 × 12 = <b>−60 J</b>.', 1]] },
      { b: 'Artan, sabit kalan, azalan kuvvet', p: 2, g: 'Bir cisme hareket yönünde uygulanan kuvvetin yer değiştirmeye bağlı grafiği şekildeki gibidir.', sekil: () => g2({ tmax: 8, dt: 2, sx: 36, ymax: 50, dy: 10, sy: 3.6, xlab: 'x (m)', ylab: 'F (N)', cizgi: [{ pts: [[0, 0], [2, 40], [6, 40], [8, 0]], c: C.m }] }), s: [
        ['0–2 m, 2–6 m ve 6–8 m aralıklarında yapılan işi bulunuz.', '0–2 m: üçgen, 2 × 40 / 2 = <b>40 J</b>. 2–6 m: dikdörtgen, 4 × 40 = <b>160 J</b>. 6–8 m: üçgen, <b>40 J</b>.', 5],
        ['8 m boyunca yapılan toplam iş kaç joule’dür?', '40 + 160 + 40 = <b>240 J</b>.', 2],
        ['Aynı işi 8 m boyunca sabit bir kuvvetle yapmak için kaç newtonluk kuvvet gerekir?', 'F = W / Δx = 240 / 8 = <b>30 N</b>.', 3]] },
      { b: 'Yükü kaldıran vinç', p: 2, g: 'Bir vinç, ağırlığı 500 N olan yükü düşey doğrultuda 4 m yukarı sabit hızla kaldırıyor.', s: [
        ['Vincin yük üzerinde yaptığı işi bulunuz.', 'Sabit hızda vincin kuvveti ağırlığa eşittir: W = 500 × 4 = <b>2000 J</b>.', 4],
        ['Yer çekimi kuvvetinin yük üzerinde yaptığı işi bulunuz.', 'Ağırlık harekete zıt yönlüdür: W = −500 × 4 = <b>−2000 J</b>.', 3],
        ['Yük 4 m yükseklikte 10 s boyunca hareketsiz tutulursa vinç bu sürede yük üzerinde iş yapar mı?', '<b>Yapmaz.</b> Kuvvet vardır ama yer değiştirme yoktur.', 3]] },
      { b: 'Basamaklı kuvvet grafiği', p: 2, g: 'Bir kutuya hareket yönünde uygulanan kuvvet, yol boyunca üç farklı sabit değer alıyor. Kuvvet-yer değiştirme grafiği şekildeki gibidir.', sekil: () => g2({ tmax: 8, dt: 1, sx: 36, ymax: 60, dy: 10, sy: 3.2, xlab: 'x (m)', ylab: 'F (N)', cizgi: [{ pts: [[0, 20], [3, 20]], c: C.m }, { pts: [[3, 50], [5, 50]], c: C.m }, { pts: [[5, 10], [8, 10]], c: C.m }], kesik: [[3, 50], [5, 50], [8, 10]] }), s: [
        ['0–3 m, 3–5 m ve 5–8 m aralıklarında yapılan işi bulunuz.', '0–3 m: 20 × 3 = <b>60 J</b>. 3–5 m: 50 × 2 = <b>100 J</b>. 5–8 m: 10 × 3 = <b>30 J</b>.', 5],
        ['Toplam iş kaç joule’dür?', '60 + 100 + 30 = <b>190 J</b>.', 2],
        ['En çok iş hangi aralıkta yapılmıştır? Bu aralık en kısa aralık olduğu hâlde bunun nedeni nedir?', '<b>3–5 m aralığında.</b> İş, kuvvet ile yer değiştirmenin çarpımıdır. Bu aralıkta kuvvet diğerlerinden çok daha büyüktür.', 3]] },
      { b: 'Gittikçe artan kuvvet', p: 2, g: 'Bir öğrenci bir yayı çekerek uzatıyor. Uyguladığı kuvvet, yay uzadıkça düzgün artıyor. Kuvvet-yer değiştirme grafiği şekildeki gibidir.', sekil: () => g2({ tmax: 3, dt: 1, sx: 80, ymax: 70, dy: 10, sy: 2.8, xlab: 'x (m)', ylab: 'F (N)', cizgi: [{ pts: [[0, 0], [3, 60]], c: C.m }], kesik: [[3, 60]] }), s: [
        ['0–3 m aralığında öğrencinin yaptığı işi bulunuz.', 'Grafiğin altındaki alan üçgendir: 3 × 60 / 2 = <b>90 J</b>.', 4],
        ['İlk 1 m’de yapılan işi bulunuz.', 'x = 1 m’de kuvvet 20 N’dır. Alan: 1 × 20 / 2 = <b>10 J</b>.', 3],
        ['Bir arkadaşı işi 60 × 3 = 180 J olarak hesaplıyor. Hatası nedir?', 'Kuvvet sabit değildir, sıfırdan 60 N’a artmaktadır. Kuvvet değişirken iş, kuvvet-yer değiştirme grafiğinin altındaki <b>alandan</b> bulunur.', 3]] },
      { b: 'Kızağa etki eden iki kuvvet', p: 2, g: 'Yatay buz üzerindeki kızak, hareket yönünde 50 N’lık kuvvetle 20 m çekiliyor. Bu sırada kızağa 8 N’lık sürtünme kuvveti etki ediyor.', s: [
        ['Çekme kuvvetinin yaptığı işi bulunuz.', 'W = 50 × 20 = <b>1000 J</b>.', 3],
        ['Sürtünme kuvvetinin yaptığı işi bulunuz.', 'W = −8 × 20 = <b>−160 J</b>.', 3],
        ['Kızak üzerinde yapılan net işi bulunuz.', '1000 − 160 = <b>840 J</b>. Net kuvvetle de bulunur: (50 − 8) × 20 = 840 J.', 4]] }],
      '10.2.2': [{ b: 'Merdiveni çıkan iki öğrenci', p: 2, g: 'Kütlesi 50 kg olan Ali ve 60 kg olan Can, 3 m yüksekliğindeki merdiveni çıkıyor. Ali 5 s’de, Can 10 s’de çıkıyor. (g = 10 m/s² alınız.)', s: [
        ['Her birinin yer çekimine karşı yaptığı işi bulunuz.', 'Ali: 50 × 10 × 3 = <b>1500 J</b>. Can: 60 × 10 × 3 = <b>1800 J</b>.', 4],
        ['Her birinin gücünü bulunuz.', 'Ali: 1500 / 5 = <b>300 W</b>. Can: 1800 / 10 = <b>180 W</b>.', 3],
        ['Daha çok iş yapan ile daha güçlü olan aynı kişi midir? Açıklayınız.', '<b>Değildir.</b> Can daha çok iş yapmıştır ama Ali işini daha kısa sürede yaptığı için daha güçlüdür.', 3]] },
      { b: 'Bir günün elektrik tüketimi', p: 2, g: 'Bir evdeki üç cihazın gücü ve günlük çalışma süresi tabloda verilmiştir. 1 kWh enerjinin bedeli 3 TL’dir.' + tablo(['Cihaz', 'Güç', 'Günlük süre'], [['Buzdolabı', '150 W', '24 saat'], ['Fırın', '2000 W', '1 saat'], ['Aydınlatma', '50 W', '6 saat']]), s: [
        ['Her cihazın bir günde tükettiği enerjiyi kWh cinsinden bulunuz.', 'Buzdolabı: 0,15 × 24 = <b>3,6 kWh</b>. Fırın: 2 × 1 = <b>2 kWh</b>. Aydınlatma: 0,05 × 6 = <b>0,3 kWh</b>.', 4],
        ['Üç cihazın 30 günde tükettiği toplam enerjiyi ve fatura tutarını bulunuz.', 'Günlük toplam 5,9 kWh, 30 günde <b>177 kWh</b>. Tutar: 177 × 3 = <b>531 TL</b>.', 3],
        ['En çok enerjiyi hangi cihaz tüketmiştir? Gücü fırından küçük olduğu hâlde bunun nedeni nedir?', '<b>Buzdolabı.</b> Tüketilen enerji güç ile sürenin çarpımıdır. Buzdolabı gün boyu çalıştığı için toplam tüketimi daha büyüktür.', 3]] },
      { b: 'Depoya su basan pompa', p: 2, g: 'Bir pompa, 200 kg suyu 15 m yükseklikteki depoya 60 s’de çıkarıyor. (g = 10 m/s² alınız.)', s: [
        ['Pompanın yer çekimine karşı yaptığı işi bulunuz.', 'W = m g h = 200 × 10 × 15 = <b>30 000 J</b>.', 4],
        ['Pompanın gücünü bulunuz.', 'P = W / t = 30 000 / 60 = <b>500 W</b>.', 3],
        ['Gücü 1000 W olan başka bir pompa aynı işi kaç saniyede yapar?', 't = W / P = 30 000 / 1000 = <b>30 s</b>. Güç 2 katına çıkınca süre yarıya iner.', 3]] },
      { b: 'Güç ne anlatır?', p: 1, g: 'Güç kavramıyla ilgili aşağıdaki soruları cevaplayınız.', s: [
        ['Gücü tanımlayınız ve SI birimini yazınız.', 'Güç, <b>birim zamanda yapılan iştir</b> (P = W / t). Birimi <b>watt</b>’tır (W). 1 W = 1 J/s.', 3],
        ['Bir makine, başka bir makinenin yaptığı işin aynısını yarı sürede yapıyor. Güçlerini karşılaştırınız.', 'İş aynıyken güç süreyle ters orantılıdır. Yarı sürede yapan makinenin gücü <b>2 katıdır</b>.', 4],
        ['“Gücü büyük olan makine her zaman daha çok iş yapar.” ifadesi doğru mudur?', '<b>Her zaman doğru değildir.</b> Yapılan iş, güç ile sürenin çarpımıdır. Güçlü makine daha kısa süre çalışırsa daha az iş yapabilir.', 3]] },
      { b: 'Akkor lamba mı, LED lamba mı?', p: 2, g: 'Aynı miktarda ışık veren iki lambadan akkor lambanın gücü 60 W, LED lambanın gücü 10 W’tır. Lamba günde 5 saat, 30 gün boyunca yanıyor. 1 kWh enerjinin bedeli 3 TL’dir.', s: [
        ['Her lambanın 30 günde tükettiği enerjiyi kWh cinsinden bulunuz.', 'Süre 5 × 30 = 150 saat. Akkor: 0,06 × 150 = <b>9 kWh</b>. LED: 0,01 × 150 = <b>1,5 kWh</b>.', 4],
        ['LED lamba kullanılırsa 30 günde kaç TL tasarruf edilir?', 'Fark 9 − 1,5 = 7,5 kWh. Tasarruf: 7,5 × 3 = <b>22,5 TL</b>.', 3],
        ['Aynı ışığı verdiklerine göre hangi lamba enerjiyi daha verimli kullanır? Nedenini yazınız.', '<b>LED lamba.</b> Aynı ışığı daha az elektrik enerjisi harcayarak verir. Akkor lambada enerjinin büyük kısmı ısıya dönüşür.', 3]] },
      { b: 'Asansör motorunun gücü', p: 2, g: 'Bir asansör motoru, yüküyle birlikte kütlesi 800 kg olan kabini 30 m yukarı 20 s’de sabit hızla çıkarıyor. (g = 10 m/s² alınız.)', s: [
        ['Motorun yer çekimine karşı yaptığı işi bulunuz.', 'W = 800 × 10 × 30 = <b>240 000 J</b>.', 4],
        ['Motorun gücünü watt ve kilowatt cinsinden bulunuz.', 'P = 240 000 / 20 = <b>12 000 W = 12 kW</b>.', 3],
        ['Aynı motor aynı kabini 15 m yukarı kaç saniyede çıkarır?', 'İş yarıya iner: 120 000 J. t = 120 000 / 12 000 = <b>10 s</b>.', 3]] },
      { b: 'kWh kaç joule eder?', p: 2, g: 'Elektrik faturalarında enerji kilowatt-saat (kWh) birimiyle yazılır.', s: [
        ['1 kWh’in kaç joule olduğunu hesaplayınız.', '1 kWh = 1000 W × 3600 s = <b>3 600 000 J</b>.', 4],
        ['Gücü 500 W olan saç kurutma makinesi 12 dakika çalışıyor. Tükettiği enerjiyi kWh ve joule cinsinden bulunuz.', '12 dakika 0,2 saattir. E = 0,5 kW × 0,2 h = <b>0,1 kWh</b> = <b>360 000 J</b>.', 3],
        ['kW ile kWh arasındaki farkı yazınız.', 'kW <b>güç</b> birimidir. kWh, gücün süreyle çarpımıdır ve <b>enerji</b> birimidir.', 3]] }],
      '10.2.3': [{ b: 'Hangi enerji biçimi?', p: 1, g: 'Aşağıdaki durumların her birinde cismin ya da sistemin sahip olduğu enerji biçimini yazınız.', s: [
        ['Gerilmiş bir yay.', '<b>Esneklik potansiyel enerjisi.</b>', 1],
        ['Baraj gölünde yüksekte bekleyen su.', '<b>Yer çekimi potansiyel enerjisi.</b>', 1],
        ['Düz yolda koşan sporcu.', '<b>Kinetik enerji.</b>', 1],
        ['Kullanılmamış bir pil.', '<b>Kimyasal enerji.</b>', 1],
        ['Uranyum atomunun çekirdeği.', '<b>Nükleer enerji.</b>', 1]] },
      { b: 'Santrallerde enerji dönüşümü', p: 1, g: 'Aşağıdaki santrallerin her birinde elektrik enerjisi elde edilene kadar gerçekleşen enerji dönüşümlerini sırasıyla ve okla yazınız.', s: [
        ['Kömürle çalışan termik santral.', '<b>Kimyasal enerji → ısı enerjisi → kinetik enerji (türbin) → elektrik enerjisi.</b>', 1],
        ['Güneş paneli.', '<b>Işık enerjisi → elektrik enerjisi.</b>', 1],
        ['Jeotermal santral.', '<b>Yer altındaki ısı enerjisi → kinetik enerji (buharın döndürdüğü türbin) → elektrik enerjisi.</b>', 1]] },
      { b: 'Evdeki cihazlarda enerji', p: 1, g: 'Aşağıdaki cihazların her birinde elektrik enerjisinin dönüştüğü enerji biçimlerini yazınız.', s: [
        ['Saç kurutma makinesi.', 'Elektrik enerjisi → <b>ısı enerjisi</b> ve havanın <b>kinetik enerjisi</b>.', 1],
        ['Televizyon.', 'Elektrik enerjisi → <b>ışık</b> ve <b>ses enerjisi</b> (bir kısmı ısı).', 1],
        ['Şarj edilen telefon.', 'Elektrik enerjisi → bataryada depolanan <b>kimyasal enerji</b>.', 1],
        ['Kapı zili.', 'Elektrik enerjisi → <b>ses enerjisi</b>.', 1]] },
      { b: 'Trambolinde zıplayan çocuk', p: 1, g: 'Bir çocuk trambolinde zıplıyor. Aşağıdaki anların her birinde enerjinin hangi biçimde olduğunu ya da nasıl dönüştüğünü yazınız.', s: [
        ['Çocuk en alt noktadayken (trambolin en çok gerilmişken).', 'Enerjinin büyük kısmı <b>esneklik potansiyel enerjisi</b> biçimindedir.', 1],
        ['Çocuk trambolinden ayrılıp yükselirken.', '<b>Kinetik enerji → yer çekimi potansiyel enerjisi.</b>', 1],
        ['Çocuk en yüksek noktadayken.', 'Kinetik enerji sıfır, <b>yer çekimi potansiyel enerjisi en büyük</b> değerindedir.', 1],
        ['Çocuk kendini itmeden zıplamayı sürdürürse her seferinde daha az yükselir. Nedeni nedir?', 'Mekanik enerjinin bir kısmı sürtünme ve hava direnci nedeniyle <b>ısıya</b> dönüşür.', 1]] }],
      '10.2.4': [{ b: 'Serbest bırakılan top', p: 2, g: 'Kütlesi 2 kg olan top, yerden 20 m yükseklikten ilk hızsız serbest bırakılıyor. Hava direnci ihmal ediliyor. (g = 10 m/s² alınız.)', s: [
        ['Topun bırakıldığı andaki mekanik enerjisini yere göre bulunuz.', 'Kinetik enerji sıfırdır. E = m g h = 2 × 10 × 20 = <b>400 J</b>.', 3],
        ['Top yerden 5 m yükseklikteyken kinetik enerjisi kaç joule’dür?', 'Potansiyel enerji: 2 × 10 × 5 = 100 J. Mekanik enerji korunur: 400 − 100 = <b>300 J</b>.', 4],
        ['Top yere kaç m/s süratle çarpar?', '400 = ½ × 2 × v², v² = 400, <b>v = 20 m/s</b>.', 3]] },
      { b: 'Yukarı atılan top', p: 2, g: 'Kütlesi 0,5 kg olan top yerden düşey yukarı doğru 10 m/s hızla atılıyor. Hava direnci ihmal ediliyor. (g = 10 m/s² alınız.)', s: [
        ['Topun atıldığı andaki kinetik enerjisini bulunuz.', 'E = ½ m v² = ½ × 0,5 × 100 = <b>25 J</b>.', 3],
        ['Topun çıkabileceği en büyük yüksekliği bulunuz.', 'Tepede kinetik enerjinin tamamı potansiyel enerjiye dönüşür: 25 = 0,5 × 10 × h, <b>h = 5 m</b>.', 4],
        ['Top 2,5 m yükseklikteyken kinetik enerjisi kaç joule’dür?', 'Potansiyel enerji: 0,5 × 10 × 2,5 = 12,5 J. Kinetik enerji: 25 − 12,5 = <b>12,5 J</b>.', 3]] },
      { b: 'Sürtünmeli rampa', p: 2, g: 'Kütlesi 4 kg olan kutu, yerden 5 m yükseklikteki noktadan ilk hızsız bırakılıyor ve sürtünmeli rampadan kayarak yer seviyesine 8 m/s süratle ulaşıyor. (g = 10 m/s² alınız.)', s: [
        ['Kutunun başlangıçtaki mekanik enerjisini yere göre bulunuz.', 'E = m g h = 4 × 10 × 5 = <b>200 J</b>.', 3],
        ['Kutunun yer seviyesindeki kinetik enerjisini bulunuz.', 'E = ½ × 4 × 8² = <b>128 J</b>.', 3],
        ['Isıya dönüşen enerji kaç joule’dür? Bu olayda mekanik enerji korunmuş mudur?', '200 − 128 = <b>72 J</b> ısıya dönüşmüştür. Mekanik enerji <b>korunmamıştır</b>, toplam enerji ise korunmuştur.', 4]] }],
      '10.2.5': [{ b: 'Kaynakları sınıflandır', p: 1, g: 'Şu enerji kaynakları veriliyor: <b>güneş, doğal gaz, rüzgâr, uranyum (nükleer), jeotermal, petrol</b>.', s: [
        ['Yenilenebilir kaynakları yazınız.', '<b>Güneş, rüzgâr, jeotermal.</b>', 3],
        ['Yenilenemez kaynakları yazınız.', '<b>Doğal gaz, petrol, uranyum (nükleer).</b>', 3],
        ['Bu kaynaklardan fosil yakıt olanları yazınız. Fosil yakıtların çevreye bir olumsuz etkisini belirtiniz.', '<b>Doğal gaz ve petrol.</b> Yandıklarında karbondioksit açığa çıkar. Bu gaz sera etkisini artırır.', 4]] },
      { b: 'Rüzgârlı kasabaya santral', p: 1, g: 'Deniz kıyısındaki bir kasabada yıl boyunca kuvvetli rüzgâr esiyor. Kasaba yönetimi elektrik ihtiyacı için bir santral kurmak istiyor.', s: [
        ['Bu kasaba için uygun bir yenilenebilir enerji kaynağı öneriniz ve gerekçenizi yazınız.', 'Örnek cevap. <b>Rüzgâr enerjisi.</b> Rüzgâr yıl boyunca estiği için kaynak süreklidir ve yakıt gerektirmez.', 3],
        ['Önerdiğiniz kaynağın bir üstün, bir zayıf yanını yazınız.', 'Örnek cevap. Üstün yanı: çalışırken sera gazı salmaz, tükenmez. Zayıf yanı: rüzgâr esmediğinde üretim düşer, kurulum maliyeti yüksektir.', 4],
        ['Yenilenebilir kaynakların payının artırılması neden önemlidir?', 'Fosil yakıtlar tükenir ve yandıklarında havayı kirletir. Yenilenebilir kaynaklar tükenmez ve çevreye etkisi daha azdır.', 3]] }],
    },
    11: {
      '11.1.3': [{ b: 'Eğik olarak fırlatılan top', p: 2, g: 'Bir top yerden, yatayla 53° açı yapacak biçimde 25 m/s hızla yukarı doğru eğik olarak fırlatılıyor. Hava direnci ihmal ediliyor. (g = 10 m/s², sin 53° = 0,8 ve cos 53° = 0,6 alınız.)', s: [
        ['İlk hızın yatay ve düşey bileşenlerini bulunuz.', 'Yatay: 25 × 0,6 = <b>15 m/s</b>. Düşey: 25 × 0,8 = <b>20 m/s</b>.', 3],
        ['Topun tepe noktasına çıkış süresini ve çıkabildiği en büyük yüksekliği bulunuz.', 'Tepede düşey hız sıfırdır: t = 20 / 10 = <b>2 s</b>. h = 20 × 2 − 5 × 2² = <b>20 m</b>.', 4],
        ['Topun yere düştüğü noktanın fırlatma noktasına yatay uzaklığını bulunuz.', 'Uçuş süresi 2 × 2 = 4 s. Yatay hız sabittir: 15 × 4 = <b>60 m</b>.', 3]] }],
      '11.1.4': [{ b: 'Üç durum, üç yasa', p: 2, g: 'Aşağıdaki durumları Newton’ın Hareket Yasaları ile açıklayınız.', s: [
        ['Otobüs aniden fren yapınca ayaktaki yolcular öne doğru savruluyor. Hangi yasa ile açıklanır?', '<b>I. Yasa (eylemsizlik).</b> Yolcular hareket durumlarını korumak ister, otobüs yavaşlarken onlar ileri doğru hareketlerini sürdürür.', 3],
        ['Sürtünmesiz yatay düzlemdeki 2 kg ve 4 kg kütleli cisimlere ayrı ayrı 12 N’lık yatay kuvvet uygulanıyor. İvmelerini bulunuz.', 'a = F / m. 2 kg için 12 / 2 = <b>6 m/s²</b>, 4 kg için 12 / 4 = <b>3 m/s²</b>. Kuvvet aynıyken ivme kütleyle ters orantılıdır.', 4],
        ['Buz pistinde duran 50 kg ve 25 kg kütleli iki patenci birbirini itiyor. 50 kg’lık patenciye 100 N kuvvet etki ediyorsa diğerine etki eden kuvvet kaç newtondur? İvmelerini bulunuz.', 'III. Yasa’ya göre kuvvetler eşit ve zıt yönlüdür: <b>100 N</b>. İvmeler: 100 / 50 = <b>2 m/s²</b> ve 100 / 25 = <b>4 m/s²</b>.', 3]] }],
      '11.1.5': [{ b: 'İple bağlı iki kutu', p: 2, g: 'Sürtünmesiz yatay düzlemde 2 kg kütleli K kutusu ile 3 kg kütleli L kutusu birbirine iple bağlıdır. L kutusu 20 N’lık yatay kuvvetle çekiliyor, K kutusu arkadan geliyor.', s: [
        ['K ve L kutularının serbest cisim diyagramlarında yatay doğrultuda hangi kuvvetler bulunur?', 'K kutusu: yalnızca ipin ileri yönlü gerilme kuvveti (T). L kutusu: ileri yönlü 20 N’lık çekme kuvveti ve ipin geri yönlü gerilme kuvveti (T). Düşeyde her kutuda ağırlık ve zeminin tepki kuvveti birbirini dengeler.', 4],
        ['Sistemin ivmesini bulunuz.', 'a = F / (m₁ + m₂) = 20 / 5 = <b>4 m/s²</b>.', 3],
        ['İpteki gerilme kuvvetini bulunuz.', 'K kutusunu yalnızca ip hızlandırır: T = 2 × 4 = <b>8 N</b>.', 3]] }],
      '11.1.6': [{ b: 'Statik mi, kinetik mi?', p: 1, g: 'Sürtünme kuvvetinin iki türüyle ilgili aşağıdaki soruları cevaplayınız.', s: [
        ['Yerde duran ağır bir dolabı harekete geçirmek, hareket hâlindeyken itmeyi sürdürmekten daha zordur. Nedenini yazınız.', 'En büyük statik sürtünme kuvveti, kinetik sürtünme kuvvetinden büyüktür. Dolabı harekete geçirmek için daha büyük kuvvet gerekir.', 3],
        ['Yürürken ayakkabımızın tabanı zeminde kaymıyor. Ayakkabı ile zemin arasındaki sürtünme hangi türdür?', '<b>Statik sürtünme.</b> Yüzeyler birbirine göre kaymamaktadır.', 3],
        ['Yatay zemindeki bir kutu için en büyük statik sürtünme kuvveti 18 N’dır. Kutuya sırasıyla 5 N, 10 N ve 15 N’lık yatay kuvvet uygulanıyor. Her durumda sürtünme kuvveti kaç newtondur?', 'Üç kuvvet de 18 N’dan küçüktür, kutu hareket etmez. Statik sürtünme uygulanan kuvvete eşittir: <b>5 N, 10 N ve 15 N</b>.', 4]] }],
      '11.1.7': [{ b: 'Üstünden bastırılan kutu', p: 2, g: 'Yatay zemindeki 2 kg kütleli kutuya üstten düşey aşağı yönde 10 N’lık kuvvet uygulanıyor. Kutu ile zemin arasındaki kinetik sürtünme katsayısı 0,5’tir. Kutu 21 N’lık yatay kuvvetle çekilerek kaydırılıyor. (g = 10 m/s² alınız.)', s: [
        ['Zeminin kutuya uyguladığı tepki kuvvetini bulunuz.', 'Düşeyde denge: N = m g + 10 = 20 + 10 = <b>30 N</b>.', 3],
        ['Kutuya etki eden kinetik sürtünme kuvvetini bulunuz.', 'f = k N = 0,5 × 30 = <b>15 N</b>.', 3],
        ['Kutunun ivmesini bulunuz.', 'F<sub>net</sub> = 21 − 15 = 6 N. a = 6 / 2 = <b>3 m/s²</b>.', 4]] },
      { b: 'Frene basan otomobil', p: 2, g: 'Kütlesi 1000 kg olan otomobil yatay yolda 30 m/s hızla giderken sürücü frene basıyor ve tekerlekler kilitlenerek kayıyor. Lastikler ile yol arasındaki kinetik sürtünme katsayısı 0,6’dır. (g = 10 m/s² alınız.)', s: [
        ['Otomobile etki eden sürtünme kuvvetini bulunuz.', 'N = m g = 10 000 N. f = 0,6 × 10 000 = <b>6000 N</b>.', 3],
        ['Otomobilin ivmesinin büyüklüğünü bulunuz.', 'a = f / m = 6000 / 1000 = <b>6 m/s²</b>, hareket yönüne zıt.', 3],
        ['Otomobil kaç saniyede durur?', 'Hız her saniye 6 m/s azalır: t = 30 / 6 = <b>5 s</b>.', 4]] },
      { b: 'Sürtünme katsayısını bulmak', p: 2, g: 'Yatay zemindeki 5 kg kütleli sandık, 20 N’lık yatay kuvvetle çekildiğinde sabit hızla kayıyor. (g = 10 m/s² alınız.)', s: [
        ['Sandığa etki eden kinetik sürtünme kuvvetini bulunuz.', 'Hız sabit olduğundan net kuvvet sıfırdır: f = <b>20 N</b>.', 3],
        ['Sandık ile zemin arasındaki kinetik sürtünme katsayısını bulunuz.', 'N = m g = 50 N. k = f / N = 20 / 50 = <b>0,4</b>.', 3],
        ['Çekme kuvveti 35 N yapılırsa sandığın ivmesi ne olur?', 'F<sub>net</sub> = 35 − 20 = 15 N. a = 15 / 5 = <b>3 m/s²</b>.', 4]] }],
      '11.1.8': [{ b: 'Aynı boyutta iki top', p: 2, g: 'Boyutları ve şekilleri aynı olan iki toptan birinin kütlesi m, diğerinin kütlesi 4m’dir. Toplar çok yüksek bir kuleden aynı anda serbest bırakılıyor. Hava direnci ihmal edilmiyor.', s: [
        ['Topların bırakıldıkları andaki ivmelerini karşılaştırınız.', 'Bırakıldıkları anda hızları sıfırdır, hava direnci yoktur. İkisinin de ivmesi <b>g</b>’dir.', 3],
        ['Topların limit hızlarının oranını bulunuz.', 'Limit hız kütlenin kareköküyle doğru orantılıdır. Kütle 4 katı olunca limit hız <b>2 katı</b> olur. Oran 1 : 2’dir.', 4],
        ['Hangi top yere önce ulaşır? Nedenini yazınız.', '<b>Kütlesi 4m olan top.</b> Limit hızı daha büyük olduğu için daha hızlı düşer.', 3]] },
      { b: 'Yağmur damlası', p: 2, g: 'Kütlesi 0,0001 kg olan bir yağmur damlası buluttan ayrıldıktan bir süre sonra sabit hızla düşmeye başlıyor. (g = 10 m/s² alınız.)', s: [
        ['Damla sabit hızla düşerken ona etki eden hava direnci kaç newtondur?', 'Limit hızda hava direnci ağırlığa eşittir: 0,0001 × 10 = <b>0,001 N</b>.', 3],
        ['Damlanın hızı neden sürekli artmaz? Açıklayınız.', 'Hız arttıkça hava direnci büyür. Direnç ağırlığa eşit olunca net kuvvet ve ivme sıfır olur, damla limit hızla düşer.', 3],
        ['Hava direnci hiç olmasaydı 2000 m yükseklikten düşen damla yere kaç m/s süratle çarpardı?', 'v² = 2 g h = 2 × 10 × 2000 = 40 000, <b>v = 200 m/s</b>. Hava direnci damlaların yere çok daha küçük süratle ulaşmasını sağlar.', 4]] },
      { b: 'Paraşütçünün duruşu', p: 2, g: 'Paraşütünü açmamış bir paraşütçü, kollarını ve bacaklarını açarak yatay pozisyonda düşerken limit hızı 50 m/s oluyor. Paraşütçü baş aşağı dik pozisyona geçtiğinde havayı karşılayan kesit alanı dörtte birine iniyor.', s: [
        ['Dik pozisyondaki limit hızını bulunuz.', 'Limit hız kesit alanının kareköküyle ters orantılıdır. Alan dörtte birine inince limit hız 2 katına çıkar: <b>100 m/s</b>.', 4],
        ['Pozisyon değiştirdiği anda paraşütçünün hızı nasıl değişmeye başlar? Nedenini yazınız.', 'Kesit alanı küçülünce hava direnci azalır, ağırlık dirençten büyük olur. Paraşütçü <b>hızlanır</b> ve yeni limit hıza ulaşana kadar hızı artar.', 3],
        ['Aynı pozisyonda düşen, kütlesi daha büyük bir paraşütçünün limit hızı için ne söylenebilir?', '<b>Daha büyüktür.</b> Ağırlık arttıkça onu dengeleyecek direnç için daha büyük hız gerekir.', 3]] }],
      '11.1.9': [{ b: 'Tekerlekten kopan çamur', p: 1, g: 'Çamurlu yolda giden bir bisikletin dönen tekerleğine yapışan çamur parçaları tekerlekle birlikte çembersel hareket yapıyor. Bir çamur parçası tekerleğin en üst noktasından geçerken kopuyor.', s: [
        ['Çamur parçası koptuğu anda hangi doğrultuda hareket eder?', 'Çembere o noktada <b>teğet</b> doğrultuda, yani koptuğu andaki hız vektörü yönünde hareket eder.', 4],
        ['Çamurun merkeze doğru ya da merkezden dışarı doğru gitmemesinin nedeni nedir?', 'Çembersel harekette hız vektörü her an çembere teğettir. Merkeze doğru kuvvet ortadan kalkınca cisim hızının doğrultusunda devam eder.', 3],
        ['Çembersel hareket yapan çamur parçasının hız vektörü ile yarıçap arasındaki açı kaç derecedir?', '<b>90°.</b> Hız vektörü yarıçapa diktir.', 3]] },
      { b: 'Ay’ın yörüngesi', p: 1, g: 'Ay’ın Dünya çevresindeki hareketi yaklaşık olarak düzgün çembersel hareket kabul edilebilir.', s: [
        ['Ay’ın hız vektörünün yönü için ne söylenebilir?', 'Her an yörüngeye <b>teğettir</b> ve yönü sürekli değişir.', 3],
        ['Ay’ı yörüngede tutan kuvvet hangisidir? Bu kuvvetin yönü neresidir?', '<b>Kütle çekim kuvveti.</b> Yönü Ay’dan Dünya’ya, yani yörüngenin <b>merkezine</b> doğrudur.', 4],
        ['Bu kuvvet bir anda ortadan kalksaydı Ay nasıl hareket ederdi?', 'O andaki hız vektörü doğrultusunda, <b>yörüngeye teğet düz bir çizgide sabit hızla</b> uzaklaşırdı.', 3]] },
      { b: 'Dönen platformda iki nokta', p: 1, g: 'Sabit süratle dönen yatay bir platformun üzerinde K ve L noktaları işaretlenmiştir. K noktası merkeze 1 m, L noktası merkeze 2 m uzaklıktadır.', s: [
        ['K ve L noktalarının yörüngelerini karşılaştırınız.', 'İkisi de merkezi platformun merkezi olan <b>çember</b> çizer. L’nin yörünge yarıçapı K’ninkinin 2 katıdır.', 3],
        ['K ve L noktalarının periyotlarını karşılaştırınız.', '<b>Eşittir.</b> İkisi de bir turu aynı sürede tamamlar.', 3],
        ['K ve L noktalarının çizgisel süratlerini karşılaştırınız.', 'Aynı sürede L daha uzun yol alır. v = 2 π r / T olduğundan L’nin sürati K’ninkinin <b>2 katıdır</b>.', 4]] }],
      '11.1.10': [{ b: 'Değişkenler arasındaki ilişki', p: 1, g: 'Düzgün çembersel hareket yapan bir cismin merkezcil ivmesi a = v² / r bağıntısıyla bulunur.', s: [
        ['Yarıçap değişmeden cismin sürati 2 katına çıkarılırsa merkezcil ivme nasıl değişir?', 'İvme süratin karesiyle orantılıdır: <b>4 katına çıkar</b>.', 3],
        ['Sürat değişmeden yörünge yarıçapı 2 katına çıkarılırsa merkezcil ivme nasıl değişir?', 'İvme yarıçapla ters orantılıdır: <b>yarıya iner</b>.', 3],
        ['Sürat ve yarıçap değişmeden cismin kütlesi 3 katına çıkarılırsa merkezcil ivme ve merkezcil kuvvet nasıl değişir?', 'İvme kütleye bağlı değildir, <b>değişmez</b>. Merkezcil kuvvet F = m a olduğundan <b>3 katına çıkar</b>.', 4]] },
      { b: 'Çamaşır makinesinin tamburu', p: 2, g: 'Sıkma yapan bir çamaşır makinesinin tamburu saniyede 2 tur atıyor. Tamburun iç yüzeyine yapışan bir çorap, dönme ekseninden 0,25 m uzaktadır. (π = 3 alınız.)', s: [
        ['Hareketin frekansını ve periyodunu yazınız.', 'Frekans <b>f = 2 s⁻¹</b>. Periyot T = 1 / f = <b>0,5 s</b>.', 3],
        ['Çorabın çizgisel süratini bulunuz.', 'v = 2 π r / T = 2 × 3 × 0,25 / 0,5 = <b>3 m/s</b>.', 3],
        ['Çorabın merkezcil ivmesini bulunuz.', 'a = v² / r = 9 / 0,25 = <b>36 m/s²</b>, merkeze doğru.', 4]] },
      { b: 'İpin dayanabileceği sürat', p: 2, g: 'Sürtünmesiz yatay masada, 1 m uzunluğundaki ipin ucuna bağlı 0,5 kg kütleli cisim 4 m/s süratle düzgün çembersel hareket yapıyor.', s: [
        ['İpteki gerilme kuvvetini bulunuz.', 'Merkezcil kuvveti ip gerilmesi sağlar: T = m v² / r = 0,5 × 16 / 1 = <b>8 N</b>.', 3],
        ['Cismin sürati 2 katına çıkarılırsa ipteki gerilme kaç newton olur?', 'Kuvvet süratin karesiyle orantılıdır: 8 × 4 = <b>32 N</b>.', 3],
        ['İp en çok 50 N’lık gerilmeye dayanabiliyor. Cisim ip kopmadan en fazla kaç m/s süratle dönebilir?', '50 = 0,5 × v² / 1, v² = 100, <b>v = 10 m/s</b>.', 4]] },
      { b: 'Virajda hız sınırı', p: 2, g: 'Yarıçapı 80 m olan yatay bir virajda merkezcil kuvveti lastikler ile yol arasındaki statik sürtünme sağlıyor. Kuru yolda statik sürtünme katsayısı 0,5’tir. (g = 10 m/s² alınız.)', s: [
        ['Kaymadan dönülebilecek en büyük süratin kütleye bağlı olmadığını gösteriniz.', 'En büyük sürtünme merkezcil kuvvete eşitlenir: k m g = m v² / r. Kütle sadeleşir: <b>v² = k g r</b>.', 3],
        ['Kuru yolda kaymadan dönülebilecek en büyük sürati bulunuz.', 'v² = 0,5 × 10 × 80 = 400, <b>v = 20 m/s</b>.', 4],
        ['Yağmurda sürtünme katsayısı 0,125’e düşüyor. En büyük sürat kaç m/s olur?', 'v² = 0,125 × 10 × 80 = 100, <b>v = 10 m/s</b>.', 3]] },
      { b: 'Tur sayısından sürate', p: 2, g: 'Bir oyuncak tren, yarıçapı 2 m olan dairesel rayda sabit süratle dönüyor ve 120 s’de 30 tur atıyor. (π = 3 alınız.)', s: [
        ['Hareketin periyodunu ve frekansını bulunuz.', 'T = 120 / 30 = <b>4 s</b>. f = 1 / T = <b>0,25 s⁻¹</b>.', 3],
        ['Trenin çizgisel süratini bulunuz.', 'v = 2 π r / T = 2 × 3 × 2 / 4 = <b>3 m/s</b>.', 3],
        ['Trenin merkezcil ivmesini bulunuz.', 'a = v² / r = 9 / 2 = <b>4,5 m/s²</b>, merkeze doğru.', 4]] },
      { b: 'Çekiç atan sporcu', p: 2, g: 'Bir sporcu, zincire bağlı 4 kg kütleli gülleyi yarıçapı 1,5 m olan yatay çember üzerinde 6 m/s süratle döndürüyor.', s: [
        ['Güllenin merkezcil ivmesini bulunuz.', 'a = v² / r = 36 / 1,5 = <b>24 m/s²</b>.', 3],
        ['Gülleye etki eden merkezcil kuvveti bulunuz. Bu kuvveti ne sağlar?', 'F = m a = 4 × 24 = <b>96 N</b>. Kuvveti <b>zincirdeki gerilme</b> sağlar.', 4],
        ['Sporcu zinciri bıraktığı anda gülle hangi doğrultuda hareket eder?', 'Bırakıldığı andaki hız vektörü doğrultusunda, yani <b>çembere teğet</b> doğrultuda hareket eder.', 3]] }],
      '11.2.1': [{ b: 'Yük ve uzaklık değişirse', p: 2, g: 'Aralarında d uzaklığı bulunan iki noktasal yük birbirine 40 N büyüklüğünde elektriksel kuvvet uyguluyor.', s: [
        ['Yüklerden her birinin büyüklüğü 2 katına çıkarılırsa kuvvet kaç newton olur?', 'Kuvvet yüklerin çarpımıyla orantılıdır: 2 × 2 = 4 katına çıkar, <b>160 N</b>.', 3],
        ['Yükler değişmeden uzaklık 2d yapılırsa kuvvet kaç newton olur?', 'Kuvvet uzaklığın karesiyle ters orantılıdır: 40 / 4 = <b>10 N</b>.', 3],
        ['Yükler değişmeden uzaklık d / 2 yapılırsa kuvvet kaç newton olur?', '40 × 4 = <b>160 N</b>.', 4]] },
      { b: 'İki yükün ortasındaki yük', p: 2, g: 'Havada, aralarında 0,6 m uzaklık bulunan iki noktaya +2 µC’luk iki özdeş yük sabitleniyor. Bu yükleri birleştiren doğrunun tam ortasına −1 µC’luk üçüncü bir yük konuluyor. (k = 9 · 10⁹ N · m²/C², 1 µC = 10⁻⁶ C alınız.)', s: [
        ['Sabit yüklerden birinin ortadaki yüke uyguladığı kuvvetin büyüklüğünü bulunuz.', 'Uzaklık 0,3 m’dir. F = 9 · 10⁹ × 2 · 10⁻⁶ × 1 · 10⁻⁶ / (0,3)² = 0,018 / 0,09 = <b>0,2 N</b>.', 4],
        ['Bu kuvvet itme midir, çekme midir? Yönünü yazınız.', 'Yükler zıt cinstir: kuvvet <b>çekmedir</b>, ortadaki yükten o sabit yüke doğrudur.', 3],
        ['Ortadaki yüke etki eden bileşke kuvvet kaç newtondur?', 'İki sabit yük ortadaki yükü eşit büyüklükte ve zıt yönlerde çeker: bileşke <b>sıfırdır</b>.', 3]] },
      { b: 'Kuvvetten yükü bulmak', p: 2, g: 'Havada aralarında 0,1 m uzaklık bulunan iki özdeş noktasal yük birbirini 0,9 N büyüklüğünde kuvvetle itiyor. (k = 9 · 10⁹ N · m²/C² alınız.)', s: [
        ['Yüklerin cinsleri için ne söylenebilir?', 'Birbirlerini ittiklerine göre <b>aynı cinstir</b>: ikisi de artı ya da ikisi de eksi yüklüdür.', 3],
        ['Her bir yükün büyüklüğünü bulunuz.', 'F = k q² / d² olduğundan q² = F d² / k = 0,9 × 0,01 / (9 · 10⁹) = 10⁻¹² C². <b>q = 10⁻⁶ C = 1 µC</b>.', 4],
        ['Yüklerden birinin büyüklüğü 3 katına çıkarılırsa kuvvet kaç newton olur?', 'Kuvvet yüklerin çarpımıyla orantılıdır: 0,9 × 3 = <b>2,7 N</b>.', 3]] },
      { b: 'Yüklenen iki balon', p: 1, g: 'İpe asılı iki balon yün kumaşa sürtülerek yükleniyor. Balonlar birbirine yaklaştırıldığında birbirlerini itiyor.', s: [
        ['Balonların birbirini itmesinin nedeni nedir?', 'İkisi de aynı kumaşa sürtüldüğü için <b>aynı cins yükle</b> yüklenmiştir. Aynı cins yükler birbirini iter.', 3],
        ['Balonlar arasındaki uzaklık 3 katına çıkarılırsa aralarındaki elektriksel kuvvet nasıl değişir?', 'Kuvvet uzaklığın karesiyle ters orantılıdır: <b>dokuzda birine iner</b>.', 4],
        ['Bir balonun diğerine uyguladığı kuvvet ile diğerinin ona uyguladığı kuvveti karşılaştırınız.', 'Büyüklükleri <b>eşit</b>, yönleri <b>zıttır</b>. Balonların yük miktarları farklı olsa da bu değişmez.', 3]] }],
      '11.2.2': [{ b: 'Alan içindeki yüke etki eden kuvvet', p: 2, g: 'Bir P noktasındaki elektrik alanın büyüklüğü 2 · 10⁴ N/C, yönü doğuya doğrudur. (1 µC = 10⁻⁶ C alınız.)', s: [
        ['P noktasına +3 µC’luk yük konulursa bu yüke etki eden elektriksel kuvvetin büyüklüğünü ve yönünü bulunuz.', 'F = q E = 3 · 10⁻⁶ × 2 · 10⁴ = <b>0,06 N</b>. Artı yüke etki eden kuvvet alanla aynı yöndedir: <b>doğu</b>.', 4],
        ['P noktasına −3 µC’luk yük konulursa kuvvetin büyüklüğü ve yönü ne olur?', 'Büyüklük aynıdır: <b>0,06 N</b>. Eksi yüke etki eden kuvvet alana zıt yöndedir: <b>batı</b>.', 3],
        ['Bu alanı P noktasının batısındaki tek bir noktasal yük oluşturuyorsa yükün işareti nedir? Nedenini yazınız.', '<b>Artı.</b> Artı yükün alanı yükten dışarı doğrudur. Yük batıda olduğuna göre P’deki alan doğuya doğru olur.', 3]] }],
    },
  };
};
