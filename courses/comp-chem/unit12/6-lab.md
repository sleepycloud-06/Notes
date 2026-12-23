# Lab 12: Metals put DFT to the test | `lab12_spin_states.py` and `lab12_carbonyls.py` · about 30 and 25 minutes

## Program 1: low spin or high spin? | \([\mathrm{Fe(NH_3)_6}]^{2+}\)
The program builds the complex with six equal Fe–N distances. It calculates each spin state at three distances around the bottom of its valley and puts a parabola through them. The SCF of an iron complex needs help, and you can see the tools of Unit 9 at work:

<pre>def energy(d, unpaired, functional, dispersion, density):
    mol = molecule(complex_(d), basis=BASIS, charge=2, unpaired=unpaired)
    mf = dft_method(mol, functional, dispersion, grid=3).to_uks().density_fit()
    &#35; First push the empty orbitals up, or the 3d electrons jump back and forth.
    &#35; Then finish without the push. 1e-5 hartree is 0.006 kcal/mol. The sixth 3d
    &#35; electron never settles better, since three orbitals are equally good for it.
    for shift, limit in ((0.2, 1e-3), (0.0, 1e-5)):
        mf.level_shift, mf.conv_tol = shift, limit
        mf.kernel(dm0=density)
        density = mf.make_rdm1()
    return (mf.e_tot if mf.converged else np.nan), density</pre>

First the empty orbitals are pushed up by 0.2 hartree (level shift), until the energy hardly changes. Then the loop finishes without the push. And each calculation starts from the density of a similar one: PBE helps the other functionals, and each distance helps the next. So the loop stays in the same electronic state.

<pre>            exact exchange   Fe-N low spin   Fe-N high spin   E(high) - E(low)
PBE-D4              0 %           2.08 A           2.29 A           -2.2 kcal/mol
TPSSh-D4           10 %           2.09 A           2.29 A           -7.5 kcal/mol
B3LYP-D4           20 %           2.11 A           2.29 A          -12.6 kcal/mol
PBE0-D4            25 %           2.09 A           2.29 A          -21.7 kcal/mol
<!-- -->
energies in kcal/mol, relative to the bottom of the high-spin valley
Fe-N (A)     low spin:   1.95   2.05   2.15     high spin:   2.15   2.25   2.35
PBE-D4                   12.9    2.7    5.5                   9.3    0.7    1.8
TPSSh-D4                 20.9    8.5   10.1                   9.3    0.7    2.0
B3LYP-D4                 30.8   15.0   13.9                  10.7    1.0    1.6
PBE0-D4                  36.0   23.0   24.0                   9.2    0.6    2.1</pre>

1. **Distances.** The high-spin complex is larger by 0.2 Å in every line. The functional does not matter.
2. **Energies.** Go down the last column of the first table: from −2 to −22 kcal/mol, in the order of the exact exchange.
3. **One structure is not enough.** Look at PBE in the lower table. At 2.15 Å the low-spin state is lower, 5.5 against 9.3. But when each state may choose its own distance, high spin wins. If you calculate both states at the same structure, you can get the wrong ground state.

### 讲解: 看三件事
一、**键长**：低自旋和高自旋的最佳 Fe–N 距离差约 0.2 Å，所有泛函都一致，结构很可靠。

二、**能量差**：随精确交换比例单调变化，PBE 和 PBE0 差了将近 20 kcal/mol。所以铁配合物的自旋态能量必须用实验或已知化合物校准。

三、**各用各的结构**：在 2.15 Å 处 PBE 认为低自旋更稳定，但两个态各自优化之后，高自旋反而更低。

实验事实：六氨合铁(II) 是高自旋。

## Program 2: a reporter for electrons | CO vibrations of three complexes
The complete Hessian of \(\mathrm{M(CO)_6}\) has 39 rows and takes hours. Symmetry makes it small. In the vibrations that absorb infrared light, atoms of the same kind move together along one axis. There are only five such groups: the metal, C and O on the axis, C and O beside it. So the program moves one group after the other a little, reads the forces, and solves a matrix of 5 × 5:

