# -*- coding: utf-8 -*-
# Renkler: koyu yesil #173f36, altin #d9a53a, acik zemin #f4f6f0, kirmizi #c2553c, mavi #2f6f9f
S = 'font-family="inherit"'

SEKIL_PIL = '''<svg viewBox="0 0 720 360" role="img" aria-label="Pilin içi ve dış devre">
<rect x="0" y="0" width="720" height="360" rx="18" fill="#f4f6f0"/>
<!-- dis devre -->
<path d="M190 150 V70 H530 V150" fill="none" stroke="#173f36" stroke-width="4" stroke-linejoin="round"/>
<circle cx="360" cy="70" r="26" fill="#fff6dc" stroke="#d9a53a" stroke-width="4"/>
<path d="M342 52 L378 88 M378 52 L342 88" fill="none" stroke="#d9a53a" stroke-width="3.5" stroke-linecap="round"/>
<text x="360" y="30" text-anchor="middle" font-size="15" font-weight="700" fill="#173f36">Ampul: enerji burada ışığa döner</text>
<!-- elektron oklari -->
<g fill="#173f36"><path d="M250 70 l-12 -7 v14z"/><path d="M470 70 l-12 -7 v14z"/></g>
<text x="262" y="104" text-anchor="middle" font-size="14" fill="#173f36">elektronlar</text>
<text x="458" y="104" text-anchor="middle" font-size="14" fill="#173f36">dış telden gider</text>
<!-- pil govdesi -->
<rect x="130" y="150" width="460" height="150" rx="14" fill="#ffffff" stroke="#173f36" stroke-width="3"/>
<rect x="130" y="150" width="170" height="150" rx="14" fill="#dfe8dc"/>
<rect x="420" y="150" width="170" height="150" rx="14" fill="#f6e3b4"/>
<rect x="352" y="150" width="16" height="150" fill="#9aa89e"/>
<rect x="130" y="150" width="460" height="150" rx="14" fill="none" stroke="#173f36" stroke-width="3"/>
<text x="215" y="200" text-anchor="middle" font-size="17" font-weight="800" fill="#173f36">Çinko (−)</text>
<text x="215" y="224" text-anchor="middle" font-size="14" fill="#253d35">elektron vermeye</text>
<text x="215" y="243" text-anchor="middle" font-size="14" fill="#253d35">hazır</text>
<text x="505" y="200" text-anchor="middle" font-size="17" font-weight="800" fill="#173f36">Mangan dioksit (+)</text>
<text x="505" y="224" text-anchor="middle" font-size="14" fill="#253d35">elektron almaya</text>
<text x="505" y="243" text-anchor="middle" font-size="14" fill="#253d35">hazır</text>
<!-- iyon oku -->
<path d="M318 272 H398" stroke="#c2553c" stroke-width="3" stroke-dasharray="7 6"/>
<path d="M318 272 l12 -7 v14z" fill="#c2553c"/>
<text x="360" y="332" text-anchor="middle" font-size="14" fill="#c2553c" font-weight="700">Ayırıcı: iyonlar geçer, elektronlar geçemez</text>
</svg>'''

SEKIL_UCAK = '''<svg viewBox="0 0 720 350" role="img" aria-label="Kanat havayı aşağı saptırır">
<defs><marker id="okm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#2f6f9f"/></marker></defs>
<rect width="720" height="350" rx="18" fill="#f4f6f0"/>
<text x="360" y="34" text-anchor="middle" font-size="15" font-weight="700" fill="#2f6f9f">Üstte hava hızlı, basınç düşük</text>
<g fill="none" stroke="#2f6f9f" stroke-width="2.5" stroke-linecap="round" marker-end="url(#okm)">
<path d="M40 104 C190 104 250 70 350 74 S560 132 684 166"/>
<path d="M40 136 C190 136 250 104 350 108 S560 162 684 196"/>
<path d="M40 214 C200 214 300 214 400 224 S580 252 684 272"/>
<path d="M40 246 C200 246 300 248 400 258 S580 284 684 302"/>
</g>
<path d="M214 172 C232 138 330 122 400 138 C450 150 500 176 534 202 C440 200 300 196 232 186 C216 184 208 180 214 172 Z" fill="#173f36"/>
<path d="M360 128 V62" stroke="#c2553c" stroke-width="5"/><path d="M360 50 l-11 18 h22z" fill="#c2553c"/>
<text x="376" y="60" font-size="16" font-weight="800" fill="#c2553c">Kaldırma kuvveti</text>
<path d="M610 216 V292" stroke="#d9a53a" stroke-width="5"/><path d="M610 306 l-11 -18 h22z" fill="#d9a53a"/>
<text x="610" y="330" text-anchor="middle" font-size="15" font-weight="700" fill="#7a5a12">Hava aşağı itilir</text>
<text x="250" y="330" text-anchor="middle" font-size="15" font-weight="700" fill="#2f6f9f">Altta basınç daha yüksek</text>
</svg>'''

SEKIL_GOK = '''<svg viewBox="0 0 720 360" role="img" aria-label="Öğlen ve gün batımında ışığın atmosferde aldığı yol">
<rect width="720" height="360" rx="18" fill="#f4f6f0"/>
<!-- atmosfer ve yer -->
<path d="M-40 520 A 520 520 0 0 1 760 520" transform="translate(0,-150)" fill="#cfe1ee"/>
<path d="M-40 520 A 440 440 0 0 1 760 520" transform="translate(0,-70)" fill="#dfe8dc"/>
<path d="M20 322 A 520 300 0 0 1 700 322" fill="none"/>
<!-- gozlemci -->
<circle cx="360" cy="262" r="7" fill="#173f36"/><path d="M360 269 V292" stroke="#173f36" stroke-width="4"/>
<text x="360" y="316" text-anchor="middle" font-size="14" font-weight="700" fill="#173f36">Sen</text>
<!-- oglen gunesi -->
<circle cx="360" cy="34" r="17" fill="#f1ca75" stroke="#d9a53a" stroke-width="3"/>
<path d="M360 54 V250" stroke="#d9a53a" stroke-width="4"/>
<text x="386" y="150" font-size="15" font-weight="700" fill="#173f36">Öğlen: kısa yol</text>
<text x="386" y="170" font-size="14" fill="#253d35">mavi her yöne saçılır,</text>
<text x="386" y="188" font-size="14" fill="#253d35">gök mavi görünür</text>
<!-- batan gunes -->
<circle cx="52" cy="232" r="17" fill="#e58a4e" stroke="#c2553c" stroke-width="3"/>
<path d="M72 235 L350 260" stroke="#c2553c" stroke-width="4"/>
<text x="60" y="140" font-size="15" font-weight="700" fill="#173f36">Gün batımı: uzun yol</text>
<text x="60" y="160" font-size="14" fill="#253d35">mavi yolda saçılıp ayrılır,</text>
<text x="60" y="178" font-size="14" fill="#253d35">sana kızıl kalır</text>
<text x="612" y="238" text-anchor="middle" font-size="14" font-weight="700" fill="#2f6f9f">Atmosfer</text>
</svg>'''

