# -*- coding: utf-8 -*-
import sys,re,json,os,html
sys.path.insert(0,'/home/claude/blog')
from icerik import YAZILAR, ESKI_SEKIL, FOTO, FOTO_ESKI, foto_html
SITE='/home/claude/benfizikyapamiyorum-site'; V='20261209d'
os.chdir(SITE)

CSS='''/* BFY blog: yazı sayfası ve yorum alanı */
.art-wrap{width:min(780px,calc(100% - 36px));margin:0 auto;padding:42px 0 64px}
.art-back{display:inline-block;font-size:13.5px;font-weight:700;color:#566d60;margin-bottom:20px}
.art-back:hover{color:#173f36;text-decoration:underline}
.art-tag{display:inline-block;font-size:11px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;color:#173f36;background:#eef2ea;padding:5px 12px;border-radius:999px;margin-bottom:14px}
.art-wrap h1{font-size:clamp(28px,3.6vw,42px);letter-spacing:-1.4px;line-height:1.15;margin-bottom:14px}
.art-meta{font-size:13.5px;color:var(--c-muted);padding-bottom:22px;border-bottom:1px solid var(--c-line);margin-bottom:28px}
.art-body h2{font-size:23px;letter-spacing:-.5px;margin:34px 0 12px}
.art-body p{font-size:16.5px;line-height:1.8;color:var(--c-text);margin-bottom:16px}
.art-body .art-hesap{background:#fff;border:1px solid var(--c-line);border-left:4px solid #173f36;border-radius:10px;padding:14px 18px;font-weight:700;color:#173f36}
.art-foto{margin:0 0 30px}
.art-body .art-foto{margin:26px 0}
.art-foto img{display:block;width:100%;height:auto;border-radius:16px;background:#e6ebe3}
.art-foto figcaption{font-size:13px;line-height:1.6;color:var(--c-muted);margin-top:8px}
.art-foto figcaption a{text-decoration:underline}
.art-fig{margin:28px 0}
.art-fig svg{display:block;width:100%;height:auto;font-family:inherit}
.art-fig figcaption{font-size:14px;line-height:1.6;color:var(--c-muted);margin-top:10px;text-align:center}
.art-callout{background:#fdf6e6;border:1px solid #e7d3a0;border-radius:16px;padding:20px 22px;margin:26px 0;font-size:16px;line-height:1.75}
.art-callout b{display:block;font-size:13px;letter-spacing:1px;text-transform:uppercase;color:#8a5d10;margin-bottom:6px}
.art-callout-sinav{background:#eef2ea;border-color:#c9d6cb}
.art-callout-sinav b{color:#173f36}
.art-cta{background:#12241f;color:#dfe9e2;border-radius:20px;padding:28px;margin-top:36px}
.art-cta h3{color:#fff;font-size:22px;margin-bottom:8px}
.art-cta p{color:#b9cbc1;font-size:15px;margin-bottom:18px}
.art-cta-row{display:flex;flex-wrap:wrap;gap:10px}
.art-cta-row a{padding:12px 20px;border-radius:11px;font-weight:800;font-size:14px}
.art-cta-row a.p{background:#f1ca75;color:#12241f!important}
.art-cta-row a.s{border:1px solid #3f6055;color:#fff!important}
.art-diger{margin-top:36px}
.art-diger h3{font-size:18px;margin-bottom:12px}
.art-diger a{display:block;padding:14px 16px;background:#fff;border:1px solid var(--c-line);border-radius:12px;font-weight:700;color:#173f36;margin-bottom:8px}
.art-diger a:hover{border-color:#173f36}
/* yorumlar */
.by{margin-top:44px;padding-top:30px;border-top:1px solid var(--c-line)}
.by h2{font-size:24px;letter-spacing:-.5px;margin-bottom:8px}
.by p.by-soru{background:#fff;border:1px solid var(--c-line);border-left:4px solid #f1ca75;border-radius:12px;padding:16px 18px;font-size:16.5px;line-height:1.65;font-weight:600;color:#173f36;margin:14px 0 22px}
.by-liste{display:grid;gap:12px;margin-bottom:26px}
.by p.by-bos{font-size:15px;color:var(--c-muted);margin:0 0 22px}
.by-kart{background:#fff;border:1px solid var(--c-line);border-radius:14px;padding:16px 18px}
.by-kart header{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:baseline;margin-bottom:6px}
.by-kart strong{font-size:15px;color:#173f36}
.by-kart small{font-size:12.5px;color:var(--c-muted)}
.by-kart p{font-size:15.5px;line-height:1.7;margin:0;white-space:pre-line}
.by-cevap{margin-top:12px;padding:12px 14px;background:#eef2ea;border-radius:10px}
.by-cevap strong{display:block;font-size:13px;margin-bottom:4px}
.by-form{background:#fff;border:1px solid var(--c-line);border-radius:16px;padding:20px}
.by-form h3{font-size:17px;margin-bottom:14px}
.by-satir{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.by-form label{display:block;font-size:13.5px;font-weight:700;color:#173f36;margin-bottom:12px}
.by-form input,.by-form select,.by-form textarea{display:block;width:100%;margin-top:6px;padding:11px 12px;border:1px solid #c9d6cb;border-radius:10px;font:inherit;font-weight:500;font-size:15.5px;color:var(--c-text);background:#fbfcf9;box-sizing:border-box}
.by-form textarea{min-height:120px;resize:vertical;line-height:1.6}
.by-form input:focus,.by-form select:focus,.by-form textarea:focus{outline:2px solid #173f36;outline-offset:1px}
.by-form p.by-not{font-size:13px;line-height:1.6;color:var(--c-muted);margin:2px 0 16px}
.by h2{margin:0 0 8px}.by-form h3{margin:0 0 14px}.by-form p.by-durum{margin:12px 0 0}
.by-form button{appearance:none;border:0;background:#173f36;color:#fff;font:inherit;font-weight:800;font-size:15px;padding:13px 22px;border-radius:11px;cursor:pointer}
.by-form button[disabled]{opacity:.6;cursor:default}
.by-bal{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}
.by-durum{font-size:14.5px;font-weight:700;margin-top:12px}
.by-durum.ok{color:#17663f}.by-durum.hata{color:#a23b25}
@media(max-width:560px){.art-fig{overflow-x:auto;-webkit-overflow-scrolling:touch}.art-fig svg{min-width:600px}.art-fig figcaption{position:sticky;left:0}.by-satir{grid-template-columns:1fr}.art-cta{padding:22px}.art-callout{padding:16px 18px}}
'''

