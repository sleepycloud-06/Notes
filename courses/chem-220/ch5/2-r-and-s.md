# Naming the two hands: R and S | Solomons 5.7 · A recipe that never fails

## The recipe | Solomons 5.7
We need labels, so that "the left one" means the same thing to everybody. The Cahn–Ingold–Prelog system gives each chiral center the letter **R** or **S** in three moves.

1. **Rank the four groups** from 1 (highest) to 4 (lowest) by the rules below.
2. **Look from the side opposite to group 4,** so that group 4 points away from you, like the steering column behind a steering wheel.
3. **Go from 1 to 2 to 3.** Clockwise is **R** (Latin *rectus*, right). Counterclockwise is **S** (*sinister*, left).

## Ranking the groups | Solomons 5.7
**Rule 1. Compare the atoms attached directly to the center.** The higher atomic number wins: I > Br > Cl > S > F > O > N > C > H.

**Rule 2. If two are the same, go one step outward.** Write down the three atoms attached to each of the tied atoms, highest first, and compare the lists one by one. The *first difference* decides.

| Group | Atoms on the first carbon | Rank |
|---|---|---|
| {–CH2Cl} | Cl, H, H | 1: Cl beats everything below |
| {–CH2OH} | O, H, H | 2 |
| {–C(CH3)3} | C, C, C | 3 |
| {–CH(CH3)2} | C, C, H | 4 |
| {–CH2CH3} | C, H, H | 5 |
| {–CH3} | H, H, H | 6 |

The size of a group does not matter at all. {–CH2Cl} outranks {–C(CH3)3} because in the first comparison Cl is higher than C, and there the contest ends.

**Rule 3. A double bond counts as two single bonds** to the same kind of atom, and a triple bond as three. So {–CHO} counts as (O, O, H), –CN as (N, N, N) and {–CH=CH2} as (C, C, H).

### Worked example: Alanine, with group 4 in the back
!draw C[C@H](N)C(=O)O{tag 1:?}
**Rank.** N is highest (1). Then two carbons are tied: {CO2H} is (O, O, O) and {CH3} is (H, H, H), so {CO2H} is 2 and {CH3} is 3. H is 4.

**Look.** The {NH2} is on a wedge, so the hidden H points away from us. That is what we want.

**Turn.** N (bottom) -> {CO2H} (upper right) -> {CH3} (upper left). That runs counterclockwise: **S**.

### Worked example: 2-Butanol, with H pointing at you
!draw CC[C@](C)([H])O{show 2}
**Rank.** OH 1, {CH2CH3} (C, H, H) 2, {CH3} (H, H, H) 3, H 4.

**Look.** H is on the wedge and points toward us, so we are on the wrong side. Do not try to walk around the molecule in your head. Read the direction as it is drawn and *reverse* the answer.

**Turn.** OH (top right) -> ethyl (left) -> methyl (right) is counterclockwise, which would be S. Reversed: **R**.

## When group 4 lies in the plane | A trick
If H is on a plain line, neither of these works directly. Then swap H with whatever sits on the hash. Read the direction in this new drawing, and reverse the answer, because one swap always turns a center into its mirror image.

## Common confusions | Why each one is tempting
- **Ranking by size.** Compare atom by atom, and stop at the first difference.
- **Forgetting to reverse when H is on a wedge.** It is the most common slip of all. Look at H first.
- **"R means it turns light to the right."** R and S are about a drawing. What the compound does to light must be measured, as the next section explains.

## [copy] In your notebook | Drawings first, then the why
### R or S
!draw C[C@H](N)C(=O)O{S; tag 1:S}
1. Rank by atomic number; tie: go outward to the first difference.
2. Group 4 in the back.
3. 1 -> 2 -> 3: clockwise R, counterclockwise S.
H on a wedge :: Read it, then reverse
H in the plane :: Swap it with the hashed group, read, reverse
### Ranking
Atoms :: I > Br > Cl > S > F > O > N > C > H
Double bond :: Counts twice: CHO is (O, O, H)

## [practice] Check yourself | Try first, then open the answer
? Rank these groups: –CHO, {–CH2OH}, {–CH3}, –OH.
: –OH (O) comes first. The other three are carbons: CHO is (O, O, H), {CH2OH} is (O, H, H) and {CH3} is (H, H, H). So OH > CHO > {CH2OH} > {CH3}.
? R or S?
!draw C[C@@H](O)C=C{flip x}
: Ranks: OH 1, {CH=CH2} (C, C, H) 2, {CH3} 3, H 4. The OH is on a hash, so H is on a wedge, toward us. OH (top) -> vinyl (left) -> {CH3} (right) is counterclockwise. H is in front, so reverse: **R**.
? R or S? This is the amino acid serine.
!draw OC[C@H](N)C(=O)O{Serine}
: N is 1. {CO2H} (O, O, O) is 2, {CH2OH} (O, H, H) is 3 and H is 4. Follow the recipe with the drawing in front of you: the answer is **S**. Nearly all natural amino acids are S.
? A molecule is changed from {–CH3} to {–CH2Br} at one arm of an R center, and nothing moves. Can the label change to S?
: Yes. {CH2Br} ranks above groups that {CH3} ranked below, so the order 1, 2, 3 changes, and the direction may turn around. The label can change although the arrangement in space did not. That is why you always assign it from scratch.
