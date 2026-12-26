import sys,subprocess,numpy as np
sys.path.insert(0,'asr/py'); import sherpa_onnx as so
D='asr/'+__import__('os').popen('ls asr | grep sherpa-onnx-w').read().strip()+'/small-'
r=so.OfflineRecognizer.from_whisper(encoder=D+'encoder.int8.onnx',decoder=D+'decoder.int8.onnx',tokens=D+'tokens.txt',language='tr',num_threads=4)
def y(f,a=0,b=99):
    x=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-ss',str(a),'-t',str(b-a),'-i',f,'-ar','16000','-ac','1','-f','f32le','-']),np.float32); s=r.create_stream(); s.accept_waveform(16000,x); r.decode_stream(s); return s.result.text
for i in range(1,9): print(i,y(f'vo/pro-{i}.wav'))
f='BFY-Sahin-Reels-SON.mp4'
for a,b in [(0,4.4),(4.4,7.7),(7.7,12.1),(12.1,16.3),(16.3,21.4),(21.4,26.5),(26.5,31)]: print('film',a,y(f,a,b))
