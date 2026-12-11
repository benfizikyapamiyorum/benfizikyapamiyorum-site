# -*- coding: utf-8 -*-
import re,json,os,html
from PIL import Image
SITE='/home/claude/benfizikyapamiyorum-site'; os.chdir(SITE); V='20261211'
os.makedirs('img/uygulama',exist_ok=True)
for src,dst in (('hm2','hocameet-ana-ekran'),('hm5','hocameet-hoca-arama'),('hm4','hocameet-yardim'),('fz2','fizo-bugun'),('fz3','fizo-konu-kocu'),('fz5','fizo-kocluk')):
    im=Image.open('/home/claude/app-sayfa/ss/%s.png'%src).convert('RGB').resize((600,1298),Image.LANCZOS)
    im.save('img/uygulama/%s.webp'%dst,quality=84,method=6)

T=open('blog.html',encoding='utf-8').read()
HEADER=T[T.index('<header class="clarity-header">'):T.index('</header>')+9].replace(' aria-current="page"','')
FOOTER=T[T.index('<footer class="bfy-alt">'):T.index('</footer>')+9]
HEADLINKS='\n'.join(re.findall(r'<link[^>]*(?:stylesheet|preconnect|icon)[^>]*>',T))
SCRIPTS='\n'.join(re.findall(r'<script defer[^>]*></script>',T))
ALTCSS=''

