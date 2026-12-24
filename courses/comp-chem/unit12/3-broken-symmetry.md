# Two metals that talk to each other | broken symmetry

## Spins that point against each other | a state that DFT cannot write down
Many enzymes and molecular magnets contain two or more metal ions with unpaired electrons, connected by oxygen or sulfur atoms. The spins on the two centers can point in the same direction (**ferromagnetic**) or in opposite directions (**antiferromagnetic**). In the second case the total spin can be zero, although there are ten unpaired electrons in the molecule.

The interaction is described by a single number, the coupling constant \(J\):

!copy \(\hat H=-2J\,\hat{\mathbf S}_A\cdot\hat{\mathbf S}_B\qquad J<0\): antiferromagnetic, \(J>0\): ferromagnetic

(Some authors write \(-J\) in the place of \(-2J\). Always look at which one is used.)

The true antiferromagnetic singlet is a mixture of “up on the left, down on the right” and “down on the left, up on the right”, with equal weight. One determinant cannot contain both. But it can contain one of them, and this is easy to calculate: put the spin-up electrons on one metal and the spin-down electrons on the other. This is the **broken-symmetry** state.

<svg xmlns="http://www.w3.org/2000/svg" width="446" height="158" viewBox="0 0 446 158" role="img" aria-label="Two metal ions connected by an oxygen atom: high-spin state with all spins up, broken-symmetry state with spins up on one and down on the other" font-size="13.5" fill="var(--ink)"><path d="M84 59L116 40" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/><path d="M116 40L148 59" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/><circle cx="116" cy="40" r="12" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.4"/><text x="116" y="45" text-anchor="middle" font-size="13">O</text><circle cx="58" cy="74" r="30" fill="var(--kaki)" fill-opacity="0.2"/><path d="M38 86V62M34.8 67.5L38 62L41.2 67.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M48 86V62M44.8 67.5L48 62L51.2 67.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M58 86V62M54.8 67.5L58 62L61.2 67.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M68 86V62M64.8 67.5L68 62L71.2 67.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M78 86V62M74.8 67.5L78 62L81.2 67.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><circle cx="174" cy="74" r="30" fill="var(--kaki)" fill-opacity="0.2"/><path d="M154 86V62M150.8 67.5L154 62L157.2 67.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M164 86V62M160.8 67.5L164 62L167.2 67.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M174 86V62M170.8 67.5L174 62L177.2 67.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M184 86V62M180.8 67.5L184 62L187.2 67.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M194 86V62M190.8 67.5L194 62L197.2 67.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><text x="58" y="118" text-anchor="middle" fill="var(--muted)" font-size="13">metal A</text><text x="174" y="118" text-anchor="middle" fill="var(--muted)" font-size="13">metal B</text><text x="116" y="144" text-anchor="middle" font-size="13.4" font-weight="700">high-spin state</text><path d="M298 59L330 40" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/><path d="M330 40L362 59" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/><circle cx="330" cy="40" r="12" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.4"/><text x="330" y="45" text-anchor="middle" font-size="13">O</text><circle cx="272" cy="74" r="30" fill="var(--kaki)" fill-opacity="0.2"/><path d="M252 86V62M248.8 67.5L252 62L255.2 67.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M262 86V62M258.8 67.5L262 62L265.2 67.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M272 86V62M268.8 67.5L272 62L275.2 67.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M282 86V62M278.8 67.5L282 62L285.2 67.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M292 86V62M288.8 67.5L292 62L295.2 67.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><circle cx="388" cy="74" r="30" fill="var(--kaki)" fill-opacity="0.2"/><path d="M368 62V86M364.8 80.5L368 86L371.2 80.5" fill="none" stroke="var(--arrow)" stroke-width="1.6" stroke-linejoin="round"/><path d="M378 62V86M374.8 80.5L378 86L381.2 80.5" fill="none" stroke="var(--arrow)" stroke-width="1.6" stroke-linejoin="round"/><path d="M388 62V86M384.8 80.5L388 86L391.2 80.5" fill="none" stroke="var(--arrow)" stroke-width="1.6" stroke-linejoin="round"/><path d="M398 62V86M394.8 80.5L398 86L401.2 80.5" fill="none" stroke="var(--arrow)" stroke-width="1.6" stroke-linejoin="round"/><path d="M408 62V86M404.8 80.5L408 86L411.2 80.5" fill="none" stroke="var(--arrow)" stroke-width="1.6" stroke-linejoin="round"/><text x="272" y="118" text-anchor="middle" fill="var(--muted)" font-size="13">metal A</text><text x="388" y="118" text-anchor="middle" fill="var(--muted)" font-size="13">metal B</text><text x="330" y="144" text-anchor="middle" font-size="13.4" font-weight="700">broken symmetry</text></svg>

