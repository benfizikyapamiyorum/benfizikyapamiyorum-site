#!/usr/bin/env python3
"""Ürün sayfasına fiyattan önce çözülen soruyu ekler.
  python3 araclar/urun/soru.py 11 --onizleme   -> onizleme/11-sinif-fizik-paketi.html
  python3 araclar/urun/soru.py 9 10 tyt y27t y27a --onizleme
  python3 araclar/urun/soru.py 11              -> 11-sinif-fizik-paketi.html (yayın; yalnızca Timur onayından sonra)
Yeniden çalıştırılabilir: sayfada vitrin varsa yalnızca soru kartını yeniler.
Sorular kitabın bankasından, yanlış şık nedenleri kitaptaki çözümden alınır (kimlik: 'id')."""
import html, re, sys
from pathlib import Path
KOK = Path(__file__).resolve().parents[2]
V = '1'
YAZI = '''font-family="'Plus Jakarta Sans',Arial,sans-serif" font-weight="800" fill="#b3341c" paint-order="stroke" stroke="#fff" stroke-width="3.2" stroke-linejoin="round"'''
# Cevaptan sonra şekilde beliren çizimler (şeklin kendi koordinatlarında)
EK10 = f'<circle cx="100" cy="96" r="25" fill="#ffd44d" opacity=".5"/><circle cx="218" cy="96" r="13" fill="#eef1ee" opacity=".72"/><path d="M182 96V46H252V96" fill="none" stroke="#d9482b" stroke-width="3.2" stroke-linejoin="round"/><path d="M212 39.5v13l11-6.5z" fill="#d9482b"/><text x="217" y="67" text-anchor="middle" font-size="12" {YAZI}>akım</text>'
EKTYT = '<path d="M140 131.2V70L167 49.2H239V110L210.6 131.2z" fill="#f5f3ec" opacity=".93"/><path d="M140 130V70L167 50V110z" fill="#cdb062" stroke="#a98a2e" stroke-width="1.2" stroke-linejoin="round"/>'
EKY27T = f'<path d="M150 121H112" stroke="#b3341c" stroke-width="3.6" stroke-linecap="round"/><path d="M114 114v14l-12-7z" fill="#b3341c"/><text x="114" y="90" text-anchor="middle" font-size="12" {YAZI}>sürtünme</text>'
EKY27A = f'<path d="M211 104V142" stroke="#b3341c" stroke-width="3.2" stroke-linecap="round"/><path d="M204.5 140h13l-6.5 11z" fill="#b3341c"/><text x="195" y="124" font-size="14" font-style="italic" {YAZI}>ϑ</text><circle cx="157" cy="126" r="8" fill="#fff" stroke="#b3341c" stroke-width="2"/><path d="M152.5 121.5l9 9m0-9l-9 9" stroke="#b3341c" stroke-width="2"/><text x="169" y="131" font-size="13" font-style="italic" {YAZI}>L</text>'
SORU = {
  '11': {
    'id': 'k112_28', 'konu': '11.1.2', 'sayi': 743, 'oklar': [(87.8, 116.3), (168.4, 74.8), (249, 116.3)],
    'ust': 'Hesap gerektirmez. Yanılırsan nedenini hemen görürsün.',
    'metin': 'Yerden atılan bir top K, L ve M noktalarından geçiyor. Hava direnci önemsenmiyor. Topun bu noktalardaki ivmesi için ne söylenebilir?',
    'dogru': 1,
    'siklar': [
      ('K’de yukarı, L’de sıfır, M’de aşağı doğrudur.', 'İvmenin yönünü hareketin yönüyle karıştırdın. Top K’de yukarı çıkıyor, ama ona etki eden tek kuvvet yer çekimi ve o hep aşağı doğru.'),
      ('Üçünde de düşey aşağı doğrudur ve büyüklüğü g’dir.', 'Top havadayken ona yalnızca yer çekimi etki eder. Bu yüzden ivmesi K’de de, tepede de, M’de de aynıdır.'),
      ('Üçünde de topun hız vektörüyle aynı yöndedir.', 'İvmeyi hız gibi düşündün. Hız her an yörüngeye teğettir, ivme ise hep aşağı doğrudur.'),
      ('K ve M’de düşey aşağı doğrudur, L’de sıfırdır.', 'Tepe noktasında ivmenin kaybolduğunu düşündün. L’de sıfır olan, hızın düşey bileşenidir. Yer çekimi orada da etki eder.'),
      ('Üçünde de düşey aşağı doğrudur ama büyüklüğü en çok L’dedir.', 'İvmenin yükseklikle değiştiğini düşündün. Topun çıktığı bu yükseklikte g her noktada aynıdır.')],
    'cozum': ['Top havadayken ona yalnızca yer çekimi kuvveti etki eder. İvmesi her noktada g büyüklüğünde ve düşey aşağı doğrudur.', 'Yatayda ivme olmadığı için yatay hız değişmez. Değişen yalnızca hızın düşey bileşenidir.'],
  },
  '9': {
    'id': 'k925_27', 'konu': '9.2.5', 'sayi': 786, 'ek': '',
    'ust': 'Hesap gerektirmez. Yanılırsan nedenini hemen görürsün.',
    'metin': 'Bir otomobil, göstergesi hep 30 km/h gösterecek biçimde dönel kavşakta dönüyor. Şekilde iki farklı andaki hızı gösterilmiştir. Bu hareket için hangisi doğrudur?',
    'dogru': 1,
    'siklar': [
      ('Sürati sabit olduğu için ivmesi sıfırdır.', 'Sürat ile hızı aynı sandın. Sürat sabit, ama hızın yönü değişiyor. Yönün değişmesi de hız değişimidir, bu yüzden ivme vardır.'),
      ('Hızının yönü değiştiği için ivmesi vardır.', 'Hız vektöreldir. Büyüklüğü aynı kalsa da yönü değişen hız, değişen bir hızdır. Hızı değişen cismin ivmesi vardır.'),
      ('Hızı da sürati de sabittir.', 'Sürat ile hızı aynı sandın. Göstergedeki sürat sabit, ama şekildeki oklara bak: Hızın yönü değişiyor.'),
      ('Hızının büyüklüğü sürekli artmaktadır.', 'Göstergeyi gözden kaçırdın. Hızın büyüklüğü hep 30 km/h, değişen yalnızca yönü.'),
      ('Dönerken hızı skaler bir niceliğe dönüşür.', 'Bir niceliğin türü harekete göre değişmez. Hız her zaman vektöreldir.')],
    'cozum': ['Göstergedeki değer sabit olduğu için sürat sabittir. Ama şekilde hız oklarının yönü değişiyor.', 'Hız vektöreldir, yönünün değişmesi de hız değişimidir. Hızı değişen cismin ivmesi vardır.'],
  },
  '10': {
    'id': 'k1034_29', 'konu': '10.3.4', 'sayi': 819, 'ek': EK10,
    'ust': 'Hesap gerektirmez. Yanılırsan nedenini hemen görürsün.',
    'metin': 'Seri bağlı özdeş K ve L lambalarından L’nin iki ucu, direnci önemsiz bir telle birleştiriliyor. Bu durumda lambalar için ne söylenebilir?',
    'dogru': 4,
    'siklar': [
      ('İki lamba da söner.', 'Eklenen telin devreyi kestiğini sandın. Akım yolu kesilmedi: Akım K’den geçip telden devam ediyor.'),
      ('L patlar, çünkü içinden çok büyük akım geçer.', 'Kısa devre olan lambadan büyük akım geçtiğini sandın. Oysa akım teli izler, L’den hemen hemen hiç akım geçmez.'),
      ('K söner, L daha parlak yanar.', 'Kısa devre edilen lambayı karıştırdın. Tel L’nin uçlarını birleştiriyor, sönen L olur.'),
      ('İki lamba da önceki gibi yanar.', 'Eklenen telin devreyi değiştirmediğini sandın. Tel akıma dirençsiz bir yol açar ve L devre dışı kalır.'),
      ('L söner, K öncekinden daha parlak yanar.', 'Akım L yerine dirençsiz teli izler, L söner. Devrede yalnızca K kaldığı için akım artar ve K daha parlak yanar.')],
    'cozum': ['Direnci önemsiz tel, L’nin iki ucunu birleştirir. Akım L’yi değil bu teli izler. L kısa devre olur ve söner.', 'Devrede direnç olarak yalnızca K kalır. Eşdeğer direnç azaldığı için akım artar ve K öncekinden daha parlak yanar.'],
  },
  'tyt': {
    'dosya': 'tyt-fizik-paketi.html', 'kitap': 'tyt/', 'id': 'kT51_07', 'konu': 'T.5.1', 'sayi': '1.264', 'ek': EKTYT,
    'ust': 'Uzun işlem yok. Yanılırsan nedenini hemen görürsün.',
    'metin': 'Türdeş, dikdörtgen prizma biçimli kaşar kalıbı şekildeki çizgi boyunca düşey olarak ortadan kesiliyor ve bir yarısı alınıyor. Kalan yarının tezgâha uyguladığı kuvvet ve basınç nasıl değişir?',
    'dogru': 0,
    'siklar': [
      ('Kuvvet yarıya iner, basınç değişmez.', 'Ağırlık da taban alanı da yarıya iner. İkisi aynı oranda azaldığı için basınç aynı kalır.'),
      ('Kuvvet yarıya iner, basınç yarıya iner.', 'Taban alanının da yarıya indiğini unuttun. Kuvvet ve alan aynı oranda azalınca basınç değişmez.'),
      ('Kuvvet değişmez, basınç iki katına çıkar.', 'Kuvvetin değişmediğini düşündün. Oysa kalan parçanın ağırlığı yarıya indi, tezgâha uyguladığı kuvvet de.'),
      ('Kuvvet yarıya iner, basınç iki katına çıkar.', 'Alanın küçüldüğünü gördün ama kuvvetin de azaldığını hesaba katmadın.'),
      ('Kuvvet değişmez, basınç değişmez.', 'Basınç doğru, ama kalan parçanın daha hafif olduğunu atladın. Kuvvet yarıya iner.')],
    'cozum': ['Kalan yarının ağırlığı, yani tezgâha uyguladığı kuvvet yarıya iner.', 'Taban alanı da yarıya iner: P = (F/2) ÷ (A/2) = F/A. Basınç değişmez. Türdeş dik prizmada basınç yalnızca yüksekliğe bağlıdır ve yükseklik değişmemiştir.'],
  },
  'y27t': {
    'dosya': 'yks2027-tyt-fizik.html', 'kitap': 'yks2027-tyt/', 'id': 'kY33_06', 'konu': 'Y.3.3', 'sayi': '1.297', 'ek': EKY27T,
    'ust': 'Hesap gerektirmez. Yanılırsan nedenini hemen görürsün.',
    'metin': 'Fiskeyle itilen tahta kalemlik, parmaktan ayrıldıktan sonra sağa kayarak yavaşlıyor ve duruyor. Kayarken masanın kalemliğe uyguladığı sürtünme kuvvetinin yönü ve büyüklüğü için ne söylenebilir?',
    'dogru': 0,
    'siklar': [
      ('Sola doğrudur, büyüklüğü değişmez.', 'Kinetik sürtünme kayma yönüne zıttır. Yüzeyler ve tepki kuvveti değişmediği için kalemlik yavaşlarken de büyüklüğü aynı kalır.'),
      ('Sağa doğrudur, büyüklüğü azalır.', 'Sürtünmeyi kalemliği ileri götüren ve giderek tükenen bir “hareket kuvveti” gibi düşündün. Oysa sürtünme kaymaya karşı koyar.'),
      ('Sola doğrudur, büyüklüğü azalır.', 'Yönü doğru buldun. Ama kinetik sürtünme, hız azaldıkça küçülmez.'),
      ('Sağa doğrudur, büyüklüğü değişmez.', 'Büyüklüğü doğru buldun. Ama sürtünme hareket yönünde değil, kayma yönüne zıttır.'),
      ('Sola doğrudur, büyüklüğü artar.', 'Yavaşlayan cisimde sürtünmenin büyüdüğünü düşündün. Kalemliği yavaşlatmak için sabit bir kuvvet yeter.')],
    'cozum': ['Kalemlik masaya göre sağa kayıyor. Kinetik sürtünme kayma yönüne zıt, yani sola doğrudur. Kalemliği yavaşlatan bu kuvvettir.', 'Kinetik sürtünme k × N kadardır. Yüzeyler ve tepki kuvveti değişmediği için kalemlik yavaşlarken de büyüklüğü değişmez.'],
  },
  'y27a': {
    'dosya': 'yks2027-ayt-fizik.html', 'kitap': 'yks2027-ayt/', 'id': 'kA32_21', 'konu': 'A.3.2', 'sayi': '1.057', 'daha': 3, 'ek': EKY27A,
    'ust': 'Hesap gerektirmez. Yanılırsan nedenini hemen görürsün.',
    'metin': 'Duvardaki saatin yelkovanı sabit açısal süratle dönüyor ve şu anda 3’ü gösteriyor. Yelkovanın ucunun hızı ve yelkovanın dönme eksenine göre açısal momentumu hangi yöndedir?',
    'dogru': 3,
    'siklar': [
      ('Hız düşey aşağı. Açısal momentum düşey aşağı.', 'Açısal momentumu uçtaki noktanın hızı yönünde sandın. Açısal momentum, dönme ekseni doğrultusundadır.'),
      ('Hız düşey aşağı. Açısal momentum duvara dik ve duvardan dışarı doğru.', 'Hızı doğru buldun ama sağ el kuralını ters uyguladın. Saat yönündeki dönmede açısal momentum, bakan kişiden uzağa doğrudur.'),
      ('Hız düşey yukarı. Açısal momentum duvara dik ve duvardan dışarı doğru.', 'Yelkovanın dönme yönünü ters aldın. Önden bakınca ibreler saat yönünde döner.'),
      ('Hız düşey aşağı. Açısal momentum duvara dik ve duvara doğru.', 'Yelkovanın ucu 4’e doğru, yani aşağı gider. Sağ el kuralında başparmak duvara doğrudur.'),
      ('Hız saatin merkezine doğru. Açısal momentum duvara dik ve duvara doğru.', 'Hızı merkezcil ivme gibi merkeze yönelik sandın. Hız yörüngeye teğettir.')],
    'cozum': ['Yelkovan 3’ü gösterirken ucu 4’e doğru ilerler. Hız yörüngeye teğettir ve düşey aşağıdır.', 'Sağ elin dört parmağı saat yönünde kıvrılınca başparmak, önden bakan kişiden uzağı gösterir. Açısal momentum duvara dik ve duvara doğrudur. Yelkovan dönerken bu yön değişmez.'],
  },
}
e = html.escape

