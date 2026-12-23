# The shape of the valley | vibrations from second derivatives

## A matrix of springs | the Hessian
Move one atom a little and look at the force on another one. The answer is a second derivative of the energy. All of them together form a matrix with \(3N\) rows and columns, the **Hessian**. It is the complete list of springs between all atoms.

Divide by the masses, because heavy atoms react slowly, and calculate the eigenvectors, as for any symmetric matrix. Each eigenvector is a **normal mode**, a motion in which all atoms swing with the same frequency and pass through the middle at the same time. The eigenvalue gives the wavenumber, with the formula of a single spring:

!copy \(\displaystyle\tilde\nu=\frac1{2\pi c}\sqrt{\frac k\mu}\)

<svg xmlns="http://www.w3.org/2000/svg" width="446" height="172" viewBox="0 0 446 172" role="img" aria-label="The three normal modes of water: bend, symmetric stretch, antisymmetric stretch" font-size="13.5" fill="var(--ink)"><path d="M80 50L36 84" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/><path d="M80 50L124 84" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/><circle cx="80" cy="50" r="13" fill="var(--kaki)" stroke="var(--surface)" stroke-width="1.5"/><circle cx="36" cy="84" r="8.5" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.5"/><circle cx="124" cy="84" r="8.5" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.5"/><path d="M39.9 92.7L44.1 102.2" fill="none" stroke="var(--move)" stroke-width="1.9" stroke-linejoin="round"/><path d="M46.4 107.3L40.8 102.1L46.2 99.7Z" fill="var(--move)"/><path d="M120.1 92.7L115.9 102.2" fill="none" stroke="var(--move)" stroke-width="1.9" stroke-linejoin="round"/><path d="M113.6 107.3L113.8 99.7L119.2 102.1Z" fill="var(--move)"/><path d="M80 36L80 33.6" fill="none" stroke="var(--move)" stroke-width="1.9" stroke-linejoin="round"/><path d="M80 28L82.9 35L77.1 35Z" fill="var(--move)"/><text x="80" y="138" text-anchor="middle" font-size="13">bend</text><text x="80" y="157" text-anchor="middle" fill="var(--muted)" font-size="13">1623 cm<tspan dy="-4.7" font-size="9.6">−1</tspan></text><path d="M223 50L179 84" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/><path d="M223 50L267 84" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/><circle cx="223" cy="50" r="13" fill="var(--kaki)" stroke="var(--surface)" stroke-width="1.5"/><circle cx="179" cy="84" r="8.5" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.5"/><circle cx="267" cy="84" r="8.5" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.5"/><path d="M171.3 89.6L163 95.8" fill="none" stroke="var(--move)" stroke-width="1.9" stroke-linejoin="round"/><path d="M158.4 99.1L162.3 92.6L165.8 97.3Z" fill="var(--move)"/><path d="M274.7 89.6L283 95.8" fill="none" stroke="var(--move)" stroke-width="1.9" stroke-linejoin="round"/><path d="M287.6 99.1L280.2 97.3L283.7 92.6Z" fill="var(--move)"/><path d="M223 36L223 33.6" fill="none" stroke="var(--move)" stroke-width="1.9" stroke-linejoin="round"/><path d="M223 28L225.9 35L220.1 35Z" fill="var(--move)"/><text x="223" y="138" text-anchor="middle" font-size="13">symmetric stretch</text><text x="223" y="157" text-anchor="middle" fill="var(--muted)" font-size="13">3852 cm<tspan dy="-4.7" font-size="9.6">−1</tspan></text><path d="M366 50L322 84" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/><path d="M366 50L410 84" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/><circle cx="366" cy="50" r="13" fill="var(--kaki)" stroke="var(--surface)" stroke-width="1.5"/><circle cx="322" cy="84" r="8.5" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.5"/><circle cx="410" cy="84" r="8.5" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.5"/><path d="M314.3 89.6L306 95.8" fill="none" stroke="var(--move)" stroke-width="1.9" stroke-linejoin="round"/><path d="M301.4 99.1L305.3 92.6L308.8 97.3Z" fill="var(--move)"/><path d="M402.3 78.4L394 72.2" fill="none" stroke="var(--move)" stroke-width="1.9" stroke-linejoin="round"/><path d="M389.4 68.9L396.8 70.7L393.3 75.4Z" fill="var(--move)"/><path d="M380 50L382.4 50" fill="none" stroke="var(--move)" stroke-width="1.9" stroke-linejoin="round"/><path d="M388 50L381 52.9L381 47.1Z" fill="var(--move)"/><text x="366" y="138" text-anchor="middle" font-size="13">antisymmetric stretch</text><text x="366" y="157" text-anchor="middle" fill="var(--muted)" font-size="13">3960 cm<tspan dy="-4.7" font-size="9.6">−1</tspan></text></svg>
!cap The three modes of water, calculated with PBE0-D4 (measured bands: 1595, 3657 and 3756 cm^-1).

