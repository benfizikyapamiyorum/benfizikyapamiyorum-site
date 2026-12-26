import urllib.parse,subprocess
L=["Şahin yetmiş iki kilometre hızla gidiyor. Işık kırmızı!","Kaç metre kala frene basarsın?","On beş metre kala basarsan, çizgiyi geçersin.","Kırk metre kala basarsan, erken durursun.","Yirmi beş metre kala basarsan, tam çizgide!","Peki yol ıslaksa? Yirmi beş metre yetmez.","Kaç metre gerekir? Yoruma yaz, oyunda dene!"]
for i,t in enumerate(L,1):
    u='https://translate.googleapis.com/translate_tts?ie=UTF-8&tl=tr&client=gtx&q='+urllib.parse.quote(t)
    subprocess.run(['curl','-s','-A','Mozilla/5.0','-o',f'vo/{i}.mp3',u],check=True)
    subprocess.run(f'ffmpeg -v error -y -i vo/{i}.mp3 -af "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,atempo=1.12" -ar 44100 -ac 1 vo/{i}.wav',shell=True,check=True)
    print(i,subprocess.check_output(f'ffprobe -v error -show_entries format=duration -of csv=p=0 vo/{i}.wav',shell=True).decode().strip(),t)
