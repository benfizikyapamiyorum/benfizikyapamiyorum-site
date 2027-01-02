#!/usr/bin/env python3
"""ucretsiz/pdf.html sayfasını üretir: ücretsiz fizik notlarının TEK sayfası (Instagram bio linki).
ucretsiz/index.html yalnızca bu sayfaya yönlendirir.
Haftalık not kartı (article.pdf-hafta#not-<s>) ve okul takvimi (section.tk#takvim-<s>) mevcut pdf.html'den
aynen alınır; bunları _haftalik/hub.py günceller, sonra bu betiği çalıştırır.
Kaynaklar: notlar/arsiv.json (haftalık notlar; _haftalik/hub.py her yayında günceller),
_haftalik/out/dosya-<s>/meta.json ve senaryo-<s>/meta.json yoksa aşağıdaki DOSYA/SENARYO sabitleri.
Üst menü ve alt bölüm araclar/ucretsiz/ust.html ve alt.html dosyalarındadır. Kullanım: python3 araclar/ucretsiz/uret.py"""
import json, os, re, html, sys

ONIZ = '--onizleme' in sys.argv  # önizleme: onizleme/ucretsiz-pdf.html yazılır, canlı sayfaya dokunulmaz

KOK = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
BURA = os.path.dirname(os.path.abspath(__file__))
HEDEF = os.path.join(KOK, 'ucretsiz', 'pdf.html')
eski = open(HEDEF, encoding='utf-8').read()
ust = open(os.path.join(BURA, 'ust.html'), encoding='utf-8').read()
alt = open(os.path.join(BURA, 'alt.html'), encoding='utf-8').read()
TKCSS = re.search(r'<style id="tk-css">.*?</style>', eski, re.S).group(0)
TKJS = re.search(r'<script id="tk-js">.*?</script>', eski, re.S).group(0)
KART = {g: re.search(r'<article class="pdf-hafta" id="not-%d">.*?</article>' % g, eski, re.S).group(0) for g in (9, 10, 11)}
TAKVIM = {g: re.search(r'<section class="tk" id="takvim-%d".*?</section>' % g, eski, re.S).group(0) for g in (9, 10, 11)}
A = json.load(open(os.path.join(KOK, 'notlar', 'arsiv.json'), encoding='utf-8'))['notlar']

RENK = {9: '#0e7490', 10: '#b45309', 11: '#7e22ce'}
ACIK = {9: '#e6f6f9', 10: '#fdf5e1', 11: '#f1ecfd'}
GUN = {9: 'Pazartesi', 10: 'Çarşamba', 11: 'Cuma'}
DOSYA = {
    9: dict(sayfa=10, konu=4, kart=24, cozumlu=11, konular=['Vektörler', 'Doğadaki temel kuvvetler', 'Konum, yol, yer değiştirme, sürat ve hız', 'Hareket türleri']),
    10: dict(sayfa=12, konu=5, kart=29, cozumlu=13, konular=['İş ve kuvvet-yer değiştirme grafiği', 'Güç ve kWh', 'Enerji biçimleri', 'Mekanik enerji ve korunumu', 'Enerji kaynakları']),
    11: dict(sayfa=13, konu=5, kart=28, cozumlu=13, konular=['Sürtünme kuvveti', 'Limit hız', 'Düzgün çembersel hareket', 'Elektriksel kuvvet', 'Elektrik alan']),
}
SENARYO = {9: [6, 7, 7, 7, 8], 10: [7, 7, 7, 7, 8], 11: [8, 8, 8, 6, 7]}
ZENGIN = {}  # sınıf → senaryo meta listesi (Senaryo Dosyası: çıktı notları + iki prova)
for g in (9, 10, 11):
    for ad, hedef in (('dosya', DOSYA), ('senaryo', SENARYO)):
        p = os.path.join(KOK, '_haftalik', 'out', f'{ad}-{g}', 'meta.json')
        if os.path.exists(p):
            m = json.load(open(p, encoding='utf-8'))
            if ad == 'dosya':
                hedef[g] = dict(sayfa=m['sayfa'], konu=m['konu'], kart=m['kart'], cozumlu=m['cozumlu'], konular=m['konular'])
            else:
                hedef[g] = [s['soru'] for s in m['senaryolar']]
# Senaryo Dosyası (çıktı notları + iki prova): _haftalik/senaryo.js, araclar/ucretsiz/senaryo-<s>.json dosyasını yazar.
# "yayinda": true olmadan canlı sayfada gösterilmez (PDF'ler önce onizleme/senaryo/ altında bekler); önizleme bayrağa bakmaz.
# Önizlemede dosyalar onizleme/senaryo/ altından verilir; yayında aynı adlarla ucretsiz/senaryo/ ve ucretsiz/ altına kopyalanır.
SEN_KOK = '/onizleme/senaryo/' if ONIZ and os.path.isdir(os.path.join(KOK, 'onizleme', 'senaryo')) else '/ucretsiz/senaryo/'
# ₺199 teklif kartı canlıda (30 Aralık 2026); kapatmak için False
TEKLIF_CANLI = True
TEKLIF = '<script defer src="/bfy-y3-teklif.js?v=2"></script>' if ONIZ or TEKLIF_CANLI else ''
SG_KOK = '/onizleme/senaryo/' if ONIZ and os.path.isdir(os.path.join(KOK, 'onizleme', 'senaryo')) else '/ucretsiz/'
for g in (9, 10, 11):
    p = os.path.join(BURA, f'senaryo-{g}.json')
    if os.path.exists(p):
        m = json.load(open(p, encoding='utf-8'))
        if ONIZ or m.get('yayinda'):
            ZENGIN[g] = m['senaryolar']
            SENARYO[g] = [s['soru'] for s in m['senaryolar']]