JS=r'''/* BFY blog yorumları: onaylı yorumları gösterir, yeni yorumu onaya gönderir. */
(function () {
  'use strict';
  var kutu = document.querySelector('[data-blog-yorum]');
  if (!kutu) return;
  var slug = kutu.getAttribute('data-blog-yorum');
  var baslik = kutu.getAttribute('data-baslik') || document.title;
  var soru = kutu.getAttribute('data-soru') || '';
  var UC = 'https://formspree.io/f/xykqweby';
  var AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function tarih(t) {
    var m = /^(\d{4})-(\d{2})/.exec(t || '');
    return m ? AYLAR[parseInt(m[2], 10) - 1] + ' ' + m[1] : '';
  }

  kutu.innerHTML =
    '<h2>Sen ne düşünüyorsun?</h2>' +
    (soru ? '<p class="by-soru">' + esc(soru) + '</p>' : '') +
    '<div class="by-liste" id="by-liste" aria-live="polite"></div>' +
    '<form class="by-form" id="by-form" novalidate>' +
      '<h3>Yorumunu ya da tahminini yaz</h3>' +
      '<div class="by-satir">' +
        '<label>Adın<input name="ad" required maxlength="24" autocomplete="given-name" placeholder="Örn. Elif"></label>' +
        '<label>Sınıfın (istersen)<select name="sinif"><option value="">Seçme</option><option>9. Sınıf</option><option>10. Sınıf</option><option>11. Sınıf</option><option>12. Sınıf</option><option>Mezun</option><option>Öğretmen</option><option>Veli</option></select></label>' +
      '</div>' +
      '<label>Yorumun<textarea name="metin" required minlength="5" maxlength="800" placeholder="Tahminin, sorun ya da eklemek istediğin bir şey"></textarea></label>' +
      '<div class="by-bal" aria-hidden="true"><label>Bu alanı boş bırak<input name="_gotcha" tabindex="-1" autocomplete="off"></label></div>' +
      '<p class="by-not">Yorumun Timur Yıldırım’ın onayından sonra burada görünür. Soyadını, telefonunu ya da okulunu yazma.</p>' +
      '<button type="submit">Yorumu gönder</button>' +
      '<p class="by-durum" id="by-durum" role="status"></p>' +
    '</form>';

  var liste = document.getElementById('by-liste');
  var form = document.getElementById('by-form');
  var durum = document.getElementById('by-durum');

  function ciz(yorumlar) {
    if (!yorumlar.length) {
      liste.outerHTML = '<p class="by-bos" id="by-liste">Bu yazıya henüz yorum yazılmadı. İlk yazan sen ol.</p>';
      return;
    }
    liste.innerHTML = yorumlar.map(function (y) {
      return '<article class="by-kart"><header><strong>' + esc(y.ad) + '</strong>' +
        (y.sinif ? '<small>' + esc(y.sinif) + '</small>' : '') +
        (tarih(y.tarih) ? '<small>' + tarih(y.tarih) + '</small>' : '') + '</header>' +
        '<p>' + esc(y.metin) + '</p>' +
        (y.cevap ? '<div class="by-cevap"><strong>Timur Hoca</strong><p>' + esc(y.cevap) + '</p></div>' : '') +
        '</article>';
    }).join('');
  }

  var xhr = new XMLHttpRequest();
  xhr.open('GET', 'yorumlar.json?v=' + new Date().toISOString().slice(0, 10));
  xhr.onload = function () {
    var d = [];
    try { d = (JSON.parse(xhr.responseText).yorumlar || []).filter(function (y) { return y.yazi === slug; }); } catch (e) {}
    ciz(d);
  };
  xhr.onerror = function () { ciz([]); };
  xhr.send();

  var gonderiliyor = false;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (gonderiliyor) return;
    if (form.elements._gotcha.value) return;
    var ad = form.elements.ad.value.trim();
    var metin = form.elements.metin.value.trim();
    durum.className = 'by-durum hata';
    if (ad.length < 2) { durum.textContent = 'Adını yazar mısın?'; form.elements.ad.focus(); return; }
    if (metin.length < 5) { durum.textContent = 'Yorumun biraz kısa kaldı.'; form.elements.metin.focus(); return; }
    gonderiliyor = true;
    var btn = form.querySelector('button');
    btn.disabled = true; btn.textContent = 'Gönderiliyor…';
    durum.textContent = '';
    var veri = new FormData();
    veri.append('ad', ad);
    veri.append('sinif', form.elements.sinif.value);
    veri.append('metin', metin);
    veri.append('yazi', slug);
    veri.append('yazi_basligi', baslik);
    veri.append('tur', 'blog-yorumu');
    veri.append('sayfa_url', location.href.split('?')[0]);
    veri.append('_subject', 'BFY · Onay bekleyen blog yorumu');
    var p = new XMLHttpRequest();
    p.open('POST', UC);
    p.setRequestHeader('Accept', 'application/json');
    p.timeout = 15000;
    function bitti(ok) {
      gonderiliyor = false; btn.disabled = false; btn.textContent = 'Yorumu gönder';
      if (ok) {
        form.reset();
        durum.className = 'by-durum ok';
        durum.textContent = 'Yorumun ulaştı. Onaylanınca burada görünecek, teşekkürler.';
      } else {
        durum.className = 'by-durum hata';
        durum.textContent = 'Gönderilemedi. İnternetini kontrol edip tekrar dener misin?';
      }
    }
    p.onload = function () { bitti(p.status >= 200 && p.status < 300); };
    p.onerror = p.ontimeout = function () { bitti(false); };
    p.send(veri);
  });
})();
'''

