#!/usr/bin/env python3
"""₺699'luk sınıf paketini (Yapabilirim + Yazılıya 3 Gün Kala) satın alma anına taşır.
   python3 araclar/urun/paket.py --onizleme  -> onizleme/ altına dört sayfa
   python3 araclar/urun/paket.py             -> 9, 10, 11 ürün sayfaları ve yazili-3-gun-kala.html (yeniden çalıştırılabilir)
   Ürün sayfasında fiyat kutusuna işaretlenmemiş bir ekleme satırı gelir; davranışı bfy-purchase.js içindeki [data-pf-paket]."""
import re, sys, pathlib
KOK = pathlib.Path(__file__).resolve().parents[2]
V = '20261225p'
LINK = {'9': '53272411', '10': '53272374', '11': '53272431'}
KITAP, KITAPCIK, PAKET = 599, 299, 699
adres = lambda s: f'https://www.shopier.com/benfizikyapamiyorum/{LINK[s]}'

def urun(s):
    ad = f'{s}-sinif-fizik-paketi.html'; t = (KOK / ad).read_text(encoding='utf-8')
    satir = (f'<label class="pf-ekle" data-pf-paket="{adres(s)}" data-fiyat="₺{PAKET}" data-sinif="{s}"><input type="checkbox"><img src="img/yazili3gun/kapak-{s}-2.webp" alt="" width="720" height="1018" loading="lazy">'
             f'<span><b>Yazılıya 3 Gün Kala’yı da ekle <em>+ ₺{PAKET - KITAP}</em></b><small>1. dönem 1. ve 2. yazılı kitapçığı, PDF. Tek başına ₺{KITAPCIK}.</small></span></label>')
    t = re.sub(r'\n      <label class="pf-ekle".*?</label>', '', t, flags=re.S)
    a = '\n      <div class="pf-actions">'; assert t.count(a) == 1, ad
    t = t.replace(a, '\n      ' + satir + a)
    t, n = re.subn(r'(bfy-purchase\.(?:css|js)\?v=)\w+', r'\g<1>' + V, t); assert n == 2, n
    return ad, t

def yazili():
    ad = 'yazili-3-gun-kala.html'; t = (KOK / ad).read_text(encoding='utf-8')
    t = re.sub(r'<a class="y3-paket".*?</a>|<style data-y3-paket>.*?</style>', '', t, flags=re.S)
    for s in LINK:
        i = t.index(f'id="yazili-{s}"'); j = t.index('</article>', i)
        t = t[:j] + (f'<a class="y3-paket" href="{adres(s)}" data-bfy-event="yazili3_sinif_paketi_{s}" rel="noopener"><b>Dijital kitapla birlikte ₺{PAKET}</b>'
                     f'<span>1. + 2. yazılı paketi ve Yapabilirim {s} (öğrenci lisansı). Ayrı ayrı ₺{KITAP + KITAPCIK}.</span></a>') + t[j:]
    css = ('<style data-y3-paket>.y3-paket{display:block;padding:14px;border-radius:16px;background:#fdf6e6;border:1px solid #e3c58a;color:#173a30;text-decoration:none;text-align:left}'
           '.y3-paket b{display:block;font-size:16px;line-height:1.35;text-decoration:underline;text-underline-offset:3px}.y3-paket span{display:block;margin-top:4px;font-size:14px;line-height:1.5}.y3-paket:hover{background:#f9ecd0}</style>')
    return ad, t.replace('</head>', css + '</head>', 1)

def onizle(ad, t):
    for d in (r'<link rel="canonical"[^>]*>', r'<meta name="robots"[^>]*>', r'<script defer src="analytics\.js[^>]*></script>'): t = re.sub(d, '', t)
    t = re.sub(r'<script type="application/ld\+json">.*?</script>', '', t, flags=re.S)
    t = t.replace('<head>', '<head><base href="/"><meta name="robots" content="noindex,nofollow">', 1).replace('href="#', f'href="onizleme/{ad}#')
    return re.sub(r'data-pf-demo href="(?=\w)', 'data-pf-demo href="/', t)

for ad, t in [urun(s) for s in LINK] + [yazili()]:
    o = '--onizleme' in sys.argv
    (KOK / ('onizleme/' if o else '') / ad).write_text(onizle(ad, t) if o else t, encoding='utf-8'); print(('onizleme/' if o else '') + ad)
