"""Harita verisinden oyun şehri üretir (Overture Maps / OpenStreetMap, ODbL).
Girdi: <klasör>/{segment,building,infrastructure,land_use,land}.parquet  Çıktı: sehir/<ad>.json
python3 araclar/sehir/veri.py <parquet klasörü>
Yol genişlikleri sınıfa göre, kat sayıları (veride yoksa) taban alanına göre TAHMİNDİR."""
import sys, os, math, json, random
import pyarrow.parquet as pq
from shapely import wkb, STRtree
from shapely.geometry import box, Point, LineString, Polygon, MultiPolygon
from shapely import transform
from shapely.ops import unary_union
import numpy as np
K = sys.argv[1]; AD = 'serdivan'
LA, LO = 40.77625, 30.3655; X0, X1, N0, N1 = -340, 340, -500, 450
kx, ky = 111320 * math.cos(math.radians(LA)), 110950
random.seed(54)
yer = lambda g: transform(g, lambda p: np.column_stack([(p[:, 0] - LO) * kx, -(p[:, 1] - LA) * ky]))   # x doğu, z güney (üç boyutlu sahneyle aynı)
B = box(X0, -N1, X1, -N0)
def oku(t): return [(x, yer(wkb.loads(x['geometry']))) for x in pq.read_table(f'{K}/{t}.parquet').to_pylist()]
def adi(x): return (x.get('names') or {}).get('primary') or ''
def poli(g): return [p for p in (g.geoms if hasattr(g, 'geoms') else [g]) if isinstance(p, Polygon) and p.area > .6]
def cizgi(g): return [p for p in (g.geoms if hasattr(g, 'geoms') else [g]) if isinstance(p, LineString) and p.length > .3]
r2 = lambda p: [round(p[0], 2), round(p[1], 2)]
def duz(c): return [v for p in c for v in r2(p)]
def cik(g, tol): return [[duz(p.exterior.coords[:-1])] + [duz(i.coords[:-1]) for i in p.interiors if Polygon(i).area > 2] for q in poli(g) for p in poli(q.simplify(tol))]

GEN = {'primary': 8.6, 'secondary': 10.4, 'tertiary': 8.8, 'residential': 6.6, 'living_street': 5.6, 'unclassified': 6.4, 'unknown': 4, 'service': 4.2}
yol = []
for x, g in oku('segment'):
    if x['subtype'] != 'road' or not g.intersects(B): continue
    g = g.intersection(B.buffer(60)); s = x['class']
    if s not in GEN and s not in ('pedestrian', 'footway', 'cycleway'): continue
    tek = any(a['access_type'] == 'denied' and (a.get('when') or {}).get('heading') for a in x['access_restrictions'] or [])
    link = x['subclass'] == 'link' or any('is_link' in (f['values'] or []) for f in x['road_flags'] or [])
    w = GEN.get(s, 2.4)
    if s == 'secondary' and tek: w = 7.6
    if s == 'tertiary' and tek: w = 7.4
    if s in ('residential', 'living_street') and tek: w = 5.6
    if link: w = 5.4
    for q in cizgi(g): yol.append(dict(s=s, ad=adi(x), tek=tek, link=link, w=w, g=q))
ARAC = [y for y in yol if y['s'] in GEN]; ANA = [y for y in ARAC if y['s'] in ('primary', 'secondary', 'tertiary')]
binaH = [(x, g if g.is_valid else g.buffer(0)) for x, g in oku('building') if g.intersects(B)]
BU = unary_union([g for _, g in binaH])
yuzey = unary_union([y['g'].buffer(y['w'] / 2, quad_segs=6) for y in ARAC]).buffer(3.2, quad_segs=5).buffer(-3.2, quad_segs=5).difference(BU.buffer(.6, join_style='mitre'))   # kapama: köşeler yuvarlanır
anaY = unary_union([y['g'].buffer(y['w'] / 2 + 3.4) for y in ANA]); araY = unary_union([y['g'].buffer(y['w'] / 2 + 1.7) for y in ARAC if y['s'] not in ('service', 'unknown')])
yaya = unary_union([y['g'].buffer(1.3) for y in yol if y['s'] not in GEN])
kal = unary_union([anaY, araY, yaya]).buffer(1, quad_segs=3).buffer(-1, quad_segs=3).difference(yuzey).difference(BU)
yesil = unary_union([g.buffer(0) for x, g in oku('land_use') if x['class'] in ('grass', 'park', 'playground', 'pitch') and g.intersects(B) and g.area > 4]).difference(yuzey).difference(BU).difference(kal)
otopark = unary_union([g.buffer(0) for x, g in oku('infrastructure') if x['class'] == 'parking' and g.intersects(B) and g.area > 40]).difference(BU).difference(yuzey)
yesil = yesil.difference(otopark)

