# Lab 6: Break DFT on purpose | `lab06_one_electron.py` and `lab06_dispersion.py` · about 5 minutes

## Why break it? | you learn a tool at its limits
You have read that approximate functionals spread electrons too much and miss dispersion. Now see it with your own numbers. The two systems were chosen because the right answer is known without any doubt: {H2+} has only one electron, so Hartree–Fock is exact, and the argon dimer has been measured precisely.

## One electron | the first program
The heart of the program is a loop over distances and functionals:

<pre>for R in (0.7, 0.8, 0.9, 1.0, 1.057, 1.15, 1.3, 1.5, 1.75, 2.0, 2.5, 3.0, 3.5, 4.0, 5.0, 6.0):
    mol = molecule(f"H 0 0 0; H 0 0 {R}", basis=basis, charge=1, unpaired=1)
    row = [(scf.UHF(mol).run().e_tot - exact_atom) * KCAL]
    row += [(dft_method(mol, f, None).run().e_tot - atom[f]) * KCAL for f in FUNCTIONALS]
    print(f"  {R:5.2f} " + "".join(f"{e:10.1f} " for e in row))</pre>

Notice that each functional is compared with **its own** hydrogen atom. This is the rule of Unit 1: a difference is only meaningful if both numbers come from the same method.

<pre>hydrogen atom: E(functional) - E(exact), kcal/mol
  lda,vwn      13.37
  pbe           0.01
  r2scan       -0.11
  b3lyp        -1.53
  pbe0         -0.83
  bhandhlyp     0.76
<!-- -->
H2+, energy relative to H + H+ (kcal/mol)
   R/A     exact     lda,vwn        pbe     r2scan      b3lyp       pbe0  bhandhlyp
   0.70      -35.6      -29.8      -35.2      -36.2      -35.2      -35.6      -35.4 
   0.80      -52.2      -48.6      -53.0      -53.5      -52.7      -53.0      -52.5 
   0.90      -60.5      -59.0      -62.6      -62.6      -62.0      -62.3      -61.5 
   1.00      -63.9      -64.3      -67.3      -66.8      -66.4      -66.6      -65.4 
   1.06      -64.3      -65.9      -68.5      -67.7      -67.5      -67.5      -66.2 
   1.15      -63.5      -66.8      -68.9      -67.7      -67.7      -67.6      -66.0 
   1.30      -59.6      -65.6      -67.3      -65.4      -65.6      -65.3      -63.2 
   1.50      -52.1      -61.6      -63.0      -60.2      -60.7      -60.1      -57.4 
   1.75      -42.0      -55.8      -57.1      -53.3      -54.1      -52.9      -49.3 
   2.00      -32.7      -50.5      -52.1      -47.4      -48.3      -46.6      -42.2 
   2.50      -18.3      -43.8      -46.2      -40.1      -40.8      -38.3      -32.1 
   3.00       -9.5      -41.5      -44.7      -37.8      -38.0      -34.9      -27.0 
   3.50       -4.7      -41.8      -45.5      -38.3      -37.7      -34.3      -25.1 
   4.00       -2.3      -43.1      -47.0      -39.8      -38.6      -35.0      -24.8 
   5.00       -0.5      -46.3      -50.3      -43.1      -41.0      -37.1      -25.8 
   6.00       -0.1      -48.1      -52.9      -45.4      -43.1      -38.9      -26.9 </pre>

Three observations:

1. The first table shows errors for a single atom. PBE is right to 0.01 kcal/mol, LDA is off by 13.
2. In the second table all functionals are good near 1 Å, and all fail beyond 2 Å.
3. The order at large distance follows the share of exact exchange: 0% (LDA, PBE, r2SCAN), 20% (B3LYP), 25% (PBE0), 50% (BHandHLYP).

### 讲解: 三个观察
一、PBE 的氢原子总能量几乎完美，但这不说明它没有自相互作用误差。二、平衡距离附近大家都好，拉开就都错：**错误藏在被拉长的键里**，也就是过渡态所在的地方。三、远处误差的大小按精确交换的比例排列，和第 3 节的理论一致。

