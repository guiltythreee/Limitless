#!/usr/bin/env python3
"""Draws the MT200 lesson figures (plain SVG, white card so both themes read).
Curves are computed from the stated equations. Run: python3 figures.py"""
import math
from pathlib import Path
OUT = Path(__file__).parent.parent.parent / "public/data/mt200/figures"
INK, BLUE, RED, GREEN, GREY = "#1a1a1a", "#1f5fbf", "#c0392b", "#1e7d46", "#8a8a8a"

class S:
    def __init__(s, title, desc, w=640, h=400):
        s.w, s.h = w, h
        s.p = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" role="img" font-family="system-ui,sans-serif" font-size="14">',
               f"<title>{title}</title><desc>{desc}</desc>", f'<rect width="{w}" height="{h}" fill="#fff"/>']
    def line(s, x1, y1, x2, y2, c=INK, w=1.5, dash=""):
        d = f' stroke-dasharray="{dash}"' if dash else ""
        s.p.append(f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{c}" stroke-width="{w}"{d}/>')
    def path(s, pts, c=BLUE, w=2.5, fill="none", dash=""):
        d = "M" + " L".join(f"{x:.1f} {y:.1f}" for x, y in pts)
        da = f' stroke-dasharray="{dash}"' if dash else ""
        s.p.append(f'<path d="{d}" fill="{fill}" stroke="{c}" stroke-width="{w}" stroke-linejoin="round"{da}/>')
    def text(s, x, y, t, c=INK, a="start", size=14, rot=0):
        r = f' transform="rotate({rot} {x} {y})"' if rot else ""
        s.p.append(f'<text x="{x:.1f}" y="{y:.1f}" fill="{c}" text-anchor="{a}" font-size="{size}"{r}>{t}</text>')
    def rect(s, x, y, w, h, c=INK, fill="none"):
        s.p.append(f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" fill="{fill}" stroke="{c}" stroke-width="1.5"/>')
    def circle(s, x, y, r, c=INK, fill="none"):
        s.p.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="{fill}" stroke="{c}" stroke-width="1.5"/>')
    def dot(s, x, y, c=INK): s.circle(x, y, 4, c, c)
    def axes(s, x0, y0, x1, y1, xl, yl, ygap=14, xgap=22):
        s.line(x0, y0, x1, y0); s.line(x0, y0, x0, y1)
        s.path([(x1-8, y0-4), (x1, y0), (x1-8, y0+4)], INK, 1.5); s.path([(x0-4, y1+8), (x0, y1), (x0+4, y1+8)], INK, 1.5)
        s.text(x1, y0+xgap, xl, a="end"); s.text(x0-ygap, y1, yl, a="end", rot=-90)
    def save(s, name):
        OUT.mkdir(parents=True, exist_ok=True)
        (OUT / name).write_text("\n".join(s.p) + "\n</svg>\n")

def structure_levels():
    f = S("Levels of structure", "Five levels of structure from atoms to whole engineering structures, with typical size.", 640, 190)
    for i, (n, sz, ex) in enumerate([("Atomic", "0.1 nm", "bonding"), ("Crystal", "0.3–1 nm", "unit cell"), ("Micro", "1–100 µm", "grains, phases"), ("Macro", "&gt; 0.1 mm", "pores, cracks"), ("Mega", "metres", "bridge, ship")]):
        x = 10 + i*126
        f.rect(x, 40, 112, 100, BLUE, "#eef4fd"); f.text(x+56, 72, n, a="middle", size=16); f.text(x+56, 98, sz, a="middle"); f.text(x+56, 122, ex, GREY, "middle", 13)
        if i < 4: f.path([(x+114, 84), (x+124, 90), (x+114, 96)], INK, 1.5)
    f.text(320, 176, "size increases →", GREY, "middle")
    f.save("m1-structure-levels.svg")

def stress_strain():
    f = S("Engineering and true stress-strain curves", "Ductile metal obeying stress = 600 strain^0.25. The engineering curve peaks at necking; the true curve keeps rising.")
    K, n = 600, .25
    X = lambda e: 70 + e/0.5*520
    Y = lambda s_: 340 - s_/600*300
    f.axes(70, 340, 610, 25, "strain", "stress (MPa)", ygap=46)
    tr, en = [(X(0), Y(0))], [(X(0), Y(0))]
    for i in range(1, 101):
        et = i*0.0038
        st = K*et**n; e = math.exp(et)-1
        tr.append((X(et), Y(st))); en.append((X(e), Y(st/(1+e))))
    f.path(tr, RED); f.path(en, BLUE)
    e_u = math.exp(n)-1; uts = K*n**n/math.exp(n)
    f.dot(X(e_u), Y(uts), BLUE); f.line(X(e_u), Y(uts), X(e_u), 340, GREY, 1, "4 4")
    f.text(X(e_u), Y(uts)+22, "UTS: necking starts", BLUE, "middle"); f.text(X(e_u), 358, "uniform strain", GREY, "middle")
    f.text(400, Y(K*.3**n)-30, "true σ–ε (keeps rising)", RED); f.text(430, Y(uts)+55, "engineering σ–e", BLUE)
    for v in (200, 400, 600):
        f.line(66, Y(v), 70, Y(v)); f.text(62, Y(v)+5, str(v), a="end", size=12)
    f.save("m2-stress-strain.svg")

def offset_yield():
    f = S("0.2 percent offset yield strength", "A line parallel to the elastic slope, starting at 0.002 strain, meets the curve at the offset yield strength.")
    f.axes(70, 340, 610, 25, "strain", "stress")
    E = 200000
    def strain(s_): return s_/E + 0.002*(s_/300)**8
    X = lambda e: 70 + e/0.008*500
    Y = lambda s_: 340 - s_/360*300
    f.path([(X(strain(s_)), Y(s_)) for s_ in [i*2 for i in range(0, 173)] if strain(s_) <= 0.0082])
    f.path([(X(0.002), 340), (X(0.002+330/E), Y(330))], RED, 1.8, dash="7 5")
    f.dot(X(0.0035), Y(300), RED); f.line(70, Y(300), X(0.0035), Y(300), GREY, 1, "4 4")
    f.text(64, Y(300)+5, "σ_y", a="end"); f.text(X(0.002), 358, "0.002", a="middle"); f.line(X(0.0035), Y(300), X(0.0035), 340, GREY, 1, "4 4")
    f.text(X(0.0035)+4, 358, "0.0035"); f.text(X(0.0031), Y(120), "offset line, same slope E", RED); f.text(X(0.0045), Y(345), "material curve", BLUE)
    f.save("m2-offset-yield.svg")

def compression():
    f = S("Barrelling in compression", "Friction holds the end faces so the middle bulges; the bulged surface is in hoop tension.", 670, 260)
    f.rect(80, 70, 90, 140, BLUE, "#eef4fd"); f.rect(50, 52, 150, 18, INK, "#ccc"); f.rect(50, 210, 150, 18, INK, "#ccc")
    f.text(125, 250, "before", a="middle")
    f.path([(390, 100), (470, 100), (482, 120), (494, 155), (482, 190), (470, 210), (390, 210), (378, 190), (366, 155), (378, 120), (390, 100)], BLUE, 2.5, "#eef4fd")
    f.rect(340, 82, 180, 18, INK, "#ccc"); f.rect(340, 210, 180, 18, INK, "#ccc")
    f.text(430, 250, "after (barrelled)", a="middle"); f.path([(430, 25), (430, 75)], RED, 2.5); f.path([(422, 63), (430, 77), (438, 63)], RED, 2.5); f.text(440, 40, "P", RED)
    f.text(505, 150, "bulge: hoop tension,", RED); f.text(505, 168, "cracks start here", RED); f.text(528, 95, "friction holds ends", GREY, size=12)
    f.path([(225, 140), (300, 140)], INK); f.path([(290, 134), (302, 140), (290, 146)], INK)
    f.save("m2-barrelling.svg")

def indenters():
    f = S("Hardness indenters", "Brinell ball, Vickers square pyramid at 136 degrees, Knoop elongated rhombus, Rockwell C cone at 120 degrees, with what is measured.", 640, 240)
    for i, (name, meas) in enumerate([("Brinell", "diameter d"), ("Vickers 136°", "mean diagonal d"), ("Knoop", "long diagonal L"), ("Rockwell C 120°", "depth e")]):
        x = 80 + i*160
        f.text(x, 25, name, a="middle", size=15); f.line(x-65, 110, x+65, 110, GREY, 1)
        if i == 0: f.circle(x, 78, 40, BLUE, "#eef4fd")
        if i == 1: f.path([(x-50, 90), (x, 112), (x+50, 90), (x-50, 90)], BLUE, 2.5, "#eef4fd")
        if i == 2: f.path([(x-60, 98), (x, 112), (x+60, 98), (x-60, 98)], BLUE, 2.5, "#eef4fd")
        if i == 3: f.path([(x-35, 60), (x, 118), (x+35, 60), (x-35, 60)], BLUE, 2.5, "#eef4fd")
        if i == 0: f.circle(x, 175, 30, RED)
        if i == 1: f.path([(x, 143), (x+32, 175), (x, 207), (x-32, 175), (x, 143)], RED, 2)
        if i == 2: f.path([(x-60, 175), (x, 164), (x+60, 175), (x, 186), (x-60, 175)], RED, 2)
        if i == 3: f.circle(x, 175, 18, RED)
        f.text(x, 232, "read: " + meas, a="middle")
    f.save("m3-indenters.svg")

def torsion():
    f = S("Elastic shear stress in a shaft", "Shear stress rises linearly from zero at the axis to a maximum at the surface.", 640, 300)
    f.circle(170, 150, 110, BLUE, "#eef4fd"); f.dot(170, 150)
    f.line(170, 150, 170, 40, INK, 1); f.line(170, 40, 250, 40, RED, 2); f.line(170, 150, 250, 40, RED, 2)
    for k in range(1, 5):
        y = 150 - 110*k/4; f.line(170, y, 170+80*k/4, y, RED, 1.5)
    f.text(258, 45, "τ_max = Tr/J", RED); f.text(170, 172, "τ = 0 on axis", a="middle"); f.text(170, 285, "cross-section", a="middle")
    f.rect(390, 60, 200, 60, BLUE, "#eef4fd"); f.line(470, 120, 530, 60, RED, 2.5); f.text(490, 145, "brittle: 45° helix (tension)", a="middle")
    f.rect(390, 180, 200, 60, BLUE, "#eef4fd"); f.line(490, 180, 490, 240, RED, 2.5); f.text(490, 265, "ductile: flat cut (shear)", a="middle")
    f.save("m4-torsion.svg")

def dbtt():
    f = S("Charpy energy against temperature", "BCC steel shows a sharp transition; FCC metal stays tough. Points are the worked data set.")
    f.axes(70, 340, 610, 25, "temperature (°C)", "absorbed energy (J)", ygap=46, xgap=42)
    X = lambda t: 70 + (t+100)/160*520
    Y = lambda e: 340 - e/160*300
    d = [(-80, 5), (-40, 18), (-20, 45), (0, 85), (20, 105), (40, 108)]
    f.path([(X(t), Y(e)) for t, e in d]); [f.dot(X(t), Y(e), BLUE) for t, e in d]
    f.path([(X(-80), Y(128)), (X(40), Y(145))], GREEN); f.text(X(-70), Y(143), "FCC (austenitic)", GREEN)
    f.line(70, Y(27), X(-33), Y(27), RED, 1.2, "5 4"); f.line(X(-33), Y(27), X(-33), 340, RED, 1.2, "5 4"); f.text(78, Y(27)-6, "27 J criterion", RED)
    for t in (-80, -40, 0, 40): f.text(X(t), 358, str(t), a="middle", size=12)
    for e in (50, 100, 150): f.text(62, Y(e)+5, str(e), a="end", size=12)
    f.text(X(2), Y(60), "BCC (ferritic steel)", BLUE)
    f.save("m4-dbtt.svg")

def fatigue():
    f = S("Stress cycle and Goodman diagram", "Left: a cycle with mean and amplitude. Right: Goodman, Soderberg and Gerber limit lines.", 640, 300)
    f.axes(40, 260, 300, 25, "time", "stress")
    f.path([(40+i*2.4, 150-70*math.sin(i/100*4*math.pi)) for i in range(101)])
    for y, t in ((80, "σ_max"), (150, "σ_m"), (220, "σ_min")):
        f.line(40, y, 290, y, GREY, 1, "4 4"); f.text(292, y+5, t)
    f.axes(390, 260, 630, 25, "mean σ_m", "amplitude σ_a", ygap=30, xgap=36)
    X = lambda m: 390 + m/650*230
    Y = lambda a: 260 - a/300*220
    f.path([(X(0), Y(250)), (X(600), Y(0))], BLUE); f.path([(X(0), Y(250)), (X(350), Y(0))], RED)
    f.path([(X(m), Y(250*(1-(m/600)**2))) for m in range(0, 601, 30)], GREEN)
    f.text(388, Y(250)+5, "σ_e", a="end"); f.text(X(600), 278, "UTS", a="middle"); f.text(X(350), 278, "σ_y", a="middle")
    f.text(X(380), Y(230), "Gerber", GREEN); f.text(X(380), Y(195), "Goodman", BLUE); f.text(X(380), Y(160), "Soderberg", RED)
    f.save("m4-fatigue.svg")

def creep():
    f = S("Creep curve", "Strain against time at constant load: instantaneous strain, then primary, secondary and tertiary stages ending in rupture.")
    f.axes(70, 340, 610, 25, "time", "creep strain")
    def e(t): return 40 + 110*(1-math.exp(-t/0.12)) + 90*t + (150*((t-0.65)/0.35)**3 if t > 0.65 else 0)
    f.path([(70, 340)] + [(70+i*5, 340-e(i/100)*0.75) for i in range(101)])
    for x in (0.28, 0.68): f.line(70+x*500, 340, 70+x*500, 40, GREY, 1, "4 4")
    f.text(140, 60, "primary", a="middle"); f.text(140, 78, "rate falls", GREY, "middle", 12)
    f.text(310, 60, "secondary", a="middle"); f.text(310, 78, "steady minimum rate", GREY, "middle", 12)
    f.text(490, 60, "tertiary", a="middle"); f.text(490, 78, "rate rises", GREY, "middle", 12)
    f.dot(570, 340-e(1)*0.75, RED); f.text(562, 340-e(1)*0.75-8, "rupture", RED, "end"); f.text(78, 325, "instant strain", size=12)
    f.save("m4-creep.svg")

for fn in (structure_levels, stress_strain, offset_yield, compression, indenters, torsion, dbtt, fatigue, creep): fn()
print(sorted(p.name for p in OUT.glob("m*.svg")))
