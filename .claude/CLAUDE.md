# benfizikyapamiyorum.com — proje notu

Bu dosya, site sahibi Timur YILDIRIM ile normal sohbette yürütülen işlerin devir notudur (19 Aralık 2026).
Nokta ile başlayan klasörde durur, çünkü GitHub Pages (Jekyll) bu klasörü yayınlamaz; kök dizindeki bir .md dosyası herkese açık olurdu.
Fiyat, bağlantı ve sürüm numaralarını işlem yapmadan önce repodan doğrula. "Belirsiz" yazan yerler sohbette netleşmemiştir.

Repo: `benfizikyapamiyorum/benfizikyapamiyorum-site`. GitHub Pages; `main`'e push edilince 2–3 dakikada yayına girer.

## 1. Site ve marka

- **Sahibi:** Timur YILDIRIM, 16 yıllık fizik öğretmeni (Sakarya). Marka: "Ben Fizik Yapamıyorum" (BFY). Instagram: @benfizikyapamiyorum. Ürün serisi "Yapabilirim" (slogan: "Fizik yapamıyorum demeyi bırak.").
- **Amaç:** Maarif Modeli'ne uygun lise fiziği (9–12) ve YKS hazırlığı. Ücretsiz not, test, simülasyon ve yazılı provasıyla ziyaretçi çekmek; dijital kitap, Hoca Kiti ve PDF paketleri satmak.
- **Hedef kitle:** Lise öğrencisi (ana kitle), fizik öğretmeni (Hoca Kitleri, öğretmen lisansı), veli (reklam sayfası `yapabilirim/`, Veli Karnesi).
- **Ton:** Sade, sakin, güven veren Türkçe. Öğrenciye "sen" diye hitap edilir. Timur'un sözleriyle: giriş "ticarethane gibi" olmamalı, "paragöz gibi gözükmeden", "amatör olmasın", "zamanın çok ötesinde", büyük bir şirket gibi.
- **Renkler:** `--c-ink:#173f36` (koyu yeşil), `--c-text:#253d35`, `--c-muted:#596a62`, `--c-line:#dbe3da`, `--c-paper:#f7f8f3`, `--c-gold:#f1ca75`. Jenerik "yapay zekâ mavisi" istenmiyor.
- **Yazı tipi:** Tek font, Plus Jakarta Sans. Yapabilirim ürün sayfalarındaki italik başlıklar kaldırıldı. `styles.css` içinde eski sayfalar için Fraunces tanımları duruyor; hangi sayfaların hâlâ kullandığı belirsiz.
- **Görseller:** Şematik, özensiz çizim istenmiyor ("çok uyduruk"). Blog yazılarında gerçek fotoğraf kullanılır. PDF ve soru şekilleri, Hoca Kiti'ndeki gerçekçi şekil kütüphanesi kalitesinde olmalı.
- **Kaçınılacaklar:**
  - "Yapay zekâ kokan" Türkçe, karışık fontlar, jenerik mavi.
  - Dijital kitapları "yalnızca telefona kurulur" gibi sunmak (bilgisayar ve tablette de çalışır).
  - Üründe olmayan özelliği yazmak, başarı garantisi vermek, YKS 2027 için doğrulanmamış müfredat iddiası.
  - YKS 2028 için açıklanmamış bilgiyi kesinmiş gibi yazmak (soru sayısı, konu kapsamı ve sınav tarihi açıklanmadı).
  - Takip sayfasında fiyat, lisans ya da satış dili.
  - Öğrenciyi WhatsApp'tan Timur'a yönlendirmek (yalnızca Instagram).

## 2. Ürünler ve fiyatlar

Fiyatlar `kaynak-magazasi.html` ve ürün sayfalarından okunmuştur. Shopier bağlantılarının tamamı bu sayfalardadır (`https://www.shopier.com/benfizikyapamiyorum/<ürün no>`); ürün–bağlantı eşlemesini oradan al, buradan ezbere kullanma.

| Ürün | Fiyat | Not |
|---|---|---|
| Yapabilirim 9 / 10 / 11 (dijital kitap) | ₺599 (her biri) | Öğrenci ve öğretmen lisansı aynı fiyat. Tek ödeme, süresiz lisans, güncellemeler ücretsiz. Uygulama: `/calis/` |
| Sınıf paketi (Yapabilirim + Yazılıya 3 Gün Kala) | ₺699 | Ayrı ayrı ₺898 |
| Yapabilirim TYT Maarif | ₺799 | 24 konu, 39 deneme, 7 tarama, 1.264 soru (23 Aralık). Uygulama: `/tyt/` |
| Ben Fizik Yapabilirim YKS 2027 TYT | ₺599 | Eski (2018) müfredat. Uygulama: `/yks2027-tyt/` |
| Ben Fizik Yapabilirim YKS 2027 AYT | belirsiz (repodan doğrula) | Uygulama: `/yks2027-ayt/` |
| Deneme Paketi (yalnız denemeler, dijital lisans) | ₺199 | Önce ₺149'du |
| Yazılıya 3 Gün Kala | tek yazılı ₺199, 1.+2. yazılı ₺299 | Sınıf başına |
| Kamp Föyü | ₺199 | İade güvencesi satırı bunda gösterilmez |
| Konu Soru Paketi (konu başına) | ₺99 | Önce ₺59'du |
| Basılı 9. sınıf fizik kitabı | ₺399 (kargo dahil) | Maarif dijital kitaplarıyla (9, 10, 11, TYT Maarif) birlikte alınırsa +₺100. YKS 2027 ürünlerinde bu ek yok |
| Hoca Kitleri (9, 10, 11) | belirsiz: mağazada ₺1.299 "tek öğretmen lisansı" görünüyor | Repodan doğrula |
| 12. sınıf Hoca Kiti | normal ₺2.999, 2026 sonuna kadar ₺1.499 | Lisans linkiyle, 7 günlük deneme |
| Fizik Atölyesi | ₺459 | 30 Kasım'a kadar ₺249 tanışma fiyatıydı |
| Diğer mağaza ürünleri | repodan oku | Sohbette ele alınmadı |

- **İade:** Sitede "3 gün iade güvencesi" yazıyor (Kamp Föyü hariç).
- **Yakında:** "Yapabilirim AYT" (Maarif) birkaç ay içinde TYT'nin yanına eklenecek. TYT + AYT paket fiyatı, ön satış ve 12. sınıf vaadi kararlaştırılmadı; AYT çıkana kadar ertelendi.
- **Uygulamalar:**
  - Fizo: App Store `apps.apple.com/tr/app/fizo-ben-fizik-yapam%C4%B1yorum/id6815309623`, Google Play `com.benfizikyapamiyorum.fizo`, web `fizo.benfizikyapamiyorum.com`
  - HocaMeet: App Store `apps.apple.com/tr/app/hocameet/id6814831147`, Google Play `com.hocameet.app`
- **Koleksiyon (kıyafet):** `lofux.com/benfizikyapamiyorum` adresine bağlı.
- **Öğretmen İş Birliği Programı:** Hocalar Shopier indirim koduyla satış yapar; `?ref=` parametresi ve `bfy-ref.js` buna ayrılmıştır. Oranlar konuşulmadı.

## 3. Alınmış kararlar

**Yorumlar**
- Yalnızca ürün sahibi yorum yazabilir. Ücretsiz içerik için yorum seçeneği kaldırıldı.
- İki doğrulama yolu var:
  - Dijital kitap ve Hoca Kiti: imzalı lisans. Cihazdaki lisans otomatik bulunur ya da 8 haneli kod veya lisans linki girilir.
  - PDF ürünleri: Shopier sipariş numarası (6–12 hane) ve ürün adı.
- Ürünün içinde "Yorum yaz" satırı var (`calis/yorum-ek.js`).
- Her yorum Timur onaylamadan yayınlanmaz. Soyadı tam görünmez (ad + soyadın baş harfi). Yorumlar satın alma sayfalarında fiyatın yanında gösterilir.

**Ana sayfa**
- Girişteki deney alanı "tahmin sorusu + hedefli atış" görevi (`bfy-hero-gorev.js/css`), yayında.
- Öğrenci sınıfını seçince önce dijital kitaplar, altında diğer bölümler görünür.

**Ücretsiz notlar**
- Bütün ücretsiz içerik tek adreste: `/ucretsiz/pdf`. Instagram linki ve otomatik mesaj oraya gider. Sayfa sade kalmalı.
- Senaryo çalışma sorularında tekrar olmaz: bir sınıfın senaryoları arasında aynı soru, bir kâğıt içinde benzer soru olmaz.