CSS='''/* BFY uygulama tanıtım sayfaları (HocaMeet, Fizo) */
.ap{--ap:#173f36;--ap2:#f1ca75}
.ap.ap-fizo{--ap:#3b2bb5;--ap2:#ffd166}
.ap-wrap{width:min(1120px,calc(100% - 36px));margin:0 auto}
.ap-hero{padding:46px 0 26px}
.ap-hero .ap-wrap{display:grid;grid-template-columns:1.05fr .95fr;gap:36px;align-items:center}
.ap-ust{display:inline-flex;align-items:center;gap:10px;font-size:12px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;color:var(--ap);background:#eef2ea;padding:6px 12px;border-radius:999px;margin-bottom:16px}
.ap-hero h1{font-size:clamp(32px,4.4vw,52px);line-height:1.08;letter-spacing:-1.6px;margin:0 0 16px;color:#12241f}
.ap-hero h1 em{font-style:normal;color:var(--ap)}
.ap p.ap-lead{font-size:18px;line-height:1.7;color:var(--c-text);margin:0 0 24px;max-width:560px}
.ap-btns{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:12px}
.ap-btn{display:inline-flex;align-items:center;gap:10px;padding:13px 20px;border-radius:13px;font-weight:800;font-size:15px;background:#12241f;color:#fff!important;border:1px solid #12241f}
.ap-btn small{display:block;font-size:11px;font-weight:600;opacity:.75;line-height:1.1}
.ap-btn span{display:block;line-height:1.15;text-align:left}
.ap-btn svg{width:22px;height:22px;flex:none}
.ap-btn.ap-ikincil{background:#fff;color:#12241f!important;border-color:#c9d6cb}
.ap p.ap-not{font-size:13.5px;color:var(--c-muted);margin:4px 0 0}
.ap-tel{position:relative;border-radius:34px;padding:9px;background:#12241f;box-shadow:0 24px 50px -22px rgba(18,36,31,.55)}
.ap-tel img{display:block;width:100%;height:auto;border-radius:26px}
.ap-hero-tel{display:flex;justify-content:center;gap:18px;align-items:flex-start}
.ap-hero-tel .ap-tel{width:min(250px,44%)}
.ap-hero-tel .ap-tel+.ap-tel{margin-top:44px}
.ap-sec{padding:38px 0}
.ap-sec h2{font-size:clamp(24px,3vw,32px);letter-spacing:-.8px;margin:0 0 8px;color:#12241f}
.ap-sec>.ap-wrap>p.ap-alt{font-size:16.5px;color:var(--c-muted);margin:0 0 24px;max-width:640px;line-height:1.65}
.ap-adim{margin:0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:16px;counter-reset:a}
.ap-adim li{list-style:none;background:#fff;border:1px solid var(--c-line);border-radius:18px;padding:22px;counter-increment:a}
.ap-adim li::before{content:counter(a);display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:var(--ap);color:#fff;font-weight:800;margin-bottom:12px}
.ap-adim h3{font-size:18px;margin:0 0 6px;color:#12241f}
.ap-adim p{font-size:15.5px;line-height:1.65;margin:0;color:var(--c-text)}
.ap-iki{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.ap-kart{background:#fff;border:1px solid var(--c-line);border-radius:18px;padding:24px}
.ap-kart h3{font-size:19px;margin:0 0 10px;color:#12241f}
.ap-kart ul{margin:0;padding:0;display:grid;gap:9px}
.ap-kart li{list-style:none;position:relative;padding-left:26px;font-size:15.5px;line-height:1.6}
.ap-kart li::before{content:"";position:absolute;left:2px;top:.5em;width:12px;height:7px;border-left:2.5px solid var(--ap);border-bottom:2.5px solid var(--ap);transform:rotate(-45deg)}
.ap-cip{display:flex;flex-wrap:wrap;gap:8px;margin-top:18px}
.ap-cip span{font-size:14px;font-weight:700;color:var(--ap);background:#eef2ea;border-radius:999px;padding:7px 13px}
.ap-ekran{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;max-width:860px;margin:0 auto}
.ap-ekran figure{margin:0}
.ap-ekran figcaption{font-size:14px;line-height:1.5;color:var(--c-muted);text-align:center;margin-top:12px}
.ap-sss details{background:#fff;border:1px solid var(--c-line);border-radius:14px;padding:0 18px;margin-bottom:10px}
.ap-sss summary{cursor:pointer;font-weight:800;font-size:16.5px;padding:16px 0;color:#12241f}
.ap-sss details p{font-size:15.5px;line-height:1.7;margin:0 0 16px}
.ap-son{background:#12241f;border-radius:24px;padding:34px;color:#dfe9e2;text-align:center}
.ap-son h2{color:#fff;margin:0 0 8px}
.ap .ap-son p{color:#b9cbc1;font-size:16px;margin:0 0 20px}
.ap-son .ap-btns{justify-content:center;margin:0}
.ap-son .ap-btn{background:#f1ca75;color:#12241f!important;border-color:#f1ca75}
.ap-son .ap-btn.ap-ikincil{background:transparent;color:#fff!important;border-color:#3f6055}
.ap p.ap-diger{font-size:15px;color:var(--c-muted);text-align:center;margin:22px 0 0}
.ap-diger a{font-weight:800;color:#173f36;text-decoration:underline}
@media(max-width:860px){.ap-hero .ap-wrap{grid-template-columns:1fr}.ap-hero{padding-top:30px}.ap-adim,.ap-iki{grid-template-columns:1fr}.ap-hero-tel .ap-tel{width:44%}}
@media(max-width:560px){.ap-ekran{grid-template-columns:1fr 1fr;gap:14px}.ap-ekran figure:nth-child(3){display:none}.ap-btn{flex:1 1 100%;justify-content:center}.ap-son{padding:26px 18px}.ap-tel{border-radius:24px;padding:6px}.ap-tel img{border-radius:18px}}
'''
open('bfy-app.css','w',encoding='utf-8').write(CSS)