HEAD='''<!doctype html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{title} | Ben Fizik Yapamıyorum</title>
<meta name="description" content="{desc}">
<link rel="icon" type="image/x-icon" href="../favicon.ico">
<link rel="canonical" href="https://benfizikyapamiyorum.com/blog/{slug}.html">
<meta property="og:type" content="article">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="https://benfizikyapamiyorum.com/blog/{slug}.html">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../bfy-clarity.css?v=20261119">
<link rel="stylesheet" href="../bfy-header.css?v=20261117b">
<link rel="stylesheet" href="bfy-blog.css?v={v}">
<script defer src="../analytics.js?v=20261016-sales1"></script>
<script defer src="../bfy-clarity.js?v=20261113"></script>
<script defer src="../bfy-header.js?v=20261117b"></script>
<script defer src="bfy-blog-yorum.js?v={v}"></script>
<script type="application/ld+json">{ld}</script>
</head>
<body id="top" class="clarity-page">
<header class="clarity-header">
  <div class="clarity-wrap header-row">
    <a class="clarity-brand" href="../index.html"><img src="../bfy-logo-3d.webp" width="42" height="42" alt=""><span>Ben Fizik<br><strong>Yapamıyorum.</strong></span></a>
    <button type="button" class="clarity-menu-button" aria-controls="clarity-nav" aria-expanded="false">Menü <span aria-hidden="true">☰</span></button>
    <nav id="clarity-nav" aria-label="Ana menü">
      <a href="../yks-2028-takip.html">YKS 2028 Takip</a>
      <a href="../simulasyonlar.html">Simülasyonlar</a>
      <a href="../blog.html" aria-current="page">Blog</a>
      <a href="../kaynak-magazasi.html">Kitaplar ve paketler</a>
      <a class="nav-help" href="../index.html#yardim">Yardım ↗</a>
    </nav>
  </div>
</header>
'''
def yorum_blok(slug,baslik,soru):
    return '  <section class="by" data-blog-yorum="%s" data-baslik="%s" data-soru="%s"></section>\n'%(slug,html.escape(baslik,True),html.escape(soru,True))

