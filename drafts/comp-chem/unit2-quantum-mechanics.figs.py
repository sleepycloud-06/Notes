import sys; sys.path.insert(0, "/tmp/claude-0/s/608617460701/scratchpad/nb")
from svg import *
from math import *

def wave(x0, x1, y, amp, f, n=60):
    return [(round(x0+(x1-x0)*i/n, 1), round(y-amp*f(i/n), 1)) for i in range(n+1)]

# 1 box
p=[]
for n,y,e,k in ((1,150,"*E*_1","0"),(2,104,"4*E*_1","1"),(3,40,"9*E*_1","2")):
    p+=[dashed(40,y,160,y,"muted"), poly(wave(40,160,y,14,lambda t,n=n:sin(n*pi*t)),"move",2),
        text(170,y+4,f"*n* = {n}","ink","start"), text(214,y+4,e,"arrow","start"), text(270,y+4,k,"ink")]
box=svg(300,190,"Particle in a box: standing waves with one, two and three half waves, energies 1, 4 and 9, nodes 0, 1 and 2",
    line(40,18,40,164,"ink",2), line(160,18,160,164,"ink",2), line(40,164,160,164,"ink",2),
    text(270,16,"Nodes","muted"), text(40,180,"0"), text(160,180,"*L*"), *p)

# 1 dye
p=[]
for n in range(1,6):
    y=150-n*n*5.2
    p+=[level(90,y,70,"ink"), text(46,y+4,f"*n* = {n}","ink","end",11 if n<3 else 12)]
    if n<5: p.append(electrons(90,y,"ud","move"))
dye=svg(240,160,"Eight pi electrons fill levels 1 to 4; light lifts one from level 4 to level 5",
    *p, arrow(142,66,142,22,"arrow"), text(152,48,"Light, Δ*E*","arrow","start"))

# 2 grid
f=lambda t: sin(pi*t)**1.0
p=[poly(wave(14,130,96,58,f),"ink",1.5), line(10,96,134,96,"muted")]
for i in range(1,7):
    x=14+116*i/7; y=96-58*f(i/7)
    p+=[line(x,96,x,y,"move",1.2), dot(x,y,3,"move")]
M=[[2,-1,0,0],[-1,2,-1,0],[0,-1,2,-1],[0,0,-1,2]]
for r in range(4):
    for c in range(4):
        v=M[r][c]; p.append(text(200+c*26, 38+r*22, str(v).replace("-","−"), "move" if v else "muted"))
grid=svg(310,136,"A wave as values on grid points; the second derivative becomes a matrix with 2 on the diagonal and minus 1 beside it",
    *p, arrow(142,68,170,68,"arrow"), path("M186 20h-6v96h6","ink",1.5), path("M292 20h6v96h-6","ink",1.5),
    text(72,118,"Values at the points","muted"), text(239,132,"−*ψ*″, times 1/*h*^2","muted"))

# 2 H2+
mo=svg(290,150,"Two 1s levels combine to a lower bonding level and an antibonding level that rises more",
    level(50,92,50,"ink"), level(240,92,50,"ink"), level(145,122,54,"move"), level(145,28,54,"plum"),
    dashed(75,92,118,122,"muted"), dashed(215,92,172,122,"muted"), dashed(75,92,118,28,"muted"), dashed(215,92,172,28,"muted"),
    text(50,110,"*χ*_1"), text(240,110,"*χ*_2"), text(50,84,"*α*","muted"), text(240,84,"*α*","muted"),
    text(145,141,"Bonding, *χ*_1 + *χ*_2","move"), text(145,18,"Antibonding, *χ*_1 − *χ*_2","plum"))

# 3 Morse
D,re,a,w,wx=4.62,1.275,1.867,.3708,.00744
ax=Axes(34,158,250,136,(.85,3),(0,5.4))
morse=lambda r: D*(1-exp(-a*(r-re)))**2
p=[]
for v in (0,2,4,6,8,10):
    E=(v+.5)*w-(v+.5)**2*wx; s=sqrt(E/D)
    p.append(line(ax.X(re-log(1+s)/a),ax.Y(E),ax.X(re-log(1-s)/a),ax.Y(E),"move",1))
