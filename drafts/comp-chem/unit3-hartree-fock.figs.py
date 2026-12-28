import sys, math; sys.path.insert(0, "/tmp/claude-0/s/608617460701/scratchpad/nb")
from svg import *
Z=12.5
def T(x,y,w,c=None,a="middle",s=Z,halo=False): return text(x,y,w,c,a,s,halo)
def spin(x,y,s,c="move",h=16):
    return arrow(x,y+h/2,x,y-h/2,c,1.8,6) if s=="u" else arrow(x,y-h/2,x,y+h/2,c,1.8,6)
def cloud(x,y,s): return [circle(x,y,25,"move",0.1,fill="move",opacity=.16),circle(x,y,13,"move",0.1,fill="move",opacity=.25),spin(x,y,s)]
pairs=svg(250,104,"A pair with opposite spins costs J, a pair with equal spins J minus K",
  *cloud(30,34,"u"),*cloud(84,34,"d"),*cloud(166,34,"u"),*cloud(220,34,"u"),
  both(44,34,70,34,"arrow"),both(180,34,206,34,"arrow"),
  T(57,78,"Opposite spins"),T(57,97,"*J*","arrow"),T(193,78,"Equal spins"),T(193,97,"*J* − *K*","arrow"))
def el(x,y,s,l,lx,a): return [circle(x,y,13,"ink",1.4,fill="surface"),spin(x,y,s),T(lx,y+4,l,None,a)]
beryllium=svg(270,142,"The six pairs of beryllium: J11 in 1s, J22 in 2s, four J12 between them, two of these minus K12",
  line(75,28,195,28),line(75,112,195,112),line(75,28,75,112,"move",2.2),line(195,28,195,112,"move",2.2),
  line(75,28,195,112,"muted",1.3),line(195,28,75,112,"muted",1.3),
  *el(75,28,"u","2s",54,"end"),*el(195,28,"d","2s",216,"start"),*el(75,112,"u","1s",54,"end"),*el(195,112,"d","1s",216,"start"),
  T(135,20,"*J*_{22}"),T(135,132,"*J*_{11}"),T(135,58,"*J*_{12}","muted"),T(135,93,"*J*_{12}","muted"),
  T(67,74,"*J*_{12} − *K*_{12}","move","end"),T(203,74,"*J*_{12} − *K*_{12}","move","start"))
def box(x,y,w,a,b=None,c="ink"):
    r=[rect(x,y,w,40,c,1.5,r=5)]
    return r+([T(x+w/2,y+25,a)] if not b else [T(x+w/2,y+17,a),T(x+w/2,y+33,b)])
loop=svg(372,128,"The loop: guess P, build F, solve FC = SCe, fill the lowest orbitals, new P, compare, and back to F or done",
  *box(2,6,84,"Guess *P*"),*box(128,6,96,"*F* from *P*",None,"move"),*box(262,6,108,"Solve","*FC* = *SCε*"),
  *box(262,82,108,"Fill lowest"),*box(128,82,96,"New *P*","Same?","arrow"),*box(2,82,84,"Done"),
  arrow(86,26,126,26,"ink",1.6),arrow(224,26,260,26,"ink",1.6),arrow(316,46,316,80,"ink",1.6),arrow(262,102,226,102,"ink",1.6),
  arrow(128,102,88,102,"move",1.8),arrow(176,82,176,48,"arrow",1.8),T(107,95,"yes","move"),T(184,69,"no","arrow","start"))
A=Axes(48,132,196,104,(0,25),(-8,2))
pl=[(1,1.9),(2,.8),(3,.75),(4,.45),(5,.4),(6,.1)]+[(k,.1-(k-6)*8.1/18) for k in range(7,25)]
di=[(1,.75),(2,.4),(3,-.6),(4,-2.5),(5,-4),(6,-5.2),(7,-6.6),(8,-8)]
rounds=svg(262,166,"Error of the water energy in each round: plain iteration needs about 24 rounds, DIIS 8",
  A.frame("","",xticks=[(0,"0"),(8,"8"),(16,"16"),(24,"24")],yticks=[(0,"1"),(-4,"10^{−4}"),(-8,"10^{−8}")]),
  poly([(A.X(x),A.Y(y)) for x,y in pl],"kaki",1.8),poly([(A.X(x),A.Y(y)) for x,y in di],"move",1.8),*[dot(A.X(x),A.Y(y),2.6,"move") for x,y in di],
  T(48,14,"Error (hartree)",None,"start"),T(146,163,"Round"),T(170,62,"Plain","kaki","start"),T(66,118,"DIIS","move","start"))
