#!/usr/bin/env python3
"""YKS fizik arama sayfalarını üretir: yks-fizik.html, tyt-fizik-konulari.html, ayt-fizik-konulari.html
   Kullanım:  python3 araclar/yks/uret.py            -> kök dizin
              python3 araclar/yks/uret.py --onizleme -> onizleme/ (gizli)
   veri.json: hangi yılın kaçıncı sorusu hangi konudan (kaynak: YKS 2027 TYT/AYT kitaplarındaki soru analizi,
   TYT 63/63, AYT 126/126). Yeni sınavdan sonra veri.json'a yıl ekle, metinleri gözden geçir. Sayılar elle yazılmaz.
   Üst menü ve alt bilgi yks-2028-takip.html dosyasından alınır."""
import os, re, sys, json, html
kok = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
bura = os.path.join(kok, 'araclar', 'yks')
V = json.load(open(os.path.join(bura, 'veri.json'), encoding='utf-8'))
CSS = open(os.path.join(bura, 'yks.css'), encoding='utf-8').read()
onizleme = '--onizleme' in sys.argv
TARIH, TARIH_YAZI = '2026-12-24', '24 Aralık 2026'
YIL = list(range(2018, 2027)); SITE = 'https://benfizikyapamiyorum.com/'
SAYFALAR = ['yks-fizik', 'tyt-fizik-konulari', 'ayt-fizik-konulari']
E = html.escape
for d, n in (('tyt', 7), ('ayt', 14)):   # her yılın her sorusu tam bir kez sayılmış olmalı
    h = sorted((y, s) for k in V[d]['konular'] for y, s in k['q']); assert h == [(y, s) for y in YIL for s in range(1, n + 1)], d
say = lambda k: len(k['q'])
uno = lambda k: k['id'].split('.')[1]
def konu(d, i): return next(k for k in V[d]['konular'] if k['id'] == i)
def utop(d, u): return sum(say(k) for k in V[d]['konular'] if uno(k) == str(u))
def adres(d, i, ek='not'): return f'/yks2027-{d}/#/konu/{i}/{ek}'

def sirali(d, adet):
    L = sorted(V[d]['konular'], key=lambda k: -say(k))[:adet]; m = say(L[0])
    return '<div class="yk-sira">' + ''.join(f'<div><span>{E(k["ad"])}</span><i style="--o:{round(100*say(k)/m)}%"></i><em>{say(k)} soru</em></div>' for k in L) + '</div>'
def uniteler(d):
    L = sorted(V[d]['unite'], key=lambda u: -utop(d, u)); m = utop(d, L[0])
    return '<div class="yk-sira">' + ''.join(f'<div><span>{E(V[d]["unite"][u])}</span><i style="--o:{round(100*utop(d,u)/m)}%"></i><em>{utop(d,u)} soru</em></div>' for u in L) + '</div>'
def tablo(d):
    b = '<tr><th scope="col">Konu</th>' + ''.join(f'<th scope="col"><span class="yk-uzun">{y}</span><span class="yk-kisa">’{y%100}</span></th>' for y in YIL) + '<th scope="col"><span class="yk-uzun">Toplam</span><span class="yk-kisa">Top.</span></th></tr>'
    g = ''
    for u, ad in V[d]['unite'].items():
        g += f'<tr class="u"><th scope="rowgroup" colspan="{len(YIL)+1}">{E(ad)}</th><td>{utop(d,u)}</td></tr>'
        for k in V[d]['konular']:
            if uno(k) != u: continue
            g += f'<tr><th scope="row"><a href="{adres(d,k["id"])}">{E(k["ad"])}</a></th>'
            for y in YIL:
                c = sum(1 for a, _ in k['q'] if a == y)
                g += '<td>–</td>' if not c else f'<td class="v{" c" if c > 1 else ""}"><span>{c}</span></td>'
            g += f'<td class="t">{say(k)}</td></tr>'
    g += '<tr class="s"><th scope="row">Toplam</th>' + ''.join(f'<td>{sum(1 for k in V[d]["konular"] for a,_ in k["q"] if a==y)}</td>' for y in YIL) + f'<td>{sum(map(say,V[d]["konular"]))}</td></tr>'
    return f'<div class="yk-tablo" tabindex="0" role="region" aria-label="Yıllara göre {d.upper()} fizik soru dağılımı"><table><thead>{b}</thead><tbody>{g}</tbody></table></div>'
