import numpy as np,sys
from PIL import Image,ImageFilter
from scipy.ndimage import gaussian_filter
def bl(a,r): return gaussian_filter(a,(r,r,0),truncate=3)
def bl_(a,r):
    o=np.empty_like(a)
    for c in range(3): o[...,c]=np.asarray(Image.fromarray(a[...,c].astype(np.float32),'F').filter(ImageFilter.GaussianBlur(r))) 
    return o
def aces(x): return np.clip((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0,1)
def renk(a,k,poz=1.,tohum=0):
    a=np.nan_to_num(a)*poz; h,w=a.shape[:2]
    if k==0:
        o=np.clip(aces(a*.95),0,1)**(1/2.2); L=o.mean(2,keepdims=True); return np.clip(L+(o-L)*1.55,0,1)
    if k>=6:
        s=w/1080; p=np.clip(a-1.0,0,14); a=a+.10*bl(p,8*s)+.07*bl(p,30*s)+.05*bl(p,90*s)
        L=a.mean(2,keepdims=True); g=np.clip(1-L*3.2,0,1); a=a*(1+g*(np.array([-.30,.02,.24])))+g*np.array([.0,.0022,.0042]); i=np.clip(L*1.2,0,1); a=a*(1+i*np.array([.12,.0,-.16]))
    o=aces(a)**(1/2.2)
    if k>=6:
        o=np.clip((o-.045)*1.09,0,1); o=o+(o-.42)*.30*(1-abs(o-.5)*1.7).clip(0,1)*1.0; o=np.clip(o,0,1); L=o.mean(2,keepdims=True); o=np.clip(L+(o-L)*1.18,0,1); y,x=np.mgrid[0:h,0:w]; d=np.hypot((x/w-.5)*1.1,(y/h-.5)); o*=(1-.55*np.clip(d-.28,0,1)**1.6*2)[...,None]; r=np.random.default_rng(tohum); o+=(r.normal(0,1,(h,w,1))*.010+r.normal(0,1,(h,w,3))*.004)*(1.1-o)
    return np.clip(o,0,1)
if __name__=='__main__':
    for q in sys.argv[2:]:
        ad,k=q.split(':'); Image.fromarray((renk(np.load(f'r/{ad}.npy'),int(k),float(sys.argv[1]))*255).astype('uint8')).save(f'r/{ad}.png')
