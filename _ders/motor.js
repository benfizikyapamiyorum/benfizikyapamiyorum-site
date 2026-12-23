const sahne=document.getElementById('sahne'), S=[...sahne.querySelectorAll('.sl')];
let si=0;
function olcek(){const k=Math.min(innerWidth/1920,innerHeight/1080);sahne.style.transform=`scale(${k}) translate(-50%,-50%)`;sahne.style.transformOrigin='0 0';sahne.style.left='50%';
  // ana ekrandan açılan iPad'de saat çubuğu sayfayı aşağı iter; slayt kayıtta tam ortalansın diye yarısı kadar yukarı alınır
  const ek=innerWidth>innerHeight?Math.min(screen.width,screen.height):Math.max(screen.width,screen.height),cb=navigator.standalone?ek-innerHeight:0;sahne.style.top=cb>0&&cb<70?`calc(50% - ${cb/2}px)`:'50%';}
// her slaytın yazı boyunu, bütün cevaplar açıkken sığacak şekilde küçült
function sigdir(sl){
  if(!sl.classList.contains('soru')&&!sl.classList.contains('konu'))return;
  const ad=[...sl.querySelectorAll('.adim')];ad.forEach(a=>a.classList.add('acik'));
  sl.style.display='block';let f=sl.classList.contains('konu')?40:30;sl.style.fontSize=f+'px';
  const tasar=()=>{const alt=sl.querySelector('.alt').offsetTop;return [...sl.querySelectorAll('.sol,.sag,.bag,.mad')].some(e=>e.getBoundingClientRect&&(e.offsetTop+e.offsetHeight>alt-8));};
  while(f>18&&tasar()){f-=1;sl.style.fontSize=f+'px';}
  ad.forEach(a=>a.classList.remove('acik'));sl.style.display='';
}
function adimlar(sl){
  // sıra: her madde için önce o maddeye bağlı tablo satırları, sonra cevap kutusu
  const dold=(sl.dataset.dold||'').split(',').filter(Boolean).map(Number), out=[];
  const satirlar=[...sl.querySelectorAll('tr.adim.satir')];
  sl.querySelectorAll('.adim').forEach(a=>{ if(a.matches('tr.satir'))return;
    const m=a.closest('.madde'); if(m&&dold.includes(+m.dataset.m)){ satirlar.forEach(s=>out.push(s)); }
    out.push(a);});
  return out;
}
function goster(i){S.forEach((s,k)=>s.classList.toggle('aktif',k===i));si=i;guncelle();if(typeof inkCiz==='function')inkCiz();}
function guncelle(){const sl=S[si],A=adimlar(sl),n=A.filter(a=>a.classList.contains('acik')).length;
  document.getElementById('sayac').textContent=`${si+1} / ${S.length}`;
  document.getElementById('ilerleme').style.width=((si+(A.length?n/A.length:1))/S.length*100)+'%';
  sl.querySelectorAll('.madde').forEach(m=>m.classList.remove('su'));
  const son=[...A].reverse().find(a=>a.classList.contains('acik')); const mm=son&&son.closest('.madde'); if(mm)mm.classList.add('su');
  vurgula(sl,son);}
function vurgula(sl,son){const v=son&&son.dataset&&son.dataset.vurgu;
  // açılmış adımların andığı gizli şekil öğeleri görünür olur (cevap şekli soruyla birlikte görünmesin)
  const acik=new Set();adimlar(sl).filter(a=>a.classList.contains('acik')).forEach(a=>(a.dataset.vurgu||'').split(',').filter(Boolean).forEach(x=>acik.add(x)));
  sl.querySelectorAll('.vsvg').forEach(sv=>{sv.classList.toggle('odak',!!v);sv.querySelectorAll('g.vek').forEach(g=>{g.classList.toggle('on',!!v&&v.split(',').includes(g.dataset.ad));if(g.classList.contains('gizli'))g.classList.toggle('goster',acik.has(g.dataset.ad));});});}
function ileri(){const A=adimlar(S[si]),k=A.find(a=>!a.classList.contains('acik'));
  if(k){k.classList.add('acik');guncelle();if(k.scrollIntoView)0;return;} if(si<S.length-1)goster(si+1);}
function geri(){const A=adimlar(S[si]),k=[...A].reverse().find(a=>a.classList.contains('acik'));
  if(k){k.classList.remove('acik');guncelle();return;} if(si>0){goster(si-1);adimlar(S[si]).forEach(a=>a.classList.add('acik'));guncelle();}}
