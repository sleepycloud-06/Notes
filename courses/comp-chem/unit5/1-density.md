# The density is enough | why three coordinates can hold all the information

## What the density is | a cloud you can measure
Take a small box at the point \(\mathbf r\) in a molecule and ask how many electrons are in it on average. Divide by the volume of the box, and you have the **electron density** \(\rho(\mathbf r)\). It is a simple function of three coordinates. If you add it up over all space, you get the number of electrons:

!copy \(\int\rho(\mathbf r)\,d\mathbf r=N\)

The density is real in every sense. X-rays are scattered by it, and a crystal structure is nothing but a map of its peaks. The wavefunction, in contrast, lives in \(3N\) dimensions, and nobody has ever measured it.

<svg xmlns="http://www.w3.org/2000/svg" width="446" height="250" viewBox="0 0 446 250" role="img" aria-label="Electron density along the axis of carbon monoxide on a logarithmic scale: a sharp peak at each nucleus, higher and steeper at oxygen" font-size="13.5" fill="var(--ink)"><path d="M56 173.7H430" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="178.1" text-anchor="end" fill="var(--muted)" font-size="12.5">0.01</text><path d="M56 143.3H430" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="147.7" text-anchor="end" fill="var(--muted)" font-size="12.5">0.1</text><path d="M56 113H430" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="117.4" text-anchor="end" fill="var(--muted)" font-size="12.5">1</text><path d="M56 82.7H430" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="87.1" text-anchor="end" fill="var(--muted)" font-size="12.5">10</text><path d="M56 52.3H430" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="56.7" text-anchor="end" fill="var(--muted)" font-size="12.5">100</text><path d="M180.7 204L180.7 208" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="180.7" y="221" text-anchor="middle" fill="var(--muted)" font-size="12.5">C</text><path d="M296.2 204L296.2 208" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="296.2" y="221" text-anchor="middle" fill="var(--muted)" font-size="12.5">O</text><path d="M56 16V204H430" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><text x="243" y="243" text-anchor="middle" fill="var(--muted)" font-size="13">along the axis of the CO molecule</text><text x="54" y="11" fill="var(--muted)" font-size="13">electron density (electrons per bohr<tspan dy="-4.7" font-size="9.6">3</tspan><tspan dy="4.7">)</tspan></text><path d="M61.4 161.4L83.1 150.6L104.8 140.1L121 133L134.6 128.2L148.1 122.6L157.9 109.9L165.5 91.9L171.5 75.6L175.8 63.3L178.5 55.5L180.7 49.7L182.8 55.5L185.5 63.3L189.9 75.4L195.8 91.5L203.4 109.4L213.2 120.9L224 121.9L234.9 120L245.7 117.2L256.6 114.2L264.7 111.9L272.8 107.8L279.9 95.5L285.3 78.3L289.6 62.6L292.9 50.3L294.8 43L296.2 37.9L297.7 43.4L299.9 51.8L303.2 64.1L307.5 79.8L313.5 97.9L321.6 109.1L332.4 114.6L346 122.1L362.2 132.9L381.2 145.8L402.9 160.7L424.6 175.3" fill="none" stroke="var(--move)" stroke-width="2.2" stroke-linejoin="round"/><text x="173.1" y="35.7" text-anchor="end" fill="var(--arrow)" font-size="13">tip: here is a nucleus</text><text x="305.3" y="34.1" fill="var(--arrow)" font-size="13">steeper: more protons</text><text x="238.1" y="96.3" text-anchor="middle" fill="var(--muted)" font-size="13">the bond</text><text x="238.1" y="158.5" text-anchor="middle" fill="var(--muted)" font-size="13">all in all: 14 electrons</text></svg>
!cap Carbon monoxide, calculated. Note the logarithmic scale: at the nuclei the density is hundreds of times higher than in the bond.

### 讲解: 密度是真实可测的
**电子密度** ρ(r)：在 r 附近单位体积里平均有多少个电子，全空间积分等于电子数 N。它只有 3 个变量，X 射线衍射测的就是它。

波函数有 3N 个变量，不可测量。问题是：扔掉波函数、只留下密度，信息够不够？直觉上应该不够，但答案是**够**。

## Read a molecule from its density | a simple argument
Suppose somebody gives you only the density of an unknown molecule. What can you find out?