k=D*a*a
mors=svg(300,192,"Energy of HCl against bond length: parabola and real curve, whose levels come closer together",
    ax.frame("","",xticks=[(1,"1"),(1.5,"1.5"),(2,"2"),(2.5,"2.5")],yticks=[(0,"0"),(2,"2"),(4,"4")]),
    dashed(34,ax.Y(D),284,ax.Y(D),"muted"),
    ax.curve(lambda r:k*(r-re)**2,.875,re+sqrt(5.2/k),"muted",1.5,"4 3"), ax.curve(morse,.905,3,"move",2), *p,
    text(38,14,"Energy (eV)","muted","start"), text(160,188,"H–Cl distance (Å)","muted"),
    text(ax.X(1.66),18,"Spring","muted","start"), text(284,ax.Y(D)-6,"Bond broken","muted","end"), text(ax.X(2.2),ax.Y(2.6),"Real bond","move","start"))

# 3 isotope
xs=lambda x:(x-80)**2*.021
pts=[(x,round(128-xs(x),1)) for x in range(14,146,3)]
iso=svg(270,150,"The C-D level lies deeper than the C-H level in the same valley, so its barrier is higher",
    poly(pts,"ink",1.5), line(44,101,116,101,"plum",2), line(52,112,108,112,"arrow",2),
    text(124,96,"C–H","plum","start"), text(124,125,"C–D","arrow","start"),
    line(180,24,250,24,"ink",1.5), text(215,16,"Transition state"),
    arrow(196,101,196,27,"plum"), arrow(234,112,234,27,"arrow"), dashed(116,101,204,101,"plum"), dashed(108,112,242,112,"arrow"),
    text(205,134,"1.1 kcal/mol apart","muted"))

# 4 radial
ax=Axes(30,140,270,116,(0,14),(0,.6))
rad=svg(310,176,"Radial distribution of 1s, 2s and 2p in hydrogen: 1s peaks at 1 bohr, 2s has a small inner peak",
    ax.frame("","",xticks=[(i,str(i)) for i in (0,2,4,6,8,10,12)],yticks=[(.2,"0.2"),(.4,"0.4")]),
    ax.curve(lambda r:4*r*r*exp(-2*r),0,14,"move",2), ax.curve(lambda r:r*r*(2-r)**2*exp(-r)/8,0,14,"arrow",2),
    ax.curve(lambda r:r**4*exp(-r)/24,0,14,"kaki",2), dashed(ax.X(1),140,ax.X(1),ax.Y(.54),"muted"),
    text(ax.X(1.8),ax.Y(.46),"1s","move","start"), text(ax.X(3.7),ax.Y(.225),"2p","kaki"), text(ax.X(6.6),ax.Y(.19),"2s","arrow","start"),
    text(165,172,"Distance *r* (bohr)","muted"), text(34,14,"4π*r*^2|*ψ*|^2","muted","start"))

# 4 virial
vir=svg(230,130,"Kinetic +0.5, potential -1.0, total -0.5 hartree",
    line(14,46,216,46,"ink",1), rect(30,16,34,30,"plum",1.2,None,"none"), rect(98,46,34,60,"arrow",1.2,None,"none"), rect(166,46,34,30,"move",1.2,None,"none"),
    text(47,36,"+0.5","plum"), text(115,80,"−1.0","arrow"), text(183,66,"−0.5","move"),
    text(47,62,"Kinetic","muted"), text(115,122,"Potential","muted"), text(183,92,"Total","muted"))

# 5 valley
ax=Axes(40,142,250,120,(0,1),(-.55,0))
val=svg(300,178,"Energy of one Gaussian against b: a valley with bottom -0.424 at b = 0.283, above the exact -0.5",
    line(40,20,40,142,"ink",1.2), line(40,142,290,142,"ink",1.2),
    *[text(34,ax.Y(v)+4,s,"ink","end",11) for v,s in ((0,"0"),(-.2,"−0.2"),(-.4,"−0.4"))],
    *[text(ax.X(v),156,s,"ink","middle",11) for v,s in ((0,"0"),(.5,"0.5"),(1,"1"))],
    ax.curve(lambda b:1.5*b-2*sqrt(2*b/pi),.004,1,"move",2), dot(ax.X(.283),ax.Y(-.4244),3.5,"move"),
    dashed(40,ax.Y(-.5),290,ax.Y(-.5),"arrow"), text(290,ax.Y(-.5)-5,"Exact: −0.500","arrow","end"),
    text(ax.X(.32),ax.Y(-.34),"Best: −0.424","move"), text(ax.X(.1),ax.Y(-.13),"Too wide","muted","start"), text(ax.X(.66),ax.Y(-.13),"Too narrow","muted"),
    text(165,174,"Exponent *b*","muted"), text(46,16,"*E* (hartree)","muted","start"))

