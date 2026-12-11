# -*- coding: utf-8 -*-
# Kavram kartı sayfalarındaki şekiller (SVG). Her şekil (svg, alt yazı) döndürür.
import math
G, N, T, K, GR, CZ = '#244f40', '#1d3b8f', '#b06a3b', '#173430', '#5c6b63', '#d9ded4'
F = 'font-family="Plus Jakarta Sans,Arial,sans-serif"'

def yz(x, y, t, renk=K, a='middle', s=16, w=700):
    return f'<text x="{x}" y="{y}" font-size="{s}" font-weight="{w}" fill="{renk}" text-anchor="{a}">{t}</text>'

def ok(x1, y1, x2, y2, renk=G, kal=5):
    L = math.hypot(x2 - x1, y2 - y1); ux, uy = (x2 - x1) / L, (y2 - y1) / L; h, w = max(12, kal * 2.8), max(6, kal * 1.4)
    bx, by = x2 - ux * h, y2 - uy * h
    return (f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{bx:.1f}" y2="{by:.1f}" stroke="{renk}" stroke-width="{kal}" stroke-linecap="round"/>'
            f'<polygon points="{x2:.1f},{y2:.1f} {bx - uy * w:.1f},{by + ux * w:.1f} {bx + uy * w:.1f},{by - ux * w:.1f}" fill="{renk}"/>')

def kesik(x1, y1, x2, y2, renk=GR):
    return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{renk}" stroke-width="2.5" stroke-dasharray="7 6"/>'

def svg(w, h, ic, ad):
    return f'<svg viewBox="0 0 {w} {h}" role="img" aria-label="{ad}" {F}>{ic}</svg>'

def izgara(x0, y0, nx, ny, u):
    s = f'<rect x="{x0}" y="{y0}" width="{nx * u}" height="{ny * u}" fill="#fff"/>'
    for i in range(nx + 1): s += f'<line x1="{x0 + i * u}" y1="{y0}" x2="{x0 + i * u}" y2="{y0 + ny * u}" stroke="#e3e8e2" stroke-width="1.2"/>'
    for j in range(ny + 1): s += f'<line x1="{x0}" y1="{y0 + j * u}" x2="{x0 + nx * u}" y2="{y0 + j * u}" stroke="#e3e8e2" stroke-width="1.2"/>'
    return s

# ---------------- 9. sınıf ----------------
def v_toplama():
    u = 30; s = izgara(20, 40, 7, 6, u) + izgara(290, 40, 7, 6, u)
    p = lambda x, y, x0=20: (x0 + x * u, 40 + (6 - y) * u)
    a0, a1, b1 = p(1, 1), p(4, 1), p(5, 4)
    s += ok(*a0, *a1, G) + ok(*a1, *b1, N) + ok(*a0, *b1, T, 6)
    s += yz(a0[0] + 45, a0[1] + 22, 'A', G, s=18) + yz(a1[0] + 34, a1[1] - 40, 'B', N, s=18) + yz(a0[0] + 40, a0[1] - 60, 'A + B', T, s=18)
    q = lambda x, y: p(x, y, 290)
    o, a, b, r = q(1, 1), q(4, 1), q(2, 4), q(5, 4)
    s += kesik(*a, *r) + kesik(*b, *r) + ok(*o, *a, G) + ok(*o, *b, N) + ok(*o, *r, T, 6)
    s += yz(o[0] + 45, o[1] + 22, 'A', G, s=18) + yz(o[0] - 2, o[1] - 50, 'B', N, s=18) + yz(r[0] + 14, r[1] - 10, 'A + B', T, s=18)
    s += yz(125, 26, 'Uç uca ekleme', K, s=17, w=800) + yz(395, 26, 'Paralelkenar', K, s=17, w=800)
    return svg(520, 240, s, 'Uç uca ekleme ve paralelkenar yöntemiyle iki vektörün toplanması'), 'İki yöntem de aynı bileşkeyi verir.'