**YKS 2028 Takip (`yks-2028-takip.html`)**
- Öğrenci "kendini çok güvende ve prof kollarda hissetmeli". Sınav odaklı, yalnızca fizik; simülasyona yönlendirme yok.
- Saf süreç takibi: plan; her konuda üç basamak (Konu → Soru → Test); "Zorlandıkların" kutusundan PDF ve test; ders ders deneme net takibi.
- Ürünlerle bağ gevşek: bağlantılar dijital kitabı açar, fiyat/lisans/satış cümlesi yok.
- 11 ve 12. sınıf öğrencisi 9–10 konularını Yapabilirim TYT'nin 24 konusuyla ("TYT tekrarı") çalışır; 9 ve 10. sınıf kendi sınıf kitabını görür.
- İletişim yalnızca Instagram, WhatsApp yok ("watsaptan bana bulaşmasın").
- Eski `yks.html` önce takibe, 24 Aralık’ta `yks-fizik.html` sayfasına yönlendirildi.

**2028 Soru Koçu (`2028-soru-kocu.html`)**
- "2028 Tipi 10 Fizik Sorusu" PDF'inden üretilen dört adımlı çözüm koçu: soru ne istiyor → veri nerede → tuzak ne → şimdi çöz. 30 soru yayında (ilk 10’u PDF’ten).

**İstatistik**
- WhatsApp kanalı linkleri `?wa` ile biter ve "whatsapp" kaynağı sayılır. `?ref=` kullanılmaz.

**Diğer**
- Barındırma taşınmayacak ("başka yere taşıyamayız, bir sürü dosyamız var"). Okul akıllı tahtaları için Cloudflare proxy açıldı.
- Koleksiyon için yeni tişört tasarımı işi o sohbette iptal edildi (başka sohbette ele alınmış olabilir: belirsiz).
- Play Console satıcı beyanı ertelendi; son tarih 1 Şubat 2027.

## 4. Yapılacaklar (öncelik sırasıyla)