<pre>def infrared_vibrations(mol):
    """Move one group of atoms along z, read the forces on all groups, and solve the
    small matrix. Returns five wavenumbers. The smallest must be 0: it is the motion
    of the whole molecule."""
    x = mol.atom_coords()
    symbol = np.array([mol.atom_symbol(i) for i in range(mol.natm)])
    metal, C, O = np.arange(mol.natm) == 0, symbol == "C", symbol == "O"
    axis = np.abs(x[:, 2]) &gt; 1                 # two CO lie on the z axis, four beside it
    groups = [metal, C &amp; axis, O &amp; axis, C &amp; ~axis, O &amp; ~axis]
    springs = np.zeros((5, 5))
    for i, group in enumerate(groups):
        moved = x.copy()
        moved[group, 2] += STEP
        mf = method(mol.set_geom_(moved, unit="Bohr", inplace=False)).run()
        slope = mf.nuc_grad_method().kernel()
        springs[i] = [slope[g, 2].sum() / STEP for g in groups]
    masses = mol.atom_mass_list(isotope_avg=True) * 1822.888       # in electron masses
    mass = np.array([masses[g].sum() for g in groups])
    w2 = np.linalg.eigvalsh((springs + springs.T) / 2 / np.sqrt(np.outer(mass, mass)))
    return np.sign(w2) * np.sqrt(np.abs(w2)) * CM</pre>

<pre>free CO: 2159 cm-1, measured 2143, scale factor 0.9927
complex      M-C/A   C-O/A   T1u vibrations (cm-1)            CO stretch, scaled   measured
  V(CO)6-    1.950   1.173        -1     88    471    678   1930            1915           1859
  Cr(CO)6    1.894   1.157        -1    103    472    709   2032            2017           2000
  Mn(CO)6+   1.878   1.144        -1    116    440    668   2123            2108           2095
  measured for Cr(CO)6:           98    441    668   2000</pre>

1. **The five numbers in the middle** are the vibrations of the small matrix. The first one is the motion of the whole molecule. It must be 0, and −1 is close enough. This is a test of the program. The others are, for \(\mathrm{Cr(CO)_6}\), 103, 472, 709 and 2032 cm^-1, and the measured ones are 98, 441, 668 and 2000. (The vibration at 98 bends C–Cr–C, the one at 441 is mostly the Cr–C stretch, and the one at 668 mostly bends Cr–C–O.)
2. **The CO stretch** falls from manganese to vanadium, as in the experiment. Section 5 discusses the differences.
3. **The bond lengths** tell the same story: where the band is low, the C–O bond is long.

## In ORCA | input, not run for these notes
<pre>! TPSSh D4 def2-SVP def2/J SlowConv TightSCF Opt
%scf MaxIter 300
     Shift Shift 0.2 ErrOff 0.1 end end
* xyzfile 2 5 fe_nh3_6.xyz</pre>

After it has converged, look for the block `UHF SPIN CONTAMINATION` and for the spin on iron in the Löwdin or Mulliken table.

## Things to try | change one thing, predict first
1. In program 1, replace {NH3} by {H2O}. Change `N` to `O` in two places, use two angles, `[10, 190]`, instead of three, and put the hydrogen atoms at `d + 0.59` along the axis and 0.76 beside it. Does the balance shift toward high spin?
2. Calculate the triplet of the iron complex (two unpaired electrons) with one functional. Is it ever the lowest state?
3. In program 2, add \([\mathrm{Fe(CO)_6}]^{2+}\) to the list, `"Fe": (2, 1.92, 2204)`. Where will the band lie relative to free CO?

## [copy] In your notebook | the record of this lab
### Hexaammine iron(II)
Fe–N :: low spin 2.1 Å, high spin 2.3 Å, with every functional
\(E_{\mathrm{high}}-E_{\mathrm{low}}\) :: PBE −2.2, TPSSh −7.5, B3LYP −12.6, PBE0 −21.7 kcal/mol
rule :: each spin state at its own structure
### CO stretch, scaled (measured)
\([\mathrm{V(CO)_6}]^-\) :: 1915 (1859) cm^-1
\(\mathrm{Cr(CO)_6}\) :: 2017 (2000)
\([\mathrm{Mn(CO)_6}]^+\) :: 2108 (2095)
rule :: about 100 cm^-1 for each charge on the complex

## [practice] Check yourself | questions about your own numbers
? The best Fe–N distances hardly depend on the functional, but the energies do. What is the practical consequence?
: Structures of metal complexes can be optimized with a fast functional for each spin state. The effort belongs into the energies, with several functionals or a calibration.
? The complex is high spin in reality. Which of the functionals of the table are then excluded for iron(II) with nitrogen ligands?
: None. All four find high spin, although their energies differ by almost 20 kcal/mol. A test can separate functionals only where they disagree about the answer. For this you need a complex close to the balance, such as one with spin crossover (worked example in section 2).
? Why are only three of the six CO stretching vibrations active in the infrared?
: The complex has a center of symmetry. Only vibrations that change the dipole moment absorb: the three \(T_{1u}\) modes, in which opposite CO groups move out of phase. In the other three (\(A_{1g}\) and \(E_g\)) the changes cancel.
