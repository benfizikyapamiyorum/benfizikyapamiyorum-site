# 1. dönem 2. yazılı için kısa notlar, sınav ipuçları ve kavram kartları (9, 10, 11).
# Kapsam: MEB konu-soru dağılım tablosu (sitedeki "1. dönem 2. yazılı soruları" sayfalarıyla aynı çıktılar).
# Anlatım ve örnekler MEB ders kitaplarıyla paralel; sayılar bizim, sonuçlar tam sayı ya da basit kesir. g = 10 m/s², π = 3.
# Her konu: not (kısa maddeler), dikkat (sınavda puan kaybettiren yerler), kart (ön yüz soru, arka yüz cevap), dene (kısa soru, cevap).

YT = 'https://www.youtube.com/channel/UC9u8yCzGjUwbFCirEBNx2og?sub_confirmation=1'

D = {}

D['9'] = dict(
    ozet='Vektörler, doğadaki temel kuvvetler, konum, yol, yer değiştirme, sürat, hız ve hareket türleri.',
    konular=[
        dict(ad='Vektörler', kod='FİZ.9.2.3 ve FİZ.9.2.4', sik='Her senaryoda var.',
             video=[('Vektörlere giriş', None), ('Vektörlerin toplanması', 'SB0FcmfLE_A'), ('Bileşenlerine ayırma ve çıkarma', None)],
             nott=[
                 'Skaler nicelik yalnızca büyüklükle ifade edilir: kütle, süre, sıcaklık, alınan yol, sürat. Vektörel nicelik büyüklük ve yönle ifade edilir: kuvvet, yer değiştirme, hız.',
                 'Aynı yönlü iki vektörün bileşkesi büyüklüklerin toplamıdır. Zıt yönlü iki vektörün bileşkesi büyüklüklerin farkıdır, yönü büyük olanın yönüdür.',
                 '<b>Uç uca ekleme:</b> ikinci vektör, birincinin ucuna taşınır. Bileşke, ilk vektörün başlangıcından son vektörün ucuna çizilir.',
                 '<b>Paralelkenar:</b> iki vektörün başlangıçları birleştirilir, paralelkenar tamamlanır. Bileşke, ortak başlangıçtan çıkan köşegendir.',
                 '<b>Bileşenlerine ayırma:</b> her vektör bir yatay, bir düşey parçaya ayrılır. Yatay parçalar kendi arasında, düşey parçalar kendi arasında toplanır.',
                 '<b>Çıkarma:</b> A − B işlemi, A ile −B’nin toplamıdır. −B, B ile aynı büyüklükte ve zıt yönlüdür.',
             ],
             dikkat=[
                 'Vektör taşınırken büyüklüğü ve yönü değişmez. Yalnızca yeri değişir.',
                 'Sonucu yazarken yönü de yaz: “5 N, doğu” gibi. Yalnızca sayı yazmak puan kaybettirir.',
                 'İki vektörün bileşkesi en çok büyüklüklerin toplamı, en az farkı kadardır. 3 N ile 4 N için bileşke 1 N ile 7 N arasındadır.',
             ],
             kart=[
                 ('3 N doğu ile 4 N doğu yönlü iki kuvvetin bileşkesi nedir?', '7 N, doğu. Aynı yönlü vektörler toplanır.'),
                 ('6 N doğu ile 4 N batı yönlü iki kuvvetin bileşkesi nedir?', '2 N, doğu. Zıt yönlü vektörler çıkarılır, yön büyük olanın yönüdür.'),
                 ('3 N doğu ile 4 N kuzey yönlü iki kuvvetin bileşkesinin büyüklüğü kaç N’dır?', '5 N. Birbirine dik iki vektörde 3, 4, 5 üçgeni oluşur.'),
                 ('Uç uca eklemede bileşke nereden nereye çizilir?', 'İlk vektörün başlangıcından son vektörün ucuna.'),
                 ('−A vektörü ne demektir?', 'A ile aynı büyüklükte, A’ya zıt yönlü vektördür.'),
                 ('Kareli düzlemde 4 kare sağa, 3 kare yukarı giden vektörün bileşenleri nedir?', 'Yatay bileşen 4 birim, düşey bileşen 3 birim. Büyüklüğü 5 birimdir.'),
             ],
             dene=[
                 ('K vektörü 2 kare sağa ve 3 kare yukarı, L vektörü 4 kare sağa ve 1 kare aşağı gidiyor. K + L vektörünü tarif et.', 'Yatay: 2 + 4 = 6 kare sağa. Düşey: 3 − 1 = 2 kare yukarı.'),
                 ('Birbirine dik 6 N ve 8 N büyüklüğündeki iki kuvvetin bileşkesi kaç N’dır?', '10 N. 6, 8, 10 üçgeni.'),
             ]),
        dict(ad='Doğadaki temel kuvvetler', kod='FİZ.9.2.5', sik='Her senaryoda bir soru.',
             video=[],
             nott=[
                 '<b>Güçlü nükleer kuvvet:</b> proton ve nötronları bir arada tutarak atom çekirdeğinin yapısını korur. Yalnızca atom çekirdeği düzeyinde etkilidir.',
                 '<b>Elektromanyetik kuvvet:</b> elektrik yüklerinin ve manyetik kutupların etkileşimiyle oluşur. Tarağın kâğıt parçalarını çekmesi ve maglev trenlerinin hareketi bu kuvvetle olur.',
                 '<b>Zayıf nükleer kuvvet:</b> atom çekirdeğinin kararsız olmasına yol açar, proton ve nötronların başka parçacıklara dönüşmesini sağlar.',
                 '<b>Kütle çekim kuvveti:</b> iki kütlenin birbirine uyguladığı kuvvettir. Elmanın yere düşmesi, gezegenlerin Güneş etrafında dolanması ve cisimlerin ağırlığı bu kuvvetin sonucudur.',
             ],
             dikkat=[
                 'Güçlü ve zayıf nükleer kuvvet yalnızca atom çekirdeği düzeyinde etkilidir. Elektromanyetik kuvvet ve kütle çekim kuvveti çekirdeğin dışında da etkilidir.',
                 'Güçlü nükleer kuvvet çekirdeğin yapısını korur. Zayıf nükleer kuvvet çekirdeğin yapısında değişime neden olur. İkisini karıştırma.',
                 'Soruda bir olay verilir, hangi temel kuvvetle ilgili olduğu sorulur. Olaydaki anahtar kelimeyi bul: kütle, yük ya da mıknatıs, çekirdek.',
             ],
             kart=[
                 ('Daldaki elmanın yere düşmesi hangi temel kuvvetle açıklanır?', 'Kütle çekim kuvveti.'),
                 ('Protonları ve nötronları çekirdekte bir arada tutan kuvvet hangisidir?', 'Güçlü nükleer kuvvet.'),
                 ('Saça sürtülen tarağın kâğıt parçalarını çekmesi hangi temel kuvvetle açıklanır?', 'Elektromanyetik kuvvet.'),
                 ('Atom çekirdeğinin kararsız olmasına yol açan kuvvet hangisidir?', 'Zayıf nükleer kuvvet.'),
                 ('Bir cismin ağırlığının sebebi hangi temel kuvvettir?', 'Kütle çekim kuvveti.'),
                 ('Hangi iki temel kuvvet yalnızca atom çekirdeği düzeyinde etkilidir?', 'Güçlü nükleer kuvvet ve zayıf nükleer kuvvet.'),
                 ('Güneş’in merkezinde hidrojen çekirdeklerinin birleşip helyuma dönüşmesinde etkili olan kuvvet hangisidir?', 'Güçlü nükleer kuvvet.'),
             ],
             dene=[
                 ('Maglev treninin raylara değmeden ilerlemesi hangi temel kuvvetle ilgilidir?', 'Elektromanyetik kuvvet. Olay mıknatıslarla gerçekleşir.'),
                 ('Ay’ın Dünya çevresinde dolanmasını sağlayan temel kuvvet hangisidir?', 'Kütle çekim kuvveti.'),
             ]),
        dict(ad='Konum, yol, yer değiştirme, sürat ve hız', kod='FİZ.9.2.6', sik='En çok soru buradan gelir.',
             video=[],
             nott=[
                 '<b>Konum:</b> cismin, seçilen referans noktasına göre bulunduğu yerdir. Yönü vardır.',
                 '<b>Alınan yol:</b> hareket boyunca izlenen yolun toplam uzunluğudur. Skalerdir.',
                 '<b>Yer değiştirme:</b> ilk konumdan son konuma çizilen vektördür. Yer değiştirme = son konum − ilk konum.',
                 '<b>Ortalama sürat</b> = alınan yol / geçen süre. Skalerdir.',
                 '<b>Ortalama hız</b> = yer değiştirme / geçen süre. Vektöreldir, yönü yer değiştirmenin yönüdür.',
                 'Belirli bir andaki sürate anlık sürat denir. Araçların sürat göstergesi anlık sürati gösterir.',
             ],
             dikkat=[
                 'Başladığı yere dönen cismin yer değiştirmesi ve ortalama hızı sıfırdır. Alınan yol ve ortalama sürat sıfır değildir.',
                 'Yer değiştirmenin büyüklüğü alınan yoldan büyük olamaz. Yalnızca düz ve tek yönlü harekette ikisi eşittir.',
                 'Sürat sorulursa yolu, hız sorulursa yer değiştirmeyi kullan. Birimi yazmayı unutma: m/s.',
             ],
             kart=[
                 ('Bir koşucu 400 m’lik pistte tam bir tur atıyor. Alınan yol ve yer değiştirme kaç metredir?', 'Alınan yol 400 m, yer değiştirme 0.'),
                 ('Bir öğrenci 40 m doğuya, sonra 30 m batıya yürüyor. Alınan yol ve yer değiştirme nedir?', 'Alınan yol 70 m. Yer değiştirme 10 m, doğu.'),
                 ('100 m’yi 20 s’de koşan öğrencinin ortalama sürati kaç m/s’dir?', '100 / 20 = 5 m/s.'),
                 ('Sürat mi vektöreldir, hız mı?', 'Hız vektöreldir. Sürat skalerdir.'),
                 ('Bir öğrenci 30 m doğuya, sonra 40 m kuzeye yürüyor. Yer değiştirmesinin büyüklüğü kaç metredir?', '50 m. 30, 40, 50 üçgeni. Alınan yol ise 70 m’dir.'),
                 ('Ortalama hız hangi iki niceliğin oranıdır?', 'Yer değiştirmenin geçen süreye oranıdır.'),
             ],
             dene=[
                 ('Ali evden okula doğru 600 m yürüyor, unuttuğu kitabı almak için 200 m geri dönüyor. Hareket 400 s sürüyor. Ortalama sürati ve ortalama hızının büyüklüğü kaç m/s’dir?', 'Alınan yol 800 m, sürat 800 / 400 = 2 m/s. Yer değiştirme 400 m, hızın büyüklüğü 400 / 400 = 1 m/s.'),
                 ('Bir yüzücü 50 m’lik havuzda gidip geliyor. Alınan yol ve yer değiştirme kaç metredir?', 'Alınan yol 100 m, yer değiştirme 0.'),
             ]),
        dict(ad='Hareket türleri', kod='FİZ.9.2.7', sik='Bazı senaryolarda var.',
             video=[],
             nott=[
                 '<b>Öteleme hareketi:</b> cismi oluşturan parçaların birlikte ve aynı yönde hareket etmesidir. Balkondan düşen saksı, itilen masa, buz pistinde ilerleyen patenci.',
                 '<b>Dönme hareketi:</b> cismin sabit bir nokta etrafında çember çizerek yaptığı harekettir. Dönme dolap, akrep ve yelkovan, helikopter pervanesi.',
                 '<b>Titreşim hareketi:</b> cismin bir denge konumundan geçerek yaptığı gidip gelme hareketidir. Gitar teli, salıncakta sallanan kişi, ses çatalı.',
             ],
             dikkat=[
                 'Titreşimde anahtar ifade “denge konumu etrafında gidip gelme”, dönmede “sabit bir nokta etrafında çember çizme”dir.',
                 'Örnek verilip hareket türü sorulur. Cevabın yanına tek cümlelik gerekçe yaz.',
             ],
             kart=[
                 ('Katlar arasında inip çıkan asansör kabini hangi hareketi yapar?', 'Öteleme hareketi.'),
                 ('Çalışan vantilatörün pervanesi hangi hareketi yapar?', 'Dönme hareketi.'),
                 ('Vurulan gitar teli hangi hareketi yapar?', 'Titreşim hareketi.'),
                 ('Salıncakta sallanan çocuk hangi hareketi yapar?', 'Titreşim hareketi. Denge konumundan geçerek gidip gelir.'),
                 ('Saatin yelkovanı hangi hareketi yapar?', 'Dönme hareketi.'),
             ],
             dene=[
                 ('Su yüzeyindeki dalga, dönme dolap ve duvar kenarına itilen masa hangi hareket türlerine örnektir?', 'Sırasıyla titreşim, dönme ve öteleme.'),
             ]),
    ],
    ek=dict(ad='Bazı senaryolarda ek olarak', maddeler=[
        'Temel nicelikler ve SI birimleri: uzunluk (m), kütle (kg), zaman (s), sıcaklık (K), elektrik akımı (A), madde miktarı (mol), ışık şiddeti (cd).',
        'Temel niceliklerden elde edilen niceliklere türetilmiş nicelik denir: sürat, kuvvet, hacim, yoğunluk.',
        'Fiziğin alt dalları ve fizikle ilgili kariyer alanlarından da soru gelebilir. 1. yazılı notlarına bir kez göz at.',
    ]),
)