# --- şerit çizgileri: kavşaklarda kesilir
agac = STRtree([y['g'] for y in ARAC]); CZ = []
def kes(L, bosluk, dolu):
    a = 0
    while a < L.length: 
        b = min(L.length, a + dolu)
        if b - a > .8: p, q = L.interpolate(a), L.interpolate(b); CZ.append([round(v, 2) for v in (p.x, p.y, q.x, q.y)])
        a += dolu + bosluk
for y in ANA:
    ot = [ARAC[i] for i in agac.query(y['g'].buffer(12)) if ARAC[i] is not y and not (ARAC[i]['ad'] == y['ad'] and y['ad'] and ARAC[i]['tek'] == y['tek'])]
    k = unary_union([o['g'].buffer(o['w'] / 2 + 1.2) for o in ot if o['s'] not in ('service', 'unknown')]) if ot else None
    def ayir(L): return cizgi(L.difference(k)) if k is not None else [L]
    if y['w'] > 6 and y['ad']:
        for L in ayir(y['g']): kes(L, 4.5, 3) if y['tek'] else kes(L, 0, 6)
        for s in (1, -1):
            for L in ayir(y['g'].parallel_offset(y['w'] / 2 - .35, 'left' if s > 0 else 'right')) if y['g'].length > 5 else []: kes(L, 0, 6)
# --- yaya geçitleri: gerçek noktalar, yola dik
GC = []
for x, g in oku('infrastructure'):
    if x['class'] != 'crossing' or not g.within(B): continue
    c = g.centroid; i = agac.nearest(c); y = ARAC[i]
    if y['g'].distance(c) > 6 or y['s'] in ('service', 'unknown'): continue
    d = y['g'].project(c); a, b = y['g'].interpolate(max(0, d - 1)), y['g'].interpolate(min(y['g'].length, d + 1)); m = y['g'].interpolate(d); yon = math.atan2(b.y - a.y, b.x - a.x)
    if all(math.hypot(m.x - q[0], m.y - q[1]) > 6 for q in GC): GC.append([round(m.x, 2), round(m.y, 2), round(yon, 3), y['w']])
# --- sokak lambaları
LM = []; yz = yuzey.buffer(.25)
def lamba(y, ara, d):
    a = 7 + random.random() * 6; t = 0
    while a < y['g'].length - 3:
        p, q = y['g'].interpolate(a), y['g'].interpolate(a + .5); h = math.atan2(q.y - p.y, q.x - p.x); 
        for s in ((1, -1) if y['s'] == 'primary' and 0 else ((1,) if y['tek'] else ((1,) if t % 2 else (-1,)))):
            u = Point(p.x - math.sin(h) * s * d, p.y + math.cos(h) * s * d)
            if B.contains(u) and not yz.contains(u) and BU.distance(u) > .5 and all(math.hypot(u.x - k[0], u.y - k[1]) > ara * .62 for k in LM): LM.append([round(u.x, 2), round(u.y, 2), round(math.atan2(p.y - u.y, p.x - u.x), 3), 1 if y in ANA else 0])
        a += ara; t += 1
for y in sorted(ARAC, key=lambda y: y not in ANA):
    if y['s'] in ('service', 'unknown'): continue
    lamba(y, 27 if y in ANA else 31, y['w'] / 2 + .7)
