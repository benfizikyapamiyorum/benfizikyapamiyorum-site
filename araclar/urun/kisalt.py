#!/usr/bin/env python3
"""Yapabilirim ürün sayfasını kısa düzene çevirir (önizleme).
Kaynak: kökteki ürün sayfası. Metin, fiyat ve Shopier bağlantıları kaynaktan aynen alınır; yalnızca sıra ve sunum değişir.
9, 10, 11 ve tyt 24 Aralık 2026'da yayınlandı: bu sayfalar artık kökte doğrudan düzenlenir, betik onlarda yeniden çalışmaz
(eski düzeni arar). Betik, aynı düzenin yks2027 ürün sayfalarına uygulanması için duruyor: AYAR'a yeni kayıt ekle.
--yayin: önizleme yerine kaynağın üstüne yazar.
Kullanım: python3 araclar/urun/kisalt.py 9   ->  onizleme/yapabilirim-9.html   (9, 10, 11, tyt, yks-tyt, yks-ayt)
"""
import json, re, sys
from pathlib import Path
KOK = Path(__file__).resolve().parents[2]
SINIF = sys.argv[1] if len(sys.argv) > 1 else '9'

# Görsel ölçüleri: telefon ekranı, A4 sayfa, tablet
T, K, L = (780, 1688), (909, 1196), (1600, 1112)
VERI = 'Gerçek verilerle kurulmuş tablolu ve grafikli sorular.'
NEDEN = 'Yanlış şıkkın hangi hatadan geldiğini hemen görürsün.'
FOY = 'En sık yaptığın 3 hataya göre sana özel çalışma kâğıdı.'
KALEM = 'Sorunun üstüne çiz, şekle not düş; yazdıkların kalır.'
YAZDIR = 'Konuyu ve soru sayısını seç, adına özel A4 kitapçık hazır.'
SSS = ['Satın aldıktan', 'Kaç cihazda', 'İnternet gerekiyor', 'Almadan önce', 'Beğenmezsem']

def sinif_galeri(n, set_ad, set_alt, kart=False):
    g = f'img/fizik{n}/'
    return [(g + 'ana.webp', *T, 'Ana ekran: konular ve ilerleme', f'Yapabilirim {n} ana ekranı')] + (
        [(g + 'kartlar.webp', *T, 'Kavram kartları', 'Kavram kartları ekranı')] if kart else []) + [
        (g + 'set.webp', *T, set_ad, set_alt),
        (g + 'neden.webp', *T, 'Yanlışın nedeni', 'Seçilen şıkkın neden yanlış olduğunu gösteren ekran'),
        (g + 'tablet.webp', *L, 'Tablette kalemle çalışma', 'Tablette kalemle not alınmış soru'),
        (g + 'pdf-kapak.webp', *K, 'Yazdırılabilir konu notu', 'A4 konu notu sayfası'),
        (g + 'pdf-set.webp', *K, 'Yazdırılabilir sorular', 'A4 soru sayfası')]

