# A better answer to compare with | reference methods

## Who judges the functionals? | the gold standard
To know whether a functional is right, you need a number that is better. Experiments are one source. But they contain vibrations, temperature and solvent, and for a transition state there is no direct measurement. The other source is a wavefunction method at the top of the ladder of [Unit 3](https://sleepycloud-06.github.io/Notes/courses/comp-chem/unit3-hartree-fock.html#s6): **CCSD(T) at the basis set limit**. For normal closed-shell molecules it is right to about 0.5 kcal/mol, often better.

The obstacle is the cost: \(N^7\), and very large basis sets. Two ideas make it possible for molecules of real size.

## First idea: divide the work | additive schemes
Each part of the energy is calculated with the smallest basis set that is good enough for it:

<svg xmlns="http://www.w3.org/2000/svg" width="446" height="190" viewBox="0 0 446 190" role="img" aria-label="A composite energy: Hartree–Fock and MP2 with large basis sets, plus the small difference between CCSD(T) and MP2 from a medium basis set" font-size="13.5" fill="var(--ink)"><path d="M42 138V18Q42 14 46 14H118Q122 14 122 18V138Z" fill="var(--muted)" fill-opacity="0.75" stroke-linejoin="round"/><text x="82" y="158" text-anchor="middle" font-size="13" font-weight="700">Hartree–Fock</text><text x="82" y="175" text-anchor="middle" fill="var(--muted)" font-size="13">QZ basis set</text><path d="M180 138V90Q180 86 184 86H256Q260 86 260 90V138Z" fill="var(--arrow)" fill-opacity="0.75" stroke-linejoin="round"/><text x="220" y="158" text-anchor="middle" font-size="13" font-weight="700">+ MP2 correlation</text><text x="220" y="175" text-anchor="middle" fill="var(--muted)" font-size="13">TZ and QZ, extrapolated</text><path d="M326 138V126Q326 122 330 122H402Q406 122 406 126V138Z" fill="var(--move)" fill-opacity="0.75" stroke-linejoin="round"/><text x="366" y="158" text-anchor="middle" font-size="13" font-weight="700">+ [CCSD(T) − MP2]</text><text x="366" y="175" text-anchor="middle" fill="var(--muted)" font-size="13">medium basis sets</text><path d="M24 138L424 138" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><text x="436" y="18" text-anchor="end" fill="var(--muted)" font-size="13">cheap parts large,</text><text x="436" y="35" text-anchor="end" fill="var(--muted)" font-size="13">expensive part small</text></svg>

!copy \(E\approx E_{\mathrm{HF}}^{\mathrm{large}}+E_{\mathrm{MP2}}^{\mathrm{limit}}+\big[E_{\mathrm{CCSD(T)}}-E_{\mathrm{MP2}}\big]_{\mathrm{medium}}\)

MP2 is cheap, so it can be calculated with very large basis sets and extrapolated (Unit 4). It has the slow part of the convergence in it. The step from MP2 to CCSD(T) is expensive, but it converges much faster with the basis set. The program `lab09_reference.py` does exactly this. It takes the last step with two medium basis sets and extrapolates it as well. For the 20 small molecules of the lab it needed about two hours.

Is the recipe good enough? For three reactions you can compare it with measured heats of formation, if you take the zero-point energies out of them:

!copy
| Reaction energy (kcal/mol) | This recipe | From measurements |
|---|---|---|
| {N2} + 3 {H2} -> 2 {NH3} | −40.0 | −38.9 |
| {CO} + {H2O} -> {CO2} + {H2} | −6.3 | −6.8 |
| {F2} + {H2} -> 2 {HF} | −136.5 | −134.6 |

The first two are right to about 1 kcal/mol. The third is off by 2. {F2} is the most difficult molecule of the set, and even CCSD(T) misses a part of the correlation in its weak bond. So a reference has an error, too. It must only be clearly smaller than the errors that you want to judge.

### 讲解: 参考值从哪来
给泛函当“裁判”的，是**基组极限的 CCSD(T)**，主族分子误差约 0.5 kcal/mol。

太贵怎么办？一、**分块计算**：HF 用大基组，MP2 外推到极限，CCSD(T) 和 MP2 的差值用中等基组算，三块相加。二、**DLPNO**：每对电子只用它附近的少量轨道描述，把 N^7 变成接近线性。ORCA 的 `DLPNO-CCSD(T)` 能算上百个原子。

## Second idea: use that electrons are local | DLPNO
In normal coupled cluster each pair of electrons can jump into all empty orbitals of the molecule. For a pair in a bond on the left side, the empty orbitals on the right side are useless. **DLPNO-CCSD(T)** builds for each pair its own small set of important empty orbitals, and treats pairs that are far apart in a simplified way. The cost then grows almost in proportion to the size. Molecules with 50 to 100 atoms become possible on a workstation.

<pre>! DLPNO-CCSD(T) def2-TZVPP def2-TZVPP/C TightPNO TightSCF
* xyzfile 0 1 ts.xyz</pre>

Three things to know:

- **`TightPNO`** is the setting for reaction energies and weak interactions. The default is faster and has an error of about 1 kcal/mol.
- **The basis set** is now the largest error. def2-TZVPP is the minimum. Better: two basis sets and an extrapolation.
- **It fails where CCSD(T) fails:** static correlation. Look at the \(T_1\) diagnostic in the output. Above 0.02 for organic molecules, or 0.05 for metals, be careful.

### Worked example: A sensible use of an expensive method
A reaction with 70 atoms has a key barrier. PBE0-D4 gives 17.8, ωB97M-V 20.4 kcal/mol, and the question needs 1 kcal/mol.

1. **Structures and vibrations** stay at r2SCAN-3c.
2. **DLPNO-CCSD(T)/TightPNO** for the reactant and the transition state, with def2-TZVPP and def2-QZVPP, and the extrapolation. One night on a workstation for each.
3. **Result (example):** 19.9 kcal/mol, \(T_1=0.011\). The method is reliable here.
4. **Use it twice.** The barrier itself is now known. And it shows that ωB97M-V is good for this kind of reaction. So use ωB97M-V for the 15 other substrates of the study.

This is the best use of a reference: calibrate a cheap method once, and then use it many times.

## Common confusions | why each one is tempting
- **“CCSD(T) is exact.”** It is the best affordable method for molecules with one dominant configuration. For stretched bonds and many 3d metals it can be worse than DFT.
- **“CCSD(T) with a small basis set is better than DFT.”** With a double-ζ basis set its error is several kcal/mol. A good functional with a triple-ζ basis set is better.
- **“The experiment is always better than the calculation.”** For small molecules in the gas phase both are equally good today, and calculations have corrected several measured values.

## [copy] In your notebook | drawings first, then the why
### Composite energy
<svg xmlns="http://www.w3.org/2000/svg" width="446" height="190" viewBox="0 0 446 190" role="img" aria-label="A composite energy: Hartree–Fock and MP2 with large basis sets, plus the small difference between CCSD(T) and MP2 from a medium basis set" font-size="13.5" fill="var(--ink)"><path d="M42 138V18Q42 14 46 14H118Q122 14 122 18V138Z" fill="var(--muted)" fill-opacity="0.75" stroke-linejoin="round"/><text x="82" y="158" text-anchor="middle" font-size="13" font-weight="700">Hartree–Fock</text><text x="82" y="175" text-anchor="middle" fill="var(--muted)" font-size="13">QZ basis set</text><path d="M180 138V90Q180 86 184 86H256Q260 86 260 90V138Z" fill="var(--arrow)" fill-opacity="0.75" stroke-linejoin="round"/><text x="220" y="158" text-anchor="middle" font-size="13" font-weight="700">+ MP2 correlation</text><text x="220" y="175" text-anchor="middle" fill="var(--muted)" font-size="13">TZ and QZ, extrapolated</text><path d="M326 138V126Q326 122 330 122H402Q406 122 406 126V138Z" fill="var(--move)" fill-opacity="0.75" stroke-linejoin="round"/><text x="366" y="158" text-anchor="middle" font-size="13" font-weight="700">+ [CCSD(T) − MP2]</text><text x="366" y="175" text-anchor="middle" fill="var(--muted)" font-size="13">medium basis sets</text><path d="M24 138L424 138" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><text x="436" y="18" text-anchor="end" fill="var(--muted)" font-size="13">cheap parts large,</text><text x="436" y="35" text-anchor="end" fill="var(--muted)" font-size="13">expensive part small</text></svg>

HF large + MP2 limit + [CCSD(T) − MP2] medium :: about 1 kcal/mol, {F2} worse
DLPNO-CCSD(T) :: `TightPNO`, triple-ζ or larger, up to about 100 atoms
check :: \(T_1<0.02\)
best use :: calibrate a functional once, then use it for the rest

## [practice] Check yourself | try first, then open the answer
? Why is the step from MP2 to CCSD(T) less dependent on the basis set than the correlation energy itself?
: The slow part comes from electrons that are very close to each other (the cusp), which needs high angular momentum. MP2 and CCSD(T) treat this part nearly in the same way, so it cancels in the difference.
? A paper gives a reference value from CCSD(T)/6-31G*. What do you think of it?
: The basis set is much too small for a correlated method. The error can be 5 to 10 kcal/mol. It is not a reference.
? The \(T_1\) diagnostic of your copper complex is 0.045. May you use the DLPNO result to judge the functionals?
: With caution. For 3d metals values up to 0.05 are common. Compare with a second kind of evidence, such as an experiment, before you call it a reference.
