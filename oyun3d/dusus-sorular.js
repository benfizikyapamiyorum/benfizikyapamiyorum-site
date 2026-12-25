/* BFY · Düşüş Görevi — bonus sorular (doğru seçenek a sırasında; ekranda karıştırılır). g = 10 m/s², hava direnci yok sayılır. */
window.BFY_DUSUS_SORU = [
  { q: "Serbest bırakılan bir cisim 2 saniye sonra kaç m/s hızla düşer?", opts: ["20", "10", "40", "5"], a: 0, exp: "v = g · t = 10 · 2 = 20 m/s." },
  { q: "Serbest bırakılan bir cisim ilk 2 saniyede kaç metre düşer?", opts: ["20", "10", "40", "5"], a: 0, exp: "h = 10 · 2² / 2 = 20 m." },
  { q: "80 metreden serbest bırakılan cisim kaç saniyede yere iner?", opts: ["4", "8", "16", "3"], a: 0, exp: "80 = 10 · t² / 2 eşitliğinden t² = 16, t = 4 s." },
  { q: "Serbest düşen bir cisim 1. saniyede 5 m yol alır. 2. saniyede kaç metre yol alır?", opts: ["15", "5", "10", "20"], a: 0, exp: "İlk 2 saniyede 20 m düşer. 20 − 5 = 15 m." },
  { q: "Aynı yükseklikten bırakılan 1 kg ve 5 kg’lık cisimlerin yere çarpma hızları nasıldır?", opts: ["Eşittir", "5 kg’lık 5 kat hızlıdır", "1 kg’lık daha hızlıdır", "5 kg’lık 25 kat hızlıdır"], a: 0, exp: "Çarpma hızı yalnızca yüksekliğe ve g’ye bağlıdır." },
  { q: "Yukarı 40 m/s hızla atılan top tepe noktasına kaç saniyede çıkar?", opts: ["4", "8", "2", "40"], a: 0, exp: "Hız her saniye 10 m/s azalır: 40 / 10 = 4 s." },
  { q: "Yukarı atılan top elden çıktıktan sonra ve inmeden önce ivmesi nasıldır?", opts: ["Hep aşağı doğru ve sabit", "Çıkarken yukarı, inerken aşağı", "Tepede sıfır", "Çıkarken azalır, inerken artar"], a: 0, exp: "Topa yalnızca yer çekimi etki eder. İvmesi yol boyunca aşağı doğru 10 m/s²’dir." },
  { q: "Yerden 20 m/s ile yukarı atılan top aynı noktaya hangi hızla döner?", opts: ["20 m/s", "10 m/s", "0", "40 m/s"], a: 0, exp: "Hava direnci yoksa top aynı yüksekliğe aynı hız büyüklüğüyle döner." },
  { q: "Düşme süresi 2 katına çıkarsa düşülen yükseklik kaç katına çıkar?", opts: ["4", "2", "8", "Değişmez"], a: 0, exp: "Yükseklik sürenin karesiyle orantılıdır: 2² = 4." },
  { q: "Serbest düşen cismin hız–zaman grafiğinde doğrunun altındaki alan neyi verir?", opts: ["Alınan yolu", "İvmeyi", "Kütleyi", "Ağırlığı"], a: 0, exp: "Hız–zaman grafiğinin altındaki alan alınan yola, eğimi ivmeye eşittir." },
  { q: "Bir paket havada limit hızla düşüyor. Ağırlığı 50 N ise hava direnci kaç N’dir?", opts: ["50", "0", "25", "100"], a: 0, exp: "Limit hızda net kuvvet sıfırdır. Direnç ağırlığa eşittir: 50 N." },
  { q: "Ay’da g = 1,6 m/s². Serbest bırakılan cisim 5 saniyede kaç metre düşer?", opts: ["20", "40", "8", "125"], a: 0, exp: "h = 1,6 · 5² / 2 = 20 m." },
  { q: "Paket 10 m/s ilk hızla aşağı atılıyor. 2 saniye sonra hızı kaç m/s olur?", opts: ["30", "20", "10", "40"], a: 0, exp: "v = v₀ + g · t = 10 + 10 · 2 = 30 m/s." },
  { q: "Yukarı atılan top atıldığı yere 6 saniyede dönüyor. İlk hızı kaç m/s’dir?", opts: ["30", "60", "15", "10"], a: 0, exp: "Çıkış 3 s, iniş 3 s sürer. v₀ = 10 · 3 = 30 m/s." }
];