SEKIL_UYDU = '''<svg viewBox="0 0 720 380" role="img" aria-label="Newton'ın topu: hız arttıkça mermi Dünya'nın çevresinde dolanır">
<rect width="720" height="380" rx="18" fill="#f4f6f0"/>
<circle cx="360" cy="220" r="120" fill="#cfe1ee" stroke="#2f6f9f" stroke-width="3"/>
<text x="360" y="226" text-anchor="middle" font-size="18" font-weight="800" fill="#173f36">Dünya</text>
<!-- dag ve top -->
<path d="M346 102 L360 74 L374 102 Z" fill="#173f36"/>
<circle cx="360" cy="70" r="5" fill="#c2553c"/>
<!-- yorungeler -->
<path d="M360 70 Q420 72 446 138" fill="none" stroke="#d9a53a" stroke-width="3"/>
<path d="M360 70 Q470 66 492 196" fill="none" stroke="#d9a53a" stroke-width="3"/>
<circle cx="360" cy="220" r="150" fill="none" stroke="#c2553c" stroke-width="3.5" stroke-dasharray="9 7"/>
<path d="M210 208 l-9 18 h18z" fill="#c2553c"/>
<text x="470" y="118" font-size="14" font-weight="700" fill="#7a5a12">Yavaş: yakına düşer</text>
<text x="512" y="206" font-size="14" font-weight="700" fill="#7a5a12">Daha hızlı: uzağa düşer</text>
<text x="40" y="84" font-size="15" font-weight="800" fill="#c2553c">Yeterince hızlı:</text>
<text x="40" y="104" font-size="14" fill="#253d35">düşer ama yer de altından</text>
<text x="40" y="122" font-size="14" fill="#253d35">kıvrılıp kaçar. Bu bir yörünge.</text>
</svg>'''

SEKIL_MIKRO = '''<svg viewBox="0 0 720 320" role="img" aria-label="Mikrodalga fırının içindeki duran dalga ve sıcak noktalar">
<rect width="720" height="320" rx="18" fill="#f4f6f0"/>
<rect x="60" y="70" width="600" height="170" rx="10" fill="#ffffff" stroke="#173f36" stroke-width="3"/>
<path d="M60 155 C 110 75 160 75 210 155 S 310 235 360 155 S 460 75 510 155 S 610 235 660 155" fill="none" stroke="#2f6f9f" stroke-width="3.5"/>
<path d="M60 155 C 110 235 160 235 210 155 S 310 75 360 155 S 460 235 510 155 S 610 75 660 155" fill="none" stroke="#2f6f9f" stroke-width="2" stroke-dasharray="6 6" opacity=".7"/>
<g fill="#c2553c"><circle cx="135" cy="155" r="13"/><circle cx="285" cy="155" r="13"/><circle cx="435" cy="155" r="13"/><circle cx="585" cy="155" r="13"/></g>
<g fill="#173f36"><circle cx="210" cy="155" r="5"/><circle cx="360" cy="155" r="5"/><circle cx="510" cy="155" r="5"/></g>
<path d="M135 268 H285" stroke="#173f36" stroke-width="2.5"/><path d="M135 261 v14 M285 261 v14" stroke="#173f36" stroke-width="2.5"/>
<text x="210" y="298" text-anchor="middle" font-size="15" font-weight="800" fill="#173f36">yaklaşık 6 cm (dalga boyunun yarısı)</text>
<text x="360" y="44" text-anchor="middle" font-size="15" font-weight="700" fill="#173f36">Kırmızı noktalar: en çok ısınan yerler · Küçük noktalar: neredeyse hiç ısınmayan yerler</text>
</svg>'''

