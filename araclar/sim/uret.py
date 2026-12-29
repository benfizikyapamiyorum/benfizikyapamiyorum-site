#!/usr/bin/env python3
"""3B simülasyon sayfaları. python3 araclar/sim/uret.py [ad ...] [--yayinla]
Varsayılan: onizleme/<ad>.html. --yayinla: kökteki <ad>.html. Baş, üst menü, alt bilgi ve üç soruluk sınav kökteki sayfadan alınır."""
import re, sys, html, json, importlib
from pathlib import Path
KOK = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(Path(__file__).parent))
CORE = 'sim3d/panel.css?v=3'

VERI = '<dl class="veri" id="veri" hidden></dl>'
def ik(a): return f'<i data-ik="{a}"></i>'
def sayi(ad, isim, simge, birim, mn, mx, adim, deger): return f'<div class="ctrl" data-sayi="{ad}" data-ad="{isim}" data-simge="{simge}" data-birim="{birim}" data-min="{mn}" data-max="{mx}" data-adim="{adim}" data-deger="{deger}"></div>'
def _d(L, sec): return ''.join(f'<button type="button" data-v="{v}"{" class=\"on\"" if (sec or L[0][0]) == v else ""}>{y}</button>' for v, y in L)
def takim(ad, etiket, L, sec=None): return f'<div class="takim" id="sec-{ad}" role="group" aria-label="{etiket}">{_d(L, sec)}</div>'
def secenek(ad, etiket, L, sec=None, sinif=''): return f'<div class="secenek {sinif}" id="sec-{ad}" role="group" aria-label="{etiket}">{_d([(v, "<span>" + y + "</span>") for v, y in L], sec)}</div>'
def resimli(ad, etiket, L, sec=None, sinif=''):  # (değer, resim, ad, alt yazı)
    return f'<div class="resimli {sinif}" id="sec-{ad}" role="group" aria-label="{etiket}">' + _d([(v, f'<img src="img/sim/{r}.webp" width="34" height="34" alt="">{y}' + (f'<small>{a}</small>' if a else '')) for v, r, y, a in L], sec) + '</div>'
def ok(renk): return f'<svg class="ok-renk" viewBox="0 0 26 10" aria-hidden="true"><path d="M1 5h17" stroke="{renk}" stroke-width="3" stroke-linecap="round"/><path d="M16 .8 25 5l-9 4.200z" fill="{renk}"/></svg>'
def kare(renk): return f'<i class="renk" style="background:{renk}"></i>'
def kutu(ad, yazi, acik=False, renk=None, simge=None, yer=None): return f'<label class="isaret"{f" data-yer=\"{yer}\"" if yer else ""}><input type="checkbox" id="i-{ad}"{" checked" if acik else ""}>{yazi}{ok(renk) if renk else ""}{ik(simge) if simge else ""}</label>'
def grup(yer, *ic, baslik=None, id=None): return f'<div class="grup"{f" id=\"{id}\"" if id else ""} data-yer="{yer}">' + (f'<h3>{baslik}</h3>' if baslik else '') + ''.join(ic) + '</div>'
def araclar(serit=True, nokta=False, saat=True): return grup('olc', *[kutu(a, y, simge=a) for a, y, v in (('serit', 'Şerit metre', serit), ('nokta', 'Ölçüm noktası', nokta), ('saat', 'Kronometre', saat)) if v], baslik='Araçlar')
def etiket(id, renk=None): return f'<div class="tag3d" id="{id}"' + (f' style="--r:{renk}"' if renk else '') + '></div>'

GOREV = '<div class="grup" data-yer="gorev"><p class="soru" id="m-text" style="margin-top:2px"></p><div class="sonuc" id="m-sonuc" role="status" hidden></div></div>'
GOREV_ALT = '<div class="grup" data-yer="gorev"><button type="button" class="dg kontrol" id="btn-kontrol">Kontrol et</button><div class="gorev-alt"><span id="m-sira"></span><span class="dizi" id="m-dizi"></span><button type="button" class="dg" id="btn-sonraki">Sonraki görev</button></div></div>'
DEFTER = '<section><header><h3>Ölçüm defteri</h3><span style="display:flex;gap:6px"><button type="button" class="dg" id="btn-kaydet">Kaydet</button><button type="button" class="dg" id="btn-defter-sil" title="Defteri sil" aria-label="Defteri sil">' + ik('sil') + '</button></span></header><div id="kayitlar"></div></section>'

