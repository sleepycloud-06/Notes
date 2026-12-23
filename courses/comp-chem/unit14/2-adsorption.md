# Molecules on a surface | adsorption energies

## A simple difference | and four questions
Put a molecule on the slab and compare with the separated parts:

!copy \(E_{\mathrm{ads}}=E_{\mathrm{slab+molecule}}-E_{\mathrm{slab}}-E_{\mathrm{molecule}}\)

Negative means bound. (Some authors use the opposite sign. Look at the definition first.) For hydrogen the reference is usually half of an {H2} molecule, because this is what is in the gas. Before you believe the number, answer four questions.

**Where does it sit?** On an fcc(111) face there are four kinds of places: on top of an atom, on a bridge between two, and in two kinds of hollows between three atoms. Try them all.

<svg xmlns="http://www.w3.org/2000/svg" width="446" height="206" viewBox="0 0 446 206" role="img" aria-label="Adsorption sites on an fcc(111) surface: on top, bridge, and two kinds of hollow sites" font-size="13.5" fill="var(--ink)"><circle cx="56" cy="40" r="28" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.4" fill-opacity="0.32"/><circle cx="114" cy="40" r="28" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.4" fill-opacity="0.32"/><circle cx="172" cy="40" r="28" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.4" fill-opacity="0.32"/><circle cx="230" cy="40" r="28" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.4" fill-opacity="0.32"/><circle cx="288" cy="40" r="28" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.4" fill-opacity="0.32"/><circle cx="85" cy="90.2" r="28" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.4" fill-opacity="0.32"/><circle cx="143" cy="90.2" r="28" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.4" fill-opacity="0.32"/><circle cx="201" cy="90.2" r="28" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.4" fill-opacity="0.32"/><circle cx="259" cy="90.2" r="28" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.4" fill-opacity="0.32"/><circle cx="56" cy="140.5" r="28" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.4" fill-opacity="0.32"/><circle cx="114" cy="140.5" r="28" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.4" fill-opacity="0.32"/><circle cx="172" cy="140.5" r="28" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.4" fill-opacity="0.32"/><circle cx="230" cy="140.5" r="28" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.4" fill-opacity="0.32"/><circle cx="288" cy="140.5" r="28" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.4" fill-opacity="0.32"/><circle cx="114" cy="140.5" r="8" fill="var(--move)" stroke="var(--surface)" stroke-width="1.4"/><circle cx="201" cy="40" r="8" fill="var(--arrow)" stroke="var(--surface)" stroke-width="1.4"/><circle cx="114" cy="73.5" r="8" fill="var(--kaki)" stroke="var(--surface)" stroke-width="1.4"/><circle cx="230" cy="73.5" r="8" fill="var(--kaki)" stroke="var(--surface)" stroke-width="1.4"/><text x="114" y="164.5" text-anchor="middle" fill="var(--move)" font-size="13">top</text><text x="334" y="44" fill="var(--move)" font-size="13">top: 1 neighbor</text><text x="334" y="78" fill="var(--arrow)" font-size="13">bridge: 2</text><text x="334" y="112" fill="var(--kaki)" font-size="13">hollow: 3, with or</text><text x="334" y="129" fill="var(--kaki)" font-size="13">without an atom</text><text x="334" y="146" fill="var(--kaki)" font-size="13">right below</text></svg>

**How crowded is it?** Because of the periodic cell, one molecule in a small cell means a dense layer. In a cell of 1 × 1 every surface atom has a neighbor with a molecule (coverage 1), in a cell of 2 × 2 one of four (coverage ¼). Molecules usually repel each other, so the binding is weaker at a high coverage.

**Is it still the same molecule?** {H2} breaks into atoms on platinum. {O2} may stay as a molecule, stretch, or break. Start from different structures.

**Is dispersion included?** For a benzene ring on gold, dispersion is almost the whole binding.

### 讲解: 吸附能的四个问题
公式很简单：吸附后总能 − 干净表面 − 自由分子（负 = 吸附）。但要先问：
1. **位置**：顶位、桥位、两种空位（hcp、fcc），都要试；
2. **覆盖度**：晶胞越小，分子越挤，吸附越弱；
3. **还是原来的分子吗**：H_2 在铂上会解离；
4. **色散**：大分子平躺时几乎全靠它。

不同文献的数字不能直接比较，除非泛函、覆盖度、参考态都相同。

## How accurate is it? | functionals for adsorption
PBE makes the bond between small molecules and metals too strong, by 0.2 to 0.5 eV for CO and O. **RPBE**, a version of PBE made for this purpose, is better for chemical bonds and has no dispersion. **BEEF-vdW** contains dispersion and gives an estimate of its own error. A good study has an error of 0.1 to 0.2 eV, or 2 to 5 kcal/mol. This is more than for molecules, and the reasons are the ones that you know: self-interaction, dispersion, and no better method to check it easily.

A famous puzzle: PBE puts CO on platinum (111) into the hollow, but experiments find it on top of an atom. The energy difference is small, and the functional has it the wrong way round, because it places the empty π* orbital of CO too low.

## From energy to free energy | what the gas loses
A molecule in the gas has much entropy, and on the surface it has little. So \(\Delta G\) of adsorption is much less negative than \(E_{\mathrm{ads}}\):