# 5 gaussian vs exact
ax=Axes(20,84,220,74,(0,5),(0,.6))
b=8/9/pi
gau=svg(260,118,"Exact 1s wave with a sharp tip and the best Gaussian, flat at the nucleus and falling off too fast",
    ax.frame("","",xticks=[(i,str(i)) for i in range(6)],yticks=[]),
    ax.curve(lambda r:exp(-r)/sqrt(pi),0,5,"ink",2), ax.curve(lambda r:(2*b/pi)**.75*exp(-b*r*r),0,5,"move",2),
    text(ax.X(.45),ax.Y(.43),"Exact: sharp tip","ink","start"), text(ax.X(1.55),ax.Y(.2),"Best Gaussian","move","start"),
    text(130,115,"*r* (bohr)","muted"))

# 6 BO
bo=svg(330,96,"First the nuclei stand still and the electrons are solved, then the nuclei move on the energy surface",
    rect(4,8,140,78,"move",1.3,None,"none",1,5), rect(186,8,140,78,"arrow",1.3,None,"none",1,5), arrow(146,47,183,47),
    text(74,30,"First: nuclei fixed","ink"), text(74,50,"Solve the electrons","ink"), text(74,70,"→ energy *E*(*R*)","move"),
    text(256,30,"Then: nuclei move","ink"), text(256,50,"on the surface *E*(*R*)","ink"), text(256,70,"Vibrate, rotate, react","arrow"))

# 6 Fermi
ax=Axes(14,106,270,86,(0,1),(0,3.3))
A,B=sin(.3*pi),sin(.6*pi); N=.5*(A*A+B*B)
fermi=svg(300,142,"Chance to find electron 2 when electron 1 sits at 0.3: zero there for equal spins, not zero for opposite spins",
    ax.frame("","",xticks=[(0,"0"),(.3,"0.3"),(.5,"0.5"),(1,"1")],yticks=[]),
    dashed(ax.X(.3),106,ax.X(.3),20,"arrow"), text(ax.X(.3),14,"Electron 1","arrow"),
    ax.curve(lambda x:(A*A*sin(2*pi*x)**2+B*B*sin(pi*x)**2)/N,0,1,"muted",1.5,"4 3"),
    ax.curve(lambda x:(A*sin(2*pi*x)-B*sin(pi*x))**2/N,0,1,"move",2),
    text(ax.X(.285),ax.Y(1.95),"Opposite spins","muted","end",10), text(ax.X(.8),ax.Y(3.0),"Equal spins","move","start"),
    text(150,138,"Position of electron 2","muted"))

# 6 helium
he=svg(270,128,"Helium 1s2s: triplet at 19.8 eV, singlet at 20.6 eV above the ground state",
    level(70,20,70,"ink"), level(70,54,70,"move"), level(70,112,70,"ink"), both(48,22,48,52,"arrow"), text(40,41,"0.8 eV","arrow","end",11),
    text(114,24,"20.6 eV: singlet, ↑↓","ink","start"), text(114,58,"19.8 eV: triplet, ↑↑","move","start"), text(114,116,"0: both in 1s","ink","start"), text(70,88,"⋮","muted"))

# 7 wall
def two(x0,sgn,col,lab):
    L=130
    def g(t):
        return exp(-((t-.25)/.115)**2)+sgn*exp(-((t-.75)/.115)**2)
    return [rect(x0+L*.45,30,L*.1,58,"muted",1,None,"none"), line(x0,20,x0,88,"ink",2), line(x0+L,20,x0+L,88,"ink",2), line(x0,88,x0+L,88,"ink",1.2),
            dashed(x0,62,x0+L,62,"muted"), poly(wave(x0,x0+L,62,22,g),col,2), text(x0+L/2,106,lab,col)]
wall=svg(310,112,"Box with a wall in the middle: lower state with equal signs, upper state with opposite signs",
    *two(10,1,"move","Lower: bonding"), *two(170,-1,"plum","Upper: antibonding"))

build("comp-chem/unit2-quantum-mechanics", box=box, dye=dye, grid=grid, mo=mo, morse=mors, iso=iso, rad=rad, vir=vir, val=val, gau=gau, bo=bo, fermi=fermi, he=he, wall=wall)