SABIT = '''<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="styles.css?v=20261224">
<link rel="stylesheet" href="%s">
<script defer src="analytics.js?v=20261223d"></script>
<link rel="stylesheet" href="bfy-growth.css?v=20261015-growth1">
<script type="module" src="bfy-growth.mjs?v=20261015-growth1"></script>
<link rel="stylesheet" href="bfy-lab-discovery.css?v=20261016-sim1">
<link rel="stylesheet" href="bfy-board.css?v=20261120-class1">
<script defer src="bfy-board.js?v=20261120-class1"></script>
<link rel="stylesheet" href="bfy-header.css?v=20261225m">
<script defer src="bfy-header.js?v=20261117b"></script>
<link rel="stylesheet" href="bfy-skin.css?v=20261116">
'''
def bas_iki(s, L, yayin):  # 2B sayfanın <head>'i: başlık, açıklama ve arama etiketleri kökteki sayfadan gelir
    h = re.sub(r'<style>.*?</style>', '', s[:s.index('</head>')], flags=re.S); et = []
    et += re.findall(r'<title>.*?</title>', h) + re.findall(r'<meta (?:name="(?:description|robots|twitter:[a-z]+)"|property="og:[a-z_]+")[^>]*>', h) + re.findall(r'<link rel="(?:canonical|icon|apple-touch-icon)"[^>]*>', h)
    ld = re.findall(r'<script type="application/ld\+json">.*?</script>', h, re.S)
    out = '<!DOCTYPE html>\n<html lang="tr">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">\n' + '\n'.join(et + ld) + '\n' + SABIT % CORE
    if not any('og:locale' in e for e in et): out += '<meta property="og:locale" content="tr_TR">\n'
    if L.get('klasik'): out += '<script src="bfy-lab-physics.js?v=20260926"></script>\n'
    if not yayin: out = out.replace('<meta charset="UTF-8">', '<meta charset="UTF-8">\n<base href="/">', 1); out = re.sub(r'<meta name="robots"[^>]*>', '<meta name="robots" content="noindex,nofollow">', out)
    return out

