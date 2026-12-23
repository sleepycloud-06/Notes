# Lab 1: Water from start to finish | `lab01_water.py` · less than a minute of computing, one hour of thinking

## The task | four steps, one script
You start with a rough guess of the water molecule, with bonds that are too long, and go through the four standard steps. Before you run anything, write down three guesses: Will the bond get shorter? How many vibrations will there be? In what range of cm^-1 do you expect them? (You have seen infrared spectra of O–H groups.)

<pre>cd Notes/labs/comp-chem
conda activate cc
python lab01_water.py</pre>

The heart of the script is short. The function `dft_method` holds the recipe, and `relax` moves the atoms downhill:

<pre>guess = molecule("O 0 0 0;  H 0 0.80 0.60;  H 0 -0.80 0.60", basis="def2-tzvp", charge=0, unpaired=0)
first = dft_method(guess, functional="pbe0", dispersion="d4").run()
print(f"guess        E = {first.e_tot:.6f} Eh   r = {distance(guess, 0, 1):.4f} A   angle = {angle(guess, 1, 0, 2):.1f} deg")
<!-- -->
# 2. Let the atoms move downhill until the forces vanish
water = relax(dft_method(guess))
mf = dft_method(water).run()
print(f"optimized    E = {mf.e_tot:.6f} Eh   r = {distance(water, 0, 1):.4f} A   angle = {angle(water, 1, 0, 2):.1f} deg")
print(f"the guess was {(first.e_tot - mf.e_tot) * KCAL:.2f} kcal/mol too high")
<!-- -->
# 3. The second derivatives of the energy give the vibrations
waves, _ = vibrations(mf)
print("vibrations  ", "  ".join(f"{w:.0f}" for w in waves), "cm-1")
print(f"zero-point energy  {waves.sum() / 2 / CM * KCAL:.2f} kcal/mol")</pre>

### 讲解: 这个实验要练什么
四步：猜一个结构 -> 算一个能量 -> 优化 -> 算振动。以后算任何分子都是这四步。运行前先写下猜测：键会变长还是变短？有几个振动？波数大概多少？

非线性分子有 3N−6 个振动，水有 3 个。

## What you should see | PBE0-D4/def2-TZVP
<pre>guess        E = -76.374471 Eh   r = 1.0000 A   angle = 106.3 deg
optimized    E = -76.377487 Eh   r = 0.9595 A   angle = 105.1 deg
the guess was 1.89 kcal/mol too high
vibrations   1623  3852  3960 cm-1
zero-point energy  13.49 kcal/mol
dipole moment      2.07 D
orbital energies   -522.5  -28.3  -14.9  -10.9  -8.9 eV (occupied)</pre>

The last digits may differ a little on your computer. Now compare with the measured molecule.

| Water | PBE0-D4/def2-TZVP | r2SCAN-3c | measured |
|---|---|---|---|
| O–H bond (Å) | 0.9595 | 0.9616 | 0.958 |
| angle H–O–H | 105.1° | 104.1° | 104.5° |
| bend (cm^-1) | 1623 | 1648 | 1595 (1649) |
| symmetric stretch | 3852 | 3818 | 3657 (3832) |
| asymmetric stretch | 3960 | 3936 | 3756 (3943) |
| dipole moment (D) | 2.07 | 1.85 | 1.855 |

**The structure** is right to a few thousandths of an Å and about half a degree. This is typical, and it is why chemists trust DFT structures.

**The vibrations** seem to be 5% too high for the stretches. But the program assumes that every bond is a perfect spring. A real bond gets softer when it is stretched. In the brackets are the measured values after this effect has been taken out, and the agreement is then within 1 or 2%. So the comparison was unfair, not the calculation bad. Unit 7 returns to this.

**The dipole moment** of the first column is 12% too large, and this is a real error. It comes from the basis set, not from the functional: def2-TZVP has no functions for the thin outer part of the electron cloud. In Lab 4 you repair it.

### 讲解: 怎么读这张表
**结构**：键长差千分之几 Å，很正常，DFT 的结构通常可信。

**频率**：伸缩振动看起来高了 5%，但程序假设键是理想弹簧（谐振子），真实的键拉长时会变软。括号里是扣除这个效应后的实验值，比较之下只差 1% 到 2%。**比较之前先确认两边是同一个量。**

**偶极矩**：偏大 12%，这是真的误差，来源是基组缺少描述外层稀薄电子云的弥散函数，第 4 单元会修好它。

## The same in ORCA | input file, not run for these notes
The folder `orca` holds two inputs: `lab01_water.inp` with the recipe r2SCAN-3c, and `lab01_water_pbe0.inp` with the method of the script. ORCA needs a personal registration, so these inputs were checked against the manual but not run here.

<pre>cd orca
orca lab01_water.inp &gt; lab01_water.out
grep "FINAL SINGLE POINT" lab01_water.out | tail -1</pre>

What to expect: the r2SCAN-3c energy of the optimized molecule should be close to **−76.4184 hartree**, which another program (Psi4) gives for the same method. The PBE0-D4 energy should agree with your PySCF result to about 0.0001 hartree. Both are good tests that your installation works.

## [copy] In your notebook | the record of this lab
### Water
structure :: 0.960 Å, 105.1° (measured 0.958 Å, 104.5°)
vibrations :: harmonic values are about 5% above measured O–H stretches
dipole :: 2.07 D (measured 1.86): the basis set lacks diffuse functions
### What to remember
1. Four steps: guess, energy, optimize, vibrations.
2. Compare the same quantities: harmonic with harmonic.
3. A property can be wrong although the structure is right.

## [practice] Check yourself | questions about your own numbers
? The guess was 1.89 kcal/mol higher than the optimized structure, although the bond was only 0.04 Å too long. Is this a lot?
: It is about three times \(RT\), so yes. Bonds are stiff. This is why energies must be calculated at optimized structures, and why two energies can be compared only if both structures were optimized with the same method.
? Change the script to hydrogen sulfide, {H2S} (S–H 1.34 Å, angle 92°). Predict first: bond longer or shorter, stretch higher or lower than in water? Then run it.
: Replace the atoms by `S 0 0 0; H 0 0.96 0.93; H 0 -0.96 0.93`. The S–H bond is longer and weaker, because sulfur is larger, so the stretches lie much lower, near 2700 cm^-1 (measured 2615 and 2626), and the bend is near 1200 (measured 1183). If your numbers are 4 to 5% above the measured ones, this is again the springs.
? Zero-point energy is half the sum of all vibrations. Check the 13.49 kcal/mol of the output from the three wavenumbers.
: (1623 + 3852 + 3960)/2 = 4718 cm^-1. Divided by 219,475 this is 0.02150 Eh, times 627.51 gives **13.49 kcal/mol**. Even at absolute zero, water holds this much energy in its vibrations.
? Why would it be wrong to say “PBE0 is bad for dipole moments” after this lab?
: You changed only one thing at a time in your head, but the recipe has several parts. The error came from the basis set. With diffuse functions the same functional gives 1.86 D (Lab 4). To blame the functional, you must first make sure that the basis set is large enough.

**思路** 这是全课反复出现的逻辑：误差有好几个来源（结构、基组、泛函、比较对象）。先把别的来源排除，才能怪泛函。
