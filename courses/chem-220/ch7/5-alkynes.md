# Alkynes: an acid you can build with | Solomons 7.12–7.14 · making longer chains

## A hydrocarbon that gives up a proton | Solomons 7.12
Most C–H bonds are hopeless as acids. The hydrogen at the end of an alkyne is different (pK_a 25), because the pair left behind sits in an sp orbital, close to the nucleus (Chapter 3). A strong base can take it:

!draw CC#C[H]{pK_a 25} + [NH2-]{lp 0:2} -> CC#[C-]{lp 2:1} + N{pK_a 38; lp 0:1} | 1:0>0:3 0:2-3>0:2~-0.4

The standard base is sodium amide, {NaNH2}, in liquid ammonia. Hydroxide and alkoxides are far too weak (16 against 25). The product is an **alkynide ion**, a carbon with a full negative charge and a lone pair. It is a very strong nucleophile.

## Making new C–C bonds | Solomons 7.14
Give this nucleophile a primary halide, and it does what you expect after Chapter 6:

!draw CC#[C-]{lp 2:1} + CCBr{lp 2:3; flip x} -> CC#CCC{new 2-3} + [Br-]{lp 0:4} | 0:2>1:1 1:1-2>1:2

An S_N2 reaction has joined two carbon chains. This is one of the most valuable reactions in the course, because it lets you *build* a skeleton rather than just decorate one.

Ethyne has two acidic hydrogens, so it can be extended on both sides, one after the other:

!draw C#C ->{1. NaNH2 / 2. CH3CH2Br} C#CCC ->{1. NaNH2 / 2. CH3Br} CC#CCC

**The limit:** the halide must be methyl or primary. An alkynide is a strong base, and with a secondary or tertiary halide it causes E2 instead.

## Making a triple bond | Solomons 7.13, optional
A triple bond can be made by eliminating twice. Start from a compound with two bromines on neighboring carbons, which you get from an alkene and {Br2} (Chapter 8):

!draw CC=C ->{Br2} CC(Br)CBr ->{1. NaNH2 (3 equiv) / 2. H2O} CC#C

Two equivalents of {NaNH2} remove two HBr. Why a third? As soon as the terminal alkyne exists, it is deprotonated. The water at the end gives the proton back.

### Worked example: Make 2-hexyne from propyne
!draw CC#CCCC{2-hexyne}
**Compare.** 2-Hexyne has six carbons, and propyne has three. Three more are needed, on the end of the triple bond.

**Cut** at the bond between the triple bond and the {CH2}. The left piece is propynide, and the right piece is a three-carbon primary halide.

**Forward:**
!draw CC#C ->{1. NaNH2 / 2. CH3CH2CH2Br} CC#CCCC

## Common confusions | why each one is tempting
- **Using NaOH as the base.** Compare pK_a values: water is a stronger acid than the alkyne, so the equilibrium lies on the wrong side.
- **Alkylating with 2-bromopropane.** You will get propene.
- **Expecting an internal alkyne to react with {NaNH2}.** It has no hydrogen on the triple bond.

## [copy] In your notebook | drawings first, then the why
### Alkynide alkylation (wide)
!draw CC#C[H]{pK_a 25} + [NH2-]{lp 0:2} -> CC#[C-]{lp 2:1} + N{pK_a 38; lp 0:1} | 1:0>0:3 0:2-3>0:2~-0.4
!draw CC#[C-]{lp 2:1} + CCBr{lp 2:3; flip x} -> CC#CCC{new 2-3} + [Br-]{lp 0:4} | 0:2>1:1 1:1-2>1:2
step 1 :: {NaNH2} in {NH3}; NaOH is too weak
step 2 :: S_N2; methyl and 1° halides only
use :: joins two carbon chains; ethyne can grow on both sides

## [practice] Check yourself | try first, then open the answer
? How can you tell 1-butyne and 2-butyne apart with a base? And with IR?
: Only 1-butyne has an acidic hydrogen and reacts with {NaNH2}. In the IR it shows a sharp ≡C–H band at 3300 and a weak C≡C band at 2120. 2-Butyne is symmetrical and shows neither.
? Starting from ethyne, make 3-heptyne.
: 3-Heptyne has an ethyl group on one side of the triple bond and a propyl group on the other. Attach them one at a time, in either order.
!draw C#C ->{1. NaNH2 / 2. CH3CH2Br} C#CCC ->{1. NaNH2 / 2. CH3CH2CH2Br} CCCC#CCC
? A student wants 4-methyl-2-pentyne from propynide and 2-bromopropane. What happens, and what would you suggest?
: The halide is secondary, so E2 gives propene and propyne. Put the bulky group on the alkyne side instead: deprotonate 3-methyl-1-butyne and treat it with {CH3I}.
!draw CC(C)C#C ->{1. NaNH2 / 2. CH3I} CC(C)C#CC
