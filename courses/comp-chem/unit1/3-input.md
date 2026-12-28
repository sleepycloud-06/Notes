# What goes into a calculation | five decisions in seven lines

## Anatomy of an input | ORCA and PySCF side by side
Every program needs the same information, whatever its input looks like. Here is a complete input for ORCA. It optimizes a water molecule and calculates its vibrations.

<pre>! PBE0 D4 def2-TZVP Opt Freq TightSCF
<!-- -->
* xyz 0 1
O   0.000   0.000   0.000
H   0.000   0.800   0.600
H   0.000  -0.800   0.600
*</pre>

The line with the exclamation mark holds the recipe and the task. The block between the stars holds the molecule: first the charge and the multiplicity, then one line for each atom with its position in Å. And here is the same information for PySCF, as in the labs:

<pre>from pyscf import gto, dft
mol = gto.M(atom="O 0 0 0; H 0 0.8 0.6; H 0 -0.8 0.6", charge=0, spin=0, basis="def2-tzvp")
mf = dft.RKS(mol)
mf.xc = "pbe0"
mf.disp = "d4"
mf.kernel()</pre>

<svg xmlns="http://www.w3.org/2000/svg" width="452" height="236" viewBox="0 0 452 236" role="img" aria-label="What goes into a calculation and what comes out: atoms and positions, charge, multiplicity, functional, basis set and task go in; energy, geometry, forces, vibrations, orbitals and density come out" font-size="13.5" fill="var(--ink)"><rect x="174" y="79" width="104" height="74" rx="6" fill="var(--surface)" stroke="var(--move)" stroke-width="2.2"/><text x="226" y="104.7" text-anchor="middle" font-size="13.2" font-weight="700">program</text><text x="226" y="120.7" text-anchor="middle" fill="var(--muted)" font-size="13.2">solves for the</text><text x="226" y="136.7" text-anchor="middle" fill="var(--muted)" font-size="13.2">electrons</text><text x="4" y="26" font-size="13" font-weight="700">atoms and positions</text><text x="4" y="41" fill="var(--muted)" font-size="12">which molecule</text><path d="M142 26L169 85.6" fill="none" stroke="var(--muted)" stroke-width="1.1" stroke-linejoin="round"/><path d="M171 90L166.2 85.6L170.8 83.5Z" fill="var(--muted)"/><text x="4" y="71" font-size="13" font-weight="700">charge, multiplicity</text><text x="4" y="86" fill="var(--muted)" font-size="12">electrons and spins</text><path d="M142 71L167.8 99.4" fill="none" stroke="var(--muted)" stroke-width="1.1" stroke-linejoin="round"/><path d="M171 103L165.1 100.2L168.8 96.9Z" fill="var(--muted)"/><text x="4" y="116" font-size="13" font-weight="700">functional</text><text x="4" y="131" fill="var(--muted)" font-size="12">which physics</text><path d="M142 116L166.2 116" fill="none" stroke="var(--muted)" stroke-width="1.1" stroke-linejoin="round"/><path d="M171 116L165 118.5L165 113.5Z" fill="var(--muted)"/><text x="4" y="161" font-size="13" font-weight="700">basis set</text><text x="4" y="176" fill="var(--muted)" font-size="12">how finely described</text><path d="M142 161L167.8 132.6" fill="none" stroke="var(--muted)" stroke-width="1.1" stroke-linejoin="round"/><path d="M171 129L168.8 135.1L165.1 131.8Z" fill="var(--muted)"/><text x="4" y="206" font-size="13" font-weight="700">task</text><text x="4" y="221" fill="var(--muted)" font-size="12">energy, Opt, Freq</text><path d="M142 206L169 146.4" fill="none" stroke="var(--muted)" stroke-width="1.1" stroke-linejoin="round"/><path d="M171 142L170.8 148.5L166.2 146.4Z" fill="var(--muted)"/><path d="M281 90L315.5 32.1" fill="none" stroke="var(--muted)" stroke-width="1.1" stroke-linejoin="round"/><path d="M318 28L317.1 34.4L312.8 31.9Z" fill="var(--muted)"/><text x="325" y="32" font-size="13.2">energy</text><path d="M281 103L314.3 76" fill="none" stroke="var(--muted)" stroke-width="1.1" stroke-linejoin="round"/><path d="M318 73L314.9 78.7L311.8 74.8Z" fill="var(--muted)"/><text x="325" y="77" font-size="13.2">best geometry</text><path d="M281 116L313.2 117.7" fill="none" stroke="var(--muted)" stroke-width="1.1" stroke-linejoin="round"/><path d="M318 118L311.9 120.2L312.1 115.2Z" fill="var(--muted)"/><text x="325" y="122" font-size="13.2">vibrations, spectra</text><path d="M281 129L314.5 159.8" fill="none" stroke="var(--muted)" stroke-width="1.1" stroke-linejoin="round"/><path d="M318 163L311.9 160.8L315.3 157.1Z" fill="var(--muted)"/><text x="325" y="167" font-size="13.2">orbitals, density</text><path d="M281 142L315.7 203.8" fill="none" stroke="var(--muted)" stroke-width="1.1" stroke-linejoin="round"/><path d="M318 208L312.9 204L317.3 201.5Z" fill="var(--muted)"/><text x="325" y="212" font-size="13.2">charges, dipole</text></svg>
!cap Five decisions go in. If one of them is wrong, everything on the right is wrong, and usually no error message appears.

