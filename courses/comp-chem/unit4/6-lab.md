# Lab 4: Watch the basis set work | `lab04_convergence.py` and `lab04_bsse.py` · 2 and 10 minutes

## The first program | energy, dipole moment, electron affinity
It asks three questions about basis sets, with water and fluorine as test cases. Write down a guess for each before you run it.

1. How much energy does each step DZ, TZ, QZ bring, for Hartree–Fock and for the correlation energy?
2. In Lab 1 the dipole moment of water was 12% too large. Which functions repair it?
3. How well does each set hold the extra electron of {F-}?

<pre>water, cc-pVXZ      functions   HF energy      correlation    seconds
  X = 2  cc-pvdz        24     -76.02677     -0.21427       0.2
  X = 3  cc-pvtz        58     -76.05713     -0.27507       0.9
  X = 4  cc-pvqz       115     -76.06479     -0.29500       9.5
  correlation, limit from X = 3 and 4:       -0.30955
  missing with X = 2: HF 24 kcal/mol, correlation 60 kcal/mol
<!-- -->
PBE0 for water          functions   E (kcal/mol above the best)   dipole (D)     (measured: 1.855)
  sto-3g                      7            716.23               1.697
  def2-svp                   24             69.54               2.010
  def2-tzvp                  43              6.13               2.076
  def2-qzvp                 117              0.45               1.914
  def2-svpd                  39             57.38               1.899
  def2-tzvpd                 58              3.91               1.862
  def2-qzvpd                132              0.00               1.859
<!-- -->
PBE0 electron affinity of F (eV), measured 3.40
  def2-svp       1.25
  def2-tzvp      2.66
  def2-qzvp      3.00
  def2-svpd      3.36
  def2-tzvpd     3.25
  def2-qzvpd     3.24</pre>

**Question 1** is the figure of section 3. Look at the times too: CCSD(T) with QZ takes ten times longer than with TZ.

**Question 2:** with the quadruple-zeta set the dipole moment improves from 2.08 to 1.91 D. With diffuse functions the small set def2-SVPD already gives 1.90, and def2-TZVPD gives 1.86. The measured value is 1.855. The lone pairs of oxygen reach far out, and a set without wide functions pulls them in the wrong way.

**Question 3** is the most dramatic. With def2-SVP the electron affinity is only a third of the right value. A calculation of a reaction with fluoride in this set would be wrong by 50 kcal/mol.

### 讲解: 三个问题，一个答案
偶极矩、电子亲和能都取决于**外层稀薄的电子云**，所以加弥散函数立竿见影，单纯加大 ζ 数收效很慢。

F^− 的例子要记住：def2-SVP 下电子亲和能只有 1.25 eV，应为 3.2 到 3.4 eV，差 2 eV，约 50 kcal/mol。**用双 ζ 无弥散的基组算含 F^−、OH^− 的反应，结果没有意义。**

## The second program | the water dimer
<pre>water dimer, kcal/mol (best value: -5.0)
basis              PBE0-D4 raw   corrected        MP2 raw   corrected
def2-svp              -8.48       -5.68          -7.43       -4.26
def2-tzvp             -6.23       -5.66          -5.61       -4.76
def2-qzvp             -5.53       -5.29          -5.16       -4.75
def2-svpd             -5.79       -5.39          -5.72       -4.34
def2-tzvpd            -5.35       -5.27          -5.00       -4.52</pre>

Compare the columns for PBE0-D4 and MP2. For DFT the corrected value is right from the start. For MP2 it is not: with small sets it is too weak, because MP2 needs large sets for the correlation between the two molecules. This is the slow convergence of section 3 again.

The final PBE0-D4 value is −5.3 kcal/mol, and the best theoretical value is −5.0. The remaining 0.3 kcal/mol is the error of the functional. Now you may judge the functional, because the basis set no longer matters.

### 讲解: 先排除基组误差，再评价泛函
基组收敛以后，PBE0-D4 给出 −5.3，参考值 −5.0，剩下的 0.3 才是泛函自己的误差。

MP2 校正后在小基组里偏弱，因为分子间的相关作用收敛慢，这正是第 3 节的 1/X³ 规律在弱相互作用里的表现。

## In ORCA | the same jobs
The inputs are in the folder `orca`. For the dimer, ORCA marks a ghost atom with a colon after the symbol. So the first molecule with the functions of the second reads:

<pre>&#35; Lab 4: the first water molecule of the dimer, with the basis functions of the second one.
&#35; A colon after the symbol makes a ghost atom: functions, but no nucleus and no electrons.
! PBE0 D4 def2-SVP TightSCF
<!-- -->
* xyz 0 1
O    -1.551007  -0.114520   0.000000
H    -1.934259   0.762503   0.000000
H    -0.599677   0.040712   0.000000
O:    1.350625   0.111469   0.000000
H:    1.680398  -0.373741  -0.758561
H:    1.680398  -0.373741   0.758561
*</pre>

As before, these inputs follow the manual, but were not run for these notes.

## Things to try | change one thing, predict first
1. Add `"6-31g*"` to the list of the second program. How large is the borrowing error of this popular set?
2. Replace fluorine by chlorine, which is larger. Does it need diffuse functions more or less?
3. Extrapolate the electron affinity of fluorine with CCSD(T). You need `scf.UHF` for the atom and the formula of section 3.

## [copy] In your notebook | the record of this lab
### Water, PBE0
dipole, def2-TZVP :: 2.08 D
dipole, def2-TZVPD :: 1.86 D (measured 1.855)
### Fluorine, electron affinity
def2-SVP, def2-TZVP :: 1.25 and 2.66 eV
def2-TZVPD :: 3.25 eV (measured 3.40)
### Water dimer
PBE0-D4, limit :: −5.3 kcal/mol (best −5.0)
borrowing in def2-SVP :: 2.8 kcal/mol

## [practice] Check yourself | questions about your own numbers
? The table shows that def2-QZVPD has the lowest energy of water, and def2-TZVPD lies 3.9 kcal/mol higher. Is def2-TZVPD good enough for the dipole moment?
: Yes. The energy and the dipole moment ask for different things. The missing 3.9 kcal/mol sit mostly near the oxygen nucleus and cancel in any reaction. The dipole moment depends on the outer cloud and is converged to 0.003 D.
? Why does the electron affinity with def2-SVPD (3.36 eV) lie above the converged value (3.24)?
: The diffuse functions help the ion a lot. The atom has only a double-zeta valence shell and is described less well. So the energy of the atom is relatively too high, and the difference too large. An unbalanced set can miss in both directions.
? How would you design a test to find out whether def2-TZVP is large enough for a reaction you care about?
: Calculate the reaction energy at a fixed structure with def2-TZVP, with def2-TZVPD and with def2-QZVP. If the three agree within a few tenths of a kcal/mol, TZVP is enough. If the first differs from the second, you need diffuse functions. If the first two agree and the third differs, you need more zeta. If the molecules are large, do the test on a smaller model of the reaction.
