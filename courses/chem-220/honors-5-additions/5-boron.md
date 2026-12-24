# Boron: one hand, and many ways to go on | Builds on Solomons 8.6–8.8 · Asymmetric hydroboration

## Two faces, one alcohol
Hydroboration of *cis*-2-butene and oxidation give 2-butanol. {BH3} comes to both faces equally: a racemate. Herbert Brown asked in 1961: what if the borane itself has only one hand?

He took **α-pinene** from pine trees, cheap and chiral, and let two molecules of it react with {BH3}. The result is **diisopinocampheylborane**, {Ipc2BH}. Its two large cages leave one quadrant open. The alkene can approach well with only *one* of its faces:

!draw C/C=C\C ->{1. (−)-Ipc2BH / 2. H2O2, HO^−} CC[C@@H](C)O{(R), 98% ee}

With the borane from the *other* pinene you get (*S*). It was the first reaction in history that gave a high ee without an enzyme. Note what the reagent does: it turns two mirror-image transition states into two *diastereomeric* ones.

It works very well for *cis* alkenes. For *trans* and trisubstituted ones a smaller relative with one pinene, {IpcBH2}, is better.

## What boron can become
Oxidation to an OH group is only one way. The trick is always the same: a nucleophile with a leaving group on it, X–L, adds to the empty orbital of boron. Then the carbon group **moves from boron to X**, and L leaves. The carbon never lets go, so the configuration is **retained**:

!draw C[CH](C)[BR2]{An alkylborane} ->{HOO^−} CC(C)O{R–B becomes R–O}

| Add | L leaves | R–B becomes |
|---|---|---|
| {HOO^−} | {HO^−} | R–OH |
| {H2N–OSO3H} | {HSO4^−} | {R–NH2} |
| {ClCH2Li} | {Cl^−} | {R–CH2–B}, one carbon more |
| {CH3CO2D} | (A proton, not a shift) | R–D |
| Ar–Br, palladium, base | {Br^−} | R–Ar (Suzuki reaction, Chapter 21) |

Compare the first line with the Baeyer–Villiger reaction ([Chapter 16](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch16-aldehydes.html#s10)). A group moves to oxygen, a weak O–O bond breaks, and the shape is kept. It is the same step.

### Worked example: *trans*-2-Methylcyclohexylamine
Start with 1-methylcyclohexene. Hydroboration is *syn*, with B on the CH carbon: {CH3} and B end up *trans*. Now {H2NOSO3H} instead of {H2O2}. The ring carbon moves from B to N with retention:

!draw CC1=CCCCC1 ->{1. BH3 / 2. H2NOSO3H} C[C@@H]1CCCC[C@H]1N{Trans, racemic}

No other method gives this amine in two steps.

## Hydroboration in planning
- **Anti-Markovnikov, *syn*, no rearrangement.** You know this.
- **Two alkenes:** 9-BBN takes the open one (section 1).
- **Alkynes:** a bulky borane stops after one addition and gives aldehydes ([Chapter 8](https://sleepycloud-06.github.io/Notes/courses/chem-220/ch8-additions.html#s6)).
- **Catalysis:** with rhodium and a chiral ligand a cheap borane (catecholborane) gives the *Markovnikov* alcohol of styrene with high ee. The metal changes the rules.

## Common confusions | Why each one is tempting
- **Inversion at the C–B carbon.** All of these shifts keep the shape.
- **"{Ipc2BH} is a catalyst."** It is used in a full equivalent. Only later were catalysts found.
- **A racemic alkene?** A flat alkene has no hand. The *reagent* brings it.
- **OH where boron was not.** OH, {NH2} or C always go to the place of B.

## [copy] In your notebook
### One hand (wide)
!draw C/C=C\C ->{1. (−)-Ipc2BH / 2. H2O2, HO^−} CC[C@@H](C)O{(R)}
### The shift
X–L adds to B :: R moves from B to X, L leaves, retention
{HOO^−} :: OH
{H2NOSO3H} :: {NH2}
{CH3CO2D} :: D

## [practice] Check yourself | Try first, then open the answer
? How do you make (*S*)-2-butanol from the same alkene?
: With the borane from the **other enantiomer** of α-pinene, (+)-{Ipc2BH}, and the same oxidation.
? 1-Methylcyclopentene is treated with {BD3}, then with {CH3CO2H}, or with {BH3}, then with {CH3CO2D}. Where is D in each case, and what is its relation to {CH3}?
: {BD3}: D goes to the carbon with {CH3}, B to the CH carbon, both on the same face. The acid replaces B by H. D sits **on the {CH3} carbon**. With {BH3}/{CH3CO2D}: D takes the place of B, **on the neighbor carbon**, *trans* to {CH3} (*cis* to the new H).
? Why does {HOO^−} give a shift, but {HO^−} only a stable salt?
: {HOO^−} has a **weak O–O bond** and brings a leaving group. When R moves, {HO^−} goes. After {HO^−} has added, nothing could leave.
? Which reagents turn 1-hexene into (a) 1-hexanol (b) 1-hexanamine (c) 1-deuteriohexane?
: (a) 1. {BH3} 2. {H2O2}, {HO^−}. (b) 1. {BH3} 2. {H2NOSO3H}. (c) 1. {BH3} 2. {CH3CO2D}.
