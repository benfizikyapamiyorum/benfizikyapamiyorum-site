import numpy as np,json,subprocess,sys
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageEnhance
from multiprocessing import Pool
FPS=30
# ad, kare sayısı, tutma (sn), yazılar: (ad, başlangıç)
SAY=dict(a=69,h=63,b=99,c=132,d=126,e=153,f=153,g=135); hs={k:json.load(open(f'r/{k}.json')) for k in SAY if k!='g'}
DUR={k:next(i for i,q in enumerate(hs[k]) if q[0]<.05)/FPS for k in 'cdef'}  # durduğu an
SH=[('a',69,0,[('a1',-1)]),('h',63,0,[('a1',-1)]),('b',99,0,[('b1',.05),('b2',1.5)]),('c',132,0,[('c1',.05),('c2',DUR['c'])]),('d',126,0,[('d1',.05),('d2',DUR['d'])]),('e',153,0,[('e1',.05),('e2',DUR['e']),('e3',DUR['e']+.45)]),('f',153,0,[('f1',.05),('f2',DUR['f'])]),('g',135,0,[('g1',.05),('g2',.35)])]
AT={a[0]:t for a,t in zip(SH,np.cumsum([0]+[x[1]/FPS for x in SH]))}
T=[];t=0
for a,n,h,_ in SH: T.append(t); t+=n/FPS+h
SURE=t; F=ImageFont.truetype('pj.ttf',46); F2=ImageFont.truetype('pj.ttf',30)
OV={k:Image.open(f'ov/{k}.png').convert('RGBA') for s in SH for k,_ in s[3]}; M=Image.open('ov/m.png').convert('RGBA')
G=Image.new('L',(1,1920)); 
for y in range(1920): G.putpixel((0,y),int(178*max(0,1-y/760)**.8) if y<760 else 0)
G=G.resize((1080,1920)); K=Image.new('RGB',(1080,1920),(8,26,21))
mask=Image.new('L',(540,1080),0); ImageDraw.Draw(mask).rounded_rectangle((0,0,539,1079),44,fill=255)
rng=np.random.default_rng(3); DR=rng.random((150,3))
def koy(im,o,k,dy=0):
    if k<=0:return
    o2=o if k>=1 else Image.merge('RGBA',(*o.split()[:3],o.getchannel('A').point(lambda v:int(v*k)))); im.paste(o2,(0,int(dy)),o2)
def kare(i):
    tt=i/FPS; si=max(j for j in range(len(SH)) if T[j]<=tt+1e-6); a,n,h,ov=SH[si]; u=tt-T[si]; fi=min(n-1,round(u*FPS))
    if a=='g':
        im=Image.open('r/f/0128.jpg').filter(ImageFilter.GaussianBlur(26)); im=ImageEnhance.Brightness(im).enhance(.42)
        z=1+.05*u/4.5; W=round(1080*z); ph=Image.open(f'r/g/{fi:04d}.jpg').convert('RGB'); y=490+60*max(0,1-u/.35)**2; L=Image.new('RGB',(620,1160),(12,16,17)); L.paste(ph.resize((540,1080),Image.LANCZOS),(40,40),mask); A=Image.new('L',(620,1160),0); ImageDraw.Draw(A).rounded_rectangle((28,28,591,1131),56,fill=255); q=(1/z,0,540-540/z,0,1/z,0); m=lambda im_,c:im_.transform((1080,1920),Image.AFFINE,(1/z,0,310-540/z,0,1/z,580-(y+540)/z),Image.BICUBIC,fillcolor=c); im.paste(m(L,(0,0,0)),(0,0),m(A,0))
    else:
        im=Image.open(f'r/{a}/{fi:04d}.jpg').convert('RGB')
        z=1+.012*min(1,u/4); 
        if h and u*FPS>n-1: pass
        im.paste(K,(0,0),G)
        if a=='f':
            L=Image.new('RGBA',im.size,(0,0,0,0)); d=ImageDraw.Draw(L)
            for x,y,k in DR:
                y0=((y+tt*(1.5+k))%1)*2100-100; x0=x*1080; l=46+44*k; d.line((x0,y0,x0-5,y0+l),fill=(225,236,240,int(60+50*k)),width=2)
            im.paste(L,(0,0),L)
    koy(im,M,1)
    for k,s in ov:
        w=(u-s)/.22; e=min(1,max(0,w)); koy(im,OV[k],e,26*(1-e)**2)
    if a!='g':
        v=hs[a][fi][0]*3.6; stop=[s for k,s in ov if k.endswith('2')]
        if a in 'ah' or (a in 'cdef' and u<stop[0]):
            y=530 if a in 'ahf' else 430; d=ImageDraw.Draw(im); m=f'{v:.0f}'; w=F.getlength(m); w2=F2.getlength('km/sa'); W=w+w2+64
            P=Image.new('RGBA',im.size,(0,0,0,0)); dd=ImageDraw.Draw(P); dd.rounded_rectangle((70,y,70+W,y+76),20,fill=(10,28,24,215)); im.paste(P,(0,0),P); d.text((94,y+36),m,font=F,fill='#fff',anchor='lm'); d.text((94+w+14,y+42),'km/sa',font=F2,fill='#c9d8d1',anchor='lm')
    im.convert('RGB').save(f'son/{i:04d}.jpg',quality=95); return 1
def oku(p):
    b=subprocess.check_output(['ffmpeg','-v','error','-i',p,'-ar','44100','-ac','1','-f','f32le','-']); return np.frombuffer(b,np.float32).copy()