Water has three modes. In the bend, both hydrogen atoms move toward each other. In the two stretches the bonds become longer together, or one after the other.

### Worked example: A vibration from three energies
For a diatomic molecule you can do it by hand. PBE0-D4 gives for {N2}:

| Distance (Å) | 1.0695 | 1.0895 | 1.1095 |
|---|---|---|---|
| Energy (hartree) | −109.445371 | −109.446593 | −109.445477 |

1. **The step in bohr:** \(d=0.0200/0.52918=0.03779\).
2. **The second derivative** from the difference of the slopes on both sides: \[k=\frac{E_1-2E_2+E_3}{d^2}=\frac{0.002338}{0.001428}=1.637\ \mathrm{hartree/bohr^2}\] In the usual units these are 2549 N/m, a triple bond.
3. **The reduced mass** is 14.003/2 = 7.0015 u, or 12,763 electron masses.
4. **The wavenumber:** \(\sqrt{1.637/12763}=0.01133\) hartree, times 219,475 is **2486 cm^-1**.

The full calculation with a Hessian gives 2484. The measured harmonic value is 2359.

### 讲解: 频率计算在做什么
动一个原子，看其他原子受的力怎么变，得到所有“弹簧常数”，这个 3N×3N 的矩阵就是 **Hessian**（二阶导数矩阵）。除以质量后对角化：特征向量是**简正模式**（所有原子同频率、同步运动），特征值给出波数。

氮气的例子说明了本质：三个能量点 → 曲率 → 波数。大分子只是把一个数换成一个矩阵。

## An imaginary vibration | a hill instead of a valley
If the energy goes down in some direction, the force constant is negative, and the square root becomes imaginary. Programs print such a vibration as a negative number, for example `-450.3 cm**-1`. It is not a vibration at all. It says: in this direction the structure does not want to stay.

!copy
| Imaginary vibrations | Meaning | What to do |
|---|---|---|
| none | minimum | go on |
| one, large (200i to 2000i) | transition state | look at the motion: is it your reaction? |
| one or more, 20i to 100i, not wanted | often noise or a methyl group that wants to turn | tighter optimization, finer grid; or push the atoms along the motion and optimize again |
| two or more large ones | a hilltop | start again from a structure of lower symmetry |

The program can do nothing about it by itself. You must look at this list in every single calculation.

!copy No structure without a frequency calculation. No frequency calculation without a look at the first line.

### 讲解: 虚频就是“这个方向是下坡”
曲率为负 → 力常数为负 → 开根号得虚数，程序打印成负数。含义：沿这个方向能量会降低。

- 0 个虚频：极小点；
- 1 个大的虚频：过渡态，要用动画确认运动方向对不对；
- 不想要的小虚频（几十 cm^-1）：先怀疑格点和收敛标准，再把结构沿该模式推一下重新优化。

养成习惯：**每个结构都做频率，每次都看虚频个数。**

## Three conditions | when the result is valid
The formula assumes that the slope is zero. So a frequency calculation makes sense only

1. at an **optimized** structure,
2. with exactly the **same method and basis set** that was used for the optimization,
3. with a grid and an SCF that are tight enough for second derivatives.

A Hessian costs about as much as \(3N\) energies, sometimes much more. For large molecules it is the most expensive step of a project, and it is a good reason to use a cheap method such as r2SCAN-3c for structures and vibrations.

## Common confusions | why each one is tempting
- **“One imaginary vibration proves that I found the transition state of my reaction.”** It proves that you found *a* pass. Which valleys it connects is another question (Unit 8).
- **“I optimized with a small basis set and calculated the vibrations with a large one, to be more accurate.”** The structure is not flat for the large basis set, so the result is meaningless.
- **“Each vibration belongs to one bond.”** Normal modes are motions of the whole molecule. Some are concentrated in one bond, such as O–H and C≡N stretches. Those below 1500 cm^-1 are often mixtures.