## Two atoms that hardly touch | the second program
<pre>argon dimer, counterpoise-corrected interaction energy in kcal/mol (measured: -0.285 at 3.76 A)
  R/A         HF     b3lyp       pbe  b3lyp-d4   pbe0-d4
  3.30     1.410     1.041     0.619     0.435     0.323
  3.50     0.684     0.515     0.136    -0.007    -0.112
  3.60     0.474     0.373     0.015    -0.105    -0.212
  3.76     0.263     0.238    -0.087    -0.172    -0.282
  3.90     0.157     0.172    -0.120    -0.181    -0.291
  4.10     0.075     0.121    -0.125    -0.160    -0.265
  4.50     0.017     0.071    -0.085    -0.101    -0.178
  5.00     0.003     0.035    -0.038    -0.057    -0.094
  6.00     0.000     0.005    -0.005    -0.023    -0.026</pre>

The interaction energy was corrected with ghost atoms (Unit 4), because the numbers are tiny. Hartree–Fock and B3LYP repel at every distance. The correction D4 turns both hybrids into attractive curves. With PBE0-D4 the minimum is −0.29 kcal/mol near 3.9 Å; the measured one is −0.285 at 3.76 Å. B3LYP-D4 reaches only two thirds of it. A correction that was fitted to many molecules cannot be perfect for each of them.

## In ORCA | input, not run for these notes
<pre>! PBE0 D4 def2-TZVPP TightSCF
* xyz 0 1
Ar 0.0 0.0 0.0
Ar 0.0 0.0 3.76
*</pre>

The output lists the dispersion energy on a line of its own, `Dispersion correction`. For heavier systems, compare this line for the reactants and the product. The difference tells you how much of your reaction energy is dispersion.

## Things to try | change one thing, predict first
1. Add `"wb97m-v"` to the list of functionals in the first program. It has 100% exact exchange at long distance. Where will the curve end?
2. Calculate {He2+} at 1.08 Å (charge 1, one unpaired electron). It has a bond of three electrons with an energy of 57 kcal/mol. The pieces are now He and {He+}, so you need two reference energies. Hartree–Fock is not exact here. On which side is it wrong, and on which side are the functionals?
3. Replace argon by two methane molecules. How large is the dispersion energy per atom compared to argon?

## [copy] In your notebook | the record of this lab
### {H2+} at 5 Å (kcal/mol, exact −0.5)
PBE :: −50
PBE0 :: −37
BHandHLYP :: −26
### Argon dimer at 3.76 Å (measured −0.285)
B3LYP :: +0.24, repulsive
B3LYP-D4 :: −0.17
PBE0-D4 :: −0.28
### Lesson
stretched bonds :: self-interaction
far contacts :: dispersion

## [practice] Check yourself | questions about your own numbers
? In the table for {H2+} the distance of the minimum is 1.06 Å for the exact curve and about 1.13 Å for PBE. Which error causes this?
: The self-interaction error lowers the energy more and more as the bond gets longer. This tilts the curve and moves its minimum outward. For the same reason GGA bond lengths in normal molecules are slightly too long.
? How large is the dispersion energy in PBE0-D4 for argon at 6 Å? Compare it with the formula \(-C_6/R^6\).
: The total interaction is −0.026 kcal/mol, and at this distance it is almost only dispersion. The formula gives \(R=11.34\) bohr, \(R^6=2.13\times10^6\), so \(-64.3/2.13\times10^6=-3.0\times10^{-5}\) hartree = −0.019 kcal/mol. The rest comes from the next term, \(-C_8/R^8\), and from the tail of PBE0.
? Why is it important that the reference atom is calculated with the same functional?
: LDA has an error of 13 kcal/mol for the hydrogen atom itself. If you subtracted the exact energy of the atom, this error would be mixed into the bond energy. With its own atom you see only the error of the interaction.
