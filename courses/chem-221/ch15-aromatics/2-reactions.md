# Halogen, nitro, sulfonic acid | Solomons 15.3–15.5 · How to make the electrophile

## The five reactions | Solomons 15.1
The second half of the mechanism is always the same. The only new thing to learn for each reaction is **how the electrophile is made**.

!copy
| New group | Reagents | Electrophile |
|---|---|---|
| Br, Cl | {Br2}, {FeBr3}; {Cl2}, {AlCl3} or {FeCl3} | {X2} held by the Lewis acid |
| {NO2} | {HNO3}, {H2SO4} | {NO2^+}, nitronium |
| {SO3H} | {SO3}, {H2SO4} (fuming), reversible | {SO3} or {HSO3^+} |
| R | RX, {AlCl3}; alkene or alcohol + acid | {R^+} |
| RC=O | RCOCl, {AlCl3} (1 equiv. or more) | {RCO^+}, acylium |

## Bromine and chlorine | Solomons 15.3
{FeBr3} is a Lewis acid. It takes a lone pair of one bromine and so turns {Br2} into something close to {Br^+}:
!draw BrBr{lp 1:3} + Br[Fe](Br)Br -> Br[Br+][Fe-](Br)(Br)Br | 0:1>1:1
!draw C1=CC=CC=C1 + Br[Br+][Fe-](Br)(Br)Br -> [H]C1(Br)[CH+]C=CC=C1 + Br[Fe-](Br)(Br)Br | 0:2-3>1:0 1:0-1>1:1
!draw [H]C1(Br)[CH+]C=CC=C1{rot 180} + Br[Fe-](Br)(Br)Br{lp 0:3} -> BrC1=CC=CC=C1 + [H]Br + Br[Fe](Br)Br | 1:0>0:0 0:0-1>0:1-3
At the end {FeBr3} is back: it is a catalyst. Iron powder does as well, because it makes {FeBr3} with the bromine.

- **Fluorine** is too violent, **iodine** too lazy. For iodine add an oxidizing agent such as {HNO3} or {H2O2}, which makes something like {I^+}.
- Your thyroid gland does the same: an enzyme iodinates the ring of tyrosine to make thyroxine.

## Nitration | Solomons 15.4
Sulfuric acid is stronger than nitric acid. It protonates the OH, water leaves, and the **nitronium ion** remains, a linear cation:
!draw O[N+](=O)[O-]{lp 0:2} ->{H2SO4} [OH2+][N+](=O)[O-] ->{− H2O} O=[N+]=O{Nitronium} | 1:3>1:1-3 1:0-1>1:0
!draw C1=CC=CC=C1 + O=[N+]=O -> [H]C1([CH+]C=CC=C1)[N+](=O)[O-] ->{− H^+} O=[N+]([O-])C1=CC=CC=C1 | 0:2-3>1:1 1:1-2>1:2 2:0-1>2:1-2

**Why nitro groups are so useful:** they are strong acceptors, and tin or iron with HCl, or {H2} with a catalyst, turns {NO2} into {NH2}. This is the way to anilines (Chapter 20).
!draw O=[N+]([O-])c1ccccc1 ->{1. Fe, HCl / 2. HO^−} Nc1ccccc1

## Sulfonation: the reaction with a way back | Solomons 15.5
Fuming sulfuric acid contains {SO3}. Its sulfur is so poor in electrons that benzene attacks it (with or without a proton on it):
!draw C1=CC=CC=C1 + O=S(=O)=[OH+] -> [H]C1([CH+]C=CC=C1)S(=O)(=O)O ->{− H^+} O=S(=O)(O)C1=CC=CC=C1 | 0:2-3>1:1 1:1-3>1:3 2:0-1>2:1-2

Every step can go both ways:
- **{SO3}, concentrated acid:** the group goes *on*.
- **Hot *dilute* acid, steam:** the group comes *off*, because water takes up the {SO3}.

So {SO3H} is a perfect **blocking group**: put it on, do your reaction somewhere else, take it off (section 7).

### Worked example: Which electrophile is stronger?
{NO2^+} nitrates benzene in minutes at 50 °C. {Br2} without a Lewis acid does nothing. But *phenol* reacts with plain bromine water at once. The faster the ring, the weaker the electrophile may be. Keep this balance in mind: a strong ring with a strong electrophile gives you too much of everything.

## Common confusions | Why each one is tempting
- **{Br2} and light for the ring.** Light makes radicals, and they attack the *side chain* (section 6). The ring needs {FeBr3}.
- **{HNO3} attacks as {NO3^−}.** The electrophile is {NO2^+}.
- **Arrow from the ring to an O of {NO2^+}.** To N. One N=O pair moves to O.
- **Forgetting the charges of the nitro group.** N is +, one O is −.

## [copy] In your notebook
### How the electrophile is made (wide)
!draw BrBr + Br[Fe](Br)Br -> Br[Br+][Fe-](Br)(Br)Br
!draw O[N+](=O)[O-] ->{H2SO4 | − H2O} O=[N+]=O
!draw C1=CC=CC=C1 + O=[N+]=O -> [H]C1([CH+]C=CC=C1)[N+](=O)[O-] ->{− H^+} O=[N+]([O-])C1=CC=CC=C1 | 0:2-3>1:1 1:1-2>1:2 2:0-1>2:1-2
{NO2} to {NH2} :: Fe, HCl or {H2}, Pd
{SO3H} on :: {SO3}, {H2SO4}
{SO3H} off :: Dilute {H2SO4}, heat

## [practice] Check yourself | Try first, then open the answer
? Write the reagents for benzene to (a) chlorobenzene (b) nitrobenzene (c) benzenesulfonic acid (d) aniline (two steps) (e) iodobenzene.
: (a) {Cl2}, {FeCl3} or {AlCl3}. (b) {HNO3}, {H2SO4}. (c) {SO3}, {H2SO4}. (d) Nitration, then Fe, HCl, then {HO−}. (e) {I2}, {HNO3} (or {H2O2}, {H2SO4}).
? Why is nitric acid protonated by sulfuric acid, although it is an acid itself?
: Whether something is an acid or a base depends on the partner. {H2SO4} (p*K*_a −9) is much stronger than {HNO3} (−1.4), so {HNO3} must take the proton.
? Draw the mechanism for the chlorination of benzene with {Cl2} and {AlCl3}.
: Exactly as with bromine.
!draw ClCl{lp 1:3} + Cl[Al](Cl)Cl -> Cl[Cl+][Al-](Cl)(Cl)Cl | 0:1>1:1
!draw C1=CC=CC=C1 + Cl[Cl+][Al-](Cl)(Cl)Cl -> [H]C1(Cl)[CH+]C=CC=C1 ->{− H^+} ClC1=CC=CC=C1 | 0:2-3>1:0 1:0-1>1:1 2:0-1>2:1-3
? Deuterated benzene {C6D6} is warmed with ordinary dilute {H2SO4} for days. What happens, and what does it tell you about desulfonation?
: The D atoms are slowly replaced by H, because {H^+} is an electrophile for the ring. Desulfonation is the same: {H^+} adds to the carbon that carries {SO3H}, and {SO3} leaves instead of {H^+}.