YAZILAR = [
dict(slug='pil-enerjiyi-nerede-tutar', kat='merak', etiket='Merak Ettiren Sorular · 10. Sınıf Elektrik', alt='10. Sınıf · Elektrik',
 baslik='Pil Enerjiyi Nerede Tutar?', sure=5,
 desc='Pilin içinde elektrik mi var? Dolu pil boş pilden ağır mı? Bir kalem pilin enerjisi nerede durur, nasıl akıma dönüşür? 10. sınıf elektrik konusuna günlük hayattan bir bakış.',
 ozet='Pilin içinde elektrik durmuyor. Dolu pille boş pilde aynı sayıda elektron var. O zaman biten ne?',
 govde=f'''
<p>Kumandanın pili bitti. Çıkardın, elinde tarttın. Dolu pille aynı ağırlıkta, aynı boyda, dışarıdan bakınca hiçbir farkı yok. Peki biten şey ne? İçinden ne çıktı da bu pil artık işe yaramıyor?</p>
<p>Çoğumuz pili küçük bir elektrik deposu gibi düşünürüz. Sanki içi elektronla doluymuş, kullandıkça boşalıyormuş gibi. Bu yanlış. <strong>Dolu pilde de boş pilde de aynı sayıda elektron vardır.</strong> Pil elektron üretmez, elektron da harcamaz.</p>

<h2>Pilin içinde elektrik yok, kimya var</h2>
<p>Bir kalem pilin içinde iki farklı madde durur. Bir tarafta çinko, diğer tarafta mangan dioksit. Çinko atomları elektronlarını pek sıkı tutmaz, vermeye hazırdır. Mangan dioksit ise elektron almaya isteklidir. İkisini yan yana koysan elektronlar bir anda karşıya geçer, biraz ısı çıkar ve iş biter.</p>
<p>Pilin bütün marifeti bu iki maddeyi birbirinden ayrı tutmasıdır. Aralarında bir ayırıcı vardır. Bu ayırıcı iyonların geçmesine izin verir ama elektronları geçirmez. Elektronların karşıya geçebilmesi için tek yol kalır: pilin dışındaki tel.</p>
<figure class="art-fig">{SEKIL_PIL}<figcaption>Elektronlar kısa yoldan gidemez. Dışarıdaki telden dolaşmak zorunda kalır, yolda da ampulü yakar.</figcaption></figure>
<p>Yani pilin tuttuğu şey elektrik değil, <strong>kimyasal enerjidir</strong>. Enerji, iki maddenin elektrona olan iştahındaki farkta saklıdır. Devreyi kapattığında elektronlar çinkodan çıkar, telden geçer, ampulde ya da motorda iş yapar ve mangan dioksite ulaşır.</p>

<h2>O zaman pil nasıl biter?</h2>
<p>Elektronlar geçtikçe çinko yavaş yavaş çinko okside, mangan dioksit de başka bir bileşiğe dönüşür. Verecek çinko ya da alacak mangan dioksit kalmayınca tepki durur. Pil boşalmamıştır, <strong>içindeki maddeler dönüşmüştür</strong>. Ağırlığının değişmemesinin sebebi de bu: hiçbir şey dışarı çıkmadı, sadece içerideki atomlar yer değiştirdi.</p>
<p>Şarjlı piller aynı işi tersinden de yapabilir. Telefonunu prize taktığında dışarıdan verilen enerji tepkiyi geri çevirir, maddeler eski hâline döner. Kalem pildeki tepki ise kolay kolay geri dönmez, o yüzden atılır.</p>

<h2>1,5 volt nereden geliyor?</h2>
<p>İncecik kalem pil de 1,5 volttur, kalın büyük boy pil de. Çünkü voltajı pilin boyu değil, içindeki iki maddenin cinsi belirler. Çinko ile mangan dioksit arasındaki fark hep 1,5 volt eder. Büyük pilin farkı, içine daha çok madde sığmasıdır. Voltajı aynıdır ama daha uzun süre dayanır.</p>
<p>Telefon pillerinde lityum kullanılır ve oradaki fark yaklaşık 3,7 volttur. Tek bir hücreden daha yüksek voltaj almanın yolu, daha iştahlı bir madde çifti seçmektir.</p>

<h2>Bir kalem pilde ne kadar enerji var?</h2>
<p>Bir alkalin kalem pil yaklaşık 10.000 joule enerji taşır. Bu sana az gelebilir, hesaplayalım. 1 kilogramlık bir şeker paketini 1 metre kaldırmak için yaklaşık 10 joule gerekir. Demek ki tek bir kalem pilin enerjisi, o paketi <strong>1 kilometre yukarı</strong> çıkarmaya yeter. Parmak kadar bir şey için hiç fena değil.</p>

<div class="art-callout">
  <b>Evde dene</b>
  Dolu ve bitmiş birer alkalin kalem pili, düz ucu alta gelecek şekilde masaya 2-3 cm yukarıdan bırak. Dolu pil tok bir sesle yerinde kalır, bitmiş pil birkaç kez zıplar. Sebebi içerideki çinkonun dönüşünce sertleşmesi. Kesin bir ölçüm değildir ama pilin içinde bir şeylerin değiştiğini gözünle görürsün.
</div>

<div class="art-callout art-callout-sinav">
  <b>Derste işine yarayacak</b>
  Pil elektron üretmez, var olan elektronlara enerji verir. 10. sınıf elektrik konusunda “üreteç yük kaynağıdır” diye düşünmek en sık yapılan hatadır. Üreteç yük değil, <strong>enerji kaynağıdır</strong>. Devrede dolaşan yük miktarı korunur, harcanan şey enerjidir.
</div>
''',
 soru='Sence telefon şarj olurken neden ısınır? Tahminini yaz, cevabını altına yazacağım.',
 cta=('Devreyi kendin kur', 'Pili, ampulü ve direnci bağla, akımın ve gerilimin nasıl değiştiğini ücretsiz laboratuvarda gör.', [('p','../devre-laboratuvari.html','Devre Laboratuvarı →'),('s','../10-sinif-fizik-paketi.html','Yapabilirim 10 ↗')])),

dict(slug='ucak-nasil-havada-kalir', kat='merak', etiket='Merak Ettiren Sorular · 9. Sınıf Akışkanlar', alt='9. Sınıf · Akışkanlar',
 baslik='400 Tonluk Uçak Havada Nasıl Kalıyor?', sure=5,
 desc='Uçağı havada tutan kuvvet nereden geliyor? Kanadın üstü ile altı arasındaki basınç farkı ne kadar? Bernoulli ve Newton ile 9. sınıf akışkanlar konusuna günlük hayattan bir bakış.',
 ozet='Dolu bir yolcu uçağı 400 ton gelir. Onu havada tutan basınç farkı ise hava basıncının yüzde 7’si kadar.',
 govde=f'''
<p>Dolu bir Boeing 747 yaklaşık 400 ton gelir. Bu, 300 otomobilin üst üste konmuş hâli demek. Bu kütle on kilometre yukarıda, altında hiçbir şey yokken saatlerce duruyor. Onu tutan şey ne?</p>
<p>Cevap kanatlarda. Ama internette en sık anlatılan açıklama yanlış, önce onu aradan çıkaralım.</p>

<h2>Sık anlatılan ama yanlış olan açıklama</h2>
<p>Şunu duymuşsundur: “Kanadın üstü kavisli olduğu için hava üstten daha uzun yol gider. Alttan giden havayla aynı anda arkaya varmak zorunda olduğu için hızlanır.” Kulağa mantıklı geliyor ama havanın karşı tarafla buluşmak gibi bir zorunluluğu yok. Rüzgâr tüneli deneylerinde üstten giden hava arkaya <strong>daha erken</strong> varıyor. Üstelik bu açıklama doğru olsaydı uçaklar ters uçamazdı, oysa gösteri uçakları baş aşağı uçabiliyor.</p>

<h2>Doğrusu: kanat havayı aşağı iter</h2>
<p>Arabada giderken elini camdan çıkarıp hafifçe yukarı eğdiğinde elinin yukarı itildiğini hissedersin. Kanat da aynı şeyi yapar. Hafif bir açıyla durur ve üzerinden geçen havayı aşağı doğru saptırır.</p>
<p>Gerisi Newton’ın üçüncü yasası: kanat havayı aşağı iterse hava da kanadı yukarı iter. Uçak her saniye tonlarca havayı aşağı gönderir, karşılığında yukarı doğru bir kuvvet alır. Bu kuvvete <strong>kaldırma kuvveti</strong> denir.</p>
<figure class="art-fig">{SEKIL_UCAK}<figcaption>Hava kanattan ayrılırken aşağı doğru yönelir. Kanadın üstünde basınç düşer, altında yükselir.</figcaption></figure>

<h2>Bernoulli bu işin neresinde?</h2>
<p>Bernoulli de doğru, sadece sık sık yanlış anlatılıyor. Kanat havayı saptırırken üst yüzeydeki hava hızlanır. Bernoulli ilkesine göre akışkanın hızlandığı yerde basıncı düşer. Sonuçta kanadın üstünde basınç azalır, altında biraz artar. Aradaki fark kanadı yukarı iter.</p>
<p>“Hava aşağı itiliyor” ile “basınç farkı oluşuyor” iki ayrı açıklama değil. Aynı olayın iki farklı anlatımı. Biri kuvvet diliyle, diğeri basınç diliyle konuşuyor.</p>

<h2>Peki fark ne kadar?</h2>
<p>Hesabı birlikte yapalım. Uçağın ağırlığı 400.000 kg × 10 = 4.000.000 newton. Kanat alanı yaklaşık 540 metrekare. Uçağı taşımak için gereken basınç farkı:</p>
<p class="art-hesap">4.000.000 N ÷ 540 m² ≈ 7.400 pascal</p>
<p>Deniz seviyesindeki hava basıncı yaklaşık 100.000 pascal. Yani 400 tonu havada tutmak için kanadın altı ile üstü arasında hava basıncının <strong>sadece yüzde 7’si</strong> kadar bir fark yetiyor. Küçük bir fark, büyük bir yüzeye yayılınca devasa bir kuvvete dönüşüyor.</p>

<div class="art-callout">
  <b>Evde dene</b>
  Bir kâğıt şeridin ucunu alt dudağının hemen altına tut, şerit aşağı sarksın. Şeridin üstünden kuvvetlice üfle. Kâğıt aşağı gitmek yerine yukarı kalkar. Üstteki hızlı hava basıncı düşürür, alttaki durgun hava kâğıdı yukarı iter.
</div>

<div class="art-callout art-callout-sinav">
  <b>Derste işine yarayacak</b>
  Basınç = kuvvet ÷ alan. Soruda küçük bir basınç farkı görürsen hemen “etkisi küçüktür” deme. Önce alanla çarp. 9. sınıf akışkanlar sorularında asıl istenen de çoğu zaman bu çarpımı kurabilmendir.
</div>
''',
 soru='Uçaklar kalkarken neden rüzgârı karşıdan almak ister? Tahminini yaz.',
 cta=('Basıncı ve kaldırma kuvvetini dene', 'Alanı, derinliği ve yoğunluğu değiştir, basıncın nasıl değiştiğini ücretsiz laboratuvarda gör.', [('p','../basinc-kaldirma-laboratuvari.html','Basınç ve Kaldırma Laboratuvarı →'),('s','../9-sinif-fizik-paketi.html','Yapabilirim 9 ↗')])),

dict(slug='gokyuzu-neden-mavi', kat='merak', etiket='Merak Ettiren Sorular · Işık', alt='Işık · Saçılma',
 baslik='Gökyüzü Neden Mavi, Gün Batımı Neden Kızıl?', sure=4,
 desc='Güneş ışığı beyazken gökyüzü neden mavi görünür? Gün batımında aynı gök neden kızarır? Işığın saçılmasını günlük hayattan örneklerle anlatıyoruz.',
 ozet='Güneş ışığı beyaz, uzay simsiyah. Aradaki hava ise mavi görünüyor. Aynı hava akşam olunca kızarıyor.',
 govde=f'''
<p>Güneş ışığı beyazdır. Uzay simsiyahtır. Hava da renksizdir. O zaman başını kaldırdığında gördüğün o mavi nereden geliyor?</p>
<p>“Denizin rengi yansıyor” cevabını unutabilirsin. Çölün ortasında da gökyüzü mavi. Asıl sebep, ışığın havadaki moleküllere çarpınca ne yaptığıyla ilgili.</p>

<h2>Beyaz ışık aslında bir karışım</h2>
<p>Güneş ışığı bütün renklerin karışımıdır. Gökkuşağında ya da bir prizmada bu renklerin ayrıldığını görürsün. Her rengin dalga boyu farklıdır. Kırmızının dalga boyu uzun, mavinin kısadır.</p>
<p>Işık atmosfere girince hava molekülleriyle karşılaşır. Moleküller ışığın dalga boyundan çok daha küçüktür ve ışığı her yöne dağıtır. Buna <strong>saçılma</strong> denir. İşin püf noktası şu: moleküller her rengi aynı ölçüde saçmaz. Dalga boyu kısaldıkça saçılma hızla artar.</p>
<p class="art-hesap">Mavi ışık, kırmızı ışığa göre yaklaşık 6 kat fazla saçılır.</p>
<p>Kırmızı ve sarı ışık atmosferden neredeyse dümdüz geçip gider. Mavi ışık ise moleküllerden sekerek her yöne dağılır. Sen göğün Güneş olmayan bir yerine baktığında, gözüne oradan buradan saçılıp gelen bu mavi ışık ulaşır. Gökyüzü o yüzden mavidir.</p>

<h2>Gün batımında ne değişiyor?</h2>
<p>Öğlen Güneş tepedeyken ışık atmosferi kısa yoldan geçer. Akşam Güneş ufka indiğinde ışık sana ulaşmak için atmosferin içinde çok daha uzun bir yol kat eder.</p>
<figure class="art-fig">{SEKIL_GOK}<figcaption>Güneş alçaldıkça ışığın hava içindeki yolu uzar. Mavi yol boyunca saçılıp ışından ayrılır.</figcaption></figure>
<p>Bu uzun yolda mavi ışık defalarca saçılır ve ışından ayrılır. Sana doğrudan ulaşan ışıkta geriye turuncu ve kırmızı kalır. Yani gün batımının kızıllığı ile gündüzün mavisi aynı olayın iki sonucu. Senin akşam kaybettiğin mavi, o sırada başka bir şehirde birinin öğlen göğünü boyuyor.</p>

<h2>Mor daha kısa dalga boylu, gök neden mor değil?</h2>
<p>Güzel soru, çünkü mor ışık maviden de fazla saçılır. Üç sebep var. Güneş ışığında mor, maviden daha azdır. Bir kısmı atmosferin üst katmanlarında tutulur. Gözümüz de mora maviye olduğundan daha az duyarlıdır. Üçü birleşince beynimiz gökyüzünü mavi olarak görür.</p>

<div class="art-callout">
  <b>Evde dene</b>
  Bir bardak suya iki üç damla süt karıştır. Karanlık bir odada telefonunun fenerini bardağın yanından tut. Yandan bakınca su hafif mavimsi görünür. Fenere bardağın arkasından, suyun içinden bakınca ışık sarı turuncuya döner. Bardakta küçük bir gökyüzü ve gün batımı yapmış olursun.
</div>

<div class="art-callout art-callout-sinav">
  <b>Derste işine yarayacak</b>
  Işığın rengi dalga boyuyla ilgilidir. Bir olay dalga boyuna bağlıysa renklere göre farklı sonuç verir. Prizmada renklerin ayrılması da gökyüzünün mavisi de bu cümlenin birer örneği.
</div>
''',
 soru='Ay’da gökyüzü gündüz bile siyah görünür. Sence neden? Tahminini yaz.',
 cta=('Işığın yolunu kendin çiz', 'Aynayı, merceği ve ışının geliş açısını değiştir, ışığın nasıl yol aldığını ücretsiz laboratuvarda gör.', [('p','../optik-laboratuvari.html','Optik Laboratuvarı →'),('s','../simulasyonlar.html','Tüm simülasyonlar ↗')])),

dict(slug='uzayda-yercekimi-var-mi', kat='merak', etiket='Merak Ettiren Sorular · Kütle Çekim', alt='Kuvvet ve Hareket · Kütle Çekim',
 baslik='Uzayda Yerçekimi Yok mu? Astronotlar Neden Süzülüyor?', sure=4,
 desc='Uzay istasyonunda yerçekimi sıfır mı? Astronotlar neden süzülür? Yörüngede olmanın aslında sürekli düşmek olduğunu günlük hayattan örneklerle anlatıyoruz.',
 ozet='Uzay istasyonunun bulunduğu yükseklikte yerçekimi yeryüzündekinin yüzde 89’u kadar. Astronotlar yine de süzülüyor.',
 govde=f'''
<p>Uzay istasyonundan gelen görüntülerde astronotlar havada süzülür, su damlaları top olup dolaşır. Herkes aynı sonuca varır: uzayda yerçekimi yok.</p>
<p>Oysa var. Hem de neredeyse yeryüzündeki kadar.</p>

<h2>400 kilometre o kadar da uzak değil</h2>
<p>Uluslararası Uzay İstasyonu yerden yaklaşık 400 kilometre yukarıda döner. Kulağa çok geliyor ama Dünya’nın yarıçapı 6.371 kilometre. Dünya bir basketbol topu olsaydı istasyon yüzeyinden yalnızca 7-8 milimetre yukarıda olurdu.</p>
<p>Yerçekimi uzaklaştıkça azalır ama bu kadarcık uzaklaşmak pek bir şey değiştirmez. Hesaplayınca istasyonun bulunduğu yerde yerçekimi ivmesi yaklaşık 8,7 m/s² çıkar. Yeryüzünde bu değer 9,8 m/s². Yani yerçekimi orada hâlâ <strong>yüzde 89</strong> oranında duruyor.</p>
<p>Merdiven dayayıp o yüksekliğe çıkabilseydin, tartıda 60 kilo yerine 53 kilo görürdün. Süzülmek şöyle dursun, gayet sağlam basardın.</p>

<h2>O zaman neden süzülüyorlar?</h2>
<p>Çünkü düşüyorlar. İstasyon da içindeki astronotlar da her an Dünya’ya doğru serbest düşme hâlinde.</p>
<p>Asansörün halatı kopsa ve sen içinde olsan, asansörle birlikte aynı ivmeyle düşerdin. Ayakların zemine baskı yapmazdı, elinden bıraktığın telefon yanında asılı kalırdı. Ağırlığını hissetmezdin. Lunaparktaki kulelerde aşağı bırakıldığın o bir iki saniyede midenin boşalması da aynı his. Astronotlar o hissi aylarca yaşıyor.</p>

<h2>Düşüyorlarsa neden yere çarpmıyorlar?</h2>
<p>Bunu Newton 300 yıl önce bir düşünce deneyiyle anlatmış. Çok yüksek bir dağın tepesinden yatay bir top mermisi attığını düşün. Yavaş atarsan yakına düşer. Daha hızlı atarsan daha uzağa düşer. Yeterince hızlı atarsan mermi düşer ama Dünya yuvarlak olduğu için yer de altından kıvrılıp uzaklaşır. Mermi sürekli düşer ve yeri hiç yakalayamaz.</p>
<figure class="art-fig">{SEKIL_UYDU}<figcaption>Yörünge, yeri sürekli ıskalayan bir düşüştür.</figcaption></figure>
<p>Uzay istasyonu tam olarak bunu yapıyor. Saatte yaklaşık 27.600 kilometre hızla yatay gidiyor. Bu, saniyede 7,7 kilometre demek. İstanbul’dan Ankara’ya bir dakikadan kısa sürede varırdı. Bu hızla Dünya’nın çevresini 92 dakikada dolanıyor, astronotlar günde 16 kez gün doğumu görüyor.</p>

<h2>Peki “yerçekimsiz ortam” demek yanlış mı?</h2>
<p>Evet, doğrusu “ağırlıksızlık hissi” ya da “serbest düşme ortamı”. Yerçekimi olmasaydı istasyon Dünya’nın çevresinde dönemez, dümdüz uzaya savrulup giderdi. Onu yörüngede tutan şey tam da yerçekimi.</p>

<div class="art-callout">
  <b>Evde dene</b>
  Plastik bir şişenin dibine yakın bir delik aç, suyla doldur. Su delikten fışkırır. Şimdi şişeyi yüksekçe bir yerden lavaboya ya da bahçeye bırak. Şişe düşerken su akmayı keser. Şişe ve su birlikte düştüğü için suyun artık “ağırlığı” yoktur, deliğe baskı yapmaz.
</div>

<div class="art-callout art-callout-sinav">
  <b>Derste işine yarayacak</b>
  Ağırlık ile tartıda okunan değer aynı şey değildir. Tartı sana yerçekimini değil, zeminin sana uyguladığı tepki kuvvetini gösterir. Asansör sorularının çoğu bu ayrımın üzerine kuruludur.
</div>
''',
 soru='Uzay istasyonunda mum yansa alevi nasıl görünürdü? Tahminini yaz.',
 cta=('Atış hızını kendin ayarla', 'Hızı ve açıyı değiştir, cismin ne kadar uzağa düştüğünü ücretsiz laboratuvarda gör.', [('p','../egik-atis-laboratuvari.html','Eğik Atış Laboratuvarı →'),('s','../simulasyonlar.html','Tüm simülasyonlar ↗')])),

dict(slug='mikrodalga-yemegi-nasil-isitir', kat='merak', etiket='Merak Ettiren Sorular · 10. Sınıf Dalgalar', alt='10. Sınıf · Dalgalar',
 baslik='Mikrodalga Yemeği Isıtıyor da Tabağı Neden Isıtmıyor?', sure=5,
 desc='Mikrodalga fırın yemeği nasıl ısıtır? Tabak neden soğuk kalır, kapaktaki delikli ızgara ne işe yarar, tabla neden döner? 10. sınıf dalgalar konusuna mutfaktan bir bakış.',
 ozet='İçinde ateş yok, rezistans yok. Yemek kaynar, tabak ılık kalır. Bir de çikolatayla ışık hızını ölçebilirsin.',
 govde=f'''
<p>Mikrodalganın içinde ateş yok, kızaran bir tel yok. Düğmeye basıyorsun, bir dakika sonra çorba fokurduyor. Tabağı tuttuğunda ise çoğu zaman sadece ılık. Fırın yemeği tabaktan nasıl ayırt ediyor?</p>

<h2>Fırının içinde ne dolaşıyor?</h2>
<p>Adı üstünde: mikrodalga. Işıkla aynı aileden bir elektromanyetik dalga, sadece dalga boyu çok daha uzun. Mutfaktaki fırınlar saniyede 2,45 milyar kez titreşen dalgalar üretir. Dalga boyu yaklaşık 12 santimetredir. Wi-Fi ile neredeyse aynı frekanstır, yalnızca binlerce kat daha güçlüdür.</p>

<h2>Su molekülleri neden ısınıyor?</h2>
<p>Su molekülünün bir ucu hafif artı, diğer ucu hafif eksi yüklüdür. Küçük bir pusula iğnesi gibi düşün. Mikrodalganın elektrik alanı saniyede milyarlarca kez yön değiştirir. Su molekülleri her seferinde bu alana göre dönmeye çalışır.</p>
<p>Moleküller dönerken komşularına çarpar, sürtünür. Bu kargaşa moleküllerin hareket enerjisini artırır. Moleküllerin ortalama hareket enerjisinin artması demek, <strong>sıcaklığın artması</strong> demektir. Yemeğin içinde su olduğu sürece ısınır.</p>
<p>Cam ve porselendeki moleküller böyle dönmez. Mikrodalga onların içinden, ışığın camdan geçtiği gibi geçer gider. Tabak ısınıyorsa sebebi mikrodalga değil, üstündeki sıcak yemektir.</p>

<h2>Kapaktaki delikli ızgara ne işe yarıyor?</h2>
<p>Kapağın camında küçük delikli metal bir ızgara vardır. Deliklerin çapı 1-2 milimetre. Mikrodalganın dalga boyu 12 santimetre olduğu için bu deliklerden geçemez, metale çarpıp geri yansır. Görünür ışığın dalga boyu ise milimetrenin binde biri bile değildir, deliklerden rahatça geçer. Böylece sen içeriyi görürsün ama mikrodalga dışarı çıkamaz.</p>

<h2>Tabla neden dönüyor?</h2>
<p>Dalgalar fırının metal duvarlarından yansıyıp üst üste biner ve <strong>duran dalga</strong> oluşturur. Bazı noktalarda dalga çok güçlüdür, bazı noktalarda neredeyse yoktur. Tabla dönmese yemeğin bir yeri kaynarken hemen yanı buz gibi kalırdı.</p>
<figure class="art-fig">{SEKIL_MIKRO}<figcaption>Sıcak noktaların arası dalga boyunun yarısı kadardır. Tabla, yemeği bu noktaların üzerinden geçirir.</figcaption></figure>

<div class="art-callout">
  <b>Evde dene: çikolatayla ışık hızını ölç</b>
  Döner tablayı çıkar. Düz bir tabağa büyük bir tablet çikolata koy ve 15-20 saniye çalıştır. Çikolatanın birkaç noktası erimiş olacak. Yan yana iki erimiş noktanın arasını cetvelle ölç, yaklaşık 6 cm bulursun. Bu, dalga boyunun yarısıdır.
  <br><br>Dalga boyu = 2 × 6 cm = 0,12 m. Frekans fırının arkasındaki etikette yazar: 2.450.000.000 Hz. İkisini çarp: 0,12 × 2.450.000.000 ≈ 294.000.000 m/s. Işık hızı 300.000.000 m/s. Mutfakta, bir çikolatayla yüzde 2 hatayla ölçmüş oldun.
  <br><br>Fırını boş çalıştırma ve içine metal koyma. Denemeyi bir büyüğünle birlikte yap.
</div>

<div class="art-callout art-callout-sinav">
  <b>Derste işine yarayacak</b>
  Hız = dalga boyu × frekans. Bu bağıntı su dalgası için de ses için de ışık için de aynıdır. 10. sınıf dalgalar sorularında üçünden ikisi verilir, üçüncüsü istenir. Çikolata deneyinde yaptığın şey tam olarak buydu.
</div>
''',
 soru='Buz, mikrodalgada sudan çok daha yavaş ısınır. Sence neden? Tahminini yaz.',
 cta=('Dalga boyunu ve frekansı dene', 'Frekansı değiştir, dalga boyunun nasıl değiştiğini ücretsiz laboratuvarda gör.', [('p','../dalga-laboratuvari.html','Dalga Laboratuvarı →'),('s','../10-sinif-fizik-paketi.html','Yapabilirim 10 ↗')])),
]

