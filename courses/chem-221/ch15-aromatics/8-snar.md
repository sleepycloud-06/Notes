# Nucleophiles on a benzene ring | Solomons 15.13–15.14 · SNAr and benzyne

## Why the usual ways are closed | Solomons 15.13
Chlorobenzene and {HO−} do nothing at 100 °C. S_N2 is impossible: the nucleophile would have to come from *behind*, through the middle of the ring. S_N1 is impossible: a phenyl cation has its empty orbital in the plane, where no resonance can help. But there are two other ways.

## SNAr: add, then leave | Solomons 15.13
If the ring carries strong **acceptors *ortho* or *para* to the leaving group**, the nucleophile can attack the ring carbon itself. The electrons go into the ring and out onto the acceptor. The leaving group goes afterwards:

!draw C[O-]{lp 1:3} + O=[N+]([O-])C1=CC=C(F)C=C1 -> CO[C]1(F)C=CC(C=C1)=[N+]([O-])[O-]{Meisenheimer ion} | 0:1>1:6 1:5-6>1:4-5 1:3-4>1:1-3 1:0-1>1:0
!draw CO[C]1(F)C=CC(C=C1)=[N+]([O-])[O-] ->{− F^−} COc1ccc([N+](=O)[O-])cc1

The ion in the middle is called a **Meisenheimer complex**. Its negative charge sits *ortho* and *para* to the carbon under attack, and that is where the {NO2} groups must be to help. *Meta* nitro groups do not help.

!copy
| | Electrophilic (EAS) | Nucleophilic (SNAr) |
|---|---|---|
| Ring must be | Rich | **Poor** |
| {NO2} makes it | Slower | **Faster**, if *o* or *p* |
| Middle | Arenium *cation* | Meisenheimer *anion* |
| What leaves | {H^+} | F, Cl, Br … |

**Fluoride is the best leaving group here.** That sounds wrong: in S_N1 and S_N2 it is the worst. But in SNAr the *attack* is the slow step, and fluorine makes the carbon most positive. How well it leaves afterwards does not matter. Order: F >> Cl ≈ Br > I.

(With better leaving groups than fluoride, attack and loss may overlap in one step. The picture of the charge stays the same.)

!draw O=[N+]([O-])c1ccc(Cl)c([N+](=O)[O-])c1 ->{CH3NH2} CNc1ccc([N+](=O)[O-])cc1[N+](=O)[O-]

**Sanger’s reagent**, 1-fluoro-2,4-dinitrobenzene, reacts with the free {NH2} end of a protein. The yellow product survives hydrolysis and shows which amino acid was first in the chain. This way Frederick Sanger found the first sequence of a protein, insulin (Nobel Prize 1958).

### Worked example: Which chlorine is replaced?
1,2-Dichloro-4-nitrobenzene and {CH3O−}. The Cl on C1 is *para* to {NO2}, the Cl on C2 is *meta*. Only the *para* one is replaced: 2-chloro-1-methoxy-4-nitrobenzene.

## Benzyne: out, then in | Solomons 15.14
Without acceptors you need brute force: {NaNH2} in liquid ammonia, or NaOH at 350 °C. Now the base takes an **H next to the halogen**, and the halide leaves. For a moment there is a ring with a "triple bond", **benzyne**:

!draw [NH2-]{lp 0:2} + [H]c1ccccc1Br -> C1=CC=CC#C1{Benzyne} ->{+ NH2^−} [C-]1=CC=CC=C1N{lp 0:1} ->{NH3} Nc1ccccc1 | 0:0>1:0 1:0-1>1:1-6 1:6-7>1:7

<svg xmlns="http://www.w3.org/2000/svg" width="430" height="162" viewBox="0 0 430 162" role="img" aria-label="Benzyne: the third bond between two neighboring carbons is made of two sp2 orbitals that lie in the plane of the ring and point away from each other" font-size="12.5" fill="var(--ink)"><path d="M113 43.6L134 80" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M134 80L113 116.4" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M113 116.4L71 116.4" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M71 116.4L50 80" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M50 80L71 43.6" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M71 43.6L113 43.6" fill="none" stroke="var(--ink)" stroke-width="1.8"/><circle cx="92" cy="80" r="25" fill="none" stroke="var(--move)" stroke-width="1.7"/><path d="M113 43.6C107.6 31.9 117.6 7.8 130 14.2C141.7 21.7 125.9 42.4 113 43.6Z" fill="var(--plum)" stroke="var(--plum)" stroke-width="1.5" fill-opacity="0.72" stroke-linejoin="round"/><circle cx="123.5" cy="25.4" r="2.1" fill="var(--ink)" stroke="var(--ink)" stroke-width="1.6"/><path d="M134 80C141.5 69.5 167.3 66.1 168 80C167.3 93.9 141.5 90.5 134 80Z" fill="var(--plum)" stroke="var(--plum)" stroke-width="1.5" fill-opacity="0.72" stroke-linejoin="round"/><circle cx="155" cy="80" r="2.1" fill="var(--ink)" stroke="var(--ink)" stroke-width="1.6"/><path d="M136 26Q168 34 158 66" fill="none" stroke="var(--arrow)" stroke-width="1.4" stroke-dasharray="3 3" stroke-linejoin="round"/><text x="204" y="40">The extra bond is made of</text><text x="204" y="58">two <tspan font-style="italic">sp</tspan><tspan dy="-4.5" font-size="9.2">2</tspan><tspan dy="4.5"> orbitals </tspan><tspan font-weight="700">in the plane</tspan></text><text x="204" y="76">of the ring. They point away from</text><text x="204" y="94">each other and hardly overlap:</text><text x="204" y="112">a very weak bond. The six π</text><text x="204" y="130">electrons (green) are untouched.</text></svg>

