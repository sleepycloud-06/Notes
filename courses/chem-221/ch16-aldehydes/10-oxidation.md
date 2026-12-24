# Oxygen moves in: acids and the Baeyer–Villiger reaction | Solomons 16.11–16.12 · Which group moves, and how

## Aldehydes are easy to oxidize | Solomons 16.11
An aldehyde has an H on its C=O carbon. A ketone does not. This H is why aldehydes become acids with almost anything: {KMnO4}, {H2CrO4}, even {Ag2O} or the oxygen of the air.

!draw O=Cc1ccccc1 ->{1. Ag2O, HO^− / 2. H3O^+} O=C(O)c1ccccc1 + [Ag]

In water the true substrate is the *hydrate*, {RCH(OH)2}. It is an alcohol with an H on the same carbon, and it is oxidized like any other alcohol ([Chapter 12](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch12-carbonyls.html#s4)).

{Ag2O} is so mild that it leaves alcohols, alkenes and ketones alone. With ammonia (*Tollens' reagent*) the silver forms a mirror on the glass. This was the classic test that tells an aldehyde from a ketone.

An old bottle of an aldehyde always contains some acid. The air has done it, by a radical chain (Chapter 10).

## The Baeyer–Villiger oxidation | Solomons 16.12
A peroxy acid does something surprising to a *ketone*. It puts an oxygen atom **between** the C=O and one of its neighbors. The product is an **ester**:

!draw CC(=O)c1ccccc1 ->{mCPBA} CC(=O)Oc1ccccc1{Phenyl acetate}

With a ring you get a cyclic ester, a **lactone**, and the ring grows by one:

!draw O=C1CCCCC1 ->{mCPBA} O=C1CCCCCO1{Ring of six becomes ring of seven}

**The mechanism.** The peroxy acid is a nucleophile. It adds to the C=O (with a little help from acid) and gives a tetrahedral intermediate. In the second step three things happen at once: the OH pushes the C=O back, one group **moves from carbon to oxygen**, and the weak O–O bond breaks:

!draw CC(=[OH+])C(C)(C)C{lp 2:1} + OOC(=O)c1ccccc1{lp 0:2} -> CC(O)(OOC(=O)c1ccccc1)C(C)(C)C{Tetrahedral} | 1:0>0:1 0:1-2>0:2
!draw CC(O)(OOC(=O)c1ccccc1)C(C)(C)C{lp 2:2} -> CC(=[OH+])OC(C)(C)C{lp 2:1} ->{− H^+} CC(=O)OC(C)(C)C{Ester} | 0:2>0:1-2~-0.6 0:1-13>0:3~0.7 0:3-4>0:4~-0.6

(The acid leaves as a carboxylate and takes the proton at the end.)

## Who moves? | Solomons 16.12
Only one of the two groups moves. The order is called **migratory aptitude**:

!copy H > phenyl > 3° alkyl > 2° alkyl > 1° alkyl > {CH3}

- **H first:** an aldehyde gives an *acid*, not an ester.
- **{CH3} last:** a methyl ketone gives an *acetate*.
- In general the oxygen goes to the **more substituted** side.

**Why this order?** (*Honors*) While the group moves, it carries part of a positive charge. The groups that would make good cations move best. So a ring with a donor ({OCH3}) moves faster than phenyl, and one with an acceptor ({NO2}) more slowly. Many other books put tertiary alkyl *before* phenyl and secondary alkyl about level with it. The three are close, so use the order of your course.

One exception is worth knowing: a benzaldehyde with a strong donor in *para* or *ortho* position ({OH}, {OCH3}). Here the *ring* moves instead of H, and water then sets a **phenol** free (Dakin reaction).

### Worked example: 2-Methylcyclopentanone
Which lactone forms? Left of the C=O is CH({CH3}), a secondary carbon. Right of it is {CH2}, a primary one. The secondary one moves, and the oxygen goes in between:

!draw CC1CCCC1=O ->{mCPBA} CC1CCCC(=O)O1{Six-membered lactone}

Check the product: the carbon with {CH3} is now attached to the ring *oxygen*.

## The moving group must stand in line | Honors
The electrons of the moving bond push out the acid from behind. So this bond must be *anti* to the O–O bond, as in E2 and in the Beckmann rearrangement:

<svg xmlns="http://www.w3.org/2000/svg" width="440" height="172" viewBox="0 0 440 172" role="img" aria-label="Baeyer–Villiger migration: the group that moves lies in one plane with C–O–O, opposite to the breaking O–O bond" font-size="12.5" fill="var(--ink)"><path d="M49.4 85.7L96 60" fill="none" stroke="var(--move)" stroke-width="2.4"/><path d="M96 60L145.2 87.2" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M162.8 87.2L203.2 64.8" fill="none" stroke="var(--arrow)" stroke-width="2.4"/><path d="M221 65L246 80" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="35" y="99" text-anchor="middle" font-size="15" fill="var(--move)" font-weight="700">R</text><text x="154" y="97" text-anchor="middle" font-size="15" font-weight="700">O</text><text x="212" y="65" text-anchor="middle" font-size="15" font-weight="700">O</text><text x="250" y="88" font-size="13.5">COAr</text><path d="M96 60L87.1 31.1L80.5 34.1Z" fill="var(--ink)" stroke="var(--ink)" stroke-width="0.6" stroke-linejoin="round"/><text x="80" y="26" text-anchor="middle" font-size="13.5">OH</text><path d="M98.6 56.5L96.9 55.7M100.8 52.7L98.2 51.6M102.9 49L99.6 47.5M105 45.3L100.9 43.4M107.2 41.5L102.2 39.3M109.3 37.8L103.6 35.2M111.5 34.1L104.9 31.1" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><text x="112" y="26" text-anchor="middle" font-size="13.5">R′</text><path d="M66 82Q95.5 132.5 140.8 106" fill="none" stroke="var(--arrow)" stroke-width="2" stroke-linejoin="round"/><path d="M146 103L140.9 110.1L137.3 104Z" fill="var(--arrow)"/><path d="M181 70Q177 43.5 197.2 48.5" fill="none" stroke="var(--arrow)" stroke-width="2" stroke-linejoin="round"/><path d="M203 50L194.4 51.5L196.1 44.7Z" fill="var(--arrow)"/><text x="316" y="40" font-size="12.3">R, C, O and O lie</text><text x="316" y="56.5" font-size="12.3">in one plane, as a</text><text x="316" y="73" font-size="12.3">zigzag. <tspan font-weight="700">R stands</tspan></text><text x="316" y="89.5" font-size="12.3"><tspan font-weight="700">opposite to the O–O</tspan></text><text x="316" y="106" font-size="12.3"><tspan font-weight="700">bond</tspan>, so its electrons</text><text x="316" y="122.5" font-size="12.3">can push the acid out.</text><text x="130" y="150" text-anchor="middle" font-size="12.3" fill="var(--muted)">R keeps its three other bonds: retention</text></svg>

Two things follow.

**Retention.** The group never lets go completely. It slides from C to O with its three other bonds unchanged. So a stereocenter in it keeps its shape, and *cis* stays *cis*:

!draw CC(=O)[C@@H]1CCC[C@@H]1C ->{mCPBA} CC(=O)O[C@@H]1CCC[C@@H]1C

**In a stiff ring** the bond that happens to be in line moves, even if it is not the "best" one.

## C=O or C=C: whom does mCPBA take? | Honors
mCPBA also makes epoxides from alkenes (Chapter 11). If a molecule has both groups, the more electron-rich one wins. An ordinary, alkyl-substituted C=C is faster than an ordinary ketone. A ketone in a **ring of four** is faster than both, because the first step releases strain. A cyclobutanone gives its five-membered lactone at 0 °C, even with {H2O2} and a base, which leaves alkenes alone.

## A hydride from a carbon: the Cannizzaro reaction | Honors
What does concentrated NaOH do to benzaldehyde? There is no H on the neighboring carbon that it could take. So {HO−} adds to the C=O. The ion that forms is so rich in electrons that it can throw out a **hydride**, straight onto a second molecule of aldehyde:

!draw O=Cc1ccccc1{2 molecules} ->{NaOH (conc.)} [O-]C(=O)c1ccccc1 + OCc1ccccc1

One aldehyde is oxidized, the other reduced. It is the same trick as in your body: NADH also gives a hydride from carbon to a C=O. Only aldehydes *without* an H on the neighboring carbon do this (benzaldehydes, formaldehyde). All others have something faster to do in base (Chapter 19).

## Common confusions | Why each one is tempting
- **The oxygen goes to the less crowded side.** No, to the more substituted one.
- **An ester from an aldehyde.** H moves first, so you get an acid.
- **The ring stays the same size.** Count: one oxygen has joined it.
- **Inversion at the moving carbon.** That is S_N2. Here the group keeps its shape.
- **{Ag2O} oxidizes the alcohol, too.** It is too mild for that.

## [copy] In your notebook
### Baeyer–Villiger (wide)
!draw CC(O)(OOC(=O)c1ccccc1)C(C)(C)C{lp 2:2} -> CC(=[OH+])OC(C)(C)C + O=C([O-])c1ccccc1 | 0:2>0:1-2~-0.6 0:1-13>0:3~0.7 0:3-4>0:4~-0.6
### Who moves
!copy H > phenyl > 3° > 2° > 1° > {CH3}
### Remember
Ring ketone :: Lactone, ring + 1
Stereocenter :: Retention
Aldehyde + {Ag2O} :: Acid; ketones and alcohols stay
### Honors
{ArCHO}, conc. NaOH :: {ArCH2OH} + {ArCO2^−}

## [practice] Check yourself | Try first, then open the answer
? Give the product with mCPBA. (a) 3-methyl-2-butanone (b) cyclobutanone (c) 1-phenyl-1-propanone (d) 4-nitrobenzaldehyde
: (a) Isopropyl moves: isopropyl acetate. (b) The five-membered lactone. (c) **Phenyl** moves, not ethyl: phenyl propanoate. (d) H moves: 4-nitrobenzoic acid.
!draw CC(=O)OC(C)C // (a)
!draw O=C1CCCO1 // (b)
!draw CCC(=O)Oc1ccccc1 // (c)
!draw O=C(O)c1ccc([N+](=O)[O-])cc1 // (d)
? A compound has an aldehyde, a ketone, an OH group and a C=C. Which reagent changes only the aldehyde into an acid?
: **{Ag2O}** in base, then acid. {KMnO4} would attack all but the ketone, {H2CrO4} would oxidize the OH as well.
? Make *tert*-butyl acetate from 3,3-dimethyl-2-butanone. Why is this ester hard to make from *tert*-butyl bromide and acetate?
: mCPBA; the *tert*-butyl group moves. An S_N2 at a tertiary carbon is impossible, and acetate would only cause elimination.
? How do you turn cyclopentanone into 1,5-pentanediol in two steps?
: 1. mCPBA gives the six-membered lactone. 2. {LiAlH4}, then {H2O}, opens it and reduces the ester to an alcohol.
!draw O=C1CCCC1 ->{mCPBA} O=C1CCCCO1 ->{1. LiAlH4 / 2. H2O} OCCCCCO
? (*S*)-3-Methyl-2-pentanone reacts with mCPBA. Give the product with its configuration. Has the center moved in space? | Honors
: *sec*-Butyl acetate, with **retention**. The four neighbors have changed (O instead of C=O), so work out the letter again: O > ethyl > {CH3} > H, and before C=O > ethyl > {CH3} > H. The order stays the same, so the letter stays **S**.
!draw CC[C@H](C)C(C)=O ->{mCPBA} CC[C@H](C)OC(C)=O
? 4-Methoxybenzaldehyde and concentrated NaOH, with an excess of formaldehyde: only 4-methoxybenzyl alcohol forms from the aromatic aldehyde. Why? | Honors
: {HO−} adds much faster to formaldehyde, which has no groups and is not conjugated. So formaldehyde becomes the giver of hydride (it ends as formate), and the aromatic aldehyde takes it.
