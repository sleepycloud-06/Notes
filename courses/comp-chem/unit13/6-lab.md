# Lab 13: Silicon | `lab13_silicon.py` · about 10 minutes, environment “solids”

## Build it in one line | two atoms are enough
<pre>def silicon(a=5.43, cutoff=350, k=6, xc="PBE"):
    si = bulk("Si", "diamond", a=a)                       # two atoms in the primitive cell
    si.calc = GPAW(mode=PW(cutoff), xc=functional(xc), kpts={"size": (k, k, k), "gamma": True}, txt=None, convergence={"density": 1e-5})
    return si</pre>

The function contains the three settings of section 2: the mode with its cutoff, the functional, and the k-points. Everything after it only calls this function with other numbers.

### 讲解: 用 GPAW 算一个晶体
`bulk("Si", "diamond", a=a)` 给出 2 个原子的原胞；`PW(cutoff)` 是平面波截断能；`kpts` 是 k 点网格。之后的一切（收敛测试、晶格常数、能带）都只是换参数反复调用这一个函数。

记得先 `conda activate solids`，这个实验不在 `cc` 环境里。

## What you should see | four small studies
<pre>1. k-points (cutoff 350 eV)          energy per atom relative to the last line, meV
   1 x 1 x 1      8519.5
   2 x 2 x 2      1282.4
   3 x 3 x 3       308.8
   4 x 4 x 4        92.7
   6 x 6 x 6        10.1
   8 x 8 x 8         0.0
2. cutoff (6 x 6 x 6 k-points)
   150 eV           15.8
   200 eV            5.3
   250 eV            2.2
   300 eV            1.0
   400 eV            0.3
   500 eV            0.0
3. lattice constant and stiffness      measured (without zero-point effects): 5.421 A, 99 GPa
   LDA     5.408 A   97 GPa
   PBE     5.477 A   89 GPa
   PBEsol  5.442 A   94 GPa
   r2SCAN  5.451 A   97 GPa
4. bands along L - Gamma - X (PBE)      measured gap: 1.17 eV
   top of the filled bands at Gamma: True
   smallest gap 0.61 eV, from Gamma to 0.85 of the way to X (indirect)
   smallest gap for light at Gamma 2.55 eV (direct)</pre>

1. **k-points.** The error falls by a factor of 3 to 9 from line to line. A mesh of 6 × 6 × 6 is 10 meV per atom away from the limit.
2. **Cutoff.** From 300 eV on the energy changes by less than 1 meV. Notice that all errors are positive: a larger basis set can only lower the energy. For the k-points there is no such rule.
3. **Lattice constant.** PBE is 1% too long. A crystal that is too large is also too soft, 89 instead of 99 GPa.
4. **Bands.** The gap is indirect and has half of the measured size. Light alone needs 2.55 eV in this calculation (3.4 in reality).

The last part writes the band energies to `silicon_bands.txt`. Plot the eight columns, and you get the figure of section 4.

## The same with Quantum ESPRESSO | input, not run for these notes
Quantum ESPRESSO is a widely used free program for solids. A calculation needs an input file and a file with the pseudopotential:

<pre>&amp;control
  calculation = 'scf', prefix = 'si', pseudo_dir = './pseudo'
/
&amp;system
  ibrav = 2, celldm(1) = 10.26, nat = 2, ntyp = 1, ecutwfc = 40, ecutrho = 320
/
&amp;electrons
/
ATOMIC_SPECIES
Si 28.086 Si.pbe-n-rrkjus_psl.1.0.0.UPF
ATOMIC_POSITIONS crystal
Si 0.00 0.00 0.00
Si 0.25 0.25 0.25
K_POINTS automatic
6 6 6 0 0 0</pre>

Here `celldm(1)` is the lattice constant in bohr and `ecutwfc` the cutoff in rydberg (1 Ry = 13.6 eV, so 40 Ry = 544 eV).

## Things to try | change one thing, predict first
1. Replace silicon by diamond (`"C"`, 3.57 Å). Does it need a higher or a lower cutoff? How large is the gap?
2. Calculate aluminum (`bulk("Al", "fcc", a=4.04)`) with 4, 8, 12 and 16 k-points in each direction. Compare the convergence with that of silicon.
3. Calculate the bands with `xc="r2SCAN"`. Is the gap closer to the experiment than with PBE?

## [copy] In your notebook | the record of this lab
### Silicon with PBE
k-points :: 6 × 6 × 6: 10 meV per atom from the limit
cutoff :: 300 eV: 1 meV per atom from the limit
lattice constant :: LDA 5.408, PBE 5.477, PBEsol 5.442, r2SCAN 5.451 Å; measured 5.421
gap :: 0.61 eV, indirect; measured 1.17

## [practice] Check yourself | questions about your own numbers
? The energy converges quickly with the number of k-points. Would you use the same mesh for a cell of silicon with 64 atoms?
: No. The cell with 64 atoms is about four times as long in each direction as the primitive one, so 2 × 2 × 2 points are enough.
? Why does the program compare with a measured lattice constant “without zero-point effects”?
: The calculation gives the bottom of the valley for nuclei that stand still. Real atoms vibrate even at 0 K, and the crystal is a little larger because of it. The measured 5.431 Å was corrected to 5.421 to make the comparison fair.
? The calculated gap is only half of the measured one. Is the density of silicon wrong as well?
: No. The density, the lattice constant and the shape of the bands are good. The gap is a quantity for which the theory with a simple functional is not made (Unit 5).
