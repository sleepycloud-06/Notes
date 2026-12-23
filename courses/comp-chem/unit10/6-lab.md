# Lab 10: Weak forces and strong solvents | `lab10_dimers.py` and `lab10_solvent.py` · about 30 and 5 minutes

## Program 1: nine pairs of molecules | structures and reference included
The package ASE contains the test set S22: the structures of all pairs and the accurate binding energies. So the program is short:

<pre>def energies(atoms):
    """All methods for one structure. The dispersion correction is added after the SCF, so B3LYP and B3LYP-D4 share one calculation."""
    mol = molecule("; ".join(f"{a.symbol} {a.x} {a.y} {a.z}" for a in atoms), basis="def2-tzvp")
    out = {"HF": scf.RHF(mol).density_fit().run().e_tot}
    for functional in ("b3lyp", "pbe", "r2scan", "pbe0"):
        mf = dft_method(mol, functional, None, grid=3).density_fit().run()
        name = functional.upper().replace("R2", "r2")
        out[name] = mf.e_tot
        out[name + "-D4"] = mf.e_tot + mf.get_dispersion("d4")
    return np.array([out[m] for m in METHODS])</pre>

The dispersion correction does not change the orbitals. It is added after the SCF. For this reason B3LYP and B3LYP-D4 need only one calculation, and you see the correction as what it is, a separate number.

<pre>interaction energy (kcal/mol)   reference          HF      B3LYP   B3LYP-D4     PBE-D4  r2SCAN-D4    PBE0-D4
  water dimer                       -5.02       -4.28      -5.53      -6.12      -6.42      -6.03      -6.22
  ammonia dimer                     -3.17       -1.87      -2.92      -3.79      -4.22      -3.69      -3.93
  formic acid dimer                -18.80      -15.41     -17.88     -20.27     -20.32     -20.55     -20.69
  methane dimer                     -0.53        0.33       0.35      -0.45      -0.68      -0.54      -0.59
  ethylene dimer                    -1.50        0.76       0.44      -1.38      -1.61      -1.36      -1.52
  benzene-water                     -3.29       -1.60      -2.18      -3.97      -4.35      -4.26      -4.27
  benzene-methane                   -1.45        1.04       0.67      -1.44      -1.61      -1.44      -1.60
  benzene, T-shaped                 -2.71        1.28       0.74      -2.86      -2.93      -2.63      -2.99
  benzene, stacked                  -2.62        5.13       3.42      -3.47      -3.20      -2.91      -3.02
  mean absolute error                            2.72       1.91       0.57       0.69       0.53       0.64</pre>

1. **The last two pairs.** Without dispersion B3LYP calls both forms of the benzene dimer unstable, with +0.7 and +3.4 kcal/mol. The D4 term, added after the SCF, brings −3.6 and −6.9. This is the whole attraction.
2. **The water dimer.** With D4 all functionals give about −6.2 instead of −5.0. Lab 4 has shown the cause: with this basis set the molecules borrow functions from each other.
3. **The last line.** The mean error is 0.5 to 0.7 kcal/mol for all four functionals with D4. For weak interactions the dispersion correction matters more than the choice of the functional.

### 讲解: 这个实验要看什么
第一列参考值，后面每列一个方法。重点看最后两行（苯二聚体）：HF 和 B3LYP 给出正值（排斥），加上 D4 立刻变成吸引，而且接近参考值。

再看氢键：所有带 D4 的结果都偏强一点，这是 def2-TZVP 没有弥散函数、又没做 counterpoise 造成的 BSSE（第 4 单元）。**先弄清误差来源，再评价泛函。**

## Program 2: the same molecules in water | `lab10_solvent.py`
Two extra words switch on the solvent: `.SMD()` for the model, and the name of the liquid.

<pre>def solvated(atoms, charge):
    """Energy in the gas and in the continuum model SMD, at the same structure."""
    gas = dft_method(molecule(atoms, basis=BASIS, charge=charge)).run()
    wet = dft_method(molecule(atoms, basis=BASIS, charge=charge)).SMD()
    wet.with_solvent.solvent = "water"
    return gas.e_tot, wet.run().e_tot</pre>

