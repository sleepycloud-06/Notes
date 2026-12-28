import sys; sys.path.insert(0, "/tmp/claude-0/s/608617460701/scratchpad/nb")
from svg import *
from math import exp, pi, sqrt
def g(c,s,h,x0,x1,y0,n=60):
    return [(x0+(x1-x0)*i/n, y0-h*exp(-((x0+(x1-x0)*i/n-c)/s)**2)) for i in range(n+1)]
def pd(p, close=False): return "M"+" L".join("%.1f %.1f"%q for q in p)+(" Z" if close else "")
pa=g(95,42,75,10,270,95); pb=g(165,32,75,10,270,95)
pp=[(x,95-(95-y)*(95-v)/75) for (x,y),(_,v) in zip(pa,pb)]
product=svg(280,122,"The product of a Gaussian on atom A and one on atom B is a single Gaussian between them",
  path(pd(pa),"arrow"),path(pd(pb),"kaki"),path(pd(pp,True),"move",1.8,fill="move",opacity=.25),path(pd(pp),"move",2),
  line(10,95,270,95),line(95,92,95,98),line(165,92,165,98),
  text(95,113,"Atom A","arrow"),text(165,113,"Atom B","kaki"),text(218,58,"Product","move","start"),line(214,58,150,72,"muted",.8))
P=[(2.227660,.154329),(.405771,.535328),(.109818,.444635)]
G=[(lambda r,a=a,c=c: c*(2*a/pi)**.75*exp(-a*r*r)) for a,c in P]
ax=Axes(34,140,240,122,(0,4),(0,.6))
contract=svg(290,178,"Three Gaussians of different width and their sum, which follows the exact 1s function except at the tip",
  ax.frame("","",xticks=[(i,str(i)) for i in range(5)],yticks=[(.2,"0.2"),(.4,"0.4"),(.6,"0.6")]),
  *[ax.curve(f,0,4,"muted",1.1,"4 3") for f in G],
  ax.curve(lambda r:exp(-r)/sqrt(pi),0,4,"ink",1.3),ax.curve(lambda r:sum(f(r) for f in G),0,4,"move",2),
  text(56,34,"Exact: a tip","ink","start"),text(100,72,"Sum of three","move","start"),text(150,108,"The pieces","muted","start"),
  text(154,174,"Distance (bohr)","muted"))
r=[]
for i,(n,k) in enumerate([("1s",[(1,5,"ink")]),("2s",[(1,4,"move"),(1,8,"move")]),("2p",[(3,4,"move"),(3,8,"move")]),("3d",[(5,5,"arrow")])]):
    y=36+i*25; r.append(text(16,y+4,n,"ink","start")); x=52
    for m,s,c in k:
        for j in range(m): r.append(circle(x+s,y,s,c,1,fill=c,opacity=.35 if s==8 else .9)); x+=2*s+5
        x+=4
    r.append(text(172,y+4,["Core","Tight + wide","","Polarization"][i],"muted","start") if i!=2 else "")
    r.append(text(276,y+4,["1","2","6","5"][i],"ink","end"))
carbon=svg(290,142,"Basis functions of carbon in def2-SVP: 1 for 1s, 2 for 2s, 6 for 2p, 5 for d, together 14",
  text(16,14,"Carbon in def2-SVP","ink","start"),*[q for q in r if q],line(255,122,278,122),text(276,138,"14","move","end"))
def lobe(x,y,dx,dy,c="move"):
    return path(f"M{x} {y} C{x-17+dx} {y+dy*.45:.1f} {x-15+dx*1.6} {y+dy} {x+dx} {y+dy} C{x+15+dx*1.2} {y+dy} {x+17+dx} {y+dy*.45:.1f} {x} {y} Z",c,1.5,fill=c,opacity=.3)
cl=[circle(82+a,46+b,9,"arrow",1,fill="arrow",opacity=o) for a,b,o in((-9,-9,.2),(9,-9,.6),(-9,9,.6),(9,9,.2))]
kinds=svg(290,112,"A little d function bends the lobes of a p orbital toward the bond; a diffuse function gives room far outside",
  lobe(28,46,0,-34),lobe(28,46,0,34),dot(28,46,2.5,"ink"),text(54,50,"+"),*cl,text(111,50,"="),
  lobe(134,46,12,-32),lobe(134,46,12,32),dot(134,46,2.5,"ink"),arrow(158,46,184,46,"muted"),
  circle(240,46,38,"kaki",1.2,fill="kaki",opacity=.12),circle(240,46,20,"move",1,fill="move",opacity=.3),circle(240,46,9,"move",1,fill="move",opacity=.8),
  text(90,104,"Polarization","move"),text(240,104,"Diffuse","kaki"))