def v_bilesen():
    u = 40; s = izgara(60, 30, 6, 5, u)
    p = lambda x, y: (60 + x * u, 30 + (5 - y) * u)
    o, e, x = p(1, 1), p(5, 4), p(5, 1)
    s += kesik(*x, *e) + kesik(p(1, 4)[0], p(1, 4)[1], *e)
    s += ok(*o, *x, G) + ok(*o, *p(1, 4), N) + ok(*o, *e, T, 6)
    s += yz(o[0] + 80, o[1] + 24, 'yatay bileşen: 4 birim', G, 'middle', 15) + yz(o[0] - 10, o[1] - 60, 'düşey: 3 birim', N, 'end', 15) + yz(e[0] - 80, e[1] - 12, 'büyüklük: 5 birim', T, 'middle', 15)
    return svg(380, 250, s, 'Bir vektörün yatay ve düşey bileşenlerine ayrılması'), 'Her vektör bir yatay, bir düşey parçaya ayrılır.'

def temel_kuvvetler():
    s = ''
    ad = ['Güçlü nükleer', 'Elektromanyetik', 'Zayıf nükleer', 'Kütle çekim']; alt = ['Çekirdeği tutar', 'Yük ve mıknatıs', 'Çekirdek değişir', 'Kütleler çeker']
    for i in range(4):
        cx = 75 + i * 150
        s += f'<rect x="{cx - 60}" y="16" width="120" height="120" rx="14" fill="#fff" stroke="{CZ}" stroke-width="2"/>'
        if i == 0:
            for dx, dy, c in [(-12, -8, T), (12, -8, N), (0, 10, T), (-14, 14, N), (14, 14, T), (0, -18, N)]:
                s += f'<circle cx="{cx + dx}" cy="{76 + dy}" r="11" fill="{c}" stroke="#fff" stroke-width="2"/>'
        if i == 1:
            s += f'<rect x="{cx - 42}" y="60" width="42" height="30" fill="{T}"/><rect x="{cx}" y="60" width="42" height="30" fill="{N}"/>' + yz(cx - 21, 81, 'N', '#fff', s=17) + yz(cx + 21, 81, 'S', '#fff', s=17)
            s += f'<path d="M {cx - 30} 54 Q {cx} 26 {cx + 30} 54" fill="none" stroke="{GR}" stroke-width="2.5"/><path d="M {cx - 30} 96 Q {cx} 124 {cx + 30} 96" fill="none" stroke="{GR}" stroke-width="2.5"/>'
        if i == 2:
            for dx, dy, c in [(-22, 0, T), (-6, -10, N), (-6, 10, T)]:
                s += f'<circle cx="{cx + dx}" cy="{76 + dy}" r="11" fill="{c}" stroke="#fff" stroke-width="2"/>'
            s += ok(cx + 10, 68, cx + 44, 50, GR, 3.5) + ok(cx + 10, 84, cx + 44, 102, GR, 3.5)
        if i == 3:
            s += f'<circle cx="{cx}" cy="100" r="22" fill="{G}"/><circle cx="{cx}" cy="40" r="9" fill="{T}"/>' + ok(cx, 52, cx, 76, K, 3.5)
        s += yz(cx, 160, ad[i], K, s=15, w=800) + yz(cx, 180, alt[i], GR, s=12.5, w=600)
    return svg(600, 192, s, 'Doğadaki dört temel kuvvet'), 'İlk üçü çekirdek ya da yük düzeyinde, kütle çekim bütün kütleler arasında etkilidir.'

def yol_yer():
    s = f'<rect x="0" y="0" width="470" height="250" rx="12" fill="#fff"/>'
    a, b, c = (70, 200), (220, 200), (220, 40)
    s += f'<polyline points="{a[0]},{a[1]} {b[0]},{b[1]} {c[0]},{c[1]}" fill="none" stroke="{G}" stroke-width="5" stroke-dasharray="2 9" stroke-linecap="round"/>'
    s += ok(*a, 216, 44.5, T, 6)
    s += f'<circle cx="{a[0]}" cy="{a[1]}" r="8" fill="{K}"/><circle cx="{c[0]}" cy="{c[1]}" r="8" fill="{K}"/>'
    s += yz(a[0] - 10, a[1] + 30, 'başlangıç', K, s=14) + yz(c[0] + 14, c[1] - 12, 'bitiş', K, 'start', 14)
    s += yz(145, 226, '30 m doğu', G, s=15) + yz(232, 126, '40 m kuzey', G, 'start', 15) + yz(128, 104, '50 m', T, 'end', 17, 800)
    s += yz(300, 190, 'Alınan yol: 70 m', G, 'start', 14.5) + yz(300, 214, 'Yer değiştirme: 50 m', T, 'start', 14.5)
    return svg(470, 250, s, 'Alınan yol ile yer değiştirmenin farkı'), 'Yol izlenen çizgidir, yer değiştirme başlangıçtan bitişe çizilen oktur.'