<pre>free energy of solvation in water (kcal/mol)   SMD   measured
  water                                      -7.3      -6.3
  methane                                     2.1       2.0
  methanol                                   -4.1      -5.1
  ammonia                                    -3.2      -4.3
  NH4+                                      -82.3     -85.2
  Cl-                                       -64.8     -74.5
  OH-                                       -92.9    -104.7
<!-- -->
the SN2 reaction Cl- + CH3Cl, PBE0-D4, structures from the gas phase (kcal/mol)
  gas    complex   -10.9    transition state     0.2
  water  complex    -0.3    transition state    17.1
  solvation energies: Cl- -64.8   CH3Cl -0.9   complex -55.0   ts -48.8</pre>

The first part is the table of section 3. In the second part look at the last line. On the way to the pass the chloride ion loses 16 kcal/mol of its solvation (from −64.8 to −48.8), and {CH3Cl} its 0.9. Together this is 16.9, exactly the difference between the two barriers, 17.1 and 0.2.

(Lab 8 gave 0.4 for the barrier in the gas phase. There the program used density fitting (Unit 4) to save time. For the free chloride ion with its diffuse electrons this approximation is wrong by 0.3 kcal/mol. Here it is not used.)

## In ORCA | input, not run for these notes
<pre>! PBE0 D4 def2-TZVPD TightSCF
%cpcm smd true
      SMDsolvent "water" end
* xyzfile -1 1 sn2_ts.xyz</pre>

Run the same input without the block `%cpcm`. The difference of the two final energies is the solvation free energy.

## Things to try | change one thing, predict first
1. In program 1, stretch the water dimer: use `create_s22_system` and move the second molecule away by 1, 2 and 4 Å. Which part of the attraction is still there at 4 Å?
2. In program 2, change `"water"` to `"toluene"` and to `"dichloromethane"`. How does the barrier of the S_N2 reaction change?
3. Calculate the free energy of solvation of acetate and formate, and with the energies of the acids the exchange of a proton between acetic and formic acid (p\(K_a\) 4.76 and 3.75). Do you find the right sign?

## [copy] In your notebook | the record of this lab
### Benzene, stacked (reference −2.62 kcal/mol)
Hartree–Fock, B3LYP :: +5.1, +3.4: no binding without dispersion
B3LYP-D4, PBE-D4, r2SCAN-D4, PBE0-D4 :: −3.5, −3.2, −2.9, −3.0
### Solvation in water (kcal/mol)
water, methanol, ammonia, methane :: right to about 1
{NH4+}, {Cl-}, {OH-} :: too weak by 3, 10 and 12
### S_N2 with a chloride ion
gas phase :: complex −10.9, pass 0.2 kcal/mol
water (SMD) :: complex −0.3, pass 17.1 kcal/mol

## [practice] Check yourself | questions about your own numbers
? Why is the error of the hydrogen-bonded pairs so similar for all functionals with D4?
: The largest part of it does not come from the functional but from the basis set, which is the same for all. Each molecule borrows functions from its partner.
? The solvation energies of the ions are about 15 times as large as those of the neutral molecules. What does Born's formula say about the ratio for a molecule and an ion of the same size?
: The formula contains the square of the charge. A neutral molecule has no net charge, and what remains is the smaller effect of its dipole. So the ratio is large and depends on the dipole moment.
? The calculated barrier in water is an energy with solvation. The experimental 26.6 kcal/mol is a free energy for 1 mol/L. Which correction is missing, and what is its size?
: The entropy and heat of two molecules that become one transition state. Unit 8 found 9.3 kcal/mol for \(\Delta G^\ddagger\) at 1 atm and 2.8 for \(\Delta E^\ddagger\), so +6.5. The standard state brings −1.9. This gives \(17.1+6.5-1.9=21.7\). PBE0 also puts this pass 2.3 too low (Unit 8), so about 24. The rest, some 2.6 kcal/mol, is the error of the continuum.