The two *sp*^2 orbitals point away from each other, so the third bond is very weak, and benzyne reacts with almost anything. The six π electrons are not involved.

**The proof (Roberts, 1953):** chlorobenzene with a ^{14}C label on the C–Cl carbon gave aniline with the label *half* on the C–N carbon and *half* on its neighbor. So both carbons must have become equal on the way.

!draw Cc1ccc(Br)cc1 ->{NaNH2 | NH3} Cc1ccc(N)cc1 + Cc1cccc(N)c1{About 1 : 1}

- The new group enters at the old place **or next to it**.
- **No H next to the halogen, no reaction.** 2-Bromo-1,3-dimethylbenzene does nothing.
- **An acceptor steers.** The nucleophile adds so that the minus ends up *next* to an acceptor. 2-(Trifluoromethyl)chlorobenzene gives only the *meta* amine.

## Catching benzyne | Solomons 15.14, Honors
Benzyne is a superb dienophile. If you make it in the presence of furan or cyclopentadiene, you get the Diels–Alder adduct:
!draw Nc1ccccc1C(=O)O{Anthranilic acid} ->{NaNO2, HCl or RONO | − N2, − CO2} C1=CC=CC#C1 ->{furan} C1=CC2OC1c1ccccc12{at -1.86,0,.13 -1.62,.36,-.86 -.58,.96,-.76 -.75,1.4,.32 -.97,.38,.86 .06,-.16,.57 .7,-.9,1.1 1.62,-1.25,.56 1.87,-.87,-.48 1.21,-.13,-1 .32,.22,-.46}
Today the mildest way starts from a ring with a silyl group next to a triflate. Fluoride takes the silicon, triflate leaves, and benzyne appears at room temperature.

## Pyridine likes nucleophiles | Honors
The N of pyridine acts like a built-in {NO2} group. 2- and 4-chloropyridine undergo SNAr easily, 3-chloropyridine does not, because the minus cannot reach N. Even *hydride* can be pushed out: {NaNH2} gives 2-aminopyridine (Chichibabin). Many drugs are made by such reactions.
!draw Clc1ccncc1 ->{CH3ONa | CH3OH} COc1ccncc1

## SNAr or benzyne? | Solomons 15.13–15.14
!copy
| Look for | Mechanism | Product |
|---|---|---|
| {NO2}, CN, C=O *ortho/para* to X; mild nucleophile | **SNAr** | Same place |
| No acceptor; {NH2−} or very hot {HO−}; an H *ortho* to X | **Benzyne** | Same place *and* neighbor |
| None of these | No reaction | – |

## Common confusions | Why each one is tempting
- **"F is a bad leaving group, so aryl fluorides are slow."** Not in SNAr.
- **A *meta* nitro group helps.** Draw the minus: it never gets there.
- **Benzyne with a real triple bond.** Its third bond is in the plane and hardly a bond.
- **Attack of {NH2−} on the C–Br carbon of bromobenzene.** First it takes an H.

## [copy] In your notebook
### SNAr (wide)
!draw O=[N+]([O-])c1ccc(F)cc1 ->{CH3O^−} CO[C]1(F)C=CC(C=C1)=[N+]([O-])[O-]
!draw CO[C]1(F)C=CC(C=C1)=[N+]([O-])[O-] ->{− F^−} COc1ccc([N+](=O)[O-])cc1
Need :: Acceptor *o* or *p*; F > Cl ≈ Br > I
### Benzyne (wide)
!draw Brc1ccccc1 ->{NaNH2 | NH3} C1=CC=CC#C1 ->{NH2^−, then NH3} Nc1ccccc1
Places :: Old one and its neighbor
Trap :: Furan (Diels–Alder)

## [practice] Check yourself | Try first, then open the answer
? Order by speed with {CH3O−}: chlorobenzene, 4-chloronitrobenzene, 3-chloronitrobenzene, 1-chloro-2,4-dinitrobenzene, 1-fluoro-2,4-dinitrobenzene.
: 1-Fluoro-2,4-dinitro > 1-chloro-2,4-dinitro > 4-chloronitro > 3-chloronitro > chlorobenzene (none).
? Draw all resonance forms of the Meisenheimer ion of 4-fluoronitrobenzene and {CH3O−} that put the minus on carbon. How many are there, and which atoms carry it?
: Three on ring carbons: both carbons *ortho* to the attacked one and the *para* carbon, which carries the {NO2}. The fourth and best form has the charge on the oxygens of the nitro group.
!draw CO[C]1(F)C=C[C-](C=C1)[N+](=O)[O-] <-> CO[C]1(F)C=CC(C=C1)=[N+]([O-])[O-]{Best}
? *m*-Bromotoluene and {NaNH2} give three toluidines, *o*, *m* and *p*. Explain.
: The base can take the H on either side of Br. This gives two benzynes, a 2,3- and a 3,4-aryne. Attack at both ends of each gives *o + m* and *m + p*.
? Why does 2-bromo-1,3-dimethylbenzene not react with {NaNH2}? What does this say about the mechanism?
: It has no H next to the bromine. If {NH2−} simply replaced Br, the two {CH3} groups would only slow it down. That *nothing* happens shows that the *ortho* H is needed.
? 4-Chloro-3-nitropyridine and an amine react at room temperature without a catalyst. Give two reasons. | Honors
: Cl stands *para* to the ring N and *ortho* to the {NO2} group. Both take up the negative charge of the Meisenheimer ion.