ax=Axes(34,140,220,112,(1.8,4.2),(0,66)); cor=[(2,60),(3,22),(4,9)]; hf=[(2,25),(3,6),(4,1.3)]
conv=svg(290,164,"Missing energy of water: Hartree–Fock falls fast from 25 to 1 kcal/mol, correlation slowly from 60 over 22 to 9",
  text(8,14,"Missing energy of water (kcal/mol)","muted","start"),
  ax.frame("","",xticks=[(2,"DZ"),(3,"TZ"),(4,"QZ")],yticks=[(20,"20"),(40,"40"),(60,"60")]),
  *[line(ax.X(a[0]),ax.Y(a[1]),ax.X(b[0]),ax.Y(b[1]),c,1.8) for s,c in((cor,"arrow"),(hf,"move")) for a,b in zip(s,s[1:])],
  ax.points(cor,"arrow"),ax.points(hf,"move"),
  text(ax.X(2)+9,ax.Y(60)+3,"60","arrow","start"),text(ax.X(3)+4,ax.Y(22)-7,"22","arrow","start"),text(ax.X(4)+7,ax.Y(9)-4,"9","arrow","start"),
  text(ax.X(2)+4,ax.Y(25)-7,"25","move","start"),text(ax.X(4)+7,ax.Y(1.3)-3,"1","move","start"),
  text(128,64,"Correlation","arrow","start"),text(50,126,"HF","move","start"))
b=[]
for i,(n,v,c) in enumerate([("SVP",33.2,"kaki"),("TZVP",17.4,"kaki"),("QZVP",13.5,"kaki"),("SVPD",8.6,"move"),("TZVPD",8.5,"move")]):
    y=26+i*21+(5 if i>2 else 0); b+=[rect(56,y,v*5,13,c,1,fill=c,opacity=.75,r=2),text(50,y+11,n,"ink","end"),text(61+v*5,y+11,"−%.1f"%v,"ink","start")]
anion=svg(300,160,"Energy of methanol + hydroxide: −33.2, −17.4, −13.5 without diffuse functions, −8.6 and −8.5 with them",
  text(8,14,"CH_3OH + OH^− → CH_3O^− + H_2O (PBE0, kcal/mol)","muted","start"),
  *b,dashed(98.5,22,98.5,140,"ink"),text(98.5,154,"Converged","muted"),
  text(178,79,"No diffuse functions","kaki","start"),text(142,115,"With diffuse functions","move","start"))
def water(x,y,gh=False):
    s="muted" if gh else "ink"; f="surface" if gh else "arrow"
    return [line(x,y,x-11,y+9,s,1.2),line(x,y,x+11,y+9,s,1.2),circle(x,y,6,s if gh else "arrow",1.2,"2 2" if gh else None,fill=f),
            circle(x-11,y+9,3.5,s,1.1,fill="surface"),circle(x+11,y+9,3.5,s,1.1,fill="surface")]
def cloud(x,c): return circle(x,40,29,c,.8,fill=c,opacity=.16)
ghost=svg(320,92,"In the dimer each water uses the functions of both; alone it has only its own; with ghost atoms it has both again",
  cloud(34,"move"),cloud(74,"kaki"),*water(34,36),*water(74,36),cloud(156,"move"),*water(156,36),
  cloud(242,"move"),cloud(282,"kaki"),*water(242,36),*water(282,36,True),
  text(54,86,"Dimer"),text(156,86,"Alone: unfair","kaki"),text(262,86,"With ghost: fair","move"))
n=["SVP","TZVP","QZVP","SVPD","TZVPD"]; raw=[-8.48,-6.23,-5.53,-5.79,-5.35]; co=[-5.68,-5.66,-5.29,-5.39,-5.27]
ax=Axes(34,128,250,100,(.5,5.5),(-9,-4.8))
bsse=svg(296,150,"Water dimer in five def2 sets: raw −8.5, −6.2, −5.5, −5.8, −5.4; corrected −5.7, −5.7, −5.3, −5.4, −5.3",
  text(8,14,"Water dimer, PBE0-D4 (kcal/mol)","muted","start"),
  ax.frame("","",xticks=[(i+1,t) for i,t in enumerate(n)],yticks=[(-v,"−%d"%v) for v in (5,6,7,8,9)]),
  *[dashed(ax.X(i+1),ax.Y(raw[i]),ax.X(i+1),ax.Y(co[i]),"muted") for i in range(3)],
  ax.points([(i+1,v) for i,v in enumerate(raw)],"kaki"),ax.points([(i+1,v) for i,v in enumerate(co)],"move"),
  text(68,ax.Y(-8.48)+4,"Raw","kaki","start"),text(150,ax.Y(-6.7),"Corrected","move","start"),line(166,ax.Y(-6.7)-11,ax.X(3)+1,ax.Y(-5.29)+4,"muted",.8))
ecp=svg(250,122,"Platinum: 60 inner electrons are replaced by a potential, 18 outer ones are calculated",
  circle(55,52,42,"ink",1,fill="muted",opacity=.2),circle(55,52,24,"ink",1,fill="muted",opacity=.55),text(55,56,"60"),text(55,23,"18","move"),
  arrow(104,52,142,52),circle(195,52,42,"move",1,fill="move",opacity=.18),circle(195,52,26,"ink",1,"3 2",fill="surface"),
  text(195,56,"Potential","ink",size=10),text(195,22,"18","move"),text(55,114,"Pt: all 78"),text(195,114,"Only 18"))
build("comp-chem/unit4-basis-sets",product=product,contract=contract,carbon=carbon,kinds=kinds,conv=conv,anion=anion,ghost=ghost,bsse=bsse,ecp=ecp)
