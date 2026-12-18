/* 2028 Soru Koçu soruları. Kaynak: ucretsiz/BFY-2028-Tipi-10-Fizik-Sorusu.pdf (Timur Yıldırım'ın hazırladığı örnek sorular; resmî soru değildir).
   Her soruda: bağlam metni, şekil ya da tablo, soru kökü, seçenekler ve dört adımlık yol.
   adimlar[0] "soru ne istiyor", adimlar[1] "veri nerede", adimlar[2] "en kolay düşülen hata". Her adımda tek doğru seçenek (d: 1) vardır. */
const SORULAR = [
  {
    id: 'park', sinif: 9, unite: 'Kuvvet ve Hareket', kod: 'FİZ.9.2.6', konu: '9.2.5', baslik: 'Parkta koşu',
    klasik: { s: 'Bir koşucu 140 m’lik yolu 40 s’de koşuyor. Koşucunun ortalama sürati kaç m/s’dir?', c: '3,5 m/s' },
    metin: ['Elif, kenar uzunlukları 80 m ve 60 m olan dikdörtgen biçimli parkın çevresinde koşuyor. K köşesinden başlıyor; şekildeki yönde L, M ve N köşelerinden geçip yeniden K’ye dönüyor. Telefonundaki koşu uygulaması, her köşeden geçtiği anı kaydediyor.'],
    sekil: { src: 'img/koc/park.webp', w: 873, h: 480, alt: 'KLMN dikdörtgeni biçiminde park. KL kenarı 80 m, LM kenarı 60 m. Koşu yönü K’den L’ye, oradan M’ye doğru.' },
    tablo: { bas: ['Köşe', 'K', 'L', 'M', 'N', 'K'], satir: [['Geçen süre (s)', '0', '25', '40', '65', '80']] },
    ek: ['Uygulama, K’den M’ye kadar olan bölüm için ekranda “Ortalama hız: 3,5 m/s” yazıyor.'],
    kok: 'Buna göre aşağıdaki ifadelerden hangileri doğrudur?',
    oncul: ['Elif K’den M’ye gelene kadar 140 m yol almış, 100 m yer değiştirmiştir.', 'Uygulamanın gösterdiği 3,5 m/s, fizikteki tanımıyla Elif’in K–M arasındaki ortalama hızının büyüklüğüdür.', 'Elif turu tamamlayıp K’ye döndüğünde, turun tamamı için ortalama hızı sıfırdır.'],
    sec: ['Yalnız I', 'Yalnız III', 'I ve II', 'I ve III', 'I, II ve III'], dogru: 3,
    adimlar: [
      [{ t: 'Üç ifadenin her birini verilere göre tek tek sınamamı.', d: 1, g: 'Evet. Öncüllü soruda hesap bir kez yapılmaz; her ifade ayrı sınanır.' },
       { t: 'Elif’in ortalama süratini hesaplamamı.', g: 'Bu, alıştığın sorunun istediği. Burada 3,5 m/s sana verilmiş; senden istenen, bu değerin ne olduğunu sorgulaman.' },
       { t: 'Turun kaç saniye sürdüğünü bulmamı.', g: 'Bu tabloda zaten yazıyor: 80 s. Soru bunu sormuyor.' }],
      [{ t: 'Kenar uzunluklarını şekilden (80 m ve 60 m), K ve M’den geçiş anlarını tablodan (0 s ve 40 s).', d: 1, g: 'Doğru. Yol ve yer değiştirme şekilden, süre tablodan geliyor.' },
       { t: 'Yalnızca uygulamanın yazdığı 3,5 m/s’yi; gerisi gerekmez.', g: 'Uygulamanın yazdığı değer, sınaman gereken şeyin kendisi. Onu doğru kabul edersen II. ifadeyi sınayamazsın.' },
       { t: 'N köşesinden geçiş anını (65 s).', g: 'N köşesi K–M bölümünde yok; 65 s bu ifadelerin hiçbirinde işe yaramıyor.' }],
      [{ t: 'Uygulamanın “ortalama hız” dediği değeri sorgulamadan fizikteki ortalama hız saymak.', d: 1, g: 'Tam olarak bu. 140 m / 40 s = 3,5 m/s alınan yoldan hesaplanır, yani ortalama sürattir. Ortalama hız yer değiştirmeden bulunur: 100 m / 40 s = 2,5 m/s.' },
       { t: 'Parkın alanını hesaba katmamak.', g: 'Alan bu soruda hiç kullanılmıyor. Dikdörtgenin işe yarayan özelliği, K–M arasının bir dik üçgenin hipotenüsü olması.' },
       { t: 'Süreleri dakikaya çevirmemek.', g: 'Çevirmeye gerek yok: uzunluklar metre, süreler saniye, istenen m/s.' }]
    ],
    cozum: ['<b>I doğru.</b> Alınan yol 80 + 60 = 140 m. Yer değiştirme K’den M’ye çizilen doğru parçasıdır; kenarları 60 m ve 80 m olan dik üçgenin hipotenüsü 100 m’dir.', '<b>II yanlış.</b> 140 m / 40 s = 3,5 m/s alınan yolun süreye oranıdır, yani ortalama sürattir. Ortalama hızın büyüklüğü yer değiştirmeden bulunur: 100 m / 40 s = 2,5 m/s.', '<b>III doğru.</b> Tur bittiğinde Elif başladığı noktadadır; yer değiştirme sıfır olduğu için ortalama hız da sıfırdır.'],
    olculen: 'Günlük dilde “hız” denen değerin fizikte hangi niceliğe karşılık geldiğini veriden ayırt etmek.'
  },
  {
    id: 'dinamometre', sinif: 9, unite: 'Akışkanlar', kod: 'FİZ.9.3.5', konu: '9.3.5', baslik: 'Dinamometre deneyi',
    klasik: { s: 'Hacmi 200 cm³ olan bir cisim suya tamamen batırılıyor. Cisme etki eden kaldırma kuvveti kaç N’dir? (d<sub>su</sub> = 1 g/cm³, g = 10 m/s²)', c: '2 N' },
    metin: ['Zeynep, kaldırma kuvvetinin nelere bağlı olduğunu araştırıyor. Metal bir bloğu dinamometreye asıp önce havada, sonra farklı biçimlerde suya daldırarak tartıyor. Dinamometrenin dört durumda gösterdiği değerler şekildeki gibidir.'],
    sekil: { src: 'img/koc/dinamometre.webp', w: 1027, h: 499, alt: 'Dinamometreye asılı blok dört durumda: havada 5,0 N; yarısı suda 4,0 N; tamamı suda 3,0 N; daha derinde 3,0 N.' },
    kok: 'Zeynep <u>yalnızca bu ölçümlere dayanarak</u> aşağıdaki sonuçlardan hangilerine ulaşabilir?',
    oncul: ['Cismin sıvıya batan hacmi arttıkça kaldırma kuvveti artar.', 'Tamamen batmış bir cisme etki eden kaldırma kuvveti, cismin bulunduğu derinliğe bağlı değildir.', 'Kaldırma kuvveti cismin ağırlığıyla doğru orantılıdır.'],
    sec: ['Yalnız I', 'Yalnız II', 'I ve II', 'II ve III', 'I, II ve III'], dogru: 2,
    adimlar: [
      [{ t: 'Bu dört ölçümden hangi sonuçların çıkarılabileceğini.', d: 1, g: 'Evet. “Yalnızca bu ölçümlere dayanarak” sorunun anahtarı: deneyin göstermediği bir şey cevap olamaz.' },
       { t: 'Kaldırma kuvvetinin kaç newton olduğunu.', g: 'Onu bulacaksın, ama ara adım olarak. Soru senden sayı değil, sonuç çıkarmanı istiyor.' },
       { t: 'Bloğun hangi metalden yapıldığını.', g: 'Metalin türü verilmemiş ve gerekmiyor.' }],
      [{ t: 'Havadaki değerden sudaki değeri çıkararak: 5,0 − 4,0 = 1,0 N ve 5,0 − 3,0 = 2,0 N.', d: 1, g: 'Doğru. Dinamometre sudayken daha az gösteriyorsa, aradaki fark kaldırma kuvvetidir.' },
       { t: 'Dinamometrenin sudayken gösterdiği değer kaldırma kuvvetidir: 4,0 N ve 3,0 N.', g: 'Dinamometre ipteki gerilmeyi gösterir. Kaldırma kuvveti, cismin suya girince ne kadar “hafiflediğidir”.' },
       { t: 'Kaplardaki su miktarından.', g: 'Su miktarı verilmemiş; gerekmiyor da.' }],
      [{ t: 'Deneyde hiç değiştirilmeyen bir şey (cismin ağırlığı) hakkında sonuç çıkarmak.', d: 1, g: 'Evet. Tek bir cisim kullanılmış, ağırlık hep 5,0 N. Ağırlığın etkisi hakkında bu ölçümlerden bir şey söylenemez; III. ifadeye ulaşılamaz.' },
       { t: 'Suyun yoğunluğunu hesaba katmamak.', g: 'Yoğunluğa ihtiyaç yok; kaldırma kuvvetini ölçümlerin farkından okuyorsun.' },
       { t: 'Son iki ölçümün aynı çıkmasını önemsememek.', g: 'Tersine, o iki ölçüm çok önemli: cisim tamamen battıktan sonra derinlik arttı ama kaldırma kuvveti değişmedi. II. ifade bunu söylüyor. Asıl hata başka yerde.' }]
    ],
    cozum: ['Kaldırma kuvveti, havadaki ölçümle sudaki ölçümün farkıdır: yarısı sudayken 5,0 − 4,0 = 1,0 N; tamamı sudayken 5,0 − 3,0 = 2,0 N; daha derindeyken yine 2,0 N.', '<b>I’e ulaşılır.</b> Batan hacim iki katına çıkınca kaldırma kuvveti de 1,0 N’den 2,0 N’ye çıkmıştır.', '<b>II’ye ulaşılır.</b> Cisim tamamen battıktan sonra derinlik artmış, kaldırma kuvveti değişmemiştir.', '<b>III’e ulaşılamaz.</b> Deneyde tek bir cisim kullanılmıştır; ağırlık hiç değiştirilmediği için ağırlığın etkisi hakkında bu ölçümlerden sonuç çıkmaz.'],
    olculen: 'Bir deneyde hangi değişkenin değiştirildiğini görmek ve verinin desteklemediği sonucu elemek.'
  },
  {
    id: 'fren', sinif: 10, unite: 'Kuvvet ve Hareket', kod: 'FİZ.10.1.3', konu: '10.1.3', baslik: 'Fren testi',
    klasik: { s: '20 m/s hızla giden bir araç, 5 m/s² büyüklüğünde sabit ivmeyle yavaşlıyor. Araç kaç metre sonra durur?', c: '40 m' },
    metin: ['Bir sürücü kursunda fren testi yapılıyor. Araç düz yolda 20 m/s (72 km/sa) sabit hızla giderken sürücü t = 0 anında yoldaki engeli fark ediyor. Frene basana kadar araç aynı hızla ilerliyor, sonra sabit ivmeyle yavaşlayıp duruyor. Aracın hız–zaman grafiği şekildeki gibidir.'],
    sekil: { src: 'img/koc/fren.webp', w: 918, h: 612, alt: 'Hız–zaman grafiği: 0 ile 0,5 s arasında hız 20 m/s sabit (tepki süresi); 0,5 s ile 4,5 s arasında 20 m/s’den sıfıra düzgün azalıyor (fren).' },
    kok: 'Aracın engele çarpmadan durabilmesi için, sürücü engeli fark ettiği anda engel <u>en az</u> kaç metre uzakta olmalıdır?',
    sec: ['40', '50', '60', '80', '90'], dogru: 1,
    adimlar: [
      [{ t: 'Sürücünün engeli fark ettiği andan aracın durduğu ana kadar alınan toplam yolu.', d: 1, g: 'Evet. Sayaç frene basıldığında değil, engel fark edildiğinde başlıyor.' },
       { t: 'Yalnızca fren sırasında alınan yolu.', g: 'Soru “engeli fark ettiği anda” diyor. Fark etmekle frene basmak arasında araç yol almaya devam ediyor.' },
       { t: 'Aracın yavaşlama ivmesini.', g: 'İvme grafikten bulunabilir, ama soru mesafe soruyor; ivmeye ihtiyacın bile yok.' }],
      [{ t: 'Hız–zaman grafiğinin altındaki alandan.', d: 1, g: 'Doğru. Hız–zaman grafiğinde alan, alınan yolu verir.' },
       { t: 'Grafiğin eğiminden.', g: 'Eğim ivmeyi verir. Alınan yol, grafiğin altındaki alandır.' },
       { t: 'Grafiğin sıfıra indiği andan (4,5 s).', g: '4,5 s durma süresidir; mesafe değil.' }],
      [{ t: 'İlk 0,5 saniyede alınan yolu unutup yalnızca fren mesafesini hesaplamak.', d: 1, g: 'Evet. Yalnızca fren bölümünü hesaplayan 40 m bulur; o da seçeneklerde var. Tepki süresinde araç 20 × 0,5 = 10 m daha gider.' },
       { t: '72 km/sa değerini m/s’ye çevirmemek.', g: 'Çevrilmiş hâli zaten verilmiş: 20 m/s. Grafik de m/s ile çizilmiş.' },
       { t: 'Grafiğin 4,5 s ile 5 s arasını hesaba katmamak.', g: 'Araç 4,5 s’de duruyor; sonrasında hız sıfır, alan yok.' }]
    ],
    cozum: ['Hız–zaman grafiğinin altındaki alan alınan yolu verir.', 'Tepki süresinde (0–0,5 s): 20 × 0,5 = 10 m.', 'Fren sırasında (0,5–4,5 s): 20 × 4 / 2 = 40 m.', 'Toplam durma mesafesi 10 + 40 = <b>50 m</b>’dir. 40 m, tepki süresinde alınan yolu hesaba katmayanların bulduğu değerdir.'],
    olculen: 'Gerçek bir durumu grafikten okuyup hareketin iki ayrı evresini birlikte değerlendirmek.'
  },
  {
    id: 'vinc', sinif: 10, unite: 'Enerji', kod: 'FİZ.10.2.2', konu: '10.2.2', baslik: 'İki vinç',
    klasik: { s: '600 kg kütleli bir yük, 20 s’de 10 m yükseğe sabit hızla çıkarılıyor. Yükü kaldıran motorun gücü kaç watt’tır? (g = 10 m/s²)', c: '3000 W' },
    metin: ['Bir şantiyede X ve Y vinçleri, yükleri sabit hızla düşey doğrultuda yukarı kaldırıyor. Vinçlerin birer kaldırma işlemine ait bilgiler tablodaki gibidir. (g = 10 m/s²)'],
    tablo: { bas: ['Vinç', 'Yükün kütlesi (kg)', 'Kaldırma yüksekliği (m)', 'Süre (s)'], satir: [['X', '600', '10', '20'], ['Y', '400', '15', '25']] },
    kok: 'Buna göre aşağıdaki ifadelerden hangileri doğrudur?',
    oncul: ['İki vincin yük üzerinde yaptığı iş eşittir.', 'X vincinin bu işlemdeki gücü, Y vincininkinden büyüktür.', 'Yüklerin kazandığı yer çekimi potansiyel enerjileri eşittir.'],
    sec: ['Yalnız I', 'Yalnız II', 'I ve II', 'II ve III', 'I, II ve III'], dogru: 4,
    adimlar: [
      [{ t: 'Üç ifadeyi tablodaki verilerle tek tek sınamamı.', d: 1, g: 'Evet. İş, güç ve potansiyel enerji için üç ayrı karşılaştırma yapacaksın.' },
       { t: 'Yalnızca hangi vincin daha güçlü olduğunu.', g: 'Bu yalnızca II. ifade. Diğer ikisi iş ve enerjiyle ilgili.' },
       { t: 'Yüklerin hangi hızla kaldırıldığını.', g: 'Hız sorulmuyor. “Sabit hızla” bilgisi, vincin uyguladığı kuvvetin yükün ağırlığına eşit olduğunu söylemek için verilmiş.' }],
      [{ t: 'İş için kütle ve yükseklik sütunları (W = m·g·h); süre sütunu yalnızca güç için.', d: 1, g: 'Doğru. Aynı yükü aynı yüksekliğe yavaş da çıkarsan hızlı da çıkarsan iş aynıdır. Süre gücü belirler.' },
       { t: 'İş için üç sütunun üçü de.', g: 'Süre işi değiştirmez. İş m·g·h’dir; süre, bu işin ne kadar çabuk yapıldığını, yani gücü belirler.' },
       { t: 'İş için yalnızca kütle sütunu.', g: 'Ağır yük daha az yükseğe çıkarılmış olabilir; yükseklik olmadan iş bulunmaz.' }],
      [{ t: 'Kütleler ve yükseklikler farklı diye işleri hesaplamadan farklı saymak.', d: 1, g: 'Evet. Çarpımlar eşit çıkıyor: 600 × 10 = 400 × 15. İkisinde de iş 60 000 J.' },
       { t: 'g değerini kullanmayı unutmak.', g: 'g iki vinçte de aynı çarpan; unutsan bile karşılaştırma değişmez. Asıl tuzak bu değil.' },
       { t: 'Süreleri dakikaya çevirmemek.', g: 'Çevirmeye gerek yok; watt, joule bölü saniyedir.' }]
    ],
    cozum: ['Sabit hızla kaldırmada vincin yaptığı iş W = m·g·h’dir. X için 600 × 10 × 10 = 60 000 J; Y için 400 × 10 × 15 = 60 000 J. <b>I doğru.</b>', 'Güç P = W / t’dir. X için 60 000 / 20 = 3000 W; Y için 60 000 / 25 = 2400 W. <b>II doğru.</b>', 'Yüklerin kazandığı potansiyel enerji m·g·h’dir ve ikisinde de 60 000 J’dür. <b>III doğru.</b>'],
    olculen: 'Tablodaki verilerden iş ile gücü ayırt etmek: aynı işi daha kısa sürede yapanın gücü büyüktür.'
  },
  {
    id: 'ucak', sinif: 11, unite: 'Kuvvet ve Hareket', kod: 'FİZ.11.1.3', konu: '11.1.2', baslik: 'Yangın uçağı',
    klasik: { s: '80 m yükseklikten yere paralel doğrultuda 50 m/s hızla fırlatılan bir cisim, yere düşene kadar yatayda kaç metre yol alır? (g = 10 m/s²)', c: '200 m' },
    metin: ['Orman yangınına müdahale eden bir uçak, yerden 80 m yükseklikte, yere paralel doğrultuda 50 m/s sabit hızla uçuyor. Pilot, taşıdığı suyu yangının tam üzerine düşecek şekilde bırakmak istiyor. (Hava direnci önemsenmiyor; g = 10 m/s².)'],
    sekil: { src: 'img/koc/ucak.webp', w: 1109, h: 504, alt: 'Yerden 80 m yükseklikte 50 m/s hızla sağa doğru uçan uçak; ileride yerde yangın. Uçağın altındaki nokta ile yangın arasındaki yatay uzaklık d soruluyor.' },
    kok: 'Buna göre pilot suyu ne zaman bırakmalıdır ve bunun nedeni nedir?',
    sec: ['Yangına yatayda 200 m kala; çünkü su bırakıldıktan sonra da yatayda 50 m/s hızla ilerlemeyi sürdürür.', 'Tam yangının üzerindeyken; çünkü bırakılan su yalnızca düşey doğrultuda hareket eder.', 'Yangını 200 m geçtikten sonra; çünkü su bırakıldığı anda geriye doğru savrulur.', 'Yangına yatayda 400 m kala; çünkü su düşerken yatayda da hızlanır.', 'Yangına yatayda 100 m kala; çünkü suyun yatay hızı düşerken giderek azalır.'], dogru: 0, uzun: true,
    adimlar: [
      [{ t: 'Suyun nerede bırakılacağını ve bunun nedenini; ikisi birlikte doğru olmalı.', d: 1, g: 'Evet. Seçeneklerin her birinde bir sayı ve bir gerekçe var. Sayı doğru, gerekçe yanlışsa seçenek yanlıştır.' },
       { t: 'Yalnızca suyun yere kaç saniyede düşeceğini.', g: 'Süreyi bulacaksın, ama ara adım olarak. Soru yeri ve nedeni soruyor.' },
       { t: 'Uçağın hızını.', g: 'Hız verilmiş: 50 m/s.' }],
      [{ t: '50 m/s sabit hızla ilerlemeyi sürdürür; yatayda onu yavaşlatan ya da hızlandıran bir kuvvet yok.', d: 1, g: 'Doğru. Su bırakıldığı anda uçağın yatay hızına sahiptir ve hava direnci önemsenmediği için bu hız değişmez.' },
       { t: 'Yatay hızı sıfırlanır; dümdüz aşağı düşer.', g: 'Su bırakıldığı anda uçakla aynı hızla ilerliyordur. Onu yatayda durduracak bir kuvvet yok.' },
       { t: 'Düşerken yatayda da hızlanır.', g: 'Yer çekimi yalnızca düşey doğrultuda etki eder; yatay hız değişmez.' }],
      [{ t: 'Suyun, bırakıldığı noktanın tam altına düşeceğini sanmak.', d: 1, g: 'Evet. Su düşerken ilerlemeye devam eder. Yangının tam üzerinde bırakılırsa 200 m ileriye düşer.' },
       { t: 'Suyun kütlesinin verilmemesini eksik saymak.', g: 'Kütle gerekmiyor; hava direnci yokken düşme süresi kütleye bağlı değildir.' },
       { t: 'Hava direncini hesaba katmamak.', g: 'Soru hava direncinin önemsenmediğini söylüyor; katmaman doğru.' }]
    ],
    adim2: 'Su bırakıldıktan sonra yatay doğrultuda nasıl hareket eder?',
    cozum: ['Su bırakıldığı anda uçakla aynı yatay hıza sahiptir. Hava direnci önemsenmediği için yatayda suya kuvvet etki etmez; yatay hız 50 m/s olarak kalır.', 'Düşey doğrultuda su serbest düşme yapar: h = ½·g·t² → 80 = 5·t² → t = 4 s.', 'Bu sürede yatayda alınan yol 50 × 4 = 200 m’dir. Pilot suyu yangına yatayda <b>200 m kala</b> bırakmalıdır.'],
    olculen: 'İki boyuttaki hareketi yatay ve düşey bileşenlerine ayırıp sonucu gerekçesiyle birlikte seçmek.'
  },
  {
    id: 'asansor', sinif: 11, unite: 'Kuvvet ve Hareket', kod: 'FİZ.11.1.5', konu: '11.1.3', baslik: 'Asansördeki tartı',
    klasik: { s: '50 kg kütleli bir kişi, 2 m/s² büyüklüğünde ivmeyle yukarı doğru hızlanan asansörde tartının üzerinde duruyor. Tartının gösterdiği değer kaç N’dir? (g = 10 m/s²)', c: '600 N' },
    metin: ['Kütlesi 50 kg olan Ali, bir alışveriş merkezinin asansöründe yere konmuş bir tartının üzerinde duruyor. Tartı, üzerine uygulanan kuvveti newton cinsinden gösteriyor. Asansör zemin kattan yukarı doğru harekete geçiyor; hız–zaman grafiği şekildeki gibidir. (g = 10 m/s²)'],
    sekil: { src: 'img/koc/asansor.webp', w: 903, h: 589, alt: 'Hız–zaman grafiği: I. aralıkta (0–2 s) hız sıfırdan 4 m/s’ye düzgün artıyor; II. aralıkta (2–6 s) 4 m/s sabit; III. aralıkta (6–8 s) sıfıra düzgün azalıyor.' },
    kok: 'Buna göre tartının I, II ve III zaman aralıklarında gösterdiği değerler hangi seçenekteki gibidir?',
    sec: ['500 N · 500 N · 500 N', '600 N · 500 N · 400 N', '400 N · 500 N · 600 N', '600 N · 600 N · 400 N', '500 N · 600 N · 500 N'], dogru: 1, secBas: 'I · II · III',
    adimlar: [
      [{ t: 'Tartının üç zaman aralığında gösterdiği değeri; her aralık ayrı.', d: 1, g: 'Evet. Üç aralık için üç ayrı değer bulacaksın.' },
       { t: 'Ali’nin ağırlığını.', g: 'Ağırlık hep 500 N’dir ve değişmez. Soru tartının gösterdiği değeri, yani tartının Ali’ye uyguladığı tepki kuvvetini soruyor.' },
       { t: 'Asansörün kaç metre yükseldiğini.', g: 'O, grafiğin altındaki alandan bulunurdu; ama sorulmuyor.' }],
      [{ t: 'Her aralıkta grafiğin eğimini, yani ivmeyi: +2, 0 ve −2 m/s².', d: 1, g: 'Doğru. Hız–zaman grafiğinde eğim ivmedir; tartının göstereceği değeri de ivme belirler.' },
       { t: 'Her aralıktaki hızı; hız büyükse tartı daha çok gösterir.', g: 'Tartının gösterdiği değer hıza değil ivmeye bağlıdır. II. aralıkta hız en büyük, ama ivme sıfır; tartı 500 N gösterir.' },
       { t: 'Grafiğin altındaki alanı.', g: 'Alan alınan yolu verir. Kuvvet için ivme gerekir.' }],
      [{ t: 'Asansör yukarı gidiyor diye tartının hep 500 N’den büyük göstereceğini sanmak.', d: 1, g: 'Evet. III. aralıkta asansör hâlâ yukarı gidiyor ama yavaşlıyor; ivme aşağı yönlü ve tartı 400 N gösteriyor. Belirleyici olan hareketin yönü değil, ivmenin yönü.' },
       { t: 'g’yi 10 yerine 9,8 almamak.', g: 'Soru g’yi 10 m/s² vermiş.' },
       { t: 'Tartının kendi kütlesini hesaba katmamak.', g: 'Tartının kütlesi verilmemiş ve gerekmiyor; tartı yalnızca Ali’nin ona uyguladığı kuvveti gösteriyor.' }]
    ],
    cozum: ['Ali’ye iki kuvvet etki eder: aşağı yönde ağırlığı (m·g = 500 N) ve yukarı yönde tartının tepki kuvveti (N). Tartı N’yi gösterir. Yukarı yön pozitif alınırsa N − m·g = m·a.', '<b>I. aralık:</b> a = (4 − 0) / 2 = +2 m/s² → N = 500 + 50 × 2 = 600 N.', '<b>II. aralık:</b> hız sabit, a = 0 → N = 500 N.', '<b>III. aralık:</b> a = (0 − 4) / 2 = −2 m/s² → N = 500 − 100 = 400 N.'],
    olculen: 'Grafiğin eğiminden ivmeyi bulup serbest cisim diyagramıyla her evreyi ayrı yorumlamak.'
  }
];
