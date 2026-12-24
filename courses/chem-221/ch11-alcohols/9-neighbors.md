# Neighbors that help, and skeletons that move | Honors · Solomons problems 11.48, 11.50 and 11.59

## A reaction with the wrong stereochemistry | Honors · Problem 11.59
In 1939 Winstein and Lucas treated the two diastereomers of 3-bromo-2-butanol with concentrated HBr. The OH is replaced by Br, a secondary substitution. By S_N2 you would expect inversion, by S_N1 a mixture. They found neither. One diastereomer gave only *meso*-2,3-dibromobutane, the other only the racemate. In both cases it looked as if the bromine had come in from the side where the OH had been: **retention**.

The explanation is that somebody else was faster. The bromine that is already in the molecule sits right next to the reacting carbon. It attacks from behind, inside the molecule, and pushes the water out. A **bromonium ion** forms. You know it from the addition of {Br2}. Then bromide from outside opens it, again from behind:

!draw C[C@H](Br)[C@@H](C)[OH2+]{lp 2:3} ->{first inversion, − H_2O} C[C@@H]1[Br+][C@H]1C{lp 2:2}
!draw C[C@@H]1[Br+][C@H]1C{lp 2:2} ->{Br^−, second inversion} C[C@H](Br)[C@@H](C)Br{Net retention}

*Two inversions make a retention.* Helping from inside like this is called **neighboring group participation**.

How do you recognize it? By one of three signs:

1. **Retention** at a carbon where you expect inversion.
2. **Speed.** The reaction is much faster than that of a similar molecule without the neighbor. The neighbor is always there, so it does not have to be met by chance.
3. **Scrambling.** The bridged ion can be opened at two carbons, so the nucleophile may end up on the *wrong* one.

## Who can help? | Honors
Everything with a lone pair, two or three bonds away: S, N, O^−, I, Br, a carboxylate or ester oxygen. Even a benzene ring or a double bond can do it. Sulfur is the champion. 2-Chloroethyl ethyl sulfide reacts with water about ten thousand times faster than the oxygen analog:

!draw CCSCCCl{lp 2:2} ->{fast} CC[S+]1CC1{lp 2:1} ->{H_2O} CCSCCO | 0:2>0:4 0:4-5>0:5

Mustard gas is the molecule with *two* such arms, {ClCH2CH2SCH2CH2Cl}. It alkylates DNA. Chemists replaced S by N and tamed the reactivity, and the first drug against cancer was born: the nitrogen mustards.

### Worked example: A chlorohydrin that keeps its shape
A 1,2-chlorohydrin and aqueous NaOH give a 1,2-diol with *retention*. Why?

!draw C[C@H](O)[C@@H](C)Cl ->{NaOH} C[C@@H]1O[C@H]1C{Epoxide} ->{HO^−, H2O} C[C@H](O)[C@@H](C)O

The oxygen of the same molecule pushes out chloride: inversion, and an epoxide forms. Then {HO−} opens the epoxide from behind: a second inversion. If hydroxide had attacked directly, you would have seen one inversion.

## The pinacol rearrangement | Honors · Problem 11.50
Treat a 1,2-diol with acid. One OH leaves as water, and you expect an alkene. Instead a **ketone** appears, with a changed skeleton:

!draw CC(C)(O)C(C)(C)[OH2+]{lp 3:2} ->{− H2O} CC(C)(O)[C+](C)C{3° cation; lp 3:2}
!draw CC(C)(O)[C+](C)C{lp 3:2} ->{CH_3 shift} CC(=[OH+])C(C)(C)C{lp 2:1} ->{− H^+} CC(=O)C(C)(C)C{Pinacolone}

Why should a tertiary cation, a good one, want to rearrange? Look at the carbon next door. It carries an OH. When the methyl group moves over, the positive charge arrives at this carbon, and the lone pair of oxygen fills the gap at once. The new cation has a complete octet on every atom. This is worth far more than "tertiary". The loss of a proton then gives a C=O, a very strong double bond.

**What moves, and who leaves?**

