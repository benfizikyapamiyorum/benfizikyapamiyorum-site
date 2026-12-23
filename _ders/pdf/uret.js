const fs=require('fs'),path=require('path');
const R='/home/claude/benfizikyapamiyorum-site/_ders/';
const kit=require(R+'kit.js');
const src=fs.readFileSync(R+'kit.js','utf8');
const ns=eval('('+src.match(/const ns = ([\s\S]*?);\s+\/\/ içerik/)[1]+')');
const VID={9:'-NkGWJKbeXk',10:'1GL4K5-aj_s',11:'UaF4dZKuohE'};
const F='file://'+__dirname+'/node_modules/';
const css=`
${[500,700,800].map(w=>[['latin-ext','U+0100-02BA,U+1E00-1E9F,U+20A0-20C0'],['latin','U+0000-00FF,U+0131,U+0152-0153,U+02BB-02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215']].map(([n,u])=>`@font-face{font-family:PJS;src:url(${F}@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-${n}-${w}-normal.woff2);font-weight:${w};unicode-range:${u}}`).join('')).join('')}
@font-face{font-family:NM;src:url(${F}@fontsource/noto-sans-math/files/noto-sans-math-latin-400-normal.woff2)}
*{box-sizing:border-box}body{margin:0;font:500 10.6pt/1.45 PJS,NM,'DejaVu Sans',sans-serif;word-spacing:.05em;color:#173430;-webkit-print-color-adjust:exact}
.vsvg{font-family:PJS,NM,sans-serif}
.bas{background:#244f40;color:#fff;border-radius:4mm;padding:5mm 6mm;margin-bottom:5mm}
.bas small{display:block;font-size:9pt;letter-spacing:.06em;color:#f1ca75;font-weight:700}
.bas h1{margin:1mm 0 .5mm;font-size:19pt;line-height:1.2;font-weight:800}.bas p{margin:0;font-size:9.6pt;color:#e4ede7}
.ad{display:flex;gap:5mm;font-size:9.6pt;margin:0 0 4mm;font-weight:600}.ad span{flex:1;border-bottom:.3mm solid #8fa197;padding-bottom:1mm}.ad span:last-child{flex:.45}
.q{break-inside:avoid;margin:0 0 6mm}
.qh{display:flex;align-items:baseline;gap:2.5mm;border-bottom:.4mm solid #244f40;padding-bottom:1mm;margin-bottom:2mm}
.qh b{font-size:12pt;font-weight:800}.qh i{font-style:normal;margin-left:auto;font-size:8.4pt;color:#596a62}
.no{background:#244f40;color:#fff;border-radius:1.6mm;padding:.2mm 2.4mm;font-weight:800;font-size:11pt}
.g{display:grid;grid-template-columns:1fr var(--s,70mm);gap:5mm;align-items:start}.g.tek{display:block}
.g p{margin:0 0 2mm}.sek svg{width:100%;height:auto;max-height:var(--mh,62mm);display:block}
.m{display:flex;gap:2mm}.m>b{flex:none}.m>em{margin-left:auto;font-style:normal;white-space:nowrap;font-size:8.6pt;color:#8a5330;font-weight:700;padding-top:.4mm}
.sayfa{break-after:page}.sayfa .q:last-child{margin-bottom:0}.bos{height:var(--b,14mm)}
table.bt{border-collapse:collapse;width:100%;margin:1mm 0 3mm;font-size:10pt}
.bt th{background:#e6eee8;text-align:left;padding:1.3mm 2.5mm;border:.25mm solid #9fb0a6}.bt td{border:.25mm solid #9fb0a6;padding:1.5mm 2.5mm}.bt td:last-child,.bt th:last-child{width:34%}
.bt.c td:last-child{color:#a5562a;font-weight:700}
.gizle g.vek.gizli{display:none}
.coz{}.coz .q{margin-bottom:5mm;font-size:9.6pt}.coz .bt{font-size:9pt}.coz .bt td,.coz .bt th{padding:.7mm 2mm}
.coz .m{margin-top:1.2mm}.ic{flex:1}.ad1{color:#3f544c}.cv{color:#a5562a;font-weight:700}
.vk{position:relative;display:inline-block}.vk::before{content:'';position:absolute;left:8%;right:8%;top:.02em;border-top:.075em solid currentColor}.vk::after{content:'';position:absolute;right:4%;top:-.1em;border:.13em solid transparent;border-left:.22em solid currentColor;border-right:0}
sub{font-size:.7em;line-height:0}sup{font-size:.7em;line-height:0}`;
// d uzaklığı yükün merkezinden P'ye ölçülür
const dz=x=>x.replace(/(<line x1=")(\d+)(" y1="(\d+)" x2="400" y2="\4"[^>]*>)/,(m,a,b,c)=>a+(+b-104)+c).replace(/(<text x=")330("[^>]*>d<\/text>)/,'$1265$2');
const AYAR=JSON.parse(fs.readFileSync(__dirname+'/ayar.json','utf8'));
for(const s of [9,10,11]){
  const L=[];const k={...kit};
  for(const f of ['kapak','bolum','konu','kapanis','deney'])k[f]=()=>null;
  k.soru=o=>{
    if(o.baslik==='Uç uca ekleme')o={...o,sekil:o.sekil.replace(/<text x="([\d.]+)" y="([\d.]+)"([^>]*>K \+ L<)/,(m,x,y,r)=>`<text x="${+x+22}" y="${+y+14}"${r}`)};
    if(o.baslik==='Paraşütçünün hızı')o={...o,sekil:o.sekil.replace(/<text x="([\d.]+)"([^>]*>hızlanıyor)/,(m,x,r)=>`<text x="${+x+34}"${r}`)};
    if(o.baslik==='Dönen platform')o={...o,sekil:o.sekil
    .replace(/<text x="(\d+)"([^>]*>Ece, 2 m)/,(m,x,r)=>`<text x="${x-36}"${r}`)
    .replace(/<text x="(\d+)" y="(\d+)"([^>]*>Can, 4 m)/,(m,x,y,r)=>`<text x="${+x+42}" y="${y-36}"${r}`)};L.push(o)};
  require(R+`dersler/_sinav2-${s}.js`).tam(k);
  const tem=t=>ns(t||'').replace(/ ?Bazı senaryolarda 1\. (yazılı|üniteden)[^.]*\./g,'').replace(/ ?Bazı senaryolarda[^.]*\./g,'').trim();
  const bag=(o)=>{let t=tem(o.baglam);if(!t)t=o.kod.includes('9.2.1')?'Aşağıdaki tabloda bazı fiziksel nicelikler verilmiştir.':'Aşağıdaki tabloda fiziğin alt dallarıyla ilgili konular ve araçlar verilmiştir.';return `<p>${t}</p>`};
  const tab=(o,c)=>{const t=o.tablo;if(!t)return'';const n=t.basliklar.length-1;return `<table class="bt${c?' c':''}"><tr>${t.basliklar.map(h=>`<th>${h}</th>`).join('')}</tr>${t.satirlar.map((r,j)=>`<tr>${r.map((x,i)=>`<td>${i===n&&!c&&j>=(t.verilen||0)?'':ns(x)}</td>`).join('')}</tr>`).join('')}</table>`};
  const bas=(o,i)=>`<div class="qh"><span class="no">${i+1}</span><b>${o.baslik}</b><i>${o.kod}</i></div>`;
  const soruSek=o=>{let x=o.baslik==='Elektriksel alan kaç E?'?dz(o.sekil):o.sekil;
    if(o.baslik==='Serbest bırakılan cisim')x=x.replace(/<text [^>]*>E<tspan[^>]*>P<\/tspan><tspan[^>]*> = 800 J<\/tspan><\/text>/,'');
    if(o.baslik==='Elektriksel alan kaç E?')x=x.replace(/<g class="vek" data-ad="E">[\s\S]*?<\/g>/g,'');
    return x};
  const A=AYAR[s]||{};
  const S=L.map((o,i)=>{const a=(A[i+1]||{});
    const md=o.maddeler.map((m,j)=>`<div class="m"><b>${'abcd'[j]})</b><span>${ns(m.metin)}</span><em>${m.puan}</em></div><div class="bos"${o.tablo&&o.tablo.doldur===j&&o.tablo.satirlar.length>2?' style="height:4mm"':''}></div>`).join('');
    const st=`--s:${a.s||70}mm;--mh:${a.mh||62}mm`;
    return `<div class="q gizle"${a.yeni?' ':' '}style="${st}${a.yeni?';break-before:page':''}">${bas(o,i)}${o.sekil?`<div class="g"><div>${bag(o)}${tab(o)}${md}</div><div class="sek">${soruSek(o)}</div></div>`:`${bag(o)}${tab(o)}${md}`}</div>`});
  const C=L.map((o,i)=>{const a=(A[i+1]||{});
    const md=o.maddeler.map((m,j)=>`<div class="m"><b>${'abcd'[j]})</b><div class="ic">${(m.adimlar||[]).map(x=>`<div class="ad1">${ns(x.metin||x)}</div>`).join('')}<div class="cv">${ns(m.cevap)}</div></div></div>`).join('');
    return `<div class="q" style="--s:${Math.round((a.s||70)*.72)}mm;--mh:46mm">${bas(o,i)}${o.sekil?`<div class="g"><div>${tab(o,1)}${md}</div><div class="sek">${o.baslik==='Elektriksel alan kaç E?'?dz(o.sekil).replace(/y1="161" x2="400" y2="161"/,'y1="224" x2="400" y2="224"').replace(/y="191"/,'y="246"'):o.sekil}</div></div>`:`${tab(o,1)}${md}`}</div>`}).join('');
  const top=L.length;const SY=s===11?[[0,1],[2,3],[4,5,6],[7,8],[9,10]]:[[0,1],[2,3],[4,5],[6,7],[8,9]];
  const BASLIK=`<div class="bas"><small>${s}. SINIF FİZİK, 1. DÖNEM 2. YAZILI</small><h1>Sınav çalışması soruları</h1><p>Videoda çözdüğümüz ${top} soru. Önce kendin çöz, sonra arkadaki çözümlerle karşılaştır.<br>Video: <b>youtu.be/${VID[s]}</b></p></div><div class="ad"><span>Ad soyad:</span><span>Sınıf / No:</span></div>`;
  fs.writeFileSync(`s${s}.html`,`<!doctype html><html lang="tr"><meta charset="utf-8"><title>${s}. Sınıf Fizik 2. Yazılı Çalışma Soruları</title><style>${css}</style><body>
${SY.map((q,p)=>`<div class="sayfa">${p?'':BASLIK}${q.map(i=>S[i]).join('')}</div>`).join('')}
<!--<div class="bas"><small></small><h1></h1><p>Videoda çözdüğümüz ${top} soru. Önce kendin çöz, sonra arkadaki çözümlerle karşılaştır.<br>Video: <b>youtu.be/${VID[s]}</b></p></div>
<div class="ad"><span>Ad soyad:</span><span>Sınıf / No:</span></div>-->
<div class="coz"><div class="bas"><small>${s}. SINIF FİZİK, 1. DÖNEM 2. YAZILI</small><h1>Çözümler</h1></div>${C}</div></body></html>`);
  console.log(s,top,L.map((o,i)=>`${i+1}:${o.sekil?'Ş':''}${o.tablo?'T':''}${o.maddeler.length}`).join(' '));
}