// iPad ve iPhone'da Safari, aşağı doğru kaydırmayı (aşağı ok çizmeyi de) "tam ekrandan çık" sayar ve sayfa bunu engelleyemez.
// Bu yüzden dokunmatik Apple cihazlarında tarayıcının tam ekranı hiç açılmaz. Çubuksuz görünüm için sayfa ana ekrandan (BFY Çekim) açılır.
const ELMA=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const AYRI=!!navigator.standalone||(window.matchMedia&&matchMedia('(display-mode: standalone)').matches);
function not(yazi){let n=document.getElementById('ipucu');if(!n){n=document.createElement('div');n.id='ipucu';document.body.appendChild(n);}n.textContent=yazi;n.style.opacity=1;clearTimeout(not.t);not.t=setTimeout(()=>{n.style.opacity=0;},6000);}
async function tamEkran(){if(ELMA){if(!AYRI)not('Tablette tam ekran için dersi ana ekrandaki BFY Çekim simgesinden aç. Orada çubuk olmaz, çizerken de kapanmaz.');return;}const d=document,e=d.documentElement;try{if(!(d.fullscreenElement||d.webkitFullscreenElement)){(e.requestFullscreen?await e.requestFullscreen():e.webkitRequestFullscreen&&e.webkitRequestFullscreen());}else{(d.exitFullscreen?await d.exitFullscreen():d.webkitExitFullscreen&&d.webkitExitFullscreen());}}catch(x){}}
// ---- Kalem: Apple Pencil (ya da ✎ açıkken fare) çizer, parmak dokunuşu ilerletir. Her slaytın çizimi ayrı saklanır. ----
const ink=document.getElementById('ink'),cx=ink.getContext('2d'),CIZ={};let renk='#1d3b8f',silgi=false,fare=false,akt=null,yut=false;
function inkCiz(){cx.clearRect(0,0,1920,1080);(CIZ[si]||[]).forEach(st=>{cx.globalCompositeOperation=st.s?'destination-out':'source-over';cx.strokeStyle=st.r;cx.lineWidth=st.s?28:st.w;cx.lineCap=cx.lineJoin='round';cx.beginPath();st.p.forEach((q,i)=>i?cx.lineTo(q[0],q[1]):cx.moveTo(q[0],q[1]));if(st.p.length===1)cx.lineTo(st.p[0][0]+.1,st.p[0][1]);cx.stroke();});cx.globalCompositeOperation='source-over';}
function nokta(e){const r=ink.getBoundingClientRect();return[(e.clientX-r.left)*1920/r.width,(e.clientY-r.top)*1080/r.height];}
const kalemMi=e=>e.pointerType==='pen'||(fare&&e.pointerType==='mouse');
// Kalem ~0,55 sn yerinde tutulursa çizgi düzleşir (yataya ve düşeye 5 derece kala oturur); uç, kalem kalkana kadar taşınabilir.
let duzT=0,duzA=null;
function duzKur(q){clearTimeout(duzT);duzA=q;duzT=setTimeout(()=>{if(!akt||akt.s||akt.duz)return;const a=akt.p[0],b=akt.p[akt.p.length-1];if(Math.hypot(b[0]-a[0],b[1]-a[1])<40)return;akt.duz=true;akt.p=[a,duzUc(a,b)];inkCiz();},550);}
function duzUc(a,b){const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),t=Math.atan2(dy,dx)*180/Math.PI,m=((t%90)+90)%90;if(m<5||m>85){const k=Math.round(t/90)*Math.PI/2;return[a[0]+L*Math.cos(k),a[1]+L*Math.sin(k)];}return b;}
// Canlı deney düğmeleri (data-etk) kalem katmanının altında kalır: dokunuş ya da tıklama onlara iletilir.
function etkBul(e){const el=document.elementsFromPoint(e.clientX,e.clientY).find(x=>x.closest&&x.closest('.sl.aktif [data-etk]'));return el?el.closest('[data-etk]'):null;}
ink.addEventListener('pointerdown',e=>{if(!kalemMi(e)||etkBul(e))return;e.preventDefault();ink.setPointerCapture(e.pointerId);akt={r:renk,w:4.5,s:silgi,p:[nokta(e)]};(CIZ[si]=CIZ[si]||[]).push(akt);duzKur(akt.p[0]);inkCiz();});
ink.addEventListener('pointermove',e=>{if(!akt||!kalemMi(e))return;e.preventDefault();const q=nokta(e);if(akt.duz){akt.p[1]=duzUc(akt.p[0],q);inkCiz();return;}const es=e.getCoalescedEvents?e.getCoalescedEvents():[];(es.length?es:[e]).forEach(c=>akt.p.push(nokta(c)));if(!duzA||Math.hypot(q[0]-duzA[0],q[1]-duzA[1])>14)duzKur(q);inkCiz();});
const bitir=e=>{clearTimeout(duzT);if(akt){akt=null;yut=true;setTimeout(()=>yut=false,350);}};ink.addEventListener('pointerup',bitir);ink.addEventListener('pointercancel',bitir);
ink.addEventListener('touchstart',e=>{const t=e.touches[0];if(t&&t.touchType==='stylus'&&!etkBul(t))e.preventDefault();},{passive:false});
sahne.addEventListener('click',e=>{if(yut||akt)return;const b=etkBul(e);if(b){if(!b.disabled)b.dispatchEvent(new CustomEvent('etk'));return;}ileri();});
document.querySelectorAll('#kalembar [data-r]').forEach(b=>b.onclick=e=>{e.stopPropagation();renk=b.dataset.r;silgi=false;document.querySelectorAll('#kalembar button').forEach(x=>x.classList.toggle('on',x===b||(x.id==='fare'&&fare)));});
document.getElementById('silgi').onclick=e=>{e.stopPropagation();silgi=!silgi;e.currentTarget.classList.toggle('on',silgi);};
document.getElementById('temizle').onclick=e=>{e.stopPropagation();CIZ[si]=[];inkCiz();};
document.getElementById('geriAl').onclick=e=>{e.stopPropagation();(CIZ[si]||[]).pop();inkCiz();};
addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key==='z'){e.preventDefault();(CIZ[si]||[]).pop();inkCiz();}});
document.getElementById('fare').onclick=e=>{e.stopPropagation();fare=!fare;e.currentTarget.classList.toggle('on',fare);};