def hareket_turleri():
    s = ''
    for i, ad in enumerate(['Öteleme', 'Dönme', 'Titreşim']):
        cx = 85 + i * 165
        s += f'<rect x="{cx - 72}" y="14" width="144" height="124" rx="14" fill="#fff" stroke="{CZ}" stroke-width="2"/>'
        if i == 0:
            s += f'<rect x="{cx - 50}" y="62" width="44" height="34" rx="6" fill="{N}"/>' + ok(cx + 2, 79, cx + 54, 79, T, 5) + f'<line x1="{cx - 62}" y1="100" x2="{cx + 62}" y2="100" stroke="{GR}" stroke-width="3"/>'
        if i == 1:
            s += f'<circle cx="{cx}" cy="76" r="34" fill="none" stroke="{N}" stroke-width="6"/><circle cx="{cx}" cy="76" r="5" fill="{K}"/><line x1="{cx}" y1="76" x2="{cx + 34}" y2="76" stroke="{N}" stroke-width="4"/>'
            s += f'<path d="M {cx + 44} 50 A 52 52 0 0 0 {cx - 2} 24" fill="none" stroke="{T}" stroke-width="4.5" stroke-linecap="round"/><polygon points="{cx - 14},22 {cx + 2},15 {cx + 1},33" fill="{T}"/>'
        if i == 2:
            s += f'<line x1="{cx - 40}" y1="30" x2="{cx + 40}" y2="30" stroke="{GR}" stroke-width="4"/><line x1="{cx}" y1="30" x2="{cx}" y2="100" stroke="{GR}" stroke-width="2.5" stroke-dasharray="6 5"/>'
            s += f'<line x1="{cx}" y1="30" x2="{cx + 34}" y2="92" stroke="{N}" stroke-width="4"/><circle cx="{cx + 34}" cy="96" r="12" fill="{N}"/><circle cx="{cx - 34}" cy="96" r="12" fill="{N}" opacity=".3"/>'
            s += f'<path d="M {cx - 18} 122 Q {cx} 132 {cx + 18} 122" fill="none" stroke="{T}" stroke-width="4" stroke-linecap="round"/><polygon points="{cx + 26},116 {cx + 12},116 {cx + 20},130" fill="{T}"/><polygon points="{cx - 26},116 {cx - 12},116 {cx - 20},130" fill="{T}"/>'
        s += yz(cx, 162, ad, K, s=16, w=800)
    return svg(500, 172, s, 'Öteleme, dönme ve titreşim hareketi'), 'Öteleme: birlikte ilerleme. Dönme: sabit nokta etrafında. Titreşim: denge konumu etrafında gidip gelme.'

# ---------------- 10. sınıf ----------------
def eksen(x0, y0, w, h, xad, yad, sifir=None):
    yb = y0 + h if sifir is None else sifir
    return (f'<rect x="{x0}" y="{y0}" width="{w}" height="{h}" fill="#fff"/>'
            f'<line x1="{x0}" y1="{y0 - 14}" x2="{x0}" y2="{y0 + h}" stroke="{K}" stroke-width="2.5"/><polygon points="{x0},{y0 - 20} {x0 - 6},{y0 - 8} {x0 + 6},{y0 - 8}" fill="{K}"/>'
            f'<line x1="{x0}" y1="{yb}" x2="{x0 + w + 14}" y2="{yb}" stroke="{K}" stroke-width="2.5"/><polygon points="{x0 + w + 20},{yb} {x0 + w + 8},{yb - 6} {x0 + w + 8},{yb + 6}" fill="{K}"/>'
            + yz(x0 + 10, y0 - 8, yad, K, 'start', 14) + yz(x0 + w + 18, yb + 22, xad, K, 'end', 14))