def sekil(s, q):
    svg = (KOK / f'araclar/urun/sekil/{s}.svg').read_text(encoding='utf-8')
    if 'ek' in q: ok = f'<g class="us-ok">{q["ek"]}</g>' if q['ek'] else ''
    else: ok = ''.join(f'<g class="us-ok"><path d="M{x} {y+9}v24" stroke="#b3341c" stroke-width="3.4" stroke-linecap="round"/><path d="M{x-6.5} {y+31}h13l-6.5 11z" fill="#b3341c"/><text x="{x+10}" y="{y+32}" font-family="\'Plus Jakarta Sans\',Arial,sans-serif" font-size="14" font-weight="800" font-style="italic" fill="#b3341c" paint-order="stroke" stroke="#fff" stroke-width="3.2" stroke-linejoin="round">g</text></g>' for x, y in q['oklar'])
    return svg.replace('</svg>', '<g>' + ok + '</g></svg>')

def kart(s):
    q = SORU[s]
    sik = ''.join(f'<li><button type="button" class="us-sik" aria-pressed="false" data-neden="{e(n)}"{" data-dogru" if i == q["dogru"] else ""}><b aria-hidden="true">{"ABCDE"[i]}</b><span>{e(m)}</span></button></li>' for i, (m, n) in enumerate(q['siklar']))
    return f'''<section class="us-kart" data-us-soru aria-labelledby="us-b">
    <h2 id="us-b">Önce kitaptan bir soru çöz</h2>
    <p class="us-ust">{e(q['ust'])}</p>
    {sekil(s, q)}
    <p class="us-metin">{e(q['metin'])}</p>
    <ul class="us-siklar">{sik}</ul>
    <div aria-live="polite"><div class="us-sonuc" data-us-sonra hidden><p class="us-bas2"></p><p class="us-neden"></p></div></div>
    <p class="us-ipucu" data-us-sonra hidden>Diğer şıklara da dokun, her birinin nedenini gör.</p>
    <div class="us-cozum" data-us-sonra hidden><h3>Adım adım çözüm</h3><ol>{''.join('<li>' + e(c) + '</li>' for c in q['cozum'])}</ol></div>
    <div class="us-devam" data-us-sonra hidden><a class="b b-ana" data-us-kitap href="{q.get('kitap', f'calis/?sinif={s}')}#/konu/{q['konu']}/sorular">Bu konudan {q.get('daha', 4)} soru daha çöz, ücretsiz</a><a class="b b-cizgi" href="#satin-al">Kitapta {q['sayi']} soru var, fiyatına bak</a></div>
  </section>'''

