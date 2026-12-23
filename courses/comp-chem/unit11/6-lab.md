# Lab 11: Colors and shifts | `lab11_polyenes.py` and `lab11_nmr.py` · about an hour, and 15 minutes

## Program 1: longer chains, longer waves | the TDDFT calculation
The excited states need only three lines after a normal calculation:

<pre>        td = tddft.TDDFT(mf)
        td.nstates, td.conv_tol = (5 if n == 1 else 3), 1e-4      # ethylene has some states below the strong one
        td.kernel()
        strength = td.oscillator_strength()
        best = int(np.argmax(strength))</pre>

`nstates` is the number of excited states. The program then looks for the state with the largest oscillator strength. This is the band that you see in the spectrum.

<pre>strong pi -&gt; pi* excitation in eV (oscillator strength)
  double bonds   box                pbe            pbe0           wb97x    measured
        1        15.13        7.83 (0.33)     7.86 (0.36)     7.81 (0.38)      7.66
        2         6.14        5.64 (0.61)     5.86 (0.68)     6.02 (0.74)      5.92
        3         3.79        4.54 (0.99)     4.78 (1.09)     5.02 (1.16)      4.95
        4         2.73        3.84 (1.38)     4.09 (1.51)     4.38 (1.59)      4.41</pre>

These are the numbers of section 3. Two more things are worth a look.

1. **The strength** grows with the chain as well, from 0.36 to 1.51 with PBE0. A longer chain is a longer antenna.
2. **For ethylene all functionals agree.** Its electron and hole share two atoms, and nothing can go far away. The differences between the functionals grow with the length of the chain.

### 讲解: 一维盒子 vs TDDFT vs 实验
盒子模型（第 2 单元）只有一个参数：链长。它抓住了趋势（越长越红），但数值差很多。TDDFT 没有为这些分子拟合过任何参数，PBE0 的误差不超过 0.3 eV。链越长，PBE 偏低越多，ωB97X 始终很准。

注意辛四烯：还有一个**看不见的暗态**（双激发），TDDFT 根本不会列出它。

## Program 2: nine molecules, one standard | carbon-13 shifts
<pre>def carbons(smiles):
    m = Chem.AddHs(Chem.MolFromSmiles(smiles))
    AllChem.EmbedMolecule(m, randomSeed=1)
    AllChem.MMFFOptimizeMolecule(m) if smiles != TMS else AllChem.UFFOptimizeMolecule(m)
    start = "; ".join("%s %.5f %.5f %.5f" % (a.GetSymbol(), *m.GetConformer().GetAtomPosition(a.GetIdx())) for a in m.GetAtoms())
    mol = relax(dft_method(molecule(start, basis="def2-svp")).density_fit())
    mf = dft_method(molecule(atoms_of(mol), basis="def2-tzvp"), "pbe0", None).density_fit().run()
    return [s for i, s in enumerate(shieldings(mf)) if mol.atom_symbol(i) == "C"]</pre>

<pre>shielding of carbon in TMS: 186.6 ppm
  methane        calculated   -5.6  measured   -4.6
  ethane         calculated    9.1  measured    6.9
  methanol       calculated   52.3  measured   50.4
  acetonitrile   calculated    0.9  measured    1.9   calculated  119.9  measured  116.4
  propene        calculated   22.3  measured   19.5   calculated  121.2  measured  115.7   calculated  143.5  measured  133.9
  ethylene       calculated  130.4  measured  123.1
  benzene        calculated  133.6  measured  128.4
  acetone        calculated   30.6  measured   30.9   calculated  208.0  measured  207.1
  dichloromethane calculated   65.9  measured   53.5
mean absolute error 3.4 ppm;  after the straight line  shift = 0.972 x + -0.8:  2.0 ppm</pre>

1. **The first line** is the reference: 186.6 ppm for the carbon atoms of TMS. Every shift is this number minus the shielding of the atom.
2. **The last line** holds the correction. For a molecule of your own, multiply the calculated shift by 0.972 and subtract 0.8. The line was made without dichloromethane.
3. **Look for the pattern** before you use the line. All atoms with C=C bonds are too high, so an error of +7 ppm at such an atom is no reason to doubt a structure.

## In ORCA | inputs, not run for these notes
<pre>! PBE0 def2-TZVPD                      # absorption
%tddft NRoots 6
       TDA false end
* xyzfile 0 1 butadiene.xyz
<!-- -->
! TPSS pcSseg-2 NMR                    # carbon and hydrogen shieldings
* xyzfile 0 1 acetone.xyz</pre>

In the first output look for `ABSORPTION SPECTRUM VIA TRANSITION ELECTRIC DIPOLE MOMENTS`, in the second for `CHEMICAL SHIELDING SUMMARY`.

## Things to try | change one thing, predict first
1. In program 1, print all states of butadiene with their strengths, not only the strongest. How many dark states lie below the bright one?
2. Turn one end of butadiene by 90° out of the plane: write `90.0` instead of `180.0` in the function `chain`, and `mol = molecule(chain(n), basis="def2-svp")` without `relax`, which would turn it back. In which direction does the excitation move, and why?
3. In program 2, add your own molecule with a known spectrum, for example ethyl acetate, `CCOC(C)=O`. Use the straight line of the program to correct your numbers.

## [copy] In your notebook | the record of this lab
### Strong band (eV)
PBE0 :: 7.86, 5.86, 4.78, 4.09 for one to four double bonds
measured :: 7.66, 5.92, 4.95, 4.41
box :: 15.1, 6.1, 3.8, 2.7: right direction, wrong size
long chains :: PBE too low by 0.6, ωB97X right
### Carbon shifts
TMS :: 186.6 ppm with PBE0/def2-TZVP
mean error :: 3.4 ppm; with the line \(0.972\,x-0.8\) only 2.0
C=C and aromatic :: 5 to 10 ppm too high before the correction
next to chlorine :: 12 ppm too high

## [practice] Check yourself | questions about your own numbers
? The excitation energy falls with the length of the chain, but less and less. What do you expect for a very long chain? Compare with the box.
: The box predicts zero for an infinite chain. In reality the bonds alternate between long and short, which keeps a gap open (Unit 13, Peierls). The energy approaches about 2 eV.
? Dichloromethane was left out of the straight line. How large is its error, and what is the reason?
: It is 12 ppm too high, more than any other. Part of it is relativity: the spin–orbit coupling at the chlorine atoms shifts the signal of their neighbor by several ppm, and the program leaves it out. The rest is a weakness of the functional for C–Cl bonds. Such atoms need a correction of their own.
? Why does the program calculate TMS with the same method, instead of using a value for its shielding from a table?
: Most of the error of a shielding is common to all carbon atoms. It disappears in the difference only if both numbers come from the same functional, basis set and kind of structure.
