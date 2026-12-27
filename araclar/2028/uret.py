#!/usr/bin/env python3
"""YKS 2028 giriş sayfasını (2028-yks-fizik.html) ve "2028'e hazır mısın?" testini (2028e-hazir-misin.html) üretir.
   python3 araclar/2028/uret.py            -> köke yazar
   python3 araclar/2028/uret.py --onizleme -> onizleme/ altına yazar (gizli, sayaçsız)
   Üst menü ve alt bilgi yks-2028-takip.html dosyasından, düğme ve sonuç stilleri araclar/kac/kac.css dosyasından alınır.
   Sık sorulanlar SSS listesindedir; sayfadaki metin ve arama motoru verisi birlikte buradan çıkar."""
import json, os, re, subprocess, sys
kok = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
dosya = lambda *p: open(os.path.join(kok, *p), encoding='utf-8').read()
oku = lambda ad: dosya('araclar', '2028', ad)
onizleme = '--onizleme' in sys.argv
SITE = 'https://benfizikyapamiyorum.com/'
KONTROL = '2026-11-28'   # resmî bilgilerin son kontrol günü; giris.html içindeki tarihle birlikte değişir
SSS = [
 ('2028’de YKS kalkıyor mu, sınav sistemi değişiyor mu?', 'Hayır. MEB’in 15 Aralık 2025 tarihli açıklamasına göre sınav sistemi ve sınav modeli değişmiyor, sorular çoktan seçmeli olmaya devam ediyor. Değişen soru tipi: 2028’den itibaren sorular bağlam üzerinden beceri ölçecek biçimde hazırlanacak.'),
 ('2028 YKS’de fizikten kaç soru çıkacak?', 'Henüz açıklanmadı. Soru sayılarını, test yapısını ve süreleri ÖSYM’nin 2028 YKS kılavuzu belirleyecek. İnternette dolaşan “2028 fizik soru dağılımı” tabloları resmî değildir.'),
 ('Bağlam temelli fizik sorusu daha mı zor?', 'Fizik bilgisi aynıdır; çoğu soruda hesap daha kısadır. Zorlaşan kısım okumadır: veriyi tablo, grafik ya da şekilden kendin bulman ve hangisinin işe yaradığına karar vermen gerekir. Bu beceri de çalışarak gelişir.'),
 ('Eski soru bankaları 2028 için işe yarar mı?', 'Konuyu öğrenmek ve işlem pratiği için yarar. Ancak yalnızca onlarla hazırlanmak eksik kalır: yeni programda konuların sınıflara dağılımı değişti ve sorularda tablo, grafik, deney verisi okuma ağırlık kazandı. Bu tür soruları ayrıca çözmek gerekir.'),
 ('2028 YKS’ye kimler girecek?', '2024–2025 öğretim yılında 9. sınıfa başlayan ve liseyi Maarif Modeli ile okuyan ilk kuşak. Bu öğrenciler 2026–2027’de 11. sınıfta.'),
 ('Resmî örnek sorular yayımlandı mı?', 'MEB, örnek soruların ve örnek sınavların OGM Materyal, EBA ve MEBİ üzerinden paylaşılacağını açıkladı; soru yazım kılavuzunda da örnekler yer alıyor. ÖSYM’nin 2028 YKS için yayımladığı bir örnek fizik sorusu ise bu sayfanın son güncellemesinde yoktu.'),
]
node = lambda kod: subprocess.run(['node', '-e', kod], capture_output=True, text=True, check=True).stdout
FREN = node(oku('sekil.js') + ';process.stdout.write(SEKIL.fren())')
BECERILER = node(oku('beceri.js') + ';process.stdout.write(Object.keys(BECERI).map(b=>`<li>${ikon(b)}${BECERI[b].ad}</li>`).join(""))')