## [copy] In your notebook | drawings first, then the why
### Normal modes
<svg xmlns="http://www.w3.org/2000/svg" width="446" height="172" viewBox="0 0 446 172" role="img" aria-label="The three normal modes of water: bend, symmetric stretch, antisymmetric stretch" font-size="13.5" fill="var(--ink)"><path d="M80 50L36 84" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/><path d="M80 50L124 84" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/><circle cx="80" cy="50" r="13" fill="var(--kaki)" stroke="var(--surface)" stroke-width="1.5"/><circle cx="36" cy="84" r="8.5" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.5"/><circle cx="124" cy="84" r="8.5" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.5"/><path d="M39.9 92.7L44.1 102.2" fill="none" stroke="var(--move)" stroke-width="1.9" stroke-linejoin="round"/><path d="M46.4 107.3L40.8 102.1L46.2 99.7Z" fill="var(--move)"/><path d="M120.1 92.7L115.9 102.2" fill="none" stroke="var(--move)" stroke-width="1.9" stroke-linejoin="round"/><path d="M113.6 107.3L113.8 99.7L119.2 102.1Z" fill="var(--move)"/><path d="M80 36L80 33.6" fill="none" stroke="var(--move)" stroke-width="1.9" stroke-linejoin="round"/><path d="M80 28L82.9 35L77.1 35Z" fill="var(--move)"/><text x="80" y="138" text-anchor="middle" font-size="13">bend</text><text x="80" y="157" text-anchor="middle" fill="var(--muted)" font-size="13">1623 cm<tspan dy="-4.7" font-size="9.6">−1</tspan></text><path d="M223 50L179 84" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/><path d="M223 50L267 84" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/><circle cx="223" cy="50" r="13" fill="var(--kaki)" stroke="var(--surface)" stroke-width="1.5"/><circle cx="179" cy="84" r="8.5" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.5"/><circle cx="267" cy="84" r="8.5" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.5"/><path d="M171.3 89.6L163 95.8" fill="none" stroke="var(--move)" stroke-width="1.9" stroke-linejoin="round"/><path d="M158.4 99.1L162.3 92.6L165.8 97.3Z" fill="var(--move)"/><path d="M274.7 89.6L283 95.8" fill="none" stroke="var(--move)" stroke-width="1.9" stroke-linejoin="round"/><path d="M287.6 99.1L280.2 97.3L283.7 92.6Z" fill="var(--move)"/><path d="M223 36L223 33.6" fill="none" stroke="var(--move)" stroke-width="1.9" stroke-linejoin="round"/><path d="M223 28L225.9 35L220.1 35Z" fill="var(--move)"/><text x="223" y="138" text-anchor="middle" font-size="13">symmetric stretch</text><text x="223" y="157" text-anchor="middle" fill="var(--muted)" font-size="13">3852 cm<tspan dy="-4.7" font-size="9.6">−1</tspan></text><path d="M366 50L322 84" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/><path d="M366 50L410 84" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/><circle cx="366" cy="50" r="13" fill="var(--kaki)" stroke="var(--surface)" stroke-width="1.5"/><circle cx="322" cy="84" r="8.5" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.5"/><circle cx="410" cy="84" r="8.5" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.5"/><path d="M314.3 89.6L306 95.8" fill="none" stroke="var(--move)" stroke-width="1.9" stroke-linejoin="round"/><path d="M301.4 99.1L305.3 92.6L308.8 97.3Z" fill="var(--move)"/><path d="M402.3 78.4L394 72.2" fill="none" stroke="var(--move)" stroke-width="1.9" stroke-linejoin="round"/><path d="M389.4 68.9L396.8 70.7L393.3 75.4Z" fill="var(--move)"/><path d="M380 50L382.4 50" fill="none" stroke="var(--move)" stroke-width="1.9" stroke-linejoin="round"/><path d="M388 50L381 52.9L381 47.1Z" fill="var(--move)"/><text x="366" y="138" text-anchor="middle" font-size="13">antisymmetric stretch</text><text x="366" y="157" text-anchor="middle" fill="var(--muted)" font-size="13">3960 cm<tspan dy="-4.7" font-size="9.6">−1</tspan></text></svg>

Hessian :: matrix of second derivatives, all springs between all atoms
mode :: eigenvector, after division by the masses
wavenumber :: \(\frac1{2\pi c}\sqrt{k/\mu}\)
### Reading the list
0 imaginary :: minimum
1 large imaginary :: transition state
small unwanted ones :: grid, tighter optimization, push and repeat
conditions :: optimized structure, same method, tight settings

## [practice] Check yourself | try first, then open the answer
? What happens to the three energies in the worked example if you take the slightly wrong middle distance of 1.10 Å? Does the formula still give a useful number?
: The curvature at 1.10 Å can still be calculated, but there the slope is not zero. For a diatomic molecule the number changes only a little, because the curvature falls slowly with the distance. In a larger molecule rotations and vibrations mix when forces remain, and the soft modes become wrong.
? A frequency calculation for a product gives −38, 21 and 45 cm^-1 as the lowest values. Is the structure usable?
: Probably it is close to a minimum on a very flat surface. Repeat the optimization with tighter limits and a finer grid. If the value stays, push the atoms along this motion and optimize again. Do not take the free energy from this run, because the entropy depends strongly on such modes.
? Why does D2O have the same Hessian as {H2O} but other wavenumbers?
: The Hessian contains only the electronic energy, and the electrons do not see the mass of the nuclei. The masses come in afterwards. So one Hessian is enough for all isotopes of a molecule.
