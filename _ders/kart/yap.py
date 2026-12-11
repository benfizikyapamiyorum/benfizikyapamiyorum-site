# -*- coding: utf-8 -*-
# 2. yazılı kavram kartı sayfalarını üretir:  python3 _ders/kart/yap.py
# Kabuk (üst menü, alt bilgi, stil dosyaları) aynı sınıfın "1. dönem 2. yazılı soruları" sayfasından alınır.
import re, json, os, sys, html
sys.path.insert(0, os.path.dirname(__file__))
from veri import D, YT
KOK = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
SITE = 'https://benfizikyapamiyorum.com/'
CSS = '''<style>
.kk{--kk-yesil:#244f40;--kk-koyu:#173430;--kk-bakir:#b06a3b;--kk-zemin:#f3f0e8;--kk-cizgi:#d9ded4}
.kk-adim{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin:26px 0 8px}
.kk-adim div{background:#fffefa;border:1px solid var(--kk-cizgi);border-radius:12px;padding:16px 18px;font-size:15px;line-height:1.5}
.kk-adim b{display:block;font-size:13px;letter-spacing:.06em;color:var(--kk-bakir);margin-bottom:4px}
.kk-ilerleme{margin-top:18px;background:var(--kk-koyu);color:#fff;border-radius:12px;padding:10px 16px;font-size:14px;font-weight:700;display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap}
.kk-ilerleme i{flex:1 1 140px;height:8px;background:#ffffff33;border-radius:8px;overflow:hidden;font-style:normal}
.kk-ilerleme i span{display:block;height:100%;width:0;background:#e9a774;transition:width .3s}
.kk-ilerleme button{font:inherit;font-size:13px;background:none;border:1px solid #ffffff66;color:#fff;border-radius:8px;padding:5px 10px;cursor:pointer}
.kk-icindekiler{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0 0}
.kk-icindekiler a{background:#fffefa;border:1px solid #bac9b6;border-radius:8px;padding:9px 13px;font-weight:700;font-size:14px;text-decoration:none;color:var(--kk-koyu)}
.kk-konu{margin-block:46px;scroll-margin-top:60px}
.kk-konu>header{border-bottom:2px solid var(--kk-koyu);padding-bottom:10px;margin-bottom:18px}
.kk-konu h2{margin:0;font-size:30px}
.kk-konu .kk-ust{font-size:13px;font-weight:700;letter-spacing:.05em;color:var(--kk-bakir);margin:0 0 4px}
.kk-konu .kk-sik{font-size:14px;color:#55635b;margin:6px 0 0}
.kk-iki{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:18px;align-items:start}
.kk-kutu{background:#fffefa;border:1px solid var(--kk-cizgi);border-radius:14px;padding:18px 20px}
.kk-kutu h3{margin:0 0 10px;font-size:18px}
.kk-kutu ul{margin:0;padding-left:20px}.kk-kutu li{margin:0 0 9px;line-height:1.55;font-size:16px}
.kk-dikkat{background:#fbf3ea;border-color:#e6c8ac}.kk-dikkat h3{color:#8a4a1f}
.kk-video{font-size:14px;margin:12px 0 0}.kk-video a{font-weight:700}
.kk-baslik3{font-size:20px;margin:26px 0 6px}.kk-ipucu{font-size:14px;color:#55635b;margin:0 0 12px}
.kk-kartlar{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
.kk-kart{position:relative;min-height:170px;text-align:left;font:inherit;border:1px solid #bac9b6;border-radius:14px;background:#fffefa;color:var(--kk-koyu);padding:16px 18px 44px;cursor:pointer;line-height:1.5;font-size:16px;display:block;width:100%}
.kk-kart .kk-on{font-weight:700}.kk-kart .kk-arka{display:none}
.kk-kart::after{content:"Cevabı gör";position:absolute;left:18px;bottom:14px;font-size:13px;font-weight:700;color:var(--kk-bakir)}
.kk-kart.acik{background:var(--kk-yesil);color:#fff;border-color:var(--kk-yesil)}
.kk-kart.acik .kk-on{font-weight:500;font-size:13px;opacity:.8;display:block;margin-bottom:8px}
.kk-kart.acik .kk-arka{display:block;font-weight:700}
.kk-kart.acik::after{content:"Soruya dön";color:#f1cfb4}
.kk-kart.bildim{box-shadow:inset 0 0 0 3px #e9a774}
.kk-kart:focus-visible{outline:3px solid var(--kk-bakir);outline-offset:2px}
.kk-dene{display:grid;gap:10px}
.kk-dene details{background:#fffefa;border:1px solid var(--kk-cizgi);border-radius:12px;padding:14px 18px}
.kk-dene summary{cursor:pointer;font-weight:700;line-height:1.5}
.kk-dene details p{margin:10px 0 0;line-height:1.55}
.kk-takip{background:var(--kk-koyu);color:#fff;border-radius:16px;padding:26px 28px;margin:40px 0}
.kk-takip h2{color:#fff;margin:0 0 8px;font-size:26px}.kk-takip p{margin:0 0 16px;max-width:760px;color:#e6ece8}
.kk-takip .kk-dugmeler{display:flex;flex-wrap:wrap;gap:10px}
.kk-takip a{display:inline-block;background:#e9a774;color:#173430;font-weight:800;border-radius:10px;padding:12px 18px;text-decoration:none}
.kk-takip a.ik{background:none;color:#fff;border:1px solid #ffffff88}
.kk-ek ul{padding-left:20px}.kk-ek li{margin-bottom:8px;line-height:1.55}
@media(max-width:860px){.kk-iki{grid-template-columns:1fr}.kk-kartlar{grid-template-columns:repeat(2,minmax(0,1fr))}.kk-adim{grid-template-columns:1fr}}
@media(max-width:520px){.kk-kartlar{grid-template-columns:1fr}.kk-konu h2{font-size:25px}.kk-kart{min-height:0}}
@media print{.kk-ilerleme,.kk-takip,.kk-icindekiler{display:none}.kk-kart{min-height:0;break-inside:avoid;padding-bottom:16px}.kk-kart::after{content:""}.kk-kart .kk-arka{display:block;margin-top:6px;font-weight:500}.kk-dene details p{display:block}.kk-konu{break-inside:avoid-page}}
</style>'''
JS = '''<script>
(function(){
  var anahtar='bfy-kk-'+document.body.getAttribute('data-kk'), kartlar=[].slice.call(document.querySelectorAll('.kk-kart')), bildim={};
  try{bildim=JSON.parse(localStorage.getItem(anahtar)||'{}')||{};}catch(e){bildim={};}
  function yaz(){var n=kartlar.filter(function(k){return bildim[k.id];}).length;document.getElementById('kk-say').textContent=n+' / '+kartlar.length+' kart tamam';document.getElementById('kk-cubuk').style.width=(100*n/kartlar.length)+'%';try{localStorage.setItem(anahtar,JSON.stringify(bildim));}catch(e){}}
  kartlar.forEach(function(k){
    if(bildim[k.id])k.classList.add('bildim');
    k.addEventListener('click',function(){var a=k.classList.toggle('acik');k.setAttribute('aria-pressed',a?'true':'false');if(a&&!bildim[k.id]){bildim[k.id]=1;k.classList.add('bildim');yaz();}});
  });
  document.getElementById('kk-sifirla').addEventListener('click',function(){bildim={};kartlar.forEach(function(k){k.classList.remove('bildim','acik');k.setAttribute('aria-pressed','false');});yaz();});
  yaz();
})();
</script>'''
def duz(t): return re.sub(r'<[^>]+>', '', t)
NB = '\u00a0'
def ns(t):
    # sayı ile birimi ve formüllerin içini satır sonunda bölme
    t = re.sub(r'(\d) (?=(?:kWh|kW|m/s²|m/s|N/C|kg|TL|W|J|N|m|s|h|C|kare|birim|saat|tur)(?![A-Za-zçğıöşüÇĞİÖŞÜ]))', r'\1' + NB, t)
    t = re.sub(r' ([×=+−/→]) ', NB + r'\1' + NB, t)
    return t