def sayfa(ad, L, yayin):
    s = (KOK / f'{ad}.html').read_text(encoding='utf8'); iki = L.get('iki')
    if iki: bas = bas_iki(s, L, yayin)
    else:
        bas = s[:s.index('</head>')]
        bas = re.sub(r'<style>.*?</style>\n?', '', bas, flags=re.S); bas = re.sub(r'<link rel="stylesheet" href="sim3d/(lab3d|panel)\.css[^>]*>\n?', '', bas); bas = re.sub(r'<base [^>]*>\n?', '', bas)
        bas = bas.replace('<script type="importmap">', f'<link rel="stylesheet" href="{CORE}">\n<script type="importmap">', 1)
        if not yayin:
            bas = bas.replace('<meta charset="UTF-8">', '<meta charset="UTF-8">\n<base href="/">', 1); bas = re.sub(r'<meta name="robots"[^>]*>', '<meta name="robots" content="noindex,nofollow">', bas)
    k = s if '<footer class="bfy-alt"' in s and 'bfy-header' in s else (KOK / 'vektor-3d.html').read_text(encoding='utf8')
    ust = k[k.index('<body'):re.search(r'<main', k).start()]; alt = k[k.index('<footer class="bfy-alt"'):k.index('</footer>') + 9]
    sss = re.search(r'<section class="(?:faq|lab-yazi sss)">.*?</section>', s, re.S); sss = '\n  <section class="lab-yazi sss"><h2>Sık sorulanlar</h2>' + ''.join(re.findall(r'<details.*?</details>', sss.group(0), re.S)).replace('<details open>', '<details>') + '</section>\n' if sss else ''
    quiz = re.search(r'<form class="bfy-quiz">.*?</form>\s*<script type="application/json" class="bfy-quiz-data">.*?</script>', s, re.S).group(0)
    gorev = re.search(r'data-bfy-mission="([^"]+)"', s)
    haftalik = f'\n    <details class="bfy-growth bfy-mission" id="haftalik-gorev" data-bfy-mission="{gorev.group(1)}"><summary>Haftanın görevi</summary><div class="bfy-mission-content"><p>Görev hazırlanıyor.</p></div></details>' if gorev else ''
    sorular = ''.join(f'''
      <li class="bfy-experiment"><h4 class="lab-h">{b}</h4><p>{m}</p><button type="button" class="kur" data-kur='{json.dumps(k, ensure_ascii=False)}'>Deneyi kur</button><details><summary>Cevap</summary><p>{c}</p></details></li>''' for b, m, k, c in L['sorular'])
    bag = ''.join(f'<li><span>{a}</span><b>{b}</b></li>' for a, b in L['bag'])
    sol = L.get('grafik', ''); orta = L.get('olc_alt', f'<div class="kayit{"" if sol else " tek"}" data-yer="olc">{sol}{DEFTER}</div>')
    out = f'''{bas}</head>
{ust}<main class="container" id="main">
  <div class="lab-bas"><div class="crumbs"><a href="index.html">Ana Sayfa</a> / <a href="simulasyonlar.html">Simülasyonlar</a> / {L["ad"]}</div>
    <h1>{L["ad"]}</h1><p>{L["giris"]}</p></div>

  <div class="a3-grid lab" id="a3-wrap" data-sekme="kesfet">
    <div class="lab-sol">
      {VERI if iki else ""}<div class="stage{" iki" if iki else ""}{" kisa" if L.get("kisa") else ""}" id="stage"{L.get("sahne_ek", "")}>
        <canvas id="{"c2d" if iki else "c3d"}" aria-label="{L["sahne"]}"></canvas>
        <div class="ov">
          {"" if iki else VERI}
          {f'<div class="kamera">{takim("kamera", "Kamera", L["kamera"])}</div>' if L.get("kamera") else ""}
          {L.get("etiketler", "")}
          <div class="aimhint" id="aimhint">{L["ipucu"]}</div>
          <div class="toast" id="toast" role="status"></div>
        </div>
{"" if iki else '        <div class="loading" id="loading"><div>Deney hazırlanıyor<div class="yuk"><i id="load-pct"></i></div></div></div>'}
      </div>
      <div class="cubuk">
        {L["cubuk"]}
        <span class="bos"></span>
        <span class="yan">{L.get("yan", "")}<button type="button" class="dg" id="btn-tam" title="Tam ekran" aria-label="Tam ekran">{ik("tam")}</button>
        <button type="button" class="dg" id="btn-bastan" title="Baştan başla" aria-label="Baştan başla">{ik("bastan")}</button></span>
      </div>
      {orta}
    </div>

    <aside class="panel" aria-label="Deney ayarları">
      <div class="sekmeler" role="tablist"><button type="button" role="tab" data-sekme="kesfet" aria-selected="true">Keşfet</button><button type="button" role="tab" data-sekme="olc" aria-selected="false">Ölç</button><button type="button" role="tab" data-sekme="gorev" aria-selected="false">Görev</button></div>
      {GOREV}{L["panel"]}{GOREV_ALT}
    </aside>
  </div>

  <section class="lab-yazi" id="deney-adimlari"><h2>Önce tahmin et, sonra dene</h2>
    <ol class="lab-soru">{sorular}
    </ol></section>

  <section class="lab-yazi"><h2>{L["konu"]}</h2><div class="lab-iki"><div>{"".join(f"<p>{p}</p>" for p in L["metin"])}</div>
    <ul class="lab-bag">{bag}</ul></div></section>
{sss}
  <section class="bfy-growth lab-yazi" id="kesfet" data-bfy-lab="{ad}"><details class="bfy-mini"><summary>Üç soruda kendini dene</summary>{quiz}</details>{haftalik}</section>

  <p class="lab-not">{L["devam"]}</p>
</main>

{alt}

<script type="module" src="{L["js"]}"></script>
</body>
</html>
'''
    hedef = KOK / (f'{ad}.html' if yayin else f'onizleme/{ad}.html'); hedef.write_text(out, encoding='utf8'); print(hedef.relative_to(KOK), len(out) // 1024, 'KB')

if __name__ == '__main__':
    from icerik import LAB
    istek = [a for a in sys.argv[1:] if not a.startswith('--')] or list(LAB)
    for a in istek: sayfa(a, LAB[a], '--yayinla' in sys.argv)