for i,y in enumerate(YAZILAR):
    ld=json.dumps({"@context":"https://schema.org","@type":"Article","headline":y['baslik'],"description":y['desc'],"inLanguage":"tr","datePublished":"2026-12-09","dateModified":"2026-12-09","author":{"@type":"Person","name":"Timur Yıldırım"},"publisher":{"@type":"Organization","name":"Ben Fizik Yapamıyorum"},"mainEntityOfPage":"https://benfizikyapamiyorum.com/blog/%s.html"%y['slug']},ensure_ascii=False)
    h=HEAD.format(title=html.escape(y['baslik']),desc=html.escape(y['desc'],True),slug=y['slug'],v=V,ld=ld)
    cb,cp,cl=y['cta']
    diger=[YAZILAR[(i+1)%len(YAZILAR)],YAZILAR[(i+2)%len(YAZILAR)]]
    body='''
<main class="art-wrap">
  <a class="art-back" href="../blog.html">← Tüm blog yazılarına dön</a>
  <span class="art-tag">%s</span>
  <h1>%s</h1>
  <div class="art-meta">Timur Yıldırım · Fizik Öğretmeni · %d dk okuma</div>
%s
  <article class="art-body">%s  </article>

  <aside class="art-cta">
    <h3>%s</h3>
    <p>%s</p>
    <div class="art-cta-row">
%s
    </div>
  </aside>

%s
  <nav class="art-diger" aria-label="Diğer yazılar">
    <h3>Sıradaki merak</h3>
%s
  </nav>
</main>
</body>
</html>
'''%(html.escape(y['etiket']),html.escape(y['baslik']),y['sure'],('  '+foto_html(*FOTO[y['slug']])+'\n') if y['slug'] in FOTO else '',y['govde'],cb,cp,
     '\n'.join('      <a class="%s" href="%s">%s</a>'%c for c in cl),
     yorum_blok(y['slug'],y['baslik'],y['soru']),
     '\n'.join('    <a href="%s.html">%s →</a>'%(d['slug'],html.escape(d['baslik'])) for d in diger))
    open('blog/%s.html'%y['slug'],'w',encoding='utf-8').write(h+body)

open('blog/bfy-blog.css','w',encoding='utf-8').write(CSS)
open('blog/bfy-blog-yorum.js','w',encoding='utf-8').write(JS)
if not os.path.exists('blog/yorumlar.json'):
    open('blog/yorumlar.json','w',encoding='utf-8').write(json.dumps({"not":"Onaylanan blog yorumları. Yeni yorum en üste eklenir. Alanlar: yazi (dosya adı, .html olmadan), ad, sinif, metin, tarih (YYYY-AA), cevap (isteğe bağlı, Timur Hoca'nın yanıtı).","yorumlar":[]},ensure_ascii=False,indent=2)+'\n')

