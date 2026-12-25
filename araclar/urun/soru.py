#!/usr/bin/env python3
"""Ürün sayfasına fiyattan önce çözülen soruyu ekler.
  python3 araclar/urun/soru.py 11 --onizleme   -> onizleme/11-sinif-fizik-paketi.html
  python3 araclar/urun/soru.py 11              -> 11-sinif-fizik-paketi.html (yayın; yalnızca Timur onayından sonra)
Yeniden çalıştırılabilir: sayfada vitrin varsa yalnızca soru kartını yeniler.
Sorular kitabın bankasından, yanlış şık nedenleri kitaptaki çözümden alınır (kimlik: 'id')."""
import html, re, sys
from pathlib import Path
KOK = Path(__file__).resolve().parents[2]
V = '1'
SORU = {
  '11': {
    'id': 'k112_28', 'konu': '11.1.2', 'sayi': 735, 'oklar': [(87.8, 116.3), (168.4, 74.8), (249, 116.3)],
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
}
e = html.escape

def sekil(s, q):
    svg = (KOK / f'araclar/urun/sekil/{s}.svg').read_text(encoding='utf-8')
    ok = ''.join(f'<g class="us-ok"><path d="M{x} {y+9}v24" stroke="#b3341c" stroke-width="3.4" stroke-linecap="round"/><path d="M{x-6.5} {y+31}h13l-6.5 11z" fill="#b3341c"/><text x="{x+10}" y="{y+32}" font-family="\'Plus Jakarta Sans\',Arial,sans-serif" font-size="14" font-weight="800" font-style="italic" fill="#b3341c" paint-order="stroke" stroke="#fff" stroke-width="3.2" stroke-linejoin="round">g</text></g>' for x, y in q['oklar'])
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
    <div class="us-devam" data-us-sonra hidden><a class="b b-ana" data-us-kitap href="calis/?sinif={s}#/konu/{q['konu']}/sorular">Bu konudan 4 soru daha çöz, ücretsiz</a><a class="b b-cizgi" href="#satin-al">Kitapta {q['sayi']} soru var, fiyatına bak</a></div>
  </section>'''

def kur(s, onizleme):
    ad = f'{s}-sinif-fizik-paketi.html'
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
        t = t.replace('href="#', f'href="onizleme/{ad}#').replace('data-pf-demo href="calis/', 'data-pf-demo href="/calis/')
        (KOK / 'onizleme' / ad).write_text(t, encoding='utf-8'); print('onizleme/' + ad)
    else:
        (KOK / ad).write_text(t, encoding='utf-8'); print(ad)

for s in [a for a in sys.argv[1:] if a in SORU]: kur(s, '--onizleme' in sys.argv)