- The OH that leaves is the one that makes the *better cation*.
- The group that moves is the one that carries positive charge best: H and aryl before alkyl, roughly aryl ≈ H > *tert*-alkyl > *sec*-alkyl > primary > methyl.
- It moves on the side *opposite* to the leaving group.

### Worked example: A ring that grows
!draw OC1(CCCC1)C(C)(C)O ->{H2SO4} CC1(C)CCCCC1=O
Both carbons are tertiary. Water leaves from the side chain. Now a ring bond next to the C–OH moves over. The five-membered ring becomes a **six-membered** one and loses its strain.

## The semipinacol idea | Honors
You can force the direction. Make only *one* of the two carbons able to lose a group, for example with a tosylate on the less crowded side, or with nitrous acid on an amino alcohol. Then the same shift runs under mild conditions, and you decide which skeleton comes out. Ring expansions in the synthesis of complex natural products often use this trick.

## Common confusions | Why each one is tempting
- **Seeing retention and writing "front-side attack".** It does not happen in S_N2. Look for two inversions.
- **Forgetting that the neighbor must reach the back.** Leaving group and helper must be *anti*. A *cis* pair on a rigid ring cannot do it.
- **Stopping the pinacol reaction at the tertiary cation.** The oxygen next door makes a better one.
- **Moving the wrong group.** First decide which OH leaves. The migrating group sits on the *other* carbon.

## [copy] In your notebook
### Neighboring group (wide)
!draw CCSCCCl{lp 2:2} -> CC[S+]1CC1{lp 2:1} + [Cl-] | 0:2>0:4 0:4-5>0:5
Signs :: Retention, high speed, scrambling
Rule :: Two inversions = retention
Helpers :: S, N, O^−, I, Br, carboxylate, aryl
### Pinacol (wide)
!draw CC(C)(O)[C+](C)C{lp 3:2} ->{shift} CC(=[OH+])C(C)(C)C{Octets complete} ->{− H^+} CC(=O)C(C)(C)C
Driving force :: C=O and full octets
Who moves :: Aryl, H > 3° > 2° > 1° > {CH3}

## [practice] Check yourself | Try first, then open the answer
? *trans*-2-Bromocyclohexanol and *cis*-2-bromocyclohexanol are treated with HBr. Only one of them reacts with neighboring group participation. Which one, and what is the product? | Honors
: The ***trans*** isomer: in its diaxial chair Br and the protonated OH are anti. The product is ***trans*-1,2-dibromocyclohexane** (racemic), with retention. The *cis* isomer has no anti arrangement and reacts slowly by other paths.
? Draw the product of 1,1-diphenyl-1,2-ethanediol with acid. | Honors
: Water leaves from C1, because that cation is stabilized by two rings. An H of C2 moves over, and the OH on C2 makes the C=O: **diphenylacetaldehyde**.
!draw OCC(O)(c1ccccc1)c1ccccc1 ->{H_2SO_4} O=CC(c1ccccc1)c1ccccc1
? {CH3CHClCH2SCH2CH3} and {CH3CH(SCH2CH3)CH2Cl} are two different compounds. Warm water turns both into the *same* mixture of two alcohols. Explain. | Honors
: In both molecules sulfur pushes out chloride and closes a three-membered ring. It is the same **episulfonium ion** in both cases. Water can open it at either carbon, so both alcohols form, in the same ratio.
!draw CC(Cl)CSCC -> CC[S+]1CC1C{The same ion} + [Cl-]
!draw CC(CCl)SCC -> CC[S+]1CC1C{The same ion} + [Cl-]
? 1-(1-Hydroxycyclobutyl)ethanol and acid give 2-methylcyclopentanone. Draw the shift, and explain why the four-membered ring helps. | Honors
: The secondary OH leaves, and a bond of the four-membered ring moves to the cation. The oxygen on the ring carbon takes over the charge. The ring grows from four to five atoms and loses about 20 kcal/mol of strain, which makes even a secondary OH leave.
!draw CC(O)C1(O)CCC1 ->{H^+} CC1CCCC1=O
