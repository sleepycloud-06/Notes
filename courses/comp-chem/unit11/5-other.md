# Other instruments | a short tour

## One table | what to calculate for which instrument
!copy
| Instrument | What is calculated | Typical accuracy |
|---|---|---|
| infrared | Hessian and dipole derivatives (Unit 7) | 10 to 30 cm^-1 after scaling |
| Raman | Hessian and change of the polarizability | the same |
| UV/Vis | TDDFT | 0.2 to 0.4 eV |
| circular dichroism (CD) | TDDFT with rotatory strengths | sign of the main bands |
| fluorescence | TDDFT at the relaxed excited state | 0.2 to 0.4 eV |
| NMR | shieldings, coupling constants | 1 to 3 ppm (13C), 10% (J) |
| EPR | g tensor, hyperfine coupling | 10 to 20% |
| Mössbauer (iron) | density at the nucleus, field gradient | 0.05 to 0.1 mm/s |
| photoelectron (UPS) | ionization energies by ΔSCF | 0.2 eV |
| XPS | energy of a core hole by ΔSCF | 0.3 eV for shifts |
| X-ray absorption (XANES) | TDDFT from core orbitals | shape, with a constant shift |
| mass spectrometry, ion mobility | shapes and cross sections | 2 to 3% |

### 讲解: 几乎每种谱都能算
这张表的用法：先想清楚仪器测的到底是什么量（二阶导数？响应？能量差？），再选计算方法。

大多数情况下，**绝对值有系统偏差，相对位移很可靠**。所以通用策略是：找一个已知的同类化合物做参照，或者用一组已知化合物拟合一条直线。

## Left or right? | the absolute configuration from CD
Two mirror images absorb the same light, but left- and right-circular light differently. The difference is the circular dichroism spectrum. Its sign turns around for the mirror image. Calculate the spectrum of one form, and compare: if the signs agree, you have this form, and if all signs are opposite, the other one. For flexible molecules the conformers decide everything, because each shape can have a different sign.

## Core electrons | which atom is it?
The binding energy of a 1s electron depends on the surroundings of its atom. In ethyl trifluoroacetate, {CF3COOCH2CH3}, the four carbon atoms give four separate lines in the XPS spectrum, spread over 8 eV. The energy is calculated as a difference: the molecule with a hole in the 1s orbital minus the neutral molecule (ΔSCF). The absolute numbers need relativity and a careful method. The shifts between the atoms of one molecule are easy and accurate.

### Worked example: How many kinds of nitrogen?
A nitrogen-doped carbon material shows two XPS lines, at 398.4 and 401.2 eV. Which kinds of nitrogen are they?

1. **Models:** pyridine-like nitrogen at an edge, pyrrole-like in a ring of five, and “graphitic” nitrogen with three carbon neighbors, each in a flake of about 40 carbon atoms.
2. **Calculate** the 1s energies by ΔSCF for each, and one known molecule (pyridine) as a reference.
3. **Result (example):** relative to pyridine-like nitrogen, pyrrole-like +1.6 and graphitic +2.7 eV.
4. **Assignment:** the measured difference is 2.8 eV. So the lines belong to pyridine-like and graphitic nitrogen.

## Common confusions | why each one is tempting
- **“The program prints a spectrum, so I can compare it directly.”** Know which shift, scale and broadening were used.
- **“A better functional gives a better spectrum.”** The model matters more: conformers, solvent, neighbors in a crystal.
- **“The calculation can assign every band.”** It gives candidates. Bands with a similar calculated position and intensity cannot be told apart.

## [copy] In your notebook | the strategy for every spectrum
### Strategy
1. What does the instrument measure?
2. Which derivative or difference of energies is it?
3. Take a known relative as a reference
4. Compare patterns and shifts, not single numbers
### Examples
CD :: signs decide between mirror images
XPS :: shifts of the 1s level by ΔSCF

## [practice] Check yourself | try first, then open the answer
? Which calculation would you do to find out whether a radical is centered on carbon or on oxygen, if you have an EPR spectrum?
: Optimize both radicals, and calculate the g tensor and the hyperfine couplings. A radical on oxygen has a larger g value, and the couplings to nearby hydrogen atoms differ.
? Why are XPS shifts easier than absolute binding energies?
: The largest errors come from the region close to the nucleus, where the 1s electron moves: relativity and the self-interaction of the core. They are the same for all atoms of one element and cancel in the difference.
? The calculated CD spectrum of the (*R*) form has bands +, −, + from low to high energy. The measured one has −, +, −. What do you conclude, and what do you check first?
: The sample is the (*S*) form. First check that the conformers were searched well and that a second functional gives the same signs.
