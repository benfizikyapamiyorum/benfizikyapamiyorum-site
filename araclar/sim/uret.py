#!/usr/bin/env python3
"""3B simülasyon sayfaları. python3 araclar/sim/uret.py [ad ...] [--yayinla]
Varsayılan: onizleme/<ad>.html. --yayinla: kökteki <ad>.html. Baş, üst menü, alt bilgi ve üç soruluk sınav kökteki sayfadan alınır."""
import re, sys, html, json, importlib
from pathlib import Path
KOK = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(Path(__file__).parent))
CORE = 'sim3d/panel.css?v=2'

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

def sayfa(ad, L, yayin):
    s = (KOK / f'{ad}.html').read_text(encoding='utf8')
    bas = s[:s.index('</head>')]
    bas = re.sub(r'<style>.*?</style>\n?', '', bas, flags=re.S); bas = re.sub(r'<link rel="stylesheet" href="sim3d/(lab3d|panel)\.css[^>]*>\n?', '', bas); bas = re.sub(r'<base [^>]*>\n?', '', bas)
    bas = bas.replace('<script type="importmap">', f'<link rel="stylesheet" href="{CORE}">\n<script type="importmap">', 1)
    if not yayin:
        bas = bas.replace('<meta charset="UTF-8">', '<meta charset="UTF-8">\n<base href="/">', 1); bas = re.sub(r'<meta name="robots"[^>]*>', '<meta name="robots" content="noindex,nofollow">', bas)
    ust = s[s.index('<body'):re.search(r'<main', s).start()]; alt = s[s.index('<footer class="bfy-alt"'):s.index('</footer>') + 9]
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
      <div class="stage" id="stage"{L.get("sahne_ek", "")}>
        <canvas id="c3d" aria-label="{L["sahne"]}"></canvas>
        <div class="ov">
          <dl class="veri" id="veri" hidden></dl>
          <div class="kamera">{takim("kamera", "Kamera", L["kamera"])}</div>
          {L["etiketler"]}
          <div class="aimhint" id="aimhint">{L["ipucu"]}</div>
          <div class="toast" id="toast" role="status"></div>
        </div>
        <div class="loading" id="loading"><div>Deney hazırlanıyor<div class="yuk"><i id="load-pct"></i></div></div></div>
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