# ---------- ek görseller ----------
SEKIL_PIL2 = '''<svg viewBox="0 0 720 300" role="img" aria-label="İnce ve kalın pil: aynı voltaj, farklı kapasite">
<rect width="720" height="300" rx="18" fill="#f4f6f0"/>
<!-- ince pil -->
<rect x="139" y="96" width="68" height="150" rx="8" fill="#ffffff" stroke="#173f36" stroke-width="3"/>
<rect x="164" y="84" width="18" height="12" rx="3" fill="#173f36"/>
<rect x="139" y="96" width="68" height="34" rx="8" fill="#f1ca75"/><rect x="139" y="96" width="68" height="150" rx="8" fill="none" stroke="#173f36" stroke-width="3"/>
<text x="173" y="270" text-anchor="middle" font-size="15" font-weight="800" fill="#173f36">İnce kalem pil</text>
<!-- kalin pil -->
<rect x="470" y="66" width="110" height="180" rx="10" fill="#ffffff" stroke="#173f36" stroke-width="3"/>
<rect x="508" y="52" width="34" height="14" rx="3" fill="#173f36"/>
<rect x="470" y="66" width="110" height="40" rx="10" fill="#f1ca75"/><rect x="470" y="66" width="110" height="180" rx="10" fill="none" stroke="#173f36" stroke-width="3"/>
<text x="525" y="270" text-anchor="middle" font-size="15" font-weight="800" fill="#173f36">Büyük boy pil</text>
<!-- voltaj -->
<text x="173" y="198" text-anchor="middle" font-size="18" font-weight="800" fill="#173f36">1,5 V</text>
<text x="525" y="186" text-anchor="middle" font-size="24" font-weight="800" fill="#173f36">1,5 V</text>
<text x="350" y="130" text-anchor="middle" font-size="16" font-weight="800" fill="#c2553c">Voltaj aynı</text>
<text x="350" y="154" text-anchor="middle" font-size="14" fill="#253d35">çünkü içlerindeki</text>
<text x="350" y="173" text-anchor="middle" font-size="14" fill="#253d35">maddeler aynı</text>
<text x="350" y="214" text-anchor="middle" font-size="16" font-weight="800" fill="#2f6f9f">Süre farklı</text>
<text x="350" y="238" text-anchor="middle" font-size="14" fill="#253d35">büyüğe daha çok</text>
<text x="350" y="257" text-anchor="middle" font-size="14" fill="#253d35">madde sığar</text>
</svg>'''