# "duzelt": (eski, yeni) metin düzeltmeleri. Sayılar kitabın verisinden sayılır: BFY_BANK içindeki sorular + setler[].sorular.
AYAR = {
 '9': {
  'kaynak': '9-sinif-fizik-paketi.html',
  'duzelt': [],
  'galeri': sinif_galeri(9, 'Tablolu, yeni nesil soru', 'Ölçüm tablosu olan bağlam sorusu', kart=True),
  'ozet': [VERI, 'Kavram kartları ve mini oyunlarla terimler akılda kalır.', NEDEN, FOY, KALEM, YAZDIR], 'sss': SSS},
 '10': {
  'kaynak': '10-sinif-fizik-paketi.html',
  'duzelt': [],
  'galeri': sinif_galeri(10, 'Şekilli, yeni nesil soru', 'Snowboard pistinde mekanik enerji sorusu'),
  'ozet': [VERI, NEDEN, FOY, KALEM, YAZDIR], 'sss': SSS},
 '11': {
  'kaynak': '11-sinif-fizik-paketi.html',
  'duzelt': [],
  'galeri': sinif_galeri(11, 'Tablolu, yeni nesil soru', "Batlamyus'un kırılma tablosuna dayanan soru")[1:],  # ana.webp eski: 9 ve 10 için "yakında" yazıyor
  'ozet': [VERI, NEDEN, FOY, KALEM, YAZDIR], 'sss': SSS},
 'tyt': {
  'kaynak': 'tyt-fizik-paketi.html',
  'duzelt': [],
  'galeri': [
   ('img/tyt/konular.webp', *T, 'Ana ekran: konular', 'Yapabilirim TYT ana ekranı'),
   ('img/tyt/deneme.webp', *T, 'Süreli TYT denemesi', 'Süre sayaçlı deneme sorusu'),
   ('img/tyt/sonuc.webp', *T, 'Net ve net grafiği', 'Deneme sonucu ve net grafiği'),
   ('img/tyt/cozumlu.webp', *T, 'Adım adım çözüm', 'Çözümlü örnek ekranı'),
   ('img/tyt/tablet.webp', 1600, 1113, 'Tablette çalışma', 'Tablette açık bir TYT sorusu'),
   ('img/tyt/pdf-deneme.webp', 909, 1202, 'Yazdırılabilir deneme', 'A4 deneme kitapçığının ilk sayfası')],
  'ozet': ['Netin, süren ve net grafiğin deneme biter bitmez hazır.',
           'Çıkmış TYT sorularının mantığıyla yazılmış, yıl etiketli 171 soru.',
           NEDEN, 'Süre kutusu, optik şerit ve cevap anahtarıyla A4 kitapçık.'],
  'sss': ['Hangi konular', 'Denemeler gerçek'] + SSS},
}

def yks_galeri(d, tur):
    g = f'img/{d}/'
    return [
     (g + 'konular.webp', *T, 'Ana ekran: rota ve konular', f'Yapabilirim {tur} 2027 ana ekranı'),
     (g + 'deneme.webp', *T, f'Süreli {tur} denemesi', 'Süre sayaçlı deneme sorusu'),
     (g + 'sonuc.webp', *T, 'Net ve net grafiği', 'Deneme sonucu ve net grafiği'),
     (g + 'cikmis.webp', *T, 'ÖSYM nasıl sordu?', f'Bir konudan 2018–2026 {tur} sorularının yıl yıl dökümü'),
     (g + 'sim.webp', *T, 'Simülasyon', 'Konu içindeki simülasyon'),
     (g + 'cozumlu.webp', *T, 'Yanlışın nedeni ve çözüm', 'Çözümlü örnekte yanlış şıkkın nedeni'),
     (g + 'pdf-deneme.webp', 909, 1202, 'Yazdırılabilir deneme', 'A4 deneme kitapçığı sayfası')]

NET = 'Netin, süren ve net grafiğin deneme biter bitmez hazır.'
OSYM = 'Her konunun 2018–2026 dökümü ve bu yılki önceliği.'
KAGIT = 'Süre kutusu, optik şerit ve cevap anahtarıyla A4 kitapçık.'
PAKET_YAZI = ("TYT'nin 29 konusu ve 40 denemesi, AYT'nin 24 konusu ve 15 denemesi", "TYT'nin 29 konusu ve 47 denemesi, AYT'nin 24 konusu ve 18 denemesi")
# Kitaptaki sayılar (23 Aralık 2026). TYT 2027: 884 konu + 47 deneme (329) + 6 tarama (84) = 1297.
# AYT 2027: 735 konu + 18 deneme (252) + 5 tarama (70) = 1057.
AYAR['yks-tyt'] = {
  'kaynak': 'yks2027-tyt-fizik.html',
  'duzelt': [PAKET_YAZI, ('1234', '1297'), ('870 konu sorusu', '884 konu sorusu'), ('40 TYT denemesi', '47 TYT denemesi'), ('40 deneme', '47 deneme'),
             ('Her konuda 30 soru: kolay', 'Her konuda en az 30 soru: kolay'), ('kartlar ve 30 soru', 'kartlar ve en az 30 soru'), ('197 çıkmış', '221 çıkmış'),
             ('<b>29</b><span>simülasyon: her konuda bir oynanan deney', '<b>48</b><span>simülasyon: her konuda oynanan deney'),
             ('her konuda bir oynanan deney', 'her konuda oynanan deney'), ('29 simülasyon, her konuda bir tane', '48 simülasyon, 29 konunun hepsinde'), ('29 simülasyon', '48 simülasyon'),
             ('Her konunun içinde bir simülasyon var', 'Her konunun içinde simülasyon var'), ('52 deneme ve tarama', '53 deneme ve tarama'),
             ('YD01, YD02 denemeleri ve', 'YD01, YD02, YO1 denemeleri ve')],
  'galeri': yks_galeri('tyt27', 'TYT'),
  'ozet': [NET, '48 simülasyon: değeri değiştir, olanı canlı izle.', OSYM, NEDEN, KAGIT],
  'sss': ['Kimler için', 'AYT konuları', 'Satın aldıktan', 'Kaç cihazda', 'Almadan önce', 'Beğenmezsem']}