### 讲解: 输入文件就是五个决定
不管用什么程序，输入的都是同样的五件事：**原子和坐标、电荷与多重度、泛函、基组、任务**。ORCA 里感叹号那一行写“配方和任务”，两个星号之间写分子。

要注意一个坑：ORCA 写的是**多重度**（2S+1），PySCF 的 `spin` 写的是**未成对电子数**（2S）。水在 ORCA 里是 1，在 PySCF 里是 0。

## Where the coordinates come from | never type a large molecule
For three atoms you can write the positions by hand. For anything else, take a structure from somewhere.

- **Draw it** in Avogadro and let it clean up the shape. Good for organic molecules.
- **From a name or a SMILES** text with RDKit: a few lines of Python, good for many molecules at once.
- **From a crystal structure.** Good for metal complexes. X-ray places hydrogen atoms about 0.1 Å too close to their neighbors, so optimize at least them.
- **From a first, cheap calculation.** xTB improves a rough structure in seconds.

The start does not need to be accurate, but it must be the right molecule in the right shape. The program goes downhill from where you put it. A chair stays a chair, and a wrong stereocenter stays wrong. Always look at the structure before you start and after you finish.

### 讲解: 初始结构决定你落进哪个山谷
程序只会下坡，不会翻山。初始结构是船式环己烷，优化完很可能还是（扭）船式；手性画反了，结果也是反的。所以**开始前看一眼，结束后再看一眼**，用 Avogadro 打开确认：原子数对不对、键连对不对、手性对不对。

## Charge and multiplicity | how many electrons, and which spins
The program knows the nuclei from your atoms. You must tell it how many electrons there are, through the **charge**, and how many of them are unpaired, through the **multiplicity**.

Two paired electrons have opposite spins, ↑↓, and cancel. Each unpaired electron adds ½ to the total spin \(S\). The multiplicity is \(2S+1\), or simply the number of unpaired electrons plus one.

!copy **multiplicity = number of unpaired electrons + 1**

<svg xmlns="http://www.w3.org/2000/svg" width="452" height="132" viewBox="0 0 452 132" role="img" aria-label="Multiplicity: water has all electrons paired, multiplicity 1; the methyl radical one unpaired electron, 2; oxygen two, 3; iron(III) with five unpaired electrons, 6" font-size="13.5" fill="var(--ink)"><text x="50" y="20" text-anchor="middle" font-size="13" font-weight="700">H<tspan dy="3.1" font-size="9.6">2</tspan><tspan dy="-3.1">O</tspan></text><path d="M35 58L65 58" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><path d="M45.4 67.5V48.5M42.2 54L45.4 48.5L48.6 54" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M54.6 48.5V67.5M51.4 62L54.6 67.5L57.8 62" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><text x="50" y="90" text-anchor="middle" fill="var(--muted)" font-size="12.5">all paired</text><text x="50" y="114" text-anchor="middle" fill="var(--move)" font-size="13.2">multiplicity 1</text><text x="142" y="20" text-anchor="middle" font-size="13" font-weight="700">CH<tspan dy="3.1" font-size="9.6">3</tspan><tspan dy="-3.1"> radical</tspan></text><path d="M131 58L153 58" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><path d="M142 67.5V48.5M138.8 54L142 48.5L145.2 54" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><text x="142" y="90" text-anchor="middle" fill="var(--muted)" font-size="12.5">1 unpaired</text><text x="142" y="114" text-anchor="middle" fill="var(--move)" font-size="13.2">multiplicity 2</text><text x="246" y="20" text-anchor="middle" font-size="13" font-weight="700">O<tspan dy="3.1" font-size="9.6">2</tspan></text><path d="M221.5 58L243.5 58" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><path d="M232.5 67.5V48.5M229.3 54L232.5 48.5L235.7 54" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M248.5 58L270.5 58" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><path d="M259.5 67.5V48.5M256.3 54L259.5 48.5L262.7 54" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><text x="246" y="90" text-anchor="middle" fill="var(--muted)" font-size="12.5">2 unpaired</text><text x="246" y="114" text-anchor="middle" fill="var(--move)" font-size="13.2">multiplicity 3</text><text x="374" y="20" text-anchor="middle" font-size="13" font-weight="700">Fe<tspan dy="-4.7" font-size="9.6">3+</tspan><tspan dy="4.7">, high spin</tspan></text><path d="M309 58L331 58" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><path d="M320 67.5V48.5M316.8 54L320 48.5L323.2 54" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M336 58L358 58" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><path d="M347 67.5V48.5M343.8 54L347 48.5L350.2 54" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M363 58L385 58" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><path d="M374 67.5V48.5M370.8 54L374 48.5L377.2 54" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M390 58L412 58" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><path d="M401 67.5V48.5M397.8 54L401 48.5L404.2 54" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M417 58L439 58" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><path d="M428 67.5V48.5M424.8 54L428 48.5L431.2 54" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><text x="374" y="90" text-anchor="middle" fill="var(--muted)" font-size="12.5">5 unpaired</text><text x="374" y="114" text-anchor="middle" fill="var(--move)" font-size="13.2">multiplicity 6</text></svg>

