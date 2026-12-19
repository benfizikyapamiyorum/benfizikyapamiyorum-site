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
    id: 'ozisi', sinif: 9, unite: 'Enerji', kod: 'FİZ.9.4.2', konu: '9.4.2', baslik: 'Su mu, yağ mı?',
    klasik: { s: '500 g suyun sıcaklığını 20 °C’den 38 °C’ye çıkarmak için kaç joule ısı gerekir? (c<sub>su</sub> = 4,2 J/g·°C)', c: '37 800 J' },
    metin: ['Mert, yemek yaparken yağın sudan çok daha çabuk kızdığını fark ediyor ve bunu denemek istiyor. Özdeş iki ocakta, özdeş iki tencerede 500 g su ile 500 g zeytinyağını aynı anda ısıtıyor ve sıcaklıklarını her dakika ölçüyor. Ocaklar eşit sürede eşit ısı veriyor; tencerelerin aldığı ısı ve çevreye giden ısı önemsenmiyor. Ölçümler grafikteki gibidir.'],
    sekil: { src: 'img/koc/ozisi.webp', w: 922, h: 632, alt: 'Sıcaklık–zaman grafiği: iki sıvı da 20 °C’den başlıyor. Su 1., 2. ve 3. dakikada 26, 32 ve 38 °C’ye; zeytinyağı 32, 44 ve 56 °C’ye çıkıyor.' },
    kok: 'Buna göre aşağıdakilerden hangisi doğrudur?',
    sec: ['Zeytinyağının öz ısısı, suyun öz ısısının yaklaşık yarısıdır.', 'İlk 3 dakikada zeytinyağı sudan daha fazla ısı almıştır.', 'Tenceredeki suyun ısı sığası, zeytinyağınınkinden küçüktür.', 'Sıvıların kütleleri iki katına çıkarılsaydı sıcaklık artışları değişmezdi.', 'Zeytinyağı daha hızlı ısındığı için öz ısısı daha büyüktür.'], dogru: 0, uzun: true,
    adimlar: [
      [{ t: 'Beş ifadeden, grafiğe ve deneyin koşullarına uyan tek doğruyu.', d: 1, g: 'Evet. Burada bir sayı bulmuyorsun; her seçeneği grafikle ve “özdeş ocak, eşit kütle” bilgisiyle sınayacaksın.' },
       { t: 'Suyu 38 °C’ye çıkarmak için gereken ısıyı joule cinsinden.', g: 'Bu, alıştığın sorunun istediği. Burada öz ısılar verilmemiş; senden iki sıvıyı karşılaştırman isteniyor.' },
       { t: 'Zeytinyağının kaçıncı dakikada 50 °C’yi geçtiğini.', g: 'Grafikten okunabilir, ama hiçbir seçenek bunu sormuyor.' }],
      [{ t: 'Aldıkları ısı eşit (özdeş ocak, eşit süre), kütleler eşit; sıcaklık artışları grafikten: su 18 °C, zeytinyağı 36 °C.', d: 1, g: 'Doğru. Q = m·c·ΔT bağıntısında Q ve m iki sıvıda eşit; geriye öz ısı ile sıcaklık artışının ters orantısı kalıyor.' },
       { t: 'Zeytinyağının çizgisi daha dik; daha çok ısı aldığını eğimden okurum.', g: 'Eğim, sıcaklığın ne kadar hızlı arttığını gösterir; alınan ısıyı değil. Ocaklar özdeş olduğu için iki sıvı da her dakika eşit ısı alıyor.' },
       { t: 'Önce suyun öz ısısını (4,2 J/g·°C) bilmem gerekir; o olmadan karşılaştırma yapılamaz.', g: 'Karşılaştırma için sayıya gerek yok. Isı ve kütle eşitse öz ısıların oranı, sıcaklık artışlarının ters oranıdır.' }],
      [{ t: 'Hızlı ısınan sıvının öz ısısının büyük olduğunu sanmak.', d: 1, g: 'Evet. Öz ısısı büyük olan madde, aynı ısıyla daha az ısınır. Zeytinyağı aynı ısıyla iki kat ısındığına göre öz ısısı suyunkinin yarısıdır: E yanlış, A doğru.' },
       { t: 'Dakikaları saniyeye çevirmemek.', g: 'Süre iki sıvı için aynı; birimini çevirmek karşılaştırmayı değiştirmez.' },
       { t: 'Tencerelerin aldığı ısıyı hesaba katmamak.', g: 'Metin, tencerelerin aldığı ısının önemsenmediğini söylüyor; katmaman doğru.' }]
    ],
    cozum: ['Ocaklar özdeş olduğundan iki sıvı 3 dakikada eşit ısı almıştır (<b>B yanlış</b>).', 'Q = m·c·ΔT bağıntısında Q ve m eşit olduğuna göre, sıcaklığı az artan sıvının öz ısısı büyüktür. Su 18 °C, zeytinyağı 36 °C ısınmıştır; zeytinyağının öz ısısı suyunkinin yarısıdır (<b>A doğru</b>, E yanlış).', 'Kütleler eşit olduğundan ısı sığası (m·c) suda daha büyüktür (C yanlış). Kütle iki katına çıkarsa aynı ısıyla sıcaklık artışı yarıya iner (D yanlış).'],
    olculen: 'Grafikten iki değişkeni karşılaştırıp matematiksel modeldeki orantıyı yorumlamak.'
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
    id: 'direnc', sinif: 10, unite: 'Elektrik', kod: 'FİZ.10.3.3 · FİZ.10.3.4', konu: '10.3.4', baslik: 'İki direnç',
    klasik: { s: '20 Ω ve 10 Ω’luk iki direnç paralel bağlanıp 6 V’luk üretecin uçlarına takılıyor. Ana koldan geçen akım kaç amperdir?', c: '0,9 A' },
    metin: ['Deniz, laboratuvarda X ve Y dirençlerini sırayla ayarlanabilir bir güç kaynağına bağlıyor; uçlarındaki potansiyel farkı değiştirip her seferinde dirençten geçen akımı ölçüyor. Ölçümlerinden çizdiği grafik şekildeki gibidir.'],
    sekil: { src: 'img/koc/direnc.webp', w: 906, h: 632, alt: 'Potansiyel fark–akım grafiği. X doğrusu 0,1 A’de 2 V, 0,2 A’de 4 V, 0,3 A’de 6 V noktalarından; Y doğrusu 0,2 A’de 2 V, 0,4 A’de 4 V, 0,6 A’de 6 V noktalarından geçiyor.' },
    ek: ['Deniz daha sonra bu iki direnci birbirine paralel bağlayıp 6 V’luk bir üretecin uçlarına takıyor. (Üretecin iç direnci önemsenmiyor.)'],
    kok: 'Bu durumda üreteçten çekilen toplam akım kaç amperdir?',
    sec: ['0,2', '0,3', '0,6', '0,9', '1,8'], dogru: 3,
    adimlar: [
      [{ t: 'Paralel bağlı iki direnç için üreteçten çekilen toplam akımı.', d: 1, g: 'Evet. Sorulan, ana koldan geçen akım; yani iki dirençten geçen akımların toplamı.' },
       { t: 'X ve Y dirençlerinin kaç ohm olduğunu.', g: 'Dirençleri bulabilirsin ama şart değil; soru akım soruyor ve grafik akımı doğrudan veriyor.' },
       { t: 'Hangi direncin daha büyük olduğunu.', g: 'Bu yalnızca ara bir bilgi; soru sayısal bir akım istiyor.' }],
      [{ t: 'Paralel bağlı her direncin uçlarında 6 V olduğu için grafikte 6 V’a karşılık gelen akımları: X için 0,3 A, Y için 0,6 A.', d: 1, g: 'Doğru. Paralel bağlamada her kolun gerilimi üretecin gerilimine eşittir; grafik her direncin 6 V’ta ne kadar akım geçirdiğini gösteriyor.' },
       { t: 'Grafikte 3 V’a karşılık gelen akımları; çünkü 6 V iki dirence paylaşılır.', g: 'Gerilim seri bağlamada paylaşılır. Paralel bağlamada her direncin uçlarında 6 V vardır.' },
       { t: 'Doğruların eğimini; akım eğimden bulunur.', g: 'Bu grafikte eğim (V/I) direnci verir. Akım yatay eksenden okunur.' }],
      [{ t: 'Paralel devreyi seri gibi hesaplayıp dirençleri toplamak.', d: 1, g: 'Evet. Seri sanan, eşdeğer direnci 20 + 10 = 30 Ω alıp 6 / 30 = 0,2 A bulur; bu değer A seçeneğinde var. Paralelde akımlar toplanır: 0,3 + 0,6 = 0,9 A.' },
       { t: 'Akımı miliampere çevirmemek.', g: 'Seçenekler amper cinsinden; çevirmeye gerek yok.' },
       { t: 'Üretecin iç direncini hesaba katmamak.', g: 'Soru iç direncin önemsenmediğini söylüyor; katmaman doğru.' }]
    ],
    cozum: ['Paralel bağlı dirençlerin her birinin uçlarındaki potansiyel fark üretecinkine, yani 6 V’a eşittir.', 'Grafikten 6 V’ta X direncinden 0,3 A, Y direncinden 0,6 A geçtiği okunur.', 'Toplam akım 0,3 + 0,6 = <b>0,9 A</b>’dir. (Grafiğin eğiminden dirençler de bulunabilir: X için 6 / 0,3 = 20 Ω, Y için 6 / 0,6 = 10 Ω.)'],
    olculen: 'Direnç değerleri verilmeden, deney grafiğinden gereken bilgiyi okuyup devreye uygulamak.'
  },
  {
    id: 'yay', sinif: 10, unite: 'Dalgalar', kod: 'FİZ.10.4.4', konu: '10.4.4', baslik: 'Yaydaki dalga',
    klasik: { s: 'Frekansı 4 Hz, dalga boyu 0,5 m olan bir yay dalgasının yayılma sürati kaç m/s’dir?', c: '2 m/s' },
    metin: ['Fizik laboratuvarında bir grup öğrenci, uzun bir sarmal yayın bir ucunu duvara sabitliyor ve diğer ucundan elle dalgalar üretiyor. Yayın gerginliğini ve elin titreşim frekansını değiştirerek oluşan dalgaların dalga boyunu ölçüyorlar.'],
    tablo: { bas: ['Deney', 'Yayın gerginliği', 'Frekans (Hz)', 'Dalga boyu (m)'], satir: [['1', 'az', '2', '1,0'], ['2', 'az', '4', '0,5'], ['3', 'fazla', '2', '2,0']] },
    kok: 'Bu ölçümlere göre aşağıdaki ifadelerden hangileri doğrudur?',
    oncul: ['Frekans artırıldığında dalganın yayılma sürati artar.', 'Yayın gerginliği artırıldığında dalganın yayılma sürati artar.', 'Aynı gerginlikte frekans iki katına çıkarıldığında dalga boyu yarıya iner.'],
    sec: ['Yalnız I', 'Yalnız II', 'I ve II', 'I ve III', 'II ve III'], dogru: 4,
    adimlar: [
      [{ t: 'Üç ifadeyi tablodaki deneylerle tek tek sınamamı.', d: 1, g: 'Evet. Her ifade için uygun iki deneyi seçip karşılaştıracaksın.' },
       { t: 'Dalganın yayılma süratinin kaç m/s olduğunu.', g: 'Süratleri hesaplayacaksın, ama ara adım olarak. Soru hangi ifadelerin doğru olduğunu soruyor.' },
       { t: 'Yayın boyunu.', g: 'Yayın boyu verilmemiş ve gerekmiyor.' }],
      [{ t: 'Her ifade için yalnız bir değişkeni farklı olan iki deneyi: frekansın etkisi için 1 ve 2, gerginliğin etkisi için 1 ve 3.', d: 1, g: 'Doğru. Kontrollü karşılaştırmada iki deney yalnızca incelenen değişkende farklı olmalıdır.' },
       { t: 'Frekansın etkisi için 2. ve 3. deneyi.', g: '2. ve 3. deneyde hem frekans hem gerginlik farklı; sonucun hangisinden kaynaklandığını ayıramazsın.' },
       { t: 'Her deneyde yalnızca dalga boyunu; dalga boyu büyük olanın sürati büyüktür.', g: 'Sürat v = λ·f ile bulunur; dalga boyu tek başına yetmez. 2. deneyde dalga boyu küçük, ama frekans büyük olduğu için sürat 1. deneyle aynı.' }],
      [{ t: 'v = λ·f bağıntısında f var diye, frekans artınca süratin de arttığını sanmak.', d: 1, g: 'Evet. Tablo bunu çürütüyor: 1. ve 2. deneyde frekans iki katına çıkınca dalga boyu yarıya inmiş, sürat 2 m/s kalmış. Sürati frekans değil, ortam (yayın gerginliği) belirler.' },
       { t: 'Dalga boylarını santimetreye çevirmemek.', g: 'Çevirmeye gerek yok; karşılaştırma oranlarla yapılıyor.' },
       { t: 'Duvara sabitlenen ucu hesaba katmamak.', g: 'Sabit uç yansımayı etkiler, ama bu soruda yalnızca ilerleyen dalgaların ölçümleri kullanılıyor.' }]
    ],
    cozum: ['Yayılma sürati v = λ·f ile bulunur. 1. deney: 1,0 × 2 = 2 m/s; 2. deney: 0,5 × 4 = 2 m/s; 3. deney: 2,0 × 2 = 4 m/s.', '<b>I yanlış.</b> 1. ve 2. deneyde frekans iki katına çıkmış, sürat 2 m/s olarak kalmıştır.', '<b>II doğru.</b> 1. ve 3. deneyde frekans aynıdır; gerginlik artınca sürat 2 m/s’den 4 m/s’ye çıkmıştır.', '<b>III doğru.</b> 1. ve 2. deneyde gerginlik aynıdır; frekans 2 Hz’den 4 Hz’e çıkınca dalga boyu 1,0 m’den 0,5 m’ye inmiştir.'],
    olculen: 'Tablodan kontrollü karşılaştırma yapmak: her seferinde yalnızca bir değişkeni farklı olan iki deneyi seçmek.'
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
  },
  {
    id: 'havuz', sinif: 11, unite: 'Optik', kod: 'FİZ.11.3.6', konu: '11.3.5', baslik: 'Havuzun derinliği',
    klasik: { s: 'Kırma indisi 4/3 olan suyun 2 m derinliğindeki bir cisme, havadan su yüzeyine dik doğrultuda bakan gözlemci cismi kaç metre derinde görür?', c: '1,5 m' },
    metin: ['Bir otel havuzunun kenarındaki levhada “Derinlik 2,0 m” yazıyor. Selin, havuzun tabanındaki bir işarete suyun dışından, yüzeye dik doğrultuda bakıyor ve tabanın levhada yazandan daha yakın olduğunu düşünüyor. Tabandaki işaretten çıkan ışınların izlediği yol şekildeki gibidir. (Suyun kırma indisi 4/3, havanınki 1 alınır.)'],
    sekil: { src: 'img/koc/havuz.webp', w: 1008, h: 500, alt: 'Havuz kesiti: su 2,0 m derinlikte. Tabandaki işaretten çıkan iki ışın su yüzeyinde kırılıp yukarıdaki göze ulaşıyor; ışınların kesikli uzantıları tabandan yukarıda, “görünen yer” noktasında kesişiyor. Kenardaki levhada “Derinlik 2,0 m” yazıyor.' },
    kok: 'Buna göre aşağıdakilerden hangisi doğrudur?',
    sec: ['Selin tabanı 2,0 m derinde görür; çünkü yüzeye dik gelen ışın kırılmaz.', 'Selin tabanı 2,0 m’den daha derinde görür; çünkü ışık sudan havaya geçerken normale yaklaşır.', 'Selin tabanı yaklaşık 1,5 m derinde görür; havuz kırma indisi sudan büyük bir sıvıyla dolu olsaydı taban daha da yakın görünürdü.', 'Selin tabanı yaklaşık 1,5 m derinde görür; suyun içinden yukarı bakan bir dalgıç da Selin’i olduğundan daha yakın görür.', 'Selin tabanı yaklaşık 1,5 m derinde görür; havuzun gerçek derinliği 4 m olsaydı taban yine 1,5 m derinde görünürdü.'], dogru: 2, uzun: true,
    adimlar: [
      [{ t: 'Tabanın kaç metre derinde göründüğünü ve seçenekteki ikinci yargının da doğru olup olmadığını.', d: 1, g: 'Evet. Üç seçenekte sayı aynı (1,5 m); doğruyu ikinci yargı belirliyor. Bir seçenek ancak iki parçası da doğruysa doğrudur.' },
       { t: 'Yalnızca görünür derinliği hesaplamamı.', g: 'Hesap seni üç seçeneğe kadar götürür; aralarından doğruyu yargılar ayırır.' },
       { t: 'Havuzun gerçek derinliğini.', g: 'Gerçek derinlik levhada yazıyor: 2,0 m.' }],
      [{ t: 'Gerçek derinliği levhadan (2,0 m), kırma indislerini metinden alıp görünür derinliği bulmayı: 2,0 × (1 / (4/3)) = 1,5 m.', d: 1, g: 'Doğru. Yüzeye dik bakışta görünür derinlik, gerçek derinliğin n<sub>gözlemcinin ortamı</sub> / n<sub>cismin ortamı</sub> katıdır.' },
       { t: 'Gerçek derinliği suyun kırma indisiyle çarpmayı: 2,0 × 4/3.', g: 'Bu yaklaşık 2,7 m verir; taban daha derinde görünür demek olur. Işık sudan havaya çıkarken normalden uzaklaştığı için taban yakın görünür; oran 3/4’tür.' },
       { t: 'Şekildeki “görünen yer” noktasının yerini cetvelle ölçmeyi.', g: 'Şekiller ölçekli çizilmek zorunda değildir; değeri bağıntıyla bulursun.' }],
      [{ t: 'Sayısı doğru diye ilk gördüğün 1,5 m’li seçeneği işaretlemek.', d: 1, g: 'Evet. C, D ve E’de sayı aynı. D’de dalgıç için ışık havadan suya geçer; dalgıç Selin’i olduğundan daha uzakta görür. E’de gerçek derinlik 4 m olsaydı taban 3 m derinde görünürdü. Yalnız C’nin ikinci yargısı doğrudur.' },
       { t: 'Havanın kırma indisini 1 almamak.', g: 'Soru havanın kırma indisini 1 almanı söylüyor.' },
       { t: 'Su yüzeyindeki dalgalanmayı hesaba katmamak.', g: 'Metinde böyle bir bilgi yok; yüzey düz kabul ediliyor.' }]
    ],
    cozum: ['Işık sudan havaya geçerken normalden uzaklaşır. Göz, kırılan ışınların uzantılarının kesiştiği noktayı görür; bu nokta gerçek yerinden daha yukarıdadır (A ve B yanlış).', 'Yüzeye dik bakışta görünür derinlik = gerçek derinlik × (n<sub>hava</sub> / n<sub>su</sub>) = 2,0 × 3/4 = 1,5 m.', 'Sıvının kırma indisi büyüdükçe bu oran küçülür, taban daha da yakın görünür (<b>C doğru</b>). Gerçek derinlik artarsa görünür derinlik de artar: 4 m için 3 m (E yanlış).', 'Dalgıç için ışık havadan suya geçer ve normale yaklaşır; dalgıç Selin’i olduğundan daha uzakta görür (D yanlış).'],
    olculen: 'Günlük bir gözlemi ışın modeliyle açıklayıp değişkenler değiştiğinde ne olacağını öngörmek.'
  }
];
