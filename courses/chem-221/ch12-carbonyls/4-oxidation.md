# Taking hydrogen away: oxidizing alcohols | Solomons 12.4 · One mechanism behind many names

## One plan for every reagent | Solomons 12.4A
All the common oxidations of alcohols follow the same plan, whatever the bottle says:

1. The O–H becomes **O–L**. The group L on oxygen is one that would like to leave *with* the electrons of the O–L bond.
2. A base takes the **H from the carbon** next to it. The C–H electrons form the C=O, and the group leaves.

!draw CCN(CC)CC{A base; lp 2:1} + [H]C(C)(C)O[L]{L = a group with Cr, S or I} -> CC[NH+](CC)CC + CC(C)=O + [L-]{Leaves with the pair} | 0:2>1:0 1:0-1>1:1-4 1:4-5>1:5

It looks like an E2 reaction, with a C=O in place of the C=C. Two rules follow at once:

- The carbon needs **at least one H**. A **tertiary alcohol cannot be oxidized** this way.
- A primary alcohol gives an aldehyde. Whether it goes on to the acid depends on **water**. In water an aldehyde is partly present as its hydrate, {RCH(OH)2}. That is again an alcohol with an H on its carbon, so it is oxidized a second time. *No water, no second oxidation.*

!copy
| Alcohol | Without water: Swern, PCC, DMP | With water: {H2CrO4}, {KMnO4} |
|---|---|---|
| 1° {RCH2OH} | **Aldehyde** | **Carboxylic acid** |
| 2° {R2CHOH} | Ketone | Ketone |
| 3° {R3COH} | Nothing | Nothing |

## The Swern oxidation | Solomons 12.4B
Dimethyl sulfoxide, DMSO, is the oxidizing agent. Oxalyl chloride wakes it up, at −78 °C, and triethylamine finishes the job.

!draw OCc1ccccc1 ->{1. DMSO, (COCl)2, −78 °C / 2. Et3N} O=Cc1ccccc1

**What happens, in three pictures.** First DMSO and oxalyl chloride make a sulfur cation with a chlorine on it, and give off CO and {CO2}. The alcohol then replaces the chlorine:

!draw CCO{lp 2:2} + C[S+](C)Cl{The active reagent} ->{− HCl} CCO[S+](C)C | 0:2>1:1 1:1-3>1:3

The base now takes an H from one of the {CH3} groups on sulfur. This gives a neutral molecule with + and − side by side, an **ylide**. Its negative carbon reaches the H on the alcohol carbon through a ring of five atoms and takes it:

!draw [H]C(C)O[S+](C)[CH2-]{lp 6:1} -> CC=O + CSC{Smells terrible} | 0:6>0:0 0:0-1>0:1-3 0:3-4>0:4

The hydrogen, the C=O and the leaving sulfide all belong to one smooth motion. The sulfur has been reduced: DMSO became dimethyl sulfide. The Swern is so useful because it is mild, uses no metal, and stops at the aldehyde.

## Chromium(VI): chromic acid and PCC | Solomons 12.4C–D
Chromic acid, {H2CrO4}, is made from {CrO3} or {Na2Cr2O7} and sulfuric acid in water (with acetone it is called the *Jones reagent*). It first makes an ester with the alcohol, just as an acid would. Then a base, water, takes the H from carbon, and chromium leaves with the two electrons:

!draw CC(C)O{lp 3:2} + O[Cr](=O)(=O)O ->{H^+ | − H2O} CC(C)O[Cr](=O)(=O)O{Chromate ester}
!draw O{lp 0:2} + [H]C(C)(C)O[Cr](=O)(=O)O -> [OH3+] + CC(C)=O + O[Cr](=O)O{Cr(IV)} | 0:0>1:0 1:0-1>1:1-4 1:4-5>1:5

The orange solution turns green ({Cr^3+}). This was the first breath test for drivers: ethanol turns orange crystals green.

- **Chromic acid** is in water, so a primary alcohol goes all the way to the **acid**.
- **PCC** (pyridinium chlorochromate) dissolves in {CH2Cl2} without water, so it stops at the **aldehyde**. It leaves C=C bonds alone.

!draw OCCCC=C ->{H2CrO4 | acetone, H2O} OC(=O)CCC=C
!draw OCCCC=C ->{PCC | CH2Cl2} O=CCCC=C

Cr(VI) causes cancer, and laboratories avoid it today. Exams have not caught up.

## Potassium permanganate, and how to see that it worked | Solomons 12.4E–F
Hot basic {KMnO4} takes primary alcohols to carboxylate ions, and acid sets the acid free. A brown solid, {MnO2}, falls out. It also attacks C=C bonds and side chains on benzene rings, so it is only for simple molecules.

**In the IR spectrum** the reaction can be watched like a film: the broad O–H band near 3300 {cm^−1} disappears and a strong C=O band near 1710–1740 grows. In the ^1H NMR the CH–O signal near 3.5–4 ppm is replaced by the CHO signal near 9.7 ppm for an aldehyde. For a ketone, the protons next to the C=O show up near 2.1–2.5.

