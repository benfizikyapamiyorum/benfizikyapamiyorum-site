# 2B laboratuvarların içerik dosyalarında ortak parçalar
from __main__ import ik, takim, DEFTER
def cubuk(yazi, hiz, simge='oynat'): return f'<button type="button" class="dg ana" id="btn-go">{ik(simge)}<span>{yazi}</span></button><button type="button" class="dg" id="btn-adim" title="Biraz ilerlet" aria-label="Biraz ilerlet">{ik("adim")}</button>' + takim('hiz', 'Zaman hızı', hiz)
def sec2(ad, L): return takim(ad, 'Grafik', L)
def graf(baslik, sinif='', sag=''): return f'<div class="kayit tek" data-yer="kesfet olc gorev"><section><header><h3>{baslik}</h3>{sag}</header><canvas id="graph" class="{sinif}" aria-label="{baslik}"></canvas></section></div>'
DEF = '<div class="kayit tek" data-yer="olc">' + DEFTER + '</div>'
def devam(L, sinif, lab, urun=None): return 'Devamı: ' + ', '.join(f'<a href="{a}">{b}</a>' for a, b in L) + (f', <a href="{sinif}-sinif-fizik-paketi.html" data-bfy-event="lab_product" data-bfy-lab="{lab}">Yapabilirim {sinif}</a>' if sinif else '') + '.'