SEKIL_UCAK2 = '''<svg viewBox="0 0 720 250" role="img" aria-label="Hava basıncı ile uçağı taşıyan basınç farkının karşılaştırması">
<rect width="720" height="250" rx="18" fill="#f4f6f0"/>
<text x="40" y="52" font-size="15" font-weight="700" fill="#173f36">Deniz seviyesinde hava basıncı</text>
<rect x="40" y="64" width="560" height="38" rx="8" fill="#2f6f9f"/>
<text x="612" y="89" font-size="16" font-weight="800" fill="#2f6f9f">100.000 Pa</text>
<text x="40" y="150" font-size="15" font-weight="700" fill="#173f36">400 tonu taşımak için gereken fark</text>
<rect x="40" y="162" width="41" height="38" rx="8" fill="#c2553c"/>
<text x="93" y="187" font-size="16" font-weight="800" fill="#c2553c">7.400 Pa</text>
<text x="40" y="228" font-size="14" fill="#253d35">Fark küçük, kanat alanı büyük: 7.400 Pa × 540 m² ≈ 4.000.000 N</text>
</svg>'''

SEKIL_GOK2 = '''<svg viewBox="0 0 720 300" role="img" aria-label="Renklere göre saçılma miktarı">
<rect width="720" height="300" rx="18" fill="#f4f6f0"/>
<text x="40" y="40" font-size="15" font-weight="700" fill="#173f36">Kırmızıya göre kaç kat fazla saçılıyor?</text>
<path d="M60 250 H680" stroke="#9aa89e" stroke-width="2"/>
<rect x="100" y="216" width="90" height="34" rx="6" fill="#c2553c"/>
<rect x="245" y="178" width="90" height="72" rx="6" fill="#e0b23a"/>
<rect x="390" y="147" width="90" height="103" rx="6" fill="#4f9a63"/>
<rect x="535" y="49" width="90" height="201" rx="6" fill="#2f6f9f"/>
<g font-size="17" font-weight="800" text-anchor="middle">
<text x="145" y="206" fill="#c2553c">1 kat</text><text x="290" y="168" fill="#8a6a10">2 kat</text><text x="435" y="137" fill="#2f6b41">3 kat</text><text x="580" y="76" fill="#ffffff">6 kat</text></g>
<g font-size="14" font-weight="700" text-anchor="middle" fill="#173f36">
<text x="145" y="274">Kırmızı</text><text x="290" y="274">Sarı</text><text x="435" y="274">Yeşil</text><text x="580" y="274">Mavi</text></g>
</svg>'''