def is_grafik():
    x0, y0, w, h = 60, 40, 360, 200; sif = y0 + 150
    X = lambda x: x0 + x * 36; Y = lambda f: sif - f * 5
    s = eksen(x0, y0, w, h, '', 'F (N)', sif) + yz(x0 + w + 18, sif - 10, 'x (m)', K, 'end', 14)
    s += f'<polygon points="{X(0)},{Y(0)} {X(0)},{Y(30)} {X(4)},{Y(30)} {X(4)},{Y(0)}" fill="{G}" fill-opacity=".25"/>'
    s += f'<polygon points="{X(4)},{Y(0)} {X(4)},{Y(30)} {X(8)},{Y(0)}" fill="{N}" fill-opacity=".22"/>'
    s += f'<polygon points="{X(8)},{Y(0)} {X(8)},{Y(-10)} {X(10)},{Y(-10)} {X(10)},{Y(0)}" fill="{T}" fill-opacity=".35"/>'
    s += f'<polyline points="{X(0)},{Y(30)} {X(4)},{Y(30)} {X(8)},{Y(0)} {X(8)},{Y(-10)} {X(10)},{Y(-10)}" fill="none" stroke="{K}" stroke-width="4" stroke-linejoin="round"/>'
    for v in [2, 4, 6, 8, 10]: s += yz(X(v), sif + 18 if v < 8 else Y(-10) + 20, str(v), GR, s=13, w=600)
    s += yz(x0 - 8, Y(30) + 5, '30', GR, 'end', 13, 600) + yz(x0 - 8, Y(-10) + 5, '−10', GR, 'end', 13, 600) + yz(x0 - 8, sif + 5, '0', GR, 'end', 13, 600)
    s += yz(X(2), Y(15) + 5, '+120 J', G, s=16, w=800) + yz(X(5.2), Y(9), '+60 J', N, s=15, w=800) + yz(X(9), Y(-5) + 5, '−20 J', T, s=13.5, w=800)
    return svg(450, 260, s, 'Kuvvet-yer değiştirme grafiğinde alanlardan iş bulma'), 'Alan işi verir: 120 + 60 − 20 = 160 J.'

def fatura_akis():
    s = ''
    kut = [('Güç', '2 kW', G), ('Süre', '3 saat', N), ('Enerji', '6 kWh', T), ('Fatura', '18 TL', K)]; isr = ['×', '=', '× 3 TL =']
    x = 12
    for i, (a, b, c) in enumerate(kut):
        s += f'<rect x="{x}" y="24" width="104" height="76" rx="12" fill="#fff" stroke="{c}" stroke-width="3"/>' + yz(x + 52, 52, a, GR, s=13.5, w=700) + yz(x + 52, 82, b, c, s=21, w=800)
        x += 104
        if i < 3:
            g = 36 if i < 2 else 84
            s += yz(x + g / 2, 70, isr[i], K, s=17, w=800); x += g
    return svg(x + 12, 124, s, 'Güç ve süreden enerjiye, enerjiden faturaya'), 'Gücü kW, süreyi saat al. Çıkan kWh’i birim fiyatla çarp.'

def donusum():
    s = ''
    sat = [('El feneri', ['Kimyasal', 'Elektrik', 'Işık']), ('Baraj', ['Potansiyel', 'Kinetik', 'Elektrik']), ('Ütü', ['Elektrik', 'Isı'])]
    for j, (ad, z) in enumerate(sat):
        y = 20 + j * 62
        s += yz(8, y + 28, ad, K, 'start', 15, 800)
        for i, t in enumerate(z):
            x = 108 + i * 140
            s += f'<rect x="{x}" y="{y}" width="104" height="44" rx="10" fill="#fff" stroke="{[G, N, T][i]}" stroke-width="2.5"/>' + yz(x + 52, y + 28, t, [G, N, T][i], s=15)
            if i < len(z) - 1: s += ok(x + 108, y + 22, x + 136, y + 22, GR, 3.5)
    return svg(500, 200, s, 'Üç örnekte enerji dönüşüm zinciri'), 'Dönüşümü sırayla ve okla yaz.'

def mekanik():
    s = f'<line x1="20" y1="232" x2="480" y2="232" stroke="{GR}" stroke-width="3"/>'
    for i, (h, ep, ek) in enumerate([(20, 800, 0), (10, 400, 400), (0, 0, 800)]):
        cx = 90 + i * 160; cy = 220 - h * 8
        s += f'<circle cx="{cx - 40}" cy="{cy}" r="12" fill="{K}"/>' + yz(cx - 40, cy - 20, f'{h} m', K, s=13.5)
        for k, (v, c, ad) in enumerate([(ep, N, 'E<tspan font-size="10" dy="3">P</tspan>'), (ek, T, 'E<tspan font-size="10" dy="3">K</tspan>')]):
            bx = cx + k * 44; bh = v / 800 * 150
            s += f'<rect x="{bx}" y="{232 - 150}" width="32" height="150" fill="#fff" stroke="{CZ}" stroke-width="1.5"/><rect x="{bx}" y="{232 - bh}" width="32" height="{bh}" fill="{c}"/>'
            s += yz(bx + 16, 250, ad, c, s=14, w=800) + yz(bx + 16, 232 - bh - 6 if v else 226, str(v), c, s=12.5, w=800)
    s += yz(250, 22, 'Kütle 4 kg, g = 10 m/s². Mekanik enerji hep 800 J.', K, s=14.5, w=800)
    return svg(500, 262, s, 'Serbest düşen cisimde potansiyel ve kinetik enerjinin değişimi'), 'Potansiyel enerji azaldıkça kinetik enerji aynı miktarda artar.'