D['10'] = dict(
    ozet='İş ve kuvvet-yer değiştirme grafiği, güç ve kWh, enerji biçimleri, mekanik enerji ve enerji kaynakları.',
    konular=[
        dict(ad='İş ve kuvvet-yer değiştirme grafiği', kod='FİZ.10.2.1', sik='Her senaryoda var, çoğunda iki soru.',
             video=[('Fizikte iş ve F-x grafiği', None)],
             nott=[
                 'Bir cisme kuvvet uygulanır ve cisim kuvvet doğrultusunda yer değiştirirse iş yapılır: <b>W = F Δx</b>. Birimi joule’dür (J). 1 J = 1 N m.',
                 'Kuvvet hareket yönündeyse iş pozitif, harekete zıt yöndeyse negatiftir.',
                 'Yer değiştirme yoksa ya da kuvvet harekete dikse iş yapılmaz: duvarı itmek, çantayı tutarak beklemek.',
                 'Kuvvet-yer değiştirme grafiğinde çizgi ile yer değiştirme ekseni arasındaki alan işi verir. Eksenin altındaki alan negatif iştir.',
             ],
             dikkat=[
                 'Fizikte yorulmak iş yapmak demek değildir. Yer değiştirme var mı, kuvvetle aynı doğrultuda mı diye bak.',
                 'Toplam iş için alanları işaretleriyle topla. Eksenin altındaki alanı çıkarmayı unutma.',
                 'Üçgen alanı taban × yükseklik / 2, dikdörtgen alanı taban × yüksekliktir. Sonuca J yaz.',
             ],
             kart=[
                 ('Yatay 20 N’lık kuvvet, bir kutuyu kuvvet yönünde 5 m çekiyor. Yapılan iş kaç J’dür?', '20 × 5 = 100 J.'),
                 ('Kayan bir kutuya 10 N’lık sürtünme kuvveti etki ediyor. Kutu 4 m yol alırken sürtünme kuvvetinin yaptığı iş kaç J’dür?', '−40 J. Sürtünme harekete zıt yönlüdür, iş negatiftir.'),
                 ('Çantasını elinde tutarak durakta bekleyen öğrenci çanta üzerinde iş yapar mı?', 'Yapmaz. Yer değiştirme yoktur.'),
                 ('F-x grafiğinde 0 ile 4 m arasında kuvvet sabit ve 30 N. Bu aralıkta yapılan iş kaç J’dür?', '30 × 4 = 120 J. Dikdörtgenin alanı.'),
                 ('F-x grafiğinde kuvvet 4 m boyunca 30 N’dan sıfıra düzgün azalıyor. Yapılan iş kaç J’dür?', '4 × 30 / 2 = 60 J. Üçgenin alanı.'),
                 ('1 joule hangi iki birimin çarpımıdır?', 'Newton ile metrenin: 1 J = 1 N m.'),
             ],
             dene=[
                 ('Bir F-x grafiğinde 0 ile 2 m arasında kuvvet +40 N, 2 m ile 6 m arasında −10 N’dır. Toplam iş kaç J’dür?', '40 × 2 = 80 J ve −10 × 4 = −40 J. Toplam 40 J.'),
                 ('Bir öğrenci 50 N’lık kuvvetle duvarı 10 s boyunca itiyor, duvar hareket etmiyor. Yapılan iş kaç J’dür?', '0. Yer değiştirme yoktur.'),
             ]),
        dict(ad='Güç ve kWh', kod='FİZ.10.2.2', sik='Her senaryoda var, çoğunda iki soru.',
             video=[('Güç', '8W8yzUea0Uo'), ('kWh ve elektrik faturası', None)],
             nott=[
                 '<b>Güç:</b> birim zamanda yapılan iştir. <b>P = W / t</b>. Birimi watt’tır (W). 1 W = 1 J/s. 1 kW = 1000 W.',
                 'Aynı işi daha kısa sürede yapan daha güçlüdür.',
                 '<b>kWh bir enerji birimidir.</b> Tüketilen enerji = güç × süre. Gücü kW, süreyi saat alırsan sonuç kWh çıkar.',
                 '1 kWh = 3 600 000 J. Fatura tutarı = tüketim (kWh) × birim fiyat.',
             ],
             dikkat=[
                 'kW güç birimi, kWh enerji birimidir. Faturada ödenen şey enerjidir.',
                 'Önce watt’ı kilowatta çevir: 2000 W = 2 kW. Dakikayı saate çevir: 30 dakika yarım saattir.',
                 'İş aynıysa güç süreyle ters orantılıdır. Süre yarıya inerse güç 2 katına çıkar.',
             ],
             kart=[
                 ('600 J’lük işi 3 s’de yapan motorun gücü kaç W’tır?', '600 / 3 = 200 W.'),
                 ('2000 W’lık ısıtıcı 3 saat çalışırsa kaç kWh enerji tüketir?', '2 kW × 3 h = 6 kWh.'),
                 ('100 W’lık lamba kaç saatte 1 kWh enerji tüketir?', '10 saatte. 100 W, kilowattın onda biridir.'),
                 ('Bir ev ayda 90 kWh enerji tüketiyor. 1 kWh 3 TL ise fatura kaç TL’dir?', '90 × 3 = 270 TL.'),
                 ('Aynı yükü aynı kata A işçisi 10 s’de, B işçisi 20 s’de çıkarıyor. İşlerini ve güçlerini karşılaştır.', 'Yaptıkları iş eşittir. A’nın gücü B’nin 2 katıdır.'),
                 ('kW ile kWh arasındaki fark nedir?', 'kW güç birimidir. kWh enerji birimidir.'),
             ],
             dene=[
                 ('1500 W’lık ütü her gün 2 saat çalışıyor. 30 günde kaç kWh enerji tüketir? 1 kWh 3 TL ise faturaya kaç TL yansır?', 'Günde 3 kWh, 30 günde 90 kWh. 90 × 3 = 270 TL.'),
                 ('Bir vinç 6000 J’lük işi 12 s’de yapıyor. Vincin gücü kaç W’tır?', '6000 / 12 = 500 W.'),
             ]),
        dict(ad='Enerji biçimleri', kod='FİZ.10.2.3', sik='Senaryoların çoğunda var.',
             video=[],
             nott=[
                 '<b>Mekanik enerji:</b> cismin hareketi nedeniyle sahip olduğu kinetik enerji ile konumu nedeniyle sahip olduğu potansiyel enerjinin toplamıdır.',
                 '<b>Kimyasal enerji:</b> moleküllerin kimyasal bağlarında depolanır. Pil ve akülerde depolanan enerji kimyasal enerjidir.',
                 '<b>Nükleer enerji:</b> atom çekirdeğinden elde edilir. Hafif çekirdeklerin birleşmesi ya da ağır çekirdeklerin bölünmesiyle oluşur.',
                 '<b>Elektrik enerjisi:</b> başka enerji biçimlerine kolayca dönüştürülebildiği için günlük hayatta en çok kullanılan enerji biçimidir.',
                 'Enerji bir biçimden diğerine dönüşür. Isı, ışık ve ses de enerji biçimleridir.',
             ],
             dikkat=[
                 'Dönüşüm sorularında zinciri sırayla ve okla yaz: kimyasal → elektrik → ışık.',
                 'Santrallerde son adım aynıdır: türbin döner, kinetik enerji elektrik enerjisine dönüşür.',
                 'Pil ve akü enerji üretmez. Depoladığı kimyasal enerjiyi elektrik enerjisine dönüştürür.',
             ],
             kart=[
                 ('El fenerinde hangi enerji dönüşümü olur?', 'Pildeki kimyasal enerji elektrik enerjisine, o da ışık enerjisine dönüşür.'),
                 ('Barajda biriken suyun enerjisi elektriğe nasıl dönüşür?', 'Suyun potansiyel enerjisi kinetik enerjiye, türbinlerde de elektrik enerjisine dönüşür.'),
                 ('Ütüde hangi enerji dönüşümü olur?', 'Elektrik enerjisi ısı enerjisine dönüşür.'),
                 ('Pil ve akülerde depolanan enerji hangi enerji biçimidir?', 'Kimyasal enerji.'),
                 ('Güneş’te enerji nasıl açığa çıkar?', 'Hafif çekirdeklerin birleşmesiyle. Bu nükleer enerjidir.'),
                 ('Mekanik enerji hangi iki enerjinin toplamıdır?', 'Kinetik enerji ile potansiyel enerjinin.'),
             ],
             dene=[
                 ('Uzaktan kumandalı oyuncak arabada enerji dönüşümünü yaz.', 'Pildeki kimyasal enerji → elektrik enerjisi → arabanın kinetik enerjisi.'),
                 ('Nükleer santralde enerji dönüşümünü yaz.', 'Nükleer enerji → ısı → buharın döndürdüğü türbinin kinetik enerjisi → elektrik enerjisi.'),
             ]),
        dict(ad='Mekanik enerji ve korunumu', kod='FİZ.10.2.4', sik='Senaryoların çoğunda var.',
             video=[],
             nott=[
                 '<b>Kinetik enerji:</b> cismin hareketi nedeniyle sahip olduğu enerjidir. <b>E<sub>K</sub> = (1/2) m ϑ²</b>.',
                 '<b>Yer çekimi potansiyel enerjisi:</b> cismin konumu nedeniyle sahip olduğu enerjidir. <b>E<sub>P</sub> = m g h</b>.',
                 'Gerilen ya da sıkıştırılan yayda esneklik potansiyel enerjisi depolanır.',
                 '<b>Mekanik enerji:</b> E<sub>M</sub> = E<sub>K</sub> + E<sub>P</sub>. Sürtünmenin olmadığı sistemde mekanik enerji korunur, kinetik ve potansiyel enerji birbirine dönüşür.',
                 '<b>İş-kinetik enerji teoremi:</b> cisme etki eden net kuvvetin yaptığı iş, cismin kinetik enerjisindeki değişime eşittir.',
             ],
             dikkat=[
                 'Kinetik enerjide hızın karesi vardır. Hız 2 katına çıkarsa kinetik enerji 4 katına çıkar.',
                 'Yükseklik, seçilen referans düzeyine göre ölçülür. Soruda “yere göre” ifadesine dikkat et.',
                 'Korunum sorusunda iki noktanın mekanik enerjisini eşitle. Kütle iki tarafta da varsa sadeleşir.',
             ],
             kart=[
                 ('Kütlesi 2 kg olan cisim 3 m/s hızla hareket ediyor. Kinetik enerjisi kaç J’dür?', '(1/2) × 2 × 3² = 9 J.'),
                 ('Kütlesi 2 kg olan cisim yerden 5 m yüksekte duruyor. Yere göre potansiyel enerjisi kaç J’dür? (g = 10 m/s²)', '2 × 10 × 5 = 100 J.'),
                 ('Bir cismin hızı 2 katına çıkarsa kinetik enerjisi kaç katına çıkar?', '4 katına. Kinetik enerji hızın karesiyle orantılıdır.'),
                 ('Sürtünmesiz ortamda yukarı atılan top yükselirken enerjileri nasıl değişir?', 'Kinetik enerjisi azalır, potansiyel enerjisi artar. Mekanik enerjisi değişmez.'),
                 ('Sürtünmesiz ortamda 5 m yükseklikten serbest bırakılan cisim yere kaç m/s hızla çarpar? (g = 10 m/s²)', 'm g h = (1/2) m ϑ². 10 × 5 = ϑ² / 2, ϑ² = 100, ϑ = 10 m/s.'),
                 ('Net kuvvetin yaptığı iş 50 J ise cismin kinetik enerjisi ne kadar değişir?', '50 J artar. İş-kinetik enerji teoremi.'),
             ],
             dene=[
                 ('Kütlesi 4 kg olan cisim sürtünmesiz ortamda 20 m yükseklikten serbest bırakılıyor. Yerden 10 m yüksekteyken kinetik enerjisi kaç J’dür? (g = 10 m/s²)', 'Başta E<sub>M</sub> = 4 × 10 × 20 = 800 J. 10 m’de E<sub>P</sub> = 400 J, E<sub>K</sub> = 800 − 400 = 400 J.'),
                 ('Aynı cisim yere kaç m/s hızla çarpar?', '800 = (1/2) × 4 × ϑ², ϑ² = 400, ϑ = 20 m/s.'),
             ]),
        dict(ad='Enerji kaynakları', kod='FİZ.10.2.5', sik='Senaryoların çoğunda bir soru.',
             video=[],
             nott=[
                 '<b>Yenilenebilen enerji kaynakları:</b> güneş, hidrolik, rüzgâr, jeotermal, biyokütle, hidrojen ve dalga enerjisi.',
                 '<b>Yenilenemeyen enerji kaynakları:</b> fosil yakıtlar (kömür, petrol, doğal gaz) ve nükleer enerji.',
                 'Kaynaklar maliyet, erişilebilirlik, üretim kolaylığı ve çevreye etkileri bakımından karşılaştırılır.',
             ],
             dikkat=[
                 'Nükleer enerji yenilenemeyen kaynaklar arasındadır. Hidrolik (su) enerjisi yenilenebilendir.',
                 'Karşılaştırma sorusunda tek yönlü yazma. Her kaynağın bir üstün, bir zayıf yanını yaz.',
             ],
             kart=[
                 ('Rüzgâr enerjisi yenilenebilen mi, yenilenemeyen mi?', 'Yenilenebilen.'),
                 ('Doğal gaz hangi gruptadır?', 'Yenilenemeyen. Fosil yakıttır.'),
                 ('Nükleer enerji hangi gruptadır?', 'Yenilenemeyen enerji kaynakları.'),
                 ('Yer altındaki sıcak sudan elde edilen enerjiye ne denir?', 'Jeotermal enerji. Yenilenebilendir.'),
                 ('Üç fosil yakıt say.', 'Kömür, petrol ve doğal gaz.'),
             ],
             dene=[
                 ('Güneş, kömür, hidrolik, petrol ve biyokütle kaynaklarını iki gruba ayır.', 'Yenilenebilen: güneş, hidrolik, biyokütle. Yenilenemeyen: kömür, petrol.'),
             ]),
    ],
    ek=dict(ad='Bazı senaryolarda ek olarak', maddeler=[
        'Sabit hızlı harekette alınan yol = hız × süre. Konum-zaman grafiğinin eğimi hızı verir.',
        'İvme, hızdaki değişimin geçen süreye oranıdır: a = Δϑ / Δt. Birimi m/s².',
        'Hız-zaman grafiğinin eğimi ivmeyi, çizgi ile zaman ekseni arasındaki alan yer değiştirmeyi verir.',
    ]),
)

