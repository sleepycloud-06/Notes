# A first full mechanism, and the role of the solvent | Solomons 3.12–3.15 · putting it together

## Organic molecules as bases | Solomons 3.12
Any lone pair can pick up a proton if the acid is strong enough. This happens to alcohols, ethers and carbonyl compounds in strong acid, and it is far more than a formality. Protonation *wakes a molecule up*.

**It turns a bad leaving group into a good one.** {HO−} is a strong base and does not like to be on its own, so it never leaves an alcohol by itself. After protonation the group is {–OH2+}, and what leaves is plain water.

**It makes a C=O hungrier.** A protonated carbonyl has a second resonance form with a full positive charge on carbon:

!draw CC(C)=O{lp 3:2} + [H+] -> CC(C)=[OH+]{lp 3:1} <-> C[C+](C)O{lp 3:2} | 0:3>1:0

Among neutral molecules, **amines** are the real bases ({RNH3+} has a pK_a of about 10.6). An **amide** is not, because its lone pair is tied up in resonance. In strong acid it even takes the proton on oxygen rather than on nitrogen.

## From an alcohol to a chloride, step by step | Solomons 3.13
Shake *tert*-butyl alcohol with concentrated HCl, and within minutes a layer of *tert*-butyl chloride floats on top. The overall change, OH for Cl, looks simple. It happens in three steps, and you have already met every one of them.

**Step 1: proton transfer.** The alcohol is a base and HCl an acid. Fast.

!draw CC(C)(C)O{lp 4:2} + [H]Cl{lp 1:3} ->{fast} CC(C)(C)[OH2+]{lp 4:1} + [Cl-]{lp 0:4} | 0:4>1:0 1:0-1>1:1

**Step 2: water leaves.** The C–O bond breaks and takes both electrons with it. This is heterolysis. A carbocation is left, and since it has only six electrons, this step costs the most energy. Slow.

!draw CC(C)(C)[OH2+]{lp 4:1} ->{slow} C[C+](C)C{3° carbocation} + O{lp 0:2} | 0:1-4>0:4

**Step 3: chloride steps in.** A Lewis base meets a Lewis acid. Fast.

!draw C[C+](C)C + [Cl-]{lp 0:4} ->{fast} CC(C)(C)Cl{lp 4:3; new 1-4} | 1:0>0:1

!draw energy 0:(CH3)3COH 6:TS1 -1:(CH3)3COH2^+ 21:TS2 12:(CH3)3C^+ 15:TS3 -6:(CH3)3CCl {step 1, step 2 (slow), step 3}
!cap Three hills for three steps. The highest one sets the speed of the whole reaction.

The valleys between the hills are **intermediates**. They are real molecules with full bonds, even if they live only briefly. The peaks are transition states. The step with the highest peak is the **rate-determining step**: however quick the other two are, everything has to wait for it, as cars wait at the narrowest point of a road.

This three-step pattern, *protonate, lose a leaving group, let something attack*, comes back again and again: in {SN1} reactions (Chapter 6), in making alkenes from alcohols (Chapter 7), and in adding water to alkenes (Chapter 8).

## The solvent takes part | Solomons 3.14–3.15
A very strong base cannot survive in just any solvent. Put {NH2−} into water, and it instantly takes a proton from the water and turns into ammonia. What is left is {HO−}. So in water, no base can be stronger than {HO−}, because water itself gets deprotonated first. This is the **leveling effect**. The solution is simple: use a solvent that is a *weaker acid* than the conjugate acid of your base.

| Base | Good solvent | Why it works |
|---|---|---|
| {CH3CH2O−} | ethanol | the solvent is its own conjugate acid |
| NaH | THF, an ether | no acidic hydrogens |
| {NH2−} | liquid ammonia | its own conjugate acid (38) |
| RLi | hexane, ether, THF | only C–H bonds (about 50) |

Solvents come in two important kinds. **Protic** solvents have O–H or N–H bonds: water, alcohols, acetic acid. **Polar aprotic** solvents are polar but have no such bond:

!draw CC(C)=O{acetone} + CS(C)=O{DMSO} + CN(C)C=O{DMF} + CC#N{acetonitrile}

The difference is how they treat anions. A protic solvent surrounds an anion with hydrogen bonds and calms it down. An aprotic one holds on to the metal cation but leaves the anion "naked" and eager to react. Chapter 6 shows how large the effect on speed can be.

### Worked example: Putting a deuterium exactly where you want it
Deuterium, D, is hydrogen with an extra neutron. It reacts like H but can be found again later. To swap the end hydrogen of propyne for D, first remove it with a base that is strong enough, then offer the anion a source of D:

!draw CC#C ->{1. NaNH2 / 2. D2O} CC#C[2H]

Only the alkyne hydrogen (25) is acidic enough to be removed. The {CH3} hydrogens stay.

## Common confusions | why each one is tempting
- **Letting {HO−} leave from an alcohol in acid.** In acidic solution there is no free {HO−}. Protonate first, then water leaves.
- **Calling a carbocation a transition state.** It has its own valley, so it is an intermediate.
- **Writing strong bases in acidic solution, or the reverse.** In step 1 of a mechanism in acid, use {H3O+} or ROH, never {RO−}.

## [copy] In your notebook | drawings first, then the why
### Alcohol to chloride (wide)
!draw CC(C)(C)O{lp 4:2} + [H]Cl{lp 1:3} ->{fast} CC(C)(C)[OH2+]{lp 4:1} + [Cl-]{lp 0:4} | 0:4>1:0 1:0-1>1:1
!draw CC(C)(C)[OH2+]{lp 4:1} ->{slow} C[C+](C)C + O{lp 0:2} | 0:1-4>0:4
!draw C[C+](C)C + [Cl-]{lp 0:4} ->{fast} CC(C)(C)Cl{lp 4:3} | 1:0>0:1
1. protonate :: turns OH into a good leaving group
2. leave :: slow; makes the carbocation
3. attack :: Lewis base meets Lewis acid
intermediate :: a valley; transition state: a peak
### Solvents
leveling :: no base stronger than the solvent's conjugate base can survive in it
protic :: has O–H or N–H; wraps anions in hydrogen bonds
polar aprotic :: acetone, DMSO, DMF, acetonitrile; leaves anions free and reactive

## [practice] Check yourself | try first, then open the answer
? Why does *tert*-butyl alcohol not react with NaCl, although it reacts with HCl?
: Without acid the leaving group would have to be {HO−}, a strong base that does not want to leave. HCl supplies the proton that turns it into water. NaCl offers only the chloride.
? In the energy diagram above, which is higher, TS1 or TS2? What would happen to the overall speed if step 1 became ten times faster?
: TS2 is higher. The speed would hardly change, because step 2 remains the bottleneck.
? A student tries to make {CH3CH2C≡C−} by adding 1-butyne to NaH in ethanol. What goes wrong?
: Ethanol (16) is a far stronger acid than the alkyne (25), so NaH deprotonates the solvent and gives ethoxide. Ethoxide is too weak to deprotonate the alkyne. Use an aprotic solvent such as THF, or {NaNH2} in liquid ammonia.
? Which way does the proton go when you dissolve acetamide in concentrated sulfuric acid, to O or to N? Why?
: To oxygen. The product keeps its resonance: the positive charge is shared between O, C and N. Protonated on nitrogen, the lone pair would be used up and the resonance lost.
!draw CC(N)=O{lp 2:1,3:2} + [H+] -> CC(N)=[OH+]{lp 2:1,3:1} <-> CC(=[NH2+])O{lp 3:2} | 0:3>1:0
