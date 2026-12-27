import subprocess,numpy as np,sys
w,h=270,480
b=np.frombuffer(subprocess.check_output(f'ffmpeg -v error -i {sys.argv[1]} -vf scale={w}:{h},format=gray -f rawvideo -',shell=True),np.uint8).reshape(-1,h,w).astype(np.float32)
d=np.abs(np.diff(b,axis=0)).mean((1,2));print('kare',len(b),'en az hareket',d.min().round(3),'sn',d.argmin()/30,'| donuk',(d<.03).sum())
