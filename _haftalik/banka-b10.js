// 10. sınıf "2. Prova" bankası (banka-b.js yükler). A kâğıtlarındaki soruları tekrar etmez.
module.exports = ({ g2, tablo, C }) => ({
  '10.1.1': [
    { b: 'Otoyolda sabit hız', p: 2, g: 'Bir otomobil düz otoyolda hız sabitleyiciyle 25 m/s sabit hızla ilerliyor.', s: [
      ['Otomobil 4 dakikada kaç kilometre yol alır?', '4 dk = 240 s. Yol = 25 × 240 = 6000 m = <b>6 km</b>.', 3],
      ['45 km uzaklıktaki dinlenme tesisine kaç dakikada varır?', 't = 45 000 / 25 = 1800 s = <b>30 dakika</b>.', 4],
      ['Otomobilin konum-zaman grafiği nasıl bir çizgidir? Bu grafiğin eğimi neyi verir?', 'Zamanla düzgün artan <b>eğik bir doğrudur</b>. Eğimi <b>hızı</b> verir (25 m/s).', 3]] },
    { b: 'Aynı yolda iki bisikletli', p: 2, g: 'Düz bir yolda aynı yönde ilerleyen A ve B bisikletlilerinin konum-zaman grafikleri şekildeki gibidir.', sekil: () => g2({ ymax: 240, dy: 40, sy: 0.72, xlab: 't (s)', ylab: 'x (m)', cizgi: [{ pts: [[0, 0], [10, 200]], c: C.m }, { pts: [[0, 100], [10, 200]], c: C.t }], kesik: [[10, 200]], notes: [{ t: 3.2, y: 34, s: 'A', c: C.m, size: 16, w: 800 }, { t: 3.2, y: 152, s: 'B', c: C.t, size: 16, w: 800 }] }), s: [
      ['A ve B bisikletlilerinin hızlarını bulunuz.', 'Hız, konum-zaman grafiğinin eğimidir. A: 200 / 10 = <b>20 m/s</b>. B: (200 − 100) / 10 = <b>10 m/s</b>.', 4],
      ['t = 4 s anında iki bisikletli arasındaki uzaklık kaç metredir?', 'A: 20 × 4 = 80 m. B: 100 + 10 × 4 = 140 m. Uzaklık 140 − 80 = <b>60 m</b>.', 3],
      ['A bisikletlisi B’ye hangi anda ve hangi konumda yetişir?', 'Çizgilerin kesiştiği noktada: <b>t = 10 s, x = 200 m</b>.', 3]] },
  ],
  '10.1.2': [
    { b: 'Kalkışa geçen uçak', p: 2, g: 'Pistin başında duran bir uçak düzgün hızlanarak 12 s sonra 60 m/s hıza ulaşıyor.', s: [
      ['Uçağın ivmesini bulunuz.', 'a = Δv / Δt = (60 − 0) / 12 = <b>5 m/s²</b>.', 4],
      ['Uçağın 8. saniyedeki hızı kaç m/s’dir?', 'v = a t = 5 × 8 = <b>40 m/s</b>.', 3],
      ['“İvme 5 m/s²” ifadesi günlük dille ne anlama gelir?', 'Uçağın hızı <b>her saniye 5 m/s artıyor</b> demektir.', 3]] },
    { b: 'İvmenin yönü', p: 1, g: 'Doğu yönünde ilerleyen bir otomobil için aşağıdaki durumların her birinde ivmenin yönünü yazınız.', s: [
      ['Otomobil hızlanıyor.', 'İvme hareketle aynı yöndedir: <b>doğu</b>.', 2],
      ['Otomobil frene basmış, yavaşlıyor.', 'İvme harekete zıt yöndedir: <b>batı</b>.', 2],
      ['Otomobil sabit hızla gidiyor.', 'Hız değişmediği için <b>ivme sıfırdır</b>.', 2],
      ['Kırmızı ışıkta duran otomobil yeşil yanınca harekete geçiyor. Kalkış anında hızı sıfırdır. İvmesi de sıfır mıdır?', '<b>Değildir.</b> Hız o anda sıfırdır ama değişmeye başlamıştır. İvme hızın değerine değil, hızın değişimine bağlıdır.', 2]] },
    { b: 'İki durak arasında metro', p: 2, g: 'Bir metro treni duraktan kalkıp 10 s’de düzgün hızlanarak 20 m/s hıza ulaşıyor. 30 s boyunca bu hızla gidiyor, sonra düzgün yavaşlayarak 10 s’de sonraki durakta duruyor.', s: [
      ['Trenin hızlanırkenki ivmesini bulunuz.', 'a = (20 − 0) / 10 = <b>2 m/s²</b>.', 3],
      ['Trenin yavaşlarkenki ivmesini bulunuz. İşareti ne anlama gelir?', 'a = (0 − 20) / 10 = <b>−2 m/s²</b>. Eksi işaret, ivmenin hareket yönüne zıt olduğunu gösterir.', 4],
      ['Ortadaki 30 saniyelik bölümde trenin ivmesi kaçtır? Nedenini yazınız.', '<b>Sıfırdır.</b> Hız sabittir, hız değişimi yoktur.', 3]] },
  ],
  '10.1.3': [
    { b: 'Sabit hızdan hızlanmaya', p: 2, g: 'Düz yolda ilerleyen bir motosikletin hız-zaman grafiği şekildeki gibidir.', sekil: () => g2({ tmax: 8, dt: 2, sx: 36, ymax: 35, dy: 5, sy: 5.2, xlab: 't (s)', ylab: 'v (m/s)', cizgi: [{ pts: [[0, 10], [4, 10], [8, 30]], c: C.m }], kesik: [[4, 10], [8, 30]] }), s: [
      ['4–8 s aralığında motosikletin ivmesini bulunuz.', 'Eğim = (30 − 10) / (8 − 4) = <b>5 m/s²</b>.', 3],
      ['0–8 s aralığındaki yer değiştirmeyi bulunuz.', 'Grafiğin altındaki alan. 0–4 s: 10 × 4 = 40 m. 4–8 s: yamuk, (10 + 30) / 2 × 4 = 80 m. Toplam <b>120 m</b>.', 4],
      ['Motosikletin ivme-zaman grafiğini sözle tarif ediniz.', '0–4 s aralığında ivme <b>sıfır</b> (zaman ekseni üzerinde). 4–8 s aralığında <b>5 m/s² değerinde, zaman eksenine paralel</b> bir doğru.', 3]] },
    { b: 'İvme-zaman grafiğinden hıza', p: 2, g: 'Duruştan harekete geçen bir otomobilin ivme-zaman grafiği şekildeki gibidir.', sekil: () => g2({ ymax: 6, dy: 1, sy: 28, xlab: 't (s)', ylab: 'a (m/s²)', cizgi: [{ pts: [[0, 4], [5, 4]], c: C.m }, { pts: [[5, 0], [10, 0]], c: C.m, w: 4.5 }], kesik: [[5, 4]] }), s: [
      ['Otomobilin t = 5 s anındaki hızını bulunuz.', 'İvme-zaman grafiğinin altındaki alan hız değişimini verir: 4 × 5 = 20 m/s. İlk hız sıfır olduğundan <b>v = 20 m/s</b>.', 4],
      ['5–10 s aralığında otomobil nasıl hareket eder?', 'İvme sıfırdır. Otomobil <b>20 m/s sabit hızla</b> yoluna devam eder.', 3],
      ['0–10 s aralığındaki yer değiştirmeyi bulunuz.', '0–5 s: ortalama hız 10 m/s, 10 × 5 = 50 m. 5–10 s: 20 × 5 = 100 m. Toplam <b>150 m</b>.', 3]] },
  ],
  '10.2.1': [
    { b: 'Düzgün artan kuvvet', p: 2, g: 'Bir sandık yatay zeminde hareket yönünde itiliyor. İtme kuvvetinin yer değiştirmeye bağlı grafiği şekildeki gibidir.', sekil: () => g2({ tmax: 8, dt: 2, sx: 36, ymax: 60, dy: 10, sy: 3.2, xlab: 'x (m)', ylab: 'F (N)', cizgi: [{ pts: [[0, 10], [8, 50]], c: C.m }], kesik: [[4, 30], [8, 50]] }), s: [
      ['0–8 m aralığında yapılan işi bulunuz.', 'Grafiğin altındaki alan bir yamuktur: (10 + 50) / 2 × 8 = <b>240 J</b>.', 4],
      ['İlk 4 metrede yapılan işi bulunuz.', 'x = 4 m’de kuvvet 30 N’dır. (10 + 30) / 2 × 4 = <b>80 J</b>.', 3],
      ['Aynı toplam işi 8 m boyunca sabit bir kuvvetle yapmak için kaç newtonluk kuvvet gerekir?', 'F = W / Δx = 240 / 8 = <b>30 N</b>.', 3]] },
    { b: 'Sabit hızla itilen dolap', p: 2, g: 'Bir dolap yatay zeminde 80 N’lık yatay kuvvetle itiliyor ve <b>sabit hızla</b> 5 m yer değiştiriyor.', s: [
      ['İtme kuvvetinin yaptığı işi bulunuz.', 'W = F Δx = 80 × 5 = <b>400 J</b>.', 3],
      ['Dolaba etki eden sürtünme kuvveti kaç newtondur? Sürtünme kuvvetinin yaptığı işi bulunuz.', 'Hız sabit olduğundan net kuvvet sıfırdır: sürtünme <b>80 N</b>, harekete zıt yönde. Yaptığı iş <b>−400 J</b>.', 4],
      ['Dolap üzerinde yapılan net iş kaç joule’dür? Bu sonuç dolabın kinetik enerjisi hakkında ne söyler?', 'Net iş 400 − 400 = <b>0</b>. Kinetik enerji değişmez; hızın sabit kalmasıyla uyumludur.', 3]] },
    { b: 'Önce artan, sonra azalan kuvvet', p: 2, g: 'Bir cisme hareket yönünde uygulanan kuvvetin yer değiştirmeye bağlı grafiği şekildeki gibidir.', sekil: () => g2({ tmax: 6, dt: 1, sx: 46, ymax: 70, dy: 10, sy: 2.8, xlab: 'x (m)', ylab: 'F (N)', cizgi: [{ pts: [[0, 0], [3, 60], [6, 0]], c: C.m }], kesik: [[3, 60]] }), s: [
      ['0–6 m aralığında yapılan toplam işi bulunuz.', 'Alan bir üçgendir: 6 × 60 / 2 = <b>180 J</b>.', 4],
      ['0–3 m ve 3–6 m aralıklarında yapılan işleri karşılaştırınız.', 'İkisi de 3 × 60 / 2 = <b>90 J</b>’dür, <b>eşittir</b>.', 3],
      ['Kuvvetin en büyük değeri 60 N olduğu hâlde iş neden 60 × 6 = 360 J değildir?', 'Kuvvet yol boyunca 60 N değildir, sıfırdan 60 N’a çıkıp tekrar sıfıra iner. İş, <b>grafiğin altındaki alandır</b>; kuvvet sabit değilken F × Δx kullanılamaz.', 3]] },
    { b: 'Üç işçi, üç iş', p: 2, g: 'Üç işçi birer sandığı hareket yönünde sabit kuvvetle itiyor.' + tablo(['İşçi', 'Kuvvet (N)', 'Yer değiştirme (m)'], [['Ahmet', '100', '6'], ['Burak', '150', '4'], ['Cem', '200', '2']]), s: [
      ['Her işçinin yaptığı işi bulunuz.', 'Ahmet: 100 × 6 = <b>600 J</b>. Burak: 150 × 4 = <b>600 J</b>. Cem: 200 × 2 = <b>400 J</b>.', 4],
      ['En büyük kuvveti uygulayan işçi en çok işi yapmış mıdır? Açıklayınız.', '<b>Hayır.</b> En büyük kuvveti Cem uygulamıştır ama en az işi o yapmıştır. İş, kuvvetle birlikte yer değiştirmeye de bağlıdır.', 3],
      ['Dördüncü bir işçi 600 J’lük işi 12 m’lik yolda yapıyorsa uyguladığı kuvvet kaç newtondur?', 'F = W / Δx = 600 / 12 = <b>50 N</b>.', 3]] },
    { b: 'Grafikten kinetik enerjiye', p: 2, g: 'Sürtünmesiz yatay düzlemde duran bir cisme hareket yönünde uygulanan kuvvetin yer değiştirmeye bağlı grafiği şekildeki gibidir.', sekil: () => g2({ tmax: 6, dt: 1, sx: 46, ymax: 10, dy: 2, sy: 19, xlab: 'x (m)', ylab: 'F (N)', cizgi: [{ pts: [[0, 8], [3, 8], [6, 0]], c: C.m }], kesik: [[3, 8]] }), s: [
      ['0–3 m ve 3–6 m aralıklarında yapılan işi bulunuz.', '0–3 m: dikdörtgen, 8 × 3 = <b>24 J</b>. 3–6 m: üçgen, 3 × 8 / 2 = <b>12 J</b>.', 4],
      ['6 m boyunca yapılan toplam iş kaç joule’dür?', '24 + 12 = <b>36 J</b>.', 2],
      ['Cisim başlangıçta durduğuna göre 6 m sonunda kinetik enerjisi kaç joule’dür? Nedenini yazınız.', 'Sürtünme yoktur; yapılan işin tamamı cisme kinetik enerji olarak aktarılır: <b>36 J</b>.', 4]] },
    { b: 'İş: doğru mu, yanlış mı?', p: 1, g: 'Aşağıdaki ifadelerin doğru ya da yanlış olduğunu yazınız. Yanlış olanların doğrusunu yazınız.', s: [
      ['“Bir cisme kuvvet uygulanan her durumda iş yapılır.”', '<b>Yanlış.</b> İş yapılması için cismin kuvvet doğrultusunda yer değiştirmesi gerekir. Duvarı iten biri iş yapmaz.', 2],
      ['“Kuvvet hareket yönüne zıtsa yaptığı iş eksi işaretlidir.”', '<b>Doğru.</b> Sürtünme kuvvetinin yaptığı iş buna örnektir.', 2],
      ['“Kuvvet-yer değiştirme grafiğinin eğimi yapılan işi verir.”', '<b>Yanlış.</b> İşi grafiğin <b>altındaki alan</b> verir.', 2],
      ['“1 joule, 1 newtonluk kuvvetin cismi kuvvet yönünde 1 metre yer değiştirmesiyle yapılan iştir.”', '<b>Doğru.</b> 1 J = 1 N · m.', 2]] },
    { b: 'Aynı sandık, iki farklı itiş', p: 2, g: 'Ayşe ve Berk özdeş iki sandığı 8 m boyunca hareket yönünde itiyor. İkisinin uyguladığı kuvvetlerin yer değiştirmeye bağlı grafikleri aynı eksenlerde verilmiştir.', sekil: () => g2({ tmax: 8, dt: 2, sx: 36, ymax: 70, dy: 10, sy: 2.8, xlab: 'x (m)', ylab: 'F (N)', cizgi: [{ pts: [[0, 30], [8, 30]], c: C.m }, { pts: [[0, 0], [8, 60]], c: C.t }], kesik: [[8, 60]], notes: [{ t: 1.4, y: 37, s: 'Ayşe', c: C.m, size: 15, w: 800 }, { t: 5.3, y: 50, s: 'Berk', c: C.t, size: 15, w: 800 }] }), s: [
      ['Ayşe’nin yaptığı işi bulunuz.', 'Dikdörtgen: 30 × 8 = <b>240 J</b>.', 3],
      ['Berk’in yaptığı işi bulunuz ve iki işi karşılaştırınız.', 'Üçgen: 8 × 60 / 2 = <b>240 J</b>. İki iş <b>eşittir</b>.', 4],
      ['İkisinin uyguladığı kuvvet hangi konumda birbirine eşittir?', 'Çizgilerin kesiştiği yerde: <b>x = 4 m</b> (ikisi de 30 N).', 3]] },
    { b: 'Dolan market arabası', p: 2, g: 'Bir müşteri market arabasını ilk koridorda 20 N’lık kuvvetle 15 m itiyor. Araba dolunca ikinci koridorda 35 N’lık kuvvetle 10 m itiyor. Kuvvetler hareket yönündedir.', s: [
      ['Her koridorda yapılan işi bulunuz.', 'Birinci: 20 × 15 = <b>300 J</b>. İkinci: 35 × 10 = <b>350 J</b>.', 4],
      ['Toplam iş kaç joule’dür?', '300 + 350 = <b>650 J</b>.', 2],
      ['Aynı toplam işi 25 m boyunca sabit bir kuvvetle yapmak için kaç newtonluk kuvvet gerekir?', 'F = 650 / 25 = <b>26 N</b>.', 4]] },
  ],
  '10.2.2': [
    { b: 'Halteri kaldıran sporcu', p: 2, g: 'Bir halterci 120 kg kütleli halteri 2 s içinde yerden 2 m yukarı kaldırıyor. (g = 10 m/s² alınız.)', s: [
      ['Haltercinin yer çekimine karşı yaptığı işi bulunuz.', 'W = m g h = 120 × 10 × 2 = <b>2400 J</b>.', 3],
      ['Haltercinin gücünü bulunuz.', 'P = W / t = 2400 / 2 = <b>1200 W</b>.', 3],
      ['Aynı halteri aynı yüksekliğe 4 s’de kaldıran başka bir sporcunun yaptığı iş ve gücü nasıl olur?', 'İş aynıdır: <b>2400 J</b>. Süre iki katına çıktığı için güç yarıya iner: <b>600 W</b>.', 4]] },
    { b: 'Elektrikli süpürgenin tüketimi', p: 2, g: 'Gücü 1500 W olan elektrikli süpürge haftada toplam 2 saat çalıştırılıyor. 1 kWh enerjinin bedeli 3 TL’dir.', s: [
      ['Süpürgenin bir haftada tükettiği enerjiyi kWh cinsinden bulunuz.', '1500 W = 1,5 kW. E = 1,5 × 2 = <b>3 kWh</b>.', 4],
      ['Dört haftada tükettiği enerji ve faturaya yansıyan tutar ne kadardır?', '4 × 3 = <b>12 kWh</b>. Tutar: 12 × 3 = <b>36 TL</b>.', 3],
      ['Gücü 1000 W olan başka bir süpürge aynı dört haftada (toplam 8 saat) kaç kWh tüketirdi?', '1 kW × 8 h = <b>8 kWh</b>.', 3]] },
    { b: 'Birimden niceliğe: iş, enerji, güç', p: 1, g: 'Aşağıdaki soruları iş, enerji ve güç kavramlarını düşünerek cevaplayınız.', s: [
      ['Joule (J), watt (W) ve kilowatt-saat (kWh) birimlerinin her biri hangi niceliğin birimidir?', 'J: <b>iş ve enerji</b>. W: <b>güç</b>. kWh: <b>enerji</b>.', 3],
      ['1 watt’ı joule ve saniye cinsinden yazınız.', '<b>1 W = 1 J/s</b>. Saniyede 1 joule iş yapılması ya da enerji harcanması demektir.', 2],
      ['Gücü 100 W olan bir lamba 1 dakikada kaç joule enerji harcar?', 'E = P t = 100 × 60 = <b>6000 J</b>.', 3]] },
    { b: 'Yürüyen merdiven', p: 2, g: 'Bir alışveriş merkezindeki yürüyen merdiven, 60 kg kütleli bir yolcuyu 10 s’de 5 m yukarı çıkarıyor. (g = 10 m/s² alınız.)', s: [
      ['Merdivenin yolcu üzerinde yer çekimine karşı yaptığı işi bulunuz.', 'W = m g h = 60 × 10 × 5 = <b>3000 J</b>.', 3],
      ['Merdivenin bu yolcu için harcadığı gücü bulunuz.', 'P = 3000 / 10 = <b>300 W</b>.', 3],
      ['Merdivende aynı anda 60 kg kütleli 10 yolcu varsa gereken güç kaç kilowatt olur?', '10 × 300 = 3000 W = <b>3 kW</b>.', 4]] },
    { b: 'Bekleme modundaki televizyon', p: 2, g: 'Bir televizyon kapalıyken bekleme modunda 5 W güç çekiyor ve günde 20 saat bu modda kalıyor. 1 kWh enerjinin bedeli 3 TL’dir.', s: [
      ['Televizyonun bekleme modunda bir günde tükettiği enerjiyi kWh cinsinden bulunuz.', '5 W = 0,005 kW. E = 0,005 × 20 = <b>0,1 kWh</b>.', 4],
      ['30 günde tükettiği enerji ve tutarı ne kadardır?', '30 × 0,1 = <b>3 kWh</b>. Tutar: 3 × 3 = <b>9 TL</b>.', 3],
      ['Güç çok küçük olduğu hâlde tüketim neden göz ardı edilemez?', 'Enerji, güç ile sürenin çarpımıdır. Güç küçük olsa da <b>süre çok uzundur</b>. Cihazı fişten çekmek bu tüketimi sıfırlar.', 3]] },
    { b: 'Otomobil motorunun yaptığı iş', p: 2, g: 'Bir otomobilin motoru hızlanırken 10 s boyunca 60 kW güç üretiyor.', s: [
      ['Motorun bu sürede yaptığı işi joule ve kilojoule cinsinden bulunuz.', 'W = P t = 60 000 × 10 = <b>600 000 J = 600 kJ</b>.', 4],
      ['Gücü 40 kW olan başka bir motor aynı işi kaç saniyede yapar?', 't = W / P = 600 000 / 40 000 = <b>15 s</b>.', 3],
      ['Güç ile aynı işi yapma süresi arasında nasıl bir ilişki vardır?', '<b>Ters orantı.</b> Güç büyüdükçe aynı iş daha kısa sürede yapılır.', 3]] },
    { b: 'Güç-zaman grafiği', p: 2, g: 'Bir elektrik motorunun gücünün zamana bağlı grafiği şekildeki gibidir.', sekil: () => g2({ ymax: 250, dy: 50, sy: 0.7, xlab: 't (s)', ylab: 'P (W)', cizgi: [{ pts: [[0, 200], [4, 200]], c: C.m }, { pts: [[4, 100], [10, 100]], c: C.m }], kesik: [[4, 200], [10, 100]] }), s: [
      ['Motorun 0–4 s ve 4–10 s aralıklarında harcadığı enerjiyi bulunuz.', 'Enerji, güç-zaman grafiğinin altındaki alandır. 0–4 s: 200 × 4 = <b>800 J</b>. 4–10 s: 100 × 6 = <b>600 J</b>.', 4],
      ['10 s boyunca harcanan toplam enerji kaç joule’dür?', '800 + 600 = <b>1400 J</b>.', 2],
      ['Motorun 10 s boyunca ortalama gücü kaç watt’tır?', 'P = 1400 / 10 = <b>140 W</b>.', 4]] },
    { b: 'İki su ısıtıcısı', p: 2, g: 'Bir sürahi suyu kaynatmak için suya 300 000 J enerji aktarmak gerekiyor. Mutfakta gücü 2000 W ve 1000 W olan iki su ısıtıcısı var. Enerji kayıpları ihmal ediliyor.', s: [
      ['2000 W’lık ısıtıcı suyu kaç saniyede kaynatır?', 't = E / P = 300 000 / 2000 = <b>150 s</b>.', 3],
      ['1000 W’lık ısıtıcı suyu kaç saniyede kaynatır?', 't = 300 000 / 1000 = <b>300 s</b>.', 3],
      ['İki ısıtıcının bu iş için tükettiği enerjiyi karşılaştırınız. “Gücü büyük olan cihaz daha çok elektrik yakar.” ifadesi bu durumda doğru mudur?', 'İkisi de <b>300 000 J</b> tüketir, enerjiler eşittir. İfade bu durumda <b>doğru değildir</b>: güçlü ısıtıcı aynı enerjiyi daha kısa sürede harcar.', 4]] },
    { b: 'Kim daha güçlü?', p: 2, g: 'Üç makinenin yaptığı iş ve bu işi yapma süresi tabloda verilmiştir.' + tablo(['Makine', 'İş (J)', 'Süre (s)'], [['K', '600', '3'], ['L', '900', '6'], ['M', '400', '1']]), s: [
      ['Makinelerin güçlerini bulunuz.', 'K: 600 / 3 = <b>200 W</b>. L: 900 / 6 = <b>150 W</b>. M: 400 / 1 = <b>400 W</b>.', 4],
      ['Makineleri güçlerine göre büyükten küçüğe sıralayınız.', '<b>M > K > L</b>.', 2],
      ['En çok işi yapan makine en güçlü olan mıdır? Açıklayınız.', '<b>Hayır.</b> En çok işi L yapmıştır ama gücü en küçüktür. Güç, işin ne kadar kısa sürede yapıldığını gösterir.', 4]] },
  ],
  '10.2.3': [
    { b: 'Lunapark treni', p: 1, g: 'Bir lunapark treni motorla en yüksek tepeye çıkarılıyor, sonra motorsuz olarak önce vadiye iniyor, ardından daha alçak ikinci tepeye çıkıyor.', s: [
      ['Tren en yüksek tepede dururken hangi enerji biçimine sahiptir?', '<b>Yer çekimi potansiyel enerjisi.</b>', 1],
      ['Tren vadiye inerken hangi enerji dönüşümü gerçekleşir?', '<b>Yer çekimi potansiyel enerjisi → kinetik enerji.</b>', 1],
      ['Tren ikinci tepeye çıkarken hangi enerji dönüşümü gerçekleşir?', '<b>Kinetik enerji → yer çekimi potansiyel enerjisi.</b>', 1],
      ['Tur sonunda frenler treni durdururken trenin kinetik enerjisi hangi enerji biçimlerine dönüşür?', 'Sürtünme nedeniyle <b>ısı enerjisine</b> (bir kısmı da sese) dönüşür.', 1]] },
    { b: 'Kinetik ve potansiyel enerji hesabı', p: 2, g: 'Aşağıdaki soruları cevaplayınız. (g = 10 m/s² alınız.)', s: [
      ['Kütlesi 1000 kg olan otomobil 20 m/s hızla gidiyor. Kinetik enerjisi kaç joule’dür?', 'E<sub>k</sub> = ½ m v² = ½ × 1000 × 400 = <b>200 000 J</b>.', 3],
      ['Kütlesi 2 kg olan saksı yerden 10 m yükseklikteki balkonda duruyor. Yere göre potansiyel enerjisi kaç joule’dür?', 'E<sub>p</sub> = m g h = 2 × 10 × 10 = <b>200 J</b>.', 3],
      ['Otomobilin hızı 2 katına çıkarsa kinetik enerjisi kaç katına çıkar?', 'Kinetik enerji hızın karesiyle orantılıdır: <b>4 katına</b> çıkar (800 000 J).', 4]] },
    { b: 'Okçunun yayı', p: 1, g: 'Bir okçu yayını geriyor, bir süre bekliyor ve oku bırakıyor. Ok hedef tahtasına saplanıyor.', s: [
      ['Okçu yayı gererken hangi enerji dönüşümü gerçekleşir?', 'Okçunun kaslarındaki <b>kimyasal enerji → yayın esneklik potansiyel enerjisi</b>.', 1],
      ['Yay gergin beklerken enerji hangi biçimdedir?', '<b>Esneklik potansiyel enerjisi.</b>', 1],
      ['Ok bırakıldığında hangi enerji dönüşümü gerçekleşir?', '<b>Esneklik potansiyel enerjisi → okun kinetik enerjisi.</b>', 1],
      ['Ok tahtaya saplanıp durduğunda kinetik enerjisi neye dönüşür?', '<b>Isı ve ses enerjisine</b> dönüşür; bir kısmı tahtanın şeklini değiştirir.', 1]] },
    { b: 'Güneş’ten koşuya', p: 1, g: 'Bir sporcu sabah kahvaltısında ekmek ve meyve yiyor, öğleden sonra koşuya çıkıyor.', s: [
      ['Buğday ve meyve ağacı büyürken Güneş’ten gelen ışık enerjisi hangi enerji biçimine dönüşür?', 'Fotosentezle besinde depolanan <b>kimyasal enerjiye</b> dönüşür.', 2],
      ['Sporcu koşarken vücudundaki kimyasal enerji hangi enerji biçimlerine dönüşür?', '<b>Kinetik enerjiye ve ısı enerjisine</b> dönüşür. Sporcunun ısınması bundandır.', 3],
      ['Bu zincirdeki enerji dönüşümlerini baştan sona okla yazınız. Zincir enerji hakkında hangi genel sonucu gösterir?', '<b>Işık enerjisi → kimyasal enerji (besin) → kinetik enerji + ısı.</b> Enerji yoktan var olmaz, yok olmaz; bir biçimden başka bir biçime dönüşür.', 3]] },
    { b: 'Tanımdan enerji biçimine', p: 1, g: 'Aşağıda tanımı verilen enerji biçimlerinin adını yazınız.', s: [
      ['Cisimlerin hareketinden dolayı sahip olduğu enerji.', '<b>Kinetik enerji.</b>', 1],
      ['Cisimlerin yerden yüksekliğinden dolayı sahip olduğu enerji.', '<b>Yer çekimi potansiyel enerjisi.</b>', 1],
      ['Sıkıştırılmış ya da gerilmiş esnek cisimlerde depolanan enerji.', '<b>Esneklik potansiyel enerjisi.</b>', 1],
      ['Yakıtlarda, besinlerde ve pillerde depolanan enerji.', '<b>Kimyasal enerji.</b>', 1],
      ['Atom çekirdeğinde depolanan enerji.', '<b>Nükleer enerji.</b>', 1]] },
  ],
  '10.2.4': [
    { b: 'Salınan sarkaç', p: 2, g: 'Kütlesi 0,5 kg olan sarkaç topu, en alt noktadan 0,8 m yükseklikteki K noktasından ilk hızsız bırakılıyor. Hava direnci ve sürtünme ihmal ediliyor. (g = 10 m/s² alınız.)', s: [
      ['Topun K noktasındaki mekanik enerjisini en alt noktaya göre bulunuz.', 'K’de hız sıfırdır. E = m g h = 0,5 × 10 × 0,8 = <b>4 J</b>.', 3],
      ['Top en alt noktadan kaç m/s süratle geçer?', 'Mekanik enerji korunur: ½ m v² = 4, ½ × 0,5 × v² = 4, v² = 16, <b>v = 4 m/s</b>.', 4],
      ['Top karşı tarafta en çok kaç metre yüksekliğe çıkar? Nedenini yazınız.', 'Mekanik enerji korunduğu için bırakıldığı yüksekliğe çıkar: <b>0,8 m</b>.', 3]] },
    { b: 'Su kaydırağı', p: 2, g: 'Kütlesi 20 kg olan bir çocuk, 3,2 m yüksekliğindeki su kaydırağının tepesinden ilk hızsız kaymaya başlıyor. Sürtünme ihmal ediliyor. (g = 10 m/s² alınız.)', s: [
      ['Çocuğun tepedeki mekanik enerjisini kaydırağın alt ucuna göre bulunuz.', 'E = m g h = 20 × 10 × 3,2 = <b>640 J</b>.', 3],
      ['Çocuk kaydırağın alt ucuna kaç m/s süratle ulaşır?', '½ m v² = 640, 10 v² = 640, v² = 64, <b>v = 8 m/s</b>.', 4],
      ['Çocuk yüksekliğin yarısındayken (1,6 m) kinetik enerjisi kaç joule’dür?', 'Potansiyel enerjisi 20 × 10 × 1,6 = 320 J. Kinetik enerji = 640 − 320 = <b>320 J</b>.', 3]] },
    { b: 'Düşen cismin enerji tablosu', p: 2, g: 'Kütlesi 1 kg olan bir cisim yerden 20 m yükseklikten ilk hızsız serbest bırakılıyor. Hava direnci ihmal ediliyor. (g = 10 m/s² alınız.)' + tablo(['Yükseklik (m)', 'Potansiyel enerji (J)', 'Kinetik enerji (J)'], [['20', '200', '0'], ['15', '', ''], ['5', '', ''], ['0', '', '']]), s: [
      ['Tablodaki boş kutuları doldurunuz.', '15 m: <b>150 J, 50 J</b>. 5 m: <b>50 J, 150 J</b>. 0 m: <b>0 J, 200 J</b>.', 5],
      ['Her satırda potansiyel ve kinetik enerjinin toplamı kaç joule’dür? Bu neyi gösterir?', 'Her satırda <b>200 J</b>. Sürtünme yokken <b>mekanik enerji korunur</b>.', 3],
      ['Cisim hangi yükseklikte kinetik ve potansiyel enerjileri birbirine eşit olur?', 'İkisi de 100 J olmalıdır: m g h = 100, <b>h = 10 m</b>.', 2]] },
    { b: 'Sabit hızla inen paraşütçü', p: 2, g: 'Paraşütü açık, toplam kütlesi 80 kg olan bir paraşütçü <b>sabit hızla</b> 100 m alçalıyor. (g = 10 m/s² alınız.)', s: [
      ['Bu sırada paraşütçünün kinetik enerjisi ve potansiyel enerjisi nasıl değişir?', 'Hız sabit olduğundan kinetik enerji <b>değişmez</b>. Yükseklik azaldığından potansiyel enerji <b>azalır</b>.', 3],
      ['Paraşütçünün potansiyel enerjisi kaç joule azalmıştır?', 'ΔE<sub>p</sub> = m g h = 80 × 10 × 100 = <b>80 000 J</b>.', 3],
      ['Paraşütçünün mekanik enerjisi korunmuş mudur? Azalan enerji neye dönüşmüştür?', '<b>Korunmamıştır</b>, 80 000 J azalmıştır. Hava direnci nedeniyle <b>ısı enerjisine</b> dönüşmüştür.', 4]] },
  ],
  '10.2.5': [
    { b: 'Üç santral, bir tablo', p: 1, g: 'Hidroelektrik santral, nükleer santral ve doğal gaz santrali karşılaştırılacaktır.', s: [
      ['Her santralin kullandığı kaynağın yenilenebilir mi, yenilenemez mi olduğunu yazınız.', 'Hidroelektrik: <b>yenilenebilir</b> (su döngüsü). Nükleer: <b>yenilenemez</b> (uranyum). Doğal gaz: <b>yenilenemez</b> (fosil yakıt).', 3],
      ['Her santral için birer üstün yan yazınız.', 'Örnek cevap. Hidroelektrik: yakıt gideri yoktur, çalışırken sera gazı salmaz. Nükleer: az yakıtla çok enerji üretir. Doğal gaz: hava koşullarına bağlı değildir, istenince devreye alınır.', 3],
      ['Her santral için birer zayıf yan yazınız.', 'Örnek cevap. Hidroelektrik: baraj gölü çevredeki yaşam alanlarını değiştirir. Nükleer: radyoaktif atık sorunu vardır. Doğal gaz: sera gazı salar, kaynağı tükenir.', 2]] },
    { b: 'Enerji kaynakları: doğru mu, yanlış mı?', p: 1, g: 'Aşağıdaki ifadelerin doğru ya da yanlış olduğunu yazınız. Yanlış olanların doğrusunu yazınız.', s: [
      ['“Yenilenebilir enerji kaynaklarının çevreye hiçbir etkisi yoktur.”', '<b>Yanlış.</b> Etkileri fosil yakıtlara göre azdır ama sıfır değildir. Örneğin barajlar su altında kalan alanlardaki yaşamı etkiler.', 2],
      ['“Fosil yakıtlar yenilenemez, çünkü oluşmaları milyonlarca yıl sürer.”', '<b>Doğru.</b>', 2],
      ['“Güneş ve rüzgâr enerjisinden her an aynı miktarda elektrik elde edilir.”', '<b>Yanlış.</b> Üretim hava koşullarına ve günün saatine bağlıdır, süreklilik göstermez.', 2],
      ['“Fosil yakıtların yakılması sera gazı salımına yol açar.”', '<b>Doğru.</b> Açığa çıkan karbondioksit küresel ısınmayı artırır.', 2]] },
    { b: 'Jeotermal ve biyokütle', p: 1, g: 'Jeotermal enerji ve biyokütle enerjisi ile ilgili soruları cevaplayınız.', s: [
      ['Jeotermal enerjinin kaynağı nedir? İki kullanım alanı yazınız.', 'Kaynağı <b>yer kabuğunun derinliklerindeki ısıdır</b> (sıcak su ve buhar). Kullanım: <b>elektrik üretimi</b>, <b>konut ve sera ısıtması</b>, kaplıcalar.', 3],
      ['Biyokütle enerjisi nelerden elde edilir?', '<b>Bitki ve hayvan atıklarından</b>: odun, tarım artıkları, hayvan gübresi, organik çöpler.', 2],
      ['Bu iki kaynak yenilenebilir midir? Gerekçenizi yazınız.', '<b>İkisi de yenilenebilirdir.</b> Yerin iç ısısı insan ömrü ölçeğinde tükenmez; bitki ve hayvan atıkları sürekli yeniden oluşur.', 3]] },
  ],
});
