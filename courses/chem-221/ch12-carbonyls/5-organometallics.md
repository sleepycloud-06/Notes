# Carbon with a negative charge | Solomons 12.5–12.7 · organolithium and Grignard reagents

## Turning carbon around | Solomons 12.5
In {CH3CH2Br} the carbon is *positive*: it is attacked by nucleophiles. In all the chemistry so far, carbon next to a halogen was the one that receives electrons. A metal turns this around. Metals give electrons away, so in a carbon–metal bond the **carbon is negative**:

!draw CCBr{C is δ+ ; tag 1:δ+ ; tag 2:δ–} ->{Mg | Et2O} CC[Mg]Br{C is δ– ; tag 1:δ–}

How negative depends on the metal. The bond is mostly ionic with Na and K (they are so wild that they are rarely used), very polar with **Li and Mg**, and nearly covalent with Zn, Cu, Sn, Hg and Pb. The more ionic the bond, the more reactive the compound. Tetraethyllead was once stable enough to be mixed into gasoline. Butyllithium catches fire in air.

This reversal is the reason why the Grignard reaction was worth a Nobel Prize in 1912. An electrophilic carbon and a nucleophilic carbon can finally meet, and a **C–C bond** forms.

## Making them | Solomons 12.6
!draw CCCCBr ->{2 Li | Et2O or hexane} CCCC[Li] + [Li]Br
!draw Brc1ccccc1 ->{Mg | dry Et2O or THF} Br[Mg]c1ccccc1

- The metal *reduces* the halide. It gives two electrons, one at a time, through a carbon radical on the metal surface.
- Reactivity: R–I > R–Br > R–Cl. Fluorides do not react.
- It works for alkyl, vinyl and aryl halides alike. Note the contrast with S_N2, where vinyl and aryl halides fail.
- **Ether is not just a solvent.** Two ether molecules bind to magnesium through their lone pairs and keep the reagent dissolved.
- **Everything must be dry**, and air must stay out, because {O2} and {CO2} react too.

A radical has no fixed shape. So a chiral halide such as (*R*)-2-bromobutane gives a *racemic* Grignard reagent.

## A very strong base first of all | Solomons 12.7A
The carbon in R–MgX behaves like {R−}, the conjugate base of an alkane (p*K*_a near 50). It takes a proton from almost everything:

!draw CC[Mg]Br + [H]O -> CC + [OH-]{as HOMgBr} | 0:1-2>1:0 1:0-1>1:1

!copy
| This H kills a Grignard reagent | p*K*_a |
|---|---|
| {RCO2H} | 5 |
| ArOH | 10 |
| {RSH} | 10 |
| {H2O}, ROH | 16–18 |
| {RCONH2} | 17 |
| {RC≡CH} | 25 |
| {R2NH} | 36–38 |

Three uses of this "problem":

- **Deuterium on demand:** RBr, then Mg, then {D2O} gives R–D. The D sits exactly where the Br was.
- **Alkynyl Grignard reagents:** {RC≡CH} + {CH3CH2MgBr} gives {RC≡CMgBr} and ethane, which bubbles away.
- **Counting acidic hydrogens:** {CH3MgI} gives one molecule of methane for each O–H. Measure the gas, and you know how many there are.

!draw Brc1ccc(C)cc1 ->{1. Mg, Et2O / 2. D2O} [2H]c1ccc(C)cc1

## A nucleophile: opening epoxides | Solomons 12.7B
An epoxide is a strained ring with a good handle. The Grignard reagent attacks the **less substituted** carbon, from behind, as in S_N2. After {H3O+} you have an alcohol that is **two carbons longer**, with OH on the *second* carbon from the new bond.

!draw Br[Mg]c1ccccc1 + C1CO1 -> [O-]CCc1ccccc1 ->{H3O^+} OCCc1ccccc1 | 0:1-2>1:0 1:0-2>1:2

Compare: formaldehyde adds *one* carbon, oxirane adds *two*. This pair solves many synthesis problems.

### Worked example: Where does the new bond go?
Ethylmagnesium bromide with (*S*)-methyloxirane: attack at {CH2}, the free end. The chiral carbon is not touched and keeps its groups in space.
!draw C[C@H]1CO1{(S)} ->{1. EtMgBr / 2. H3O^+} CCC[C@H](C)O{(S)-2-pentanol}

