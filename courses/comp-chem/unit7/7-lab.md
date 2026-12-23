# Lab 7: Test your calculations against measurements | four programs · from 2 to 20 minutes

## Program 1: the spectrum of formaldehyde | `lab07_formaldehyde.py`
The program optimizes the structure, calculates the Hessian and the intensities, and fits one scale factor.

<pre>C=O 1.1954 A (measured 1.203)   C-H 1.1087 A (1.101)   H-C-H 116.0 deg (116.3)
mode                calculated  intensity (km/mol)  measured   ratio    scaled
  C-H out of plane      1207           3.5            1167   0.967     1162
  CH2 rock              1267          11.9            1249   0.986     1220
  CH2 scissor           1532           9.4            1500   0.979     1475
  C=O stretch           1852         114.1            1746   0.943     1784
  CH2 sym. stretch      2901          66.2            2782   0.959     2794
  CH2 asym. stretch     2961         126.6            2843   0.960     2851
best single scale factor: 0.963;  mean error 72 cm-1 before, 19 after</pre>

The bond lengths agree with experiment to 0.01 Å. The C=O bond is a little too short, and its vibration has the largest error in percent, 6% too high. Both have the same cause: PBE0 makes this bond too strong.

## Program 2: entropy from three formulas | `lab07_thermo.py`
Here the thermodynamics is not hidden in a library. This function contains everything:

<pre>def entropy_and_heat(mol, waves, symmetry_number, linear=False):
    """Ideal gas, rigid rotor, harmonic oscillator. Returns S in J/mol/K and H(T) - H(0) in kJ/mol, piece by piece."""
    m = mol.atom_mass_list(isotope_avg=True) * amu
    x = mol.atom_coords(unit="Angstrom") * 1e-10
    x = x - (m[:, None] * x).sum(0) / m.sum()
    inertia = np.linalg.eigvalsh(sum(mi * (xi @ xi * np.eye(3) - np.outer(xi, xi)) for mi, xi in zip(m, x)))
    q_trans = (2 * np.pi * m.sum() * kB * T / h&#42;&#42;2) &#42;&#42; 1.5 * kB * T / p
    S = {"translation": R * (np.log(q_trans) + 2.5)}
    theta = h&#42;&#42;2 / (8 * np.pi&#42;&#42;2 * kB * inertia[inertia &gt; 1e-50])
    if linear:
        S["rotation"] = R * (np.log(T / symmetry_number / theta[-1]) + 1)
    else:
        S["rotation"] = R * (np.log(np.sqrt(np.pi * T&#42;&#42;3 / np.prod(theta)) / symmetry_number) + 1.5)
    t = h * c * waves / kB / T
    S["vibration"] = R * np.sum(t / np.expm1(t) - np.log1p(-np.exp(-t)))
    heat = (4 if linear is False else 3.5) * R * T + R * T * np.sum(t / np.expm1(t))
    return S, heat / 1000</pre>

<pre>N2    S = 150.3 (translation) + 41.0 (rotation) + 0.0 (vibration) = 191.3 J/mol/K   measured 191.6
      ZPE 3.55   H(298) - H(0) 2.07   -TS -13.63   so G = E -8.01 kcal/mol
H2O   S = 144.8 (translation) + 43.8 (rotation) + 0.0 (vibration) = 188.6 J/mol/K   measured 188.8
      ZPE 13.49   H(298) - H(0) 2.37   -TS -13.44   so G = E +2.42 kcal/mol
CH2O  S = 151.2 (translation) + 66.9 (rotation) + 0.4 (vibration) = 218.5 J/mol/K   measured 218.8
      ZPE 16.75   H(298) - H(0) 2.39   -TS -15.57   so G = E +3.58 kcal/mol</pre>

The last line for each molecule shows how the parts add up. For {CH2O} the zero-point energy adds 16.8 kcal/mol, the heat 2.4, and the entropy takes 15.6 away. So \(G\) is 3.6 kcal/mol above \(E\).

### 讲解: 三个公式就够了
平动（理想气体的 Sackur–Tetrode 公式）、转动（刚性转子，注意**对称数** σ：水和甲醛是 2）、振动（谐振子）。三个公式加一个优化好的结构，就能重现热力学手册的熵，误差 0.3 J/(mol K)。

如果忘了对称数，熵会多出 R ln σ = 5.8 J/(mol K)，自由能错 0.4 kcal/mol。

## Program 3: butane | `lab07_butane.py`, about 20 minutes
<pre>anti    dihedral  180.0   E = -158.313353   lowest vibration 120 cm-1
gauche  dihedral   64.1   E = -158.312388   lowest vibration 115 cm-1
gauche - anti (kcal/mol):  E 0.61   H 0.67   G 0.71
at 298 K: 62% anti, 38% gauche (both forms together)</pre>

These are the numbers of section 5. The mixture depends on a free energy difference of only 0.7 kcal/mol. If the functional were wrong by 0.5, you would find between 42 and 79% *anti*. Populations are a hard test for any method, because an energy error enters through an exponential.

## Program 4: two isomers | `lab07_butene.py`, about 20 minutes
<pre>trans  E = -157.085170   lowest vibration 180 cm-1
cis    E = -157.083588   lowest vibration 127 cm-1
cis - trans (kcal/mol):  E 0.99   E+ZPE 1.10   H 1.12   G 0.84</pre>

The heats of hydrogenation give 1.0 kcal/mol for \(H\), and the calculation 1.12. In the *cis* form two methyl groups come close to each other. This costs energy, and it makes the lowest vibration, the turning of the methyl groups, softer: 127 instead of 180 cm^-1. A softer vibration means more entropy, so the difference in \(G\) is a little smaller than in \(H\).

## In ORCA | the same work in one job, not run for these notes
<pre>! r2SCAN-3c TightOpt Freq
* xyzfile 0 1 butane_anti.xyz</pre>

At the end of the output you find a block with the title `GIBBS FREE ENERGY`. It lists the electronic energy, the thermal and entropy terms, the final \(G\), and `G-E(el)` for the recipe of section 6. First look at `VIBRATIONAL FREQUENCIES`, and make sure that no number is negative.

## Things to try | change one thing, predict first
1. In program 1, use the functional `"pbe"` with `"d4"`. Which scale factor do you expect?
2. In program 1, make the hydrogen atoms twice as heavy: after the line with `relax`, add `mol.nucprop = {"H": {"mass": 2.014}}`. Which bands move, and by how much? The structure stays the same. Why?
3. In program 2, use a pressure of 24.5 atm. By how much does \(G\) change? Compare with section 4.
4. In program 3, calculate the shares at 373 K instead of 298 K. Does the amount of *gauche* grow or shrink?

## [copy] In your notebook | the record of this lab
### Formaldehyde, PBE0-D4
scale factor :: 0.963, mean error 72 -> 19 cm^-1
### Entropy (J/(mol K))
{N2}, {H2O}, {CH2O} :: 191.3, 188.6, 218.5; measured 191.6, 188.8, 218.8
### Butane at 25 °C
*gauche* − *anti* :: \(E\) 0.61, \(H\) 0.67, \(G\) 0.71 kcal/mol; 62 : 38
### 2-Butene
*cis* − *trans* :: \(H\) 1.12, \(G\) 0.84 kcal/mol; measured \(H\) 1.0

## [practice] Check yourself | questions about your own numbers
? The rotational entropy of {N2} contains the symmetry number 2. What would you get without it, and how could you notice the mistake?
: The entropy would be larger by \(R\ln2=5.8\) J/(mol K), 197.1 instead of 191.3. The comparison with the measured 191.6 shows it. Without a measured value you would not notice, so check the symmetry number that a program has used.
? For butane, \(E\), \(H\) and \(G\) of the *gauche* form differ only by 0.1 kcal/mol from one to the next. Why are the corrections so small here?
: Both forms have the same atoms, the same bonds and nearly the same vibrations. Translation is identical and rotation nearly so. The corrections cancel almost completely, as in any comparison of conformers without a hydrogen bond.
? Estimate from the butane numbers how large the share of *gauche* is at 373 K, if \(\Delta G\) stays about 0.7 kcal/mol.
: \(RT=0.741\) kcal/mol, so \(2e^{-0.71/0.741}=0.77\) and the share is \(0.77/1.77=43\%\). Heat favors the forms that exist more than once.