AYAR['yks-ayt'] = {
  'kaynak': 'yks2027-ayt-fizik.html',
  'duzelt': [PAKET_YAZI, ('1000 soru', '1057 soru'), ('<b>1000</b>', '<b>1057</b>'), ('720 konu sorusu', '735 konu sorusu'), ('15 AYT denemesi', '18 AYT denemesi'), ('15 deneme', '18 deneme'),
             ('Her konuda 30 soru: kolay', 'Her konuda en az 30 soru: kolay'), ('kartlar ve 30 soru', 'kartlar ve en az 30 soru'), ('232 çıkmış', '269 çıkmış'), ('AD01 denemesi ile', 'AD01 ve AO1 denemeleri ile')],
  'galeri': yks_galeri('ayt', 'AYT'),
  'ozet': [NET, '43 simülasyon: değeri değiştir, olanı canlı izle.', '140 kartla en yaygın yanılgıları tanı.', OSYM, NEDEN, KAGIT],
  'sss': ['Kimler için', "TYT ve AYT'yi birlikte", 'Satın aldıktan', 'Kaç cihazda', 'Almadan önce', 'Beğenmezsem']}

A = AYAR[SINIF]
s = (KOK / A['kaynak']).read_text(encoding='utf-8')
for a, b in A['duzelt']:
    assert a in s, a
    s = s.replace(a, b)

if SINIF.startswith('yks-'):
    # Teslimat anlatımı diğer kitaplarla aynı olsun (8 haneli kod e-postayla gelir; lisans-al/ artık kod/ sayfasına yönlenir)
    ornek = (KOK / 'tyt-fizik-paketi.html').read_text(encoding='utf-8')
    for kalip in (r'<div class="teslim" id="teslimat">.*?</div>\s*</div>', r'<details><summary>Satın aldıktan sonra ne olur\?</summary>.*?</details>', r'<p class="pf-owned">.*?</p>'):
        yeni_p = re.search(kalip, ornek, re.S).group(0)
        s, n = re.subn(kalip, lambda _: yeni_p, s, flags=re.S)
        assert n == 1, kalip

bas = s.index('<section class="container hero11">')
son = s.index('</main>')
govde = s[bas:son]

def kes(baslangic, bitis='\n</section>'):
    """Gövdeden bir parçayı alır ve çıkarır."""
    global govde
    i = govde.index(baslangic); j = govde.index(bitis, i) + len(bitis)
    p = govde[i:j]; govde = govde[:i] + govde[j:]
    return p

rehber = kes('<aside class="dg-product-link"', '</aside>')
hero = kes('<section class="container hero11">')
serit = kes('<section class="container">\n  <div class="serit">')
icinde = kes('<section class="container section" style="padding-bottom:16px">')
ozellik = kes('<section class="container section" style="padding-bottom:40px">')
icerik = kes('<section class="container section" style="padding-top:40px">')
veli = kes('<section class="container section" id="veliler"')
paket = kes('<section class="container section" id="sinif-paketi"') if 'id="sinif-paketi"' in govde else ''
fiyat = kes('<section class="container section" id="fiyat"')
hoca = kes('<section class="container section" style="padding-top:24px">\n  <div class="hoca">')
sss = kes('<section class="container section" style="padding-top:24px">')
yorum = kes(re.search(r'<div class="[^"]*" data-bfy-yorumlar', govde).group(0), '</div>')
assert not govde.strip(), govde[:200]

