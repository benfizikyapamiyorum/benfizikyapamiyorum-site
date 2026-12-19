#!/usr/bin/env python3
"""Takip'teki "Hedef bölüm" verisini üretir: veri/yks-hedef-netler.json
   Kaynak: YÖK Atlas "Net Sihirbazı" (yerleşen son adayın ders ders netleri), yokatlas.yok.gov.tr/api/netler/search
   Kullanım:  python3 araclar/takip/hedef_veri.py 2025              -> YÖK Atlas'tan indirir (yavaş, ~45 istek)
              python3 araclar/takip/hedef_veri.py 2025 --ham x.json -> önceden indirilmiş ham dosyadan üretir
   Her yıl yerleştirme netleri açıklanınca yeni yılla çalıştır, takip.js içindeki HEDEF_VERI sürümünü artır.
   Biçim: u = üniversite adları, p = program adları, t = puan türleri,
          r = [kılavuz kodu, üni sırası, program sırası, tür sırası, TYT Tr, Sos, Mat, Fen, AYT/YDT netleri…]
          netler 4 ile çarpılmış tam sayıdır; satırlar taban puana göre büyükten küçüğe sıralıdır."""
import json, os, sys, time, urllib.request

kok = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
yil = int(sys.argv[1]) if len(sys.argv) > 1 and sys.argv[1].isdigit() else 2025
TURLER = ['SAY', 'EA', 'SÖZ', 'DİL', 'TYT']
AYT = {'SAY': ['aytMatNet', 'aytFizNet', 'aytKimNet', 'aytBioNet'],
       'EA': ['aytMatNet', 'aytTdeNet', 'aytTrh1Net', 'aytCog1Net'],
       'SÖZ': ['aytTdeNet', 'aytTrh1Net', 'aytCog1Net', 'aytTrh2Net', 'aytCog2Net', 'aytFelNet', 'aytDinNet'],
       'DİL': ['ydtYdilNet'], 'TYT': []}

def indir():
    out = []
    def sor(f, sayfa):
        istek = urllib.request.Request('https://yokatlas.yok.gov.tr/api/netler/search',
            data=json.dumps({'filters': f, 'page': sayfa, 'size': 500}).encode(),
            headers={'Content-Type': 'application/json', 'User-Agent': 'Mozilla/5.0'})
        for i in range(4):
            try: return json.load(urllib.request.urlopen(istek, timeout=60))
            except Exception as e: print('yeniden deneniyor:', e, file=sys.stderr); time.sleep(5 * (i + 1))
        raise SystemExit('YÖK Atlas yanıt vermedi')
    for bt, turler in [(46, ['SAY', 'EA', 'SÖZ', 'DİL']), (47, ['TYT'])]:
        for t in turler:
            s = 0
            while True:
                d = sor({'puanTuru': t, 'yil': yil, 'birimTuruId': bt}, s)
                out += d['content']
                if d['last'] or not d['content']: break
                s += 1; time.sleep(1.5)
    return out

ham = json.load(open(sys.argv[sys.argv.index('--ham') + 1], encoding='utf-8')) if '--ham' in sys.argv else indir()
ham = [x for x in ham if x.get('yil') == yil and x.get('puanTuru') in TURLER and x.get('tytTrkNet') is not None]
assert len(ham) > 15000, ('beklenenden az program', len(ham))
ham.sort(key=lambda x: -(x.get('tabanPuan') or 0))
U, P, Ui, Pi, R = [], [], {}, {}, []
def sira(L, I, v):
    if v not in I: I[v] = len(L); L.append(v)
    return I[v]
q = lambda v: round((v or 0) * 4)
for x in ham:
    t = x['puanTuru']
    R.append([x['kilavuzKodu'], sira(U, Ui, x['universiteAdi'].strip()), sira(P, Pi, x['birimAdi'].strip()), TURLER.index(t),
              q(x['tytTrkNet']), q(x['tytSosNet']), q(x['tytMatNet']), q(x['tytFenNet'])] + [q(x.get(a)) for a in AYT[t]])
veri = {'yil': yil, 'kaynak': 'YÖK Atlas · yerleşen son adayın netleri', 't': TURLER, 'u': U, 'p': P, 'r': R}
hedef = os.path.join(kok, 'veri', 'yks-hedef-netler.json')
os.makedirs(os.path.dirname(hedef), exist_ok=True)
json.dump(veri, open(hedef, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('yazıldı:', os.path.relpath(hedef, kok), '·', len(R), 'program ·', len(U), 'üniversite ·', round(os.path.getsize(hedef) / 1024), 'KB')