def uret(ad, baslik, kisa, aciklama, govde, css, js, ld=None, tur='website'):
    s, adres = dosya('yks-2028-takip.html'), SITE + ad
    def degis(kalip, yeni, sayi=1):
        nonlocal s
        s, n = re.subn(kalip, lambda m: yeni if isinstance(yeni, str) else yeni(m), s, count=sayi, flags=re.S); assert n, kalip
    degis(r'<style>.*?</style>', '<style>' + css + '</style>')
    degis(r'<main id="main">.*?</main>\n?', govde)
    b = list(re.finditer(r'<script>\s*(?:/\*.*?\*/\s*)?\(\(\) => \{.*?</script>', s, re.S)); assert len(b) == 1, len(b)
    s = s[:b[0].start()] + '<script>\n' + js + '</script>' + s[b[0].end():]
    ic = lambda yeni: (lambda m: m.group(1) + yeni + m.group(2))
    degis(r'<title>.*?</title>', '<title>' + baslik + '</title>')
    degis(r'(<meta name="description" content=")[^"]*(")', ic(aciklama))
    degis(r'(<meta property="og:type" content=")[^"]*(")', ic(tur))
    degis(r'(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*(")', ic(kisa), 0)
    degis(r'(<meta (?:property="og:description"|name="twitter:description") content=")[^"]*(")', ic(aciklama), 0)
    degis(r'(<meta property="og:url" content=")[^"]*(")', ic(adres))
    s = re.sub(r'<script type="application/ld\+json">.*?</script>\n?', '', s, flags=re.S)
    s = re.sub(r'<script defer src="bfy-yorumlar\.js[^"]*"></script>\n?|<link rel="stylesheet" href="bfy-yorumlar\.css[^"]*">\n?', '', s)
    s = s.replace(' aria-current="page"', '')
    for x in ld or []: s = s.replace('</head>', '<script type="application/ld+json">\n' + json.dumps(x, ensure_ascii=False, indent=1) + '\n</script>\n</head>', 1)
    s = re.sub(r'analytics\.js\?v=[^"]*', 'analytics.js?v=20261227y', s)
    if onizleme:
        s = re.sub(r'<meta name="robots"[^>]*>\n?|<link rel="canonical"[^>]*>\n?|<script[^>]*src="[^"]*analytics\.js[^"]*"[^>]*></script>\n?', '', s)
        s = s.replace('<head>', '<head>\n<base href="/">\n<meta name="robots" content="noindex,nofollow">', 1)
        # <base> altında sayfa içi bağlantılar ve testin adresi önizlemede kalsın
        s = s.replace('href="#', 'href="/onizleme/' + ad + '#').replace('href="2028e-hazir-misin.html"', 'href="/onizleme/2028e-hazir-misin.html"').replace('href="/2028-yks-fizik.html"', 'href="/onizleme/2028-yks-fizik.html"')
    else:
        degis(r'(<link rel="canonical" href=")[^"]*(")', ic(adres))
    hedef = os.path.join(kok, *(['onizleme'] if onizleme else []), ad)
    open(hedef, 'w', encoding='utf-8').write(s); print('yazıldı:', os.path.relpath(hedef, kok), len(s) // 1024, 'KB')

ortak = dosya('araclar', 'kac', 'kac.css') + oku('test.css')
testjs = oku('test.js').replace('/*SORULAR*/', oku('sorular.js')).replace('/*SEKIL*/', oku('sekil.js')).replace('/*BECERI*/', oku('beceri.js'))
uret('2028e-hazir-misin.html', '2028’e Hazır mısın? YKS 2028 Tipi 8 Fizik Sorusu | Ben Fizik Yapamıyorum', '2028’e hazır mısın?',
     'YKS 2028 tipi 8 fizik sorusu çöz: grafik okuma, tablo okuma, deney yorumlama ve tuzağı görme becerilerini ayrı ayrı gör, hangisine nasıl çalışacağını öğren. Ücretsiz, üyelik yok.',
     oku('test.html'), ortak, testjs)
sss = '\n    '.join(f'<details><summary>{a}</summary><p>{b}</p></details>' for a, b in SSS)
ACK = '2028 YKS’de fizik: resmî olarak açıklananlar, henüz açıklanmayanlar, yeni soru tipi ve örnek sorular. ÖSYM ve MEB duyurularıyla güncellenir.'
uret('2028-yks-fizik.html', '2028 YKS Fizik: Ne Belli, Ne Belli Değil? | Güncel Durum', '2028 YKS Fizik: Ne Belli, Ne Belli Değil?', ACK,
     oku('giris.html').replace('<!--FREN-->', FREN).replace('<!--BECERILER-->', BECERILER).replace('<!--SSS-->', sss), ortak + oku('giris.css'), oku('giris.js'), tur='article', ld=[
      {'@context': 'https://schema.org', '@type': 'Article', 'headline': '2028 YKS’de fizik: ne belli, ne belli değil?', 'inLanguage': 'tr-TR', 'datePublished': '2026-11-28', 'dateModified': KONTROL,
       'author': {'@type': 'Person', 'name': 'Timur Yıldırım'}, 'publisher': {'@type': 'Organization', 'name': 'Ben Fizik Yapamıyorum', 'logo': {'@type': 'ImageObject', 'url': SITE + 'logo.png'}},
       'image': SITE + 'og-image.png', 'mainEntityOfPage': SITE + '2028-yks-fizik.html', 'description': ACK},
      {'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [{'@type': 'Question', 'name': a, 'acceptedAnswer': {'@type': 'Answer', 'text': b}} for a, b in SSS]}])
