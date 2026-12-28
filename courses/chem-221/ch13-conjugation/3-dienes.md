# Dienes: shape and stability | Solomons 13.5–13.7 · Why neighbors help each other

## Three kinds of dienes | Solomons 13.5
!draw C=C=CC{Cumulated} // 1,2-Butadiene
!draw C=CC=C{Conjugated} // 1,3-Butadiene
!draw C=CCC=C{Isolated} // 1,4-Pentadiene

- **Conjugated:** double and single bonds alternate. The π bonds feel each other. This chapter is about them.
- **Isolated:** one or more *sp*^3 carbons in between. Two separate alkenes in one molecule.
- **Cumulated (allenes):** one carbon belongs to both double bonds. It is *sp*, and its two *p* orbitals stand at a right angle. So the two π bonds do not overlap, and the groups at the two ends lie in planes that are perpendicular. This is why an allene such as {CH3CH=C=CHCH3} can be chiral without a stereocenter. Allenes are the *least* stable of the three.

Names: count all C=C, and give each a number. With an *E* or *Z* bond the number comes along: (2*E*,4*Z*)-2,4-heptadiene.

## The short single bond | Solomons 13.6A
In 1,3-butadiene the outer bonds are 1.34 Å, as in ethene. The bond in the middle is **1.47 Å**, clearly shorter than the 1.54 Å of ethane. Two reasons:

1. **It joins two *sp*^2 carbons.** These orbitals have more *s* character and reach less far, so the bond is shorter.
2. **The p orbitals on C2 and C3 overlap.** The bond has some double-bond character.

Which one matters more has been discussed for decades. Both point in the same direction.

## s-cis and s-trans | Solomons 13.6B
The molecule can turn around its middle bond. Two flat forms keep the p orbitals parallel:

!draw C=CC=C{s-trans, more stable} // s-trans
!draw C=C1CCCCC1=C{s-cis, fixed by a ring} // s-cis

"s" stands for the *single* bond. In the s-cis form two hydrogens on C1 and C4 bump into each other. So more than 95% of butadiene is s-trans at room temperature (the difference is about 12 kJ/mol). They change into each other hundreds of millions of times per second, over a barrier of only about 25 kJ/mol. The s-cis form matters all the same: only it can do the Diels–Alder reaction.

## How much is conjugation worth? | Solomons 13.7
Burn or hydrogenate, and compare. Two molecules of 1-butene give off 2 × 127 = 254 kJ/mol. Butadiene has two C=C bonds of the same kind but gives off only 239:

<svg xmlns="http://www.w3.org/2000/svg" width="400" height="190" viewBox="0 0 400 190" role="img" aria-label="Two molecules of 1-butene release 254 kilojoules, one of butadiene only 239: butadiene lies 15 lower" font-size="12.5" fill="var(--ink)"><path d="M40 34L152 34" fill="none" stroke="var(--ink)" stroke-width="2.4"/><text x="96" y="26" text-anchor="middle" font-weight="700">2 × 1-Butene</text><path d="M96 37L96 149" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M96 156L92.2 147L99.8 147Z" fill="var(--ink)"/><text x="104" y="108">−254 kJ/mol</text><path d="M228 56L340 56" fill="none" stroke="var(--move)" stroke-width="2.4"/><text x="284" y="48" text-anchor="middle" fill="var(--move)" font-weight="700">1,3-Butadiene</text><path d="M284 59L284 149" fill="none" stroke="var(--move)" stroke-width="1.8"/><path d="M284 156L280.2 147L287.8 147Z" fill="var(--move)"/><text x="292" y="108" fill="var(--move)">−239 kJ/mol</text><path d="M20 160L380 160" fill="none" stroke="var(--ink)" stroke-width="2.4"/><text x="190" y="180" text-anchor="middle" font-weight="700">Butane</text><path d="M152 34L226 34" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3"/><path d="M214 36L214 51" fill="none" stroke="var(--arrow)" stroke-width="1.6"/><path d="M214 55L210.2 49L217.8 49Z" fill="var(--arrow)"/><text x="206" y="50" text-anchor="end" fill="var(--arrow)" font-weight="700">15</text></svg>

Butadiene was lower to begin with, by **15 kJ/mol** (3.6 kcal/mol). This is the **conjugation energy** of one pair of neighbors. It is small compared with benzene (152 kJ/mol, Chapter 14), but it is enough to decide which alkene forms in an elimination.

