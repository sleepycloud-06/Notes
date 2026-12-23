# The ladder | what each family knows about the density

## Five rungs | each one is told a little more
LDA knows only one thing about a point in the molecule: the density there. Better functionals are told more. John Perdew called the resulting order Jacob's ladder, which leads from the world of Hartree up to the heaven of chemical accuracy.

<svg xmlns="http://www.w3.org/2000/svg" width="446" height="286" viewBox="0 0 446 286" role="img" aria-label="Five rungs of functionals: LDA knows the density, GGA also its gradient, meta-GGA the kinetic energy density, hybrids add exact exchange, double hybrids add a part from the empty orbitals" font-size="13.5" fill="var(--ink)"><rect x="16" y="25" width="414" height="34" rx="6" fill="var(--surface)" stroke="var(--move)" stroke-width="1.5"/><text x="28" y="47" font-weight="700">double hybrid</text><text x="136" y="47" font-size="13.2">+ empty orbitals (MP2)</text><text x="420" y="47" text-anchor="end" fill="var(--muted)" font-size="12.6">B2PLYP, revDSD-PBEP86</text><path d="M36 59L36 71" fill="none" stroke="var(--muted)" stroke-width="1.6" stroke-linejoin="round"/><path d="M410 59L410 71" fill="none" stroke="var(--muted)" stroke-width="1.6" stroke-linejoin="round"/><rect x="16" y="71" width="414" height="34" rx="6" fill="var(--surface)" stroke="var(--move)" stroke-width="1.5"/><text x="28" y="93" font-weight="700">hybrid</text><text x="136" y="93" font-size="13.2">+ exact exchange</text><text x="420" y="93" text-anchor="end" fill="var(--muted)" font-size="12.6">B3LYP, PBE0, ωB97M-V</text><path d="M36 105L36 117" fill="none" stroke="var(--muted)" stroke-width="1.6" stroke-linejoin="round"/><path d="M410 105L410 117" fill="none" stroke="var(--muted)" stroke-width="1.6" stroke-linejoin="round"/><rect x="16" y="117" width="414" height="34" rx="6" fill="var(--surface)" stroke="var(--arrow)" stroke-width="1.5"/><text x="28" y="139" font-weight="700">meta-GGA</text><text x="136" y="139" font-size="13.2">+ kinetic energy density <tspan font-style="italic">τ</tspan></text><text x="420" y="139" text-anchor="end" fill="var(--muted)" font-size="12.6">r2SCAN, B97M-V</text><path d="M36 151L36 163" fill="none" stroke="var(--muted)" stroke-width="1.6" stroke-linejoin="round"/><path d="M410 151L410 163" fill="none" stroke="var(--muted)" stroke-width="1.6" stroke-linejoin="round"/><rect x="16" y="163" width="414" height="34" rx="6" fill="var(--surface)" stroke="var(--arrow)" stroke-width="1.5"/><text x="28" y="185" font-weight="700">GGA</text><text x="136" y="185" font-size="13.2">+ slope of the density ∇ρ</text><text x="420" y="185" text-anchor="end" fill="var(--muted)" font-size="12.6">PBE, BLYP</text><path d="M36 197L36 209" fill="none" stroke="var(--muted)" stroke-width="1.6" stroke-linejoin="round"/><path d="M410 197L410 209" fill="none" stroke="var(--muted)" stroke-width="1.6" stroke-linejoin="round"/><rect x="16" y="209" width="414" height="34" rx="6" fill="var(--surface)" stroke="var(--arrow)" stroke-width="1.5"/><text x="28" y="231" font-weight="700">LDA</text><text x="136" y="231" font-size="13.2">the density <tspan font-style="italic">ρ</tspan></text><text x="420" y="231" text-anchor="end" fill="var(--muted)" font-size="12.6">SVWN</text><text x="28" y="16" fill="var(--muted)" font-size="13">more knowledge, better results, higher cost</text><text x="223" y="272" text-anchor="middle" fill="var(--muted)" font-size="13">each rung uses everything below it</text></svg>

Climbing the ladder has a price in computer time, and it improves the results **on average**. It does not guarantee a better result for your molecule.

## Second rung: the slope | GGA
LDA treats every point as part of a uniform gas. In reality the density falls steeply near a nucleus and in the outer region of an atom. A **generalized gradient approximation**, GGA, also uses the slope of the density, \(\nabla\rho\). It multiplies the exchange of LDA by a factor \(F\) that grows with the steepness \(s\):

!copy \(\displaystyle E_x^{\mathrm{GGA}}=\int\rho\,\varepsilon_x(\rho)\,F(s)\,d\mathbf r\)

