# Lab 9: Your own benchmark | `lab09_benchmark.py` · about 25 minutes

## What is prepared for you | reference energies in a file
The file `lab09_reference.json` contains the structures of 20 small molecules and transition states and their reference energies. They were made with the program `lab09_reference.py`, which follows section 3. You do not have to run it (it takes about two hours), but read it once. These lines contain the whole idea:

<pre>    e = {}
    for basis in ("cc-pvtz", "cc-pvqz", "aug-cc-pvtz", "aug-cc-pvqz"):
        mf = scf.HF(molecule(atoms, basis=basis, unpaired=unpaired)).density_fit().run()
        mp2 = mp.MP2(mf, frozen=core).run().e_corr if mf.mol.nelectron &gt; 1 else 0.0
        step = 0.0
        if basis[0] == "c" and mf.mol.nelectron &gt; 1:                # coupled cluster only without the diffuse functions
            c = cc.CCSD(mf, frozen=core).run()
            step = c.e_corr + (c.ccsd_t() if mf.mol.nelectron &gt; 2 else 0.0) - mp2
        e[basis] = mf.e_tot, mp2, step
    hf = e["aug-cc-pvqz"][0]
    correlation = limit(e["aug-cc-pvtz"][1], e["aug-cc-pvqz"][1])
    step = limit(e["cc-pvtz"][2], e["cc-pvqz"][2])</pre>

## The benchmark | a dictionary of reactions
Each reaction is a list of molecules with their numbers. A positive number means product, a negative one reactant:

<pre>TESTS = {
    "N2 + 3 H2 -&gt; 2 NH3": {"NH3": 2, "N2": -1, "H2": -3}, "CO + H2O -&gt; CO2 + H2": {"CO2": 1, "H2": 1, "CO": -1, "H2O": -1},
    "C2H2 + H2 -&gt; C2H4": {"C2H4": 1, "C2H2": -1, "H2": -1}, "C2H4 + H2 -&gt; C2H6": {"C2H6": 1, "C2H4": -1, "H2": -1},
    "F2 + H2 -&gt; 2 HF": {"HF": 2, "F2": -1, "H2": -1}, "H2O + H -&gt; OH + H2": {"OH": 1, "H2": 1, "H2O": -1, "H": -1},
    "HCN -&gt; HNC": {"HNC": 1, "HCN": -1}, "2 H2O -&gt; (H2O)2": {"(H2O)2": 1, "H2O": -2},
    "barrier HCN -&gt; HNC": {"TS HCN-HNC": 1, "HCN": -1}, "barrier H + H2": {"TS H+H2": 1, "H": -1, "H2": -1}, "barrier OH + CH4": {"TS OH+CH4": 1, "OH": -1, "CH4": -1}}</pre>

The rest is a loop over the methods, a sum, and a table.

<pre>errors in kcal/mol         reference         HF    PBE-D4 r2SCAN-D4  B3LYP-D4   PBE0-D4 BHandHLYP   wB97M-V
  N2 + 3 H2 -&gt; 2 NH3         -40.0        5.4      -6.9      -6.0      -2.1     -11.7      -6.9      -3.6
  CO + H2O -&gt; CO2 + H2        -6.3        5.9     -11.4     -10.8      -5.8      -7.3      -0.9      -0.2
  C2H2 + H2 -&gt; C2H4          -49.3       -1.7      -3.5      -3.5      -1.5      -6.3      -4.2      -1.8
  C2H4 + H2 -&gt; C2H6          -39.5        0.4      -1.6      -2.3       0.7      -4.7      -2.1      -1.4
  F2 + H2 -&gt; 2 HF           -136.5       -8.2       9.1       6.0       4.9       2.1      -2.5       2.7
  H2O + H -&gt; OH + H2          16.3      -12.5       3.5      -2.4      -3.7       0.8      -7.0      -0.4
  HCN -&gt; HNC                  14.8       -4.7       0.0      -0.4      -0.9      -1.1      -2.3      -2.5
  2 H2O -&gt; (H2O)2             -5.0        1.7      -0.4      -0.3      -0.1      -0.3       0.1       0.0
  barrier HCN -&gt; HNC          47.7        0.1      -2.2      -1.5      -0.3      -1.3       0.3      -3.4
  barrier H + H2               9.6        8.0      -6.2      -7.1      -5.8      -4.2      -3.1      -0.9
  barrier OH + CH4             6.2       18.2     -11.5      -6.8      -4.6      -4.4       3.3      -1.2