!copy \(\Delta G_{\mathrm{ads}}=E_{\mathrm{ads}}+\Delta\mathrm{ZPE}-T\Delta S\)

For hydrogen atoms the corrections are nearly the same on all metals, and together they make **+0.24 eV** at room temperature.

### Worked example: At which temperature does CO leave?
CO sits on a metal with \(E_{\mathrm{ads}}=-1.30\) eV. The entropy of CO gas is 198 J/(mol K), and on the surface about 40.

1. The change of the entropy: \(-158\) J/(mol K) \(=-1.64\times10^{-3}\) eV/K.
2. \(\Delta G=0\) at \(T=1.30/(1.64\times10^{-3})=790\) K, for a pressure of 1 bar.
3. At a pressure of \(10^{-9}\) bar, as in a vacuum chamber, the gas has more entropy: \(-R\ln10^{-9}=+172\) J/(mol K). Now \(\Delta S=-330\) J/(mol K) \(=-3.42\times10^{-3}\) eV/K, and \(T=380\) K.
4. So the same surface is covered in a reactor and clean in a vacuum at 500 K. Always ask for the pressure.

## Common confusions | why each one is tempting
- **“The strongest binding is the best.”** For a catalyst it is poison (section 3).
- **“\(E_{\mathrm{ads}}\) from my calculation should be equal to the measured heat of adsorption.”** Compare at the same coverage, and add the vibrations and the heat. The measured heat often falls with the coverage.
- **“The molecule stayed on the bridge site, so this is the best place.”** The optimizer found the nearest valley, as always.

## [copy] In your notebook | drawings first, then the why
### Places on fcc(111)
<svg xmlns="http://www.w3.org/2000/svg" width="446" height="206" viewBox="0 0 446 206" role="img" aria-label="Adsorption sites on an fcc(111) surface: on top, bridge, and two kinds of hollow sites" font-size="13.5" fill="var(--ink)"><circle cx="56" cy="40" r="28" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.4" fill-opacity="0.32"/><circle cx="114" cy="40" r="28" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.4" fill-opacity="0.32"/><circle cx="172" cy="40" r="28" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.4" fill-opacity="0.32"/><circle cx="230" cy="40" r="28" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.4" fill-opacity="0.32"/><circle cx="288" cy="40" r="28" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.4" fill-opacity="0.32"/><circle cx="85" cy="90.2" r="28" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.4" fill-opacity="0.32"/><circle cx="143" cy="90.2" r="28" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.4" fill-opacity="0.32"/><circle cx="201" cy="90.2" r="28" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.4" fill-opacity="0.32"/><circle cx="259" cy="90.2" r="28" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.4" fill-opacity="0.32"/><circle cx="56" cy="140.5" r="28" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.4" fill-opacity="0.32"/><circle cx="114" cy="140.5" r="28" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.4" fill-opacity="0.32"/><circle cx="172" cy="140.5" r="28" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.4" fill-opacity="0.32"/><circle cx="230" cy="140.5" r="28" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.4" fill-opacity="0.32"/><circle cx="288" cy="140.5" r="28" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.4" fill-opacity="0.32"/><circle cx="114" cy="140.5" r="8" fill="var(--move)" stroke="var(--surface)" stroke-width="1.4"/><circle cx="201" cy="40" r="8" fill="var(--arrow)" stroke="var(--surface)" stroke-width="1.4"/><circle cx="114" cy="73.5" r="8" fill="var(--kaki)" stroke="var(--surface)" stroke-width="1.4"/><circle cx="230" cy="73.5" r="8" fill="var(--kaki)" stroke="var(--surface)" stroke-width="1.4"/><text x="114" y="164.5" text-anchor="middle" fill="var(--move)" font-size="13">top</text><text x="334" y="44" fill="var(--move)" font-size="13">top: 1 neighbor</text><text x="334" y="78" fill="var(--arrow)" font-size="13">bridge: 2</text><text x="334" y="112" fill="var(--kaki)" font-size="13">hollow: 3, with or</text><text x="334" y="129" fill="var(--kaki)" font-size="13">without an atom</text><text x="334" y="146" fill="var(--kaki)" font-size="13">right below</text></svg>

\(E_{\mathrm{ads}}\) :: together − slab − molecule; negative = bound
coverage :: 1 × 1 cell: 1; 2 × 2 cell: ¼
error :: 0.1 to 0.2 eV; PBE too strong, RPBE better for CO and O
\(\Delta G\) of H :: \(E_{\mathrm{ads}}+0.24\) eV

## [practice] Check yourself | try first, then open the answer
? Two papers report −0.45 and −0.33 eV for hydrogen on platinum (111). Give two harmless reasons.
: Different coverage (¼ and 1), different functionals (PBE and RPBE), or a different number of layers. The definition of the reference could also differ.
? Convert an error of 0.15 eV into kcal/mol and into a factor of an equilibrium constant at 25 °C.
: 3.5 kcal/mol, or a factor of \(10^{3.5/1.36}\approx350\).
? Why does the adsorption energy of a long flat molecule on a metal say little about how fast it leaves the surface?
: The rate also contains the entropy. A flat molecule can leave step by step, and its many soft motions on the surface matter. The energy alone overestimates the time.