# Son Gece Kâğıdı (tek sayfa): _haftalik/songece.js üretir
SONGECE = {g: os.path.exists(os.path.join(KOK, SG_KOK.strip('/'), f'{g}-sinif-fizik-2-yazili-son-gece.pdf')) for g in (9, 10, 11)}
EK = {
    9: [('MEB senaryoları', 'Konu-soru dağılım tabloları, 1. ve 2. yazılı.', '/ucretsiz/9-Sinif-MEB-Senaryolari.pdf', '9 sayfa'), ('MEBİ 1. yazılı çözüm rehberi', 'MEBİ sorularının adım adım çözümleri.', '/ucretsiz/BFY-9-sinif-MEBI-cozum-rehberi.pdf', '9 sayfa'), ('Sınava hazırlık paketi', 'İki yazılı provası, çözümler ve çalışma sayfaları.', '/ucretsiz/9-sinif-fizik-sinava-hazirlik-37-sayfa.pdf', '37 sayfa'), ('Görsel notlar', 'Dönemin ilk konuları: özet, açık uçlu sorular ve çözümler.', '/ucretsiz/9-Sinif-Fizik-Notlari.pdf', '8 sayfa')],
    10: [('MEB senaryoları', 'Konu-soru dağılım tabloları, 1. ve 2. yazılı.', '/ucretsiz/10-Sinif-MEB-Senaryolari.pdf', '10 sayfa'), ('MEBİ 1. yazılı çözüm rehberi', 'MEBİ sorularının adım adım çözümleri.', '/ucretsiz/BFY-10-sinif-MEBI-cozum-rehberi.pdf', '11 sayfa'), ('Sınava hazırlık paketi', 'İki yazılı provası, çözümler ve çalışma sayfaları.', '/ucretsiz/10-sinif-fizik-sinava-hazirlik-37-sayfa.pdf', '37 sayfa'), ('Görsel notlar', 'Dönemin ilk konuları: özet, açık uçlu sorular ve çözümler.', '/ucretsiz/10-Sinif-Fizik-Notlari.pdf', '8 sayfa')],
    11: [('MEB senaryoları', 'Konu-soru dağılım tabloları, 1. ve 2. yazılı.', '/ucretsiz/11-Sinif-MEB-Senaryolari.pdf', '10 sayfa'), ('Sınava hazırlık paketi', 'İki yazılı provası, çözümler ve çalışma sayfaları.', '/ucretsiz/11-sinif-fizik-sinava-hazirlik-37-sayfa.pdf', '37 sayfa'), ('Görsel notlar', 'Dönemin ilk konuları: özet, açık uçlu sorular ve çözümler.', '/ucretsiz/11-Sinif-Fizik-Notlari.pdf', '8 sayfa')],
}
# İki Sınav (Sıfırdan + Orta), senaryo başına bir PDF. Çözümler ucretsiz/cevap.html sayfasında; o sayfa hiçbir yerden bağlanmaz,
# Instagram'da CEVAP yazanlara gönderilir. Önizlemede dosyalar onizleme/iki-sinav/ altındadır.
IS_KOK = '/onizleme/iki-sinav/' if ONIZ and os.path.isdir(os.path.join(KOK, 'onizleme', 'iki-sinav')) else '/ucretsiz/iki-sinav/'
def is_var(g, k, ne='sinavlar'):
    return os.path.exists(os.path.join(KOK, IS_KOK.strip('/'), f'{g}-sinif-{k}-senaryo-{ne}.pdf'))
MEB_ORNEK = ('MEB örnek soruları, çözümlü', 'MEB’in yeni örnek yazılı soruları adım adım çözüldü. Yanında 6 yeni sınav.', '/ucretsiz/meb/MEB-ornek-sorulari-cozumleri-ve-6-yeni-sinav.pdf', '9, 10, 11')
for g in EK:
    EK[g].insert(0, MEB_ORNEK)
e = html.escape


def iki(g, z):
    if not is_var(g, z["k"]):
        return ''
    return f'''<a class="un-iki" href="{IS_KOK}{g}-sinif-{z["k"]}-senaryo-sinavlar.pdf" download data-bfy-event="free_pdf_download" data-bfy-lab="iki_sinav_{g}_{z["k"]}"><span><b>Yeni: iki deneme sınavı</b><em>Sıfırdan (hatırlatmalı) ve Orta. Senaryo {z["k"]} dağılımıyla, {z["soru"]}’{ {6: "şar", 7: "şer", 8: "er"}[z["soru"]] } soru.</em></span><i>PDF ↓</i></a>'''


