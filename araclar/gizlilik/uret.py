#!/usr/bin/env python3
"""Gizlilik sayfasını üretir. Üst menü ve alt bilgi index.html dosyasından alınır.
   python3 araclar/gizlilik/uret.py            -> gizlilik.html
   python3 araclar/gizlilik/uret.py --ana      -> index.html'deki Takip kartlarını ve alt bilgiyi günceller (yayında bir kez)
   python3 araclar/gizlilik/uret.py --onizleme -> onizleme/gizlilik.html ve onizleme/ana-sayfa.html (canlı index.html'in izin şeritli kopyası)"""
import os, re, sys
kok = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
oku = lambda *a: open(os.path.join(kok, *a), encoding='utf-8').read()
def yaz(ad, m):
    open(os.path.join(kok, ad), 'w', encoding='utf-8').write(m); print('yazıldı:', ad)
oniz = '--onizleme' in sys.argv
ana = oku('index.html')
def degis(s, a, b):
    if a not in s and b in s: return s
    assert s.count(a) == 1, (s.count(a), a[:70]); return s.replace(a, b)
def ana_guncelle(s):
    # Öne çıkan araç kartı
    s = degis(s, '<small>YENİ · YKS 2028 MAARİF</small>\n        <h3>İnteraktif Konu Takipçisi</h3>\n        <p>9, 10, 11 ve 12. sınıf Maarif Modeli ünitelerini işaretle, zorlandığın başlıkları yıldızla ve eksiklerin için doğru simülasyona tek tıkla geç.</p>\n        <i>Takipçiyi aç →</i>',
        '<small>YENİ · YKS 2028 MAARİF</small>\n        <h3>YKS 2028 Fizik Takip</h3>\n        <p>Hedef bölümünü seç, deneme netlerini ders ders o bölümle karşılaştır. Hangi derste kaç net eksiğin olduğunu ve fizikte bu hafta neye çalışacağını gör.</p>\n        <i>Hedefini seç →</i>')
    # YKS sekmesindeki kutular: eski rehber kutusu da takibe yönleniyordu, yerine Soru Koçu geldi
    s = degis(s, '<b>Maarif konu takipçisi</b><span>9–12. sınıf tüm konuları işaretle, eksiklerini gör.</span><i>Takipçiyi aç →</i>',
        '<b>Hedefin ve konu takibin</b><span>Bölümünü seç, netlerini karşılaştır, bu haftanın işini gör.</span><i>Takibi aç →</i>')
    s = degis(s, '<a class="free-tile" href="yks-fizik.html"><small>REHBER</small><b>YKS fizik hazırlık</b><span>TYT ve AYT fizikte nereden başlayacağını gör.</span><i>Rehbere bak →</i></a>',
        '<a class="free-tile" href="2028-soru-kocu.html"><small>SORU KOÇU</small><b>2028 tipi sorular</b><span>Uzun bir fizik sorusunu dört adımda çözmeyi öğren.</span><i>Koçu aç →</i></a>')
    s = degis(s, '>YKS 2028 Konu Takipçisi</a>', '>YKS 2028 Takip</a>')
    s = degis(s, '<span>© 2026 Ben Fizik Yapamıyorum</span><a href="#top"', '<span>© 2026 Ben Fizik Yapamıyorum</span><a href="gizlilik.html">Gizlilik ve çerezler</a><a href="#top"')
    return s
ana = ana_guncelle(ana)
ust = re.search(r'<header class="clarity-header">.*?</header>', ana, re.S).group(0)
alt = re.search(r'<footer class="bfy-alt">.*?</footer>', ana, re.S).group(0)
ust = re.sub(r'href="#', 'href="index.html#', ust)
if '--ana' in sys.argv: yaz('index.html', ana); sys.exit()
BASLIK = 'Gizlilik ve Çerezler | Ben Fizik Yapamıyorum'
ACIK = 'Ben Fizik Yapamıyorum sitesinde hangi bilgilerin toplandığı, ne için kullanıldığı, çerez tercihin ve KVKK kapsamındaki hakların.'
CEREZ = '<script defer src="bfy-cerez.js?v=1"></script>'
bas = ['<base href="/">\n<meta name="robots" content="noindex,nofollow">' if oniz else
       '<link rel="canonical" href="https://benfizikyapamiyorum.com/gizlilik.html">\n<meta name="robots" content="index, follow">']
sayac = CEREZ if oniz else '<script defer src="analytics.js?v=20261223d"></script>'
sayfa = f'''<!doctype html>
<html lang="tr"><head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
{bas[0]}
<title>{BASLIK}</title>
<meta name="description" content="{ACIK}">
<link rel="icon" type="image/x-icon" href="favicon.ico">
<link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="bfy-clarity.css?v=20261119">
<link rel="stylesheet" href="bfy-header.css?v=20261117b">
<style>{oku('araclar', 'gizlilik', 'gizlilik.css')}</style>
{sayac}
<script defer src="bfy-clarity.js?v=20261113"></script>
<script defer src="bfy-header.js?v=20261117b"></script>
</head>
<body id="top" class="clarity-page">
<a class="clarity-skip" href="#main">İçeriğe geç</a>
{ust}
{oku('araclar', 'gizlilik', 'gizlilik.html')}{alt}
</body></html>
'''
if not oniz:
    yaz('gizlilik.html', sayfa)
else:
    on = lambda m: m.replace('href="gizlilik.html"', 'href="onizleme/gizlilik.html"')
    yaz('onizleme/gizlilik.html', on(sayfa))
    o = re.sub(r'<meta name="robots"[^>]*>\n?|<link rel="canonical"[^>]*>\n?|<script type="application/ld\+json">.*?</script>\n?', '', ana, flags=re.S)
    o = o.replace('<head>', '<head>\n<base href="/">\n<meta name="robots" content="noindex,nofollow">', 1)
    o = re.sub(r'<script defer src="analytics\.js[^"]*"></script>', CEREZ, o)
    o = re.sub(r'href="#(?!top)', 'href="onizleme/ana-sayfa.html#', o)
    yaz('onizleme/ana-sayfa.html', on(o))
