#!/usr/bin/env python3
"""2028 Soru Koçu sayfasını üretir.
   Kullanım:  python3 araclar/koc/uret.py            -> 2028-soru-kocu.html
              python3 araclar/koc/uret.py --onizleme -> onizleme/soru-kocu.html (gizli önizleme)
   Kaynaklar: koc.html (gövde), koc.css, koc.js, sorular.js (ilk 10), sorular2.js (sonraki 20), sekil.js. Üst menü ve alt bilgi yks-2028-takip.html dosyasından alınır."""
import os, re, sys
kok = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
oku = lambda ad: open(os.path.join(kok, 'araclar', 'koc', ad), encoding='utf-8').read()
onizleme = '--onizleme' in sys.argv
s = open(os.path.join(kok, 'yks-2028-takip.html'), encoding='utf-8').read()
BASLIK = '2028 Soru Koçu: Bağlam Temelli Fizik Sorusu Nasıl Çözülür? | Ben Fizik Yapamıyorum'
ACIKLAMA = 'YKS 2028 tipi bağlam temelli fizik sorularını dört adımda çöz: soru ne istiyor, veri nerede, tuzak ne, şimdi çöz. 9, 10 ve 11. sınıftan 30 örnek soru, adım adım çözümleriyle.'
ADRES = 'https://benfizikyapamiyorum.com/2028-soru-kocu.html'
# Ortak çizim araçları 2028 sayfalarının şekil dosyasından, koçun şekilleri sekil.js dosyasından gelir
arac, _ = open(os.path.join(kok, 'araclar', '2028', 'sekil.js'), encoding='utf-8').read().split('\n  return {', 1)
sekil = arac + '\n  return {\n' + oku('sekil.js') + '  };\n})();\n'
js = oku('koc.js').replace('/*SORULAR*/', oku('sorular.js') + oku('sorular2.js') + sekil); assert '/*SORULAR*/' not in js
m = re.search(r'<style>.*?</style>', s, re.S); s = s[:m.start()] + '<style>' + oku('koc.css') + '</style>' + s[m.end():]
m = re.search(r'<main id="main">.*?</main>\n?', s, re.S); s = s[:m.start()] + oku('koc.html') + s[m.end():]
b = list(re.finditer(r'<script>\s*(?:/\*.*?\*/\s*)?\(\(\) => \{.*?</script>', s, re.S)); assert len(b) == 1, len(b)
s = s[:b[0].start()] + '<script>\n' + js + '</script>' + s[b[0].end():]
s = re.sub(r'<title>.*?</title>', '<title>' + BASLIK + '</title>', s, count=1, flags=re.S)
s = re.sub(r'(<meta name="description" content=")[^"]*(")', lambda x: x.group(1) + ACIKLAMA + x.group(2), s, count=1)
s = re.sub(r'(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*(")', lambda x: x.group(1) + '2028 Soru Koçu' + x.group(2), s)
s = re.sub(r'(<meta (?:property="og:description"|name="twitter:description") content=")[^"]*(")', lambda x: x.group(1) + ACIKLAMA + x.group(2), s)
s = re.sub(r'(<meta property="og:url" content=")[^"]*(")', lambda x: x.group(1) + ADRES + x.group(2), s)
s = re.sub(r'<script type="application/ld\+json">.*?</script>\n?', '', s, flags=re.S)
s = re.sub(r'<script defer src="bfy-yorumlar\.js[^"]*"></script>\n?|<link rel="stylesheet" href="bfy-yorumlar\.css[^"]*">\n?', '', s)
s = re.sub(r'analytics\.js\?v=[^"]*', 'analytics.js?v=20261227y', s)
if onizleme:
    s = re.sub(r'<meta name="robots"[^>]*>\n?', '', s)
    s = s.replace('<head>', '<head>\n<base href="/">\n<meta name="robots" content="noindex,nofollow">', 1)
    s = re.sub(r'<link rel="canonical"[^>]*>\n?', '', s)
    s = re.sub(r'<script[^>]*analytics\.js[^>]*></script>\n?', '', s)
    hedef = os.path.join(kok, 'onizleme', 'soru-kocu.html')
else:
    s = re.sub(r'(<link rel="canonical" href=")[^"]*(")', lambda x: x.group(1) + ADRES + x.group(2), s)
    hedef = os.path.join(kok, '2028-soru-kocu.html')
open(hedef, 'w', encoding='utf-8').write(s)
print('yazıldı:', os.path.relpath(hedef, kok))
