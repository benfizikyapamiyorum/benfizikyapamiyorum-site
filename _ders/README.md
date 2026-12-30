# BFY ders sunumları (YouTube uzun video serisi)

Her ders için tek dosyalık, canlı bir sunum sayfası üretir: `sunum/<slug>.html`.
Adres: `https://benfizikyapamiyorum.com/sunum/<slug>.html` (arama motorlarına kapalı, noindex).

## Sayfa nasıl kullanılır (iPad + OBS "YouTube Yatay" sahnesi)
- Parmakla dokun: sıradaki adım açılır (madde, formül, çözüm adımı, tablo hücresi).
- Apple Pencil: sayfanın üstüne doğrudan yazar. Her slaytın çizimi ayrı saklanır.
- ‹ geri, › ileri, ⛶ tam ekran. Klavyede ok tuşları / boşluk da çalışır.
- Aynı link video açıklamasına konur, öğrenci de adım adım çözümü kendi açar.

## Yeni ders eklemek
1. `_ders/dersler/ornek-ders.js` dosyasını kopyala, `slug`, `baslik`, `dersAdi` ve slaytları değiştir.
2. `node _ders/build.js _ders/dersler/<ders>.js` çalıştır. Çıktı `sunum/<slug>.html`.
3. Tüm slaytları açık hâlde ekran görüntüsüyle denetle, sonra commit + push (site yayına girer).

## Slayt türleri (`_ders/kit.js`)
- `kapak({etiket, baslik, vurgu, aciklama})`: koyu açılış.
- `bolum({etiket, baslik, aciklama})`: bölüm arası.
- `konu({etiket, kod, baslik, giris, maddeler, sekil})`: maddeler tek tek açılır.
  Madde: `'metin'`, `{metin, vurgu:'F1'}` ya da `{formul:'R² = F₁² + F₂²', aciklama, vurgu}`.
- `soru({etiket, kod, baslik, baglam, tablo, sekil, maddeler, yatay})`: her maddenin çözümü
  `adimlar` dizisiyle adım adım, sonda `cevap` koyu kutuda açılır. Soru numarası otomatik.
- `kapanis({baslik, vurgu, aciklama})`: abone ve site çağrısı.
- Şekil: `k.svg(w, h, içerik)` ve `k.ok({x1,y1,x2,y2,ad,etiket,renk})`.
  Bir adımda `vurgu:'R'` yazılırsa o adım açıkken şekilde yalnızca `ad:'R'` olan ok parlar.

## Motor
`motor.css` ve `motor.js`, 1. yazılı sunumlarından (sunum/9-1-yazili.html) alınan, denenmiş motordur.
Yazı boyu, tüm adımlar açıkken slayta sığacak şekilde otomatik küçülür.

## Ek özellikler
- `gizli: true` (k.ok, g.v, g.kesik'in 5. argümanı): şekil öğesi, adı bir adımın `vurgu`sunda geçip o adım açılana kadar görünmez.
  Sorunun cevabı olan oklar (bileşke, diyagram kuvvetleri) böyle çizilir, soru ilk açıldığında cevap görünmez.
- `cevapVurgu: 'R'`: maddenin son (koyu) cevap kutusu açılınca şekilde vurgulanacak/görünecek öğeler.
- `k.V('C')`: vektör adının üstüne ok koyar (vektör ile büyüklük karışmasın).
- Sayı ve birimler satır sonunda bölünmez (3 600 000 J, 2 kW gibi), kit bunu kendisi yapar.

## Haftalık ders düzeni
Dosya adı: `<sınıf>-hafta-<hafta no>-<konu>.js`. Hafta ve konu: `ucretsiz/pdf.html` içindeki okul takvimi
(takvim-9/10/11). Öğrenme çıktısı ve sınırlamalar: tymm.meb.gov.tr fizik dersi ünite sayfaları.
Her ders yayından önce: sayıları Python ile doğrula, cevabı görmeyen ayrı bir ajana denetlet, tüm slaytları
boş ve tamamen açık hâlde ekran görüntüsüyle kontrol et.

## Yeni video standardı (30 Aralık 2026, Timur onayladı)

Sınav haftasından sonraki bütün ders videolarında uygulanır. Dayanak: 10. sınıf videolarında 30. saniyede kalan %56-64, ortalama izlenen %23-27.

- **Kamera:** telefon OBS'e bağlanmaz, tripotta kendi başına kaydeder (yatay, 1080p 30). Göz hizasında, tabletin hemen arkasında. Başta bir el çırpma; montajda ses eşleştirilir. Canlı yayında eski kamera kullanılır.
- **Ekran:** sağdaki sabit yazı şeridi yok; kamera 2-3 kat büyük. Üç görüntü: girişte tam ekran Timur, çözerken soru + Timur, önemli yerde soruya yakınlaşma. Geçişler montajda yapılır.
- **Giriş:** introdan önce en çok 10 saniyelik merak sorusu, sonra 3 saniyelik kısa intro. Selamlama uzatılmaz.
- **Her videoda:** en az bir "Sen çöz" (5 saniyelik geri sayım, ses), bir "tuzak anı" (önce yanlış, ekran kızarır, sonra doğrusu), 20 saniyelik gerçek deney ya da site simülasyonu.
- **Süre:** tek konu, 7-9 dakika. Efekt abartılmaz.
- **Ölçüm:** yayından bir hafta sonra 30. saniyede kalan ve ortalama izlenme yüzdesi eskilerle karşılaştırılır.
