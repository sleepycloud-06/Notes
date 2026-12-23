# Lab 5: Write your own DFT | `lab05_helium.py` and `lab05_kohn_sham.py` · a few seconds of computing

## First program: helium from nothing | no library, no basis set
A closed-shell atom looks the same in all directions, so one coordinate is enough: the distance \(r\) from the nucleus. You can put the axis on a fine grid as in [Lab 2](https://sleepycloud-06.github.io/Notes/courses/comp-chem/unit2-quantum-mechanics.html#s7) and solve everything yourself. Here are the two new pieces, the potential of the cloud and the exchange of the uniform gas:

<pre>def hartree(density):
    """Potential of the electron cloud: charge inside r acts as if it sat at the center, each shell outside adds q/r'."""
    shell = 4 * np.pi * r&#42;&#42;2 * density
    inside = np.cumsum(shell) * h - shell * h / 2
    outside = np.cumsum((shell / r)[::-1])[::-1] * h - shell / r * h / 2
    return inside / r + outside
<!-- -->
<!-- -->
def exchange(density):
    """Local density approximation: energy per electron and potential, from the uniform electron gas."""
    eps = -0.75 * (3 * density / np.pi) &#42;&#42; (1 / 3)
    return eps, 4 / 3 * eps</pre>

`hartree` is Gauss's law in two lines. The charge inside the radius \(r\) acts as if it sat in the center. Each shell outside adds its charge divided by its own radius. `exchange` returns two things, the energy per electron and the potential, which is \(\frac43\) of it (section 3).

The loop itself is short:

<pre>        e, u = lowest_orbital(v)
        new = 2 * u&#42;&#42;2 / (4 * np.pi * r&#42;&#42;2)</pre>

Then the program calculates the energy, mixes half of the new density into the old one, and starts again.

### 讲解: 从零写一个氦原子 DFT
因为球对称，只需要半径 r 一个坐标。程序做的事：

1. 由密度算 Hartree 势（高斯定律：里面的电荷当作在中心，外面每一层贡献 q/r'）；
2. 由密度算交换相关势（LDA 公式，直接代入）；
3. 解一个电子的薛定谔方程，取最低轨道，放两个电子；
4. 新旧密度各取一半混合，重复，直到能量不变。

没有基组，没有任何量子化学库。能把这个程序读懂，DFT 对你就不再是黑箱。

## What you should see | four versions of the same atom
<pre>helium atom (hartree)              total     orbital   Hartree   exchange  correlation  steps
  no exchange, no correlation      -1.9517   -0.1850    1.5819    0.0000    0.0000       10
  exact exchange (Hartree-Fock)    -2.8617   -0.9179    2.0515   -1.0258    0.0000       20
  LDA exchange only                -2.7236   -0.5168    1.9739   -0.8528    0.0000        6
  LDA exchange and correlation     -2.8343   -0.5700    1.9953   -0.8615   -0.1109        6
  exact                            -2.9037   -0.9036                                      (minus the measured ionization energy)</pre>

Go through the lines from top to bottom.

1. Without exchange and correlation each electron also repels itself. The energy is far too high.
2. With exact exchange you get the Hartree–Fock result, \(-2.8617\). What remains to the exact value is the correlation energy, \(-0.042\).
3. LDA exchange is too weak (section 4), so the energy is higher than that of Hartree–Fock.
4. LDA correlation is too strong and repairs more than half of the damage. The total is 2.4% too high, and the orbital energy, \(-0.570\) instead of \(-0.904\), is far off, because the potential fades too quickly (section 5).

## Second program: molecules | change one line of Lab 3
Take your Hartree–Fock program and replace \(-\frac12\mathbf K\) by a new matrix \(\mathbf V\). Everything that is new stands in these lines:

<pre>        rho = np.einsum("gp,pq,gq-&gt;g", chi, P, chi)             # the density at every point
        exc, vxc = lda(rho)
        V = np.einsum("gp,g,gq-&gt;pq", chi, w * vxc, chi)         # the new line: V instead of -K/2
        E = np.sum(P * H) + 0.5 * np.sum(P * J) + np.sum(w * rho * exc) + mol.energy_nuc()</pre>

`chi` contains the value of every basis function at every point of the grid. The first line builds the density at each point, the second looks up the energy and the potential, the third integrates the potential between all pairs of basis functions.

<pre>water, LDA, def2-SVP
  mine -75.7907978   PySCF -75.7907978   difference 8e-10   (35 rounds)
  occupied orbitals (eV): -505.6  -24.0  -12.6  -8.3  -6.3    first empty one: 0.8
<!-- -->
the grid: more points, better integrals
  level   points   electrons found    energy
    0       2328   9.996352          -75.775922
    1      10128   9.999948          -75.790764
    3      33704   10.000000          -75.790798
    5      90064   10.000000          -75.790796</pre>

Your program agrees with PySCF to \(8\times10^{-10}\) hartree. You have written a DFT program for molecules.

### 讲解: 从 Hartree–Fock 到 DFT 只改一处
把 Lab 3 的 `- K / 2` 换成 `+ V`。`V` 的算法：先在每个格点上算密度 `rho`，代入 LDA 得到势 `vxc`，再用 `chi` 在格点上积分 \(\int\chi_p\,v_{xc}\,\chi_q\)。

所有“泛函”的差别，都只在 `lda(rho)` 这一个函数里。GGA 还需要密度的梯度，杂化泛函再混进一部分 `K`，其余完全相同。

## The same with a library | the short way
From now on you will let PySCF do this. The whole calculation then has five lines:

<pre>from pyscf import gto, dft
water = gto.M(atom="O 0 0 0; H 0 0.7572 0.5865; H 0 -0.7572 0.5865", basis="def2-svp")
mf = dft.RKS(water)
mf.xc = "lda,pz"
mf.kernel()</pre>

In ORCA it is `! LDA def2-SVP`, followed by the geometry. The energies differ in the third decimal, because ORCA uses another fit for the correlation energy of the gas (VWN).

## Things to try | change one thing, predict first
1. In `helium`, start from a much wider cloud (replace `1.7` by `0.8` twice). Does the result change? Does the number of steps?
2. Set the mixing weight to 1, so that no old density is kept. Does the loop still settle?
3. Calculate the ion {Li+} by changing `-2 / r` to `-3 / r` in the two lines that begin with `v =`. The exact total energy is −7.2799 hartree. Is the relative error of LDA larger or smaller than for helium?
4. In the second program, multiply the exchange by 1.05 in both the energy and the potential. How far does the energy of water move? Compare with the strength of a bond.

## [copy] In your notebook | the record of this lab
### The loop
1. density -> Hartree potential and \(v_{xc}\)
2. solve for the lowest orbitals
3. new density, mix with the old one
4. repeat until the energy is constant
### Helium (hartree)
Hartree–Fock :: −2.8617
LDA :: −2.8343, orbital −0.570
exact :: −2.9037, orbital −0.9036
### Water, LDA, def2-SVP
my program :: −75.7907978, the same as PySCF

## [practice] Check yourself | questions about your own numbers
? In the last line of the output for helium, the exact orbital energy is given as −0.9036. Where does this number come from, if nobody knows the exact functional?
: From the theorem of section 5: the exact energy of the highest orbital is minus the ionization energy, which has been measured. 24.59 eV are 0.9036 hartree.
? The exchange energies of the lines 2 and 4 are −1.0258 and −0.8615. Part of this difference comes from the formula and part from the density. How could you separate the two?
: Put the density of line 2, the Hartree–Fock density, into the LDA formula. This gives −0.884. So 0.142 of the difference comes from the formula and 0.022 from the density, which is too wide in LDA.

**思路** 近似泛函的误差可以分成两部分：公式本身的误差（泛函误差）和用了错误密度的误差（密度误差）。绝大多数情况下前者占主导。
? In your program for molecules, the density matrix is mixed half and half. Why does Lab 3 work without mixing, but DFT needs it more often?
: In DFT the gap between filled and empty orbitals is smaller, so the density reacts more strongly to a change of the potential. Without mixing it overshoots. Mixing makes smaller steps.