def gez(x):
    if isinstance(x, str): return ns(x)
    if isinstance(x, tuple): return tuple(gez(y) for y in x)
    if isinstance(x, list): return [gez(y) for y in x]
    if isinstance(x, dict): return {k: (v if k in ('video', 'kod') else gez(v)) for k, v in x.items()}
    return x
def takip(c, son=False):
    b = 'Sınava kadar birlikte çalışalım.' if not son else 'Bu notları çalıştın. Sıradakini kaçırma.'
    return f'''<aside class="kk-takip" aria-label="Takip et"><h2>{b}</h2><p>Her hafta {c}. sınıf için ders kitabı sırasıyla yeni bir ders videosu yayımlıyorum. Yazılıdan önce son tekrar videoları ve yeni kartlar da kanala geliyor. Abone olursan yayımlandığı gün haberin olur.</p><div class="kk-dugmeler"><a href="{YT}" target="_blank" rel="noopener" data-bfy-event="kk_youtube">YouTube’da abone ol</a><a class="ik" href="https://instagram.com/benfizikyapamiyorum" target="_blank" rel="noopener" data-bfy-event="kk_instagram">Instagram’da takip et</a><a class="ik" href="{c}-sinif-fizik-1-donem-2-yazili-sorulari.html">Çözümlü yazılı sorularına geç</a></div></aside>'''