SEKIL_UYDU2 = '''<svg viewBox="0 0 720 330" role="img" aria-label="Gerçek ölçekte Dünya ve uzay istasyonunun yörüngesi">
<rect width="720" height="330" rx="18" fill="#f4f6f0"/>
<circle cx="250" cy="165" r="118" fill="#cfe1ee" stroke="#2f6f9f" stroke-width="3"/>
<circle cx="250" cy="165" r="125.4" fill="none" stroke="#c2553c" stroke-width="2"/>
<path d="M250 165 H368" stroke="#173f36" stroke-width="2" stroke-dasharray="6 5"/>
<text x="309" y="157" text-anchor="middle" font-size="14" font-weight="700" fill="#173f36">6.371 km</text>
<path d="M352 84 L450 62" stroke="#c2553c" stroke-width="2"/>
<circle cx="349" cy="87" r="4" fill="#c2553c"/>
<text x="458" y="60" font-size="16" font-weight="800" fill="#c2553c">Uzay istasyonu</text>
<text x="458" y="82" font-size="14" fill="#253d35">yerden 400 km yukarıda</text>
<text x="458" y="150" font-size="15" font-weight="800" fill="#173f36">Çizim gerçek ölçekte.</text>
<text x="458" y="174" font-size="14" fill="#253d35">Kırmızı çizgi yörünge.</text>
<text x="458" y="194" font-size="14" fill="#253d35">Dünya’ya bu kadar yakın</text>
<text x="458" y="214" font-size="14" fill="#253d35">bir yerde yerçekimi</text>
<text x="458" y="234" font-size="14" fill="#253d35">kaybolmuş olamaz.</text>
</svg>'''

