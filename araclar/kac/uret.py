#!/usr/bin/env python3
"""Yazılıdan Kaç Alırım? sayfasını üretir.
   Kullanım:  python3 araclar/kac/uret.py            -> yazilidan-kac-alirim.html
              python3 araclar/kac/uret.py --onizleme -> onizleme/yazilidan-kac-alirim.html (gizli önizleme, sayaçsız)
   Kaynaklar: kac.html, kac.css, kac.js, sorular.js (soru havuzu). Üst menü ve alt bilgi yks-2028-takip.html dosyasından,
   senaryo dağılımı _haftalik/senaryo.js dosyasından alınır. KITAP: dijital kitaptaki konu başına soru sayısı."""
import os, re, sys
kok = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
dosya = lambda *p: open(os.path.join(kok, *p), encoding='utf-8').read()
oku = lambda ad: dosya('araclar', 'kac', ad)
onizleme = '--onizleme' in sys.argv
KITAP = "{'9.1.1':38,'9.1.2':37,'9.2.1':46,'9.2.2':34,'9.2.3':36,'9.2.4':46,'9.2.5':44,'9.2.6':36,'10.1.1':39,'10.1.2':48,'10.1.3':40,'10.2.1':40,'10.2.2':49,'10.2.3':50,'10.2.4':40,'10.2.5':41,'11.1.1':39,'11.1.2':40,'11.1.3':40,'11.1.4':53,'11.1.5':48,'11.1.6':49,'11.2.1':41}"
sen = dosya('_haftalik', 'senaryo.js')
nesne = lambda ad: re.search(r'const ' + ad + r' = (\{.*?\n\});', sen, re.S).group(1)
s = dosya('yks-2028-takip.html')
BASLIK = 'Fizik Yazılısından Kaç Alırım? 10 Soruda Tahmini Not | Ben Fizik Yapamıyorum'
KISA = 'Fizik yazılısından kaç alırım?'
ACIKLAMA = '9, 10 ve 11. sınıf fizik 1. dönem 2. yazılı için 10 soru çöz: okulunun MEB senaryosuna göre tahmini not aralığını, zayıf konularını ve 3 günlük çalışma planını gör. Ücretsiz, üyelik yok.'
ADRES = 'https://benfizikyapamiyorum.com/yazilidan-kac-alirim.html'
js = oku('kac.js').replace('/*SORULAR*/', oku('sorular.js')).replace('/*CIKTI*/', nesne('CIKTI')).replace('/*SEN*/', nesne('SEN')).replace('/*KITAP*/', KITAP)
assert not re.search(r'/\*(SORULAR|CIKTI|SEN|KITAP)\*/', js)
m = re.search(r'<style>.*?</style>', s, re.S); s = s[:m.start()] + '<style>' + oku('kac.css') + '</style>' + s[m.end():]
m = re.search(r'<main id="main">.*?</main>\n?', s, re.S); s = s[:m.start()] + oku('kac.html') + s[m.end():]
b = list(re.finditer(r'<script>\s*(?:/\*.*?\*/\s*)?\(\(\) => \{.*?</script>', s, re.S)); assert len(b) == 1, len(b)
# ₺199 teklif kartı: Timur "yayınla" deyince TEKLIF_CANLI = True yapılır (ucretsiz/uret.py ile birlikte)
TEKLIF_CANLI = False
teklif = '<script src="/bfy-y3-teklif.js?v=1"></script>\n' if onizleme or TEKLIF_CANLI else ''
s = s[:b[0].start()] + teklif + '<script>\n' + js + '</script>' + s[b[0].end():]
s = re.sub(r'<title>.*?</title>', '<title>' + BASLIK + '</title>', s, count=1, flags=re.S)
s = re.sub(r'(<meta name="description" content=")[^"]*(")', lambda x: x.group(1) + ACIKLAMA + x.group(2), s, count=1)
s = re.sub(r'(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*(")', lambda x: x.group(1) + KISA + x.group(2), s)
s = re.sub(r'(<meta (?:property="og:description"|name="twitter:description") content=")[^"]*(")', lambda x: x.group(1) + ACIKLAMA + x.group(2), s)
s = re.sub(r'(<meta property="og:url" content=")[^"]*(")', lambda x: x.group(1) + ADRES + x.group(2), s)
s = re.sub(r'<script type="application/ld\+json">.*?</script>\n?', '', s, flags=re.S)
s = re.sub(r'<script defer src="bfy-yorumlar\.js[^"]*"></script>\n?|<link rel="stylesheet" href="bfy-yorumlar\.css[^"]*">\n?', '', s)
s = s.replace(' aria-current="page"', '')
s = re.sub(r'analytics\.js\?v=[^"]*', 'analytics.js?v=20261225y', s)
if onizleme:
    s = re.sub(r'<meta name="robots"[^>]*>\n?', '', s)
    s = s.replace('<head>', '<head>\n<base href="/">\n<meta name="robots" content="noindex,nofollow">', 1)
    s = re.sub(r'<link rel="canonical"[^>]*>\n?', '', s)
    s = re.sub(r'<script[^>]*src="[^"]*analytics\.js[^"]*"[^>]*></script>\n?', '', s)
    hedef = os.path.join(kok, 'onizleme', 'yazilidan-kac-alirim.html')
else:
    s = re.sub(r'(<link rel="canonical" href=")[^"]*(")', lambda x: x.group(1) + ADRES + x.group(2), s)
    hedef = os.path.join(kok, 'yazilidan-kac-alirim.html')
open(hedef, 'w', encoding='utf-8').write(s)
print('yazıldı:', os.path.relpath(hedef, kok), len(s) // 1024, 'KB')