# --- Galeri
galeri = '<section class="container section k-bolum" id="icinden" aria-labelledby="icinden-b">\n  <div class="k-bas"><h2 id="icinden-b">Kitabın içinden</h2><p>Gerçek ekran görüntüleri. Yana kaydır.</p></div>\n  <div class="k-galeri" tabindex="0" role="group" aria-label="Kitaptan ekran görüntüleri">\n' + ''.join(
    f'    <figure><img src="{u}" alt="{alt}" width="{w}" height="{h}" loading="lazy"><figcaption>{ad}</figcaption></figure>\n' for u, w, h, ad, alt in A['galeri']) + '  </div>\n</section>'

# --- Özellikler: başlık + tek cümle; ayrıntı dokununca
parcalar = re.findall(r'<article class="ozellik"( id="[^"]*")?>\s*<div>\s*<span class="eyebrow">(.*?)</span>\s*<h2>(.*?)</h2>(.*?)</div>\s*(<div class="gorsel.*?</div>)\s*</article>', ozellik, re.S)
assert len(parcalar) == len(A['ozet']) == ozellik.count('<article')
oz = ''
for (kimlik, _, h, ic, gorsel), ozet in zip(parcalar, A['ozet']):
    h = re.sub(r'</?em[^>]*>', '', h)
    oz += f'    <details class="k-oz"{kimlik}><summary><h3>{h}</h3><span>{ozet}</span></summary><div class="k-ic"><div>{ic.strip()}</div>{gorsel}</div></details>\n'
liste = re.search(r'<ul class="icinde">.*?</ul>', icinde, re.S).group(0)
adet = liste.count('<li>')
tanitim = re.search(r'</h2><p>(.*?)</p></div>', icinde, re.S).group(1)
ozellikler = f'''<section class="container section k-bolum" id="ozellikler">
  <div class="k-bas"><h2>Bir kitaptan fazlası</h2><p>{tanitim}</p></div>
  <div class="k-liste">
{oz}    <details class="k-oz"><summary><h3>Kitaptaki her şey</h3><span>{adet} başlıkta tam liste.</span></summary><div class="k-ic k-tek">{liste}</div></details>
  </div>
</section>'''

# --- Konular
uniteler = re.findall(r'<div class="unite"><h3>(.*?)</h3>(<ol>.*?</ol>)</div>', icerik, re.S)
ic_h = re.sub(r'</?em>', '', re.search(r'<h2>(.*?)</h2>', icerik).group(1)).rstrip('.')
ic_p = (re.search(r'</h2><p>(.*?)</p>', icerik) or [0, ''])[1]
konular = f'<section class="container section k-bolum" id="konular">\n  <div class="k-bas"><h2>{ic_h}</h2>{ic_p and "<p>" + ic_p + "</p>"}</div>\n  <div class="k-liste k-iki">\n' + ''.join(
    f'    <details class="k-oz"><summary><h3>{h}</h3><span>{ol.count("<li>")} konu</span></summary><div class="k-ic k-tek">{ol}</div></details>\n' for h, ol in uniteler) + '  </div>\n</section>'

# --- Veliler
v = re.findall(r'<li><b>(.*?)</b>(.*?)</li>', veli, re.S); assert len(v) == veli.count('<li>')
veliler = '<section class="container section k-bolum" id="veliler">\n  <div class="k-bas"><h2>Veliler için</h2><p>Ödemeden önce bilmek istedikleriniz.</p></div>\n  <div class="k-liste k-iki">\n' + ''.join(
    f'    <details class="k-oz k-sade"><summary><h3>{b}</h3></summary><div class="k-ic k-tek"><p>{t}</p></div></details>\n' for b, t in v) + '  </div>\n</section>'