document.getElementById('ileri').onclick=e=>{e.stopPropagation();ileri();};
document.getElementById('geri').onclick=e=>{e.stopPropagation();geri();};
document.getElementById('tam').onclick=e=>{e.stopPropagation();tamEkran();};
addEventListener('keydown',e=>{if(['ArrowRight',' ','PageDown','Enter'].includes(e.key)){e.preventDefault();ileri();}
  else if(['ArrowLeft','PageUp','Backspace'].includes(e.key)){e.preventDefault();geri();}
  else if(e.key==='f'||e.key==='F')tamEkran(); else if(e.key==='Home')goster(0);});
addEventListener('resize',olcek);
// Tablette yanlışlıkla yakınlaşma olmasın: iki parmakla ve çift dokunuşla büyütme kapalı. İkinci hızlı dokunuş yine normal dokunuş sayılır.
['gesturestart','gesturechange','gestureend','dblclick'].forEach(t=>document.addEventListener(t,e=>e.preventDefault(),{passive:false}));
document.addEventListener('touchmove',e=>{if(e.touches.length>1&&e.cancelable)e.preventDefault();},{passive:false});
let sonDok=0;document.addEventListener('touchend',e=>{const t=e.changedTouches[0],z=Date.now(),hizli=z-sonDok<400;sonDok=z;
  if(!hizli||!t||t.touchType==='stylus'||e.touches.length||!e.cancelable)return;e.preventDefault();
  const h=document.elementFromPoint(t.clientX,t.clientY);if(h)h.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,view:window,clientX:t.clientX,clientY:t.clientY}));},{passive:false});
// Yine de büyümüş kalırsa (ör. erişilebilirlik ayarı) sayfa kendini 1 kata döndürür.
if(window.visualViewport)visualViewport.addEventListener('resize',()=>{if(visualViewport.scale<1.02)return;clearTimeout(olcek.z);olcek.z=setTimeout(()=>{const m=document.querySelector('meta[name=viewport]'),c=m.content;m.content='width=device-width,initial-scale=1,minimum-scale=1,maximum-scale=1.0001,user-scalable=no';setTimeout(()=>{m.content=c;scrollTo(0,0);olcek();},60);},250);});
olcek();
(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>{document.body.classList.add('olcum');S.forEach(sigdir);document.body.classList.remove('olcum');goster(0);});
setTimeout(()=>{const ip=document.getElementById('ipucu');if(ip)ip.style.opacity=0;},5000);
if(ELMA&&AYRI)document.getElementById('tam').style.display='none';
