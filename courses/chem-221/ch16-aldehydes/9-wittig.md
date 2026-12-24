# The Wittig reaction: C=O becomes C=C | Solomons 16.10 · A double bond exactly where you want it

## What it does | Solomons 16.10
Take the oxygen off a C=O and put a carbon in its place:

!draw O=C1CCCCC1 + C=[PPh3]{show 0; A phosphorus ylide} -> C=C1CCCCC1 + O=[PPh3]{Triphenylphosphine oxide}

Compare this with an elimination. You could add {CH3MgBr} to cyclohexanone and lose water with acid. The C=C would go *into the ring*, because the more substituted alkene wins (Zaitsev). The Wittig reaction leaves no choice: **the C=C is where the C=O was.** No cation forms, so nothing can rearrange either.

Georg Wittig received the Nobel Prize for it in 1979.

## Making the ylide | Solomons 16.10
Two steps from an alkyl halide. First an S_N2 reaction with triphenylphosphine, {PPh3}. Phosphorus is large and soft, an excellent nucleophile and a poor base:

!draw [PPh3] + CCBr ->{S_N2} CC[PPh3+]{A phosphonium salt} + [Br-]

Then a strong base, usually BuLi, takes an H from the carbon *next to phosphorus*:

!draw CC[PPh3+] ->{BuLi} C[CH-][PPh3+] <-> CC=[PPh3]{The ylide}

An **ylide** is a neutral molecule with a minus and a plus on neighboring atoms. The carbon with the minus is the nucleophile. Books usually write the form with the double bond, although the one with the charges describes it better.

Which halides work? The first step is S_N2, so **methyl, primary and secondary**. Not tertiary, and no halide directly on a C=C or a benzene ring.

## How it works | Solomons 16.10
The ylide and the C=O come together and form a ring of four, the **oxaphosphetane**. Two bonds form in one step. Then the ring opens the other way:

!draw CC1C(C)OP1([Ph])([Ph])[Ph]{An oxaphosphetane} -> CC=CC + O=[PPh3] | 0:1-5>0:1-2 0:2-4>0:4-5

What drives it? The P=O bond is one of the strongest in this course: 540 kJ/mol, or 129 kcal/mol. Phosphorus wants oxygen, takes it away, and leaves the two carbons to each other.

## Planning backwards | Solomons 16.10A
Cut the C=C. One half was a C=O, the other half an ylide. There are always **two ways** to do that. Choose the one that starts from the *less substituted halide*, because S_N2 is better there.

### Worked example: Propylidenecyclohexane
!draw CCC=C1CCCCC1{Target; new 2-3}

- **Cut A:** cyclohexanone + the ylide from 1-bromopropane (a primary halide).
- **Cut B:** propanal + the ylide from bromocyclohexane (a secondary halide on a ring, slow and with much elimination).

Take cut A:

!draw CCCBr ->{1. PPh3 / 2. BuLi} CCC=[PPh3] ->{cyclohexanone} CCC=C1CCCCC1

If the target has two H on one end, {=CH2}, there is no question: {CH3Br} (or {CH3I}) makes the ylide.

## *Z* or *E*? | Solomons 16.10, reason: Honors
With an aldehyde and an ylide {RCH=PPh3} two isomers are possible. You can decide by looking at the ylide:

