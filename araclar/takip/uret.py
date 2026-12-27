#!/usr/bin/env python3
"""YKS 2028 Fizik Takip sayfasını üretir.
   Kullanım:  python3 araclar/takip/uret.py            -> yks-2028-takip.html (canlı sayfa)
              python3 araclar/takip/uret.py --onizleme -> onizleme/yks-2028-takip.html (gizli önizleme)
   Kaynaklar bu klasördedir: takip.html (gövde), takip.css, takip.js.
   Konu listesi dijital kitabın kataloğundan okunur (olustur/index.html, BFY_KATALOG); kitaba konu eklenince yeniden çalıştır.
   Sayfanın başlığı, üst menüsü ve alt bilgisi mevcut yks-2028-takip.html dosyasından alınır."""
import json, os, re, sys
kok = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
buradan = lambda ad: open(os.path.join(kok, 'araclar', 'takip', ad), encoding='utf-8').read()
onizleme = '--onizleme' in sys.argv

def katalog():
    s = open(os.path.join(kok, 'olustur', 'index.html'), encoding='utf-8').read()
    a = s.index('BFY_KATALOG = ['); b = s.index('\n];', a)
    out, cur, un = [], None, None
    for satir in s[a:b].split('\n'):
        m = re.search(r"no: (\d+), ad: '\d+\. Sınıf'", satir)
        if m: cur = {'s': int(m.group(1)), 'u': []}; out.append(cur); continue
        m = re.search(r"\{ no: (\d+), ad: '((?:[^'\\]|\\.)+)', konular", satir)
        if m: un = {'no': int(m.group(1)), 'ad': m.group(2).replace("\\'", '’'), 'k': []}; cur['u'].append(un)
        for m in re.finditer(r"\{ id: '([^']+)', ad: '((?:[^'\\]|\\.)+)'", satir): un['k'].append([m.group(1), m.group(2).replace("\\'", '’')])
    out = [g for g in out if g['s'] in (9, 10, 11) and g['u']]
    n = sum(len(u['k']) for g in out for u in g['u'])
    assert [g['s'] for g in out] == [9, 10, 11] and n >= 55, ('katalog okunamadı', n)
    return out, n

kat, n = katalog()
sayfa = open(os.path.join(kok, 'yks-2028-takip.html'), encoding='utf-8').read()
js = buradan('takip.js').replace('/*KATALOG*/[]', json.dumps(kat, ensure_ascii=False, separators=(',', ':')))
assert '/*KATALOG*/' not in js
# 2028 Soru Koçu soruları: konu kimliği -> [soru kimliği, başlık] (koça soru eklenince takip bağlantıları kendiliğinden güncellenir)
kocsrc = ''.join(open(os.path.join(kok, 'araclar', 'koc', ad), encoding='utf-8').read() for ad in ('sorular.js', 'sorular2.js'))
koc = [[m.group(2), m.group(1), m.group(3).replace("\\'", '’')] for m in re.finditer(r"id: '([a-z]+)', sinif: \d+, unite: '[^']*', kod: '[^']*', konu: '([^']+)', baslik: '((?:[^'\\]|\\.)+)'", kocsrc)]
assert len(koc) >= 6, ('koç soruları okunamadı', len(koc))
js = js.replace('/*KOC*/[]', json.dumps(koc, ensure_ascii=False, separators=(',', ':'))); assert '/*KOC*/' not in js
# 1) stil  2) gövde  3) betik
m = re.search(r'<style>.*?</style>', sayfa, re.S); assert m
sayfa = sayfa[:m.start()] + '<style>' + buradan('takip.css') + '</style>' + sayfa[m.end():]
m = re.search(r'<main id="main">.*?</main>\n?', sayfa, re.S); assert m
sayfa = sayfa[:m.start()] + buradan('takip.html') + sayfa[m.end():]
betikler = list(re.finditer(r'<script>\s*(?:/\*.*?\*/\s*)?\(\(\) => \{.*?</script>', sayfa, re.S)); assert len(betikler) == 1, len(betikler)
m = betikler[0]
sayfa = sayfa[:m.start()] + '<script>\n' + js + '</script>' + sayfa[m.end():]
ACIKLAMA = 'YKS 2028 fizik hazırlığını hafta hafta takip et: her konuda not, soru ve süreli test basamakları, zorlandığın konulardan PDF, deneme net takibi. Maarif Modeli 9, 10 ve 11. sınıf fizik konuları.'
sayfa = re.sub(r'(<meta name="description" content=")[^"]*(")', lambda x: x.group(1) + ACIKLAMA + x.group(2), sayfa, count=1)
sayfa = re.sub(r'analytics\.js\?v=[^"]*', 'analytics.js?v=20261227y', sayfa)
if onizleme:
    sayfa = re.sub(r'<meta name="robots"[^>]*>\n?', '', sayfa)
    sayfa = sayfa.replace('<head>', '<head>\n<base href="/">\n<meta name="robots" content="noindex,nofollow">', 1)
    sayfa = re.sub(r'<link rel="canonical"[^>]*>\n?', '', sayfa)
    sayfa = re.sub(r'<script[^>]*analytics\.js[^>]*></script>\n?', '', sayfa)
    hedef = os.path.join(kok, 'onizleme', 'yks-2028-takip.html')
else:
    hedef = os.path.join(kok, 'yks-2028-takip.html')
os.makedirs(os.path.dirname(hedef), exist_ok=True)
open(hedef, 'w', encoding='utf-8').write(sayfa)
print('yazıldı:', os.path.relpath(hedef, kok), '·', n, 'konu ·', len(koc), 'koç sorusu')