<svg xmlns="http://www.w3.org/2000/svg" width="430" height="226" viewBox="0 0 430 226" role="img" aria-label="Enhancement factor of exchange: LDA is constant at 1, PBE rises with the steepness of the density and stays below 1.804" font-size="13.5" fill="var(--ink)"><path d="M56 164.2H414" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="168.6" text-anchor="end" fill="var(--muted)" font-size="12.5">1</text><path d="M56 132.6H414" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="137" text-anchor="end" fill="var(--muted)" font-size="12.5">1.2</text><path d="M56 101H414" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="105.4" text-anchor="end" fill="var(--muted)" font-size="12.5">1.4</text><path d="M56 69.4H414" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="73.8" text-anchor="end" fill="var(--muted)" font-size="12.5">1.6</text><path d="M56 37.8H414" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="42.2" text-anchor="end" fill="var(--muted)" font-size="12.5">1.8</text><path d="M56 180L56 184" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="56" y="197" text-anchor="middle" fill="var(--muted)" font-size="12.5">0</text><path d="M145.5 180L145.5 184" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="145.5" y="197" text-anchor="middle" fill="var(--muted)" font-size="12.5">1</text><path d="M235 180L235 184" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="235" y="197" text-anchor="middle" fill="var(--muted)" font-size="12.5">2</text><path d="M324.5 180L324.5 184" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="324.5" y="197" text-anchor="middle" fill="var(--muted)" font-size="12.5">3</text><path d="M414 180L414 184" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="414" y="197" text-anchor="middle" fill="var(--muted)" font-size="12.5">4</text><path d="M56 16V180H414" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><text x="235" y="219" text-anchor="middle" fill="var(--muted)" font-size="13">how steeply the density changes, <tspan font-style="italic">s</tspan></text><text x="54" y="11" fill="var(--muted)" font-size="13">exchange compared with LDA</text><path d="M56 164.2C57.3 164.2 61.1 164.1 63.6 163.9 66.2 163.8 68.7 163.5 71.2 163.2 73.8 162.9 76.3 162.5 78.9 162 81.4 161.5 83.9 160.9 86.5 160.3 89 159.7 91.5 159 94.1 158.2 96.6 157.5 99.2 156.6 101.7 155.8 104.2 154.9 106.8 153.9 109.3 153 111.9 152 114.4 151 116.9 149.9 119.5 148.9 122 147.8 124.6 146.7 127.1 145.5 129.6 144.4 132.2 143.2 134.7 142.1 137.2 140.9 139.8 139.7 142.3 138.5 144.9 137.3 147.4 136 149.9 134.8 152.5 133.6 155 132.4 157.6 131.2 160.1 129.9 162.6 128.7 165.2 127.5 167.7 126.3 170.3 125.1 172.8 123.9 175.3 122.7 177.9 121.5 180.4 120.3 183 119.2 185.5 118 188 116.9 190.6 115.7 193.1 114.6 195.6 113.5 198.2 112.4 200.7 111.3 203.3 110.2 205.8 109.1 208.3 108.1 210.9 107.1 213.4 106 216 105 218.5 104 221 103 223.6 102.1 226.1 101.1 228.7 100.2 231.2 99.3 233.7 98.3 236.3 97.4 238.8 96.6 241.3 95.7 243.9 94.8 246.4 94 249 93.1 251.5 92.3 254 91.5 256.6 90.7 259.1 90 261.7 89.2 264.2 88.4 266.7 87.7 269.3 87 271.8 86.3 274.4 85.6 276.9 84.9 279.4 84.2 282 83.5 284.5 82.9 287 82.2 289.6 81.6 292.1 81 294.7 80.3 297.2 79.7 299.7 79.2 302.3 78.6 304.8 78 307.4 77.5 309.9 76.9 312.4 76.4 315 75.8 317.5 75.3 320.1 74.8 322.6 74.3 325.1 73.8 327.7 73.3 330.2 72.8 332.8 72.3 335.3 71.9 337.8 71.4 340.4 71 342.9 70.5 345.4 70.1 348 69.7 350.5 69.3 353.1 68.9 355.6 68.5 358.1 68.1 360.7 67.7 363.2 67.3 365.8 66.9 368.3 66.5 370.8 66.2 373.4 65.8 375.9 65.5 378.5 65.1 381 64.8 383.5 64.4 386.1 64.1 388.6 63.8 391.1 63.5 393.7 63.2 396.2 62.9 398.8 62.6 401.3 62.3 403.8 62 406.4 61.7 408.9 61.4 412.7 61 414 60.8" fill="none" stroke="var(--move)" stroke-width="2.4" stroke-linejoin="round"/><path d="M56 164.2L414 164.2" fill="none" stroke="var(--kaki)" stroke-width="2.2" stroke-linejoin="round"/><text x="315.6" y="157.9" fill="var(--kaki)">LDA</text><text x="244" y="69.4" fill="var(--move)">PBE</text><text x="100.8" y="176" text-anchor="middle" fill="var(--muted)" font-size="13">bonds</text><text x="342.4" y="176" text-anchor="middle" fill="var(--muted)" font-size="13">tails of atoms</text></svg>