def ses():
    R=44100; N=int(SURE*R); vo=np.zeros(N+R*3); fx=np.zeros(N+R*3); mz=np.zeros(N+R*3); D='/home/user/benfizikyapamiyorum-site/'
    # pro ses: 8 parça (5. cümle ikiye bölünür: "tam çizgide" araba durunca)
    vs=[.1,AT['b']+.25,AT['c']+.3,AT['d']+.6,AT['e']+.35,AT['e']+DUR['e']-.12,AT['f']+.1,AT['g']+.35]
    ham=[oku(f'vo/pro-{i}.wav') for i in range(1,9)]; tepe=max(np.abs(w).max() for w in ham)
    for i,(s,w) in enumerate(zip(vs,ham),1):
        w=w/tepe*(0 if 'sessiz' in sys.argv else .9); j=int(s*R); vo[j:j+len(w)]+=w; print(i,round(s,2),round(s+len(w)/R,2))
    def dongu(w,n,cf=6000):
        w=w/np.abs(w).max(); c=w.copy(); r=np.linspace(0,1,cf); b=c[:-cf].copy(); b[:cf]=b[:cf]*r+c[-cf:]*(1-r); return np.tile(b,n//len(b)+1)[:n]
    E=dongu(oku(D+'bfy-sahin-load-steady.wav'),N); I=dongu(oku(D+'bfy-sahin-idle-steady.wav'),N); L=dongu(oku(D+'bfy-tire-skid.wav'),N)
    gm=np.zeros(int(SURE*FPS)+2); gi=gm.copy(); gl=gm.copy(); gy=gm.copy()
    for i in range(len(gm)):
        tt=i/FPS; si=max(j for j in range(len(SH)) if T[j]<=tt+1e-6); a,n,h,_=SH[si]; f=min(n-1,round((tt-T[si])*FPS))
        if a=='g': gi[i]=.04; gm[i]=.12 if f>72 else 0; gy[i]=.05; gl[i]=.08 if f>131 else 0
        else:
            v,x,DD,fz=hs[a][f]; gm[i]=.3 if fz!='fren' and v>1 else .0; gi[i]=.12; gl[i]=(.16 if a=='f' else .42)*min(1,v/5) if fz=='fren' else 0; gy[i]=.09 if a=='f' else 0
    x=np.arange(N)/R*FPS; y=np.arange(len(gm)); k=np.ones(5)/5
    q=lambda g:np.interp(x,y,np.convolve(g,k,'same')); fx[:N]+=E*q(gm)+I*q(gi)+L*q(gl)
    ns=np.random.default_rng(1).standard_normal(N); ns=np.convolve(ns,np.ones(5)/5,'same'); fx[:N]+=ns*q(gy)*.8
    def nota(b,s,f,d,g,tur='s'):
        n=int(d*R); t_=np.arange(n)/R; w=np.sin(2*np.pi*f*t_)+(.35*np.sin(4*np.pi*f*t_) if tur!='s' else 0); j=int(s*R)
        if j+n<len(b): b[j:j+n]+=w*np.exp(-t_*5/d)*g*np.minimum(1,t_*300)
    for s,fr in [(AT['c']+DUR['c'],[247,196]),(AT['d']+DUR['d'],[330,330]),(AT['e']+DUR['e'],[659,880,1318]),(AT['f']+DUR['f'],[247,196])]:
        for i,f in enumerate(fr): nota(fx,s+i*.09,f,.5,.16,'b')
    b=60/108; s=0; i=0; bas=[55,55,65.4,49]
    while s<SURE:
        n=int(.22*R); t_=np.arange(n)/R; w=np.sin(2*np.pi*(46*t_+ 60*(1-np.exp(-t_*32))/32*1.0))*np.exp(-t_*17); j=int(s*R); mz[j:j+n]+=w*.5
        nota(mz,s+b/2,bas[(i//4)%4]*2,.32,.13,'b'); h=np.random.default_rng(i).standard_normal(1500)*np.exp(-np.arange(1500)/260); h=np.diff(h,prepend=0); j=int((s+b/2)*R); mz[j:j+1500]+=h*.05
        if i%2: nota(mz,s,[220,261.6,329.6,392][(i//2)%4],.5,.05,'b')
        s+=b;i+=1
    en=np.convolve(np.abs(vo),np.ones(4410)/4410,'same'); duck=1-.86*np.minimum(1,en/.05)
    B_=(fx*1.2+mz*.65)*duck; print('konuşma-fon dB',[round(20*np.log10(vo[int((s+.1)*R):int((s+.9)*R)].std()/B_[int((s+.1)*R):int((s+.9)*R)].std()),1) for s in vs])
    m=(vo*1.0+(fx*1.2+mz*.65)*duck)[:N]; fo=int(.35*R); m[-fo:]*=np.linspace(1,0,fo); m=np.tanh(m*1.15)/np.abs(np.tanh(m*1.15)).max()*.93
    (m*32767).astype('<i2').tofile('ses.raw'); subprocess.run('ffmpeg -v error -y -f s16le -ar 44100 -ac 1 -i ses.raw -af loudnorm=I=-15:TP=-1.5:LRA=9 -ar 48000 -ac 2 ses.wav',shell=True,check=True)
if __name__=='__main__':
    import os,shutil; shutil.rmtree('son',ignore_errors=True); os.makedirs('son'); n=int(SURE*FPS); print('süre',SURE,n)
    kk=[int(a) for a in sys.argv[1].split(',')] if len(sys.argv)>1 else range(n)
    with Pool(4) as p: p.map(kare,kk,chunksize=8)
    if len(sys.argv)<2:
        ses(); subprocess.run('ffmpeg -v error -y -framerate 30 -i son/%04d.jpg -i ses.wav -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -shortest -movflags +faststart BFY-Sahin-Fren-Reels.mp4',shell=True,check=True)