def sayfa(c):
    d = gez(D[c]); kabuk = open(os.path.join(KOK, f'{c}-sinif-fizik-1-donem-2-yazili-sorulari.html'), encoding='utf8').read()
    slug = f'{c}-sinif-fizik-2-yazili-kavram-kartlari'; url = SITE + slug + '.html'
    baslik = f'{c}. Sınıf Fizik 1. Dönem 2. Yazılı: Kısa Notlar, İpuçları ve Kavram Kartları'
    acik = f'{c}. sınıf fizik 1. dönem 2. yazılıya son tekrar: {d["ozet"][:-1].lower() if False else d["ozet"]} Konu konu kısa notlar, sınavda puan kaybettiren yerler ve dokununca cevabı açılan kavram kartları.'
    bas = kabuk[:kabuk.index('</head>')]; govde_bas = kabuk[kabuk.index('<body'):kabuk.index('<main')]; alt = kabuk[kabuk.index('</main>') + 7:]
    alt = re.sub(r'<script type="application/json" id="student-lesson-data">.*?</script>', '', alt, flags=re.S)
    bas = re.sub(r'<title>.*?</title>', f'<title>{baslik} | Ben Fizik Yapamıyorum</title>', bas, flags=re.S)
    bas = re.sub(r'(<meta (?:name="description"|property="og:description"|name="twitter:description") content=")[^"]*"', lambda m: m.group(1) + html.escape(acik, quote=True) + '"', bas)
    bas = re.sub(r'(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*"', lambda m: m.group(1) + html.escape(baslik, quote=True) + '"', bas)
    bas = re.sub(r'(<link rel="canonical" href=")[^"]*"', lambda m: m.group(1) + url + '"', bas)
    bas = re.sub(r'(<meta property="og:url" content=")[^"]*"', lambda m: m.group(1) + url + '"', bas)
    bas = re.sub(r'<script type="application/ld\+json">.*?</script>', '', bas, flags=re.S)
    ld = [{"@context": "https://schema.org", "@type": "LearningResource", "name": baslik, "description": acik, "inLanguage": "tr-TR", "url": url, "learningResourceType": "Kavram kartları ve özet notlar", "educationalLevel": "Lise", "isAccessibleForFree": True, "publisher": {"@type": "Organization", "name": "Ben Fizik Yapamıyorum", "url": SITE}},
          {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Ana sayfa", "item": SITE}, {"@type": "ListItem", "position": 2, "name": "Fizik yazılı soruları", "item": SITE + "fizik-yazili-sorulari.html"}, {"@type": "ListItem", "position": 3, "name": f"{c}. sınıf 2. yazılı kavram kartları", "item": url}]}]
    bas += ''.join(f'<script type="application/ld+json">{json.dumps(x, ensure_ascii=False)}</script>' for x in ld) + CSS
    govde_bas = govde_bas.replace('<body id="top"', f'<body id="top" data-kk="{c}"', 1)
    m = [f'<main id="main" class="container student-layout kk"><nav class="student-crumbs" aria-label="Sayfa yolu"><a href="index.html">Ana sayfa</a> / <a href="fizik-yazili-sorulari.html">Yazılı soruları</a> / {c}. sınıf kavram kartları</nav>',
         f'<p class="eyebrow" style="margin-top:28px">2026-2027, MAARİF MODELİ, 1. DÖNEM 2. YAZILI</p><h1>{baslik}</h1>',
         f'<p class="lead">{d["ozet"]} Her konuda önce kısa notu oku, sonra kartlarla kendini yokla. Kartlar ders kitabındaki anlatımla aynı sırada ve aynı dille hazırlandı.</p>',
         '<div class="kk-adim"><div><b>1. OKU</b>Konunun kısa notunu ve “Sınavda dikkat” kutusunu oku.</div><div><b>2. YOKLA</b>Karta dokunmadan önce cevabı içinden söyle, sonra kartı çevir.</div><div><b>3. YAZ</b>“Kendini dene” sorularını kâğıda çöz, birimi ve yönü yaz.</div></div>',
         '<nav class="kk-icindekiler" aria-label="Konular">' + ''.join(f'<a href="#k{i+1}">{k["ad"]}</a>' for i, k in enumerate(d['konular'])) + '</nav>',
         '<div class="kk-ilerleme" role="status"><span id="kk-say"></span><i><span id="kk-cubuk"></span></i><button type="button" id="kk-sifirla">Baştan başla</button></div>']
    for i, k in enumerate(d['konular']):
        vid = ''
        if k['video']:
            vid = '<p class="kk-video">Bu konunun dersi: ' + ', '.join(f'<a href="https://www.youtube.com/watch?v={v}" target="_blank" rel="noopener">{a}</a>' if v else a for a, v in k['video']) + f'. <a href="{YT}" target="_blank" rel="noopener">Kanalda izle</a></p>'
        m.append(f'<section class="kk-konu" id="k{i+1}" aria-labelledby="kb{i+1}"><header><p class="kk-ust">{k["kod"]}</p><h2 id="kb{i+1}">{k["ad"]}</h2><p class="kk-sik">{k["sik"]}</p></header>')
        m.append('<div class="kk-iki"><div class="kk-kutu"><h3>Kısa not</h3><ul>' + ''.join(f'<li>{x}</li>' for x in k['nott']) + f'</ul>{vid}</div><div class="kk-kutu kk-dikkat"><h3>Sınavda dikkat</h3><ul>' + ''.join(f'<li>{x}</li>' for x in k['dikkat']) + '</ul></div></div>')
        m.append('<h3 class="kk-baslik3">Kavram kartları</h3><p class="kk-ipucu">Karta dokun, cevabı gör. Baktığın kartlar işaretlenir.</p><div class="kk-kartlar">' + ''.join(f'<button type="button" class="kk-kart" id="k{c}-{i+1}-{j+1}" aria-pressed="false"><span class="kk-on">{q}</span><span class="kk-arka">{a}</span></button>' for j, (q, a) in enumerate(k['kart'])) + '</div>')
        m.append('<h3 class="kk-baslik3">Kendini dene</h3><div class="kk-dene">' + ''.join(f'<details><summary>{q}</summary><p>{a}</p></details>' for q, a in k['dene']) + '</div></section>')
        if i == 0: m.append(takip(c))
    e = d['ek']
    m.append(f'<section class="kk-konu kk-ek"><header><h2>{e["ad"]}</h2><p class="kk-sik">1. yazılı konularından da soru gelebilir. Okulunun seçtiği senaryoyu fizik öğretmenine sor.</p></header><ul>' + ''.join(f'<li>{x}</li>' for x in e['maddeler']) + '</ul></section>')
    m.append(takip(c, True))
    diger = ''.join(f'<a href="{x}-sinif-fizik-2-yazili-kavram-kartlari.html">{x}. sınıf kavram kartları</a>' for x in ['9', '10', '11'] if x != c)
    m.append(f'<section class="student-continue"><h2>Devamı.</h2><nav class="kk-icindekiler" aria-label="Devamı"><a href="{c}-sinif-fizik-1-donem-2-yazili-sorulari.html">{c}. sınıf çözümlü 2. yazılı soruları</a><a href="prova/">Yazılı provası</a>{diger}</nav></section><div data-bfy-kanal style="margin:28px 0"></div></main>')
    out = bas + '</head>' + govde_bas + ''.join(m) + JS.join(alt.rsplit('</body>', 1)) if False else bas + '</head>' + govde_bas + ''.join(m) + alt.replace('</body>', JS + '</body>')
    open(os.path.join(KOK, slug + '.html'), 'w', encoding='utf8').write(out)
    n = sum(len(k['kart']) for k in d['konular']); print(slug, len(out), 'bayt,', len(d['konular']), 'konu,', n, 'kart')
for c in ['9', '10', '11']: sayfa(c)