def kaynaklar():
    s = ''
    for j, (ad, z, c) in enumerate([('Yenilenebilen', ['Güneş', 'Hidrolik', 'Rüzgâr', 'Jeotermal', 'Biyokütle', 'Hidrojen', 'Dalga'], G), ('Yenilenemeyen', ['Kömür', 'Petrol', 'Doğal gaz', 'Nükleer'], T)]):
        y = 14 + j * 92
        s += yz(8, y + 16, ad, c, 'start', 16, 800)
        x = 8
        for t in z:
            w = 16 + len(t) * 8.6
            s += f'<rect x="{x}" y="{y + 28}" width="{w}" height="34" rx="17" fill="#fff" stroke="{c}" stroke-width="2"/>' + yz(x + w / 2, y + 50, t, K, s=14, w=700); x += w + 8
    return svg(640, 180, s, 'Yenilenebilen ve yenilenemeyen enerji kaynakları'), 'Kömür, petrol ve doğal gaz fosil yakıttır.'

# ---------------- 11. sınıf ----------------
def surtunme_grafik():
    x0, y0, w, h = 60, 40, 340, 180
    s = eksen(x0, y0, w, h, 'uygulanan kuvvet', 'sürtünme kuvveti')
    a, b, c, d = (x0, y0 + h), (x0 + 170, y0 + 40), (x0 + 170, y0 + 76), (x0 + w, y0 + 76)
    s += kesik(x0, b[1], b[0], b[1]) + kesik(x0, c[1], c[0], c[1])
    s += f'<polyline points="{a[0]},{a[1]} {b[0]},{b[1]} {c[0]},{c[1]} {d[0]},{d[1]}" fill="none" stroke="{T}" stroke-width="5" stroke-linejoin="round"/>'
    s += yz(x0 - 6, b[1] + 5, 'k<tspan font-size="10" dy="3">s</tspan><tspan dy="-3"> N</tspan>', K, 'end', 13.5) + yz(x0 - 6, c[1] + 5, 'k<tspan font-size="10" dy="3">k</tspan><tspan dy="-3"> N</tspan>', K, 'end', 13.5)
    s += yz(x0 + 150, y0 + 148, 'cisim duruyor', G, s=14) + yz(x0 + 150, y0 + 166, '(statik sürtünme)', G, s=13, w=600) + yz(x0 + 256, y0 + 104, 'cisim kayıyor', N, s=14) + yz(x0 + 256, y0 + 122, '(kinetik sürtünme)', N, s=13, w=600)
    return svg(430, 250, s, 'Sürtünme kuvvetinin uygulanan kuvvetle değişimi'), 'Statik sürtünme uygulanan kuvvetle birlikte büyür, cisim kayınca sürtünme sabit kalır.'

def limit_grafik():
    x0, y0, w, h = 60, 40, 300, 180
    s = eksen(x0, y0, w, h, 'zaman', 'hız')
    pts = ' '.join(f'{x0 + i * 6:.1f},{y0 + h - 130 * (1 - math.exp(-i / 10)):.1f}' for i in range(0, 51))
    s += kesik(x0, y0 + 50, x0 + w, y0 + 50, G) + f'<polyline points="{pts}" fill="none" stroke="{T}" stroke-width="5" stroke-linecap="round"/>' + yz(x0 + w - 4, y0 + 40, 'limit hız', G, 'end', 14.5, 800)
    cx = 440
    s += f'<circle cx="{cx}" cy="130" r="18" fill="#cbd5e1" stroke="{GR}" stroke-width="2.5"/>' + ok(cx, 112, cx, 50, T, 5) + ok(cx, 148, cx, 210, GR, 5)
    s += yz(cx, 40, 'direnç', T, s=14) + yz(cx, 230, 'ağırlık', GR, s=14) + yz(cx, 252, 'eşit: ivme sıfır', K, s=13, w=600)
    return svg(510, 262, s, 'Düşen cismin hız-zaman grafiği ve limit hızdaki kuvvetler'), 'Eğri gittikçe yataylaşır: ivme azalır, hız limit hıza yaklaşır.'

