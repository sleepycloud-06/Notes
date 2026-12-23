# Lab 14: Your own volcano | `lab14_hydrogen.py` · about 30 minutes, environment “solids”

## Six metals, one question | how strongly does hydrogen bind?
For each metal the program builds a slab of four layers, relaxes it, puts a hydrogen atom into a hollow site, relaxes again, and takes the difference:

<pre>def hold(slab):
    """The two lower layers stay as in the crystal. All other atoms move only up and down: the neighbors pull equally from all sides."""
    slab.set_constraint([FixAtoms(mask=[atom.tag &gt; 2 for atom in slab]), FixCartesian([atom.index for atom in slab if atom.tag &lt;= 2], (True, True, False))])
<!-- -->
<!-- -->
def calculator(kpts, spin=False):
    return GPAW(mode=PW(350), xc="PBE", kpts=kpts, spinpol=spin, occupations=FermiDirac(0.1), txt=None, convergence={"density": 1e-3})
<!-- -->
<!-- -->
h2 = Atoms("H2", positions=[[0, 0, 0], [0, 0, 0.75]], cell=[7, 7.1, 7.9], pbc=True)
h2.center()
h2.calc = calculator((1, 1, 1))
e_h2 = h2.get_potential_energy()
print("metal   E(adsorption)   free energy (eV)   height of H (A)   log10 of the measured current")
for metal, (a, current) in METALS.items():
    clean = fcc111(metal, (1, 1, LAYERS), a=a, vacuum=6.0)
    if metal == "Ni":
        clean.set_initial_magnetic_moments([0.6] * len(clean))
    covered = clean.copy()
    add_adsorbate(covered, "H", 0.95, "fcc")
    energy = []
    for system in (clean, covered):
        hold(system)
        system.positions[LAYERS - 1, 2] -= 0.03       # top and bottom must differ from the start, or GPAW uses a symmetry that is lost on the way
        system.calc = calculator((9, 9, 1), spin=metal == "Ni")
        BFGS(system, logfile=None).run(fmax=0.04, steps=20)
        energy.append(system.get_potential_energy())</pre>

Find the elements of section 1 in the code: the slab with its vacuum, the fixed layers (in the function `hold`), the dense k-mesh in the plane with a single point perpendicular to it, and the magnetic moments for nickel.

### 讲解: 对照代码找出每一步
`fcc111(...)` 建平板；`hold` 固定下面两层（`tag > 2`），其余原子只允许上下移动；`add_adsorbate(..., "fcc")` 把 H 放进空位；`(9, 9, 1)` 面内密、垂直方向只取 1 个 k 点；镍要给初始磁矩，因为它是铁磁性的。

每个体系都用完全相同的设置，这样误差才能抵消，趋势才可信。

## What you should see | and how to read it
<pre>metal   E(adsorption)   free energy (eV)   height of H (A)   log10 of the measured current
  Ni        -0.54            -0.30              0.87                 -5.2
  Pd        -0.57            -0.33              0.82                 -3.0
  Pt        -0.40            -0.16              0.90                 -3.3
  Cu        -0.06             0.18              0.84                 -5.4
  Ag         0.26             0.50              0.80                 -7.9
  Au         0.35             0.59              0.84                 -6.6</pre>

1. **The sign.** Nickel, palladium and platinum hold the hydrogen atom. On silver and gold the number is positive: two hydrogen atoms would rather leave as {H2}. This is why these two metals do not split hydrogen, and why gold is so noble.
2. **The place.** The atom sits 0.8 to 0.9 Å above the plane of the metal atoms, in a hollow between three of them.
3. **The volcano.** Plot the last column against the third one. You get the picture of section 3, with platinum near the top.
4. **The order.** From nickel to copper (one step to the right in the periodic table) the binding becomes weaker by 0.5 eV. The d band of copper is full and lies lower.

## Things to try | change one thing, predict first
1. Put the hydrogen atom on top of a platinum atom (`"ontop"`, height 1.55) instead of the hollow. How large is the difference?
2. Use a cell of 2 × 2 with one hydrogen atom for platinum. Is the binding stronger or weaker at the lower coverage? (This takes much longer.)
3. Stretch the lattice constant of copper by 3%. In which direction does the binding energy move? Compare with the d band model.
4. Use the functional `"RPBE"` for platinum.

## [copy] In your notebook | the record of this lab
### \(\Delta G_H\) in eV (PBE, coverage 1)
Pd, Ni, Pt :: −0.33, −0.30, −0.16
Cu, Ag, Au :: +0.18, +0.50, +0.59

## [practice] Check yourself | questions about your own numbers
? Why is 0.24 eV added to every adsorption energy?
: It is the sum of the change of the zero-point energy (about +0.04 eV) and of the lost entropy of half an {H2} molecule (about +0.20 eV at 25 °C). It is nearly the same for all metals, because the hydrogen atom on the surface always vibrates in a similar way.
? How large is the entropy term? The entropy of {H2} is 130.7 J/(mol K).
: Half of it times 298 K: \(\frac12\times130.7\times298=19.5\) kJ/mol = 0.20 eV.
? Palladium is as good a catalyst as platinum, although the calculation puts it 0.17 eV further to the left. It also takes up hydrogen into its interior. Does the calculation tell you this?
: No. You calculated only hydrogen on the surface. For the inside you would have to place the atom between the layers and compare. A calculation answers only the question that you asked.