## The reagents of today | Honors
!copy
| Reagent | Good for | Remember |
|---|---|---|
| **DMP** (Dess–Martin periodinane), {CH2Cl2} | 1° -> aldehyde, 2° -> ketone, room temperature, neutral | Iodine(V); the alcohol takes the place of an acetate |
| **TEMPO** (little), NaOCl or {PhI(OAc)2} | 1° **before** 2° | A stable nitroxide radical, oxidized to {R2N=O^+} |
| {MnO2} | Only **allylic and benzylic** alcohols | Mild, solid, filter it off |
| **Pinnick**: {NaClO2}, {NaH2PO4} | Aldehyde -> acid | A trap such as 2-methyl-2-butene catches HOCl |
| **Oppenauer**: {Al(OR)3}, acetone | 2° -> ketone | A hydride jumps to acetone; reversible |

!draw OCCCC(C)O ->{TEMPO (cat.) / NaOCl, pH 9} O=CCCC(C)O

**A primary alcohol in one step to the acid, without chromium?** Take DMP first, then the Pinnick oxidation. This pair is what most laboratories use today.

## How do we know that the C–H bond breaks in the slow step? | Honors · A deuterium test
Replace the H on the alcohol carbon by D and measure again. With chromic acid, {(CH3)2CDOH} reacts about **seven times more slowly** than {(CH3)2CHOH}. A C–D bond sits a little lower in its energy well than a C–H bond, so it needs more energy to break. If this bond breaks in the slow step, the D compound is slower. If it broke later, there would be no difference. So the loss of H from the chromate ester, not the making of the ester, is the slow step. This is called a **primary kinetic isotope effect**. You will use the same test for the substitution of benzene in Chapter 15, with the opposite result.

### Worked example: Choose the oxidant
{HOCH2CH2CH2CH=CHCH(OH)CH3}, three goals. (a) Only the allylic alcohol to the ketone: **{MnO2}**. (b) Only the primary alcohol to the aldehyde: **TEMPO, NaOCl**. (c) Both, leaving the C=C: **Swern, DMP or PCC**. {H2CrO4} would give an acid at one end and a ketone at the other.

## Common confusions | Why each one is tempting
- **Oxidizing a tertiary alcohol.** There is no H on that carbon.
- **PCC for an acid, {H2CrO4} for an aldehyde.** The other way round: water decides.
- **"Swern uses DMSO as the solvent only."** DMSO *is* the oxidant.
- **Writing 1. DMSO 2. {(COCl)2} 3. {Et3N} in the wrong order.** Activate DMSO first, then the alcohol, then the base.
- **The H comes from the O–H.** The first H does. The electrons, however, come from the **C–H** bond.

## [copy] In your notebook
### The common plan (wide)
!draw O{lp 0:2} + [H]C(C)(C)O[Cr](=O)(=O)O -> [OH3+] + CC(C)=O + O[Cr](=O)O | 0:0>1:0 1:0-1>1:1-4 1:4-5>1:5
Plan :: O–H to O–L; then base takes the H on *carbon*
Aldehyde :: Swern, PCC, DMP (no water)
Acid :: {H2CrO4}; {KMnO4}, {HO−}, heat, then {H3O+}
3° alcohol :: No reaction
### Swern, the last step (wide)
!draw [H]C(C)O[S+](C)[CH2-]{lp 6:1} -> CC=O + CSC | 0:6>0:0 0:0-1>0:1-3 0:3-4>0:4
### Honors
TEMPO :: 1° before 2°
{MnO2} :: Allylic, benzylic only
k_H/k_D ≈ 7 :: C–H breaks in the slow step

## [practice] Check yourself | Try first, then open the answer
? Give the product of 1-octanol with (a) PCC, {CH2Cl2} (b) {H2CrO4} (c) 1. DMSO, {(COCl)2} 2. {Et3N} (d) 1. {KMnO4}, {HO−}, heat 2. {H3O+}.
: (a) Octanal. (b) Octanoic acid. (c) Octanal. (d) Octanoic acid.
? Which of these alcohols turn orange chromic acid green: 2-methyl-2-butanol, 3-methyl-2-butanol, 2-methyl-1-butanol?
: The secondary one (3-methyl-2-butanol) and the primary one (2-methyl-1-butanol). 2-Methyl-2-butanol is tertiary and leaves the solution orange.
? How do you turn cyclohexanemethanol (a) into the aldehyde (b) into the acid (c) back from the acid into the alcohol, but with two D on carbon?
: (a) Swern, PCC or DMP. (b) {H2CrO4}. (c) 1. **{LiAlD4}**, 2. {H2O}. Both hydrides that end up on the carbon come from the reagent.
!draw OC(=O)C1CCCCC1 ->{1. LiAlD4 / 2. H2O} [2H]C([2H])(O)C1CCCCC1
? Draw the arrows for the loss of dimethyl sulfide in the Swern oxidation of cyclopentanol. Why does it need no strong base?
: The negative carbon of the ylide sits in the same molecule, one ring of five atoms away from the H. A reaction inside one molecule is fast even if the base is weak.
!draw [H]C1(CCCC1)O[S+](C)[CH2-]{lp 9:1; at 0,1 0,0 .1,-.99 1.08,-1.2 1.58,-.34 .91,.41 -.87,-.5 -1.73,0 -2.6,-.5 -1.73,1} -> O=C1CCCC1 + CSC | 0:9>0:0 0:0-1>0:1-6 0:6-7>0:7
? {CH3CH2OH} and {CD3CH2OH} are oxidized by chromic acid at almost the same speed, {CH3CD2OH} much more slowly. What do you conclude? | Honors
: The bond that breaks in the slow step is a C–H bond at **C1**, the carbon with the OH. The hydrogens on C2 are not touched.