# --- Fiyat: kartlar kısa, "Neler var?" dokununca
fiyat = re.sub(r'(<ul>.*?</ul>)', r'<details class="k-neler"><summary>Neler var?</summary>\1</details>', fiyat, flags=re.S)
fiyat = fiyat.replace('class="container section" id="fiyat" style="padding-top:24px"', 'class="container section k-bolum" id="fiyat"').replace('<span class="eyebrow">FİYAT</span>', '').replace('class="baslik-orta"', 'class="k-bas"')
fiyat = re.sub(r'<h2>.*?</h2>', '<h2>Lisans ve paket</h2>' if SINIF.startswith('yks-') else '<h2>Lisansları karşılaştır</h2>', fiyat, count=1)
# TYT + AYT paketi (yks2027 sayfaları) lisans kartının yanına ikinci kart olarak geçer
m = re.search(r'\n  <div class="paket">.*?(?=\n  <div class="teslim")', fiyat, re.S)
if m:
    fiyat = fiyat.replace(m.group(0), '')
    fiyat = re.sub(r'(<div class="fiyatlar")[^>]*>', r'\1>', fiyat)
    fiyat = fiyat.replace('\n  <div class="teslim"', '\n  @@<div class="teslim"', 1)
    k = fiyat.rindex('</div>', 0, fiyat.index('@@'))
    fiyat = (fiyat[:k] + m.group(0).strip() + '\n  ' + fiyat[k:]).replace('@@', '')
paket = paket.replace('style="padding-top:8px"', '').replace('container section"', 'container section k-bolum"')

# --- Sık sorulanlar: ilk 5 açıkta, kalanı tek düğmenin arkasında
d = re.findall(r'<details>.*?</details>', sss, re.S)
son_btn = re.search(r'<div class="btns".*?</div>', sss, re.S).group(0)
one = A['sss']
ilk = [x for k in one for x in d if '<summary>' + k in x]; assert len(ilk) == len(one)
kalan = [x for x in d if x not in ilk]
sorular = f'''<section class="container section k-bolum" id="sorular">
  <div class="k-bas"><h2>Sık sorulanlar</h2></div>
  <div class="sss">{"".join(ilk)}
    <details class="k-diger"><summary>Diğer {len(kalan)} soru</summary><div>{"".join(kalan)}</div></details>
  </div>
</section>'''
hoca = hoca.replace('container section" style="padding-top:24px"', 'container section k-bolum" id="hazirlayan"').replace('</section>', f'  {son_btn}\n</section>')