def cembersel():
    cx, cy, r = 170, 135, 95
    s = f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{GR}" stroke-width="2.5" stroke-dasharray="8 7"/><circle cx="{cx}" cy="{cy}" r="5" fill="{K}"/>'
    s += f'<line x1="{cx}" y1="{cy}" x2="{cx + r}" y2="{cy}" stroke="{GR}" stroke-width="2.5"/>' + yz(cx + 36, cy + 22, 'r', GR, s=17)
    s += ok(cx + r, cy, cx + r, cy - 90, N, 6) + ok(cx + r, cy, cx + r - 62, cy, T, 6) + f'<circle cx="{cx + r}" cy="{cy}" r="11" fill="{K}"/>'
    s += yz(cx + r - 14, cy - 66, 'ϑ', N, 'end', 19, 800) + yz(cx + r - 36, cy - 12, 'a', T, s=17, w=800)
    x = 340
    for i, t in enumerate(['ϑ = 2 π r / T', 'ω = 2 π / T', 'ϑ = ω r', 'a = ϑ² / r = ω² r', 'F = m ϑ² / r']):
        s += yz(x, 52 + i * 38, t, K, 'start', 17, 800)
    s += yz(x, 246, 'a ve F merkeze doğrudur.', T, 'start', 14)
    return svg(540, 262, s, 'Düzgün çembersel harekette hız ve merkezcil ivme vektörleri'), 'Hız teğet, ivme ve kuvvet merkeze doğru.'

def yukler():
    s = ''
    def yuk(x, y, isr, c): return f'<circle cx="{x}" cy="{y}" r="20" fill="{c}"/>' + yz(x, y + 7, isr, '#fff', s=22, w=800)
    y = 56
    s += yuk(150, y, '+', T) + yuk(310, y, '+', T) + ok(128, y, 62, y, K, 5) + ok(332, y, 398, y, K, 5) + yz(230, y - 30, 'Aynı cins yükler birbirini iter.', K, s=14.5)
    y = 150
    s += yuk(150, y, '+', T) + yuk(310, y, '−', N) + ok(172, y, 232, y, K, 5) + ok(288, y, 228.5, y, K, 5) + yz(230, y - 30, 'Zıt cins yükler birbirini çeker.', K, s=14.5)
    s += yz(230, 204, 'İki kuvvet her zaman eşit büyüklükte ve zıt yönlüdür.', GR, s=13.5, w=600)
    return svg(460, 216, s, 'Yükler arasındaki itme ve çekme kuvvetleri'), 'F = k q₁ q₂ / d². Uzaklık 2 katına çıkarsa kuvvet dörtte birine iner.'

def alan():
    s = ''
    for j, (cx, isr, c, dis) in enumerate([(120, '+', T, True), (360, '−', N, False)]):
        cy = 110
        for i in range(8):
            a = i * math.pi / 4; x1, y1, x2, y2 = cx + 28 * math.cos(a), cy + 28 * math.sin(a), cx + 88 * math.cos(a), cy + 88 * math.sin(a)
            s += ok(x1, y1, x2, y2, GR, 3.5) if dis else ok(x2, y2, x1, y1, GR, 3.5)
        s += f'<circle cx="{cx}" cy="{cy}" r="20" fill="{c}"/>' + yz(cx, cy + 7, isr, '#fff', s=22, w=800)
        s += yz(cx, 226, 'Alan yükten dışarı doğru' if dis else 'Alan yüke doğru', K, s=14.5)
    return svg(480, 240, s, 'Artı ve eksi yükün çevresindeki elektrik alanın yönü'), 'E = F / q = k q / d². Birimi N/C.'

SEKIL = {
    '9': [[v_toplama, v_bilesen], [temel_kuvvetler], [yol_yer], [hareket_turleri]],
    '10': [[is_grafik], [fatura_akis], [donusum], [mekanik], [kaynaklar]],
    '11': [[surtunme_grafik], [limit_grafik], [cembersel], [yukler], [alan]],
}