def sinif(g):
    D, notlar = DOSYA[g], sorted([a for a in A if a['sinif'] == g], key=lambda a: a['tarih'], reverse=True)
    digerleri = [a for a in notlar if '/notlar/%s.pdf' % a['slug'] not in KART[g]]
    sen = ''.join(f'<a class="un-sen" href="/ucretsiz/senaryo/{g}-sinif-fizik-2-yazili-senaryo-{k}.pdf" download data-bfy-event="free_pdf_download" data-bfy-lab="senaryo_{g}_{k}"><b>Senaryo {k}</b><span>{n} soru · 100 puan</span><i>PDF ↓</i></a>' for k, n in enumerate(SENARYO[g], 1))
    senblok = f'''<div class="un-blok"><h3>Senaryona göre çalışma soruları</h3><p>MEB, 2. yazılı için 5 senaryo yayımladı. Okulun hangisini seçtiyse o kâğıdı indir: hangi öğrenme çıktısından kaç soru varsa kâğıtta da o kadar soru var. Çözümler ve puanlama içinde.</p>
<div class="un-senler">{sen}</div><p class="un-kucuk">Senaryonu bilmiyorsan fizik öğretmenine sor. Dağılım tablosu aşağıdaki “MEB senaryoları” dosyasında.</p></div>'''
    if g in ZENGIN:
        Z = ZENGIN[g]
        dugme = ''.join(f'<a class="un-sen" href="{SEN_KOK}{z["slug"]}.pdf" data-k="{z["k"]}" role="button" aria-pressed="false"><b>Senaryo {z["k"]}</b><span>{z["soru"]} soru · 100 puan</span><i>Seç →</i></a>' for z in Z)
        panel = ''.join(f'''<div class="un-szk" data-k="{z["k"]}" hidden><p class="un-tag">YENİ · EKSTRA · {g}. SINIF SENARYO {z["k"]}</p><h4>Senaryo {z["k"]} Dosyası</h4>
<p>Bu senaryoda hangi öğrenme çıktısından kaç soru geldiği, her çıktı için kısa not ve mini örnek, kolay ısınma soruları, aynı dağılımda iki ayrı yazılı provası ve adım adım çözümleri.</p>
<ul class="un-say"><li><b>{z["cikti"]}</b> öğrenme çıktısı notu</li><li><b>2</b> yazılı provası</li><li><b>{2 * z["soru"] + z["cikti"]}</b> soru ve çözümü</li><li><b>{z["sayfa"]}</b> sayfa</li></ul>
<a class="button un-ana" href="{SEN_KOK}{z["slug"]}.pdf" download data-bfy-event="free_pdf_download" data-bfy-lab="senaryo_dosya_{g}_{z["k"]}">Senaryo {z["k"]} Dosyasını indir (PDF) ↓</a>
<a class="un-eski" href="/ucretsiz/senaryo/{g}-sinif-fizik-2-yazili-senaryo-{z["k"]}.pdf" download data-bfy-event="free_pdf_download" data-bfy-lab="senaryo_{g}_{z["k"]}">Yalnızca çalışma soruları kâğıdı ({z["soru"]} soru) ↓</a>{iki(g, z)}</div>''' for z in Z)
        sg = f'''<a class="un-sg" href="{SG_KOK}{g}-sinif-fizik-2-yazili-son-gece.pdf" download data-bfy-event="free_pdf_download" data-bfy-lab="songece_{g}"><span><b>Son Gece Kâğıdı</b><em>Bütün formüller, tablolar ve en çok puan kaçıran hatalar tek sayfada. Her senaryo için geçerli.</em></span><i>Tek sayfa · PDF ↓</i></a>''' if SONGECE[g] else ''
        senblok = f'''<div class="un-blok" data-sz><h3>Senaryonu seç, dosyanı al</h3><p>MEB, 2. yazılı için 5 senaryo yayımladı. Okulunun seçtiği senaryoya dokun: çalışma soruları kâğıdının yanında yeni Senaryo Dosyası da var. O senaryoda neyin çıkacağını gör, aynı soru dağılımında iki yazılı provası çöz.</p>
<div class="un-senler">{dugme}</div><div class="un-szp">{panel}</div>{sg}
<p class="un-kucuk">Senaryonu bilmiyorsan fizik öğretmenine sor. Dağılım tablosu aşağıdaki “MEB senaryoları” dosyasında.</p></div>'''
    satir = ''.join(f'<li><span class="un-no">#{a["no"]}</span><span class="un-ad">{e(a["baslik"])}</span><span class="un-sf">{a["sayfa"]} sayfa</span><a href="/notlar/{a["slug"]}.pdf" download data-bfy-event="free_pdf_download" data-bfy-lab="arsiv_{g}_{a["no"]}">İndir ↓</a></li>' for a in digerleri)
    ek = ''.join(f'<a class="un-ek" href="{u}" download data-bfy-event="free_pdf_download"><b>{e(b)}</b><span>{e(t)}</span><i>{s} · PDF ↓</i></a>' for b, t, u, s in EK[g])
    return f'''<section class="un-s" id="sinif-{g}" data-g="{g}" style="--rk:{RENK[g]};--ra:{ACIK[g]}" aria-labelledby="h{g}">
<h2 class="un-sh" id="h{g}"><span>{g}. sınıf</span> fizik</h2>
<article class="un-dosya"><div class="un-dimg"><img src="/ucretsiz/{g}-sinif-fizik-2-yazili-dosyasi.webp" alt="{g}. sınıf fizik 1. dönem 2. yazılı dosyası kapak görseli" width="560" height="347" loading="lazy"></div>
<div class="un-dbody"><p class="un-tag">YENİ · 1. DÖNEM 2. YAZILI</p><h3>{g}. Sınıf 2. Yazılı Dosyası</h3>
<p>Dönem boyunca işlenen ve 2. yazılıda lazım olacak her şey tek PDF’te: kısa notlar, sınavda dikkat edilecekler, şekiller, kavram kartları ve çözümlü yazılı provası.</p>
<ul class="un-say"><li><b>{D["konu"]}</b> konu özeti</li><li><b>{D["kart"]}</b> kavram kartı</li><li><b>{D["cozumlu"]}</b> çözümlü soru</li><li><b>{D["sayfa"]}</b> sayfa</li></ul>
<p class="un-konu">{" · ".join(e(k) for k in D["konular"])}</p>
<a class="button un-ana" href="/ucretsiz/{g}-sinif-fizik-2-yazili-dosyasi.pdf" download data-bfy-event="free_pdf_download" data-bfy-lab="dosya_{g}">Dosyayı indir (PDF) ↓</a><span class="un-not">Ücretsiz. Üyelik ya da e-posta gerekmez.</span></div></article>
<a class="un-sg" href="/yazilidan-kac-alirim.html?sinif={g}"><span><b>Bu yazılıdan kaç alırsın?</b><em>Senaryona göre 10 soru çöz; tahmini notunu ve önce neye çalışacağını gör. Yaklaşık 8 dakika.</em></span><i>Testi çöz →</i></a>
{senblok}
<div class="un-blok"><h3>Haftalık notlar</h3><p>Her {GUN[g]} yeni not: konu özeti, sık yapılan 5 hata, 2 çözümlü örnek, 10 soru ve çözümleri.</p>
{KART[g]}
<ul class="un-liste">{satir}</ul>
<details class="un-tk"><summary>Okul takvimi: hangi hafta hangi konu, hangi not?</summary>{TAKVIM[g]}</details></div>
<div class="un-blok"><h3>Tekrar et, sonra kendini dene</h3><div class="un-uc">
<a href="/{g}-sinif-fizik-2-yazili-kavram-kartlari.html"><b>Dokunmalı kavram kartları</b><span>Karta dokun, cevabı gör. Baktığın kartlar işaretlenir.</span><i>Sayfayı aç →</i></a>
<a href="/{g}-sinif-fizik-1-donem-2-yazili-sorulari.html"><b>Çözümlü sorular ve mini test</b><span>Soruları sayfada çöz, çözümü aç, 3 soruluk testle bitir.</span><i>Sayfayı aç →</i></a>
<a href="/prova/"><b>Türkiye geneli yazılı provası</b><span>Süreli çöz, puanını ve sıralamanı gör.</span><i>Provaya gir →</i></a></div></div>
<div class="un-blok"><h3>Diğer ücretsiz PDF’ler</h3><div class="un-ekler">{ek}</div></div>
<a class="un-devam" href="/{g}-sinif-fizik-paketi.html" data-bfy-event="ucretsiz_upsell" data-bfy-lab="yapabilirim_{g}"><span>Bütün yılın konuları, soruları ve adım adım çözümleri tek yerde isteyenler için: <b>Yapabilirim {g}</b></span><i>İncele →</i></a>
</section>'''