IK_PLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 2.6v18.8c0 .5.5.8.9.5l15.6-9.1c.4-.2.4-.8 0-1L4.900 2.100C4.500 1.800 4 2.100 4 2.600z"/></svg>'
IK_APPLE='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.6 12.700c0-2.300 1.900-3.400 2-3.500-1.100-1.600-2.800-1.800-3.400-1.800-1.400-.1-2.800.9-3.500.9-.7 0-1.900-.8-3.100-.8-1.600 0-3.100.9-3.900 2.400-1.700 2.900-.4 7.200 1.200 9.500.8 1.100 1.700 2.400 3 2.400 1.200 0 1.700-.8 3.100-.8 1.500 0 1.900.8 3.200.8 1.300 0 2.100-1.200 2.900-2.300.9-1.300 1.300-2.600 1.300-2.700-.1 0-2.800-1.100-2.800-4.100zM14.400 5.800c.600-.800 1.100-1.900 1-3-1 0-2.100.600-2.800 1.400-.6.700-1.100 1.800-1 2.900 1.100.1 2.200-.5 2.800-1.300z"/></svg>'
IK_WEB='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 12h18M12 3c3 3.200 3 14.800 0 18M12 3c-3 3.200-3 14.800 0 18" fill="none" stroke="currentColor" stroke-width="2"/></svg>'
def btns(a):
    return ('<div class="ap-btns">'
     '<a class="ap-btn" href="%s" target="_blank" rel="noopener noreferrer">%s<span><small>Android</small>Google Play’den indir</span></a>'
     '<a class="ap-btn" href="%s" target="_blank" rel="noopener noreferrer">%s<span><small>iPhone</small>App Store’dan indir</span></a>'
     '<a class="ap-btn ap-ikincil" href="%s" target="_blank" rel="noopener noreferrer">%s<span><small>Yüklemeden</small>Tarayıcıda aç</span></a></div>')%(a['play'],IK_PLAY,a['ios'],IK_APPLE,a['web'],IK_WEB)
def tel(src,alt): return '<div class="ap-tel"><img src="img/uygulama/%s.webp" width="600" height="1298" alt="%s" loading="lazy" decoding="async"></div>'%(src,alt)