SEKIL_MIKRO2 = '''<svg viewBox="0 0 720 300" role="img" aria-label="Kapaktaki ızgara mikrodalgayı geçirmez, ışığı geçirir">
<rect width="720" height="300" rx="18" fill="#f4f6f0"/>
<!-- izgara -->
<g fill="#173f36">''' + ''.join('<rect x="352" y="%d" width="16" height="16" rx="3"/>'%y for y in range(40,260,28)) + '''</g>
<text x="360" y="284" text-anchor="middle" font-size="14" font-weight="700" fill="#173f36">Izgara: delikler 1-2 mm</text>
<!-- mikrodalga: buyuk dalga, geri doner -->
<path d="M40 100 C 90 20 140 20 190 100 S 290 180 340 100" fill="none" stroke="#c2553c" stroke-width="4"/>
<path d="M300 150 C 250 190 200 190 150 150" fill="none" stroke="#c2553c" stroke-width="3" stroke-dasharray="7 6"/>
<path d="M150 150 l16 0 l-9 13z" fill="#c2553c"/>
<text x="40" y="216" font-size="16" font-weight="800" fill="#c2553c">Mikrodalga: 12 cm</text>
<text x="40" y="238" font-size="14" fill="#253d35">deliğe sığmaz, geri yansır</text>
<!-- isik: kucuk dalga, gecer -->
<path d="M190 62 q4 -8 8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0" fill="none" stroke="#d9a53a" stroke-width="2.5"/>
<path d="M640 62 l-14 -8 v16z" fill="#d9a53a"/>
<text x="420" y="118" font-size="16" font-weight="800" fill="#7a5a12">Görünür ışık</text>
<text x="420" y="140" font-size="14" fill="#253d35">dalga boyu çok küçük,</text>
<text x="420" y="160" font-size="14" fill="#253d35">deliklerden geçer.</text>
<text x="420" y="180" font-size="14" fill="#253d35">Sen de içeriyi görürsün.</text>
</svg>'''

SEKIL_FREN = '''<svg viewBox="0 0 720 300" role="img" aria-label="Benzinli ve elektrikli araçta fren enerjisinin gittiği yer">
<rect width="720" height="300" rx="18" fill="#f4f6f0"/>
<text x="40" y="46" font-size="15" font-weight="800" fill="#173f36">Benzinli araç frene basınca</text>
<g font-size="15" font-weight="700" text-anchor="middle">
<rect x="40" y="62" width="180" height="56" rx="12" fill="#ffffff" stroke="#173f36" stroke-width="2.5"/><text x="130" y="96" fill="#173f36">Kinetik enerji</text>
<rect x="290" y="62" width="180" height="56" rx="12" fill="#ffffff" stroke="#173f36" stroke-width="2.5"/><text x="380" y="96" fill="#173f36">Balatada sürtünme</text>
<rect x="540" y="62" width="140" height="56" rx="12" fill="#f3d9d1" stroke="#c2553c" stroke-width="2.5"/><text x="610" y="86" fill="#c2553c">Isı</text><text x="610" y="106" font-size="13" fill="#c2553c">havaya gider</text>
</g>
<g stroke="#173f36" stroke-width="3"><path d="M224 90 H276"/><path d="M474 90 H526"/></g>
<g fill="#173f36"><path d="M288 90 l-14 -8 v16z"/><path d="M538 90 l-14 -8 v16z"/></g>
<text x="40" y="186" font-size="15" font-weight="800" fill="#173f36">Elektrikli araç frene basınca</text>
<g font-size="15" font-weight="700" text-anchor="middle">
<rect x="40" y="202" width="180" height="56" rx="12" fill="#ffffff" stroke="#173f36" stroke-width="2.5"/><text x="130" y="236" fill="#173f36">Kinetik enerji</text>
<rect x="290" y="202" width="180" height="56" rx="12" fill="#ffffff" stroke="#173f36" stroke-width="2.5"/><text x="380" y="226" fill="#173f36">Motor jeneratör</text><text x="380" y="246" font-size="13" fill="#173f36">gibi çalışır</text>
<rect x="540" y="202" width="140" height="56" rx="12" fill="#dfe8dc" stroke="#17663f" stroke-width="2.5"/><text x="610" y="226" fill="#17663f">Batarya</text><text x="610" y="246" font-size="13" fill="#17663f">enerji geri döner</text>
</g>
<g stroke="#173f36" stroke-width="3"><path d="M224 230 H276"/><path d="M474 230 H526"/></g>
<g fill="#173f36"><path d="M288 230 l-14 -8 v16z"/><path d="M538 230 l-14 -8 v16z"/></g>
</svg>'''