1. ~~Soru Koçu'na kalan 4 soru~~: yapıldı, 10 soru yayında (19 Aralık 2026).
2. **Fizo bağlantısı ("Telefonda Fizo ile devam et").**
   - Site tarafı: takipte konulara ve "Bu haftanın işi" kartına, MEB kazanım koduyla Fizo bağlantısı/QR.
   - Fizo tarafı Fizo'nun kendi kodunda; verilecek emir Bölüm 6'da (Codex için yazıldı, Fizo Claude'a taşınınca oradaki oturuma verilir). Fizo hazır olmadan site tarafını yayına alma.
   - Timur'a "düğmeyi önizlemede hazırlayayım mı?" diye soruldu, yanıt gelmedi.
3. ~~7 yoruma "Doğrulanmış alıcı" rozeti~~: yapıldı; Timur hepsinin alıcı olduğunu doğruladı. Rozet açıklaması "yorumu yazanın ürünü satın aldığı doğrulandı" oldu (lisansla gönderilmeyenleri de kapsar).
4. **Yorum akışını gerçek lisansla dene.** Testler üretilmiş deneme anahtarıyla yapıldı; gerçek müşteri lisansı ve Hoca Kiti'nin 8 haneli koduyla denenmedi.
5. **Formspree spam koruması.**
   - Formda aynı tarayıcıdan sınır (açıldıktan sonra en az 4 sn, gönderimler arası 60 sn, günde en fazla 5) ve reCAPTCHA v2 kutusu (`RECAPTCHA_SITE_KEY` = `6LfzmksuAAAAAN8n4bOjwL8W_LxNOKJlhtXiWaJU`, herkese açık).
   - Ürün yorumları 19 Aralık'ta ayrı bir Formspree formuna taşındı: `xkjbvyko` ("Ürün yorumları"). 19 Aralık'ta Timur bu formda Custom reCAPTCHA'yı (v2, gizli anahtar onda) açtı; Formshield de açık. "Restrict to domain" yapılmadı (reCAPTCHA doğrudan istekleri zaten durdurduğu için gerekli değil). Gerçek bir gönderimle henüz denenmedi.
   - Eski form `xykqweby` blog yorumları, oyunlar, yıllık plan ve Hoca Kiti deneme formlarında kullanılıyor: **orada reCAPTCHA açma**, bütün bu formlar bozulur.
6. **Takip: yedek kodu ve tekrar takvimi: canlıda (19 Aralık).**
   - Yedek kodu: kayıt sunucusuz bir koda sıkıştırılır, `yks-2028-takip.html#yedek=<kod>` bağlantısı ve QR ile taşınır (`bfy-qrcode.js`, qrcode-generator 1.4.4, MIT; yalnız panel açılınca yüklenir). Kodda kişisel bilgi yok. `takip.js` içindeki `YEDEK_SIRA` sırası ASLA değişmez; yeni konu listenin sonuna eklenir.
   - Tekrar takvimi: Test basamağı bitince tarih tutulur (`st.t`, `st.r`); konu +7 gün, +30 gün ve sınava ~6 hafta kala "Bu haftanın işi"ne döner, haftada en fazla 3.
   - Yeni sayaçlar: `takip_tekrar`, `takip_yedek`, `takip_yukle` (analytics.js izin listesinde, istatistik sayfasında; Firestore kabul ediyor).
   - Diğer dersler için konu ekleme YAPILMAYACAK (Timur: "biz fizikçiyiz"); deneme netleri bütün dersleri zaten kapsıyor.
7. **TYT + AYT paketi:** Yapabilirim AYT çıkınca YKS sayfasında sade bir birleşik fiyat. O zamana kadar bekle.
8. ~~Okul akıllı tahtası testi~~: Timur 23 Aralık 2026’da tahtada sitenin açıldığını bildirdi.
9. **HocaMeet / Fizo web:**
   - HocaMeet web düzeltmesi Codex'te; ardından Search Console doğrulaması.
   - Fizo web SEO'su ancak kaynak ve yayın hedefi doğrulandıktan sonra.
   - App Store metinleri bir sonraki iOS sürümüyle güncellenecek. Play mağaza listeleme incelemeleri bekliyor.
10. **Site boyutu:** GitHub Pages 1 GB sınırına karşı ilk çare eski kit9/kit10/kit11 PDF'lerini sıkıştırmak, ama "şimdilik dursun"; Timur söylemeden yapma.

## 5. Geri bildirimler (Timur'un sözleriyle)

- **Site girişi:** "ticarethane gibi olmasın", "paragöz gibi de gözükmeden şu karmaşayı hallet", "daha kolay bi ana sayfa istiyorum", "zamanın çok ötesinde". Yeni ana sayfa için: "böyle çok daha iyi oldu".
- **Girişteki deney:** "daha pro bişey olsun istiyorum".
- **YKS 2028:** "öyle hoşuna gitsin ki para harcamak zorunda kalsın", "kendini çok güvende ve prof kollarda hissetmeli", "simülasyona girtmeyelim… sınav odaklı", "tamam sadece fizik", "çocuk yapamadıklarından pdf ve test üretebilsin", "genel net takibi de olsun… ders ders", "tik koyabileceği konular bile olabilir düşünelim".
- **Takip–ürün ilişkisi:** "koçluk kısmıyla bunların aslında bu kadar alakası olsun mu? yani süreç takibi gibi mi olcak" → sade süreç takibine dönüldü.
- **Çalışma biçimi:** "önce bana neler planladığımızı anlatsaydın" → büyük işte önce plan anlatılır.
- **Takip etiketi:** "Zor" etiketi yanlış anlaşıldı; "Zorlandım" yapıldı.
- **Blog görselleri:** Şematik çizimler için "görseller çok uyduruk"; gerçek fotoğraf istendi.
- **Tişört tasarımları:** "çok kötüler kaliteyi arttır ve tek tek göster", ardından iptal.
- **Ücretsiz notlar:** "indirilebilir pdf lerimiz de çok kaliteli olmalı", "her şey aynı yerde olmalı ya tek bi link olmalı", "sorular kendini tekrarlamasın".
- **Yorumlar:** "bu yorumları dijital ürünleri gerçekten alanlar yapabilmeli", "ürünün içinde de yorum yaz olabilir kolayca görebileceği".
- **Reel (2. yazılı senaryoları):** Paylaşımdan sonra "Acaba erken mi paylaştık", "etkileşimi beğenmedim". Öneri: silme, sabitle, sınav haftasında ikinci reel. Rakamlar paylaşılmadı.
- **Sahte form gönderimleri:** "o büyük ihtimalle ergen bi öğrencimdi".
- **YKS 2028 sayfası ve 10 soruluk PDF:** "çok iyi bence yayına al".
- **3B oyun ve simülasyonlar (bu oturum):** Takılma, "piksel piksel" görünen arka plan, sahneyi kapatan sonuç kartı ve tam ekranda ayarların kaybolması şikâyet edildi; "görenler vauv desin istiyorum". Giderildi: 8K arka planlar, sahne dışında sonuç kartı, panelli tam ekran.

## 6. Bekleyen metin: Fizo için Codex emri

Yayınlanmamış başka sayfa metni yok. Bu emir Timur'a iletildi; Codex'e verilip verilmediği belirsiz.

```
Fizo'ya "BFY takip sayfasından devam et" girişi ekle.

1) Derin bağlantı: fizo.benfizikyapamiyorum.com/?konu=<MEB kazanım kodu>&kaynak=bfy-takip
   adresi açıldığında (örnek: ?konu=FİZ.10.2.3) uygulama doğrudan o konunun çalışma
   ekranını açsın. Kod tanınmıyorsa ana ekran açılsın, hata gösterilmesin.
   Aynı bağlantı Android ve iOS uygulamasında da çalışsın (uygulama yüklüyse uygulama,
   değilse web).
2) Fizo'daki bütün fizik konularının listesini kazanım koduyla birlikte tek bir JSON
   olarak dışa ver (kod, sınıf, ünite, konu adı). Dosyayı bana gönder; BFY sitesindeki
   konu listesiyle karşılaştırılacak.
3) Mevcut assetlinks.json, ödeme, mesajlaşma ve gizlilik ayarlarına dokunma.
   Yayından önce güncel canlı kaynağı yeniden al, eski sürüm numarasını güncel sayma.
   Gizli anahtarları mesajlara yazma.
4) Bitince bana şunu yaz: bağlantı biçimi aynen çalışıyor mu, değiştiyse yeni biçim ne.
```

Reel konuşma metni ve Instagram açıklaması yazılıp kullanıldı; tam metinleri yok.

## 7. Dosyalar ve kaynaklar

**Üretilen sayfalar: elle düzenleme**
- `yks-2028-takip.html`:
  - Kaynak `araclar/takip/` (`takip.html`, `takip.css`, `takip.js`, `uret.py`). Kaynağı değiştir, sonra `python3 araclar/takip/uret.py` çalıştır (`--onizleme` → `onizleme/yks-2028-takip.html`).
  - Konu kataloğu `olustur/index.html` içinden okunur. TYT konuları `takip.js` içindeki `TYT` ve `TYT_ES` sabitlerinde.
  - Tarayıcı kaydı: `bfy_yks2028_takip_v2`.
- `2028-soru-kocu.html`:
  - Kaynak `araclar/koc/` (`koc.html`, `koc.css`, `koc.js`, `sorular.js`, `uret.py`).
  - Üst menü ve alt bilgi `yks-2028-takip.html` dosyasından alınır. Şekiller `img/koc/*.webp`.

**Yorumlar**
- `bfy-yorumlar.js`, `bfy-yorumlar.css`, `bfy-yorumlar.json` (yayındaki yorumlar, 10 kayıt; puan yazmayan yorumda `puan` alanı olmaz, yıldızsız çıkar).
- `araclar/yorum/dogrula.js`: `node araclar/yorum/dogrula.js "<lisans_kodu>"` gelen yorumdaki lisans kodunun geçerliliğini söyler.
- `calis/yorum-ek.js`: ürün içi "Yorum yaz" kartı. `calis/`, `tyt/`, `yks2027-tyt/`, `yks2027-ayt/` `index.html` dosyalarında `<script defer src="/calis/yorum-ek.js?v=4"></script>` satırı var. **Bu kitaplar başka yerde yeniden derlenirse satır şablona da eklenmeli, yoksa kaybolur.**

**Diğer**
- `bfy-hero-gorev.js/css`: ana sayfa giriş deneyi.
- `analytics.js`, `bfy-istatistik.html`: sayaçlar ve istatistik sayfası.
- `notlar/arsiv.json` (notlarda `konu` alanı var), `_haftalik/hub.py`, `_haftalik/GOREV.md`: haftalık not otomasyonu; `konu` alanı takipteki konuya not bağlar.
- `yks.html`: yalnızca yönlendirme (`yks-fizik.html`). `sitemap.xml`: takip ve koç ekli.
- `2028-yks-fizik.html`, `ucretsiz/BFY-2028-Tipi-10-Fizik-Sorusu.pdf`: YKS 2028 bilgi sayfası ve 10 soruluk PDF.
- `ucretsiz/`: 1. dönem 2. yazılı dosyaları ve sınıf başına 5 senaryo çalışma kâğıdı (18 PDF); üretim araçları `araclar/ucretsiz/`.
- `onizleme/`: gizli önizleme sayfaları (noindex): `giris-deneyi.html`, `yks-2028-takip.html`, `soru-kocu.html`.
- 3B oyun ve simülasyonlar: `sim3d/bfy3d-core.js` (ortak motor), `sim3d/bfy-sky.js` (keskin 360° arka plan), `bfy-atis3d.js` (3B Eğik Atış), `oyun3d/` (oyunlar). JS değişince çağıran sayfadaki `?v=` artırılır.

**Repo dışında**
- `BFY_2_yazili_senaryo_reels.mp4`: Timur'un Mac'inde, Filmler klasöründe.
- Timur'un tasarım panosu (Main / İllüzyon / Baskılar çerçeveleri, koleksiyon tasarımları): içeriği belirsiz.

## 8. Hesaplar ve entegrasyonlar

- **GitHub Pages:** siteyi barındırır. Akış: `git pull --rebase` → commit → `main`'e push.
- **Cloudflare:** alan adının önünde proxy açık (okul tahtaları için). Sürümlü dosyaları 4 saat önbelleğe alır (bkz. Kurallar).
- **Shopier:** bütün satışlar. Lisans teslimi satış oldukça otomatik; günde bir kontrol.
- **Netlify:** yalnızca lisans arka ucu (`bfy-geri.netlify.app/api/kod?k=<8 haneli kod>` → lisans linki). Site Netlify'da değil.
- **Firebase / Firestore:** `analytics.js` sayaçlarını yazar.
  - Güvenlik kuralları repoda değil.
  - Yeni olay adlarının (`takip_*`, `koc_*`) kurallarca kabul edildiği canlıda sınandı; sayaçların arttığı ayrıca doğrulanmadı.
- **Formspree:** iki form, ikisi de Timur'un Gmail'ine düşer. `xkjbvyko`: ürün yorumları (reCAPTCHA'lı). `xykqweby`: blog yorumları, oyunlar, yıllık plan, Hoca Kiti deneme (reCAPTCHA'sız).
- **Gmail:** yorum bildirimleri ve alıcılara yorum isteği e-postaları.
- **Google Search Console:** site ekli.
- **Google Play Console:** Fizo ve HocaMeet yayında. Satıcı (trader) beyanı bekliyor (son tarih 1 Şubat 2027). Yapay zekâ beyanı işaretli.
- **App Store Connect:** iki uygulama yayında; metin güncellemeleri sonraki sürümle.
- **Instagram:** "NOT/PDF" yazana otomatik mesaj kurulu olduğu söylendi; çalışıp çalışmadığı belirsiz.
- **Fizo ve HocaMeet kodu:** Bu repoda değil. Fizo'nun kodu Aralık 2026'da Codex'ten Claude'a taşınıyor (ayrı bir sohbette); HocaMeet'in durumu belirsiz.
- **Fizo ile ilişki (karar, 19 Aralık):** YKS 2028 Takip ve 2028 Soru Koçu **sitede kalır** (Google'dan gelen öğrenci ve Shopier satışı sitede); Fizo bunların ücretli "devam" katmanıdır: bildirim, hesapla eşitleme, kişisel çalışma. Bağ: "Telefonda Fizo ile devam et" bağlantısı; Takip'in yedek kodu ileride Fizo'ya aktarılabilir. Bu yüzden takip ve koçtaki konular MEB kazanım kodlarıyla (`FİZ.10.2.3` biçimi) ve dijital kitap konu kimlikleriyle (`10.2.3`) tutulur; yeni içerikte de bu eşleme korunmalı.

## 9. Kurallar

**Timur'un kalıcı kuralları**
- Yeni sayfa ve tasarım değişiklikleri önce `onizleme/` altında hazırlanır; Timur "yayınla" demeden canlıya alınmaz. Büyük işte önce plan anlatılır.
- Yorumlar ve blog yorumları yalnızca onun sözüyle ("onayla") yayınlanır.
- Barındırma taşınmaz.
- Teslimden önce her şey denetlenir; ikinci bir düzeltme turu gerektirmeyecek kalite. Şekiller özellikle.
- İşi baştan sona kendin yap; adımları ona geri verme.
- Türkçe, kısa ve doğrudan yaz.
- Soru yazarken: çoğu orta, az kısmı zor, çok azı çok zor. Küsuratlı sayı çok nadir.
- Takipten WhatsApp'a yönlendirme yok; Instagram olabilir.
- `?ref=` kullanma (hoca ortaklığına ayrılmış); kanal için `?wa`.
- Uzun işler kaybolmamalı: çalışırken GitHub'a yedekle.

**Güvenlik ve gizlilik**
- Lisans kodu ve lisans numarası hiçbir zaman herkese açık JSON'a yazılmaz. Hoca Kiti'nin cihazdaki şifreleme anahtarı hiçbir yere gönderilmez.
- Şifre, anahtar ve token mesajlara ve repoya yazılmaz.
- Play satıcı beyanına yanlış ya da eksik adres yazılmaz.

**Fizo / HocaMeet (Timur'un aynen verdiği kurallar)**
- "work/hocam eski kaynak; buradan derleyip yayınlama."
- "Yayın öncesinde mevcut canlı Sites kaynağını yeniden al ve yerel değişikliklerle karşılaştır. Eski sürüm numaralarını güncel kabul etme."
- "Android assetlinks.json, ödeme, mesajlaşma ve öğretmen mahremiyeti değişikliklerini koru."
- "Kontrollerden sonra build:sites kullan; npm run build çalıştırma ve yeni Sites projesi oluşturma."
- "Fizo'nun güncel yayın hedefini ve kaynak klasörünü doğrulamadan yayın yapma."
- "GitHub deposu kullanıldığını doğrulamadan varsayma."

**Teknik tuzaklar**
- **Cloudflare önbelleği:**
  - Yeni bir `?v=` sürümünü yayına girmeden önce çağırma; eski içerik o sürüm adıyla önbelleğe alınır.
  - Yayını HTML sayfasına `?x=<rastgele>` ekleyerek kontrol et.
  - Bir JS/CSS değiştiyse onu çağıran sayfalardaki `?v=` değerini artır.
- **CSS:** `.clarity-page button{font:inherit}` kuralı tek sınıflı buton yazı tipi kurallarını ezer; seçicinin başına `#main ` ekle. `font: … inherit` kısaltması geçersizdir.
- **Önizleme sayfaları:** iki `robots` etiketi kalmasın; üreticiler eskisini siler.
- **Lisans yapısı:**
  - ECDSA P-256 imzalı belirteç; veri `B2|sinif|seviye|no|ad`.
  - Sınıf kodları: 9, 10, 11, 12; 20 TYT Maarif; 21 AYT Maarif; 22 YKS 2027 TYT; 23 YKS 2027 AYT; 24–26 deneme paketleri. Seviye 2 öğretmen.
  - Tarayıcı kayıtları: `bfy_lisanslar`, `bfy_lisans` (eski), `bfy_hoca_kiti`.
- **Dijital kitap adresleri:**
  - `/calis/?sinif=N#/konu/ID/not`, `…/sorular`, `#/kt/ID` (süreli test).
  - TYT'de `/tyt/#/…`; konu kimlikleri `T.1.1`–`T.7.4`.
  - Not Oluşturucu: `/olustur/#sinif=10&konu=10.2.3,10.2.4&icerik=tam`; TYT için `/tyt/olustur/#konu=T.3.1,T.3.2&icerik=tam`.
  - Ücretsiz kullanımda konu başına 4 soru açık.
- **Müfredat:** Serbest düşme ve atışlar 11. sınıftadır. 12. sınıf Maarif fiziği ilk kez 2027–2028'de okutulacak; ünite adları: Kuvvet ve Hareket, Enerji, Dalgalar, Madde ve Doğası.
- **MEBİ:** Arka ucunu sayfa içi kodla yoklama girişimi engellendi; yeniden deneme.

## Senaryo Dosyaları ve Son Gece Kâğıtları: canlıda (21 Aralık 2026)

Timur ücretsiz notların MEB senaryolarına göre zenginleştirilmesini istedi; yeni haftada "takip et, NOT yaz" reels'i çekecek.
- **Karar:** eski senaryo çalışma kâğıtları yerinde durur (`ucretsiz/senaryo/<s>-sinif-fizik-2-yazili-senaryo-<k>.pdf`); yeniler **ekstra** olarak yanına eklendi (`…-senaryo-<k>-dosyasi.pdf`). Timur zor soruları çıkarttı, kolay "ısınma" soruları ekletti ("zorları kaldır… daha kolay şeyler ekle", "eskileri dursun").
- **Senaryo Dosyası:** soru haritası + öğrenme çıktısı kartları ("nasıl soru gelir", mini örnek, puan kaçıran hatalar) + ısınma soruları + 1. prova (eski kâğıt) + 2. prova (tekrar etmeyen 108 yeni soru) + çözümler.
- **Son Gece Kâğıdı:** sınıf başına tek sayfa, `ucretsiz/<s>-sinif-fizik-2-yazili-son-gece.pdf`.
- **Kaynak:** `_haftalik/senaryo.js` (üretici), `banka-b.js` + `banka-b10.js` + `banka-b11.js` (2. prova), `cikti-not.js`, `isinma.js`, `songece.js`. `node senaryo.js <s>` çıktıyı `_haftalik/out/` altına yazar; PDF'ler `ucretsiz/senaryo/` ve `ucretsiz/` altına elle kopyalanır.
- **Sayfa:** `araclar/ucretsiz/uret.py` "Senaryonu seç, dosyanı al" kutusunu `araclar/ucretsiz/senaryo-<s>.json` dosyasından kurar (`"yayinda": true`). Bu json'lar silinirse sayfa eski düz bağlantılara döner. Sayaç: `senaryo_sec`.
- **Denetim:** cevaplar elle, basit işlemler betikle kontrol edildi; bağımsız ikinci denetim yapılmadı.

## Gizlilik sayfası ve reklam çerezi izni: canlıda (23 Aralık 2026)

- `gizlilik.html` (KVKK aydınlatma metni): elle düzenleme; kaynak `araclar/gizlilik/`, `python3 araclar/gizlilik/uret.py`. Yeni bir form, hizmet ya da veri toplanan yer eklenirse metin de güncellenmeli. Hukukçu kontrolü yapılmadı.
- `bfy-cerez.js`: Meta pikselini (`bfy-meta.js`) yalnızca ziyaretçi kabul ederse yükler. `bfy-meta.js` hiçbir sayfadan doğrudan çağrılmaz. Şerit yalnızca `.bfy-alt` alt bilgisi ya da `data-cerez-serit` olan sayfalarda çıkar; yeni reklam sayfasına bu özelliği ekle. İzin vermeyenler Meta raporunda görünmez.
- Yeni sayfanın alt bilgisinde "Gizlilik ve çerezler" bağlantısı bulunmalı.

## Yapabilirim ürün sayfaları: kısa düzen canlıda (24 Aralık 2026)

- `9-`, `10-`, `11-sinif-fizik-paketi.html` ve `tyt-fizik-paketi.html` telefonda ~21 ekrandan ~10 ekrana indi. Artık doğrudan kökte düzenlenir. `yks2027-tyt-fizik.html` ve `yks2027-ayt-fizik.html` de aynı düzende yayında (yorumlar sayı şeridinin altında, TYT + AYT paketi fiyat kartının yanında). `araclar/urun/kisalt.py` işini bitirdi: yayındaki kısa sayfalarda yeniden çalıştırma.
- `[data-pf-license]` kartları silinmez: üstteki fiyat kutusu fiyatı ve bağlantıyı onlardan okur (`bfy-purchase.js`).
- Bu ürünlerin yayınlanmış yorumu yoktu, yorum bölümü altta. Bir ürünün ilk yorumu yayınlanınca `data-bfy-yorumlar` bölümünü sayı şeridinin hemen altına al.
- **Soru sayıları** (kitabın ekranıyla aynı; `BFY_BANK` içinde `sorular` + `setler[].sorular`): 9: 786, 10: 819, 11: 743, TYT: 893 konu + 273 deneme + 98 tarama = 1.264. YKS 2027 TYT: 884 konu + 47 deneme (329) + 6 tarama (84) = 1.297, 48 simülasyon, 221 çıkmış soru benzeri. YKS 2027 AYT: 735 konu + 18 deneme (252) + 5 tarama (70) = 1.057, 43 simülasyon, 269 çıkmış soru benzeri. Günlük 7 soru toplama katılmaz. Kitaba soru eklenince ürün sayfaları, `index.html`, `kaynak-magazasi.html`, `yapabilirim/`, `bfy-vitrin.js`, `prova/prova.js`, `bfy-arama.json` ve `cekim/` birlikte güncellenir.

- **Shopier:** 20 ürünün açıklamasındaki sayılar 23 Aralık'ta siteyle eşitlendi. Soru sayısı değişirse Shopier açıklamaları da değişmeli. **Bekliyor:** 25 Aralık'ta sitede 786 / 819 / 743 oldu; Shopier'de 12 ürün hâlâ 778 / 811 / 735 yazıyor (51625370, 51625401, 51545360, 51545319, 51387941, 51387991, 53129935, 53129864, 53129971, 53272411, 53272374, 53272431). API anahtarı Timur tarafından silindi; Shopier'e bir sonraki girişte düzeltilir.

## Yazılıdan Kaç Alırım? testi: canlıda (24 Aralık 2026)

- `yazilidan-kac-alirim.html` (`?sinif=9&senaryo=2` ile seçili açılır). Elle düzenleme: kaynak `araclar/kac/` (`kac.html`, `kac.css`, `kac.js`, `sorular.js`, `uret.py`), `python3 araclar/kac/uret.py` (`--onizleme`).
- Akış: sınıf → MEB senaryosu → 10 soru → tahmini not aralığı (15 puan), konu durumu, en pahalı hata, 3 günlük plan, hikâye kartı. Not hep "tahmini" yazılır; gerçek yazılı notlarıyla karşılaştırılmadı.
- `sorular.js`: 78 soru, doğru seçenek hep ilk sırada, her yanlış şıkkın nedeni yazılı. Yeni soru aynı biçimde eklenir. Timur başka bir sohbette MEBİ tarzı özgün sorular hazırlatıyor; hazır olunca buraya eklenebilir (MEBİ soruları kopyalanmaz).
- Sayaçlar: `kac_basla`, `kac_bitir`, `kac_paylas`, `kac_plan` (ücretsiz not/PDF), `kac_kitap` (sorular ya da ürün sayfası); istatistik sayfasında. Ana sayfanın 9–11 panelleri ve `/ucretsiz/pdf` teste bağlı. 1 Ocak civarında sonuçlara bak.
- **Test kutusu (canlıda, 25 Aralık):** `araclar/kac/kutu.py` çok ziyaret alan 23 sayfaya kutuyu ekler (`--onizleme`; yeniden çalıştırılabilir; yazılılar bitince `--sil`). Stil `bfy-kac-kutu.css`, sayaç `kac_kutu`.
- Test 1. dönem 2. yazılıya göredir; 2. dönemde soruları ve senaryo dağılımı yenilenmeli, bağlantılar o zamana kadar kaldırılmalı.

## Öne çıkan yorum şeridi: canlıda (25 Aralık 2026)

- `<section class="clarity-wrap" data-bfy-yorum-serit data-sayfa="ana" hidden></section>`: `bfy-yorumlar.json` içinde `one` alanı olan ilk üç yorumu gösterir (`one`, yorumun içinden aynen alınır). Yeri: `index.html` (sınıf panelinin altı) ve `kaynak-magazasi.html` (ürünlerin üstü). Yorum json'u değişince `bfy-yorumlar.js` içindeki json `?v=` ve bu iki sayfadaki `?v=` artırılır.
- Reels kaynağı: `araclar/reels/kac/` (`score.js`, `song.js`, `film.js`; animation-studio motoruyla çalışır, ekran görüntüleri canlı testten çekilir). Seslendirme dosyaları `vo/1.wav`–`vo/6.wav` konunca müziğe karışır. Türkçe ses anahtarsız alınır: `https://translate.googleapis.com/translate_tts?ie=UTF-8&tl=tr&client=gtx&q=<metin>` (Google Çeviri sesi; metinler `score.js` içindeki `vo`).

## YKS arama sayfaları: canlıda (24 Aralık 2026)

- `yks-fizik.html`, `tyt-fizik-konulari.html`, `ayt-fizik-konulari.html` (hedef aramalar: yks fizik, tyt fizik, ayt fizik). Elle düzenleme: kaynak `araclar/yks/` (`uret.py`, `veri.json`, `yks.css`); `python3 araclar/yks/uret.py --onizleme`. Yıl × konu dağılımı kitaplardaki soru analizinden gelir (`cikmis` alanı; TYT 63/63, AYT 126/126), sayılar elle yazılmaz. Yeni sınavdan sonra `veri.json` güncellenir.
- `yks.html` artık `yks-fizik.html` sayfasına yönlenir (hash içinde `yedek=` varsa takibe); alt bilgilerdeki "YKS hazırlık" bağlantıları da oraya gider. Yeni sayfa eklenince `sitemap.xml` ve `python3 araclar/arama-dizini.py` güncellenir.
- Search Console (24 Aralık): silinen `ucretsiz-fizik-notlari.html` ve `ucretsiz-yazili-kartlari.html` `/ucretsiz/pdf` adresine yönlenir; dört dijital kitapta canonical var (kitap yeniden derlenirse korunmalı).

## Oyunların yenilenmesi: Roket İnişi canlıda (25 Aralık 2026)

- Timur bütün site oyunlarının daha derin, kaliteli ve gerçekçi olmasını istedi; Roket İnişi, Eğik Atış, Devre Ustası, Grafik Yarışı, Denizaltı, Düşüş, Mercek ve Şahin bitti. `roket-oyunu.html` doğrudan kökte düzenlenir; JS değişince sayfadaki `?v=` artırılır.
- Dosyalar: `oyun3d/roket-fizik.js` (SI birimleriyle fizik + 12 görev), `oyun3d/roket-oyun.js` (akış, göstergeler, ses, "Neden böyle oldu?" paneli), `oyun3d/roket-sorular.js`, `oyun3d/roket3d-v2.js` (3B). Eski `oyun3d/roket3d.js` yalnızca `onizleme/oyunlar/roket-oyunu.html` için duruyor.
- Görev sayıları değişirse `node araclar/oyun/roket-dene.js` çalıştır: her görev iki otomatik pilotla da inilebilir olmalı.
- Adres `/onizleme/` içindeyse skor ve form gönderilmez. Firestore skor üst sınırı 2160.
- Çimde beyaz pus: `grass_rough.jpg` parlaklık haritası yüzeyi ıslak gibi yansıtıyor; haritayı kaldırıp `roughness = 1` yapmak çözer (Eğik Atış'ta da denenmeli).
- Fizo uygulaması ayrı kodda: sitedeki oyun değişikliği uygulamaya kendiliğinden gitmez (Fizo tarafı buradan doğrulanmadı).

## Eğik Atış Nişancı: yeni hâli canlıda (25 Aralık 2026)

- `egik-atis.html` doğrudan kökte düzenlenir; JS/CSS değişince sayfadaki `?v=` artırılır. Eski `oyun3d/nisanci3d.js` yalnızca `onizleme/oyunlar/egik-atis.html` için duruyor.
- Dosyalar: `oyun3d/nisan-fizik.js` (fizik, 12 görev, çözücü, günün denemesi), `nisan-oyun.js` (akış, grafikler), `nisan-sorular.js`, `nisan3d-v2.js` (3B). Sonraki oyunlar için ortak: `oyun3d/oyun.css` (görünüm) ve `oyun3d/arazi.js` (Ay, Mars, Dünya arazisi). Roket İnişi kendi sayfasındaki stili ve arazi kodunu kullanmayı sürdürür.
- Görev değişirse `node araclar/oyun/nisan-dene.js` çalıştır (her hedefin çözümü ve 30 günlük görev sınanır).
- Skor: görevlerin en iyi puanlarının toplamı; günlük deneme `mod: 'gunluk'` ile aynı tabloya (`egikatis_skorlar`), yalnızca ilk deneme. Üst sınır 50000.
- Yeni oyunu yayına alırken: önizlemeyi köke taşı (`<base>` ve noindex çıkar, canonical + index gelir), `oyunlar.html` kart metni, `sitemap.xml`, `python3 araclar/arama-dizini.py`; skor göndermeyi sahte tabloyla sına.

## Devre Ustası: yeni hâli canlıda (25 Aralık 2026)

- `devre-ustasi.html` doğrudan kökte düzenlenir; JS/CSS değişince sayfadaki `?v=` artırılır. Eski `oyun3d/devre3d.js` artık kullanılmıyor.
- Dosyalar: `oyun3d/devre-fizik.js` (düğüm gerilimleriyle devre çözücü, 12 görev, günün devresi, tahmin şıkları), `devre-oyun.js`, `devre-sorular.js`, `devre3d-v2.js`, `devre.css` (`oyun.css` üstüne).
- Görev değişirse `node araclar/oyun/devre-dene.js` (bütün yerleşimleri dener). 3B'siz tarayıcıda oyun şema görünümüyle çalışır.
- Günün devresi tabloya yazılmaz: `devre_skorlar` için Firestore kuralının `mod`/`gun` alanlarını kabul ettiği bilinmiyor. Skor üst sınırı 50000.

## Grafik Yarışı: yeni hâli canlıda (25 Aralık 2026)

- `grafik-yarisi.html` doğrudan kökte düzenlenir; JS/CSS değişince sayfadaki `?v=` artırılır. Eski `oyun3d/grafik3d.js` artık kullanılmıyor.
- Oyuncu grafiğin eğimini okuyup ivme (ya da hız) kolunu ayarlar. Dosyalar: `oyun3d/grafik-fizik.js` (hareket, 12 görev, günün grafiği, çözümleme), `grafik-oyun.js`, `grafik-sorular.js`, `grafik3d-v2.js`, `grafik.css` (`oyun.css` + `devre.css` üstüne; `devre.css` değişirse bu oyuna da bak).
- Görev değişirse `node araclar/oyun/grafik-dene.js` (hızlı ve yavaş bilgisayar sürücüsü, tahmin yanıtları, 90 günün grafiği).
- Skor `grafik_skorlar` tablosuna yalnız ad, skor, ts ile yazılır; üst sınır 50000. Günün grafiği tabloya yazılmaz.

## Denizaltı Kaptanı: yeni hâli canlıda (25 Aralık 2026)

- `denizalti-kaptani.html` doğrudan kökte düzenlenir; JS/CSS değişince sayfadaki `?v=` artırılır. Eski `oyun3d/denizalti3d.js` artık kullanılmıyor.
- Gemi 10 m³, boşken 9000 kg; pompa 50 kg'lık adımlarla çalışır, g = 10. Dosyalar: `oyun3d/deniz-fizik.js` (12 görev, günün dalışı), `deniz-oyun.js`, `deniz-sorular.js`, `deniz3d-v2.js`, `deniz.css` (`oyun.css` + `devre.css` + `grafik.css` üstüne; bunlar değişirse bu oyuna da bak).
- 3B kamera ölçeği oyundaki `alan()` işlevinden gelir: üstteki yazılar ve sahne aynı metre ölçeğini kullanır.
- Görev değişirse `node araclar/oyun/deniz-dene.js` (iki bilgisayar kaptanı, tahmin yanıtları, 90 günün dalışı).
- Skor `denizalti_skorlar` tablosuna yalnız ad, skor, ts ile yazılır; üst sınır 50000. Günün dalışı tabloya yazılmaz.

## Düşüş Görevi: yeni hâli canlıda (25 Aralık 2026)

- `dusus-gorevi.html` doğrudan kökte düzenlenir; JS/CSS değişince sayfadaki `?v=` artırılır. Eski `oyun3d/dusus3d.js` artık kullanılmıyor.
- Oyuncu hesaplayıp paketi doğru anda bırakır. Dosyalar: `oyun3d/dusus-fizik.js` (12 görev, günün teslimatı), `dusus-oyun.js`, `dusus-sorular.js`, `dusus3d-v2.js`, `dusus.css` (`oyun.css` + `devre.css` + `grafik.css` + `deniz.css` üstüne; bunlar değişirse bu oyuna da bak).
- Görev değişirse `node araclar/oyun/dusus-dene.js`. 3B kamera ölçeği oyundaki `alan()` işlevinden gelir; `f` küçük ekranda araçları büyütür, metre ölçeği değişmez.
- Skor tablosu yok: Firestore `dusus_skorlar` için izin vermiyor (403). Yalnız kişisel rekor, rozet ve paylaşım kartı.
- Dört dijital kitabın içindeki `OYUNLAR` sabitinde bu oyunun tanıtım kartı var; oyunun içeriği değişirse o metin de değişir (kitap yeniden derlenirse kontrol et).
- Rozet toplamı `oyunlar.html` içinde elle yazılır (`tot`, 8 oyunda 93).

## Mercek Keskin Nişancı: yeni hâli canlıda (25 Aralık 2026)

- `mercek-nisanci.html` doğrudan kökte düzenlenir; JS/CSS değişince sayfadaki `?v=` artırılır. Eski `oyun3d/optik-motor.js`, `optik-seviyeler.js` ve `mercek3d.js` artık kullanılmıyor.
- Lazer ayar sırasında kapalı: öğrenci hesaplar, sonra ateşler. Dosyalar: `oyun3d/mercek-fizik.js` (ışın izleme, 12 görev, günün atışları), `mercek-oyun.js`, `mercek-sorular.js`, `mercek3d-v2.js`, `mercek.css` (`oyun.css` + `devre.css` + `grafik.css` + `deniz.css` + `dusus.css` üstüne; bunlar değişirse bu oyuna da bak). Optik Maarif'te 11. sınıftadır.
- Görev değişirse `node araclar/oyun/mercek-dene.js` (her sahnede yalnız doğru ayar vurmalı; 90 günün atışları).
- Skor `mercek_skorlar` (ad, skor, ts), üst sınır 27300: görev başına en çok 2250. Bu sınır aşılırsa kayıt reddedilir.

## Satış planı (25 Aralık 2026)

- Sıra: 1) kilit ekranı, 2) sayaçlar ve düşen yorum kartı, 3) ürün sayfasında fiyattan önce denenebilir soru, 4) test sonucunda eksiğe bağlı kitap önerisi, 5) ₺699 sınıf paketini öne almak. Sahte geri sayım, stok baskısı, uydurma yorum, not garantisi yok.
- **Kilit ekranı canlıda (25 Aralık):** `calis/kilit-ek.js` dört kitapta yüklü; lisanslı cihazda görünmez (gizli sekmede bak). Değişince dört kitapta `kilit-ek.js?v=` artırılır. Geri almak için dosyada `YAYINDA = false`. Ürün fiyatı değişirse `URUN` tablosu da değişir.
- **Sayaçlar canlıda:** kitaplar artık `analytics.js`'i `data-yalin` ile yükler (yalnız sayar). Yeni: `kilit_gor`, `kilit_al`, `kilit_veli`, `kilit_kod`, `sinif_paketi_*`, `panel_sinif_paketi_*`. `product_view` artık YKS 2027 sayfalarını, `shop_click` sınıf paketi düğmelerini de sayar: 25 Aralık öncesiyle doğrudan karşılaştırma. İki hafta sonra bak.
- **Test sonucunda kitap kartı canlıda (25 Aralık):** kaynak `araclar/kac/kac.js` içindeki `kitapHTML` (fiyat `FIYAT`); kitabı bu cihazda açık olana satış gösterilmez. Sayaçlar `kac_oneri`, `kac_oneri_al`. Konu başına soru sayısı `araclar/kac/uret.py` içindeki `KITAP` (sorular + setler); kitaba soru eklenince o da güncellenir.
- **Sınıf paketi satın alma anında, canlıda (25 Aralık):** `python3 araclar/urun/paket.py` 9, 10, 11 ürün sayfalarının fiyat kutusuna "Yazılıya 3 Gün Kala’yı da ekle, + ₺100" satırını (`[data-pf-paket]`, davranış `bfy-purchase.js`, işaretsiz gelir) ve `yazili-3-gun-kala.html` sayfasına ₺699 bağlantısını koyar. Sayaçlar `sinif_paketi_ust_*`, `yazili3_sinif_paketi_*`, `yazili3_sayfa_*`. `.pf-paket` sınıfı TYT ve YKS 2027 sayfalarında başka kutunun adı, kullanma. Fiyatlar `paket.py` ve `bfy-purchase.js` (₺898) içinde. Timur "sınıf paketi" adını anlaşılmaz buldu; sitede adı "Kitap + yazılı kitapçığı" (Shopier'deki ürün adında "Sınıf Paketi" duruyor). Satış planının beş adımı da tamam.
- **Ürün sayfasında soru:** altı ürün sayfasında canlı (25 Aralık; anahtarlar 9, 10, 11, tyt, y27t, y27a). Kaynak `araclar/urun/soru.py` (sorular, `sekil/<sınıf>.svg`), `bfy-urun-soru.css/js`. `python3 araclar/urun/soru.py 11` yalnızca soru kartını yeniler, sayfanın geri kalanı kökte elle düzenlenir; `--onizleme` önizlemeye yazar. Sorular kitaptan, nedenler kitaptaki çözümden alınır. Sayaçlar `vitrin_coz`, `vitrin_kitap`. Kitaptaki soru değişirse vitrindeki kopyası da değiştirilir.
- Kitaplar yeniden derlenince sondaki satırlar kaybolabiliyor (22 Aralık'ta `yorum-ek.js` iki kitaptan düşmüştü). Derlemeden sonra dört `index.html` sonunda `analytics.js`, `kilit-ek.js`, `yorum-ek.js` (ve `calis/`te `veli-ek.js`) var mı bak.

## İlk yapılacaklar

1. Önizlemede bekleyen iş yok. **Takip'te hedef bölüm** 19 Aralık'ta canlıya alındı: öğrenci YÖK Atlas verisinden bölüm seçer (ya da netleri kendi yazar); son 3 denemesinin ortalaması ders ders hedefle karşılaştırılır, öncelikler ve öneriler çıkar, fizikte takipteki konulardan somut iş önerilir. Veri `veri/yks-hedef-netler.json` (2025 yerleştirmesi, 20.821 program, yerleşen son adayın netleri); üretici `araclar/takip/hedef_veri.py` (her yıl yerleştirme netleri açıklanınca yeni yılla çalıştır, `takip.js` içindeki `HEDEF_VERI` ?v= artır, sonra `uret.py`; YÖK Atlas API `yokatlas.yok.gov.tr/api/netler/search`, ortamın ağ izninde açık). Yedek kodu sürüm 2 (hedef dahil; hedef yoksa sürüm 1). Sayaç `takip_hedef`.
2. Fizo bağlantısının site tarafını önizlemede hazırla (Bölüm 6). Fizo hazır olmadan yayına alma.
3. Yorum akışını gerçek bir müşteri lisansıyla ve Hoca Kiti'nin 8 haneli koduyla dene.

## Şahin Kuvvet Görevi: canlıda (26 Aralık 2026)

- Üçüncü Şahin oyunu: `sahin-gorevi.html`, doğrudan kökte düzenlenir; JS/CSS değişince sayfadaki `?v=` artırılır. `sahin-yaris.html` (serbest yarış) ve `sahin-ivme-yarisi.html` (deney) ayrı sayfalar olarak kalır.
- Dosyalar: `oyun3d/sahin-fizik.js` (12 görev, günün sürüşü), `sahin-oyun.js`, `sahin-sorular.js`, `sahin3d.js`, `sahin-ses.mjs`, `sahin.css` (`oyun.css` + `devre.css` + `grafik.css` + `deniz.css` + `dusus.css` + `mercek.css` üstüne). Görev değişirse `node araclar/oyun/sahin-dene.js`.
- Skor tablosu yok (Firestore'da koleksiyonu yok); yalnız kişisel rekor, rozet ve paylaşım kartı.
- **Reels (26 Aralık):** kaynak `araclar/reels/sahin/`: `reel.js` oyunun 3B sahnesini kare kare çeker (`plan.js` kameralar), `ui.js` oyun ekranını, `ov.js` yazıları, `kurgu.py` filmi birleştirir, `dinle.py` konuşmayı yazıya döküp denetler. Google Çeviri sesi KULLANILMAZ (Timur beğenmedi): pro Türkçe sesi Timur animasyon sohbetinden wav olarak getirir, cümleler `vo/pro-1..8.wav` diye bölünür. Görüntü gerçek hızda, hareket bulanıklığıyla çekilir; son kare bekletilmez. `S` ortam değişkeni çalışma klasörüdür. Lastik sesi CC BY 3.0: paylaşım açıklamasında kaynak yazılır (Tom Haigh, qubodup).

## Site tanıtım reels'i (26 Aralık 2026)

- Kaynak `araclar/reels/tanitim/`: `ekran*.js` sitenin telefon ekranlarını, `oyun.js` oyun sahnelerini çeker (`$S/t/e`, `$S/t/g`), `film.html` sahneleri çizer (`D` = sahne süreleri), `film.js 0/4`…`3/4` kareleri yazar, `muzik.py` müziği üretir (`ses.json` varsa seslendirmeyi karıştırır), `olc.py` donan kare arar. Seslendirme Timur'dan wav olarak gelir. Kodla üretilen müziği Timur amatör buldu: reels `MUZIK=0 python3 muzik.py` ile müziksiz (konuşma + efekt) verilir, müziği o ekler.

## YKS 2028 sayfaları: canlıda (27 Aralık 2026)

- Timur'un onayladığı plan: 1) `2028-yks-fizik.html` yeni düzen (açılış sorusu, "Doğru mu, söylenti mi?" kartları), 2) `2028e-hazir-misin.html` 8 soruluk beceri testi, 3) Soru Koçu 10'dan 30 soruya, 4) Takip sadeleşmesi (üniteler kapalı, yol haritası, haftalık seri). Dördü de canlıda.
- **Soru Koçu 30 soru: canlıda (27 Aralık).** Sınıf ve beceri seçimi, haftanın sorusu (pazartesi değişir). Yeni 20 soru `araclar/koc/sorular2.js`, şekilleri `araclar/koc/sekil.js` (çizim araçları `araclar/2028/sekil.js`'ten gelir). Sorunun ilk satırındaki alan sırası değişmez (Takip üreticisi okur). Koç adımında doğru seçenek en uzun seçenek olmasın. Soru eklenince `koc` ve `takip` üreticileri çalışır; soru sayısı `araclar/2028/giris.html`, `test.js` ve `koc/uret.py` içinde yazılı.
- **Takip sadeleşmesi: canlıda (27 Aralık).** Plan kurulunca en üstte "Bu haftanın işi"; üniteler yol haritasında kapalı duraklar; zorlandıkların, netler ve "2028 için ne belli" kapalı kutularda. Haftalık seri: `st.s` (hafta numarası -> biten iş sayısı, pazartesi başlar). Yedek kodunda seri varsa sürüm 5/6 (= sürüm 1/2 + sonda seri); eski kodlar okunur. Yayınlarken `python3 araclar/takip/uret.py`, sonra `koc` ve `2028` üreticileri (kabuğu takip sayfasından alırlar).
- Kaynak `araclar/2028/`, `python3 araclar/2028/uret.py [--onizleme]`. `2028-yks-fizik.html` elle düzenlenmez.
- Sayaçlar: `hazir_basla`, `hazir_bitir`, `hazir_paylas`, `hazir_calis`, `y28_soru`, `y28_kart`, `y28_test`; istatistik sayfasında. Teste ana sayfanın YKS paneli, Takip ve Soru Koçu bağlı.
- Resmî bilgiler 28 Kasım'da kontrol edildi; MEB sitesine bu ortamdan erişilemiyor.

## Doğrulanmış kullanıcı mührü (27 Aralık 2026)

- Yorumlardaki "✓" yerine çizim mühür: `bfy-yorumlar.js` içindeki `MUHUR`, stil `.bfy-muhur`. 27 Aralık'ta canlıya alındı.
- Yorum istekleri: alıcı e-postayı yanıtlayarak da yorum yazabilir (alıcının kendi adresi satın almayı doğrular). Yanıt gelince Timur'un onayıyla `bfy-yorumlar.json` dosyasına eklenir. Hoca Kiti'nin 8 haneli kodu yorum formunda doğrudan geçmez; kit o cihazda bir kez açılmış olmalı. Kime yazıldığı Gmail'de "gönderilenler"de durur, kişi listesi repoya yazılmaz.
- Rozet yazısı herkeste "Doğrulanmış kullanıcı" (27 Aralık).
- Timur'un kuralı: sitede yorumun yanına "hediye" yazılmaz. Yorum isteyen e-posta kısa olur, yalnızca ürün hakkında yorum rica eder; hediyeden söz edilmez.

## Şahin sayfaları: performans düzenlemesi (29 Aralık 2026)

- Üç sayfa: `sahin-yaris.html` (`sahin/`), `sahin-gorevi.html` (`oyun3d/sahin3d.js`), `sahin-ivme-yarisi.html` (`bfy-sahin-race.mjs`). Görüntü değişmedi.
- Pist yarışının dokuları artık `sahin/*.webp`, `sahin/gok.hdr` (yansıma, 1024×512) ve `sahin/gok.jpg` (görünen gökyüzü; ton eğrisi dosyanın içinde, three.js sRGB gökyüzüne ton uygulamaz). Kökteki eski `bfy-asphalt-*`, `bfy-evening-sky.hdr` başka sayfalarda kullanılıyor, silme.
- Takılma tuzağı: ışık sayısı değişince (far, ikinci araba görünür olunca) bütün malzemeler yeniden derlenir. Yanmayan farlar sahnede tutulmaz; ikinci araba gizlenmez, uzağa park edilir.
- Yavaş cihazda çözünürlük kendiliğinden düşer, seçilen kademe bir hafta hatırlanır (`bfy-sahin-kalite`, `bfy_sahin_kalite`). `sahin3d.js` değişmeyen kareyi yeniden çizmez; `frame(.001)` her zaman çizer (paylaşım kartı).

## Simülasyon paneli yenilemesi (29 Aralık 2026)

- Timur simülasyonların "PhET gibi", yapay zekâ yapımı olduğu belli olmayan panellere kavuşmasını istedi. `egik-atis-3d.html` canlıda (motor `bfy-atis3d-v2.js`; eski `bfy-atis3d.js` kullanılmıyor). Yedi 3B sayfa (`optik-3d`, `enerji-sarkac-3d` vb.) 29 Aralık'ta yeni panel ve film ışığıyla yayına alındı. On 2B sayfa (`*-laboratuvari.html`) da aynı gün yeni panelle yayına alındı. Değişiklik: `python3 araclar/sim/uret.py <ad> --yayinla` (Python 3.12+; ad verilmezse 17 sayfanın hepsini üretir). Geri almak için kökteki sayfa bir önceki commit'ten alınır.
- **Bu 17 sayfa elle düzenlenmez:** `python3 araclar/sim/uret.py [ad ...]` önizleme, `--yayinla` kök. Kabuk `uret.py`, içerikler `l_*.py` (2B: `l_2b_a.py`, `l_2b_b.py`), liste `icerik.py`, simgeler `simge.js`. Yayınlayınca kökteki sayfadan başlık, JSON-LD ve test okunur; sayfa adı değişmez.
- 3B motorlar `sim3d/lab-*-v2.js`, 2B motorlar `sim3d/iki-*.js`; ortak: `lab-ortak.js` (denetim, defter, görev), `panel.js/css`, `iki.js` (2B çizim, yalnız gerektiğinde çizer), `sakin.js` (3B'de boş kareyi çizmez). Ortak dosya değişince `?v=` onu çağıran yerlerde artırılır (`panel.css` için `uret.py` içindeki `CORE`).
- Kurallar: emoji yok, süslü slogan yok, sekmeler Keşfet / Ölç / Görev, ayar sağda, oynatma altta. `.a3-grid` ve `#stage` kalmalı (akıllı tahta), `BFYGrowthLab` kalmalı (haftalık görev: basinc-kaldirma-3d, carpisma, egik-atis-3d, devre). Küçük resimler `img/sim/`. Metinde sınıf yazmadan önce `olustur/index.html` kataloğuna bak.

## Şahin'le Serdivan: İPTAL (29 Aralık 2026)

- **Timur görüntüyü beğenmedi ("yanlar belli olmuyor, önde parlak bir şeyler çıkıyor") ve işi iptal etti. Devam ettirme, yayınlama.** Başka şehirler ve bu sokakta çekilecek reels de iptal. Dosyalar yalnız `onizleme/` için duruyor; aşağısı kayıt içindir.

- Timur'un isteği: "Şahin'le Sakarya'da fizik keyfi", sonra diğer şehirler. İlk bölge Serdivan (Mehmet Akif Ersoy Caddesi, Cadde 54). `onizleme/sahin-serdivan.html`, doğrudan düzenlenir; JS/CSS değişince `?v=` artırılır (motorun içe aktardığı dosyalar dahil).
- Harita: Overture Maps / OpenStreetMap. `araclar/sehir/indir.py` veriyi indirir, `veri.py <klasör>` `sehir/serdivan.json` üretir (yeni şehir için merkez ve sınırlar orada), `doku.py` zemin dokusu. Açılış ekranındaki "© OpenStreetMap" satırı silinmez (lisans şartı). Yollar, bina yerleri, yaya geçitleri gerçek; kat sayısı, yol genişliği, cephe ve dükkân adları tahmin. Gerçek işletme adı ve logosu kullanılmaz; Google görüntüsünden model çıkarılmaz.
- `oyun3d/sehir-fizik.js` (sürüş; değişirse `node araclar/oyun/sehir-dene.mjs`), `sehir3d.js` (dünya), `sehir-film.js` (mercek, hareket, renk), `sehir-oyun.js`, `sehir.css`. Altı gerçekçilik özelliği "Görüntü" panelinde tek tek kapanır. Araba maskesi alfa kanalındadır: saydam malzemelere `TOPLA` ya da `SAYDAM` verilir.
- **Altı görev** `oyun3d/sehir-gorev.js` içinde (ortalama hız, yer değiştirme, durma mesafesi, ıslak yol, kavşakta merkezcil kuvvet, tepki süresi): önce hesap sorusu (doğru şık ilk sırada), sonra sürüş, sonra ölçüm ve neden. Görev ya da harita değişirse `node araclar/oyun/sehir-gorev-dene.mjs` (otomatik sürücü). Puan 600 üzerinden, yalnız cihazda (`bfy_serdivan_v1`); skor tablosu yok. g = 9,8.
- Sırada: Timur'un fotoğraflarıyla cepheler, telefon denemesi, sonra yayın. Gerçek telefonda akıcılık ölçülmedi.
- Reels Tarz 1 ("Bu sahneyi fizik yaptı"): Blender sahnesi `araclar/reels/sokak/` (bpy ile `sahne.py`, renk `post.py`, yazılar `yazi.py`). Dört örnek kare gönderildi; video, sokak oyunda oturunca orada çekilecek.

## Oyunlarda film görüntüsü canlıda (29 Aralık 2026)

- Sekiz oyunun 3B dosyası artık `oyun3d/<oyun>3d-v3.js` (roket, deniz, dusus, grafik, nisan, devre, mercek, sahin). Fizik, akış ve soru dosyaları değişmedi. Eski `-v2.js` dosyaları ve `sahin3d.js` geri dönüş için duruyor: geri almak için sayfadaki tek script satırı eski dosyaya çevrilir.
- Ortak katman `sim3d/sinema.js`: `createSinema(W)` hava (ışık, pus, renk), odak bulanıklığı, hareket bulanıklığı ve su altı ışığını ekler; `F.bagla(...)` oyunun kendi `W.frame` çağrısına takılır. Ağaç ve ot: `oyun3d/cevre.js`. Değişince çağıran dosyalardaki `?v=` artırılır.
- Timur yeni oyun ve simülasyonların da bu görünümde olmasını istiyor. Sekiz 3B simülasyona da uygulandı (29 Aralık): motorlar `createSinema(W)` + `F.sakin(...)` kullanır, `lab` / `labnotr` / `labdis` havaları. Laboratuvarda hareket bulanıklığı ve kum yok, optikte renk tonu değiştirilmez, ölçüm yazıları net kalır. Geri almak için kökteki sayfa bir önceki commit'ten alınır (eski motorlar `sim3d/lab-*.js` duruyor). Gerçek telefonda denenmedi.