## What a Grignard reagent does not do | Honors · honest limits
- **It does not do S_N2 with ordinary alkyl halides.** {RMgX} + R′Br gives mostly nothing or a mixture. (It works with allylic and benzylic halides, and with copper, section 8.) This is the most common mistake in synthesis answers.
- **It is not simply RMgX.** In ether, {2 RMgX <-> R2Mg + MgX2}, the *Schlenk equilibrium*, and the molecules stick together in pairs.
- **Butyllithium comes as clusters**, six molecules in hexane, four in ether. TMEDA, a diamine that grips lithium, breaks them up and makes the reagent stronger.
- **RLi against RMgX:** RLi is the stronger base and nucleophile. It even attacks carboxylate ions, which RMgX does not.
- **Three butyllithiums:** *n*-BuLi (p*K*_a of its acid about 50), *s*-BuLi (51), *t*-BuLi (53). Each additional alkyl group makes the carbanion less stable and the base stronger. *t*-BuLi burns by itself in air.

## Swapping halogen for lithium | Honors
!draw Brc1ccc(OC)cc1 ->{n-BuLi | THF, −78 °C} [Li]c1ccc(OC)cc1 + CCCCBr
Butyllithium attacks the *bromine*, not the carbon. The lithium goes to the carbon that holds a negative charge better: *sp*^2 before *sp*^3. This **lithium–halogen exchange** is so fast at −78 to −100 °C that it can win even when the ring carries a nitrile or a bulky ester. With an alkyl iodide you need two *t*-BuLi. The second one destroys the *t*-BuI that forms and makes the reaction irreversible.

## Common confusions | why each one is tempting
- **Grignard reagent + alkyl halide = longer chain.** No. Use a C=O or an epoxide, or a cuprate.
- **Making a Grignard reagent from a molecule with OH.** It destroys itself: one molecule protonates the next.
- **Writing water and RMgX in one step.** The water comes *after*, as step 2.
- **Forgetting the two carbons of oxirane.** {RMgX} + oxirane gives {RCH2CH2OH}.
- **"{D2O} puts D on oxygen."** On *carbon*: the reagent is a carbanion, and it takes {D+}.

## [copy] In your notebook
### Making and using (wide)
!draw Brc1ccccc1 ->{Mg | Et2O} Br[Mg]c1ccccc1 ->{1. oxirane / 2. H3O^+} OCCc1ccccc1
polarity :: C–Br: C is δ+; C–MgBr: C is δ–
order :: RI > RBr > RCl; no F
as a base :: takes H from O–H, N–H, S–H, {C≡C–H}
{D2O} :: puts D where the metal was
epoxide :: less substituted C; +2 C with oxirane
### Honors
RLi :: *t*-BuLi > *s*-BuLi > *n*-BuLi
exchange :: ArBr + BuLi, −78 °C, gives ArLi

## [practice] Check yourself | try first, then open the answer
? Butylmagnesium bromide is added to (a) {H2O} (b) {D2O} (c) phenylacetylene (d) oxirane, then {H3O+} (e) ethanol. Give the organic products.
: (a) Butane. (b) 1-Deuteriobutane, {CH3CH2CH2CH2D}. (c) Butane and {C6H5C≡CMgBr}. (d) 1-Hexanol. (e) Butane (and {CH3CH2OMgBr}).
? Why can you not make a Grignard reagent from 4-bromophenol? What happens instead?
: The phenol O–H is an acid (p*K*_a 10). Each bit of {ArMgBr} takes the proton from another molecule of 4-bromophenol. You end up with phenol salts. Protect the OH first.
? How do you turn bromocyclohexane into cyclohexane that has exactly one D?
: 1. Mg, {Et2O}. 2. {D2O}. (Or {LiAlD4}, by S_N2, but slowly at a secondary carbon.)
? 2-Methyloxirane reacts with phenylmagnesium bromide, then {H3O+}. Give the product, and say which carbon was attacked.
: Attack at {CH2}: 1-phenyl-2-propanol.
!draw CC1CO1 ->{1. PhMgBr / 2. H3O^+} CC(O)Cc1ccccc1
? 200 mg of an alcohol of molar mass 90 gives 99.5 mL of methane (at 0 °C and 1 atm) with excess {CH3MgI}. How many OH groups does it have? | Honors
: 0.200 g/90 = 2.22 mmol of alcohol. 99.5 mL/22.4 = 4.44 mmol of methane. Two methanes for each molecule: **two OH groups**, for example 1,4-butanediol.