# --- ağaçlar
AG = [[round(g.x, 2), round(g.y, 2), round(4.5 + random.random() * 4, 1)] for x, g in oku('land') if x['class'] == 'tree' and g.geom_type == 'Point' and g.within(B) and BU.distance(g) > 1 and not yuzey.contains(g)]
gercek = len(AG)
for x, g in oku('land'):
    if x['class'] == 'tree_row' and g.intersects(B):
        for L in cizgi(g):
            for i in range(int(L.length // 7)): 
                p = L.interpolate(i * 7)
                if BU.distance(p) > 1 and not yuzey.contains(p): AG.append([round(p.x, 2), round(p.y, 2), 6.5])
for p in poli(yesil):
    for _ in range(min(26, int(p.area / 170))):
        u = Point(random.uniform(*p.bounds[::2]), random.uniform(*p.bounds[1::2]))
        if p.buffer(-1.5).contains(u): AG.append([round(u.x, 2), round(u.y, 2), round(4 + random.random() * 5, 1)])
# --- binalar
BN = []; anaU = unary_union([y['g'] for y in ANA]); hepU = unary_union([y['g'] for y in ARAC if y['s'] != 'unknown'])
for x, g in binaH:
    for p in poli(g.simplify(.35)):
        a = p.area; n = x['num_floors']
        if a < 14: continue
        if n: kat = int(n)
        elif a < 55: kat = 1
        elif a > 2500: kat = 3
        elif a > 900: kat = 4
        else: kat = random.choice([3, 4, 4, 5]) if a < 420 else random.choice([4, 5, 5, 6])
        tur = 'cami' if 'Cami' in adi(x) else 'avm' if a > 2500 else 'kulube' if a < 55 else 'ev'
        if tur == 'cami': kat = 2
        c = list(Polygon(p.exterior.coords).exterior.coords); c = c[:-1] if Polygon(c).exterior.is_ccw else c[:-1][::-1]; dk = []
        for i in range(len(c)):
            m = Point((c[i][0] + c[(i + 1) % len(c)][0]) / 2, (c[i][1] + c[(i + 1) % len(c)][1]) / 2); dk.append(2 if anaU.distance(m) < 24 or tur == 'avm' else 1 if hepU.distance(m) < 13 else 0)
        BN.append(dict(k=duz(c), n=kat, t=tur, d=dk))
MN = [r2((g.centroid.x, g.centroid.y)) for x, g in oku('infrastructure') if x['class'] == 'minaret' and g.within(B)]
# --- park etmiş arabalar
PA = []; gk = unary_union([Point(q[0], q[1]).buffer(8) for q in GC]) if GC else Point(1e6, 0)
for y in ARAC:
    if y['s'] not in ('residential',) or y['g'].length < 20: continue
    ot = unary_union([o['g'].buffer(o['w'] / 2 + 5) for o in ARAC if o is not y and o['g'].distance(y['g']) < 9 and not (o['ad'] == y['ad'] and o['ad'])] or [Point(1e6, 0)]); a = 6
    while a < y['g'].length - 6:
        if random.random() < .52:
            p, q = y['g'].interpolate(a), y['g'].interpolate(a + .5); h = math.atan2(q.y - p.y, q.x - p.x); s = 1; d = y['w'] / 2 + .15; u = Point(p.x - math.sin(h) * d * s, p.y + math.cos(h) * d * s)
            if B.buffer(-12).contains(u) and BU.distance(u) > 1.5 and not ot.contains(u) and not gk.contains(u) and all(math.hypot(u.x - k[0], u.y - k[1]) > 5 for k in PA): PA.append([round(u.x, 2), round(u.y, 2), round(h + (math.pi if random.random() < .15 else 0), 3)])
        a += 5.7
for p in poli(otopark):
    m = p.minimum_rotated_rectangle.exterior.coords; e = max(((m[i], m[i + 1]) for i in range(4)), key=lambda t: math.dist(*t)); h = math.atan2(e[1][1] - e[0][1], e[1][0] - e[0][0]); c = p.centroid; ic = p.buffer(-2.4)
    for i in range(-60, 61):
        for j in range(-12, 13):
            u = Point(c.x + math.cos(h) * i * 2.6 - math.sin(h) * j * 8.2, c.y + math.sin(h) * i * 2.6 + math.cos(h) * j * 8.2)
            if ic.contains(u) and random.random() < .3 and len(PA) < 420: PA.append([round(u.x, 2), round(u.y, 2), round(h + math.pi / 2, 3)])
# --- yol adları ve orta çizgiler (küçük harita, konum yazısı)
YL = [dict(a=y['ad'], s={'primary': 3, 'secondary': 2, 'tertiary': 2}.get(y['s'], 1 if y['s'] != 'unknown' else 0), t=int(y['tek']), w=y['w'], p=duz(y['g'].simplify(.3).coords)) for y in ARAC]
C = dict(ad='Serdivan', kaynak='© OpenStreetMap katkıcıları, Overture Maps', sinir=[X0, -N1, X1, -N0], yuzey=cik(yuzey, .12), kaldirim=cik(kal, .12), yesil=cik(yesil, .25), otopark=cik(otopark, .2), cizgi=CZ, gecit=GC, lamba=LM, agac=AG, bina=BN, minare=MN, park=PA, yol=YL)
o = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'sehir', AD + '.json'); json.dump(C, open(o, 'w'), ensure_ascii=False, separators=(',', ':'))
print(round(os.path.getsize(o) / 1024), 'KB', {k: len(v) for k, v in C.items() if isinstance(v, list)}, 'gerçek ağaç', gercek)