def kur(s, onizleme):
    ad = SORU[s].get('dosya', f'{s}-sinif-fizik-paketi.html')
    t = (KOK / ad).read_text(encoding='utf-8')
    def d(a, b):
        nonlocal t
        assert t.count(a) == 1, (t.count(a), a[:80]); t = t.replace(a, b)
    if 'data-us-soru' in t:
        t = re.sub(r'<section class="us-kart".*?</section>', lambda m: kart(s), t, count=1, flags=re.S)
        t = re.sub(r'(bfy-urun-soru\.(?:css|js)\?v=)\w+', r'\g<1>' + V, t)
    else:
        d('<section class="container hero11">\n  <div>', '<section class="container hero11 us-hero">\n  <div class="us-bas">')
        d('    <section class="pf-buy" ', '    <p class="us-fiyat"><a href="#satin-al">Fiyat ve satın alma ↓</a></p>\n  </div>\n  ' + kart(s) + '\n  <div class="us-al" id="satin-al">\n    <section class="pf-buy" ')
        # 3B cihazlar kahramandan çıkar, sayı şeridinin yanına geçer
        m = re.search(r'  <div class="c3d-sahne.*?\n  </div>\n(?=</section>)', t, re.S); assert m
        sahne = m.group(0); t = t.replace(sahne, '')
        d('<section class="container">\n  <div class="serit">', '<section class="container us-iki">\n' + sahne + '  <div class="serit">')
        d('</head>', f'<link rel="stylesheet" href="bfy-urun-soru.css?v={V}"><script defer src="bfy-urun-soru.js?v={V}"></script>\n</head>')
    if onizleme:
        t = re.sub(r'<link rel="canonical"[^>]*>', '', t)
        t = re.sub(r'<meta name="robots"[^>]*>', '', t)
        t = re.sub(r'<script type="application/ld\+json">.*?</script>', '', t, flags=re.S)
        t = re.sub(r'<script defer src="analytics\.js[^>]*></script>', '', t)
        t = t.replace('<head>', '<head>\n<base href="/">\n<meta name="robots" content="noindex,nofollow">', 1)
        t = t.replace('href="#', f'href="onizleme/{ad}#')
        t = re.sub(r'data-pf-demo href="(?=\w)', 'data-pf-demo href="/', t)
        (KOK / 'onizleme' / ad).write_text(t, encoding='utf-8'); print('onizleme/' + ad)
    else:
        (KOK / ad).write_text(t, encoding='utf-8'); print(ad)

for s in [a for a in sys.argv[1:] if a in SORU]: kur(s, '--onizleme' in sys.argv)