One test catches most mistakes. An even number of electrons needs an odd multiplicity (1, 3, 5), and an odd number needs an even one (2, 4, 6). If the numbers do not fit, the program stops. But if they fit and are still wrong, it calculates another state without a word.

### Worked example: Count for the superoxide ion, {O2-}
1. **Electrons:** two oxygen atoms bring 16, the charge −1 adds one, which makes 17.
2. **Odd number,** so the multiplicity must be even. The simplest choice is 2.
3. **Think:** {O2} has two unpaired electrons in its two π^∗ orbitals. The extra electron pairs with one of them, and one stays alone. So the multiplicity is **2**, and the input line is `* xyz -1 2`.

### 讲解: 多重度怎么数
多重度 = **未成对电子数 + 1**。普通有机分子全部配对，写 1；自由基写 2；O_2 有两个未成对电子，写 3；高自旋 Fe(III) 有五个，写 6。

检查口诀：**电子数是偶数，多重度是奇数；电子数是奇数，多重度是偶数。** 不符合时程序会报错；符合但选错了（例如把 O_2 写成 1），程序照样给你结果，只是算的是另一个电子态，能量高出二十多 kcal/mol。

## Recipe and task | what the words in the first line mean
The **functional** (PBE0) decides how the electrons avoid each other. The **basis set** (def2-TZVP) decides how finely their orbitals are drawn. **D4** adds the weak attraction between distant parts of a molecule, which most functionals miss. Together they are the **level of theory**, written as PBE0-D4/def2-TZVP.

The task says what to do with it.

!copy
| Task | ORCA | What you get |
|---|---|---|
| Single point | nothing, or `SP` | the energy at this structure |
| Optimization | `Opt` | the nearest valley |
| Vibrations | `Freq` | spectrum, zero-point energy, free energy |
| Both | `Opt Freq` | the usual start of every project |

A good default for your first months in ORCA is the single word `r2SCAN-3c`. It stands for a functional, a basis set and corrections that were adjusted to each other. It is fast and reliable for structures. Units 6 and 9 tell you when to take something else.

### 讲解: “理论水平”就是配方
**泛函/基组**合起来叫理论水平，例如 PBE0-D4/def2-TZVP：PBE0 是泛函，D4 是色散校正，def2-TZVP 是基组。写论文、记笔记都要写全。

刚开始不知道选什么时，ORCA 里直接写 `! r2SCAN-3c Opt Freq`，一个词就包含了泛函、基组和校正，速度快、结构可靠，是很好的默认选择。

## Common confusions | why each one is tempting
- **“Charge 0 is always fine for an organic molecule.”** Amino acids, carboxylates and ammonium ions in water carry charges. Look at the real form at the pH of the experiment.
- **“The multiplicity of oxygen is 1, since all molecules pair their electrons.”** {O2} is the famous exception, with multiplicity 3. Metals and radicals are others.
- **“`spin=1` in PySCF is a singlet.”** `spin` is the number of unpaired electrons, so this is a doublet.
- **“Opt gives the most stable shape.”** It gives the nearest valley. Finding the deepest one needs a search (Unit 7).

