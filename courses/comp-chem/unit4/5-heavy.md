# Heavy atoms and shortcuts | doing less without losing much

## Replace the core | effective core potentials
Platinum has 78 electrons, and 60 of them sit in inner shells that take no part in any chemistry. An **effective core potential** (ECP) replaces them. The nucleus and the inner electrons become one object with a fitted potential, and only the outer 18 electrons are calculated.

<svg xmlns="http://www.w3.org/2000/svg" width="446" height="128" viewBox="0 0 446 128" role="img" aria-label="Platinum has 78 electrons. An effective core potential replaces the 60 inner ones; only 18 are calculated" font-size="13.5" fill="var(--ink)"><circle cx="78" cy="60" r="46" fill="var(--muted)" fill-opacity="0.16"/><circle cx="78" cy="60" r="24" fill="var(--muted)" fill-opacity="0.5"/><text x="78" y="65" text-anchor="middle" font-weight="700">60</text><text x="78" y="28" text-anchor="middle" fill="var(--move)" font-weight="700">18</text><text x="78" y="122" text-anchor="middle" fill="var(--muted)" font-size="12.8">all 78 electrons</text><path d="M140 60L177.6 60" fill="none" stroke="var(--arrow)" stroke-width="1.8" stroke-linejoin="round"/><path d="M184 60L176 63.4L176 56.6Z" fill="var(--arrow)"/><circle cx="250" cy="60" r="46" fill="var(--move)" fill-opacity="0.16"/><circle cx="250" cy="60" r="24" fill="var(--surface)" stroke="var(--muted)" stroke-width="1.3"/><text x="250" y="58" text-anchor="middle" fill="var(--muted)" font-size="11.8">core</text><text x="250" y="71" text-anchor="middle" fill="var(--muted)" font-size="11.8">potential</text><text x="250" y="28" text-anchor="middle" fill="var(--move)" font-weight="700">18</text><text x="250" y="122" text-anchor="middle" fill="var(--muted)" font-size="12.8">only the outer 18</text><text x="312" y="48" fill="var(--muted)" font-size="12.8">fewer electrons</text><text x="312" y="65" fill="var(--muted)" font-size="12.8">to treat; relativity</text><text x="312" y="82" fill="var(--muted)" font-size="12.8">is built in</text></svg>

This saves time, but it has a second advantage. The inner electrons of heavy atoms move at a good fraction of the speed of light, and this changes their orbitals and, through them, the outer ones. This is a **relativistic effect**. It makes gold yellow and mercury liquid. The potentials were fitted to relativistic calculations, so the effect is built in.

The def2 sets use an ECP for all elements beyond krypton, from rubidium on. ORCA adds it automatically with the basis set. In PySCF you must ask for it with `ecp="def2-tzvp"`. If you forget it, the outer functions meet a bare nucleus, and the energy is nonsense.

### 讲解: 有效核势 = 把内层电子换成一个势
重原子的内层电子不参与化学，却占掉大部分计算量。**有效核势（ECP，赝势）**把“原子核 + 内层电子”换成一个拟合好的势，铂从 78 个电子变成 18 个。

附带的好处：重原子内层电子速度接近光速，有**相对论效应**，拟合时已经包含进去了。

def2 基组从 Rb 开始自带 ECP。ORCA 自动加；**PySCF 要手动写 `ecp="def2-tzvp"`**，忘了写结果会完全错误。

## Fit the density | RI, also called density fitting
The slow part of a calculation are the integrals over four functions. The products \(\chi_p\chi_q\) in them are charge clouds, and most of these clouds look alike. So one describes them approximately with a second, helper set of functions, the **auxiliary basis**. Four-center integrals become three-center ones. This trick is called **density fitting** or **RI** (resolution of the identity). It is 5 to 50 times faster, and the error is about 0.01 to 0.1 kcal/mol in relative energies.

You will see it in ORCA outputs, because recent versions use it by default: RI-J for functionals without exact exchange, and RIJCOSX for hybrids. The helper set is called `def2/J`. In PySCF you add `.density_fit()`. Two calculations should agree in this setting before you compare their energies. This is one of the small differences between programs that appear in the fifth decimal.

### 讲解: RI 是“用辅助函数拟合电荷云”
四中心积分里的 \(\chi_p\chi_q\) 就是一团电荷云，用另一组**辅助基函数**去拟合它，四中心变三中心，快 5 到 50 倍，相对能量误差只有 0.01 到 0.1 kcal/mol。

ORCA 默认就开着（纯泛函用 RI-J，杂化用 RIJCOSX），所以输出里会看到 `def2/J`。这不是另一个基组，只是加速用的助手。

## Packages that fit together | composite methods
A small basis set has errors, and many of them are systematic. One can take a modest set, adjust it to one functional, and add small corrections for what is left: one for dispersion, one for borrowed functions. Such a package is a **composite method**. Its name ends in **3c**, for three corrections.