def sorular(d):
    o = ''
    for q in V[d]['ornek']:
        p = q['metin'].split('\n\n'); s = ''
        for i, x in enumerate(p):
            s += f'<p{" class=kok" if i == len(p)-1 else ""}>' + E(x).replace('\n', '<br>') + '</p>'
        b = ''.join(f'<button type="button" data-d="{int(i==q["dogru"])}"><b>{"ABCDE"[i]}</b><span>{E(x)}</span></button>' for i, x in enumerate(q['sec']))
        c = ''.join('<p>' + re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', E(x)) + '</p>' for x in q['cozum'])
        o += f'<article class="yk-soru"><small>{E(konu(d,q["konu"])["ad"])}</small>{s}<div class="yk-sec">{b}</div><details><summary>Çözümü göster</summary><p><strong>Cevap: {"ABCDE"[q["dogru"]]}</strong></p>{c}<p><a href="{adres(d,q["konu"],"sorular")}">Bu konudan ücretsiz soru çöz →</a></p></details></article>'
    return o
def sss(L): return '<div class="yk-sss">' + ''.join(f'<details><summary>{E(s)}</summary><p>{c}</p></details>' for s, c in L) + '</div>'
def yol(ad): return f'<nav class="yk-yol" aria-label="Sayfa yolu"><a href="/index.html">Ana sayfa</a> › <a href="yks-fizik.html">YKS fizik</a>{" › "+ad if ad else ""}</nav>'
KAYNAK = '<p class="yk-kucuk">ÖSYM konu dağılımı yayımlamaz; yalnız soruları yayımlar. Buradaki sınıflandırmayı, 2018–2026 sorularının her birini tek bir konuya yazarak Timur Yıldırım yaptı. Birden çok konuya değen sorular ana konusunda sayıldı. Bu yüzden başka listelerde bir iki soruluk fark görebilirsin.</p>'
JS = "document.querySelectorAll('.yk-sec').forEach(s=>s.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;s.querySelectorAll('button').forEach(x=>x.classList.remove('d','y'));b.classList.add(b.dataset.d==='1'?'d':'y');if(b.dataset.d!=='1')s.querySelector('[data-d=\"1\"]').classList.add('d');s.parentNode.querySelector('details').open=true;}));"

def tyt():
    hic = [k['ad'] for k in V['tyt']['konular'] if not say(k)]
    S = [('TYT fizikten kaç soru çıkıyor?', '2018’den 2026’ya kadar her yıl 7 soru çıktı. Fizik soruları 20 soruluk Fen Bilimleri testinin ilk 7 sorusudur. 2027 için kesin sayıyı ÖSYM’nin 2027 YKS kılavuzu belirler.'),
         ('TYT fizikte en çok hangi konudan soru çıkıyor?', f'Tek konu olarak en çok Kaldırma Kuvveti ({say(konu("tyt","Y.8.3"))} soru) ve Doğrusal Hareket ({say(konu("tyt","Y.3.1"))} soru) soruldu. Ünite olarak ilk sırada Optik var: 9 yılda {utop("tyt",10)} soru.'),
         ('TYT fizik hangi sınıfların konularını kapsıyor?', '2027 TYT için 2018 fizik öğretim programının 9 ve 10. sınıf konularını çalışırsın.'),
         ('Hiç soru çıkmayan konuları atlayabilir miyim?', f'Atlama, sona bırak. {", ".join(hic)} konularından 9 yılda soru gelmedi ama hepsi programda, yani sorulabilir. Önce sık çıkanları bitir, sonra bunların notunu bir kez oku.'),
         ('TYT fizikte formül ezberlemek yeterli mi?', 'Hayır. Soruların çoğu hesap değil, yorum istiyor: “hangileri kesinlikle doğrudur” kalıbı çok sık geliyor. Formülün hangi durumda ne söylediğini bilmen gerekir.')]
    g = f'''<main id="main">
  <section class="clarity-wrap yk-hero">
    {yol("TYT fizik konuları")}
    <h1>TYT fizik konuları ve soru dağılımı <span style="white-space:nowrap">(2018–2026)</span></h1>
    <p class="yk-lead">TYT’de fizikten 7 soru geliyor, konu sayısı ise {len(V["tyt"]["konular"])}. Hangi konunun kaç kez sorulduğunu bilirsen çalışmana doğru yerden başlarsın. 2027 TYT’ye hazırlananlar için 9 yılın 63 sorusunu tek tek konularına ayırdım.</p>
    <p class="yk-imza">Timur Yıldırım, fizik öğretmeni · Güncelleme: {TARIH_YAZI}</p>
    <div class="yk-olgu"><div><b>7 soru</b><span>2018’den beri her yıl</span></div><div><b>{len(V["tyt"]["konular"])} konu</b><span>9 ve 10. sınıf fiziği</span></div><div><b>63 soru</b><span>Bu sayfada incelenen TYT sorusu</span></div><div><b>19 Haziran 2027</b><span>TYT günü, cumartesi</span></div></div>
    <div class="yk-btnler"><a class="yk-btn" href="#tablo">Yıl yıl tabloya git</a><a class="yk-btn iki" href="#ornek">Örnek soru çöz</a></div>
  </section>
  <section class="clarity-wrap yk-b" id="en-cok"><h2>TYT fizikte en çok çıkan konular</h2>
    <p>9 yılda en az 4 soru gelen yedi konu. Zamanın azsa buradan başla.</p>{sirali("tyt",7)}</section>
  <section class="clarity-wrap yk-b" id="tablo"><h2>Yıllara göre TYT fizik soru dağılımı</h2>
    <p>Konu adına dokununca o konunun ücretsiz notu açılır. Sarı kutu, o yıl aynı konudan iki soru geldiğini gösterir.</p>{tablo("tyt")}{KAYNAK}</section>
  <section class="clarity-wrap yk-b" id="unite"><h2>Üniteye göre bakınca sıralama değişiyor</h2>
    <p>Optik altı küçük konuya bölündüğü için konu listesinde görünmüyor. Ünite olarak toplayınca birinci sırada.</p>{uniteler("tyt")}</section>
  <section class="clarity-wrap yk-b" id="sira"><h2>Soruların yeri de neredeyse belli</h2>
    <p>Fen testindeki ilk 7 soru fizik ve sıraları yıldan yıla az değişiyor. Bu bir kural değil, 9 yılın alışkanlığı.</p>
    <div class="yk-kartlar"><div class="yk-kart"><small>2. soru</small><h3>Hareket ya da kuvvet</h3><p>9 yılın hepsinde.</p></div><div class="yk-kart"><small>5. soru</small><h3>Elektrik</h3><p>9 yılın hepsinde. Son iki yıl elektriklenme soruldu.</p></div><div class="yk-kart"><small>7. soru</small><h3>Optik</h3><p>9 yılın hepsinde. Ayna, kırılma ve mercek dönüşümlü geliyor.</p></div></div></section>
  <section class="clarity-wrap yk-b" id="plan"><h2>Hangi sırayla çalışmalısın?</h2>
    <ol class="yk-adim"><li><b>Hareket, kuvvet ve kaldırma kuvveti</b>En çok soru gelen konular burada. Kuvveti anlamadan basınç ve kaldırma kuvveti oturmaz.</li><li><b>Madde ve özkütle, ısı ve genleşme</b>Kısa konular. Az zamanda bitirirsin.</li><li><b>Elektrik</b>Önce elektriklenme, sonra devre ve elektrik enerjisi.</li><li><b>Dalgalar ve optik</b>Çizerek çalış. Işını kendin çizemiyorsan konu bitmemiştir.</li><li><b>Kalan konular</b>Enerji, manyetizma, ses ve deprem dalgaları. Notunu bir kez oku, birkaç soru çöz.</li></ol></section>
  <section class="clarity-wrap yk-b" id="ornek"><h2>TYT tarzında 3 örnek soru</h2>
    <p>Bunlar çıkmış soru değil; aynı bilgiyi ölçen, benim yazdığım sorular. Bir seçeneğe dokun, çözümü açılır.</p>{sorular("tyt")}</section>
  <section class="clarity-wrap yk-b" id="sss"><h2>Sık sorulanlar</h2>{sss(S)}
    <p>Sınava 2028’de gireceksen konular sana göre değişiyor: <a href="2028-yks-fizik.html">2028 YKS fizikte ne belli, ne belli değil?</a> İkinci oturum için: <a href="ayt-fizik-konulari.html">AYT fizik konuları ve soru dağılımı</a>.</p></section>
  <section class="clarity-wrap"><div class="yk-alt"><div><h2>Konuları tek yerden bitir</h2><p>Yapabilirim TYT 2027’de {len(V["tyt"]["konular"])} konunun notu, çözümlü soruları ve denemeleri var. Notlar ve her konudan 4 soru ücretsiz.</p></div><div class="yk-btnler"><a class="yk-btn" href="/yks2027-tyt/">Ücretsiz başla</a><a class="yk-btn iki" href="yks2027-tyt-fizik.html">Kitabı incele</a></div></div></section>
</main>
'''
    return dict(ad='tyt-fizik-konulari', title='TYT Fizik Konuları 2027 ve Soru Dağılımı (2018–2026)', kisa='TYT fizik konuları ve soru dağılımı', h1='TYT fizik konuları ve soru dağılımı (2018–2026)',
        desc='2027 TYT fizik konuları ve 2018–2026 soru dağılımı: 63 soru yıl yıl, konu konu. En çok çıkan konular, çalışma sırası ve çözümlü örnek sorular.', main=g, sss=S, yol='TYT fizik konuları')

def ayt():
    her = [k for k in V['ayt']['konular'] if len({y for y, _ in k['q']}) == 9]; assert {k['id'] for k in her} == {'A.2.4', 'A.3.4'}
    S = [('AYT fizikten kaç soru çıkıyor?', '2018’den 2026’ya kadar her yıl 14 soru çıktı. Fizik soruları 40 soruluk Fen Bilimleri testinin ilk 14 sorusudur. 2027 için kesin sayıyı ÖSYM’nin 2027 YKS kılavuzu belirler.'),
         ('AYT fizikte en çok hangi konudan soru çıkıyor?', f'İndüksiyon, alternatif akım ve transformatörler: 9 yılda {say(konu("ayt","A.2.4"))} soru. Ardından {say(konu("ayt","A.3.4"))} soruyla basit harmonik hareket geliyor. İkisi de her yıl soruldu.'),
         ('AYT fizik hangi sınıfların konularını kapsıyor?', '2027 AYT için 2018 fizik öğretim programının 11 ve 12. sınıf konularını çalışırsın. 9 ve 10. sınıf konuları bunların temelidir.'),
         ('Modern fizik çalışmaya değer mi?', f'Evet. Atom fiziği ve modern fizikten 9 yılda {utop("ayt",5)} soru geldi, yani yılda ortalama iki soru. Soruların çoğu hesap değil bilgi ve kavram istiyor.'),
         ('TYT fiziğini bitirmeden AYT’ye başlayabilir miyim?', 'Kuvvet, hareket ve elektriğin temelini bitirdiysen evet. Optik ve dalgalar gibi TYT konularını AYT ile birlikte yürütebilirsin.')]
    g = f'''<main id="main">
  <section class="clarity-wrap yk-hero">
    {yol("AYT fizik konuları")}
    <h1>AYT fizik konuları ve soru dağılımı <span style="white-space:nowrap">(2018–2026)</span></h1>
    <p class="yk-lead">AYT’de fizikten 14 soru geliyor. İki konu 9 yıldır her sınavda var, bazılarıysa birkaç yılda bir görünüyor. 2027 AYT’ye hazırlananlar için 126 soruyu tek tek konularına ayırdım.</p>
    <p class="yk-imza">Timur Yıldırım, fizik öğretmeni · Güncelleme: {TARIH_YAZI}</p>
    <div class="yk-olgu"><div><b>14 soru</b><span>2018’den beri her yıl</span></div><div><b>{len(V["ayt"]["konular"])} konu</b><span>11 ve 12. sınıf fiziği</span></div><div><b>126 soru</b><span>Bu sayfada incelenen AYT sorusu</span></div><div><b>20 Haziran 2027</b><span>AYT günü, pazar</span></div></div>
    <div class="yk-btnler"><a class="yk-btn" href="#tablo">Yıl yıl tabloya git</a><a class="yk-btn iki" href="#ornek">Örnek soru çöz</a></div>
  </section>
  <section class="clarity-wrap yk-b" id="en-cok"><h2>AYT fizikte en çok çıkan konular</h2>
    <p>İlk iki konu 2018’den beri her AYT’de soruldu.</p>{sirali("ayt",6)}</section>
  <section class="clarity-wrap yk-b" id="tablo"><h2>Yıllara göre AYT fizik soru dağılımı</h2>
    <p>Konu adına dokununca o konunun ücretsiz notu açılır. Sarı kutu, o yıl aynı konudan iki soru geldiğini gösterir.</p>{tablo("ayt")}{KAYNAK}</section>
  <section class="clarity-wrap yk-b" id="unite"><h2>Üniteye göre dağılım</h2>
    <p>En büyük pay mekanikte. Elektrik ile çembersel hareket ünitesi onu eşit sayıda soruyla izliyor.</p>{uniteler("ayt")}</section>
  <section class="clarity-wrap yk-b" id="plan"><h2>Hangi sırayla çalışmalısın?</h2>
    <ol class="yk-adim"><li><b>Vektörler, Newton yasaları ve hareket</b>Sonraki her ünite bunların üstüne kurulu. Kuvvetleri çizmeyi burada otur.</li><li><b>Atışlar, enerji, momentum ve tork</b>Mekanik soruları testin ilk yarısında geliyor.</li><li><b>Çembersel hareket, kütle çekim ve basit harmonik hareket</b>Mekanik tazeyken geç, yoksa baştan dönersin.</li><li><b>Elektrik ve manyetizma</b>İndüksiyon ve alternatif akımı sona bırakma, her yıl soruluyor.</li><li><b>Dalga mekaniği, atom ve modern fizik</b>Hesabı az, okuması çok. Sınava yakın tekrar etmeye uygun.</li></ol></section>
  <section class="clarity-wrap yk-b" id="ornek"><h2>AYT tarzında 3 örnek soru</h2>
    <p>Bunlar çıkmış soru değil; aynı bilgiyi ölçen, benim yazdığım sorular. Bir seçeneğe dokun, çözümü açılır.</p>{sorular("ayt")}</section>
  <section class="clarity-wrap yk-b" id="sss"><h2>Sık sorulanlar</h2>{sss(S)}
    <p>Birinci oturum için: <a href="tyt-fizik-konulari.html">TYT fizik konuları ve soru dağılımı</a>. Sınava 2028’de gireceksen: <a href="2028-yks-fizik.html">2028 YKS fizikte ne belli, ne belli değil?</a></p></section>
  <section class="clarity-wrap"><div class="yk-alt"><div><h2>Konuları tek yerden bitir</h2><p>Yapabilirim AYT 2027’de {len(V["ayt"]["konular"])} konunun notu, çözümlü soruları ve denemeleri var. Notlar ve her konudan 4 soru ücretsiz.</p></div><div class="yk-btnler"><a class="yk-btn" href="/yks2027-ayt/">Ücretsiz başla</a><a class="yk-btn iki" href="yks2027-ayt-fizik.html">Kitabı incele</a></div></div></section>
</main>
'''.replace('burada otur.', 'burada oturt.')
    return dict(ad='ayt-fizik-konulari', title='AYT Fizik Konuları 2027 ve Soru Dağılımı (2018–2026)', kisa='AYT fizik konuları ve soru dağılımı', h1='AYT fizik konuları ve soru dağılımı (2018–2026)',
        desc='2027 AYT fizik konuları ve 2018–2026 soru dağılımı: 126 soru yıl yıl, konu konu. Her yıl çıkan konular, çalışma sırası ve çözümlü örnek sorular.', main=g, sss=S, yol='AYT fizik konuları')

def ana():
    S = [('YKS’de fizikten toplam kaç soru var?', '2018–2026 arasında her yıl TYT’de 7, AYT’de 14, toplam 21 fizik sorusu çıktı. 2027 için kesin sayıyı ÖSYM’nin 2027 kılavuzu, 2028 için 2028 kılavuzu belirler.'),
         ('YKS 2027 ne zaman?', 'ÖSYM’nin 2027 takvimine göre TYT 19 Haziran 2027 Cumartesi, AYT 20 Haziran 2027 Pazar günü.'),
         ('Hangi yılın konularına çalışacağımı nasıl bilirim?', 'Bu yıl 12. sınıftaysan ya da mezunsan 2027 konularına çalış. Bu yıl 11. sınıftaysan ya da daha alt sınıftaysan liseyi Maarif Modeli ile okuyorsun; sınava 2028’de ya da sonrasında girersin.'),
         ('YKS fizik sıfırdan nasıl çalışılır?', 'Hareket ve kuvvetle başla, her konuda önce notu oku, sonra kolaydan zora soru çöz, en son süreli test yap. Yanlış yaptığın soruyu ertesi hafta yeniden çöz. Haftada iki konu bitirmek, bir günde altı konu okumaktan daha kalıcıdır.'),
         ('Sadece TYT’ye gireceğim, fizik çalışmalı mıyım?', 'TYT’de 7 fizik sorusu var ve çoğu uzun hesap istemiyor. Sık çıkan birkaç konuyu öğrenmek bile sana soru kazandırabilir.')]
    g = f'''<main id="main">
  <section class="clarity-wrap yk-hero">
    <nav class="yk-yol" aria-label="Sayfa yolu"><a href="/index.html">Ana sayfa</a> › YKS fizik</nav>
    <h1>YKS fizik: konular, soru dağılımı ve çalışma planı</h1>
    <p class="yk-lead">TYT ve AYT’de toplam 21 fizik sorusu var. Bu sayfa hangi konunun ne kadar çıktığını, nereden başlayacağını ve hangi ücretsiz kaynağı kullanacağını tek yerde gösterir.</p>
    <p class="yk-imza">Timur Yıldırım, fizik öğretmeni · Güncelleme: {TARIH_YAZI}</p>
  </section>
  <section class="clarity-wrap yk-b" id="yil" style="padding-top:4px"><h2>Sınava hangi yıl giriyorsun?</h2>
    <p>Önce bunu seç, çünkü 2027 ile 2028’in fizik konuları aynı değil.</p>
    <div class="yk-kartlar"><a class="yk-kart" href="tyt-fizik-konulari.html"><small>2027 · 12. sınıf ve mezun</small><h3>TYT fizik konuları</h3><p>7 soru, {len(V["tyt"]["konular"])} konu. 2018–2026 soru dağılımı ve örnek sorular.</p><span class="git">TYT konularını gör →</span></a><a class="yk-kart" href="ayt-fizik-konulari.html"><small>2027 · 12. sınıf ve mezun</small><h3>AYT fizik konuları</h3><p>14 soru, {len(V["ayt"]["konular"])} konu. Her yıl çıkan konular ve çalışma sırası.</p><span class="git">AYT konularını gör →</span></a><a class="yk-kart" href="2028-yks-fizik.html"><small>2028 · 11. sınıf ve altı</small><h3>YKS 2028 Maarif fiziği</h3><p>Resmî olarak ne açıklandı, ne açıklanmadı? Yeni soru tipi nasıl?</p><span class="git">2028’i oku →</span></a></div></section>
  <section class="clarity-wrap yk-b" id="kars"><h2>TYT fizik ile AYT fizik arasındaki fark</h2>
    <div class="yk-kars"><table><thead><tr><th scope="col"><span hidden>Özellik</span></th><th scope="col">TYT fizik</th><th scope="col">AYT fizik</th></tr></thead><tbody>
    <tr><th scope="row">Soru sayısı</th><td>7 (2018–2026 her yıl)</td><td>14 (2018–2026 her yıl)</td></tr><tr><th scope="row">Konular</th><td>9 ve 10. sınıf, {len(V["tyt"]["konular"])} konu</td><td>11 ve 12. sınıf, {len(V["ayt"]["konular"])} konu</td></tr><tr><th scope="row">En çok çıkan</th><td>Kaldırma kuvveti, doğrusal hareket</td><td>İndüksiyon ve alternatif akım, basit harmonik hareket</td></tr><tr><th scope="row">Soru tarzı</th><td>Günlük hayattan durum, kısa yorum</td><td>Kavram, grafik okuma, kısa hesap</td></tr><tr><th scope="row">2027 tarihi</th><td>19 Haziran, cumartesi</td><td>20 Haziran, pazar</td></tr></tbody></table></div>
    <p class="yk-kucuk">Konular ve dağılım 2027 YKS içindir (2018 fizik öğretim programı). Sınıflandırma bize aittir; ÖSYM konu dağılımı yayımlamaz.</p></section>
  <section class="clarity-wrap yk-b" id="cok"><h2>9 yılda en çok soru gelen konular</h2>
    <div class="yk-kartlar c2"><div class="yk-kart"><h3>TYT fizik</h3>{sirali("tyt",5)}</div><div class="yk-kart"><h3>AYT fizik</h3>{sirali("ayt",5)}</div></div></section>
  <section class="clarity-wrap yk-b" id="plan"><h2>YKS fiziğe nasıl çalışılır?</h2>
    <ol class="yk-adim"><li><b>Nerede olduğunu gör</b>Bir deneme çöz ve fizik netini yaz. Tahminle değil, sayıyla başla.</li><li><b>Önce kuvvet ve hareket</b>TYT’de de AYT’de de öteki konular bunun üstüne kurulu.</li><li><b>Her konuda aynı üç adım</b>Notu oku, kolaydan zora soru çöz, sonra süreli test yap.</li><li><b>Yanlışını sakla</b>Yanlış yaptığın soruyu bir hafta sonra yeniden çöz. Doğru çıkıyorsa konu oturmuştur.</li><li><b>Sık çıkanı öne al, kalanı atlama</b>Dağılım nereden başlayacağını söyler, neyin çıkacağını söylemez.</li></ol></section>
  <section class="clarity-wrap yk-b" id="araclar"><h2>Ücretsiz çalışma araçları</h2>
    <div class="yk-kartlar"><a class="yk-kart" href="/yks2027-tyt/"><h3>TYT konu notları</h3><p>Bütün konuların notu açık, her konudan 4 soru ücretsiz.</p><span class="git">Notları aç →</span></a><a class="yk-kart" href="/yks2027-ayt/"><h3>AYT konu notları</h3><p>Bütün konuların notu açık, her konudan 4 soru ücretsiz.</p><span class="git">Notları aç →</span></a><a class="yk-kart" href="yks-2028-takip.html"><h3>YKS 2028 Takip</h3><p>Konu, soru ve test basamaklarını işaretle, denemelerdeki netlerini izle.</p><span class="git">Takibi aç →</span></a><a class="yk-kart" href="2028-soru-kocu.html"><h3>2028 Soru Koçu</h3><p>Yeni tip soruyu dört adımda çözmeyi öğren.</p><span class="git">Koçu aç →</span></a><a class="yk-kart" href="simulasyonlar.html"><h3>Simülasyonlar</h3><p>Atış, dalga, mercek ve devreyi kendin değiştirerek gör.</p><span class="git">Simülasyonları aç →</span></a><a class="yk-kart" href="/ucretsiz/pdf"><h3>Ücretsiz PDF’ler</h3><p>9, 10 ve 11. sınıf fizik notları ve çözümlü sorular.</p><span class="git">PDF’leri aç →</span></a></div></section>
  <section class="clarity-wrap yk-b" id="sss" style="padding-bottom:46px"><h2>Sık sorulanlar</h2>{sss(S)}
    <p>Maarif Modeli’nin konularını sınıf sınıf görmek için: <a href="maarif-modeli-fizik-degisiklikleri.html">Maarif Modeli fizik müfredatı</a>. Dijital kitaplar: <a href="yks2027-tyt-fizik.html">TYT 2027</a> ve <a href="yks2027-ayt-fizik.html">AYT 2027</a>.</p></section>
</main>
'''
    return dict(ad='yks-fizik', title='YKS Fizik: TYT ve AYT Konuları, Soru Dağılımı, Çalışma Planı', kisa='YKS fizik', h1='YKS fizik: konular, soru dağılımı ve çalışma planı',
        desc='YKS fizik için tek sayfa: TYT ve AYT fizik konuları, 2018–2026 soru dağılımı, 2027 ve 2028 farkı, adım adım çalışma planı ve ücretsiz notlar.', main=g, sss=S, yol=None)

for P in (ana(), tyt(), ayt()):
    s = open(os.path.join(kok, 'yks-2028-takip.html'), encoding='utf-8').read(); url = SITE + P['ad'] + '.html'
    m = re.search(r'<style>.*?</style>', s, re.S); s = s[:m.start()] + '<style>' + CSS + '</style>' + s[m.end():]
    m = re.search(r'<main id="main">.*?</main>\n?', s, re.S); s = s[:m.start()] + P['main'] + s[m.end():]
    b = list(re.finditer(r'<script>\s*(?:/\*.*?\*/\s*)?\(\(\) => \{.*?</script>', s, re.S)); assert len(b) == 1, len(b)
    s = s[:b[0].start()] + '<script>' + JS + '</script>' + s[b[0].end():]
    s = re.sub(r'<title>.*?</title>', '<title>' + P['title'] + ' | Ben Fizik Yapamıyorum</title>', s, count=1, flags=re.S)
    koy = lambda pat, v, s: re.sub(pat, lambda x: x.group(1) + v + x.group(2), s)
    s = koy(r'(<meta name="description" content=")[^"]*(")', P['desc'], s)
    s = koy(r'(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*(")', P['title'], s)
    s = koy(r'(<meta (?:property="og:description"|name="twitter:description") content=")[^"]*(")', P['desc'], s)
    s = koy(r'(<meta property="og:url" content=")[^"]*(")', url, s)
    s = s.replace(' aria-current="page"', '')
    s = re.sub(r'<script type="application/ld\+json">.*?</script>\n?', '', s, flags=re.S)
    s = re.sub(r'<script defer src="bfy-yorumlar\.js[^"]*"></script>\n?|<link rel="stylesheet" href="bfy-yorumlar\.css[^"]*">\n?', '', s)
    s = re.sub(r'analytics\.js\?v=[^"]*', 'analytics.js?v=20261225k', s)
    yl = [('Ana sayfa', SITE), ('YKS fizik', SITE + 'yks-fizik.html')] + ([(P['yol'], url)] if P['yol'] else [])
    ld = [{'@context': 'https://schema.org', '@type': 'Article', 'headline': P['h1'], 'inLanguage': 'tr-TR', 'datePublished': '2026-12-24', 'dateModified': TARIH, 'author': {'@type': 'Person', 'name': 'Timur Yıldırım', 'url': SITE + 'hakkimda.html'}, 'publisher': {'@type': 'Organization', 'name': 'Ben Fizik Yapamıyorum', 'logo': {'@type': 'ImageObject', 'url': SITE + 'logo.png'}}, 'image': SITE + 'og-image.png', 'mainEntityOfPage': url, 'description': P['desc']},
          {'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [{'@type': 'Question', 'name': a, 'acceptedAnswer': {'@type': 'Answer', 'text': re.sub(r'<[^>]+>', '', c)}} for a, c in P['sss']]},
          {'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'name': a, 'item': u} for i, (a, u) in enumerate(yl)]}]
    s = s.replace('</head>', ''.join('<script type="application/ld+json">' + json.dumps(x, ensure_ascii=False) + '</script>\n' for x in ld) + '</head>', 1)
    if onizleme:
        s = re.sub(r'<meta name="robots"[^>]*>\n?', '', s); s = re.sub(r'<link rel="canonical"[^>]*>\n?', '', s)
        s = s.replace('<head>', '<head>\n<base href="/">\n<meta name="robots" content="noindex,nofollow">', 1)
        a, z = s.index('<main id="main">'), s.index('</main>'); g = s[a:z]
        g = g.replace('href="#', f'href="onizleme/{P["ad"]}.html#')
        for x in SAYFALAR: g = g.replace(f'href="{x}.html"', f'href="onizleme/{x}.html"')
        s = s[:a] + g + s[z:]; hedef = os.path.join('onizleme', P['ad'] + '.html')
    else:
        s = koy(r'(<link rel="canonical" href=")[^"]*(")', url, s); hedef = P['ad'] + '.html'
    open(os.path.join(kok, hedef), 'w', encoding='utf-8').write(s); print('yazıldı:', hedef, len(P['title']), len(P['desc']))