## [copy] In your notebook | drawings first, then the why
### Five decisions
1. atoms and positions: look at them
2. charge and multiplicity: count the electrons
3. functional (with dispersion)
4. basis set
5. task: `Opt Freq`
### Multiplicity
<svg xmlns="http://www.w3.org/2000/svg" width="452" height="132" viewBox="0 0 452 132" role="img" aria-label="Multiplicity: water has all electrons paired, multiplicity 1; the methyl radical one unpaired electron, 2; oxygen two, 3; iron(III) with five unpaired electrons, 6" font-size="13.5" fill="var(--ink)"><text x="50" y="20" text-anchor="middle" font-size="13" font-weight="700">H<tspan dy="3.1" font-size="9.6">2</tspan><tspan dy="-3.1">O</tspan></text><path d="M35 58L65 58" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><path d="M45.4 67.5V48.5M42.2 54L45.4 48.5L48.6 54" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M54.6 48.5V67.5M51.4 62L54.6 67.5L57.8 62" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><text x="50" y="90" text-anchor="middle" fill="var(--muted)" font-size="12.5">all paired</text><text x="50" y="114" text-anchor="middle" fill="var(--move)" font-size="13.2">multiplicity 1</text><text x="142" y="20" text-anchor="middle" font-size="13" font-weight="700">CH<tspan dy="3.1" font-size="9.6">3</tspan><tspan dy="-3.1"> radical</tspan></text><path d="M131 58L153 58" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><path d="M142 67.5V48.5M138.8 54L142 48.5L145.2 54" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><text x="142" y="90" text-anchor="middle" fill="var(--muted)" font-size="12.5">1 unpaired</text><text x="142" y="114" text-anchor="middle" fill="var(--move)" font-size="13.2">multiplicity 2</text><text x="246" y="20" text-anchor="middle" font-size="13" font-weight="700">O<tspan dy="3.1" font-size="9.6">2</tspan></text><path d="M221.5 58L243.5 58" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><path d="M232.5 67.5V48.5M229.3 54L232.5 48.5L235.7 54" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M248.5 58L270.5 58" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><path d="M259.5 67.5V48.5M256.3 54L259.5 48.5L262.7 54" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><text x="246" y="90" text-anchor="middle" fill="var(--muted)" font-size="12.5">2 unpaired</text><text x="246" y="114" text-anchor="middle" fill="var(--move)" font-size="13.2">multiplicity 3</text><text x="374" y="20" text-anchor="middle" font-size="13" font-weight="700">Fe<tspan dy="-4.7" font-size="9.6">3+</tspan><tspan dy="4.7">, high spin</tspan></text><path d="M309 58L331 58" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><path d="M320 67.5V48.5M316.8 54L320 48.5L323.2 54" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M336 58L358 58" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><path d="M347 67.5V48.5M343.8 54L347 48.5L350.2 54" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M363 58L385 58" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><path d="M374 67.5V48.5M370.8 54L374 48.5L377.2 54" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M390 58L412 58" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><path d="M401 67.5V48.5M397.8 54L401 48.5L404.2 54" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M417 58L439 58" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><path d="M428 67.5V48.5M424.8 54L428 48.5L431.2 54" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><text x="374" y="90" text-anchor="middle" fill="var(--muted)" font-size="12.5">5 unpaired</text><text x="374" y="114" text-anchor="middle" fill="var(--move)" font-size="13.2">multiplicity 6</text></svg>

rule :: unpaired electrons + 1
test :: even number of electrons -> odd multiplicity
ORCA :: `* xyz charge multiplicity`
PySCF :: `spin` = unpaired electrons

## [practice] Check yourself | try first, then open the answer
? Write the ORCA line `* xyz charge multiplicity` for (a) benzene, (b) the methyl radical, (c) the ammonium ion, (d) {O2}, (e) the hydroxide ion.
: (a) `* xyz 0 1`; (b) `* xyz 0 2`, with 9 electrons, one of them alone; (c) `* xyz 1 1`; (d) `* xyz 0 3`; (e) `* xyz -1 1`.
? What is wrong with this job for the ethyl radical, {C2H5}? First line `! PBE0 D4 def2-TZVP Opt Freq`, second line `* xyz 0 1`.
: The ethyl radical has 2 × 6 + 5 = 17 electrons, an odd number. They cannot all be paired, so a multiplicity of 1 is impossible, and ORCA stops with an error. Correct is `* xyz 0 2`.
? You take the structure of an iron complex from a crystal structure and calculate it with charge 0. The paper says it was crystallized with two chloride ions outside the complex. What do you change?
: The two chloride ions carry the charge −2, so the complex itself has the charge **+2**. With charge 0 you would add two electrons that are not there, and they would go into orbitals that should be empty. Then count the d electrons of the metal to find the multiplicity (Unit 12).

**思路** 晶体结构里总电荷要为零。先看复合物外面有几个反离子，就知道配离子的电荷；再由氧化态数 d 电子，判断自旋。