APPS=[
dict(dosya='hocameet.html',cls='',ad='HocaMeet',
 title='HocaMeet: Özel Ders Öğretmeni Bulma Uygulaması',
 desc='HocaMeet, özel ders arayan veli ve öğrencileri öğretmenlerle buluşturur. Online ya da yüz yüze, matematikten yüzmeye her branşta hoca bul. Öğrenci ve veliler için ücretsiz; iPhone, Android ve tarayıcıda.',
 play='https://play.google.com/store/apps/details?id=com.hocameet.app',ios='https://apps.apple.com/tr/app/hocameet/id6814831147',web='https://hocameet.com/',
 ust='HocaMeet · Özel ders uygulaması',h1='Özel ders için doğru hocayı <em>dakikalar içinde</em> bul.',
 lead='HocaMeet, ders arayan veli ve öğrencileri öğretmenlerle buluşturan uygulama. Branşını ve seviyeni seç, öğretmen profillerini incele, ders talebini gönder. Öğrenci ve veliler için tamamen ücretsiz.',
 nota='iPhone, Android ve tarayıcıda çalışır. Uygulamayı yüklemek zorunlu değil.',
 hero=[('hocameet-ana-ekran','HocaMeet ana ekranı'),('hocameet-hoca-arama','HocaMeet’te branş ve seviyeye göre hoca arama')],
 adim_b='Nasıl çalışır?',adim_a='Üç adımda öğretmenle tanışırsın. Aracı yok, pazarlık ekranı yok.',
 adim=[('Ne aradığını seç','Hangi ders, hangi seviye, online mı yüz yüze mi? İlkokuldan üniversiteye ve yetişkinlere kadar her seviye için arama yapabilirsin.'),('Profilleri incele','Öğretmenlerin verdiği dersleri, ücretini ve uygun saatlerini gör. Sana uyanı seç.'),('Talebini gönder','Ders talebin öğretmene ulaşır. O da kabul ederse eşleşirsiniz ve dersin ayrıntılarını birlikte konuşursunuz.')],
 iki=[('Veli ya da öğrenciysen',['Öğretmen aramak ve talep göndermek ücretsiz','Online dersler Zoom, Google Meet gibi araçlarla yapılır','Yüz yüze dersler için şehre ve ilçeye göre arama','Eşleşme iki tarafın da onayıyla olur']),('Öğretmensen',['Profilini ücretsiz oluştur, derslerini ve saatlerini ekle','İlk eşleşmen ücretsiz','Sonraki her yeni öğrenci için tek seferlik 199 TL','Gelen talepleri uygulamadan yanıtla'])],
 cip_b='Yalnızca okul dersleri değil',cip_a='Matematik ve fizik kadar spor, müzik ve hobi dersleri için de öğretmen bulabilirsin.',
 cip=['Matematik','Fizik','Kimya','İngilizce','Türkçe','LGS ve YKS hazırlık','Yüzme','Tenis','Satranç','Müzik','Yabancı dil'],
 ekran=[('hocameet-ana-ekran','HocaMeet ana ekranı','Veli, öğrenci ya da öğretmen olarak başla'),('hocameet-hoca-arama','Branş, ders biçimi ve seviye seçimi','Branşa, ders biçimine ve seviyeye göre ara'),('hocameet-yardim','HocaMeet yardım ve sık sorulanlar','Merak ettiklerinin cevabı uygulamanın içinde')],
 sss=[('HocaMeet ücretli mi?','Öğrenci ve veliler için tamamen ücretsiz. Öğretmenlerin ilk eşleşmesi de ücretsiz; sonraki her yeni öğrenci için tek seferlik 199 TL eşleştirme bedeli var.'),
      ('Dersler HocaMeet üzerinden mi yapılıyor?','Hayır. HocaMeet öğretmenle öğrenciyi buluşturur. Online dersler Zoom ya da Google Meet gibi araçlarla, yüz yüze dersler sizin belirlediğiniz yerde yapılır. Dersin günü, saati ve ücreti öğretmenle sizin aranızda konuşulur.'),
      ('Uygulamayı indirmek zorunda mıyım?','Hayır. hocameet.com adresinden tarayıcıda da kullanabilirsin. Telefonda daha rahat kullanmak istersen App Store ve Google Play’den indirebilirsin.'),
      ('Hangi dersler için öğretmen bulabilirim?','Matematik, fizik, İngilizce gibi okul derslerinin yanında yüzme, tenis, satranç ve müzik gibi alanlarda da öğretmen arayabilirsin. Seviye olarak ilkokul, ortaokul, lise, üniversite ve yetişkin seçenekleri var.'),
      ('HocaMeet’i kim yaptı?','HocaMeet, Ben Fizik Yapamıyorum’un kurucusu fizik öğretmeni Timur Yıldırım tarafından geliştirildi.')],
 son_b='Aradığın hoca bir talep uzağında.',son_a='Uygulamayı indir ya da hemen tarayıcıda dene.',
 diger=('fizo.html','Fizik çalışıyorsan Fizo’ya da bak: YKS fizik çalışma uygulaması →')),
dict(dosya='fizo.html',cls=' ap-fizo',ad='Fizo',
 title='Fizo: YKS Fizik Çalışma Uygulaması',
 desc='Fizo, Timur Hoca yöntemiyle hazırlanan fizik çalışma uygulaması. 9, 10, 11. sınıf ve YKS için konu koçu, günlük kısa soru setleri, deneme neti takibi ve çalışma planı. iPhone, Android ve tarayıcıda.',
 play='https://play.google.com/store/apps/details?id=com.benfizikyapamiyorum.fizo',ios='https://apps.apple.com/tr/app/fizo-ben-fizik-yapam%C4%B1yorum/id6815309623',web='https://fizo.benfizikyapamiyorum.com/',
 ust='Fizo · Fizik çalışma uygulaması',h1='Fizik çalışmak için cebindeki <em>koçun</em>.',
 lead='Fizo, 9, 10 ve 11. sınıf fiziğini ve YKS hazırlığını küçük adımlara böler. Her gün üç soruyla başla, konuyu şekil ve etkileşimli örnekle anla, netlerini ve planını tek yerde takip et.',
 nota='Üye olmadan başlayabilirsin. iPhone, Android ve tarayıcıda çalışır.',
 hero=[('fizo-bugun','Fizo bugün ekranı'),('fizo-konu-kocu','Fizo konu koçu')],
 adim_b='Fizo ile bir gün',adim_a='Uzun çalışma programı istemez. Her gün küçük bir adım yeter.',
 adim=[('Sınıfını seç','9, 10 ya da 11. sınıftan başla. Bütün konu arşivine YKS 2028 hazırlığından ulaşırsın.'),('Üç soruyla başla','Günün kısa, açıklamalı soru setini çöz. Yaklaşık 3 ile 5 dakika sürer.'),('Yanlışından öğren','Fizo yanlışlarına göre tekrar önerir. Konu koçunda aynı konuyu şekil ve etkileşimli örnekle yeniden görürsün.')],
 iki=[('Konu çalışırken',['Maarif Modeli ünitelerine göre konu koçu','Anlatım, şekil, etkileşimli örnek ve soru bir arada','Oyun laboratuvarında fiziği deneyerek öğren','Yanlışlarına göre tekrar önerileri']),('Sınava hazırlanırken',['TYT ve AYT deneme netlerini derse göre kaydet','Hedefini ve haftalık çalışma planını takip et','10, 25 ya da 45 dakikalık odak sayacı','Moral Molası: kısa nefes ve toparlanma adımları'])],
 cip_b='Ücretsiz başla',cip_a='Günlük check-in, çalışma kaydı ve Moral Molası ücretsiz. Tam sürüm isteğe bağlı, tek seferlik bir satın almadır.',
 cip=['9. sınıf','10. sınıf','11. sınıf','YKS 2028','Konu koçu','Günlük soru seti','Net takibi','Çalışma planı','Odak sayacı'],
 ekran=[('fizo-bugun','Fizo bugün ekranı: günün fizik molası','Günün kısa soru seti'),('fizo-konu-kocu','Fizo konu koçu: 10. sınıf üniteleri','Sınıfına göre konu koçu'),('fizo-kocluk','Fizo koçluk ve plan ekranı','Koçluk, plan ve Moral Molası')],
 sss=[('Fizo ücretli mi?','Ücretsiz indirip kullanmaya başlayabilirsin. Günlük check-in, çalışma kaydı ve Moral Molası gibi bölümler ücretsiz. Bütün içerik için tam sürüm isteğe bağlı, tek seferlik bir satın almadır.'),
      ('Fizo hangi sınıflar için?','Maarif Modeli ile okuyan 9, 10 ve 11. sınıflar ve YKS 2028’e hazırlananlar için. 9 ile 12. sınıf konu arşivinin tamamına YKS 2028 hazırlığı bölümünden ulaşılır.'),
      ('Üye olmadan kullanabilir miyim?','Evet, üye olmadan başlayabilirsin. Hesap açarsan çalışmaların kaydedilir.'),
      ('Fizo MEB ya da ÖSYM’nin uygulaması mı?','Hayır. Fizo resmî bir MEB ya da ÖSYM ürünü değildir; sınav sonucu ya da yerleşme garantisi vermez. Fizik öğretmeni Timur Yıldırım tarafından hazırlanmıştır.'),
      ('Fizo ile dijital kitaplar arasındaki fark ne?','Dijital kitaplar konuyu baştan sona anlatır ve çok sayıda soru içerir. Fizo ise her gün kısa çalışmayla seni düzenli tutan bir çalışma koçudur. İkisi birlikte de kullanılır.')],
 son_b='Bugün üç soruyla başla.',son_a='Fizo’yu indir ya da hemen tarayıcıda dene.',
 diger=('hocameet.html','Özel ders öğretmeni mi arıyorsun? HocaMeet’e bak →')),
]
for a in APPS:
    url='https://benfizikyapamiyorum.com/'+a['dosya']
    ld=json.dumps({"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":c}} for q,c in a['sss']]},ensure_ascii=False)
    e=lambda x: html.escape(x,True)
    page='''<!doctype html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>%s | Ben Fizik Yapamıyorum</title>
<meta name="description" content="%s">
<link rel="canonical" href="%s">
<meta property="og:type" content="website">
<meta property="og:title" content="%s">
<meta property="og:description" content="%s">
<meta property="og:url" content="%s">
<meta property="og:image" content="https://benfizikyapamiyorum.com/img/uygulama/%s.webp">
%s
%s
<link rel="stylesheet" href="bfy-app.css?v=%s">
%s
<script type="application/ld+json">%s</script>
</head>
<body id="top" class="clarity-page">
%s

<main class="ap%s">
  <section class="ap-hero"><div class="ap-wrap">
    <div>
      <span class="ap-ust">%s</span>
      <h1>%s</h1>
      <p class="ap-lead">%s</p>
      %s
      <p class="ap-not">%s</p>
    </div>
    <div class="ap-hero-tel">%s</div>
  </div></section>

  <section class="ap-sec"><div class="ap-wrap">
    <h2>%s</h2>
    <p class="ap-alt">%s</p>
    <ol class="ap-adim">%s</ol>
  </div></section>

  <section class="ap-sec"><div class="ap-wrap">
    <div class="ap-iki">%s</div>
  </div></section>

  <section class="ap-sec"><div class="ap-wrap">
    <h2>%s</h2>
    <p class="ap-alt">%s</p>
    <div class="ap-cip">%s</div>
  </div></section>

  <section class="ap-sec"><div class="ap-wrap">
    <h2>Uygulamadan ekranlar</h2>
    <p class="ap-alt">Görseller uygulamanın kendi ekranlarıdır.</p>
    <div class="ap-ekran">%s</div>
  </div></section>

  <section class="ap-sec ap-sss"><div class="ap-wrap">
    <h2>Sık sorulanlar</h2>
    <p class="ap-alt">%s hakkında en çok sorulanlar.</p>
    %s
  </div></section>

  <section class="ap-sec"><div class="ap-wrap">
    <div class="ap-son">
      <h2>%s</h2>
      <p>%s</p>
      %s
    </div>
    <p class="ap-diger"><a href="%s">%s</a></p>
  </div></section>
</main>

%s
</body>
</html>
'''%(e(a['title']),e(a['desc']),url,e(a['title']),e(a['desc']),url,a['hero'][0][0],HEADLINKS,ALTCSS,V,SCRIPTS,ld,HEADER,a['cls'],
     a['ust'],a['h1'],a['lead'],btns(a),a['nota'],''.join(tel(s,al) for s,al in a['hero']),
     a['adim_b'],a['adim_a'],''.join('<li><h3>%s</h3><p>%s</p></li>'%x for x in a['adim']),
     ''.join('<div class="ap-kart"><h3>%s</h3><ul>%s</ul></div>'%(b,''.join('<li>%s</li>'%i for i in l)) for b,l in a['iki']),
     a['cip_b'],a['cip_a'],''.join('<span>%s</span>'%c for c in a['cip']),
     ''.join('<figure>%s<figcaption>%s</figcaption></figure>'%(tel(s,al),cap) for s,al,cap in a['ekran']),
     a['ad'],''.join('<details><summary>%s</summary><p>%s</p></details>'%x for x in a['sss']),
     a['son_b'],a['son_a'],btns(a),a['diger'][0],a['diger'][1],FOOTER)
    open(a['dosya'],'w',encoding='utf-8').write(page)
print('ok'); print(HEADLINKS[:300]); print('ALT',ALTCSS[:200]); print(SCRIPTS)
