# Lab 3: Write your own Hartree–Fock | `lab03_scf.py` and `lab03_h2_curve.py` · 30 lines of Python

## Your own SCF program | read it line by line
PySCF delivers the integrals. Everything else is yours. Read the function slowly and find each formula of section 2 in it.

<pre>def my_scf(mol, show=False, steps=60):
    S = mol.intor("int1e_ovlp")                               # overlap of the basis functions
    T, V = mol.intor("int1e_kin"), mol.intor("int1e_nuc")     # kinetic energy, attraction to the nuclei
    eri = mol.intor("int2e")                                  # (pq|rs), repulsion between two charge clouds
    H = T + V
    pairs = mol.nelectron // 2
    P = np.zeros_like(H)                                      # first guess: no electrons at all
    old = 0.0
    for step in range(1, steps):
        J = np.einsum("pqrs,rs-&gt;pq", eri, P)                  # Coulomb: the cloud of all electrons
        K = np.einsum("prqs,rs-&gt;pq", eri, P)                  # exchange: only between equal spins
        F = H + J - K / 2
        E = 0.5 * np.sum(P * (H + F)) + mol.energy_nuc()
        energies, C = eigh(F, S)                              # F C = S C e
        occupied = C[:, :pairs]
        P = 2 * occupied @ occupied.T                         # new density matrix
        if show:
            print(f"  step {step:2d}   E = {E:.8f}   change {E - old: .1e}")
        if abs(E - old) &lt; 1e-9 and step &gt; 1:
            break
        old = E
    return E, energies, C, P</pre>

`np.einsum` adds up products of tables over repeated letters. The line for `J` reads: multiply \((pq|rs)\) with \(P_{rs}\) and sum over \(r\) and \(s\). The line for `K` is the same with two letters exchanged, and this is really all the difference between Coulomb and exchange.

### 讲解: 三十行就是一个量子化学程序
对照第 2 节：`H = T + V` 是不变的单电子部分；`J`、`K` 由密度矩阵和双电子积分缩并得到；`F = H + J - K/2`；`eigh(F, S)` 解广义特征值问题；取最低的几个轨道拼出新的 `P`；能量不变就停。

`np.einsum("pqrs,rs->pq", eri, P)` 的意思是对重复的下标 r、s 求和。J 和 K 的区别只是下标换了位置。

把 `J - K/2` 换成 `J + Vxc`，就是一个 DFT 程序，第 5 单元你会这样做。

## What you should see | the numbers of section 3 and a loop that settles
<pre>H2, STO-3G, 0.7414 A
  overlap S12 = 0.6590   H11 = -1.1201   H12 = -0.9577   1/R = 0.7138
  (11|11) = 0.7746   (11|22) = 0.5695   (12|12) = 0.2967   (11|12) = 0.4438
  E = -1.116684   orbital energies -0.5780 and 0.6697   coefficients 0.5490 and 1.2108
<!-- -->
water, def2-SVP
  step  1   E = 9.18953376   change  9.2e+00
  step  2   E = -68.93305087   change -7.8e+01</pre>

The first part repeats the hand calculation of section 3. In the second part the loop starts without any electrons. The first energies are wild, because nothing shields the nuclei. Then the error shrinks by a factor of 3 in every round, and after 27 rounds the result agrees with PySCF to \(2\times10^{-10}\) hartree.

Your program is slow and simple, but it is not an approximation of the real one. It does the same thing.

## Pull {H2} apart | the second program
<pre>   R/A     RHF       UHF       exact    &lt;S2&gt; of UHF    (kcal/mol, relative to two H atoms)
   0.50    -39.96    -39.96    -63.54    0.000
   0.60    -72.66    -72.66    -96.57    0.000
   0.70    -83.12    -83.12   -107.55    0.000
   0.74    -83.68    -83.68   -108.38    0.000
   0.80    -82.00    -82.00   -107.17    0.000
   0.90    -74.74    -74.74   -100.90    0.000
   1.00    -64.28    -64.28    -91.70    0.000
   1.10    -52.28    -52.28    -81.26    0.000
   1.20    -39.69    -39.69    -70.56    0.000
   1.30    -27.07    -28.41    -60.20    0.229
   1.50     -2.94    -14.49    -41.76    0.578
   1.75     23.91     -6.24    -24.34    0.799
   2.00     46.72     -2.69    -13.07    0.903
   2.50     81.56     -0.50     -3.18    0.977
   3.00    105.33     -0.09     -0.69    0.995
   4.00    132.55     -0.00     -0.03    1.000
   5.00    145.50     -0.00     -0.00    1.000</pre>

These are the curves of section 5. In the program, one trick makes UHF find the right solution. The starting guess puts the spin-up electron on the left atom and the spin-down electron on the right. If both spins start in the same place, they stay there, and UHF gives the same poor energy as RHF. A program finds the nearest solution, not the best one.

### 讲解: 初始猜测决定收敛到哪个解
UHF 要找到“一边一个电子”的解，必须在**初始猜测**里就把 α 放左边、β 放右边。如果两种自旋从同样的位置出发，它们会一直保持相同，UHF 就退化成 RHF。

以后算双自由基、反铁磁耦合的金属时要记住：SCF 收敛到的是离起点最近的解，不一定是能量最低的解。

## Things to try | change one thing, predict first
1. Replace `F = H + J - K / 2` by `F = H + J`. What happens to the energy of {H2}? Why is it so high?
2. Mix the old density into the new one, `P = 0.7 * P_new + 0.3 * P`. Does water need more or fewer rounds?
3. Use the ion {HeH+} instead of {H2} (`He 0 0 0; H 0 0 0.774`, charge 1). On which atom is the larger coefficient?
4. In the second program, use the basis set `sto-3g`. Which of the three curves changes most?

## [copy] In your notebook | the record of this lab
### The program in six steps
1. S, H and (pq|rs) from the library
2. P = 0
3. J and K from P; F = H + J − K/2
4. solve FC = SCε
5. P from the lowest orbitals
6. back to 3 until E is constant
### Results
{H2}, STO-3G :: −1.1167 hartree, as by hand
water, def2-SVP :: −75.96098 hartree, 27 rounds
{H2} at 4 Å :: RHF +133, UHF 0, exact 0 kcal/mol

## [practice] Check yourself | questions about your own numbers
? Without exchange, `F = H + J`, the energy of {H2} in STO-3G rises from −1.117 to about −0.44 hartree. Explain the size of the change.
: For two electrons in one orbital the exchange cancels exactly the self-repulsion, which is half of the matrix element of \(\mathbf J\). Without it each electron also repels itself. The repulsion energy doubles from \(J=0.674\) to about 1.35, so the total rises by 0.67 hartree. This is what a mean field without exchange does, and it shows how large the self-interaction is.
? The error in the loop for water shrinks by a factor of 3 per round. How many rounds are needed to go from \(10^{-3}\) to \(10^{-9}\)?
: \(\log(10^6)/\log3=12.6\), so 13 rounds. In the output the change of the energy falls from about \(2\times10^{-3}\) in round 13 to \(4\times10^{-10}\) in round 27.
? Why does your program need the overlap matrix in `eigh(F, S)`, when an ordinary eigenvalue problem has no \(\mathbf S\)?
: The basis functions sit on different atoms and are not perpendicular to each other. The normalization of an orbital, \(\mathbf c^T\mathbf{Sc}=1\), contains the overlap. Leave \(\mathbf S\) out, and the orbitals are not normalized and the number of electrons is wrong.
