# One electron at a time | Solomons 10.1, 10.6 · Homolysis and half arrows

## Two ways to break a bond | Solomons 10.1
A bond is a pair of electrons. In all the reactions of Chem 220 the pair stayed together: one atom took both electrons and became an anion, the other was left as a cation. This is **heterolysis** (*hetero*, different). The bond can also break fairly, one electron for each side. This is **homolysis** (*homo*, same). The two pieces are neutral, and each has one electron without a partner. They are called **radicals**.

!draw CC(C)(C)Cl{Heterolysis; lp 4:3} -> C[C+](C)C + [Cl-]{lp 0:4} | 0:1-4>0:4
!draw ClCl{Homolysis; lp 0:3,1:3} -> [Cl]{lp 0:3} + [Cl]{lp 0:3} | half 0:0-1>0:0~-0.6 0:0-1>0:1

We need a new arrow for this. A **half arrow** has only one barb and shows *one* electron. It takes two half arrows to break a bond, and two to make one:

!draw [CH3] + [CH3] -> CC | half 0:0>0:0+1:0 1:0>0:0+1:0

Which way does a bond break? In water ions are favored, because the solvent surrounds and calms them. In a gas or in a nonpolar solvent such as {CCl4} nothing helps an ion, and separating charges is hopelessly expensive. There bonds break into radicals.

## What starts a radical reaction | Solomons 10.1A
Homolysis costs energy, so it needs heat or light, and it needs a *weak* bond. Three kinds of **initiators** are used again and again:

- **Halogens** with light: {Cl2}, {Br2}.
- **Peroxides,** RO–OR, with gentle heat. The O–O bond is one of the weakest there is (about 38 kcal/mol), because the lone pairs on the two oxygens repel each other.
- **AIBN,** an azo compound that falls apart near 80 °C. It is driven by the birth of {N2}, one of the most stable molecules.

!draw CC(C)(C)OOC(C)(C)C ->{heat} CC(C)(C)[O] + CC(C)(C)[O] | half 0:4-5>0:4~-0.6 0:4-5>0:5~-0.6