CSS = '''
.un-hero{padding:52px 0 22px}
.un-hero h1{font-size:clamp(2.2rem,5.4vw,3.7rem);line-height:1.06;margin:.15em 0 .28em}
.un-hero .lead{max-width:700px;color:var(--muted);font-size:1.1rem;margin:0}
.un-rozet{display:flex;flex-wrap:wrap;gap:8px;margin-top:18px;padding:0;list-style:none}
.un-rozet li{background:var(--white);border:1px solid var(--line);border-radius:999px;padding:5px 14px;font-weight:700;font-size:.88rem}
.un-sec{position:sticky;top:0;z-index:20;background:var(--paper);padding:12px 0;margin:8px 0 6px;display:flex;gap:10px;align-items:center;flex-wrap:wrap;border-bottom:1px solid var(--line)}
.un-sec span{font-weight:800;font-size:.78rem;letter-spacing:.12em;color:var(--muted);text-transform:uppercase;margin-right:4px}
.un-sec button{background:var(--white);border:1.5px solid var(--line);border-radius:999px;padding:9px 20px;font-weight:800;font-size:.98rem;min-height:44px}
.un-sec button[aria-pressed="true"]{background:var(--green);border-color:var(--green);color:#fff}
.js .un-s:not(.on){display:none}
.un-s{padding:26px 0 8px;scroll-margin-top:90px}
.un-sh{font-size:clamp(1.7rem,3.6vw,2.4rem);margin:0 0 16px}.un-sh span{color:var(--rk)}
.un-dosya{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);background:#131b45;background:linear-gradient(125deg,#141c47 0%,#27307a 55%,var(--rk) 130%);border-radius:var(--radius);overflow:hidden;color:#fff}
.un-dimg{padding:26px 0 0 26px;display:flex;align-items:flex-end}
.un-dimg img{width:100%;height:auto;border-radius:12px 12px 0 0;box-shadow:0 18px 40px rgba(0,0,0,.35)}
.un-dbody{padding:28px 30px 30px}
.un-tag{font-weight:800;font-size:.74rem;letter-spacing:.14em;margin:0 0 6px;color:var(--rk)}
.un-dbody .un-tag{color:#fcd34d}
.un-dbody h3{font-size:clamp(1.5rem,3vw,2.1rem);color:#fff;margin:0 0 10px;line-height:1.12}
.un-dbody p{color:#dfe4ff;margin:0 0 14px;font-size:1rem;line-height:1.6}
.un-say{list-style:none;padding:0;margin:0 0 12px;display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.un-say li{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.2);border-radius:12px;padding:9px 6px;text-align:center;font-size:.78rem;color:#dfe4ff;line-height:1.3}
.un-say b{display:block;font-size:1.4rem;color:#fff;line-height:1.15}
.un-dbody p.un-konu{font-size:.88rem;color:#c9d2ff}
.un-ana{background:var(--gold)!important;border-color:var(--gold)!important;color:#203d35!important;font-size:.98rem!important;min-height:54px}
.un-not{display:block;margin-top:10px;font-size:.82rem;color:#c9d2ff}
.un-blok{margin-top:34px}
.un-blok h3{font-size:1.35rem;margin:0 0 6px}
.un-blok>p{color:var(--muted);margin:0 0 14px;max-width:760px;font-size:1rem;line-height:1.6}
.un-senler{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px}
.un-sen{background:var(--white);border:1.5px solid var(--line);border-top:4px solid var(--rk);border-radius:14px;padding:14px 14px 12px;display:flex;flex-direction:column;gap:2px;transition:transform .15s,box-shadow .15s}
.un-sen:hover,.un-uc a:hover,.un-ek:hover{transform:translateY(-2px);box-shadow:0 8px 20px rgba(23,63,54,.09)}
.un-sen b{font-size:1.05rem}.un-sen span{font-size:.82rem;color:var(--muted)}.un-sen i{font-style:normal;font-weight:800;font-size:.84rem;color:var(--rk);margin-top:8px}
.un-kucuk{font-size:.86rem!important;margin-top:10px!important}
.un-sen[aria-pressed="true"]{background:var(--ra);border-color:var(--rk);box-shadow:0 8px 20px rgba(23,63,54,.09)}
.un-szp{margin-top:12px}
.un-szk{background:var(--white);border:1.5px solid var(--rk);border-radius:18px;padding:22px 24px 24px}
.un-szk h4{font-size:1.5rem;margin:2px 0 8px;line-height:1.2}
.un-szk>p{color:var(--muted);margin:0 0 12px;max-width:720px;line-height:1.6}
.un-szk .un-ana{margin-top:14px}
.un-eski{display:inline-block;margin:14px 0 0 18px;font-weight:700;font-size:.92rem;color:var(--rk);text-decoration:underline;text-underline-offset:3px}
@media(max-width:640px){.un-eski{display:block;margin:14px 0 0}}
.un-iki{display:flex;justify-content:space-between;align-items:center;gap:16px;margin-top:18px;border:1.5px solid var(--rk);background:var(--ra);border-radius:14px;padding:14px 18px;text-decoration:none;color:var(--ink)}
.un-iki span{display:flex;flex-direction:column;gap:2px}.un-iki b{font-size:1.05rem}.un-iki em{font-style:normal;font-size:.9rem;color:var(--muted);line-height:1.45}.un-iki i{font-style:normal;font-weight:800;color:var(--rk);white-space:nowrap}
.un-szk .un-say{max-width:620px;margin:0}.un-szk .un-say li{background:var(--ra);border-color:transparent;color:var(--muted)}.un-szk .un-say b{color:var(--rk)}
.un-sg{display:flex;justify-content:space-between;align-items:center;gap:16px;margin-top:12px;background:var(--ink);color:#fff;border-radius:16px;padding:16px 20px;text-decoration:none}
.un-sg span{display:flex;flex-direction:column;gap:3px}.un-sg b{font-size:1.1rem}.un-sg em{font-style:normal;font-size:.9rem;color:rgba(255,255,255,.82);line-height:1.45}
.un-sg i{font-style:normal;font-weight:800;font-size:.9rem;color:var(--gold,#f1ca75);white-space:nowrap}
@media(max-width:640px){.un-sg{flex-direction:column;align-items:flex-start}.un-szk{padding:18px 16px 20px}.un-szk h4{font-size:1.3rem}}
.un-uc,.un-ekler{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.un-uc a,.un-ek{background:var(--white);border:1px solid var(--line);border-radius:14px;padding:16px 18px;display:flex;flex-direction:column;gap:4px;transition:transform .15s,box-shadow .15s}
.un-uc b,.un-ek b{font-size:1.02rem;line-height:1.3}.un-uc span,.un-ek span{font-size:.88rem;color:var(--muted);line-height:1.5}
.un-uc i,.un-ek i{font-style:normal;font-weight:800;font-size:.84rem;color:var(--rk);margin-top:auto;padding-top:8px}
/*eski*/.un-son{display:grid;grid-template-columns:minmax(0,300px) 1fr;gap:20px;align-items:center;background:var(--ra);border:1px solid var(--line);border-radius:var(--radius);padding:16px}
.un-son img{width:100%;height:auto;border-radius:10px;border:1px solid var(--line)}
.un-son b{display:block;font-size:1.2rem;line-height:1.3;margin-bottom:4px}.un-son span{display:block;font-size:.92rem;color:var(--muted);line-height:1.55}
.un-son i{display:inline-block;font-style:normal;font-weight:800;font-size:.9rem;margin-top:12px;background:var(--green);color:#fff;border-radius:8px;padding:9px 16px}
.un-liste{list-style:none;margin:12px 0 0;padding:0;background:var(--white);border:1px solid var(--line);border-radius:14px;overflow:hidden}
.un-liste li{display:grid;grid-template-columns:44px 1fr auto auto;gap:12px;align-items:center;padding:12px 16px;border-top:1px solid var(--line);font-size:.96rem}
.un-liste li:first-child{border-top:0}
.un-no{font-weight:800;color:var(--rk)}.un-ad{font-weight:600;line-height:1.35}.un-sf{font-size:.8rem;color:var(--muted);white-space:nowrap}
.un-liste a{font-weight:800;font-size:.86rem;color:var(--rk);white-space:nowrap;padding:8px 0}
.un-tk{margin-top:12px;background:var(--white);border:1px solid var(--line);border-radius:14px;padding:0 16px}
.un-tk summary{cursor:pointer;font-weight:800;font-size:.96rem;padding:14px 0;list-style-position:inside}
.un-tk[open]{padding-bottom:16px}.un-tk .tk{margin-top:0}
.pdf-hafta{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:0;background:var(--white);border:2px solid #e9be64;border-radius:var(--radius);overflow:hidden;margin-top:14px;box-shadow:0 14px 34px rgba(233,190,100,.22)}
.pdf-hafta .ph-img{background:#f3f1ea;display:flex;align-items:center;justify-content:center;padding:14px}.pdf-hafta .ph-img img{width:100%;height:auto;border-radius:10px;box-shadow:0 8px 22px rgba(15,42,36,.16)}
.pdf-hafta .ph-body{padding:18px 22px 20px;display:flex;flex-direction:column;gap:8px}
.pdf-hafta .ph-tag{display:inline-block;align-self:flex-start;background:#e9be64;color:#1c2522;font-weight:800;font-size:.72rem;letter-spacing:.12em;border-radius:99px;padding:4px 10px}
.pdf-hafta h3{margin:0;font-size:1.25rem;line-height:1.3}.pdf-hafta p{margin:0;color:var(--muted);font-size:.96rem;line-height:1.55}
.pdf-hafta .yk-grade{font-weight:800;font-size:.78rem;letter-spacing:.12em}
.pdf-hafta .yk-meta{display:flex;flex-wrap:wrap;gap:8px}.pdf-hafta .yk-meta span{background:var(--paper);border-radius:8px;padding:2px 10px;font-size:.82rem;font-weight:700}
.pdf-hafta .ph-btns{display:flex;flex-wrap:wrap;gap:10px;margin-top:6px;align-items:center}
.ph-devam{display:flex;gap:12px;align-items:center;background:#f6f4ee;border:1px dashed #c9b27a;border-radius:14px;padding:10px 12px;margin-top:6px;text-decoration:none;color:inherit}
.ph-devam img{width:52px;height:auto;border-radius:6px;flex:0 0 auto}.ph-devam b{display:block;font-size:.98rem}.ph-devam span{font-size:.88rem;color:var(--muted)}.ph-devam em{font-style:normal;font-weight:800;color:#173a30;margin-left:auto;white-space:nowrap}
@media(max-width:860px){.pdf-hafta{grid-template-columns:1fr}.pdf-hafta .ph-img{padding:12px 12px 0}}
.un-devam{display:flex;justify-content:space-between;gap:14px;align-items:center;margin-top:30px;border:1px dashed #b9c6bb;border-radius:14px;padding:14px 18px;font-size:.94rem;color:var(--muted)}
.un-devam b{color:var(--ink)}.un-devam i{font-style:normal;font-weight:800;white-space:nowrap;color:var(--ink)}
.un-nasil{margin:44px 0 0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.un-nasil div{background:var(--white);border:1px solid var(--line);border-radius:14px;padding:18px 20px}
.un-nasil b{display:block;font-size:.74rem;letter-spacing:.14em;color:var(--muted);margin-bottom:4px}
.un-nasil h3{font-size:1.1rem;margin:0 0 4px}.un-nasil p{margin:0;font-size:.92rem;line-height:1.55}
.un-ig{margin:28px 0 64px;background:var(--green);color:#fff;border-radius:var(--radius);padding:26px 28px;display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:space-between}
.un-ig h2{margin:0;font-size:1.45rem;color:#fff}.un-ig p{margin:6px 0 0;color:#d6e5dd}
.un-ig a.button{background:var(--gold);color:#203d35;border-color:var(--gold)}
@media(max-width:860px){.un-dosya{grid-template-columns:1fr}.un-dimg{padding:20px 20px 0}.un-dbody{padding:22px 20px 24px}.un-senler{grid-template-columns:repeat(2,minmax(0,1fr))}.un-uc,.un-ekler,.un-nasil{grid-template-columns:1fr}.un-son{grid-template-columns:1fr}}
@media(max-width:520px){.un-hero{padding:34px 0 16px}.un-say{grid-template-columns:repeat(2,1fr)}.un-liste li{grid-template-columns:36px 1fr auto;row-gap:2px}.un-sf{display:none}.un-sec button{padding:9px 15px}.un-devam{flex-direction:column;align-items:flex-start}.un-ana{width:100%}}
'''

