import numpy as np,subprocess,sys,json,os
R=44100;D=[3,4,4,6,3.5,6.5,5];T=np.cumsum([0]+D);SURE=float(T[-1]);N=int(SURE*R);mz=np.zeros((N+R*3,2));fx=np.zeros((N+R*3,2));vo=np.zeros(N+R*3);rg=np.random.default_rng(5)
def oku(p): return np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',p,'-ar','44100','-ac','1','-f','f32le','-']),np.float32).copy()
def ek(b,t,w,g=1,p=0):
    j=int(t*R);n=min(len(w),len(b)-j); 
    if n>0: b[j:j+n,0]+=w[:n]*g*min(1,1-p); b[j:j+n,1]+=w[:n]*g*min(1,1+p)
def t_(d): return np.arange(int(d*R))/R
def suz(x,a):  # basit alçak geçiren, FFT
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/R);return np.fft.irfft(X/(1+(f/a)**4),len(x))
hz=lambda m:440*2**((m-69)/12)
def pluck(m,d=.5):
    t=t_(d);f=hz(m);return sum(np.sin(2*np.pi*f*k*t+k)*np.exp(-t*(6+3.5*k))/k for k in range(1,7))*np.minimum(1,t*400)
def bas(m,d):
    t=t_(d);f=hz(m);return np.tanh(1.6*(np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t)))*np.minimum(1,t*200)*np.minimum(1,(d-t)*60)
def pad(ms,d):
    t=t_(d);w=sum(np.sin(2*np.pi*hz(m)*(1+e)*t+m)+.3*np.sin(4*np.pi*hz(m)*(1+e)*t) for m in ms for e in(-.002,.002));return w*np.minimum(1,t/.15)*np.minimum(1,(d-t)/.15)/len(ms)
t=t_(.28);KICK=np.sin(2*np.pi*(48*t+110*(1-np.exp(-t*38))/38))*np.exp(-t*13)
h=rg.standard_normal(3000);HAT=(h-suz(h,6500))*np.exp(-np.arange(3000)/420)
c=rg.standard_normal(9000);CLAP=(suz(c,5200)-suz(c,900))*np.exp(-np.arange(9000)/1500)
def vuv(d=.5,a=400,b=5200):
    n=int(d*R);x=rg.standard_normal(n);lo,hi=suz(x,a*2),suz(x,b);e=np.sin(np.pi*np.linspace(0,1,n)**1.6);return (hi*np.linspace(.2,1,n)+lo)*e
B=.5;AK=[(57,60,64,69),(53,57,60,65),(48,55,60,64),(55,59,62,67)]
SES=[0,.7,1,1,.75,1,.9]
i=0;tt=0
while tt<SURE-.01:
    sc=max(j for j in range(7) if T[j]<=tt+1e-6);k=AK[(i//4)%4];g=SES[sc];son=tt>SURE-1.2
    if sc or i>=2:
        ek(mz,tt,KICK,.62)
        if i%2: ek(mz,tt,CLAP,.17)
        for q in(.25,): ek(mz,tt+q,HAT,.12,.25)
        if g>=.9: ek(mz,tt+.125,HAT,.05,-.3);ek(mz,tt+.375,HAT,.05,-.3)
        for q,l in((.0,.22),(.25,.2)): ek(mz,tt+q,bas(k[0]-24+(12 if q and i%4==3 else 0),l),.2)
    for q in range(4): ek(mz,tt+q*.125,pluck(k[(i*4+q*3)%4]+12*((q+i)%3==0)+(12 if sc in(3,5) else 0)),.085*(.6+.4*(q==0)),(-1)**q*.35)
    if i%4==0: ek(mz,tt,pad(k,min(2.1,SURE-tt)),.055)
    i+=1;tt+=B
for x in T[1:-1]: ek(fx,x-.28,vuv(.55),.5)
def cin(m): t=t_(.5);return (np.sin(2*np.pi*hz(m)*t)+.4*np.sin(2*np.pi*hz(m)*2.01*t))*np.exp(-t*9)*np.minimum(1,t*600)
def tik(): t=t_(.05);return np.sin(2*np.pi*1500*t)*np.exp(-t*90)
P=[(T[1]+.5,81),(T[1]+2.45,76),(T[2]+2,79),(T[4]+1.6,76),(T[5]+.8,76),(T[5]+2.45,79),(T[5]+5.05,83),(T[6]+1.3,81)]
for x,m in P: ek(fx,x,cin(m),.16)
for x in(.85,2.0,T[5]+4.15): ek(fx,x,tik(),.35)
for q,m in enumerate((76,81,85)): ek(fx,T[5]+4.7+q*.08,cin(m),.15)
for q in range(4): ek(fx,T[2]+.15+q*.28,vuv(.3,900,7000),.22,(-1)**q*.4)
x=suz(rg.standard_normal(int(2.6*R)),420);ek(fx,T[3]+.2,x*np.minimum(1,t_(2.6)*3)*np.minimum(1,(2.6-t_(2.6))*2),.42,-.3)      # roket
t=t_(.5);ek(fx,T[3]+.75,np.sin(2*np.pi*(1700*t-1200*t*t))*np.exp(-t*7),.1,.3)
K='/home/user/benfizikyapamiyorum-site/bfy-tire-skid.wav';w=oku(K);w=w[int(.2*R):][:len(t_(2.3))]/np.abs(w).max();ek(fx,T[3]+3.8,w*np.minimum(1,t_(2.3)*8)[:len(w)]*np.minimum(1,(2.3-t_(2.3))*3)[:len(w)],.3)
# ses varsa: ses.json [[dosya, başlangıç], ...]
if os.path.exists('ses.json'):
    for f,a in json.load(open('ses.json')): w=oku(f);j=int(a*R);vo[j:j+len(w)]+=w/np.abs(w).max()*.9
M=os.environ.get('MUZIK','1')  # 0: müziksiz, yalnız konuşma + efekt; ses: yalnız konuşma
if M!='1': mz=mz*0
if M=='ses': fx=fx*0
e=np.convolve(np.abs(vo),np.ones(4410)/4410,'same');du=(1-.86*np.minimum(1,e/.025))[:,None]
m=((mz+fx)*du*.9+vo[:,None])[:N];f=int(.9*R);m[-f:]*=np.linspace(1,0,f)[:,None]**1.5;m=m/np.abs(m).max()*.9
(m*32767).astype('<i2').tofile('s.raw')
# sabit kazanç + tepe sınırlayıcı: loudnorm ve tanh konuşmayı bozuyordu
G='-f s16le -ar 44100 -ac 2 -i s.raw'
o=subprocess.run(f'ffmpeg -hide_banner {G} -af ebur128 -f null -',shell=True,capture_output=True,text=True).stderr
k=-15-float(o.split('Summary')[1].split('I:')[1].split()[0])
subprocess.run(f'ffmpeg -v error -y {G} -af volume={k}dB,alimiter=limit=0.8:level=0:attack=3:release=60 -ar 48000 s.wav',shell=True,check=True);print('ses',SURE,'kazanç',round(k,1))
