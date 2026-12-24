# Oxygen and hydrogen with one hand | Builds on Solomons 7.15, 8.15 (box) · Sharpless, Knowles, Noyori

## Osmium with a chiral ligand | Asymmetric dihydroxylation
{OsO4} adds two OH groups *syn*. It is expensive and very poisonous. So chemists use a trace of it and a cheap oxidant that brings the osmium back. In the 1980s Barry Sharpless found that amines bind to {OsO4} and make it *faster*. With a **chiral** amine, made from quinine, the fast reaction is also the selective one. The slow, unselective one without ligand has no chance.

!copy A ligand that speeds up the reaction *and* is chiral: the ideal catalyst.

Everything comes ready-mixed in a bottle, with two hands to choose from: **AD-mix-α** and **AD-mix-β** (*asymmetric dihydroxylation*). Which one gives which face? Draw the alkene like this:

<svg xmlns="http://www.w3.org/2000/svg" width="440" height="216" viewBox="0 0 440 216" role="img" aria-label="Mnemonic for the Sharpless dihydroxylation: draw the double bond horizontally with the largest group at the lower left and hydrogen at the lower right; AD-mix-beta adds both OH from the front, AD-mix-alpha from behind" font-size="12.5" fill="var(--ink)"><rect x="16" y="28" width="184" height="156" rx="6" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 4"/><path d="M80 103.6L136 103.6" fill="none" stroke="var(--ink)" stroke-width="1.9"/><path d="M80 108.4L136 108.4" fill="none" stroke="var(--ink)" stroke-width="1.9"/><path d="M80 109L58 140" fill="none" stroke="var(--ink)" stroke-width="1.8"/><text x="50" y="159" text-anchor="middle" font-size="15" fill="var(--move)" font-weight="700">R<tspan dy="3.9" font-size="11.1">L</tspan></text><path d="M136 103L158 72" fill="none" stroke="var(--ink)" stroke-width="1.8"/><text x="166" y="63" text-anchor="middle" font-size="15" font-weight="700">R<tspan dy="3.9" font-size="11.1">M</tspan></text><path d="M80 103L58 72" fill="none" stroke="var(--ink)" stroke-width="1.8"/><text x="50" y="63" text-anchor="middle" font-size="15">R<tspan dy="3.9" font-size="11.1">S</tspan></text><path d="M136 109L158 140" fill="none" stroke="var(--ink)" stroke-width="1.8"/><text x="166" y="159" text-anchor="middle" font-size="15">H</text><text x="108" y="202" text-anchor="middle" font-size="12">Largest group (aryl) at the lower left</text><text x="108" y="20" text-anchor="middle" font-size="12">C=C across the page</text><rect x="216" y="34" width="214" height="62" rx="8" fill="none" stroke="var(--arrow)" stroke-width="1.3"/><text x="323" y="57" text-anchor="middle" font-size="13" fill="var(--arrow)" font-weight="700">AD-mix-β:</text><text x="323" y="80" text-anchor="middle" font-size="12">Both OH from the front (wedge)</text><rect x="216" y="118" width="214" height="62" rx="8" fill="none" stroke="var(--move)" stroke-width="1.3"/><text x="323" y="141" text-anchor="middle" font-size="13" fill="var(--move)" font-weight="700">AD-mix-α:</text><text x="323" y="164" text-anchor="middle" font-size="12">Both OH from behind (hash)</text></svg>

### Worked example: *trans*-Stilbene and AD-mix-β
Both ends carry phenyl and H. Put one phenyl at the lower left, the other at the upper right. AD-mix-β: both OH groups come from the front. Read off the centers: ***R*,*R***. The compound forms with more than 99% ee.

!draw C(=C/c1ccccc1)\c1ccccc1 ->{AD-mix-β} O[C@H](c1ccccc1)[C@H](O)c1ccccc1{(R,R)}

**Compare the two Sharpless reactions:**

