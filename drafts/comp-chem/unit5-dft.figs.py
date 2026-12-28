import sys; sys.path.insert(0, "/tmp/claude-0/s/608617460701/scratchpad/nb")
from svg import *
from math import exp, log10, sin, cos, pi

# 1: CO density
a = Axes(40, 142, 260, 118, (-3, 5.2), (-2, 2.8))
f = lambda x: log10(120*exp(-12*abs(x)) + 1.2*exp(-1.5*abs(x)) + 300*exp(-16*abs(x-2.13)) + 2.5*exp(-2*abs(x-2.13)))
def pts(f, lo, hi, n=420): return [(a.X(lo+(hi-lo)*i/n), a.Y(f(lo+(hi-lo)*i/n))) for i in range(n+1)]
base = a.Y(-2)
co = svg(310, 172, "Electron density along the axis of CO on a logarithmic scale: a sharp tip at each nucleus, higher and steeper at oxygen",
    line(40, 18, 40, base, "ink", 1.4), line(40, base, 304, base, "ink", 1.4),
    *[text(35, a.Y(v)+4, w, "muted", "end", 11) for v, w in ((-2, "0.01"), (0, "1"), (2, "100"))],
    poly(pts(f, -2.95, 5.15), "move", 2),
    text(a.X(0), base+16, "C"), text(a.X(2.13), base+16, "O"),
    text(46, 14, "Density (log scale)", "muted", "start", 11),
    text(a.X(1.06), a.Y(-0.95), "Bond", "muted", "middle", 11),
    text(a.X(2.13)+10, 34, "Steeper: larger *Z*", "arrow", "start", 11))
# 1: functional
fn = svg(300, 84, "A function turns a number into a number, a functional turns a whole function into one number",
    text(4, 24, "Function", "ink", "start"), text(110, 24, "*x*"), arrow(130, 20, 185, 20), text(220, 24, "*f*(*x*)"),
    text(4, 64, "Functional", "ink", "start", 13),
    path("M85 72 C95 72 98 44 108 44 C118 44 121 72 133 72", "move", 2), arrow(142, 60, 185, 60), text(220, 64, "One number", "move"))
# 2: twins
def box(x, c, pairs):
    P = [(x+22, 52), (x+62, 46), (x+104, 50), (x+42, 84), (x+88, 82)]
    o = [rect(x, 28, 126, 74, c, 1.4, r=8)]
    if pairs: o += [dashed(*P[i], *P[j], "muted") for i in range(5) for j in range(i)]
    return o + [dot(p[0], p[1], 4.5, c) for p in P]
twin = svg(330, 126, "Real electrons repel each other. Kohn-Sham electrons do not, but have the same density",
    *box(4, "kaki", True), *box(200, "move", False), both(138, 65, 192, 65, "arrow"),
    text(165, 56, "Same *ρ*", "arrow", "middle", 11),
    text(67, 18, "Real electrons", "ink", "middle", 12), text(263, 18, "Kohn–Sham electrons", "ink", "middle", 12),
    text(67, 119, "All tied together", "muted", "middle", 11), text(263, 119, "Independent", "muted", "middle", 11))
# 2: bars
rows = [("Nuclei attract", -199.1, "−199.1"), ("*T*_s", 76, "+76.0"), ("*J*", 46.8, "+46.8"), ("Nuclei repel", 9.2, "+9.2"), ("Exchange", -9.0, "−9.0"), ("Correlation", -0.4, "−0.4")]
B = []
for i, (w, v, n) in enumerate(rows):
    y = 8 + 21*i; c = "move" if i > 3 else "muted"; s = 0.5
    x0 = 210; L = max(abs(v)*s, 1.5)
    B += [rect(x0-L if v < 0 else x0, y, L, 13, c, 1, fill=c, opacity=.55), text(4, y+11, w, "move" if i > 3 else "ink", "start", 12), text(262 if v > 0 else 218, y+11, n, "ink", "start", 11)]
bars = svg(300, 136, "Energy of water in hartree, only exchange and correlation are approximated", *B, line(210, 2, 210, 132, "ink", 1.2))
# 3: move a little density
mu = svg(280, 116, "Moving a little density from A to B at the minimum does not change the energy",
    line(14, 92, 270, 92, "ink", 1.4), line(14, 12, 14, 92, "ink", 1.4),
    path("M14 24 C50 70 80 74 120 74 C150 74 165 52 190 52 C220 52 235 84 268 86", "move", 2),
    arc(135, 108, 78, 48, 132, "arrow", 1.4), arrow(182, 46, 187, 50, "arrow", 1.4),
    text(83, 107, "A"), text(190, 107, "B"), text(135, 22, "Energy stays the same", "arrow", "middle", 11), text(20, 14, "*ρ*", "ink", "start"))
# 4: errors
E = []
X = lambda v: 100 + 4.2*v
for i, (w, h, n) in enumerate([("LDA", 4, 39), ("PBE", -4.5, 15.5), ("r2SCAN", -1.7, -8), ("B3LYP", 1.3, 1.6), ("PBE0", -4.8, -3)]):
    y = 34 + 20*i
    E += [text(4, y+4, w, "ink", "start", 12), line(62, y, 275, y, "muted", .6), dot(X(h), y-(2.5 if w == "B3LYP" else 0), 4, "arrow"), dot(X(n), y+(2.5 if w == "B3LYP" else 0), 4, "move")]