<svg xmlns="http://www.w3.org/2000/svg" width="440" height="172" viewBox="0 0 440 172" role="img" aria-label="A cis oxaphosphetane gives the Z alkene, a trans one the E alkene: both groups keep their places while phosphorus takes the oxygen away" font-size="12.5" fill="var(--ink)"><path d="M49 30L75 30" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M84 39L84 74" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M84 74L40 74" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M40 74L40 39" fill="none" stroke="var(--ink)" stroke-width="1.8"/><text x="40" y="35" text-anchor="middle" font-size="14.5" font-weight="700">P</text><text x="31" y="31" text-anchor="end">Ph<tspan dy="3.2" font-size="9.2">3</tspan></text><text x="84" y="35" text-anchor="middle" font-size="14.5" font-weight="700">O</text><path d="M40 74L18.4 90.5L23.5 95.6Z" fill="var(--ink)" stroke="var(--ink)" stroke-width="0.6" stroke-linejoin="round"/><text x="13" y="106" text-anchor="middle" font-size="14" fill="var(--move)" font-weight="700">R</text><path d="M84 74L100.5 95.6L105.6 90.5Z" fill="var(--ink)" stroke="var(--ink)" stroke-width="0.6" stroke-linejoin="round"/><text x="111" y="106" text-anchor="middle" font-size="14" fill="var(--move)" font-weight="700">R′</text><path d="M106 58L135 58" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M142 58L133 61.8L133 54.2Z" fill="var(--ink)"/><g transform="translate(155.1 60)"><path class="bond-0 atom-0 atom-1" d="M57.2,-10 L57.2,10" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-1 atom-1 atom-2" d="M57.2,10 L32.9,24" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-1 atom-1 atom-2" d="M51.8,7.8 L33.7,18.2" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-2 atom-2 atom-3" d="M32.9,24 L19.5,16.3" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><text class="atom-0" fill="var(--ink)" font-size="14" x="57.1" dx="-4.8" y="-13">R</text><text class="atom-3" fill="var(--ink)" font-size="14" x="8.7" dx="-8.7" y="15">R′</text></g><path d="M269 30L295 30" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M304 39L304 74" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M304 74L260 74" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M260 74L260 39" fill="none" stroke="var(--ink)" stroke-width="1.8"/><text x="260" y="35" text-anchor="middle" font-size="14.5" font-weight="700">P</text><text x="251" y="31" text-anchor="end">Ph<tspan dy="3.2" font-size="9.2">3</tspan></text><text x="304" y="35" text-anchor="middle" font-size="14.5" font-weight="700">O</text><path d="M260 74L238.4 90.5L243.5 95.6Z" fill="var(--ink)" stroke="var(--ink)" stroke-width="0.6" stroke-linejoin="round"/><text x="233" y="106" text-anchor="middle" font-size="14" fill="var(--move)" font-weight="700">R</text><path d="M306.1 77.4L307.4 76.1M308.5 80.4L310.4 78.5M310.9 83.5L313.5 80.9M313.3 86.5L316.5 83.3M315.7 89.6L319.6 85.7M318.1 92.6L322.6 88.1M320.5 95.6L325.6 90.5" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><text x="331" y="106" text-anchor="middle" font-size="14" fill="var(--move)" font-weight="700">R′</text><path d="M322 58L343 58" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M350 58L341 61.8L341 54.2Z" fill="var(--ink)"/><g transform="translate(359.1 58) scale(0.88)"><path class="bond-0 atom-0 atom-1" d="M74.5,-3 L57.2,7" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-1 atom-1 atom-2" d="M57.2,7 L32.9,-7" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-1 atom-1 atom-2" d="M56.4,1.2 L38.3,-9.2" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-2 atom-2 atom-3" d="M32.9,-7 L19.5,0.7" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><text class="atom-0" fill="var(--ink)" font-size="14" x="81.4" dx="-4.8" y="-2">R</text><text class="atom-3" fill="var(--ink)" font-size="14" x="8.7" dx="-8.7" y="12">R′</text></g><text x="62" y="132" text-anchor="middle" font-weight="700"><tspan font-style="italic">Cis</tspan> ring</text><text x="186" y="132" text-anchor="middle" font-size="14" fill="var(--move)" font-weight="700">Z</text><text x="282" y="132" text-anchor="middle" font-weight="700"><tspan font-style="italic">Trans</tspan> ring</text><text x="394" y="132" text-anchor="middle" font-size="14" fill="var(--move)" font-weight="700">E</text><text x="116" y="158" text-anchor="middle" font-size="12" fill="var(--muted)">Forms faster with simple alkyl ylides</text><text x="346" y="158" text-anchor="middle" font-size="12" fill="var(--muted)">More stable</text></svg>

!copy
| Ylide | R on the ylide | Main alkene |
|---|---|---|
| Simple ("unstabilized") | Alkyl | **Z** |
| Stabilized | C=O or {CO2R} next to the minus | **E** |
| Phosphonate (next card) | {CO2R}, C=O | **E** |

**Why?** (*Honors*) A simple ylide is so reactive that the ring closes at once and cannot open again. In the fast transition state the ring is bent, and both groups turn away from the three phenyl groups. They end up on the same side: *cis* ring, *Z* alkene. A stabilized ylide is slow. Its transition state comes late and looks like the ring itself, and the *trans* ring has less crowding: *E*.

## Horner–Wadsworth–Emmons: reliably *E* | Solomons 16.10B
If you need an α,β-unsaturated ester, use a **phosphonate** instead of the phosphonium salt. It is made from a phosphite and an α-bromo ester. This is the *Arbuzov reaction*, two S_N2 steps in one flask:

!draw CCOP(OCC)OCC{Triethyl phosphite} + BrCC(=O)OCC ->{heat} CCOC(=O)CP(=O)(OCC)OCC{A phosphonate} + CCBr

NaH takes the H between P=O and C=O. The anion adds to an aldehyde, and the *E* alkene comes out:

!draw CCOC(=O)CP(=O)(OCC)OCC ->{1. NaH / 2. C6H5CHO} CCOC(=O)/C=C/c1ccccc1{E}

