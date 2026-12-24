# Hard, soft, and nucleophiles with two ends | Builds on Solomons 6.13 · Why a good base is not always a good nucleophile

## Two reasons to form a bond
A nucleophile and an electrophile attract each other for two reasons:

1. **Charge.** Minus likes plus. This wins when both are small and carry their charge on one spot.
2. **Orbitals.** A high HOMO meets a low LUMO. This wins when both are large, with loosely held electrons.

Ralph Pearson (1963) turned this into two words. **Hard** particles are small, charged, and hold their electrons tightly. **Soft** ones are large and easily deformed (*polarizable*). His rule:

!copy Hard likes hard. Soft likes soft.

| | Hard | In between | Soft |
|---|---|---|---|
| Nucleophile (base) | {F−}, {HO−}, {RO−}, {Cl−}, {H2O}, {ROH}, {NH3} | {Br−}, {N3−}, pyridine | {I−}, {RS−}, {RSH}, {R3P}, {CN−}, {R−}, {H−}, C=C |
| Electrophile (acid) | {H+}, {Li+}, {Mg^{2+}}, {BF3}, {AlCl3}, {R3Si–Cl}, C=O | {R3C^+} | {RCH2–X}, {Br2}, {I2}, {Ag+}, {Cu+}, {Hg^{2+}}, {Pd^{2+}} |

Hard and soft say *who prefers whom*, not who is strong. {HO−} and {RS−} are both strong nucleophiles, but for different partners.

## What it explains
**Basicity is not nucleophilicity.** A base goes for {H^+}, the hardest electrophile of all. A nucleophile in S_N2 goes for a carbon with a halogen, a soft one. So {CH3S−} (p*K*_a of its acid: 10) beats {CH3O−} (16) by far in S_N2, although it is a million times weaker as a base. This is also why thiolates give clean S_N2 where alkoxides give much E2: **E2 needs a base for H, S_N2 a partner for C.**

**{F−} and {I−}.** In water {F−} is wrapped in hydrogen bonds, which you know from Chapter 6. Hardness adds to this: {F−} would rather have {H+}, {R3Si} or {Al} than carbon. Remember how it takes off silyl ethers ([Chapter 11](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch11-alcohols.html#s6)).

**Metals choose their helpers.** Hg^{2+} and Ag^{+} are soft. They bind to alkenes, to iodide, to sulfur. {Mg^{2+}} and {AlCl3} are hard. They bind to the O of a C=O.

**Copper and magnesium** ([Chapter 12](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch12-carbonyls.html#s8)). The carbon in a Grignard reagent attacks the hard C=O. In a cuprate it is softer and prefers halides and the far end of an enone.

## Nucleophiles with two ends | Ambident nucleophiles, Solomons problem 6.38
Some nucleophiles have two atoms that can attack. The anion of nitrous acid is one: its minus is on oxygen, but nitrogen has a lone pair, too.

!draw O=N[O-]{Nitrite; lp 1:1,2:3} <-> [O-]N=O{lp 0:3,1:1}

With an alkyl halide two products are possible, a **nitro** compound (new bond to N) and a **nitrite ester** (new bond to O):

!draw CCCCBr ->{NaNO2 | DMF} CCCC[N+](=O)[O-]{1-Nitrobutane, main product} + CCCCON=O{Butyl nitrite}

Which end wins? The harder end (O, where the charge is) prefers the harder electrophile, the softer end (N) the softer one. A primary halide in S_N2 is soft: mostly **N**. A tertiary carbocation is harder: mostly **O**. This is known as *Kornblum’s rule*. It is a rule of thumb, and it has exceptions.

!copy
| Nucleophile | In S_N2 with R–X mainly at | Product |
|---|---|---|
| {CN−} | **C** | Nitrile, R–C≡N |
| {NO2−} | **N** | Nitroalkane, {R–NO2} |
| {SCN−} | **S** | Thiocyanate, R–S–C≡N |
| Phenoxide | **O** | Ether, Ar–O–R |
| Enolate (Chapter 18) | **C** | New C–C bond |

### Worked example: Cyanide, sodium or silver?
{CH3CH2I} gives a *nitrile* with NaCN, but an **isonitrile**, {CH3CH2–N≡C}, with AgCN. Why?

Cyanide has a lone pair on each end. Carbon has the higher HOMO and usually attacks. In AgCN the soft {Ag+} already holds the soft end, carbon. Only nitrogen is free. At the same time {Ag+} pulls iodide away, which makes the electrophile more like a cation, that is, harder. Both effects lead to nitrogen.

## The solvent takes sides, too
Hydrogen bonds go to the hard end, where the charge is. In methanol or water the oxygen of a phenoxide or enolate is wrapped up, and attack through **carbon** gets a chance. In DMSO or DMF, which bind only cations, the hard end is naked and more reactive. So chemists steer an ambident nucleophile with three knobs: the leaving group, the counterion and the solvent.

## Common confusions | Why each one is tempting
- **"Soft means weak."** {CH3S−} is soft and an excellent nucleophile.
- **"The end with the minus attacks."** Often it is the other one. The charge says where the *hard* end is.
- **Using hard and soft before the simple things.** First look at charge, room, solvent and leaving group. Hard and soft decide between two otherwise equal ways.
- **Forgetting that O and N attack give different compounds.** Name both, then decide.

## [copy] In your notebook
### Hard and soft (wide)
Hard :: Small, charge on one spot: {HO−}, {RO−}, {F−}; {H+}, C=O, Si, Mg
Soft :: Large, deformable: {RS−}, {I−}, {R3P}, {CN−}; {RCH2–X}, {Br2}, Ag, Hg
Rule :: Hard with hard, soft with soft
### Two ends (wide)
!draw CCBr ->{NaCN} CCC#N{At C}
!draw CCBr ->{NaNO2} CC[N+](=O)[O-]{At N}
!draw CCBr ->{NaSCN} CCSC#N{At S}
### Base or nucleophile?
E2 :: Looks for H, hard
S_N2 :: Looks for C, soft

## [practice] Check yourself | Try first, then open the answer
? Which is the better reagent for a clean S_N2 on 2-bromobutane, {CH3CH2ONa} or {CH3CH2SNa}? Explain with hard and soft.
: **{CH3CH2SNa}.** Sulfur is soft and goes for carbon. The hard ethoxide is a strong base and goes for H. On a secondary carbon it gives mostly E2.
? Predict the main product of 1-bromopentane with (a) KSCN (b) {NaNO2} in DMF (c) {(C6H5)3P}.
: (a) Pentyl thiocyanate, bond to **S**. (b) 1-Nitropentane, bond to **N**. (c) A phosphonium salt, {C5H11–PPh3^+ Br^−}.
? *tert*-Butyl chloride and {NaNO2} in water give mainly *tert*-butyl nitrite (O attack), but 1-chlorobutane gives mainly the nitro compound. Why? | like S6.38
: The tertiary halide reacts by S_N1. The free cation is hard and takes the end with the most charge, **O**. The primary halide reacts by S_N2, and its carbon is soft: **N**.
? Thiosulfate, {S2O3^{2−}}, has O and S ends. It dissolves AgBr in old photography. Which end holds the silver?
: **Sulfur**, soft with soft. Silver and sulfur also find each other on your silver spoon: the black layer is {Ag2S}.
? The amide {CH3CONH2} is protonated on O by strong acid, not on N. Is this hard and soft, or something else? | Honors
: Something else comes first: **resonance.** A proton on O leaves the plus shared by O, C and N. A proton on N would destroy the amide resonance. (The charge is larger on O as well, so the hard {H+} agrees.)
