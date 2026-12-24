# Other rings, same logic | Honors · Naphthalene, pyrrole, pyridine, indole

## Naphthalene: C1 is faster, C2 is more stable | Honors
Naphthalene reacts faster than benzene, and at **C1**. Draw the arenium ions and count the structures *that keep a full benzene ring*:
!draw [H]C1(Br)[CH+]C=Cc2ccccc12{Attack at C1} <-> [H]C1(Br)C=C[CH+]c2ccccc12{Two forms keep the sextet} // C1
!draw [H]C1(Br)[CH+]c2ccccc2C=C1{Attack at C2: only one form keeps it} // C2

**Sulfonation** shows both kinds of control:
!draw c1ccc2ccccc2c1 ->{H2SO4, 80 °C} O=S(=O)(O)c1cccc2ccccc12{C1: faster}
!draw c1ccc2ccccc2c1 ->{H2SO4, 160 °C} O=S(=O)(O)c1ccc2ccccc2c1{C2: more stable}
At C1 the large {SO3H} group bumps into the H on C8. At 160 °C the reaction runs back and forth, and the product with more room collects at C2. It is the same story as 1,2- and 1,4-addition in [Chapter 13](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch13-conjugation.html#s6).

**With a group on the ring:** a donor makes its *own* ring richer. The new group goes to the same ring, *ortho* or *para*, preferably to an α place (C1, C4). An acceptor sends it to the *other* ring, to C5 or C8.

## Rich rings: pyrrole, furan, thiophene | Honors
Six electrons over *five* atoms: more than one for each carbon. These rings react far faster than benzene, some like phenol:

!copy Pyrrole > furan > thiophene > benzene

They react at **C2**, next to the heteroatom. The cation from attack at C2 has three good forms, from C3 only two:
!draw [H]C1([E])C=C[CH+]N1 <-> [H]C1([E])[CH+]C=CN1 <-> [H]C1([E])C=CC=[NH+]1{Attack at C2: three forms, one with octets}

!draw [H]C1([E])[CH+]NC=C1 <-> [H]C1([E])C=[NH+]C=C1{Attack at C3: two forms}

- Use *mild* reagents. Strong acid destroys pyrrole and furan. For nitration use acetyl nitrate, for a CHO group the Vilsmeier reaction (DMF, {POCl3}).
- **Indole** reacts at **C3**, not C2: only then does the benzene ring keep its sextet. This is the position where tryptophan carries its chain.

!draw c1cc[nH]c1 ->{1. DMF, POCl3 / 2. HO^−} O=Cc1ccc[nH]1
!draw c1ccc2[nH]ccc2c1 ->{1. DMF, POCl3 / 2. HO^−} O=Cc1c[nH]c2ccccc12

## A poor ring: pyridine | Honors
Nitrogen pulls, and in acid it even carries a proton: a plus on the ring from the start. Pyridine reacts *a million times more slowly* than benzene, only under brutal conditions, and at **C3**, where the plus never lands on N. Friedel–Crafts does not work at all.

The way out is the ***N*-oxide**. Its oxygen pushes electrons back, and C4 becomes reactive. At the end the oxygen is taken off with {PCl3}:
!draw c1ccncc1 ->{H2O2, CH3CO2H} [O-][n+]1ccccc1{N-Oxide} ->{HNO3, H2SO4} [O-][n+]1ccc([N+](=O)[O-])cc1
!draw [O-][n+]1ccc([N+](=O)[O-])cc1 ->{PCl3} O=[N+]([O-])c1ccncc1

With *nucleophiles* pyridine is quick at C2 and C4 (section 8). So **rich rings like electrophiles, poor rings like nucleophiles.** Between the two you can put a group anywhere.

### Worked example: Predict four positions
(a) 1-Methoxynaphthalene + {Br2}: same ring, *para*: C4. (b) 1-Nitronaphthalene + {HNO3}: the other ring: C5 and C8. (c) 2-Methylfuran + acetyl nitrate: the free place next to O: C5. (d) 3-Methylpyridine + {HNO3}: hardly anything. Use the *N*-oxide.

## Joining rings with palladium | Honors · A preview
Friedel–Crafts cannot join two aryl rings, because aryl cations do not form. Palladium does it: an aryl *boronic acid*, an aryl halide, a base and a few percent of Pd(0). This is the **Suzuki reaction** (Nobel Prize 2010), and it is the most used C–C bond formation in the drug industry. Solomons treats it in Chapter 21.
!draw OB(O)c1ccccc1 + Brc1ccncc1 ->{Pd(0), Na2CO3} c1ccc(-c2ccncc2)cc1

## Common confusions | Why each one is tempting
- **Naphthalene reacts at C2 because there is more room.** Only if the reaction is reversible.
- **Pyrrole is attacked at N.** The N pair is part of the sextet. Carbon 2 reacts.
- **Pyridine is like benzene.** For electrophiles it is like nitrobenzene.
- **Indole like pyrrole at C2.** C3.

## [copy] In your notebook
### Naphthalene (wide)
!draw c1ccc2ccccc2c1 ->{80 °C: SO3H to C1} O=S(=O)(O)c1cccc2ccccc12
C1 :: Kinetic
C2 :: Thermodynamic ({SO3H}, 160 °C)
Donor :: Same ring
Acceptor :: Other ring
### Heterocycles
Speed :: Pyrrole > furan > thiophene > benzene >> pyridine
Places :: Pyrrole, furan, thiophene C2; indole C3; pyridine C3
Pyridine :: *N*-Oxide for C4; nucleophiles at C2, C4

## [practice] Check yourself | Try first, then open the answer
? Give the main product: (a) naphthalene + {Br2} (b) thiophene + acetyl chloride, {SnCl4} (c) indole + {Br2} in the cold (d) 2-methoxynaphthalene + acetyl chloride, {AlCl3} (small amounts of both possible places).
: (a) 1-Bromonaphthalene. (b) 2-Acetylthiophene. (c) 3-Bromoindole. (d) In the same ring, *ortho* to {OCH3} at C1.
!draw Brc1cccc2ccccc12 // (a)
!draw CC(=O)c1cccs1 // (b)
!draw Brc1c[nH]c2ccccc12 // (c)
!draw COc1ccc2ccccc2c1C(C)=O // (d)
? Why does the arenium ion of pyridine for attack at C4 have a very bad resonance form, and that for C3 none?
: From C4 (and C2) the plus reaches the *nitrogen* in one form, N with only six electrons. From C3 it stays on carbons.
? Naphthalene-1-sulfonic acid is heated in {H2SO4} to 160 °C. What happens? Draw an energy diagram in words.
: It loses {SO3}, and the ring is sulfonated again, until most of it is the 2-isomer. The hill to C1 is lower, the valley of C2 is deeper.
? How would you make 4-aminopyridine from pyridine?
: *N*-Oxide, nitration at C4, then {H2} with a catalyst (or Fe, HCl), which removes the oxygen on N as well. Or 4-chloropyridine and ammonia, SNAr.