### 讲解: 对称性破缺
两个金属中心，各有若干未成对电子，自旋方向相反（**反铁磁耦合**），总自旋可以为 0，但它不是普通的闭壳层单线态。

真正的单线态是“左上右下”和“左下右上”各一半，一个行列式写不出来。变通办法：只写其中一个（左边全 α，右边全 β），这就是**对称性破缺（BS）态**。它的能量不是单线态的能量，但可以用公式换算出耦合常数 J。

## From two energies to J | the formula of Yamaguchi
Calculate two states: the high-spin state (HS), all spins parallel, and the broken-symmetry state (BS). The energy difference gives \(J\), if you divide by the difference of \(\langle S^2\rangle\):

!copy \(\displaystyle J=-\frac{E_{\mathrm{HS}}-E_{\mathrm{BS}}}{\langle S^2\rangle_{\mathrm{HS}}-\langle S^2\rangle_{\mathrm{BS}}}\)

\(J\) is usually given in cm^-1. In ORCA one line starts the calculation, for two centers with five unpaired electrons each:

<pre>! TPSSh def2-TZVP
%scf BrokenSym 5,5 end
* xyzfile 0 11 dimer.xyz        # the multiplicity of the high-spin state: 10 unpaired electrons</pre>

## A test with an exact answer | H–He–H
The smallest model of two spins that are coupled through an atom between them is a helium atom between two hydrogen atoms. It has only four electrons, so the exact answer in a given basis set can be calculated:

| Coupling *J* (cm^-1) | Exact | HF | PBE | PBE0 | B3LYP | BHandHLYP |
|---|---|---|---|---|---|---|
| H–He 1.25 Å | −2415 | −1874 | −3564 | −3158 | −3558 | −3054 |
| H–He 1.63 Å | −261 | −208 | −468 | −385 | −499 | −398 |
| H–He 2.00 Å | −25 | −21 | −46 | −37 | −56 | −43 |

(Exact means full configuration interaction. All with cc-pVDZ.) Every method finds the right sign, and the right fall with the distance: 0.4 Å more make the coupling ten times weaker. Hartree–Fock is about 20% too weak. The functionals are too strong, by a factor of 1.3 to 2.2. Compare the relatives, PBE with PBE0 and B3LYP with BHandHLYP: in each pair more exact exchange brings the coupling closer to the truth.

### Worked example: From an output to J
For a copper dimer (one unpaired electron on each copper atom) the output says: \(E_{\mathrm{HS}}=-4016.318220\), \(E_{\mathrm{BS}}=-4016.319140\) hartree, \(\langle S^2\rangle=2.005\) and \(1.003\).

1. \(E_{\mathrm{HS}}-E_{\mathrm{BS}}=0.000920\) hartree \(=0.000920\times219{,}475=202\) cm^-1.
2. \(J=-202/(2.005-1.003)=-202\) cm^-1. The coupling is antiferromagnetic.
3. The gap between singlet and triplet is \(-2J\), about 400 cm^-1 or 1.15 kcal/mol. At room temperature (207 cm^-1) the triplet is partly populated, so the compound is weakly magnetic, and it becomes nonmagnetic when it is cooled.

Notice the size: these energies are tiny. The SCF must be converged to \(10^{-8}\) hartree, and both states need the same grid.

## Common confusions | why each one is tempting
- **“The broken-symmetry state is the singlet.”** Its \(\langle S^2\rangle\) is about 1 for two electrons, not 0. Its energy lies between singlet and triplet.
- **“The spin densities on the metals, +4 and −4, are real.”** In the true singlet the spin density is zero everywhere. The picture shows only how the spins are arranged relative to each other.
- **“My program found a singlet with zero spin on both metals.”** This is the closed-shell state, usually much higher in energy. You must ask for the broken symmetry explicitly.

