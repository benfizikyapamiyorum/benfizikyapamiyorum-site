/* Dört beceri: ad, kısa açıklama, unvan, çalışma yolu ve Soru Koçu'ndaki karşılıkları */
const BECERI = {
  grafik: { ad: 'Grafik okuma', kisa: 'Eğim, alan ve kesişme noktası ne anlatıyor?', unvan: 'Grafik ustası', koc: [['asansor', 'Asansördeki tartı'], ['fren', 'Fren testi']],
    yol: ['Çizgiye bakmadan önce iki eksenin adını ve birimini oku.', 'Eğim ne demek, alan ne demek, soruya geçmeden kendine sor.', 'Çizginin kırıldığı, yatay kaldığı ve kesiştiği yerleri işaretle. Soru genellikle oradan gelir.'],
    ik: '<path d="M10 8v30h30"/><path d="M15 32l8-10 6 5 9-14" stroke="#b8672f"/>' },
  tablo: { ad: 'Tablo okuma', kisa: 'Hangi sütun işe yarıyor, hangisi yanıltıyor?', unvan: 'Veri avcısı', koc: [['vinc', 'İki vinç'], ['yay', 'Yaydaki dalga']],
    yol: ['Önce sorulan niceliğin bağıntısını yaz.', 'Bağıntıdaki her harfin hangi sütunda olduğunu bul, birimlere bak.', 'En büyük sayıya hemen gitme. İki sütunu birlikte kullanıp satırları tek tek hesapla.'],
    ik: '<rect x="8" y="10" width="32" height="28" rx="4"/><path d="M8 19.500h32M8 28.700h32M20 10v28"/><path d="M26 33.500h8" stroke="#b8672f"/>' },
  deney: { ad: 'Deney yorumlama', kisa: 'Ne değişti, ne aynı kaldı, ne kanıtlandı?', unvan: 'Deney dedektifi', koc: [['dinamometre', 'Dinamometre deneyi'], ['yay', 'Yaydaki dalga']],
    yol: ['Deneyde değiştirilen şeyi bul. Yalnızca bir tane olmalı.', 'Aynı kalanların altını çiz. Onlar hakkında sonuç çıkaramazsın.', 'Bir seçenek doğru bir bilgi olsa bile, bu ölçümler onu göstermiyorsa ele.'],
    ik: '<path d="M19 8h10M21 8v12L11 36a3 3 0 0 0 2.700 4h20.600a3 3 0 0 0 2.700-4L27 20V8"/><path d="M15.500 31h17" stroke="#b8672f"/>' },
  tuzak: { ad: 'Tuzağı görme', kisa: 'İlk akla gelen cevap neden yanlış olabilir?', unvan: 'Tuzak avcısı', koc: [['park', 'Parkta koşu'], ['havuz', 'Havuzun derinliği']],
    yol: ['Soru cümlesini iki kez oku: tam olarak hangi nicelik isteniyor?', 'Cevap çok çabuk çıktıysa dur, kullanmadığın bir bilgi var mı diye bak.', 'Günlük dildeki anlamla fizikteki anlamı ayır: hız ile sürat, ısı ile sıcaklık, ağırlık ile kütle.'],
    ik: '<path d="M24 8l17 30H7z"/><path d="M24 19v9M24 32.500v.200" stroke="#b8672f"/>' }
};
const ikon = b => `<svg viewBox="0 0 48 48" fill="none" stroke="#173f36" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${BECERI[b].ik}</svg>`;