1. **The number of electrons.** Add up the density.
2. **Where the nuclei are.** At every nucleus the density has a sharp tip, and nowhere else.
3. **Which elements they are.** The steepness of the tip is fixed by the nuclear charge: the density falls off as \(e^{-2Zr}\) close to a nucleus with the charge \(Z\).

So the density tells you the number of electrons, the places of the nuclei and their charges. These are exactly the three things that you need to write down the Hamiltonian. And the Hamiltonian determines everything else: the wavefunction, the energy, the spectrum. Therefore **the density alone determines everything**. The physicist E. Bright Wilson is said to have given this argument on the spot when he first heard of the theorem.

### 讲解: 从密度倒推出整个分子
只给你一张密度图，你能读出：一、**电子数**（积分）；二、**核在哪**（尖点的位置）；三、**是什么元素**（尖点有多陡，由核电荷 Z 决定）。

有了这三样，哈密顿量就写出来了，哈密顿量决定一切：波函数、能量、光谱。所以**密度里藏着全部信息**。这就是 DFT 能成立的根本原因，比严格证明更值得记住。

## The two theorems | Hohenberg and Kohn, 1964
The argument above works for atoms and molecules. Hohenberg and Kohn proved the same for electrons in any external potential \(v(\mathbf r)\), without using tips.

**First theorem: two different potentials can never have the same ground-state density.** The proof takes four lines, and it uses only the variational principle. Suppose that two potentials \(v_1\) and \(v_2\) had the same density \(\rho\), with the wavefunctions \(\psi_1\) and \(\psi_2\) and the energies \(E_1\) and \(E_2\). Use \(\psi_2\) as a guess for the first problem. A guess is always too high, so
\[E_1<E_2+\int\rho\,(v_1-v_2)\,d\mathbf r\]
Use \(\psi_1\) as a guess for the second problem:
\[E_2<E_1+\int\rho\,(v_2-v_1)\,d\mathbf r\]
Add the two lines. The integrals cancel, and what remains is \(E_1+E_2<E_1+E_2\), which is impossible. So the assumption was wrong.

**Second theorem: there is a functional \(E[\rho]\) of the density that has its lowest value at the true density, and this value is the exact energy.** A **functional** is a rule that takes a whole function and returns one number. So in principle you can search among densities instead of wavefunctions.

!copy The energy of the ground state is a functional of the density: \(E=E[\rho]\).

There is one catch, and it is a large one. The theorems say that the functional exists. They do not say what it looks like.

### 讲解: 两个定理各说了什么
**第一定理**：密度 ↔ 外势一一对应。证明用反证法：假设两个不同的势有相同的密度，互相拿对方的波函数当猜测，用两次变分原理，相加得到 E₁+E₂ < E₁+E₂，矛盾。

**第二定理**：存在一个能量泛函 E[ρ]，在真实密度处取最小值，最小值就是精确能量。

**泛函**就是“输入一个函数，输出一个数”的规则。定理只证明了它**存在**，没有告诉我们它的形式。后来六十年的工作，都是在猜这个泛函长什么样。

## Why the direct way fails | a short history
Already in 1927 Thomas and Fermi wrote down a functional. They took the kinetic energy of a uniform gas of electrons, \(\propto\int\rho^{5/3}\), and added the classical attraction and repulsion. It is a beautiful theory with a fatal result: in it no molecule is stable. The error in the kinetic energy is about 10%, and because the kinetic energy is as large as the total energy, this error is dozens of times larger than the energy of a bond. Whoever wants to use the density must find a better way to the kinetic energy. This is what Kohn and Sham did.

## Common confusions | why each one is tempting
- **“DFT is an approximation from the start.”** The theorems are exact. The approximation enters only when you choose a functional for a practical calculation.
- **“The density of the atoms before the bond is formed is enough.”** It must be the density of the ground state of the system in question.
- **“A functional is the same as a function.”** A function takes a number and returns a number. A functional takes a whole function. The integral \(\int\rho\,d\mathbf r\) is a simple example.
- **“The theorem also covers excited states.”** In this form only the ground state. Excited states need an extension (Unit 11).