## [copy] In your notebook | drawings first, then the why
### Two centers
<svg xmlns="http://www.w3.org/2000/svg" width="446" height="158" viewBox="0 0 446 158" role="img" aria-label="Two metal ions connected by an oxygen atom: high-spin state with all spins up, broken-symmetry state with spins up on one and down on the other" font-size="13.5" fill="var(--ink)"><path d="M84 59L116 40" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/><path d="M116 40L148 59" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/><circle cx="116" cy="40" r="12" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.4"/><text x="116" y="45" text-anchor="middle" font-size="13">O</text><circle cx="58" cy="74" r="30" fill="var(--kaki)" fill-opacity="0.2"/><path d="M38 86V62M34.8 67.5L38 62L41.2 67.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M48 86V62M44.8 67.5L48 62L51.2 67.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M58 86V62M54.8 67.5L58 62L61.2 67.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M68 86V62M64.8 67.5L68 62L71.2 67.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M78 86V62M74.8 67.5L78 62L81.2 67.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><circle cx="174" cy="74" r="30" fill="var(--kaki)" fill-opacity="0.2"/><path d="M154 86V62M150.8 67.5L154 62L157.2 67.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M164 86V62M160.8 67.5L164 62L167.2 67.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M174 86V62M170.8 67.5L174 62L177.2 67.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M184 86V62M180.8 67.5L184 62L187.2 67.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M194 86V62M190.8 67.5L194 62L197.2 67.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><text x="58" y="118" text-anchor="middle" fill="var(--muted)" font-size="13">metal A</text><text x="174" y="118" text-anchor="middle" fill="var(--muted)" font-size="13">metal B</text><text x="116" y="144" text-anchor="middle" font-size="13.4" font-weight="700">high-spin state</text><path d="M298 59L330 40" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/><path d="M330 40L362 59" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/><circle cx="330" cy="40" r="12" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.4"/><text x="330" y="45" text-anchor="middle" font-size="13">O</text><circle cx="272" cy="74" r="30" fill="var(--kaki)" fill-opacity="0.2"/><path d="M252 86V62M248.8 67.5L252 62L255.2 67.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M262 86V62M258.8 67.5L262 62L265.2 67.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M272 86V62M268.8 67.5L272 62L275.2 67.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M282 86V62M278.8 67.5L282 62L285.2 67.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M292 86V62M288.8 67.5L292 62L295.2 67.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><circle cx="388" cy="74" r="30" fill="var(--kaki)" fill-opacity="0.2"/><path d="M368 62V86M364.8 80.5L368 86L371.2 80.5" fill="none" stroke="var(--arrow)" stroke-width="1.6" stroke-linejoin="round"/><path d="M378 62V86M374.8 80.5L378 86L381.2 80.5" fill="none" stroke="var(--arrow)" stroke-width="1.6" stroke-linejoin="round"/><path d="M388 62V86M384.8 80.5L388 86L391.2 80.5" fill="none" stroke="var(--arrow)" stroke-width="1.6" stroke-linejoin="round"/><path d="M398 62V86M394.8 80.5L398 86L401.2 80.5" fill="none" stroke="var(--arrow)" stroke-width="1.6" stroke-linejoin="round"/><path d="M408 62V86M404.8 80.5L408 86L411.2 80.5" fill="none" stroke="var(--arrow)" stroke-width="1.6" stroke-linejoin="round"/><text x="272" y="118" text-anchor="middle" fill="var(--muted)" font-size="13">metal A</text><text x="388" y="118" text-anchor="middle" fill="var(--muted)" font-size="13">metal B</text><text x="330" y="144" text-anchor="middle" font-size="13.4" font-weight="700">broken symmetry</text></svg>

HS :: all spins parallel; BS: up on one metal, down on the other
\(J\) :: \(-(E_{\mathrm{HS}}-E_{\mathrm{BS}})/(\langle S^2\rangle_{\mathrm{HS}}-\langle S^2\rangle_{\mathrm{BS}})\), with \(\hat H=-2J\hat{\mathbf S}_A\hat{\mathbf S}_B\)
sign :: \(J<0\) antiferromagnetic
more exact exchange :: smaller \(|J|\)

## [practice] Check yourself | try first, then open the answer
? What is \(\langle S^2\rangle\) for the high-spin state of two iron(III) ions, each with five unpaired electrons? And approximately for the broken-symmetry state?
: High spin: \(S=5\), so \(5\times6=30\). Broken symmetry: \(S_z=0\), and \(\langle S^2\rangle\approx5\), half of the number of unpaired electrons.
? Two groups report \(J=-90\) and \(J=-180\) cm^-1 for the same compound. What do you check first?
: Whether they use the same Hamiltonian. With \(-J\,\mathbf S_A\mathbf S_B\) the number is twice as large as with \(-2J\,\mathbf S_A\mathbf S_B\).
? Why does the share of exact exchange change \(J\)?
: The coupling runs through the atom between the metals. It depends on how far the unpaired electrons spread to this atom. Functionals without exact exchange spread them too much and give a coupling that is too strong.
