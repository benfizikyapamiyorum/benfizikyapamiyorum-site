from __main__ import *
AD = 'optik-3d'
def gm(m, s): return s.replace('<div class="grup"', f'<div class="grup" data-mod="{m}"', 1)
L = dict(js='sim3d/lab-optik-v2.js?v=1', ad='Optik: Renkler, Mercekler ve Aynalar', giris='Üç renkli ışığı perdede birleştir ya da mumun görüntüsünü mercekle ekrana düşür.',
  sahne='Karanlık laboratuvarda üç renkli projektör ve mercekli optik ray', kamera=[('orbit', 'Serbest'), ('front', 'Önden'), ('side', 'Yandan')], ipucu='Projektörleri, mumu ve ekranı tutup sürükleyebilirsin.',
  etiketler=''.join(etiket(f'tag-{i}') for i in range(1, 8)),
  cubuk=takim('mod', 'Deney', [('color', 'Renkler'), ('bench', 'Mercek ve ayna')]),
  olc_alt='<div class="kayit tek" data-yer="olc" data-mod="bench">' + DEFTER + '</div>',
  panel=gm('color', grup('kesfet olc gorev', kutu('r', 'Kırmızı', True, '#e0332a'), kutu('g', 'Yeşil', True, '#2ea84a'), kutu('b', 'Mavi', True, '#2f5fd8'), baslik='Işıklar'))
    + gm('color', grup('olc', sayi('kr', 'Kırmızının şiddeti', '', '%', 0, 100, 5, 100), sayi('kg', 'Yeşilin şiddeti', '', '%', 0, 100, 5, 100), sayi('kb', 'Mavinin şiddeti', '', '%', 0, 100, 5, 100)))
    + gm('color', grup('kesfet olc gorev', resimli('obj', 'Cisim', [('post', 'cubuk', 'Çubuk', ''), ('apple', 'elma', 'Elma', ''), ('duck', 'ordek', 'Ördek', ''), ('cubes', 'kupler', 'Küpler', '')], sinif='dort'), baslik='Işığın önündeki cisim'))
    + gm('color', grup('kesfet olc', kutu('beam', 'Işık demetleri', True), kutu('labels', 'Renk adları', True), baslik='Göster'))
    + gm('bench', grup('kesfet olc gorev', resimli('el', 'Mercek ya da ayna', [('conv', 'ince', 'İnce kenarlı', ''), ('div', 'kalin', 'Kalın kenarlı', ''), ('concave', 'cukur', 'Çukur ayna', ''), ('convex', 'tumsek', 'Tümsek ayna', '')], sinif='dort'), baslik='Mercek ya da ayna'))
    + gm('bench', grup('kesfet olc gorev', sayi('f', 'Odak uzaklığı', 'f', 'cm', 6, 25, '0.5', 12), sayi('do', 'Mumun uzaklığı', '', 'cm', 3, 55, '0.5', 30), sayi('ds', 'Ekranın uzaklığı', '', 'cm', 5, 58, '0.5', 40), '<div data-yer="kesfet olc" style="margin-bottom:12px"><button type="button" class="dg genis" id="btn-snap">Ekranı görüntünün yerine götür</button></div>', '<div data-yer="olc">' + sayi('h', 'Mumun boyu', '', 'cm', 3, 9, '0.5', 6) + '</div>'))
    + gm('bench', grup('kesfet olc gorev', kutu('rays', 'Işınlar', True), kutu('focus', 'Odak noktaları', True), kutu('ghost', 'Görüntünün yeri', True), baslik='Göster'))
    + gm('bench', grup('olc', kutu('serit', 'Şerit metre', simge='serit'), baslik='Araçlar')) + gm('bench', grup('olc', '<table class="hesap" id="vals"></table>', baslik='Hesap')),
  sorular=[
    ('Kırmızı ile yeşil birleşince', 'Kırmızı ve yeşil boyayı karıştırınca kahverengimsi bir renk çıkar. Aynı iki ışığı perdede birleştirirsen ne görürsün?', dict(ayar=dict(mod='color', b=False)), 'Sarı görürsün. Işıklar birbirine eklenir, boyalar ise ışığı soğurur. Telefon ekranı da renkleri bu üç ışıkla oluşturur.'),
    ('Kırmızı elma yeşil ışıkta', 'Yalnız yeşil ışığı açık bırak. Elma ne renk görünür?', dict(ayar=dict(mod='color', obj='apple', r=False, b=False)), 'Siyaha yakın. Elma yalnız kırmızı ışığı yansıtır; yeşil ışıkta yansıtacak kırmızı yoktur.'),
    ('Mum yaklaşınca görüntü', 'Mumu merceğe yaklaştırırsan ekrandaki görüntü büyür mü, küçülür mü? Yeri değişir mi?', dict(ayar=dict(mod='bench', el='conv', f=12, do=24, ds=24)), 'Görüntü uzaklaşır ve büyür. Mum odağa gelince görüntü kaybolur, odağın içine girince sanal olur.'),
    ('Kaşığın iki yüzü', 'Kaşığın iç yüzünde kendini ters, dış yüzünde düz görürsün. Mum hangi aynada düz görünür?', dict(ayar=dict(mod='bench', el='convex', f=12, do=30)), 'Tümsek aynada görüntü hep düz ve küçüktür. Çukur aynada düz görünmesi için cismin odakla ayna arasında olması gerekir.')],
  konu='Işık renkleri, mercek ve aynada görüntü', metin=['Göz kırmızı, yeşil ve mavi ışığa duyarlı üç tür hücreyle görür. Bu üç ışık farklı oranlarda birleşince bütün renkleri algılarız.', 'Işınların kendileri bir noktada kesişirse gerçek görüntü oluşur ve ekrana düşer. Uzantıları kesişirse görüntü sanaldır, yalnız mercekten ya da aynadan bakınca görünür.', 'Optik, Maarif Modeli’nde 11. sınıf konusudur; TYT’de de sorulur.'],
  bag=[('Mercek ve ayna', '1/f = 1/d<sub>c</sub> + 1/d<sub>g</sub>'), ('Büyütme', 'H<sub>g</sub> / H<sub>c</sub> = d<sub>g</sub> / d<sub>c</sub>'), ('Kırmızı + yeşil', 'sarı'), ('Yeşil + mavi', 'camgöbeği'), ('Kırmızı + mavi', 'magenta')],
  devam='Devamı: <a href="mercek-nisanci.html">Mercek Keskin Nişancı oyunu</a>, <a href="testler-11.html">11. sınıf testleri</a>, <a href="11-sinif-fizik-paketi.html" data-bfy-event="lab_product" data-bfy-lab="optik-3d">Yapabilirim 11</a>. İki boyutlu sürüm: <a href="optik-laboratuvari.html">Optik Laboratuvarı</a>.<br>Ortam ve modeller Poly Haven (CC0).')