Follow the consequence for a bond. In the steep tails of atoms, exchange becomes stronger, and the energy goes down. In a molecule there is less tail, because the space between the atoms is filled evenly. So the atoms gain more than the molecule, and the bond energy becomes smaller. This is the direction in which LDA needed a correction: for {N2} it falls from 267 to 244 kcal/mol, and the measured value is 228.

### 讲解: 梯度修正到底修了什么
LDA 只看一点的密度。**GGA** 还看密度变化得多快（梯度）：变化越陡，交换越强（增强因子 F(s) > 1）。

孤立原子的“尾巴”很陡，分子里原子之间的密度较平，所以原子得到的稳定化更多，键能随之**减小**。正好纠正了 LDA 键能偏大的毛病（N_2：267 → 244，实验 228）。

## Third rung: single, metallic or weak | meta-GGA
The third rung adds the **kinetic energy density** \(\tau=\frac12\sum_i|\nabla\phi_i|^2\). Together with the density and its slope it tells the functional what kind of place it looks at. A bond or a lone pair, where one orbital dominates, has a small \(\tau\). A metal, where many orbitals overlap, has a large one. The functional can treat each case with a different formula.

The functional **SCAN** (2015) was built to obey all 17 exact conditions known for a functional of this kind. **r2SCAN** (2020) is a smoother version that is easier for the grid. It is the best starting point without exact exchange today.

## Fourth rung: a portion of exact exchange | hybrids
Hartree–Fock makes bonds too weak, and GGAs make them too strong. In 1993 Becke proposed to mix them:

!copy \(\displaystyle E_{xc}^{\mathrm{hybrid}}=a\,E_x^{\mathrm{exact}}+(1-a)\,E_x^{\mathrm{GGA}}+E_c^{\mathrm{GGA}}\)

PBE0 takes \(a=25\%\), with an argument from perturbation theory. B3LYP takes 20%, from a fit to measured energies. For {N2} Hartree–Fock gives 115 kcal/mol, PBE 244, and PBE0 225.

The mixture is more than a compromise between two wrong numbers. It reduces the most important error of the lower rungs, the self-interaction (section 3). It costs the calculation of exact exchange, which makes hybrids several times slower.

## Fifth rung: the empty orbitals | double hybrids
A **double hybrid** also replaces a part of the correlation by an MP2-like term, which uses the empty orbitals. On average these are the most accurate functionals. They cost as much as MP2, need larger basis sets, and fail where MP2 fails: when the gap is small.

### 讲解: 五级台阶，每级多知道一点
1. **LDA**：只知道密度 ρ
2. **GGA**：加上密度的斜率 ∇ρ（PBE、BLYP）
3. **meta-GGA**：加上动能密度 τ，能分辨“共价键 / 金属 / 弱作用”（r2SCAN）
4. **杂化**：混入一部分精确交换（B3LYP 20%，PBE0 25%）
5. **双杂化**：再混入一部分 MP2 相关，用到空轨道（B2PLYP）

越往上平均越准、越贵。但“平均更准”不等于“对你的分子更准”。

### Worked example: One bond on every rung
The bond energy of {H2} and {N2} in kcal/mol, with a large basis set:

| Functional | Rung | {H2} | {N2} |
|---|---|---|---|
| LDA | 1 | 113.1 | 267.4 |
| PBE | 2 | 104.7 | 243.8 |
| r2SCAN | 3 | 107.7 | 220.3 |
| PBE0 | 4 | 104.5 | 225.5 |
| B3LYP | 4 | 110.3 | 229.8 |
| measured | | 109.5 | 228.4 |

Read down the columns. From rung 1 to rung 2 the error falls by half or more for {N2}. After that there is no smooth march to the right answer. B3LYP looks perfect here, and that is no wonder, because such molecules were used to fit it.

## Common confusions | why each one is tempting
- **“A higher rung is always better.”** For {H2}, r2SCAN beats PBE0. For a metal surface a hybrid can be worse than PBE. The ladder orders averages.
- **“GGA corrects LDA a little.”** For bond energies the change is as large as a weak bond.
- **“More exact exchange means closer to the exact result.”** With 100% exact exchange and GGA correlation the results become bad again, because exchange and correlation of a GGA fit together and cancel each other's errors.

