# What makes an acid strong | Solomons 3.7, 3.10–3.11 · Look at the conjugate base

## One question answers everything | Solomons 3.7
Why does acetic acid give up its proton so much more willingly than ethanol? Staring at the acids will not tell you. Look at what remains. When HA loses {H+}, the pair of electrons that held it stays behind on A. If {A−} can live comfortably with that extra pair, the proton leaves easily.

!copy **The more stable {A−} is, the stronger the acid HA.**

So the method is always the same: draw both conjugate bases, compare how well each handles its negative charge, and only then talk about the acids. Four things help a negative charge. Check them in this order: the **atom** it sits on, **resonance**, **induction**, and the **orbital**. The first letters spell ARIO.

## 1. Atom: who carries the charge?
**Down a column, size decides.** {I−} is much larger than {F−}, so its extra charge is spread over a much bigger volume. Spread-out charge is stable charge. That is why HI (−10) is far stronger than HF (3.2), although fluorine is the more electronegative atom.

!eq HI > HBr > HCl >> HF     and     {H2S} (7) > {H2O} (15.7)

**Across a row, electronegativity decides.** Atoms in the same row have about the same size, so now it matters how much they like electrons.

!eq HF (3) > {H2O} (15.7) > {NH3} (38) > {CH4} (50)

## 2. Resonance: can the charge spread out?
Ethoxide has to keep its charge on one oxygen. Acetate can share it between two:

!draw CC[O-]{Ethoxide: stuck on one O; lp 2:3} // From ethanol, pK_a 16
!draw CC(=O)[O-]{lp 2:2,3:3} <-> CC([O-])=O{lp 2:3,3:2} // From acetic acid, pK_a 4.8

The same atom carries the charge in both, but sharing it is worth eleven powers of ten. Phenol (10) beats cyclohexanol (18) for the same reason: phenoxide spreads its charge into the ring. The effect is smaller there, because the charge moves onto carbon, which does not welcome it as oxygen does.

Resonance can even make a C–H acidic. In 2,4-pentanedione the {CH2} sits between two C=O groups, and its conjugate base can put the charge on either oxygen:

!draw CC(=O)[CH-]C(C)=O{lp 2:2,3:1,6:2} <-> CC([O-])=CC(C)=O{lp 2:3,6:2} <-> CC(=O)C=C(C)[O-]{lp 2:2,6:3} | 0:3>0:1-3 0:1-2>0:2
!cap With two C=O neighbors the pK_a is 9. With one (acetone) it is 19. With none (an alkane) it is about 50.

## 3. Induction: is something pulling?
An electronegative atom nearby pulls electron density toward itself through the σ bonds and takes some pressure off the charge. This is the **inductive effect**. It adds up with every such atom, and it fades quickly with distance.

!draw OC(=O)C{4.76} + OC(=O)CCl{2.86} + OC(=O)C(Cl)Cl{1.48} + OC(=O)C(Cl)(Cl)Cl{0.66}
!cap pK_a values: each chlorine makes the acid stronger.

Move a single chlorine along the chain of butanoic acid (4.82) and watch it lose its grip: next to {CO2H} 2.86, one carbon further 4.06, two further 4.52. Beyond three bonds there is hardly anything left.

## 4. Orbital: how close to the nucleus?
An sp orbital has 50% s character, and s electrons are close to the nucleus. So a lone pair in an sp orbital is held better than one in an sp^3 orbital.

!draw C#C{25} + C=C{44} + CC{50}
!cap This is why terminal alkynes stand out among all hydrocarbons.

## When the factors disagree
ARIO is an order of importance, not a law. Usually the atom matters most. But an alkyne C–H (25) is more acidic than {NH3} (38), so there the orbital beats the atom. When two factors pull in opposite directions, look for known pK_a values instead of guessing.

The surroundings play a part too. In water, small anions are wrapped in hydrogen bonds, which calm them. Methoxide is small and easily surrounded, while *tert*-butoxide is bulky and keeps water at a distance. So methanol (15.5) is a stronger acid than *tert*-butyl alcohol (18).

### Worked example: Which is the most acidic hydrogen in 4-hydroxybutanoic acid, {HOCH2CH2CH2CO2H}?
There are three kinds. **C–H:** charge on carbon, no help: about 50, or roughly 25 next to the C=O. **Alcohol O–H:** charge on oxygen, but stuck there: about 16. **Acid O–H:** charge on oxygen and shared with a second oxygen: about 5. The acid proton leaves first, and by a huge margin. With one equivalent of base, only that one is removed.

## Common confusions | Why each one is tempting
- **Comparing the acids instead of their conjugate bases.** "The O–H bond is polar" is true for both ethanol and acetic acid, so it explains nothing.
- **"Fluorine is the most electronegative, so HF is the strongest."** That works across a row, not down a column.
- **Expecting induction to reach far.** A chlorine four carbons away might as well not be there.
- **Drawing resonance that ends on a meta carbon.** It only reaches ortho and para.

## [copy] In your notebook | Drawings first, then the why
### ARIO: compare the conjugate bases (wide)
!draw CC(=O)[O-]{lp 2:2,3:3} <-> CC([O-])=O{lp 2:3,3:2}
A, atom :: Down a column: bigger is better (HI > HF); across a row: more electronegative is better (HF > {H2O} > {NH3} > {CH4})
R, resonance :: Charge shared by several atoms, best on O: acid 5, phenol 10, alcohol 16
I, induction :: Electronegative atoms nearby pull; adds up, fades within three bonds
O, orbital :: More s character: ≡C–H 25, =C–H 44, –C–H 50
Remember :: Stable {A−} means strong HA

## [practice] Check yourself | Try first, then open the answer
? Which is the stronger acid, {CH3CH2SH} or {CH3CH2OH}? Which factor decides?
: The thiol (about 10.5 against 16). The charge sits on S or on O. They are in the same column, so size decides, and sulfur is larger.
? {CF3CH2OH} has a pK_a of 12.4, ethanol of 16. Explain.
: Both conjugate bases have the charge on one oxygen without resonance. In {CF3CH2O−} three fluorines pull electron density away through the σ bonds. That is induction, worth nearly four powers of ten.
? Acetone (19) is far more acidic than propane (50), although a C–H bond breaks in both. Draw the reason.
: The anion of acetone can move its charge onto oxygen. The anion of propane has no neighbor that could help.
!draw CC(=O)[CH2-]{lp 2:2,3:1} <-> CC([O-])=C{lp 2:3} | 0:3>0:1-3 0:1-2>0:2
? Rank as acids: phenol, 4-nitrophenol, cyclohexanol.
: Cyclohexanol (18) < phenol (10) < 4-nitrophenol (about 7). Phenoxide spreads its charge into the ring. A nitro group in the para position can take it over completely, onto its own oxygens, so the charge is spread even further.
? In {CH3CONH2}, is the most acidic proton on nitrogen or on carbon? What does the conjugate base look like?
: On nitrogen (about 17). Removing it leaves a charge on N that is shared with the C=O oxygen. That makes an amide far more acidic than an amine (38).