JS = '''(function(){var d=document,s=[].slice.call(d.querySelectorAll('.un-s')),b=[].slice.call(d.querySelectorAll('.un-sec button'));if(!s.length)return;d.documentElement.classList.add('js');
function sec(g,kaydir){s.forEach(function(x){x.classList.toggle('on',x.getAttribute('data-g')===g)});b.forEach(function(x){x.setAttribute('aria-pressed',x.getAttribute('data-g')===g?'true':'false')});try{localStorage.setItem('bfy-sinif',g)}catch(e){}
if(kaydir){var t=d.getElementById('sinif-'+g);if(t)t.scrollIntoView({behavior:'smooth',block:'start'})}}
var h=(location.hash.match(/sinif-(9|10|11)/)||[])[1],k=null;try{k=localStorage.getItem('bfy-sinif')}catch(e){}
sec(h||(/^(9|10|11)$/.test(k||'')?k:'9'),!!h);
b.forEach(function(x){x.addEventListener('click',function(){var g=x.getAttribute('data-g');sec(g,true);if(history.replaceState)history.replaceState(null,'','#sinif-'+g)})});
window.addEventListener('hashchange',function(){var m=location.hash.match(/sinif-(9|10|11)/);if(m)sec(m[1],true)});
[].slice.call(d.querySelectorAll('[data-sz]')).forEach(function(z){var dg=[].slice.call(z.querySelectorAll('.un-sen')),pn=[].slice.call(z.querySelectorAll('.un-szk'));
dg.forEach(function(a){a.addEventListener('click',function(ev){ev.preventDefault();var k=a.getAttribute('data-k'),hedef=null;dg.forEach(function(x){x.setAttribute('aria-pressed',x===a?'true':'false')});
pn.forEach(function(p){var ac=p.getAttribute('data-k')===k;p.hidden=!ac;if(ac)hedef=p});
if(hedef&&hedef.scrollIntoView){var r=hedef.getBoundingClientRect();if(r.bottom>window.innerHeight||r.top<0)hedef.scrollIntoView({behavior:'smooth',block:'nearest'})}
try{if(window.BFY&&window.BFY.track)window.BFY.track('senaryo_sec')}catch(e){}})})});})();'''