SEKIL_DEPREM = '''<svg viewBox="0 0 720 330" role="img" aria-label="Aynı zemin dalgasında frekansı uyan bina daha çok sallanır">
<rect width="720" height="330" rx="18" fill="#f4f6f0"/>
<!-- zemin dalgasi -->
<path d="M30 262 q20 -14 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t20 0" fill="none" stroke="#c2553c" stroke-width="3"/>
<text x="360" y="300" text-anchor="middle" font-size="14" font-weight="700" fill="#c2553c">Zemin ikisini de aynı ritimle sallıyor</text>
<!-- kisa bina: az sallanir -->
<rect x="170" y="170" width="90" height="84" rx="4" fill="#dfe8dc" stroke="#173f36" stroke-width="3"/>
<g fill="#173f36"><rect x="186" y="186" width="16" height="16"/><rect x="228" y="186" width="16" height="16"/><rect x="186" y="220" width="16" height="16"/><rect x="228" y="220" width="16" height="16"/></g>
<text x="215" y="128" text-anchor="middle" font-size="15" font-weight="800" fill="#173f36">Ritmi uymuyor</text>
<text x="215" y="150" text-anchor="middle" font-size="14" fill="#253d35">az sallanır</text>
<!-- uzun bina: cok sallanir (hayalet konumlar) -->
<path d="M470 254 L436 60 L508 52 L550 254 Z" fill="none" stroke="#173f36" stroke-width="2" stroke-dasharray="6 5" opacity=".55"/>
<path d="M470 254 L512 52 L584 60 L550 254 Z" fill="#f6e3b4" stroke="#173f36" stroke-width="3"/>
<path d="M448 40 H572" stroke="#c2553c" stroke-width="3"/><path d="M436 40 l14 -8 v16z M584 40 l-14 -8 v16z" fill="#c2553c"/>
<text x="640" y="150" text-anchor="middle" font-size="15" font-weight="800" fill="#c2553c">Ritmi uyuyor</text>
<text x="640" y="172" text-anchor="middle" font-size="14" fill="#253d35">her dalgada</text>
<text x="640" y="191" text-anchor="middle" font-size="14" fill="#253d35">daha çok açılır</text>
</svg>'''

EK = {
 'pil-enerjiyi-nerede-tutar': ('<p>Telefon pillerinde lityum', SEKIL_PIL2, 'Pilin boyu voltajı değiştirmez, ne kadar süre dayanacağını değiştirir.'),
 'ucak-nasil-havada-kalir': ('<p>Deniz seviyesindeki hava basıncı', SEKIL_UCAK2, 'Çubuklar aynı ölçekte çizildi.'),
 'gokyuzu-neden-mavi': ('<p>Kırmızı ve sarı ışık atmosferden', SEKIL_GOK2, 'Dalga boyu kısaldıkça saçılma hızla artar.'),
 'uzayda-yercekimi-var-mi': ('<p>Yerçekimi uzaklaştıkça azalır', SEKIL_UYDU2, 'İstasyon, Dünya’nın büyüklüğüne göre yüzeye yapışık sayılır.'),
 'mikrodalga-yemegi-nasil-isitir': ('<h2>Tabla neden dönüyor?</h2>', SEKIL_MIKRO2, 'Aynı ızgara büyük dalgaya duvar, küçük dalgaya pencere gibi davranır.'),
}
NASA='Fotoğraf: <a href="https://images.nasa.gov/details/%s" target="_blank" rel="noopener noreferrer">NASA</a>'
FOTO = {
 'pil-enerjiyi-nerede-tutar': ('pil.jpg', 1024, 656, 'Üst üste dizilmiş kalem piller', 'Fotoğraf: <a href="https://www.flickr.com/photos/77585122@N00/55597777677" target="_blank" rel="noopener noreferrer">joka2000</a>, CC0'),
 'ucak-nasil-havada-kalir': ('ucak-747.jpg', 1400, 828, 'Sırtında uzay mekiği taşıyan Boeing 747 kalkış anında', 'NASA’nın Boeing 747’si, sırtında uzay mekiği Endeavour ile kalkıyor. ' + NASA % 'EC01-0129-17'),
 'gokyuzu-neden-mavi': ('gun-batimi-uzaydan.jpg', 1400, 603, 'Uzaydan gün batımı: ufukta turuncu, üstünde mavi katman', 'Uzay istasyonundan gün batımı. Ufka yakın katman kızıl, üstü mavi. ' + NASA % 'iss023e057948'),
 'uzayda-yercekimi-var-mi': ('uzay-istasyonu.jpg', 1400, 952, 'Dünya’nın üzerinde Uluslararası Uzay İstasyonu', 'Uluslararası Uzay İstasyonu, uzay mekiği Discovery’den görünüşü (2001). ' + NASA % 'sts105-713-037'),
}
FOTO_ESKI = {
 'elektrikli-araclar-ve-rejenere-frenleme-fizigi': ('elektrikli-arac-sarj.jpg', 1023, 640, 'Şarj kablosu takılı elektrikli araç', 'Fotoğraf: <a href="https://www.flickr.com/photos/26344495@N05/50981261653" target="_blank" rel="noopener noreferrer">Ivan Radic</a>, <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener noreferrer">CC BY 2.0</a>, kırpıldı'),
}
def foto_html(f, w, h, alt, cap, cls='art-foto'):
    return '<figure class="%s"><img src="img/%s" width="%d" height="%d" alt="%s" loading="lazy" decoding="async"><figcaption>%s</figcaption></figure>' % (cls, f, w, h, alt, cap)
_a = '<h2>Düşüyorlarsa neden yere çarpmıyorlar?</h2>'
for _y in YAZILAR:
    if _y['slug'] == 'uzayda-yercekimi-var-mi':
        assert _y['govde'].count(_a) == 1
        _y['govde'] = _y['govde'].replace(_a, foto_html('su-damlasi-uzayda.jpg', 1400, 829, 'Uzay mekiğinde havada asılı duran su damlası', 'Uzay mekiğinde havada duran su damlası (2008). Damla da mekik de aynı anda düştüğü için damla yerinde kalıyor. ' + NASA % 's123e006147') + '\n' + _a)

ESKI_SEKIL = {}
