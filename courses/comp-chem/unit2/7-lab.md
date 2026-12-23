# Lab 2: Solve it on a grid | `lab02_grid.py` · a few seconds of computing

## One function solves them all | the program
You now solve the Schrödinger equation yourself. The whole solver is six lines. It cuts the axis into points, writes the kinetic energy as the pattern −1, 2, −1, puts the potential on the diagonal, and asks for the lowest eigenvalues.

<pre>def solve(potential, left, right, points=2000, mass=1.0, states=4):
    """Energies and wavefunctions of a particle in the given potential, with psi = 0 at both ends."""
    x = np.linspace(left, right, points + 2)[1:-1]
    h = x[1] - x[0]
    diagonal = 1 / (mass * h&#42;&#42;2) + potential(x)               # -1/2m d2/dx2 becomes the pattern  -1  2  -1
    neighbors = np.full(points - 1, -1 / (2 * mass * h&#42;&#42;2))
    energy, psi = eigh_tridiagonal(diagonal, neighbors, select="i", select_range=(0, states - 1))
    return x, energy, psi / np.sqrt(h)</pre>

The script then uses it for a box, for the HCl molecule and for the hydrogen atom, by changing nothing but the potential. For hydrogen there is one trick. If the wave depends only on the distance, the function \(u(r)=r\,\psi(r)\) obeys the one-dimensional equation with \(V=-1/r\), and it is zero at the nucleus.

### 讲解: 换个势能就是换个体系
整个求解器只有几行：取点，写三对角矩阵，求特征值。**换一个势能函数，就换了一个物理问题**：盒子、弹簧、Morse 势、氢原子，全用同一个 `solve`。

氢原子的技巧：令 \(u=r\psi\)，三维球对称问题就变成一维问题，而且边界条件是 u(0)=0。这和 Math 185 里解方程时换变量是同一个思路。

## What you should see | four problems, one solver
<pre>box, L = 10 bohr      n   grid       exact
                      1   0.049348   0.049348
                      2   0.197392   0.197392
                      3   0.444131   0.444132
                      4   0.789566   0.789568
<!-- -->
HCl, steps between levels in cm-1
  spring: 2991  2991  2991
  Morse:  2871  2751  2631    (measured first step: 2886)
<!-- -->
hydrogen s states     n   grid       exact
                      1   -0.49999   -0.50000
                      2   -0.12500   -0.12500
                      3   -0.05556   -0.05556
  the 1s electron is most often found at r = 1.00 bohr; its average distance is 1.50 bohr
<!-- -->
one Gaussian for hydrogen: best b = 0.2829, E = -0.42441 hartree (exact -0.5; 47 kcal/mol too high)</pre>

**The box** agrees with the exact formula to six decimals for the lowest state. The error grows for higher states, because a wave with more wiggles needs more points.

**HCl:** the spring has even steps of 2991 cm^-1. The Morse curve gives 2871 for the first step and then smaller and smaller ones. The measured value is 2886. So a simple formula with three numbers explains most of the difference between a harmonic calculation and a real spectrum.

**Hydrogen:** the energies −1/2, −1/8 and −1/18 come out of a matrix that knows nothing about quantum numbers.

**The Gaussian** confirms section 5.

## Things to try | change one thing, predict first
1. Make the box twice as long. By what factor do the energies change?
2. Use only 20 points instead of 2000. Which states suffer first?
3. Put a small wall into the middle of the box, `lambda x: 2.0 * (abs(x - 5) < 0.5)`. The first two energies move together. Look at the two waves and explain it.
4. Change the hydrogen potential to `-2 / r`. Which atom or ion is this?

### 讲解: 第三题是化学键的雏形
在盒子中间加一堵墙，就成了两个相邻的小盒子。最低的两个能级会靠得很近：一个是左右**同号**的组合，一个是**异号**的组合。墙越低，两边“交流”越强，两个能级分得越开。

这就是成键轨道和反键轨道，也是双势阱里隧穿现象的起点。

## [copy] In your notebook | the record of this lab
### One solver
kinetic energy :: pattern −1, 2, −1 on the grid, divided by \(2h^2\)
potential :: on the diagonal
energies :: eigenvalues of the matrix
### Results
box, L = 10 :: 0.0493 hartree, exact to 6 decimals
HCl :: spring 2991, Morse 2871, measured 2886 cm^-1
hydrogen :: −0.5, −0.125, −0.0556
one Gaussian :: −0.424, 47 kcal/mol too high

## [practice] Check yourself | questions about your own numbers
? With a wall of height 2 hartree in the middle of the box, the two lowest energies are nearly equal. What do the two waves look like, and what are they called in chemistry?
: Both have a hump in the left half and one in the right half. In the lower state the humps have the same sign, in the upper state the opposite sign, with a node in the middle. They are the bonding and the antibonding combination of two “atoms”. The splitting is small, because the wall lets little of the wave through.
? Why does the grid method not work for a water molecule?
: One electron in three dimensions already needs about 100 × 100 × 100 points. Ten electrons that repel each other would need this to the tenth power. The way out has two parts: treat each electron in the average field of the others (Unit 3), and replace the grid points by a small number of good functions (Unit 4).
? Your Morse calculation gives the steps 2871, 2751 and 2631. By how much does each step shrink, and where will the ladder end?
: Each step is 120 cm^-1 smaller than the one before. After about 2871/120 ≈ 24 steps the step size is zero, and there the bond breaks. A spring would go on forever.