## [copy] In your notebook | drawings first, then the why
### What the density tells
<svg xmlns="http://www.w3.org/2000/svg" width="446" height="250" viewBox="0 0 446 250" role="img" aria-label="Electron density along the axis of carbon monoxide on a logarithmic scale: a sharp peak at each nucleus, higher and steeper at oxygen" font-size="13.5" fill="var(--ink)"><path d="M56 173.7H430" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="178.1" text-anchor="end" fill="var(--muted)" font-size="12.5">0.01</text><path d="M56 143.3H430" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="147.7" text-anchor="end" fill="var(--muted)" font-size="12.5">0.1</text><path d="M56 113H430" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="117.4" text-anchor="end" fill="var(--muted)" font-size="12.5">1</text><path d="M56 82.7H430" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="87.1" text-anchor="end" fill="var(--muted)" font-size="12.5">10</text><path d="M56 52.3H430" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="56.7" text-anchor="end" fill="var(--muted)" font-size="12.5">100</text><path d="M180.7 204L180.7 208" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="180.7" y="221" text-anchor="middle" fill="var(--muted)" font-size="12.5">C</text><path d="M296.2 204L296.2 208" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="296.2" y="221" text-anchor="middle" fill="var(--muted)" font-size="12.5">O</text><path d="M56 16V204H430" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><text x="243" y="243" text-anchor="middle" fill="var(--muted)" font-size="13">along the axis of the CO molecule</text><text x="54" y="11" fill="var(--muted)" font-size="13">electron density (electrons per bohr<tspan dy="-4.7" font-size="9.6">3</tspan><tspan dy="4.7">)</tspan></text><path d="M61.4 161.4L83.1 150.6L104.8 140.1L121 133L134.6 128.2L148.1 122.6L157.9 109.9L165.5 91.9L171.5 75.6L175.8 63.3L178.5 55.5L180.7 49.7L182.8 55.5L185.5 63.3L189.9 75.4L195.8 91.5L203.4 109.4L213.2 120.9L224 121.9L234.9 120L245.7 117.2L256.6 114.2L264.7 111.9L272.8 107.8L279.9 95.5L285.3 78.3L289.6 62.6L292.9 50.3L294.8 43L296.2 37.9L297.7 43.4L299.9 51.8L303.2 64.1L307.5 79.8L313.5 97.9L321.6 109.1L332.4 114.6L346 122.1L362.2 132.9L381.2 145.8L402.9 160.7L424.6 175.3" fill="none" stroke="var(--move)" stroke-width="2.2" stroke-linejoin="round"/><text x="173.1" y="35.7" text-anchor="end" fill="var(--arrow)" font-size="13">tip: here is a nucleus</text><text x="305.3" y="34.1" fill="var(--arrow)" font-size="13">steeper: more protons</text><text x="238.1" y="96.3" text-anchor="middle" fill="var(--muted)" font-size="13">the bond</text><text x="238.1" y="158.5" text-anchor="middle" fill="var(--muted)" font-size="13">all in all: 14 electrons</text></svg>

area :: number of electrons
tips :: positions of the nuclei
steepness :: nuclear charges
so :: density -> Hamiltonian -> everything
### Hohenberg and Kohn
1 :: one density belongs to one external potential
2 :: \(E[\rho]\) is lowest at the true density
catch :: nobody knows the exact form of \(E[\rho]\)

## [practice] Check yourself | try first, then open the answer
? The density of a molecule adds up to 10 electrons and has three tips: one very steep, two flat and equal. Which molecule is it? What else would you measure to be sure?
: Water: one oxygen nucleus and two hydrogen nuclei, 8 + 1 + 1 = 10. To exclude an ion such as {NH2-}, which also has 10 electrons and three nuclei, look at the steepness of the large tip. Near oxygen the density falls as \(e^{-16r}\), near nitrogen as \(e^{-14r}\).
? In the proof the variational principle is used with the sign “<” and not “≤”. Why is equality impossible?
: Equality would mean that \(\psi_2\) is also a ground state of the first potential. But \(\psi_2\) solves the Schrödinger equation with \(v_2\). A function cannot solve both equations unless the potentials differ only by a constant, and then they count as the same potential.
? Which of these are functionals of the density? (a) \(\rho(0)\), the density at one point; (b) the number of electrons; (c) the exact energy of the ground state; (d) the density at the point \(\mathbf r\), as \(\mathbf r\) varies.
: (a), (b) and (c): each takes the whole density and returns one number. (c) is one because of the theorem, although no formula is known. (d) is the function itself.
