#!/usr/bin/env python3
"""Çok ziyaret alan sayfalara "Bu yazılıdan kaç alırsın?" kutusunu ekler.
   python3 araclar/kac/kutu.py            -> kutuyu sayfalara ekler (yeniden çalıştırılabilir, kutu çoğalmaz)
   python3 araclar/kac/kutu.py --onizleme -> yalnızca onizleme/kac-kutu-*.html kopyalarını yazar
   python3 araclar/kac/kutu.py --sil      -> kutuyu bütün sayfalardan kaldırır (yazılılar bitince)"""
import os, re, sys
kok = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SURUM, ANALIZ = '20261225', '20261225k'
KONU = {9: ['vektorler', 'temel-kuvvetler', 'yol-yer-degistirme-hiz'],
        10: ['enerji-sorulari', 'is-ve-guc', 'hareket-grafikleri'],
        11: ['duzgun-cembersel-hareket', 'surtunme-kuvveti', 'newton-yasalari', 'elektriksel-kuvvet-ve-alan']}
ORNEK = '<section class="student-section" aria-labelledby="examples-title">'
# dosya: (sınıf ya da None, tür, kutunun önüne geleceği metin)
S = {'fizik-yazili-sorulari.html': (None, 'genel', '<section class="student-section"><h2>1. dönem 2. yazılı.'),
     'testler.html': (None, 'genel', '<div class="sinif-grid">'),
     'ucretsiz.html': (None, 'genel', '<section aria-labelledby="kaynak-sec">'),
     'ucretsiz/notlar.html': (None, 'genel', '<section aria-label="Sınıf seç">')}
for g in (9, 10, 11):
    S[f'{g}-sinif-fizik-1-donem-2-yazili-sorulari.html'] = (g, 'yazili', '<section class="student-section" aria-labelledby="kapsam">')
    S[f'{g}-sinif-fizik-2-yazili-kavram-kartlari.html'] = (g, 'kart', '<aside class="kk-takip" aria-label="Takip et"><h2>Bu notları çalıştın.')
    S[f'testler-{g}.html'] = (g, 'test', '<div class="quiz-intro">')
    for k in KONU[g]: S[f'{g}-sinif-fizik-{k}.html'] = (g, 'konu', ORNEK)
YAZI = {'genel': ('2. yazılıdan kaç alırsın?', '10 soru çöz; tahmini notunu ve önce neye çalışacağını gör. Ücretsiz, yaklaşık 8 dakika.'),
        'yazili': ('Bu yazılıdan kaç alırsın?', 'Senaryonu seç, 10 soru çöz. Tahmini notunu ve önce neye çalışacağını gör. Yaklaşık 8 dakika.'),
        'kart': ('Şimdi bu yazılıdan kaç alırsın?', 'Kartları bitirdin. 10 soru çöz; tahmini notunu ve eksik kalan konunu gör.'),
        'test': ('Yazılın mı yaklaşıyor?', '{g}. sınıf 2. yazılı için 10 soru çöz; tahmini notunu ve önce neye çalışacağını gör.'),
        'konu': ('Bu konu 2. yazılıda çıkabilir.', '10 soru çöz; {g}. sınıf 2. yazılıdan tahminen kaç alacağını gör. Ücretsiz, yaklaşık 8 dakika.')}
BAS, SON = '<!--kac-kutu-->', '<!--/kac-kutu-->'
def kutu(g, tur):
    b, p = YAZI[tur]
    bag = lambda n, y, e='': f'<a href="/yazilidan-kac-alirim.html?sinif={n}" data-bfy-event="kac_kutu"{e}>{y}</a>'
    d = bag(g, 'Testi çöz →') if g else ''.join(bag(n, f'{n}. sınıf') for n in (9, 10, 11))
    return (f'{BAS}<aside class="kac-kutu" aria-label="Tahmini yazılı notu testi"><div><p class="kac-kutu-b">{b}</p>'
            f'<p class="kac-kutu-p">{p.format(g=g)}</p></div><div class="kac-kutu-d">{d}</div></aside>{SON}')
CSS = f'{BAS}<link rel="stylesheet" href="/bfy-kac-kutu.css?v={SURUM}">{SON}'
temizle = lambda s: re.sub(re.escape(BAS) + '.*?' + re.escape(SON), '', s, flags=re.S)
if __name__ == '__main__':
    on, sil = '--onizleme' in sys.argv, '--sil' in sys.argv
    for ad, (g, tur, once) in S.items():
        yol = os.path.join(kok, ad)
        s = temizle(open(yol, encoding='utf-8', newline='').read())
        if not sil:
            assert s.count(once) == 1, (ad, s.count(once))
            s = s.replace(once, kutu(g, tur) + once).replace('</head>', CSS + '</head>', 1)
            s = re.sub(r'analytics\.js\?v=[^"]*', 'analytics.js?v=' + ANALIZ, s)
        if on:
            if ad not in ('fizik-yazili-sorulari.html', '11-sinif-fizik-1-donem-2-yazili-sorulari.html', '11-sinif-fizik-duzgun-cembersel-hareket.html', 'testler-9.html'): continue
            s = re.sub(r'<meta name="robots"[^>]*>|<link rel="canonical"[^>]*>|<script[^>]*src="[^"]*analytics\.js[^"]*"[^>]*></script>|<script type="application/ld\+json">.*?</script>', '', s, flags=re.S)
            s = s.replace('<head>', '<head><base href="/"><meta name="robots" content="noindex,nofollow">', 1)
            yeni = 'onizleme/kac-kutu-' + os.path.basename(ad)
            s = re.sub(r'href="#', f'href="/{yeni}#', s); yol = os.path.join(kok, yeni)
        open(yol, 'w', encoding='utf-8', newline='').write(s); print('yazıldı:', os.path.relpath(yol, kok))
