/* BFY · Mercek Keskin Nişancı — bonus sorular (doğru seçenek a sırasında; ekranda karıştırılır) */
window.BFY_MERCEK_SORU = [
  { q: "Düzlem aynaya 35°’lik gelme açısıyla gelen ışının yansıma açısı kaç derecedir?", opts: ["35°", "55°", "70°", "145°"], a: 0, exp: "Gelme açısı yansıma açısına eşittir. İkisi de normalden ölçülür." },
  { q: "Gelen ışın sabitken düzlem ayna 15° çevriliyor. Yansıyan ışın kaç derece döner?", opts: ["30°", "15°", "7,5°", "45°"], a: 0, exp: "Yansıyan ışın aynanın döndüğü açının iki katı kadar döner." },
  { q: "Düzlem aynada gelen ışınla yansıyan ışın arasındaki açı 80°. Gelme açısı kaç derecedir?", opts: ["40°", "80°", "50°", "10°"], a: 0, exp: "Aradaki açı gelme ve yansıma açılarının toplamıdır: 80 / 2 = 40°." },
  { q: "Havadan cama 45° ile giren ışın camda 30° ile kırılıyor. Camın kırma indisi yaklaşık kaçtır? (sin 45° = 0,71, sin 30° = 0,50)", opts: ["1,42", "1,50", "0,70", "2,00"], a: 0, exp: "n = 0,71 / 0,50 = 1,42." },
  { q: "Kırma indisi 1,5 olan camda ışığın hızı kaç m/s’dir? (c = 3·10⁸ m/s)", opts: ["2·10⁸", "3·10⁸", "4,5·10⁸", "1,5·10⁸"], a: 0, exp: "v = c / n = 3·10⁸ / 1,5 = 2·10⁸ m/s." },
  { q: "Tam yansıma hangi durumda gerçekleşebilir?", opts: ["Camdan havaya, sınır açısından büyük açıyla gelirse", "Havadan cama, büyük açıyla gelirse", "Normal doğrultusunda gelirse", "Camdan havaya, sınır açısından küçük açıyla gelirse"], a: 0, exp: "Işık yoğun ortamdan az yoğun ortama geçmeli ve gelme açısı sınır açısını aşmalıdır." },
  { q: "Fiber optik kabloda ışık hangi olayla ilerler?", opts: ["Tam yansıma", "Kırınım", "Soğurulma", "Renklere ayrılma"], a: 0, exp: "Işık, cam lifin kenarlarına her çarpışta tam yansır ve lifin içinde kalır." },
  { q: "Kırma indisi 2 olan ortamdan havaya geçişte sınır açısı kaç derecedir?", opts: ["30°", "45°", "60°", "90°"], a: 0, exp: "sin(sınır açısı) = 1 / 2, açı 30°’dir." },
  { q: "Odak uzaklığı 10 cm olan ince kenarlı mercekten 20 cm uzaktaki cismin görüntüsü mercekten kaç cm uzakta oluşur?", opts: ["20", "10", "40", "5"], a: 0, exp: "1/10 = 1/20 + 1/q eşitliğinden q = 20 cm." },
  { q: "Odak uzaklığı 10 cm olan ince kenarlı mercekten 15 cm uzaktaki cismin görüntüsü cismin kaç katı büyüklüktedir?", opts: ["2", "1", "3", "0,5"], a: 0, exp: "1/10 = 1/15 + 1/q → q = 30 cm. Büyütme 30 / 15 = 2." },
  { q: "Kalın kenarlı merceğe asal eksene paralel gelen ışın nasıl kırılır?", opts: ["Uzantısı odaktan geçecek biçimde dağılır", "Odaktan geçer", "Sapmadan geçer", "Geldiği yoldan döner"], a: 0, exp: "Kalın kenarlı mercek ışınları dağıtır; kırılan ışının uzantısı odaktan geçer." },
  { q: "Beyaz ışık prizmadan geçince en az hangi renk sapar?", opts: ["Kırmızı", "Yeşil", "Mavi", "Mor"], a: 0, exp: "Camın kırma indisi kırmızı için en küçüktür, en az kırmızı sapar." },
  { q: "Cisim ince kenarlı mercekle odağı arasındayken görüntü nasıldır?", opts: ["Düz, sanal ve büyük", "Ters, gerçek ve büyük", "Ters, gerçek ve küçük", "Düz, sanal ve küçük"], a: 0, exp: "Büyüteç böyle kullanılır: görüntü düz, sanal ve cisimden büyüktür, perdeye düşmez." },
  { q: "Bir teleskopta odak uzaklıkları 60 cm ve 5 cm olan iki ince kenarlı mercek var. Paralel gelen ışınlar paralel çıkıyorsa mercekler arası kaç cm’dir?", opts: ["65", "55", "12", "300"], a: 0, exp: "Odaklar çakışmalıdır: 60 + 5 = 65 cm." }
];