!copy
| Method | Basis inside | Good for |
|---|---|---|
| r2SCAN-3c | triple-zeta, modified | structures, reaction energies, up to a few hundred atoms; the best first choice |
| B97-3c | triple-zeta, modified | the older relative, also good |
| ωB97X-3c | small, with core potentials for all atoms | barriers and weak interactions at low cost |
| HF-3c, PBEh-3c | very small | very large systems, first structures |

You must not add a basis set or a D4 keyword to such a method. Everything is inside. This is also the reason why these methods are safe for beginners. There is less to get wrong.

### 讲解: “3c” 是配好的套餐
**r2SCAN-3c** 这类方法把泛函、改良过的基组、色散校正、BSSE 校正调配在一起，开销接近双 ζ，精度接近大基组。写的时候**不要再加基组或 D4**，套餐里都有了。

做结构优化和初步能量，直接用 r2SCAN-3c；最后的关键能量再换杂化泛函和大基组。

## Common confusions | why each one is tempting
- **“An ECP is a cruder approximation, so all electrons are better.”** For chemistry the ECP is usually the better choice for heavy atoms, because a normal all-electron calculation leaves out relativity.
- **“def2/J is a second, larger basis set for my molecule.”** It only fits charge clouds. The orbitals do not use it.
- **“r2SCAN-3c def2-QZVP must be better than r2SCAN-3c.”** The corrections were fitted to the built-in set. With another one they are wrong.

## [copy] In your notebook | drawings first, then the why
### Heavy atoms
<svg xmlns="http://www.w3.org/2000/svg" width="446" height="128" viewBox="0 0 446 128" role="img" aria-label="Platinum has 78 electrons. An effective core potential replaces the 60 inner ones; only 18 are calculated" font-size="13.5" fill="var(--ink)"><circle cx="78" cy="60" r="46" fill="var(--muted)" fill-opacity="0.16"/><circle cx="78" cy="60" r="24" fill="var(--muted)" fill-opacity="0.5"/><text x="78" y="65" text-anchor="middle" font-weight="700">60</text><text x="78" y="28" text-anchor="middle" fill="var(--move)" font-weight="700">18</text><text x="78" y="122" text-anchor="middle" fill="var(--muted)" font-size="12.8">all 78 electrons</text><path d="M140 60L177.6 60" fill="none" stroke="var(--arrow)" stroke-width="1.8" stroke-linejoin="round"/><path d="M184 60L176 63.4L176 56.6Z" fill="var(--arrow)"/><circle cx="250" cy="60" r="46" fill="var(--move)" fill-opacity="0.16"/><circle cx="250" cy="60" r="24" fill="var(--surface)" stroke="var(--muted)" stroke-width="1.3"/><text x="250" y="58" text-anchor="middle" fill="var(--muted)" font-size="11.8">core</text><text x="250" y="71" text-anchor="middle" fill="var(--muted)" font-size="11.8">potential</text><text x="250" y="28" text-anchor="middle" fill="var(--move)" font-weight="700">18</text><text x="250" y="122" text-anchor="middle" fill="var(--muted)" font-size="12.8">only the outer 18</text><text x="312" y="48" fill="var(--muted)" font-size="12.8">fewer electrons</text><text x="312" y="65" fill="var(--muted)" font-size="12.8">to treat; relativity</text><text x="312" y="82" fill="var(--muted)" font-size="12.8">is built in</text></svg>

ECP :: replaces core electrons; contains relativity
def2 :: ECP from Rb on
PySCF :: write `ecp="def2-tzvp"` yourself
### Faster
RI, density fitting :: helper set fits charge clouds; 5 to 50 times faster
r2SCAN-3c :: complete package: add nothing

## [practice] Check yourself | try first, then open the answer
? How many electrons are calculated for {PtCl4^2-} with def2-TZVP and its ECP? For how many of them does the program need orbitals?
: Platinum brings 18 electrons, four chlorine atoms bring 4 × 17 = 68, and the charge adds 2. That makes 88 electrons in 44 orbitals. Without the ECP there would be 148.
? Iodine has 53 electrons and an ECP that replaces 28. Why is this better than replacing 46 and keeping only the seven valence electrons?
: The shells just below the valence shell (4s, 4p, 4d of iodine) are close enough to feel what the valence electrons do. If they are frozen into the potential, bond lengths suffer. The small core keeps them in the calculation. The price is a few more electrons.
? A friend writes `! r2SCAN-3c D4 def2-TZVP Opt`. What is wrong?
: The method already contains its own basis set and dispersion correction. The two additional words replace or double parts of a carefully balanced package. The right line is `! r2SCAN-3c Opt`.