It has two practical advantages. The anion is a better nucleophile than a stabilized ylide, so it also reacts with ketones. And the by-product is a phosphate salt that you can wash away with water. {Ph3P=O} is hard to get rid of.

## What if sulfur takes the place of phosphorus? | Honors
A sulfur ylide adds to the C=O in the same way. But the S=O bond is much weaker than P=O, so sulfur does not take the oxygen. Instead dimethyl sulfide is a good *leaving group*. The alkoxide pushes it out from behind and closes a ring of three, an **epoxide**:

!draw [CH2-][S+](C)C{lp 0:1} + O=C1CCCCC1{lp 0:2} -> [O-]C1(C[S+](C)C)CCCCC1{lp 0:3} -> C1CCC2(CC1)CO2 + CSC | 0:0>1:1 1:0-1>1:0 2:0>2:2~0.5 2:2-3>2:3

So the same ketone gives a {C=CH2} with phosphorus and an epoxide with sulfur. (E. J. Corey and Michael Chaykovsky, 1962.)

## Common confusions | Why each one is tempting
- **The C=C moves to the more substituted place.** Not here. It stays where the C=O was.
- **Counting:** {Ph3P=CH2} adds one carbon.
- **A tertiary halide for the ylide,** or one H too few: the carbon next to P needs an H that the base can take.
- **{CH2=CHBr} + {PPh3}.** No S_N2 at an *sp*^2 carbon. Let this carbon be the C=O part.
- **Wittig with an ester or acid.** Simple ylides react with aldehydes and ketones. An acid only gives them a proton.
- ***Z* for every Wittig reaction.** Look for a C=O next to the minus.

## [copy] In your notebook
### From halide to alkene (wide)
!draw CCBr ->{PPh3} CC[PPh3+] ->{BuLi} CC=[PPh3]

!draw CC=[PPh3] ->{(CH3)2C=O} CC=C(C)C + O=[PPh3]

### Ring of four (wide)
!draw CC1C(C)OP1([Ph])([Ph])[Ph] -> CC=CC + O=[PPh3] | 0:1-5>0:1-2 0:2-4>0:4-5

### Geometry
Alkyl ylide :: *Z*
C=O next to the minus, or phosphonate :: *E*
### Plan
Cut C=C :: Two ways; take the less substituted halide
### Honors
{(CH3)2S=CH2} :: C=O to epoxide

## [practice] Check yourself | Try first, then open the answer
? Give the main products. (a) acetophenone + {Ph3P=CH2} (b) butanal + {Ph3P=CHCH3} (c) 2-methylpropanal + {Ph3P=CHCO2CH3} (d) cyclopentanone + {(EtO)2P(O)CH2CO2Et}, NaH
: (a) One alkene, no isomers. (b) *Z*, a simple ylide. (c) *E*, stabilized. (d) Two equal halves on the ring, so no *E* or *Z*.
!draw C=C(C)c1ccccc1 // (a)
!draw CCC/C=C\C // (b)
!draw COC(=O)/C=C/C(C)C // (c)
!draw CCOC(=O)C=C1CCCC1 // (d)
? Plan a Wittig synthesis of 2-methyl-2-hexene in two ways. Which one is better?
: {(CH3)2C=CHCH2CH2CH3}. **A:** acetone + the ylide from 1-bromobutane. **B:** butanal + the ylide from 2-bromopropane. A uses a primary halide and is better. (Both work.)
? Methylenecyclopentane or 1-methylcyclopentene? What does cyclopentanone give with (a) {Ph3P=CH2} (b) 1. {CH3MgBr} 2. {H3O+} 3. {H2SO4}, heat?
: (a) **Methylenecyclopentane**, the C=C outside the ring. (b) **1-Methylcyclopentene**, the more substituted alkene.
? Why is BuLi needed to make {Ph3P=CH2}, while aqueous NaOH is enough for {Ph3P=CHCO2Et}?
: The ester next to the carbon spreads the minus over an oxygen. This H has a p*K*_a of about 9, against more than 20 without the ester. A weak base is enough. The same resonance makes the ylide "stabilized", slower and *E*-selective.
? Ring closure: what forms when {OHC–CH2CH2CH2CH2–CH2–PPh3^+} is treated with a base?
: The ylide finds the aldehyde in its own molecule. The ring contains the CHO carbon, four {CH2} and the ylide carbon: **cyclohexene**.
!draw O=CCCCC[CH2][PPh3+] ->{base} C1CCC=CC1 + O=[PPh3]

? The *cis* oxaphosphetane loses {Ph3P=O} and gives the *Z* alkene. Is the ring opening a *syn* or an *anti* process? Compare it with E2. | Honors
: ***Syn***. O and P are neighbors in the ring and leave from the same side. In E2 the H and the leaving group must be *anti*.