toplam = len(A)
sayfa = f'''<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Ücretsiz Fizik Notları ve 2. Yazılı Dosyası — 9, 10, 11. Sınıf | Ben Fizik Yapamıyorum</title>
<meta name="description" content="9, 10 ve 11. sınıf fizik için ücretsiz PDF’ler: 1. dönem 2. yazılı dosyası, MEB’in 5 senaryosuna göre çalışma soruları, haftalık notlar ve kavram kartları. Üyelik gerekmez.">
<link rel="icon" type="image/x-icon" href="/favicon.ico">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
<link rel="canonical" href="https://benfizikyapamiyorum.com/ucretsiz/pdf">
<meta name="robots" content="index, follow">
<meta property="og:type" content="website">
<meta property="og:locale" content="tr_TR">
<meta property="og:site_name" content="Ben Fizik Yapamıyorum">
<meta property="og:title" content="Ücretsiz Fizik Notları ve 2. Yazılı Dosyası — 9, 10, 11. Sınıf">
<meta property="og:description" content="2. yazılı dosyası, senaryona göre çalışma soruları ve haftalık notlar. Hepsi ücretsiz PDF.">
<meta property="og:url" content="https://benfizikyapamiyorum.com/ucretsiz/pdf">
<meta property="og:image" content="https://benfizikyapamiyorum.com/og-image.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<script defer src="/analytics.js?v=20261230y"></script>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet">
<link rel="stylesheet" href="/bfy-studio.css?v=20261224">
<link rel="stylesheet" href="/bfy-student.css?v=20261003-growth1"><link rel="stylesheet" href="/bfy-navigation.css?v=20261224"><script defer src="/bfy-home-navigation.js?v=20261004-simple1"></script>
<link rel="stylesheet" href="/bfy-header.css?v=20261225m">
<script defer src="/bfy-header.js?v=20261117b"></script>
<link rel="stylesheet" href="/bfy-skin.css?v=20261116">
<style>{CSS}</style>
{TKCSS}
<script defer src="/bfy-kanal.js?v=2"></script>
</head>
<body id="top" class="home-simple"><a class="skip-link" href="#main">İçeriğe geç</a>{ust}
<main id="main" class="container">
<section class="un-hero"><p class="eyebrow">ÜCRETSİZ FİZİK NOTLARI · MAARİF MODELİ · 2026–2027</p>
<h1>2. yazılıya kadar lazım olan her şey. <em>Hepsi ücretsiz.</em></h1>
<p class="lead">Sınıfını seç, PDF’ni indir: yazılı dosyası, okulunun senaryosuna göre çalışma soruları ve dönemin bütün haftalık notları. Üyelik ya da e-posta gerekmez.</p>
<ul class="un-rozet"><li>3 yazılı dosyası</li><li>15 senaryo çalışma kâğıdı</li>{"<li>Yeni: %d Senaryo Dosyası</li>" % (5 * len(ZENGIN)) if ZENGIN else ""}{"<li>Son Gece Kâğıtları</li>" if any(SONGECE.values()) else ""}<li>{toplam} haftalık not</li><li>Her hafta yenisi</li></ul></section>
<nav class="un-sec" aria-label="Sınıf seç"><span>Sınıfını seç</span><button type="button" data-g="9" aria-pressed="false">9. sınıf</button><button type="button" data-g="10" aria-pressed="false">10. sınıf</button><button type="button" data-g="11" aria-pressed="false">11. sınıf</button></nav>
{sinif(9)}
{sinif(10)}
{sinif(11)}
<div data-bfy-kanal style="margin:28px 0 0"></div>
<aside class="un-ig"><div><h2>Yeni notu kaçırma</h2><p>Pazartesi 9, Çarşamba 10, Cuma 11. sınıf. Her not önce Instagram’da duyurulur.</p></div><a class="button" href="https://instagram.com/benfizikyapamiyorum" target="_blank" rel="noopener noreferrer">@benfizikyapamiyorum ↗</a></aside>
</main>{alt}
{TKJS}
<script>{JS}</script>
{TEKLIF}
</body></html>'''
CCSS = '''
.cv{max-width:760px;margin:0 auto;padding:44px 0 64px}
.cv h1{font-size:clamp(2.1rem,6vw,3.2rem);line-height:1.06;margin:0 0 .3em;text-wrap:balance}.cv .lead{color:var(--muted);font-size:1.08rem;line-height:1.6;margin:0 0 28px}
.cv h2{font-size:1.02rem;margin:22px 0 10px}
.cv-s,.cv-k{display:grid;gap:10px;grid-template-columns:repeat(3,minmax(0,1fr))}.cv-k{grid-template-columns:repeat(5,minmax(0,1fr))}
.cv button{background:var(--white);border:1.5px solid var(--line);border-radius:14px;min-height:56px;font:inherit;font-weight:800;font-size:1.05rem;color:var(--ink);cursor:pointer}
.cv button[aria-pressed="true"]{background:var(--green);border-color:var(--green);color:#fff}
.cv-d{margin-top:24px;background:var(--white);border:1.5px solid var(--line);border-radius:18px;padding:22px 24px 24px}.cv-d h3{font-size:1.4rem;margin:0 0 6px}.cv-d p{color:var(--muted);margin:0 0 16px;line-height:1.6}
#cv-ip{margin:14px 0 20px}.cv-i{display:grid;grid-template-columns:1fr 1fr;gap:10px}.cv-i .button{display:grid;place-content:center;justify-items:center;text-align:center;width:100%;min-height:84px;padding:12px 8px;border-radius:14px;line-height:1.25;gap:3px}.cv-i .button b{font-size:1.1rem}.cv-i .button span{font-size:.86rem;font-weight:600}.cv-i .cv-c{background:var(--gold);border-color:var(--gold);color:#203d35}.cv-i .cv-c:hover{color:#203d35}
.cv-v{margin-top:20px;border-top:1px solid var(--line);padding-top:16px;display:grid;grid-template-columns:1fr 1fr;gap:10px}.cv-v b{grid-column:1/-1;font-size:1rem}.cv-v a{display:grid;place-items:center;text-align:center;min-height:50px;padding:6px 10px;border:1.5px solid var(--line);border-radius:12px;font-weight:700;font-size:.95rem;color:var(--ink);text-decoration:none}
.cv-y{margin-top:16px;background:var(--green);color:#fff;border-radius:18px;padding:18px 22px;display:flex;justify-content:space-between;align-items:center;gap:16px}.cv-y b{display:block;font-size:1.08rem;color:#fff}.cv-y span{font-size:.92rem;color:#d6e5dd}.cv-y a{flex:none;background:var(--gold);color:#203d35;font-weight:800;border-radius:10px;padding:13px 18px;text-decoration:none}
.cv-n{margin-top:26px;border-top:1px solid var(--line);padding-top:20px;color:var(--muted);line-height:1.6}.cv-n a{font-weight:800;color:var(--ink);text-decoration:underline;text-underline-offset:3px}
@media(max-width:520px){.cv{padding:30px 0 48px}.cv-k{gap:7px}}
'''
CJS = '''(function(){var d=document,g=null,k=null,q=new URLSearchParams(location.search);
function ciz(){[].forEach.call(d.querySelectorAll('.cv-s button'),function(b){b.setAttribute('aria-pressed',b.value===g?'true':'false')});[].forEach.call(d.querySelectorAll('.cv-k button'),function(b){b.setAttribute('aria-pressed',b.value===k?'true':'false')});
[].forEach.call(d.querySelectorAll('.cv-d'),function(p){p.hidden=p.getAttribute('data-p')!==g+'-'+k});d.getElementById('cv-ip').hidden=!!(g&&k)}
function kay(){var p=g&&k&&d.querySelector('.cv-d:not([hidden])');if(!p)return;var r=p.querySelector('.cv-i').getBoundingClientRect();if(r.bottom>innerHeight-12)scrollBy({top:r.bottom-innerHeight+28,behavior:'smooth'})}
[].forEach.call(d.querySelectorAll('.cv-s button'),function(b){b.addEventListener('click',function(){g=b.value;ciz();kay()})});[].forEach.call(d.querySelectorAll('.cv-k button'),function(b){b.addEventListener('click',function(){k=b.value;ciz();kay()})});
if(/^(9|10|11)$/.test(q.get('sinif')||''))g=q.get('sinif');if(/^[1-5]$/.test(q.get('senaryo')||''))k=q.get('senaryo');ciz()})();'''
YT = {9: ('1YBpWvWUC0c', 'Vzau9nOeflA'), 10: ('wgU612I54n4', '2Siu1I4Qbs0'), 11: ('hpy-1KuClns', 'UuFEonOauV0')}  # 2. yazılı: sıfırdan anlatım, sınav öncesi tekrar
def cevap():
    kart = ''.join(f'''<div class="cv-d" data-p="{g}-{k}" hidden><h3>{g}. sınıf, {k}. senaryo</h3><p>İki sınav var: Sıfırdan ve Orta. Önce kendin çöz, sonra çözümlerden puanını ver.</p><div class="cv-i"><a class="button" href="{IS_KOK}{g}-sinif-{k}-senaryo-sinavlar.pdf" download data-bfy-event="free_pdf_download" data-bfy-lab="iki_sinav_{g}_{k}"><b>Soruları<br>indir ↓</b><span>PDF, iki sınav</span></a><a class="button cv-c" href="{IS_KOK}{g}-sinif-{k}-senaryo-cozumler.pdf" download data-bfy-event="free_pdf_download" data-bfy-lab="cevap_{g}_{k}"><b>Çözümleri<br>indir ↓</b><span>PDF, puanlı</span></a></div><div class="cv-v"><b>Takıldın mı? {g}. sınıf 2. yazılı videoları</b><a href="https://www.youtube.com/watch?v={YT[g][0]}" target="_blank" rel="noopener" data-bfy-event="youtube_video" data-bfy-lab="sifirdan_{g}">Sıfırdan anlatım ↗</a><a href="https://www.youtube.com/watch?v={YT[g][1]}" target="_blank" rel="noopener" data-bfy-event="youtube_video" data-bfy-lab="tekrar_{g}">Sınav öncesi tekrar ↗</a></div></div>''' for g in (9, 10, 11) for k in range(1, 6) if is_var(g, k, 'cozumler'))
    govde = f'''<main id="main" class="container"><div class="cv"><h1>Sınavını indir, çöz, puanını gör.</h1><p class="lead">Sınıfını ve senaryonu seç. Sorular da çözümler de burada, ücretsiz.</p>
<h2>Sınıfın</h2><div class="cv-s">{"".join(f'<button type="button" value="{g}" aria-pressed="false">{g}. sınıf</button>' for g in (9, 10, 11))}</div>
<h2>Senaryon</h2><div class="cv-k">{"".join(f'<button type="button" value="{k}" aria-pressed="false" aria-label="{k}. senaryo">{k}</button>' for k in range(1, 6))}</div>
{kart}<p class="un-kucuk" id="cv-ip">Senaryonu bilmiyorsan fizik öğretmenine sor: “2. yazılıda hangi senaryo?”</p>
<div class="cv-y"><div><b>YouTube kanalına abone ol</b><span>Konu anlatımları ve yazılı tekrarları orada.</span></div><a href="https://www.youtube.com/@Benfizikyapamiyorum?sub_confirmation=1" target="_blank" rel="noopener" data-bfy-event="youtube_abone" data-bfy-lab="cevap">Abone ol ↗</a></div>
<p class="cv-n">Aynı yerde hep takılıyorsan konuyu baştan kur: <a href="/yapabilirim/" data-bfy-event="ucretsiz_upsell" data-bfy-lab="cevap_kitap">Yapabilirim kitabını incele, ilk sorusunu ücretsiz dene</a>.</p></div></main>'''
    c = re.sub(r'<main id="main".*?</main>', lambda m: govde, sayfa, flags=re.S)
    c = re.sub(r'<title>.*?</title>', '<title>Deneme sınavları ve çözümleri | Ben Fizik Yapamıyorum</title>', c)
    c = re.sub(r'<meta name="description".*?>\n', '', c)
    c = re.sub(r'<link rel="canonical".*?>\n', '', c)
    c = re.sub(r'<meta (property="og:|name="twitter:).*?>\n', '', c)
    c = re.sub(r'<meta name="robots".*?>', '<meta name="robots" content="noindex,nofollow">', c)
    return c.replace(TKCSS, '').replace(TKJS, '').replace(f'<script>{JS}</script>', f'<script>{CJS}</script>').replace(f'<style>{CSS}</style>', f'<style>{CCSS}</style>').replace(TEKLIF, '')