def yy(e): return 128-(e+.578)*78
levels=svg(290,160,"Orbital energies of H2: sigma g at -0.578, sigma u at +0.670, the free atoms at -0.467 hartree",
  dashed(66,yy(-.467),112,yy(.67)),dashed(66,yy(-.467),112,yy(-.578)),dashed(224,yy(-.467),178,yy(.67)),dashed(224,yy(-.467),178,yy(-.578)),
  level(42,yy(-.467),48),level(248,yy(-.467),48),level(145,yy(.67),66,"kaki"),level(145,yy(-.578),66,"move"),
  electrons(42,yy(-.467),"u"),electrons(248,yy(-.467),"d"),electrons(145,yy(-.578),"ud"),
  T(42,yy(-.467)-14,"−0.467"),T(42,yy(-.467)+19,"H, 1s"),T(248,yy(-.467)+19,"H, 1s"),
  T(145,yy(.67)-9,"σ_u   +0.670","kaki"),T(145,yy(-.578)+22,"σ_g   −0.578","move"))
def wy(e): return 24+(e-8.9)*4.9
def col(x,v,c): return [level(x,wy(e),44,c) for e in v]+[T(x+26,wy(e)+(4 if i!=1 or x>200 else 6)-(2 if i==0 and x<200 else 0),n,None,"start",11.5) for i,(e,n) in enumerate(zip(v,["%.1f"%q for q in v]))]
hf,me,pb=[13.8,15.8,19.4,36.7],[12.6,14.8,18.8,32.6],[8.9,11.0,14.8,28.3]
water=svg(306,178,"Ionization energies of water in eV: Hartree-Fock 13.8, 15.8, 19.4, 36.7; measured 12.6, 14.8, 18.8, 32.6; PBE0 8.9, 11.0, 14.8, 28.3",
  *col(54,hf,"kaki"),*col(148,me,"move"),*col(242,pb,"arrow"),
  *[dashed(106,wy(a),124,wy(b)) for a,b in zip(hf,me)],*[dashed(200,wy(a),218,wy(b)) for a,b in zip(me,pb)],
  T(54,12,"HF (eV)","kaki"),T(148,12,"Measured","move"),T(242,12,"PBE0","arrow"),
  T(27,wy(13.8)+2,"1b_1",None,"end",11.5),T(27,wy(15.8)+6,"3a_1",None,"end",11.5),T(27,wy(19.4)+4,"1b_2",None,"end",11.5),T(27,wy(36.7)+4,"2a_1",None,"end",11.5))
def lobe(x,y,L,W,ang,c,op=.3):
    a=math.radians(ang);ux,uy=math.cos(a),-math.sin(a);px,py=-uy,ux
    p=lambda s,t:f"{x+ux*s+px*t:.1f} {y+uy*s+py*t:.1f}"
    d=f"M{p(0,0)}C{p(L*.35,W*.55)} {p(L*.95,W*1.1)} {p(L,0)}C{p(L*.95,-W*1.1)} {p(L*.35,-W*.55)} {p(0,0)}Z"
    return [path(d,c,.1,fill=c,opacity=op),path(d,c,1.4)]
lonepairs=svg(270,136,"The two lone pairs of water: a pure p orbital perpendicular to the plane, and one in the plane",
  line(20,56,106,56,"muted",1.4),*lobe(63,56,38,22,90,"move"),*lobe(63,56,38,22,270,"arrow"),circle(63,56,9,"ink",1.3,fill="surface"),T(63,60.5,"O"),
  T(16,48,"H"),T(63,114,"Side view"),T(63,131,"12.6 eV: p","move"),
  *lobe(200,52,40,30,90,"move"),line(192,58,170,78),line(208,58,230,78),circle(200,52,9,"ink",1.3,fill="surface"),T(200,56.5,"O"),T(163,88,"H"),T(237,88,"H"),
  T(200,114,"Front view"),T(200,131,"14.8 eV: p + s","move"))
carbonyl=svg(220,126,"The pi star orbital of C=O has its large lobe on carbon, where the nucleophile comes",
  *lobe(96,64,50,34,90,"move"),*lobe(96,64,50,34,270,"arrow"),*lobe(162,64,32,20,90,"arrow"),*lobe(162,64,32,20,270,"move"),
  line(106,61,152,61),line(106,67,152,67),circle(96,64,9,"surface",.1,fill="surface"),circle(162,64,9,"surface",.1,fill="surface"),T(96,68.5,"C"),T(162,68.5,"O"),
  T(20,27,"Nu:","plum"),arrow(34,28,72,42,"plum",1.8),T(196,30,"π^∗"))
R=[.5,.6,.7,.74,.8,.9,1,1.1,1.2,1.3,1.5,1.75,2,2.5,3,4]
rh=[-39.96,-72.66,-83.12,-83.68,-82,-74.74,-64.28,-52.28,-39.69,-27.07,-2.94,23.91,46.72,81.56,105.33,132.55]
uh=[-39.69,-28.41,-14.49,-6.24,-2.69,-.5,-.09,0]
ex=[-63.54,-96.57,-107.55,-108.38,-107.17,-100.9,-91.7,-81.26,-70.56,-60.2,-41.76,-24.34,-13.07,-3.18,-.69,-.03]
C=Axes(44,172,236,150,(.4,4),(-120,140))
def smooth(P):
    d=f"M{P[0][0]:.1f} {P[0][1]:.1f}"
    for i in range(len(P)-1):
        a=P[max(i-1,0)];b=P[i];c=P[i+1];e=P[min(i+2,len(P)-1)]
        d+=f"C{b[0]+(c[0]-a[0])/6:.1f} {b[1]+(c[1]-a[1])/6:.1f} {c[0]-(e[0]-b[0])/6:.1f} {c[1]-(e[1]-b[1])/6:.1f} {c[0]:.1f} {c[1]:.1f}"
    return d