<!-- -->
  mean absolute error                      6.1       5.1       4.3       2.8       4.0       3.0       1.6
  mean error, barriers                     8.8      -6.6      -5.1      -3.6      -3.3       0.2      -1.8
  largest error                           18.2     -11.5     -10.8      -5.8     -11.7      -7.0      -3.6</pre>

Compare the two lines at the bottom with the table above them.

1. **Barriers.** The mean error shrinks as the share of exact exchange grows: −6.6 (PBE), −5.1 (r2SCAN), −3.6 (B3LYP, 20%), −3.3 (PBE0, 25%), +0.2 (BHandHLYP, 50%). Hartree–Fock overshoots with +8.8.
2. **The largest error.** Every method except ωB97M-V is wrong by more than 5 kcal/mol for at least one reaction, although the averages lie between 3 and 6. An average tells little about a single case.

### 讲解: 怎么读这张误差表
每个数字是“泛函 − 参考值”。先**竖着看**：每个泛函的系统性毛病，例如哪些列的势垒全是负的。再**横着看**：哪些反应对所有泛函都难。

第一行是合成氨：Hartree–Fock 错 5.4，PBE0 竟然错了 11.7。原因是 PBE0 把 H–H 键算弱了约 5 kcal/mol，而这个反应要用掉三个 {H2}，误差乘以 3。**误差属于某一种键，反应里有几根这样的键，就乘以几。**

## Things to try | change one thing, predict first
1. Add `("PBE", "pbe", None)` to the methods. For which reaction does the dispersion correction matter most? Look at the water dimer.
2. Change the basis set to `def2-svp`. Which reactions become much worse? Think of the anion-like and hydrogen-bonded ones.
3. Add a reaction of your own from the 20 species, for example the methanation {CO} + 3 {H2} -> {CH4} + {H2O}. First guess which functional will do best.
4. Calculate the mean error and the standard deviation for each method, and rank the methods as in section 4.

## [copy] In your notebook | the record of this lab
### Mean absolute errors (kcal/mol, 11 reactions)
Hartree–Fock, PBE-D4, r2SCAN-D4 :: 6.1, 5.1, 4.3
PBE0-D4, BHandHLYP, B3LYP-D4 :: 4.0, 3.0, 2.8
ωB97M-V :: 1.6
### What I learned
barriers :: too low without exact exchange, too high with Hartree–Fock
best :: ωB97M-V, as in the large tests

## [practice] Check yourself | questions about your own numbers
? Hartree–Fock is wrong by −12.5 kcal/mol for {H2O} + H -> OH + {H2}. An O–H bond breaks and an H–H bond forms. Explain the sign.
: Hartree–Fock misses the correlation energy of every electron pair. In an O–H bond, with lone pairs next to it, this is more than in {H2}. So it makes the bond that breaks too weak by a larger amount than the bond that forms, and the reaction looks too favorable.
? ωB97M-V was fitted to a large set of data that contains reactions like these. Is the comparison fair?
: It shows that the functional works inside the region for which it was made. For a really different kind of chemistry you must test again. PBE and r2SCAN, which were not fitted, give a more honest picture of what to expect elsewhere.
? For the water dimer all functionals are right to 0.4 kcal/mol. Does this mean that DFT is better for weak interactions?
: No. The absolute errors are small because the energy is small, only 5 kcal/mol. Relative to the size, 0.4 is 8%, not better than for the other reactions.