| | Epoxidation ([Chapter 11](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch11-alcohols.html#s7)) | Dihydroxylation |
|---|---|---|
| Needs | An allylic **OH** | Only a C=C |
| Metal | Ti | Os |
| Ligand | Tartrate | Quinine family |
| Best for | Allylic alcohols | *Trans*, trisubstituted and aryl alkenes |
| Product | Epoxide | *Syn* diol |

## Hydrogen with one hand | Asymmetric hydrogenation
{H2} on a metal *surface* cannot be guided. But a single metal atom in solution with phosphorus ligands can hydrogenate as well (Wilkinson, 1966). Make the ligand chiral, and one face of the alkene is preferred.

**William Knowles** at Monsanto made the first industrial use of this. L-DOPA helps patients with Parkinson’s disease, but only the *S* form does. A rhodium catalyst with a chiral phosphine gives it with 95% ee, and one crystallization brings it to 100%.

**Ryoji Noyori** used ruthenium with BINAP, the twisted ligand from [Honors 3](https://sleepycloud-06.github.io/Notes/courses/chem-220/honors-3-shapes.html#s4). It works for many more alkenes and also for ketones:

!draw C=C(C(=O)O)c1ccc2cc(OC)ccc2c1 ->{H2 | (S)-BINAP–Ru} C[C@H](C(=O)O)c1ccc2cc(OC)ccc2c1{(S)-Naproxen, 97% ee}

Knowles, Noyori and Sharpless shared the Nobel Prize in **2001**.

**Why these alkenes?** Nearly all of them carry a group with a lone pair (an amide, an acid, an OH) close to the C=C. It holds on to the metal as a second hand. Two points of contact fix the alkene, and only one face can reach the hydrogen. You see the pattern again: *binding makes selectivity.*

## Common confusions | Why each one is tempting
- **AD-mix on an allylic alcohol to get an epoxide.** It gives a diol (or triol). For the epoxide take Ti and tartrate.
- **"α and β in AD-mix mean *R* and *S*."** They mean the face, below or above. Work out the letters.
- **A chiral ligand on Pd/C.** A solid surface does not work that way. You need a dissolved complex.
- **95% ee is not good enough?** Often one crystallization is enough to go above 99% ([Honors 3](https://sleepycloud-06.github.io/Notes/courses/chem-220/honors-3-shapes.html#s5)).

## [copy] In your notebook
### Which face? (wide)
<svg xmlns="http://www.w3.org/2000/svg" width="440" height="216" viewBox="0 0 440 216" role="img" aria-label="Mnemonic for the Sharpless dihydroxylation: draw the double bond horizontally with the largest group at the lower left and hydrogen at the lower right; AD-mix-beta adds both OH from the front, AD-mix-alpha from behind" font-size="12.5" fill="var(--ink)"><rect x="16" y="28" width="184" height="156" rx="6" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 4"/><path d="M80 103.6L136 103.6" fill="none" stroke="var(--ink)" stroke-width="1.9"/><path d="M80 108.4L136 108.4" fill="none" stroke="var(--ink)" stroke-width="1.9"/><path d="M80 109L58 140" fill="none" stroke="var(--ink)" stroke-width="1.8"/><text x="50" y="159" text-anchor="middle" font-size="15" fill="var(--move)" font-weight="700">R<tspan dy="3.9" font-size="11.1">L</tspan></text><path d="M136 103L158 72" fill="none" stroke="var(--ink)" stroke-width="1.8"/><text x="166" y="63" text-anchor="middle" font-size="15" font-weight="700">R<tspan dy="3.9" font-size="11.1">M</tspan></text><path d="M80 103L58 72" fill="none" stroke="var(--ink)" stroke-width="1.8"/><text x="50" y="63" text-anchor="middle" font-size="15">R<tspan dy="3.9" font-size="11.1">S</tspan></text><path d="M136 109L158 140" fill="none" stroke="var(--ink)" stroke-width="1.8"/><text x="166" y="159" text-anchor="middle" font-size="15">H</text><text x="108" y="202" text-anchor="middle" font-size="12">Largest group (aryl) at the lower left</text><text x="108" y="20" text-anchor="middle" font-size="12">C=C across the page</text><rect x="216" y="34" width="214" height="62" rx="8" fill="none" stroke="var(--arrow)" stroke-width="1.3"/><text x="323" y="57" text-anchor="middle" font-size="13" fill="var(--arrow)" font-weight="700">AD-mix-β:</text><text x="323" y="80" text-anchor="middle" font-size="12">Both OH from the front (wedge)</text><rect x="216" y="118" width="214" height="62" rx="8" fill="none" stroke="var(--move)" stroke-width="1.3"/><text x="323" y="141" text-anchor="middle" font-size="13" fill="var(--move)" font-weight="700">AD-mix-α:</text><text x="323" y="164" text-anchor="middle" font-size="12">Both OH from behind (hash)</text></svg>

### Four names
Sharpless :: Epoxidation (Ti, tartrate), dihydroxylation (Os)
Knowles :: L-DOPA, Rh and a chiral phosphine
Noyori :: BINAP–Ru
Brown :: {Ipc2BH}
### The idea
A second contact :: OH, amide or acid near the C=C holds the metal

## [practice] Check yourself | Try first, then open the answer
? Styrene and AD-mix-β: draw the product and give *R* or *S*.
: Phenyl at the lower left, H on the other three places. Both OH from the front: ***R***, about 97% ee.
!draw C=Cc1ccccc1 ->{AD-mix-β} OC[C@H](O)c1ccccc1{(R)}
? What do you get from *trans*-stilbene with AD-mix-α? And from *cis*-stilbene with either one?
: AD-mix-α: the enantiomer, (*S*,*S*). From *cis*-stilbene a *syn* addition gives the ***meso*** diol. It is achiral, so no reagent can give an excess.
? Which starting material and which type of catalyst would you use for (*S*)-DOPA?
: An amino acid with a C=C between Cα and Cβ and an amide on N (a *dehydroamino acid*), {H2} and a rhodium complex with a chiral phosphine. Afterwards the amide is split.
!draw N[C@@H](Cc1ccc(O)c(O)c1)C(=O)O{L-DOPA, (S)}
? The ligand in the dihydroxylation makes the reaction about 10 to 100 times faster. Why is this important for the ee, not only for the time? | Honors
: Some {OsO4} is always free of ligand and gives a *racemate*. If the reaction with ligand is much faster, nearly all of the product comes from the selective path.