CSS = '''<style>
/* Kısa düzen */
.p11 .k-bolum{padding-block:44px 0}
.p11 .k-bas{max-width:680px;margin:0 0 20px}
.p11 .k-bas h2{font-size:clamp(25px,2.8vw,36px);line-height:1.15;letter-spacing:-.8px}
.p11 .k-bas p{margin-top:8px;font-size:15.5px;line-height:1.6;color:var(--muted)}
.p11 .k-galeri{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x proximity;padding:4px 4px 16px;margin:0 -4px;-webkit-overflow-scrolling:touch;scrollbar-width:thin;scrollbar-color:#b9c8b4 transparent}
.p11 .k-galeri figure{margin:0;flex:none;scroll-snap-align:start;display:flex;flex-direction:column}
.p11 .k-galeri img{display:block;height:460px;width:auto;border-radius:18px;border:1px solid var(--line);background:#fff}
.p11 .k-galeri figcaption{margin-top:10px;font-size:13.5px;font-weight:650;color:#3d5848}
.p11 .k-galeri:focus-visible{outline:3px solid #ae7a25;outline-offset:4px;border-radius:12px}
.p11 .k-liste{display:grid;gap:10px}
.p11 .k-oz{background:var(--white);border:1px solid var(--line);border-radius:16px;scroll-margin-top:110px}
.p11 .k-oz[open]{border-color:#b9c8b4}
.p11 .k-oz summary{cursor:pointer;list-style:none;position:relative;padding:16px 52px 16px 18px;border-radius:16px}
.p11 .k-oz summary::-webkit-details-marker,.p11 .k-neler summary::-webkit-details-marker{display:none}
.p11 .k-oz summary::after{content:'+';position:absolute;right:18px;top:50%;transform:translateY(-52%);font-size:25px;font-weight:400;line-height:1;color:var(--green)}
.p11 .k-oz[open] summary::after,.p11 .sss .k-diger[open]>summary::after{content:'−'}
.p11 .k-oz summary:focus-visible,.p11 .k-neler summary:focus-visible{outline:3px solid #ae7a25;outline-offset:2px}
.p11 .k-oz h3{font-size:17px;line-height:1.35;letter-spacing:-.2px;margin:0}
.p11 .k-oz summary span{display:block;margin-top:3px;font-size:14px;line-height:1.5;color:var(--muted)}
.p11 .k-ic{display:grid;grid-template-columns:1.15fr .85fr;gap:32px;align-items:center;padding:4px 18px 22px}
.p11 .k-ic.k-tek{display:block;padding-bottom:18px}
.p11 .k-ic p{font-size:15px;line-height:1.65;color:var(--muted);margin:0}
.p11 .k-ic a{text-decoration:underline;text-underline-offset:3px;font-weight:700}
.p11 .k-ic>div>ul{margin:14px 0 0;padding:0;list-style:none}
.p11 .k-ic>div>ul li{padding-left:24px;position:relative;margin:7px 0;font-size:14.5px;line-height:1.5;color:var(--ink)}
.p11 .k-ic>div>ul li::before{content:'✓';position:absolute;left:2px;color:var(--green);font-weight:800}
.p11 .k-ic ol{margin:0;padding-left:20px;font-size:15px;line-height:1.75;color:var(--muted)}
.p11 .k-ic .gorsel img{width:auto;max-width:100%;max-height:420px}
.p11 .fiyat{padding:24px}
.p11 .fiyat h3{font-size:22px;line-height:1.25}
.p11 .fiyat .tutar{font-size:38px;margin-top:10px}
.p11 .fiyat .alt{margin-bottom:14px}
.p11 .fiyat[data-pf-license] .b{margin-bottom:12px}
.p11 .fiyat .b-cizgi[style]{margin-top:0!important;margin-bottom:12px!important}
.p11 .k-neler{border-top:1px solid var(--line);margin-top:auto}
.p11 .k-neler summary{cursor:pointer;list-style:none;padding:13px 0 2px;font-size:14.5px;font-weight:700;color:var(--green)}
.p11 .k-neler summary::after{content:'+';float:right;font-size:21px;font-weight:400;line-height:1}
.p11 .k-neler[open] summary::after{content:'−'}
.p11 .k-neler ul{margin:8px 0 0}
.p11 .fiyatlar{align-items:stretch}
.p11 .fiyatlar>.paket{margin:0;max-width:none;grid-template-columns:1fr;gap:14px;padding:24px;align-content:start}
.p11 .fiyatlar>.paket h3{font-size:22px;line-height:1.25}
.p11 .fiyatlar>.paket .tutar{font-size:38px}
.p11 .sss{max-width:none;margin:0}
.p11 .sss summary{padding-block:16px}
.p11 .sss summary::after{top:10px}
.p11 .sss .k-diger{border-bottom:0}
.p11 .sss .k-diger>summary{color:var(--green)}
.p11 .sss .k-diger:not([open])>summary::after{content:'+'}
.p11 .sss .k-diger[open] details:not([open]) summary::after{content:'+'}
.p11 .hoca{max-width:none}
.p11 #hazirlayan .btns{margin-top:28px!important}
.p11 .dg-product-link{margin-top:40px}
@media(min-width:981px){.p11 .fiyatlar:not(:has(#lisans-kamp)){grid-template-columns:1fr 1fr}}
@media(min-width:901px){.p11 .k-liste{grid-template-columns:1fr 1fr}.p11 .k-liste>.k-oz[open]:not(.k-sade){grid-column:1/-1}}
.p11 .serit span{display:block;line-height:1.45;margin-top:4px}
.p11 .fiyat .basili-ek{margin-bottom:14px}
.p11 .paket-kutu p{font-size:15px;line-height:1.55}
@media(max-width:900px){.p11 .k-ic{grid-template-columns:1fr;gap:20px}}
@media(max-width:600px){
 .p11 .k-bolum{padding-block:34px 0}
 .p11 .k-galeri{margin-right:-16px}
 .p11 .k-galeri img{height:400px}
 .p11 .serit div{padding:14px 16px}
 .p11 .serit b{font-size:24px}
 .p11 .p11-sahne{height:290px}
 .p11 .fiyat{padding:20px}
 .p11 .kardes{margin-top:0}
 .p11 .not-kucuk{margin-block:10px 14px}
 .p11 .hoca{grid-template-columns:64px 1fr;text-align:left;gap:16px;padding:20px;align-items:start}
 .p11 .hoca img{width:64px;height:64px;margin:0}
 .p11 .teslim{gap:10px}
 .p11 .bfy-rev-grid{display:flex;overflow-x:auto;gap:12px;scroll-snap-type:x proximity;margin-right:-16px;padding:2px 16px 12px 2px;scrollbar-width:thin;scrollbar-color:#b9c8b4 transparent}
 .p11 .bfy-rev-grid>*{flex:0 0 84%;scroll-snap-align:start}
}
</style>
<script>
/* #benim-foyum gibi bağlantılar kapalı kutuyu açar. */
addEventListener('DOMContentLoaded',function(){function ac(){var e=location.hash.length>1&&document.getElementById(decodeURIComponent(location.hash.slice(1)));if(e&&e.tagName==='DETAILS'){e.open=true;e.scrollIntoView({block:'start'})}}addEventListener('hashchange',ac);ac()});
</script>
'''
# Kendi yorumu olan üründe yorumlar girişin hemen altına gelir.
yayin = json.loads((KOK / 'bfy-yorumlar.json').read_text(encoding='utf-8'))['yorumlar']
anahtar = re.search(r'data-sayfa="([^"]+)"', yorum).group(1)
yorum_var = any(anahtar in y['sayfa'] for y in yayin)
sira = [hero, serit] + ([yorum] if yorum_var else []) + [galeri, ozellikler, konular, veliler, paket, fiyat, sorular, hoca, rehber] + ([] if yorum_var else [yorum])
sira = [x for x in sira if x]
yeni = s[:bas] + '\n\n'.join(sira) + '\n' + s[son:]
yeni = yeni.replace('</head>', CSS + '</head>', 1)