### Worked example: Predict a heat of hydrogenation
*trans*-1,3-Pentadiene: one double bond is like 1-pentene (−126), one like *trans*-2-pentene (−115). Sum −241. Minus the conjugation: −241 + 15 = **−226 kJ/mol**. Found: −226.

## Turning a bond to measure conjugation | Honors
If a "single" bond has double-bond character, it costs energy to turn it, because the overlap is lost half-way. So **rotation barriers** are a direct measure of conjugation:

!copy
| Bond | Barrier in kcal/mol (about) |
|---|---|
| {CH3–CH3} | 3 |
| {CH2=CH–CH=CH2}, middle | 6 |
| {(CH3)2N–CHO}, N–C | 21 |
| Allyl anion, allyl radical | 16–20 |
| Allyl cation | 35 (calculated) |
| {CH2=CH2} | 65 |

To compare two molecules, ask: *how good is the resonance structure in which this bond is double?*

### Worked example: Order four C–N barriers
Dimethylformamide, *N*-acetylpyrrole, methyl *N,N*-dimethylcarbamate, dimethylthioformamide. The structure with {C=N^+} and {O−} (or {S−}) makes the barrier. What helps or disturbs it?
- **Dimethylthioformamide, highest (about 25 kcal/mol).** Sulfur is large and carries the negative charge gladly.
- **Dimethylformamide (21).** The normal case.
- **The carbamate (about 16).** The {OCH3} oxygen also pushes electrons into the same C=O. Nitrogen has a competitor.
- ***N*-Acetylpyrrole, lowest (about 13).** The lone pair of this N is needed by the aromatic ring (Chapter 14). Little is left for the C=O.

## Common confusions | Why each one is tempting
- **s-cis = *cis*.** The *s* forms are conformations. You cannot separate them.
- **1,4-Dienes are conjugated.** Count: C=C, *one* single bond, C=C. One {CH2} in between is enough to end it.
- **"Two C=C, so a smaller heat of hydrogenation."** It is larger than for one C=C, but smaller than twice that.
- **Allenes are conjugated because the bonds touch.** Their π bonds stand at right angles.

## [copy] In your notebook
### Butadiene (wide)
!draw C=CC=C{s-trans ; tag 1:sp^2} // More stable by 12 kJ/mol
!draw C=C1CCCCC1=C{s-cis} // Needed for Diels–Alder
Middle bond :: 1.47 Å (ethane 1.54, ethene 1.34)
Conjugation :: 15 kJ/mol = 3.6 kcal/mol for each pair
Stability :: Conjugated > isolated > cumulated
### Honors
Barrier :: The better the structure with a double bond there, the higher

## [practice] Check yourself | Try first, then open the answer
? Which are conjugated? (a) 1,5-hexadiene (b) 1,3-cyclohexadiene (c) 3-methylenecyclohexene (d) 1-buten-3-yne (e) 1,2-pentadiene
: (b), (c) and (d). In (d) the C=C stands next to a C≡C, which counts as well. (a) is isolated, (e) cumulated.
? Three isomers {C5H8} are hydrogenated to pentane: 1,2-pentadiene, 1,4-pentadiene and (*E*)-1,3-pentadiene. The heats are −226, −254 and −288 kJ/mol. Which is which?
: The most stable one gives off the least heat. −226: the conjugated (*E*)-1,3-pentadiene. −254: the isolated 1,4-pentadiene. −288: the allene, 1,2-pentadiene.
? 4-Bromo-1-hexene is heated with {KOC(CH3)3}. Two alkenes are possible at first sight. Which one wins, and why also *faster*?
: (*E*)-1,3-Hexadiene. The new C=C stands next to the old one. In the E2 transition state the new π bond is already half made, so part of the conjugation energy is felt there. The product that is more stable also has the lower hill.
!draw CCC(Br)CC=C ->{KOC(CH3)3 | heat} CC/C=C/C=C
? 1,3-Cyclohexadiene is conjugated, 1,4-cyclohexadiene is not. Yet their heats of hydrogenation are almost the same. Suggest a reason. | Honors
: The ring twists the 1,3-diene. Its two C=C bonds are not in one plane, so the overlap in the middle is poor. In addition, 1,4-cyclohexadiene is flat and has little strain. "15 kJ/mol" is a value for open chains.
? Which central bond is harder to turn: that of 1,3-butadiene or that of 1-methoxy-4-nitro-1,3-butadiene? | Honors
: The second. Its {OCH3} pushes and its {NO2} pulls. A structure with CH–CH=CH in the middle, {C=O^+} at one end and a negative nitro group at the other counts much more. Such "push–pull" dienes have clearly higher barriers.