err = svg(290, 142, "Error of the bond energy of H2 and N2 in kcal/mol with five functionals",
    line(100, 22, 100, 122, "ink", 1.2), *E, text(X(4), 20, "H_2", "arrow", "middle", 11), text(X(39), 20, "N_2", "move", "middle", 11),
    *[text(X(v), 137, w, "muted", "middle", 11) for v, w in ((0, "0"), (20, "+20"), (40, "+40"))])
# 5: gaps
Y = lambda e: 70 - 6.6*e
G = []
for i, (w, lo, hi, g) in enumerate([("PBE", -6.3, -1.1, "5.2"), ("B3LYP", -7.1, -.4, "6.7"), ("PBE0", -7.3, -.2, "7.1"), ("HF", -9.1, 3.4, "12.5"), ("*I* − *A*", -9.25, 1.15, "10.4")]):
    x = 60 + 58*i; m = i == 4
    G += [line(x-17, Y(lo), x+17, Y(lo), "ink" if m else "move", 2.4), line(x-17, Y(hi), x+17, Y(hi), "ink" if m else "arrow", 2.4), both(x, Y(lo)-2, x, Y(hi)+2, "muted"),
          text(x+4, Y((lo+hi)/2)+4, g, "ink", "start", 11), text(x, 164, w, "ink", "middle", 11)]
gaps = svg(330, 170, "HOMO and LUMO of benzene with four methods, and the measured I minus A",
    line(32, 14, 32, 148, "ink", 1.2), *[line(32, Y(v), 322, Y(v), "muted", .4) for v in (0, -5, -10)],
    *[text(28, Y(v)+4, w, "muted", "end", 11) for v, w in ((0, "0"), (-5, "−5"), (-10, "−10"))], text(26, 10, "eV", "muted", "end", 11),
    text(60, Y(-1.1)-6, "LUMO", "arrow", "middle", 10), text(60, Y(-6.3)+13, "HOMO", "move", "middle", 10), *G)
# 6: grid
D = []
for cx, s in ((80, -1), (150, 1)):
    for k, r in enumerate((8, 14, 22, 33, 48)):
        n = 8 + 2*k
        for j in range(n):
            t = 2*pi*(j+.5)/n; x, y = cx + r*cos(t), 60 + r*sin(t)
            if (x-115)*s > 2: D.append(dot(x, y, 1.6, "move" if s < 0 else "arrow"))
grid = svg(230, 126, "Points of the grid on shells around two nuclei, dense near each nucleus", dashed(115, 8, 115, 112, "muted"), *D, dot(80, 60, 4, "ink"), dot(150, 60, 4, "ink"))
# 6: noise
b = Axes(20, 86, 200, 70, (0, 10), (0, 10))
wig = lambda x: 6.3 + 1.6*sin(3.1*x) + 1.1*sin(5.3*x+1)
nz = [(b.X(i/20), b.Y(wig(i/20))) for i in range(201)]
noise = svg(290, 108, "Energy while the molecule is turned: flat with a fine grid, noisy with a coarse one",
    line(20, 10, 20, 86, "ink", 1.3), line(20, 86, 222, 86, "ink", 1.3), poly(nz, "kaki", 1.8), line(20, b.Y(2.4), 220, b.Y(2.4), "move", 2),
    text(12, 14, "*E*", "ink", "end", 11), text(120, 102, "Molecule turned", "muted", "middle", 11), text(227, 44, "Coarse", "kaki", "start", 11), text(227, b.Y(2.4)+4, "Fine", "move", "start", 11))
# 7: loop
loop = svg(300, 130, "The loop: density, potentials, orbitals, new density, mix",
    rect(4, 14, 96, 30, "move", 1.4, r=6), text(52, 33, "Density *ρ*", "ink", "middle", 12),
    rect(196, 14, 100, 30, "ink", 1.4, r=6), text(246, 33, "*v*_H, *v*_{xc}", "ink", "middle", 12),
    rect(196, 86, 100, 30, "ink", 1.4, r=6), text(246, 105, "Lowest orbitals", "ink", "middle", 12),
    rect(4, 86, 96, 30, "ink", 1.4, r=6), text(52, 105, "New density", "ink", "middle", 12),
    arrow(104, 29, 192, 29), arrow(246, 48, 246, 82), arrow(192, 101, 104, 101), arrow(52, 82, 52, 48, "move"), text(62, 69, "Mix ½ and ½", "move", "start", 11))
# 7: Gauss
gs = svg(250, 124, "Charge inside r acts from the center, each shell outside adds q over its own radius",
    circle(66, 62, 56, "arrow", 1.6, dash="4 3"), circle(66, 62, 32, "move", 1.4, fill="move", opacity=.2), dot(66, 62, 3, "ink"), line(66, 62, 98, 62, "ink", 1.2), text(80, 57, "*r*", "ink", "middle", 12),
    line(90, 79, 134, 96, "move", .8), text(138, 100, "Inside: *q*/*r*", "move", "start", 12), line(118, 40, 134, 32, "arrow", .8), text(138, 34, "Shell: *q*/*r*′", "arrow", "start", 12))
build("comp-chem/unit5-dft", co=co, fn=fn, twin=twin, bars=bars, mu=mu, err=err, gaps=gaps, grid=grid, noise=noise, loop=loop, gs=gs)