!draw CC(C)(C#N)N=NC(C)(C)C#N ->{80 °C} N#N + C[C](C)C#N{Two of these} | half 0:1-5>0:1~0.6 0:1-5>0:5-6~-0.6 0:6-7>0:5-6~0.6 0:6-7>0:7~-0.6

## What a radical wants | Solomons 10.1B
A radical has seven electrons around its reactive atom. It wants the eighth, and it is not polite about it. It has four options:

**1. Take an atom** from another molecule, mostly a hydrogen (**abstraction**). It gets its partner, but the other molecule is now a radical.

!draw C[H]{show 0} + [Cl]{lp 0:3} -> [CH3] + [H]Cl{lp 1:3} | half 0:0-1>0:0~-0.6 0:0-1>0:1+1:0 1:0>0:1+1:0

**2. Add to a π bond.** One of the π electrons pairs with it, the other is left over on the far carbon.

!draw [Br]{lp 0:3} + C=C -> BrC[CH2]{lp 0:3} | half 0:0>0:0+1:0 1:0-1>0:0+1:0 1:0-1>1:1

**3. Fall apart** (**β-scission**), the reverse of option 2: a bond one atom away from the radical center breaks, and a double bond forms.

**4. Meet another radical.** The two electrons pair up. This is fast and ends the story, but it is rare: radicals are present in tiny amounts and hardly ever find each other.

Look at options 1 to 3. One radical goes in and one radical comes out. That is the root of every chain reaction in this chapter. Only option 4 lowers the number of radicals.

## The shape of a radical | Solomons 10.6
A carbon radical lies between the flat carbocation and the pyramidal carbanion, but much closer to the cation. The methyl radical is flat, with its single electron in a *p* orbital. Others are bent a little, and they turn inside out billions of times per second.

<svg xmlns="http://www.w3.org/2000/svg" width="430" height="132" viewBox="0 0 430 132" role="img" aria-label="Three carbons compared: the cation is flat with an empty p orbital, the radical is nearly flat with one electron, the anion is a pyramid with a pair" font-size="12.5" fill="var(--ink)"><path d="M70 62C57.6 53.6 53.6 24.8 70 24C86.4 24.8 82.4 53.6 70 62Z" fill="var(--muted)" stroke="var(--muted)" stroke-width="1.5" opacity="0.35" fill-opacity="0.72" stroke-linejoin="round"/><path d="M70 62C82.4 70.4 86.4 99.2 70 100C53.6 99.2 57.6 70.4 70 62Z" fill="var(--surface)" stroke="var(--muted)" stroke-width="1.5" opacity="0.5" stroke-linejoin="round"/><path d="M70 62L32 66" fill="none" stroke="var(--ink)" stroke-width="1.7"/><path d="M71.8 62.9L98.3 81.1L101.7 74.8Z" fill="var(--ink)" stroke="var(--ink)" stroke-width="0.6" stroke-linejoin="round"/><path d="M76.6 61.3L76.1 59.5M81.1 60.6L80.5 58M85.7 60L84.8 56.4M90.2 59.3L89.1 54.9M94.8 58.6L93.5 53.4M99.3 57.9L97.8 51.8M103.9 57.3L102.1 50.3" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><text x="70" y="114" text-anchor="middle" font-weight="700">Cation</text><text x="70" y="129" text-anchor="middle" font-size="11.5" fill="var(--muted)">Flat, empty p</text><path d="M214 62C201.6 53.6 197.6 24.8 214 24C230.4 24.8 226.4 53.6 214 62Z" fill="var(--move)" stroke="var(--move)" stroke-width="1.5" fill-opacity="0.72" stroke-linejoin="round"/><path d="M214 62C225.2 69.5 228.8 95.3 214 96C199.2 95.3 202.8 69.5 214 62Z" fill="var(--surface)" stroke="var(--move)" stroke-width="1.5" stroke-linejoin="round"/><path d="M214 62L176 69" fill="none" stroke="var(--ink)" stroke-width="1.7"/><path d="M215.7 63.1L240.6 83.4L244.5 77.4Z" fill="var(--ink)" stroke="var(--ink)" stroke-width="0.6" stroke-linejoin="round"/><path d="M220.6 62.5L220.5 60.6M225.2 62.6L225 59.9M229.8 62.8L229.6 59.1M234.4 62.9L234.1 58.4M239 63.1L238.6 57.6M243.6 63.2L243.2 56.9M248.2 63.3L247.7 56.2" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><circle cx="214" cy="38" r="2.3" fill="var(--ink)" stroke="var(--ink)" stroke-width="1.6"/><text x="214" y="114" text-anchor="middle" font-weight="700">Radical</text><text x="214" y="129" text-anchor="middle" font-size="11.5" fill="var(--muted)">Almost flat, one electron</text><path d="M360 62C347.6 53.6 343.6 24.8 360 24C376.4 24.8 372.4 53.6 360 62Z" fill="var(--move)" stroke="var(--move)" stroke-width="1.5" fill-opacity="0.72" stroke-linejoin="round"/><path d="M360 62C365 65.1 366.6 75.7 360 76C353.4 75.7 355 65.1 360 62Z" fill="var(--surface)" stroke="var(--move)" stroke-width="1.5" stroke-linejoin="round"/><path d="M360 62L322 77" fill="none" stroke="var(--ink)" stroke-width="1.7"/><path d="M361.4 63.4L381.2 88.8L386.4 83.8Z" fill="var(--ink)" stroke="var(--ink)" stroke-width="0.6" stroke-linejoin="round"/><path d="M365.7 65.5L366.4 63.7M369.7 67.7L370.8 65.2M373.7 69.9L375.1 66.6M377.7 72.1L379.5 68M381.7 74.4L383.9 69.4M385.8 76.6L388.3 70.8M389.8 78.8L392.6 72.2" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><circle cx="356" cy="38" r="2.3" fill="var(--ink)" stroke="var(--ink)" stroke-width="1.6"/><circle cx="364" cy="38" r="2.3" fill="var(--ink)" stroke="var(--ink)" stroke-width="1.6"/><text x="360" y="114" text-anchor="middle" font-weight="700">Anion</text><text x="360" y="129" text-anchor="middle" font-size="11.5" fill="var(--muted)">Pyramid, a pair</text></svg>

For us the result is the same as for a flat center: a radical can be attacked from both faces, and a chiral center that becomes a radical *loses* its configuration (section 5).

## A radical is not a cation | Honors
Both are short of electrons, and their stabilities follow the same order. But a radical is only one electron short. Three consequences:

- **It does not rearrange.** The 1,2-shifts of H and alkyl groups that plague carbocations do not happen in simple radicals. The shift would put three electrons into a system with room for two in its bonding orbital. The third would have to go into an antibonding one. So if a skeleton rearranges, suspect a cation. If it stays, a radical is possible.
- **It does not care about the solvent.** It has no charge to be surrounded. Rates hardly change from hexane to water.
- **It leaves O–H and N–H alone.** These bonds are strong (over 100 kcal/mol), and there is no charge to attract the radical. So radical reactions often work without protecting an alcohol or an amine. For ions the same groups are the first problem.

## Common confusions | Why each one is tempting
- **Using full arrows for radicals.** A full arrow is a pair. Count electrons: every bond that forms needs two half arrows that meet.
- **Drawing R^{•} + R^{•} as the main product step.** Two rare species do not meet often. Look for a step in which a radical reacts with a *stable molecule*.
- **Making a hydrogen atom, H^{•}.** C–H and H–Cl bonds are strong. In these reactions H is always handed from one atom to another. A free H^{•} never appears.
- **Adding a charge to the radical.** Homolysis of a neutral molecule gives neutral pieces.

## [copy] In your notebook
### Half arrows (wide)
!draw [Br]{lp 0:3} + C=C -> BrC[CH2]{lp 0:3} | half 0:0>0:0+1:0 1:0-1>0:0+1:0 1:0-1>1:1

!draw C[H]{show 0} + [Cl]{lp 0:3} -> [CH3] + [H]Cl{lp 1:3} | half 0:0-1>0:0~-0.6 0:0-1>0:1+1:0 1:0>0:1+1:0

Breaking :: Two half arrows away from the bond
Making :: Two half arrows that meet
### What radicals do
1. Take an atom (usually H).
2. Add to a π bond.
3. Fall apart (β-scission).
4. Combine: ends the chain.
### Starters
Halogen :: With light
RO–OR :: With heat; weak O–O bond
AIBN :: 80 °C; {N2} leaves

## [practice] Check yourself | Try first, then open the answer
? Draw the half arrows for the homolysis of hydrogen peroxide, {HO–OH}, and name the product.
: 
!draw OO ->{heat or light} [OH] + [OH] | half 0:0-1>0:0~-0.6 0:0-1>0:1

Two hydroxyl radicals.
? A methyl radical takes a hydrogen from propane at C2. Draw the step. How many radicals are there before and after?
: 
!draw [CH3] + CC(C)[H] -> C[H]{show 0} + C[CH]C | half 0:0>0:0+1:3 1:1-3>0:0+1:3 1:1-3>1:1

One before, one after. The radical has only changed its place.
? Why do peroxides RO–OR start radical reactions so well, but ethers R–O–R do not?
: The O–O bond needs only about 38 kcal/mol, a C–O bond about 85. At 80 to 150 °C only the first one breaks at a useful rate.
? Someone proposes that a neopentyl radical, {(CH3)3CCH2^{•}}, turns into the tertiary radical {(CH3)2C^{•}CH2CH3} by a methyl shift. What do you say? | Honors
: The neopentyl *cation* would do that at once. The radical does **not**: 1,2-alkyl shifts are forbidden for simple radicals, because the third electron would have to sit in an antibonding orbital. Neopentyl radicals give neopentyl products.