# eski 3 yazıya yorum alanı
ESKI={'yks-2028-maarif-modeli-fizikte-neler-degisti':'Yeni müfredatta seni en çok zorlayan konu hangisi? Yaz, ona göre yazı hazırlayayım.',
'elektrikli-araclar-ve-rejenere-frenleme-fizigi':'Elektrikli araç yokuş aşağı inerken bataryası dolar mı? Tahminini yaz.',
'deprem-dalgalari-ve-rezonans-neden-bazi-binalar-yikilir':'Salıncakta birini hangi anda itersen en çok yükselir? Bunun binalarla ne ilgisi var? Tahminini yaz.'}
for slug,soru in ESKI.items():
    p='blog/%s.html'%slug; s=open(p,encoding='utf-8').read()
    if 'data-blog-yorum' in s: continue
    t=re.search(r'<h1>(.*?)</h1>',s).group(1)
    s=s.replace('</main>',yorum_blok(slug,html.unescape(t),soru)+'</main>',1)
    s=s.replace('</style>','  .by{margin-top:44px}\n</style>\n<link rel="stylesheet" href="bfy-blog.css?v=%s">\n<script defer src="bfy-blog-yorum.js?v=%s"></script>'%(V,V),1)
    open(p,'w',encoding='utf-8').write(s)

for slug,(anchor,svg,cap) in ESKI_SEKIL.items():
    p='blog/%s.html'%slug; s=open(p,encoding='utf-8').read()
    if 'art-fig' in s: continue
    assert s.count(anchor)==1,slug
    s=s.replace(anchor,'<figure class="art-fig">%s<figcaption>%s</figcaption></figure>\n\n    %s'%(svg,cap,anchor))
    open(p,'w',encoding='utf-8').write(s)

for slug,f in FOTO_ESKI.items():
    p='blog/%s.html'%slug; s=open(p,encoding='utf-8').read()
    s=re.sub(r'<figure class="art-fig">[\s\S]*?</figure>\s*','',s)
    if 'art-foto' not in s:
        m=re.search(r'<div class="art-meta">.*?</div>\n',s); s=s[:m.end()]+'  '+foto_html(*f)+'\n'+s[m.end():]
    open(p,'w',encoding='utf-8').write(s)
p='blog/deprem-dalgalari-ve-rezonans-neden-bazi-binalar-yikilir.html'; s=open(p,encoding='utf-8').read()
open(p,'w',encoding='utf-8').write(re.sub(r'<figure class="art-fig">[\s\S]*?</figure>\s*','',s))

# blog.html kartları
s=open('blog.html',encoding='utf-8').read()
if 'data-cat="merak"' not in s:
    kart=''.join('''      <a class="bl-card" href="blog/%s.html" data-cat="merak">
        <div class="bl-meta"><span class="bl-tag">Merak Ettiren Sorular</span><span class="bl-time">%d dk okuma</span></div>
        <h2>%s</h2>
        <p>%s</p>
        <div class="bl-foot"><span>%s</span><i>Yazıyı oku →</i></div>
      </a>

'''%(y['slug'],y['sure'],html.escape(y['baslik']),html.escape(y['ozet']),html.escape(y['alt'])) for y in YAZILAR)
    a='<div class="bl-grid" id="bl-grid">\n'; assert s.count(a)==1
    s=s.replace(a,a+kart)
    s=s.replace('data-cat="all">Tümü (3)</button>','data-cat="all">Tümü (8)</button>\n      <button type="button" class="bl-pill" data-cat="merak">Merak Ettiren Sorular</button>')
    open('blog.html','w',encoding='utf-8').write(s)

# sitemap
s=open('sitemap.xml',encoding='utf-8').read()
ek=''
for u in ['blog.html']+['blog/%s.html'%y['slug'] for y in YAZILAR]+['blog/%s.html'%k for k in ESKI]:
    if '/%s</loc>'%u in s: continue
    ek+='  <url>\n    <loc>https://benfizikyapamiyorum.com/%s</loc>\n    <lastmod>2026-12-09</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>\n'%u
s=s.replace('</urlset>',ek+'</urlset>'); open('sitemap.xml','w',encoding='utf-8').write(s)
print('ok',len(YAZILAR),'yazi; sitemap ek',ek.count('<url>'))
