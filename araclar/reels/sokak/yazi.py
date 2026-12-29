import numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
from post import renk
F=lambda b,w=800: ImageFont.truetype(f'pjs{w}.ttf',b)
TUR=(255,138,61);BE=(255,255,255);SAR=(255,208,96)
def koyu(i,ust=.62,alt=.6):
    w,h=i.size; y=np.arange(h)/h; a=np.maximum(ust*np.clip(1-y/.36,0,1)**1.2,alt*np.clip((y-.72)/.28,0,1)**1.1); x=np.asarray(i).astype(float)*(1-a[:,None,None]); return Image.fromarray(x.astype('uint8'))
def golge(i,ciz,r=14,k=.75):
    m=Image.new('RGBA',i.size); ciz(ImageDraw.Draw(m)); s=Image.new('RGBA',i.size); s.putalpha(m.split()[3].filter(ImageFilter.GaussianBlur(r)).point(lambda v:int(v*k))); o=i.convert('RGBA'); o.alpha_composite(s); o.alpha_composite(m); return o.convert('RGB')
def satir(d,x,y,par,f,ara=0):
    for t,c in par: d.text((x,y),t,font=f,fill=c); x+=d.textlength(t,font=f)
def panel(n,baslik,acik,hiz,yol,son=None):
    def c(d):
        d.rounded_rectangle((72,262,192,322),16,fill=TUR); d.text((132,292),f'{n}/6',font=F(36),fill=(30,16,6),anchor='mm')
        y=340
        for b in baslik: d.text((70,y),b,font=F(94),fill=BE); y+=100
        y+=16
        for s in acik: satir(d,74,y,s,F(41,700)); y+=56
        for k in range(6):
            x=72+k*82; d.rounded_rectangle((x,1476,x+72,1488),6,fill=TUR if k<n else (255,255,255,70))
        d.text((72,1506),hiz,font=F(58),fill=BE); w=d.textlength(hiz,font=F(58)); d.text((80+w,1531),'km/h',font=F(30,700),fill=(225,232,230))
        d.text((330,1506),yol,font=F(58),fill=BE); w=d.textlength(yol,font=F(58)); d.text((338+w,1531),'m yol',font=F(30,700),fill=(225,232,230))
    return c
Y=lambda s,v=(236,241,240):(s,v)
def yukle(ad,k): return renk(np.load(f'r/{ad}.npy'),k,1.15)
def im(a): return Image.fromarray((np.clip(a,0,1)*255).astype('uint8'))
def halka(a,b,pos,R,merkez=(0,0)):
    d=np.hypot(pos[...,0]-merkez[0],pos[...,1]-merkez[1]); d=np.where(np.abs(pos).sum(2)<1e-6,1e4,d); m=1/(1+np.exp((d-R)/.05)); o=a*(1-m[...,None])+b*m[...,None]
    yer=(pos[...,2]<.35)*1.; g=np.exp(-((d-R)/.05)**2)*1.5+np.exp(-((d-R)/.30)**2)*.55; g=g*np.where(yer>0,1,.35)*(d<60); g3=np.repeat(g[...,None],3,2)*np.array([1,.93,.82]); from post import bl; o=o+g3+bl(g3,14)*.9+bl(g3,46)*.55; return np.clip(o,0,1)
if __name__=='__main__':
    # 1 kapak
    i=koyu(im(yukle('h6',6)),.55,.35)
    def c(d):
        d.text((540,300),'BU SAHNEYİ',font=F(98),fill=BE,anchor='ma'); d.text((540,404),'FİZİK',font=F(210),fill=SAR,anchor='ma'); d.text((540,634),'YAPTI',font=F(98),fill=BE,anchor='ma')
    golge(i,c,20).save('kare1.png')
    # 2 oyuncak + yanlış cümle
    i=im(yukle('h0',0))
    def c(d):
        d.rounded_rectangle((70,330,1010,590),30,fill=(14,17,18,238)); f=F(66,700); d.text((116,364),'“Fizik gerçek hayatta',font=f,fill=BE); d.text((116,456),'işe yaramaz.”',font=f,fill=BE)
        for y,x in((411,116+d.textlength('“Fizik gerçek hayatta',font=f)),(503,116+d.textlength('işe yaramaz.”',font=f))): d.line((100,y+2,x+16,y-4),fill=(240,52,40),width=11)
    golge(i,c,18,.5).save('kare2.png')
    # 3 halka: kuru → ıslak
    pos=np.load('r/hp.npy'); i=koyu(im(halka(yukle('h1',1),yukle('h2',2),pos,4.35,(.6,0))))
    golge(i,panel(2,['Islak zemin'],[[Y('Su, asfaltın pürüzünü örter.')],[Y('Işık dağılmaz, '),Y('düzgün',TUR),Y(' yansır.',(150,165,162))]],'54','18')).save('kare3.png')
    # 4 hareket
    i=koyu(im(yukle('h6',5)))
    golge(i,panel(5,['Hareket'],[[Y('Kamera 1/60 saniye bakar.')],[Y('Araba o sürede '),Y('25 cm',TUR),Y(' gider.')]],'54','63')).save('kare4.png')