def cv(r,e,c): return path(smooth([(C.X(a),C.Y(b)) for a,b in zip(r,e)]),c,2)
curve=svg(296,206,"Pulling H2 apart: RHF rises far above two atoms, UHF leaves it at 1.2 angstrom and ends at zero, the exact curve lies below both",
  line(44,172,280,172),line(44,22,44,172),*[line(C.X(k),172,C.X(k),176) for k in (1,2,3,4)],*[T(C.X(k),189,str(k)) for k in (1,2,3,4)],
  *[T(38,C.Y(k)+4,str(k).replace("-","−"),None,"end") for k in (-100,0,100)],dashed(44,C.Y(0),280,C.Y(0)),
  cv(R,rh,"kaki"),cv(R,ex,"ink"),cv([1.2]+R[9:],uh,"move"),dot(C.X(1.2),C.Y(-39.69),3.6,"move"),
  T(44,13,"kcal/mol",None,"middle"),T(C.X(2)-6,C.Y(75),"RHF","kaki","end"),T(C.X(2.3),C.Y(9),"UHF","move"),T(C.X(2.05),C.Y(-42),"Exact",None,"start"),
  T(C.X(1.2)-5,C.Y(-20),"1.2 Å","move","end",11.5),T(162,204,"*R* (Å)"))
def two(x,a,b):
    r=[circle(x,20,17,"ink",1.3),circle(x+36,20,17,"ink",1.3)]
    for X,s in((x,a),(x+36,b)):
        k=len(s)
        for i,q in enumerate(s): r.append(spin(X+(i-(k-1)/2)*10,20,q))
    return r
four=svg(356,72,"The restricted wavefunction of H2: four arrangements with 25 percent each, two covalent, two ionic",
  *two(20,"u","d"),*two(112,"d","u"),*two(206,"ud",""),*two(298,"","ud"),
  *[T(x,52,"25%") for x in(38,130,224,316)],T(84,68,"Covalent","move"),T(270,68,"Ionic","kaki"))
D=Axes(38,120,200,90,(0,180),(.5,1.3))
g=lambda t:.645*(1+.365*math.sin(math.radians(t/2)))**2
angle=svg(256,158,"Relative chance of the angle between the two electrons of helium: flat in Hartree-Fock, in reality larger on opposite sides",
  D.frame("","",xticks=[(0,"0°"),(90,"90°"),(180,"180°")],yticks=[(.6,"0.6"),(1,"1"),(1.2,"1.2")]),
  dashed(38,D.Y(1),238,D.Y(1),"kaki",1.8),D.curve(g,0,180,"move",2),
  T(38,14,"Chance, He",None,"start"),T(60,D.Y(1)-6,"Hartree–Fock","kaki","start"),T(150,D.Y(.82),"Real","move","start"),T(138,154,"Angle between electrons"))
N=[("HF",115,"kaki"),("MP2",235,"arrow"),("CCSD",214,"arrow"),("CCSD(T)",223,"arrow"),("PBE",244,"move"),("B3LYP",230,"move"),("PBE0",226,"move")]
s=.68
bars=[]
for i,(a,v,c) in enumerate(N):
    y=22+i*18; bars+=[rect(62,y,v*s,12,c,.1,fill=c),T(56,y+10.5,a,None,"end",12),T(62+v*s+(6 if v<200 or v>228 else 8+(228-v)*s),y+10.5,str(v),None,"start",12)]
nitrogen=svg(276,170,"Bond energy of N2 in kcal/mol: Hartree-Fock 115, MP2 235, CCSD 214, CCSD(T) 223, PBE 244, B3LYP 230, PBE0 226, measured 228",
  *bars,dashed(62+228*s,16,62+228*s,150,"ink",1.4),T(62,11,"Bond energy of N_2 (kcal/mol)",None,"start",12),T(62+228*s,165,"Measured 228",None,"middle",12))
start=svg(250,92,"Two starts for UHF: spin up left and spin down right leads to UHF, both spins in the same place stays RHF",
  *two(30,"u","d"),*two(168,"ud","ud"),T(48,56,"↑ left, ↓ right"),T(48,76,"→ UHF","move"),T(186,56,"Same place"),T(186,76,"→ RHF","kaki"))
build("comp-chem/unit3-hartree-fock",pairs=pairs,beryllium=beryllium,loop=loop,rounds=rounds,levels=levels,water=water,lonepairs=lonepairs,carbonyl=carbonyl,curve=curve,four=four,angle=angle,nitrogen=nitrogen,start=start)