## [copy] In your notebook | drawings first, then the why
### The ladder
<svg xmlns="http://www.w3.org/2000/svg" width="446" height="286" viewBox="0 0 446 286" role="img" aria-label="Five rungs of functionals: LDA knows the density, GGA also its gradient, meta-GGA the kinetic energy density, hybrids add exact exchange, double hybrids add a part from the empty orbitals" font-size="13.5" fill="var(--ink)"><rect x="16" y="25" width="414" height="34" rx="6" fill="var(--surface)" stroke="var(--move)" stroke-width="1.5"/><text x="28" y="47" font-weight="700">double hybrid</text><text x="136" y="47" font-size="13.2">+ empty orbitals (MP2)</text><text x="420" y="47" text-anchor="end" fill="var(--muted)" font-size="12.6">B2PLYP, revDSD-PBEP86</text><path d="M36 59L36 71" fill="none" stroke="var(--muted)" stroke-width="1.6" stroke-linejoin="round"/><path d="M410 59L410 71" fill="none" stroke="var(--muted)" stroke-width="1.6" stroke-linejoin="round"/><rect x="16" y="71" width="414" height="34" rx="6" fill="var(--surface)" stroke="var(--move)" stroke-width="1.5"/><text x="28" y="93" font-weight="700">hybrid</text><text x="136" y="93" font-size="13.2">+ exact exchange</text><text x="420" y="93" text-anchor="end" fill="var(--muted)" font-size="12.6">B3LYP, PBE0, ωB97M-V</text><path d="M36 105L36 117" fill="none" stroke="var(--muted)" stroke-width="1.6" stroke-linejoin="round"/><path d="M410 105L410 117" fill="none" stroke="var(--muted)" stroke-width="1.6" stroke-linejoin="round"/><rect x="16" y="117" width="414" height="34" rx="6" fill="var(--surface)" stroke="var(--arrow)" stroke-width="1.5"/><text x="28" y="139" font-weight="700">meta-GGA</text><text x="136" y="139" font-size="13.2">+ kinetic energy density <tspan font-style="italic">τ</tspan></text><text x="420" y="139" text-anchor="end" fill="var(--muted)" font-size="12.6">r2SCAN, B97M-V</text><path d="M36 151L36 163" fill="none" stroke="var(--muted)" stroke-width="1.6" stroke-linejoin="round"/><path d="M410 151L410 163" fill="none" stroke="var(--muted)" stroke-width="1.6" stroke-linejoin="round"/><rect x="16" y="163" width="414" height="34" rx="6" fill="var(--surface)" stroke="var(--arrow)" stroke-width="1.5"/><text x="28" y="185" font-weight="700">GGA</text><text x="136" y="185" font-size="13.2">+ slope of the density ∇ρ</text><text x="420" y="185" text-anchor="end" fill="var(--muted)" font-size="12.6">PBE, BLYP</text><path d="M36 197L36 209" fill="none" stroke="var(--muted)" stroke-width="1.6" stroke-linejoin="round"/><path d="M410 197L410 209" fill="none" stroke="var(--muted)" stroke-width="1.6" stroke-linejoin="round"/><rect x="16" y="209" width="414" height="34" rx="6" fill="var(--surface)" stroke="var(--arrow)" stroke-width="1.5"/><text x="28" y="231" font-weight="700">LDA</text><text x="136" y="231" font-size="13.2">the density <tspan font-style="italic">ρ</tspan></text><text x="420" y="231" text-anchor="end" fill="var(--muted)" font-size="12.6">SVWN</text><text x="28" y="16" fill="var(--muted)" font-size="13">more knowledge, better results, higher cost</text><text x="223" y="272" text-anchor="middle" fill="var(--muted)" font-size="13">each rung uses everything below it</text></svg>

GGA :: steep density gets more exchange, atoms gain, bonds get weaker
meta-GGA :: \(\tau\) tells a bond from a metal
hybrid :: 20 to 25% exact exchange against self-interaction
double hybrid :: MP2 part, needs a gap and a large basis set
### Warning
average :: better on average, not for each molecule

## [practice] Check yourself | try first, then open the answer
? Place these on the ladder: BLYP, TPSS, PBE0, revDSD-PBEP86, SVWN. (TPSS uses \(\tau\).)
: SVWN 1, BLYP 2, TPSS 3, PBE0 4, revDSD-PBEP86 5.
? The bond energy of {N2} is 115 with Hartree–Fock and 244 with PBE. Which value do you expect for a hybrid with 25% exact exchange, if the bond energy depended linearly on the share? Compare with PBE0.
: Hartree–Fock has no correlation, so take PBE correlation with exact exchange for the other end. If you nevertheless interpolate between the two numbers, \(244-0.25\times129=212\). PBE0 gives 225.5. The difference shows how much the correlation adds: PBE0 keeps all of the PBE correlation.
? Why does the gradient correction change the energies of atoms more than those of molecules?
: The correction acts where the density changes quickly compared to its size, above all in the tails. An atom is surrounded by tail on all sides. In a molecule, the tails that point toward each other have been replaced by a smooth bond.