D['11'] = dict(
    ozet='Sürtünme kuvveti, limit hız, düzgün çembersel hareket, elektriksel kuvvet ve elektrik alan.',
    konular=[
        dict(ad='Sürtünme kuvveti', kod='FİZ.11.1.6 ve FİZ.11.1.7', sik='Senaryoların çoğunda var.',
             video=[('Sürtünme kuvveti', 'f-W3nkjgXT4')],
             nott=[
                 '<b>Statik sürtünme:</b> duran cisme etki eder. Büyüklüğü uygulanan kuvvete eşittir ve en çok f<sub>s, maks</sub> = k<sub>s</sub> N olabilir.',
                 '<b>Kinetik sürtünme:</b> kayan cisme etki eder. Büyüklüğü sabittir: f<sub>k</sub> = k<sub>k</sub> N.',
                 'Statik sürtünme katsayısı kinetik sürtünme katsayısından büyüktür. Cismi harekete geçirmek, hareket hâlinde tutmaktan zordur.',
                 'Sürtünme kuvveti cismin kaymasına ya da kayma eğilimine zıt yöndedir.',
                 'N, yüzeyin cisme uyguladığı dik tepki kuvvetidir. Yatay zeminde yalnızca yatay kuvvet varsa N = m g’dir.',
             ],
             dikkat=[
                 'Önce uygulanan kuvveti en büyük statik sürtünmeyle karşılaştır. Küçükse cisim durur ve sürtünme uygulanan kuvvete eşittir.',
                 'Cisim kayıyorsa ivmeyi net kuvvetten bul: F − f<sub>k</sub> = m a.',
                 'Cisim aşağı bastırılır ya da yukarı çekilirse N değişir. N’yi düşey doğrultudaki dengeden bul.',
             ],
             kart=[
                 ('Yatay zeminde duran 4 kg kütleli kutu için k<sub>s</sub> = 0,5’tir. En büyük statik sürtünme kaç N’dır? (g = 10 m/s²)', 'N = 40 N. f<sub>s, maks</sub> = 0,5 × 40 = 20 N.'),
                 ('Aynı kutuya 15 N’lık yatay kuvvet uygulanıyor. Kutu hareket eder mi, sürtünme kaç N’dır?', 'Etmez. 15 N, 20 N’dan küçüktür. Sürtünme 15 N’dır.'),
                 ('Kütlesi 5 kg olan kutu, kinetik sürtünme katsayısı 0,4 olan yatay zeminde kayıyor. Sürtünme kuvveti kaç N’dır?', 'N = 50 N. f<sub>k</sub> = 0,4 × 50 = 20 N.'),
                 ('Bu kutuya hareket yönünde 30 N’lık yatay kuvvet uygulanırsa ivmesi kaç m/s² olur?', '30 − 20 = 5 × a, a = 2 m/s².'),
                 ('Statik sürtünme kuvveti her zaman k<sub>s</sub> N’ye eşit midir?', 'Hayır. Uygulanan kuvvete eşittir. k<sub>s</sub> N yalnızca alabileceği en büyük değerdir.'),
                 ('Sürtünme kuvvetinin yönü nasıl bulunur?', 'Kaymaya ya da kayma eğilimine zıt yöndedir.'),
             ],
             dene=[
                 ('Kütlesi 10 kg olan sandık için k<sub>s</sub> = 0,5 ve k<sub>k</sub> = 0,4’tür. Sandığa 60 N’lık yatay kuvvet uygulanıyor. İvmesi kaç m/s²’dir? (g = 10 m/s²)', 'f<sub>s, maks</sub> = 50 N. 60 N daha büyük, sandık kayar. f<sub>k</sub> = 40 N. 60 − 40 = 10 × a, a = 2 m/s².'),
             ]),
        dict(ad='Limit hız', kod='FİZ.11.1.8', sik='Dört senaryoda var.',
             video=[('Limit hız', None)],
             nott=[
                 'Havada düşen cisme, hareketine zıt yönde hava direnci etki eder. Hız arttıkça hava direnci büyür.',
                 'Hava direnci büyüdükçe bileşke kuvvet ve ivme azalır. Cisim hızlanmaya devam eder ama gittikçe daha az hızlanır.',
                 'Hava direnci ağırlığa eşit olunca bileşke kuvvet sıfır olur. Cisim bundan sonra sabit hızla düşer. Bu hıza <b>limit hız</b> denir.',
                 'Direnç kuvveti <b>F<sub>d</sub> = k A ϑ²</b> ile modellenir. Limit hızda m g = k A ϑ², yani <b>ϑ = √(m g / k A)</b>.',
             ],
             dikkat=[
                 'Limit hızda cisim durmaz. Yalnızca hızı artmaz, ivmesi sıfırdır.',
                 'Limit hızda hava direnci her zaman ağırlığa eşittir. Paraşüt açılınca değişen direnç kuvveti değil, limit hızın değeridir.',
                 'Kütle ve çekim ivmesi artarsa limit hız artar. Kesit alanı ve ortamın sürtünme katsayısı artarsa limit hız azalır.',
             ],
             kart=[
                 ('Limit hızla düşen paraşütçüye etki eden bileşke kuvvet kaç N’dır?', 'Sıfır. Hava direnci ağırlığa eşittir.'),
                 ('Limit hıza ulaşana kadar cismin ivmesi nasıl değişir?', 'Azalır. Hız arttıkça hava direnci büyür, bileşke kuvvet küçülür.'),
                 ('Aynı paraşüte bağlı yükün kütlesi 4 katına çıkarılırsa limit hız kaç katına çıkar?', '2 katına. Limit hız kütlenin kareköküyle orantılıdır.'),
                 ('Düz kâğıt ile buruşturulmuş kâğıt aynı yükseklikten bırakılıyor. Hangisi yere önce ulaşır, neden?', 'Buruşturulmuş kâğıt. Kütleler eşittir ama kesit alanı küçük olduğu için limit hızı daha büyüktür.'),
                 ('Paraşüt açıldığı anda paraşütçü yukarı mı çıkar?', 'Hayır. Bileşke kuvvet yukarı yönlüdür, paraşütçü yavaşlayarak düşmeye devam eder.'),
             ],
             dene=[
                 ('Kütlesi 80 kg olan paraşütçü limit hızla düşüyor. Hava direnci kaç N’dır? (g = 10 m/s²)', '800 N. Limit hızda hava direnci ağırlığa eşittir.'),
                 ('Paraşütün kesit alanı 4 katına çıkarılırsa limit hız nasıl değişir?', 'Yarıya iner. Limit hız kesit alanının kareköküyle ters orantılıdır.'),
             ]),
        dict(ad='Düzgün çembersel hareket', kod='FİZ.11.1.9 ve FİZ.11.1.10', sik='En çok soru buradan gelir: 2 ya da 3 soru.',
             video=[],
             nott=[
                 'Düzgün çembersel harekette sürat sabittir. Çizgisel hız vektörü yörüngeye teğet ve yarıçapa diktir, yönü sürekli değişir.',
                 '<b>Periyot (T):</b> bir tur için geçen süredir. <b>Frekans (f):</b> bir saniyedeki tur sayısıdır. T f = 1.',
                 '<b>Çizgisel hız:</b> ϑ = 2 π r / T. <b>Açısal hız:</b> ω = 2 π / T. İkisi arasında ϑ = ω r bağıntısı vardır.',
                 '<b>Merkezcil ivme:</b> hız vektörüne dik ve merkeze yöneliktir. a = ϑ² / r = ω² r.',
                 '<b>Merkezcil kuvvet:</b> cisme etki eden, merkeze yönelmiş net kuvvettir. F<sub>m</sub> = m ϑ² / r = m ω² r.',
             ],
             dikkat=[
                 'Sürat sabit olsa da hareket ivmelidir. Çünkü hızın yönü değişir.',
                 'Merkezcil kuvvet yeni bir kuvvet değildir. İp gerilmesi, sürtünme ya da kütle çekim kuvveti bu görevi yapar.',
                 'Aynı cismin üzerindeki bütün noktaların periyodu ve açısal hızı eşittir. Çizgisel sürat yarıçapla artar.',
                 'İp koparsa cisim merkeze ya da dışarıya değil, o andaki hızı doğrultusunda, yani teğet yönde gider.',
             ],
             kart=[
                 ('10 saniyede 5 tur atan cismin periyodu ve frekansı nedir?', 'T = 10 / 5 = 2 s. f = 1/2 s⁻¹.'),
                 ('Yarıçapı 2 m olan yörüngede periyodu 6 s olan cismin çizgisel sürati kaç m/s’dir? (π = 3)', 'ϑ = 2 × 3 × 2 / 6 = 2 m/s.'),
                 ('Çizgisel sürati 4 m/s, yörünge yarıçapı 2 m olan cismin merkezcil ivmesi kaç m/s²’dir?', 'a = 4² / 2 = 8 m/s².'),
                 ('Aynı cismin kütlesi 2 kg ise merkezcil kuvvet kaç N’dır?', 'F<sub>m</sub> = 2 × 8 = 16 N.'),
                 ('Dönen platformda kenardaki çocuk ile ortadaki çocuğun hangi nicelikleri eşittir?', 'Periyotları, frekansları ve açısal hızları eşittir. Kenardakinin çizgisel sürati daha büyüktür.'),
                 ('Virajı dönen arabada merkezcil kuvvet görevini hangi kuvvet yapar?', 'Tekerlekler ile yol arasındaki sürtünme kuvveti.'),
                 ('Merkezcil ivmenin yönü neresidir?', 'Cisimden çemberin merkezine doğrudur. Hız vektörüne diktir.'),
             ],
             dene=[
                 ('Kütlesi 3 kg olan cisim 2 m yarıçaplı yörüngede 4 m/s süratle dönüyor. İpteki gerilme kuvveti kaç N’dır? (Yatay ve sürtünmesiz düzlem)', 'Merkezcil kuvvet görevini ip gerilmesi yapar: m ϑ² / r = 3 × 16 / 2 = 24 N.'),
                 ('Sürat sabitken yörünge yarıçapı 2 katına çıkarsa merkezcil ivme nasıl değişir?', 'Yarıya iner. a = ϑ² / r.'),
             ]),
        dict(ad='Elektriksel kuvvet', kod='FİZ.11.2.1', sik='Her senaryoda var.',
             video=[],
             nott=[
                 'Aynı cins yükler birbirini iter, zıt cins yükler birbirini çeker. Yükün birimi coulomb’dur (C).',
                 '<b>Coulomb Yasası:</b> F = k q<sub>1</sub> q<sub>2</sub> / d². Kuvvet yüklerin çarpımıyla doğru, aralarındaki uzaklığın karesiyle ters orantılıdır.',
                 'k, ortamın elektriksel geçirgenliğine bağlı Coulomb sabitidir. Kuvvet k ile doğru orantılıdır.',
                 'İki yükün birbirine uyguladığı kuvvetler eşit büyüklükte ve zıt yönlüdür.',
             ],
             dikkat=[
                 'Uzaklık 2 katına çıkarsa kuvvet yarıya değil, dörtte birine iner.',
                 'Yükler farklı büyüklükte olsa da birbirlerine uyguladıkları kuvvetler eşittir. Büyük yük daha büyük kuvvet uygulamaz.',
                 'Kuvvetin büyüklüğünü hesaplarken yüklerin işaretini kullanma. İşaret yalnızca itme ya da çekme olduğunu belirler.',
             ],
             kart=[
                 ('İki yük arasındaki uzaklık 2 katına çıkarılırsa elektriksel kuvvet nasıl değişir?', 'Dörtte birine iner.'),
                 ('Yüklerden biri 2 katına çıkarılırsa elektriksel kuvvet nasıl değişir?', '2 katına çıkar.'),
                 ('+q ile +3q yükleri birbirini F kuvvetiyle itiyor. Hangisine etki eden kuvvet daha büyüktür?', 'İkisine etki eden kuvvet eşittir, F’dir. Yönleri zıttır.'),
                 ('İki yükün ikisi de 2 katına, uzaklık da 2 katına çıkarılırsa kuvvet nasıl değişir?', 'Değişmez. Pay 4 katına, payda 4 katına çıkar.'),
                 ('Artı yüklü cisim ile eksi yüklü cisim birbirini iter mi, çeker mi?', 'Çeker. Zıt cins yükler birbirini çeker.'),
             ],
             dene=[
                 ('Aralarında d uzaklığı olan iki yük birbirine 36 N’lık kuvvet uyguluyor. Uzaklık 3d yapılırsa kuvvet kaç N olur?', '36 / 9 = 4 N.'),
                 ('Aralarında d uzaklığı olan q ve q yükleri arasındaki kuvvet F’dir. Yükler 2q ve 3q yapılırsa kuvvet kaç F olur?', '6 F.'),
             ]),
        dict(ad='Elektrik alan', kod='FİZ.11.2.2', sik='Senaryoların çoğunda var.',
             video=[],
             nott=[
                 'Yüklü bir cisim çevresinde elektrik alan oluşturur. Bu alana konan yüke elektriksel kuvvet etki eder.',
                 '<b>Elektrik alan:</b> birim pozitif yüke etki eden kuvvettir. E = F / q. Birimi N/C’dir.',
                 'Noktasal q yükünün d uzaklıkta oluşturduğu elektrik alanın büyüklüğü <b>E = k q / d²</b>’dir.',
                 'Elektrik alanın yönü, o noktaya konan pozitif deneme yüküne etki eden kuvvetin yönüdür. Artı yükten dışarı, eksi yüke doğrudur.',
             ],
             dikkat=[
                 'Elektrik alan, alanı oluşturan yüke bağlıdır. O noktaya konan deneme yükünün büyüklüğüne bağlı değildir.',
                 'Eksi yüke etki eden kuvvet, elektrik alanla zıt yönlüdür.',
                 'Uzaklık 2 katına çıkarsa elektrik alan dörtte birine iner.',
             ],
             kart=[
                 ('Elektrik alanın birimi nedir?', 'Newton bölü coulomb: N/C.'),
                 ('Artı yükün çevresindeki elektrik alan hangi yöndedir?', 'Yükten dışarı doğrudur.'),
                 ('Bir noktadaki elektrik alan E’dir. Bu noktaya konan q yüküne etki eden kuvvet nedir?', 'F = q E.'),
                 ('Noktasal yükten uzaklık 2 katına çıkarsa elektrik alan nasıl değişir?', 'Dörtte birine iner.'),
                 ('Elektrik alan içine konan eksi yüke etki eden kuvvet hangi yöndedir?', 'Elektrik alana zıt yöndedir.'),
             ],
             dene=[
                 ('Elektrik alan içindeki bir noktaya konan q yüküne 20 N’lık kuvvet etki ediyor. Aynı noktaya 3q yükü konursa kuvvet kaç N olur?', '60 N. F = q E olduğundan kuvvet yükle doğru orantılıdır.'),
                 ('Noktasal yükten d uzaklıkta elektrik alan 80 N/C’dir. 2d uzaklıkta kaç N/C olur?', '80 / 4 = 20 N/C.'),
             ]),
    ],
    ek=dict(ad='Bazı senaryolarda ek olarak', maddeler=[
        'Serbest düşmede hız ϑ = g t, alınan yol h = (1/2) g t² ile bulunur.',
        'Newton’ın II. Hareket Yasası: F<sub>net</sub> = m a. Önce serbest cisim diyagramını çiz, sonra net kuvveti yaz.',
        'İki boyutta sabit ivmeli harekette yatay doğrultuda hız sabittir, düşey doğrultuda ivme g’dir.',
    ]),
)