if any(is_var(g, 1, 'cozumler') for g in (9, 10, 11)):
    open(os.path.join(KOK, 'onizleme/ucretsiz-cevap.html' if ONIZ else 'ucretsiz/cevap.html'), 'w', encoding='utf-8').write(cevap())
if ONIZ:
    sayfa = sayfa.replace('<link rel="canonical" href="https://benfizikyapamiyorum.com/ucretsiz/pdf">\n', '').replace('<meta name="robots" content="index, follow">', '<meta name="robots" content="noindex,nofollow">')
    open(os.path.join(KOK, 'onizleme', 'ucretsiz-pdf.html'), 'w', encoding='utf-8').write(sayfa)
    print('yazıldı: onizleme/ucretsiz-pdf.html · zengin sınıflar:', sorted(ZENGIN))
    sys.exit(0)
open(HEDEF, 'w', encoding='utf-8').write(sayfa)
yon = '''<!DOCTYPE html>
<html lang="tr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Ücretsiz Fizik Notları | Ben Fizik Yapamıyorum</title>
<link rel="canonical" href="https://benfizikyapamiyorum.com/ucretsiz/pdf">
<meta name="robots" content="noindex, follow">
<script>location.replace('/ucretsiz/pdf' + location.search + location.hash)</script>
<meta http-equiv="refresh" content="0; url=/ucretsiz/pdf">
</head><body><p><a href="/ucretsiz/pdf">Ücretsiz fizik notları sayfasına git →</a></p></body></html>'''
open(os.path.join(KOK, 'ucretsiz', 'index.html'), 'w', encoding='utf-8').write(yon)
print('ucretsiz/pdf.html yazıldı:', len(sayfa), 'bayt,', toplam, 'not; ucretsiz/index.html yönlendirme')