# Hiçbir satın alma bağlantısı ve fiyat kaybolmasın
say = lambda t: sorted(re.findall(r'href="(https://www\.shopier\.com[^"]*)"', t))
assert say(yeni) == say(s)
assert sorted(set(re.findall(r'₺[\d.]+', yeni))) == sorted(set(re.findall(r'₺[\d.]+', s)))

if '--yayin' in sys.argv:
    (KOK / A['kaynak']).write_text(yeni, encoding='utf-8')
    print(A['kaynak'], 'yayın sürümü yazıldı')
    sys.exit()

# --- Önizleme: noindex, sayaç yok, bağlantılar bir üst klasöre
yeni = re.sub(r'<meta name="robots"[^>]*>\n?', '', yeni)
yeni = yeni.replace('</title>', '</title>\n<meta name="robots" content="noindex,nofollow">', 1)
yeni = re.sub(r'<script defer src="analytics\.js[^>]*></script>\n?', '', yeni)
yeni = re.sub(r'\b(href|src)="(?!https?:|/|#|mailto:|data:|tel:)([^"]+)"', r'\1="/\2"', yeni)
yeni = re.sub(r'(data-pf-demo=")(?=[^"/]+\.pdf)', r'\1/', yeni)
cikti = KOK / 'onizleme' / f'yapabilirim-{SINIF}.html'
cikti.write_text(yeni, encoding='utf-8')
print(cikti.relative_to(KOK), 'yorum üstte' if yorum_var else 'yorum altta (bu ürünün yayında yorumu yok)')
