# Lab 15: A liquid on your laptop | `lab15_argon.py` and `lab15_methods.py` · 1 and 4 minutes

## Program 1: liquid argon from scratch | 80 lines, no simulation package
You need only `numpy`. The forces are the heart of the program:

<pre>def forces(x):
    """Lennard-Jones: every pair repels at short distance and attracts at long distance. Periodic box, nearest image."""
    d = x[:, None] - x[None]
    d -= box * np.round(d / box)
    r2 = np.sum(d * d, axis=2)
    np.fill_diagonal(r2, np.inf)
    s6 = np.where(r2 &lt; (box / 2) &#42;&#42; 2, 1 / r2, 0) &#42;&#42; 3
    pull = 24 * (2 * s6 * s6 - s6) / np.where(np.isinf(r2), 1, r2)
    return np.einsum("ij,ijk-&gt;ik", pull, d), 2 * np.sum(s6 * s6 - s6), np.sqrt(r2)</pre>

The line with `np.round` finds the nearest copy of each neighbor in the periodic box. The next lines are the Lennard-Jones energy and its derivative. The loop is velocity Verlet:

<pre>    v += dt / 2 * f                                        # velocity Verlet: half a kick, a drift, half a kick
    x = x + dt * v
    f, u, r = forces(x)
    v += dt / 2 * f
    now = np.sum(v * v) / (3 * n - 3)</pre>

The run starts from a perfect crystal. During the first third a thermostat holds the temperature while the crystal melts. Then it is switched off, and the measurement begins.

### 讲解: 八十行写一个分子动力学程序
核心只有两件事：`forces` 算每对原子的 Lennard-Jones 力（`np.round` 那一行找**最近镜像**，实现周期边界）；主循环是 velocity Verlet。

从晶体开始，加恒温器让它熔化，然后关掉恒温器再测量。256 个氩原子，一分钟就能重现 1964 年 Rahman 的开创性结果。

## What you should see | compare with 1964
<pre>256 atoms, box 23.1 A, time step 8.6 fs, 69 ps measured
energy per atom: drift 3.1e-05 epsilon; potential energy -5.68 epsilon; temperature 93.1 K
first peak of g(r): 3.68 A, height 2.84   (Rahman 1964: 3.7 A)
diffusion constant: 2.38e-5 cm2/s   (Rahman: 2.43e-5)
r/A   g(r)
 2.86  0.00  
 3.33  0.61  #########
 3.80  2.73  #########################################
 4.26  1.37  #####################
 4.73  0.78  ############
 5.20  0.62  #########
 5.66  0.67  ##########
 6.13  0.89  #############
 6.60  1.14  #################
 7.06  1.26  ###################
 7.53  1.16  #################
 8.00  0.96  ##############
 8.47  0.85  #############
 8.93  0.87  #############
 9.40  0.97  ###############
 9.87  1.07  ################
10.33  1.09  ################
10.80  1.05  ################
11.27  0.98  ###############</pre>

The first peak, the depth of the first valley and the diffusion constant agree with the work of Rahman, who used 864 atoms. Your laptop needs one minute.

## Program 2: one torsion, three methods | `lab15_methods.py`
<pre>angle     MMFF94  GFN2-xTB   PBE0-D4   accurate
  180       0.00      0.00      0.00        0.0
  165       0.57      0.38      0.45
  150       1.97      1.30      1.56
  135       3.40      2.27      2.76
  120       3.96      2.72      3.37        3.3
  105       3.28      2.36      2.95
   90       1.96      1.43      1.77
   75       0.98      0.71      0.72
   60       0.84      0.67      0.44        0.6
   45       1.62      1.46      1.18
   30       3.06      2.94      2.79
   15       4.65      4.44      4.64
    0       5.21      5.08      5.29        5.5
time     0.002s    0.038s   15.747s   per point</pre>

These are the curves of section 1. At 120° MMFF94 is 0.7 kcal/mol too high and xTB 0.6 too low. The DFT value at 60° is 0.44, while Lab 7 found 0.61 for the *gauche* form. The functional is the same. The structures are not: here they come from the force field, there from PBE0-D4 itself. A difference of 0.2 kcal/mol is the usual price for structures from a cheaper method.

## Things to try | change one thing, predict first
1. Set `dt = 0.02` in the first program. What happens to the energy? At which step length does the simulation explode?
2. Heat the liquid to 300 K at the same density. How do the peaks of \(g(r)\) and the diffusion constant change?
3. Lower the density to 0.05 of its value at 300 K. Now you have a gas. What does \(g(r)\) look like?
4. In the second program, replace butane by 1,2-difluoroethane, `FCCF`, and ignore the last column, which belongs to butane. In reality the *gauche* form is more stable by about 0.8 kcal/mol. This surprise is called the *gauche* effect. Which of the three methods find it?

## [copy] In your notebook | the record of this lab
### Liquid argon at 94 K
first peak :: 3.68 Å, height 2.84
diffusion :: \(2.4\times10^{-5}\) cm²/s (Rahman: 2.43)
energy drift :: \(3\times10^{-5}\,\varepsilon\) per atom
### Butane
barrier at 120° :: MMFF94 4.0, GFN2-xTB 2.7, PBE0-D4 3.4; accurate 3.3 kcal/mol
time for one energy :: 2 ms, 0.04 s, 16 s

## [practice] Check yourself | questions about your own numbers
? The peak at 3.68 Å is a little closer than the minimum of the Lennard-Jones potential, \(2^{1/6}\sigma=3.82\) Å. Why?
: Each atom has many neighbors that attract each other and press the shell together. The potential minimum is the best distance for two atoms alone.
? The temperature of the measured part is 93.1 K, although the thermostat was set to 94.4. Is this an error?
: No. Without a thermostat the total energy is constant, and the temperature settles at the value that belongs to it. When the thermostat was switched off, a little kinetic energy went into potential energy. For 256 atoms fluctuations of a few percent are normal.
? Why does the program throw away the first 4000 steps?
: They contain the melting of the crystal and the action of the thermostat. They belong to the preparation and not to the liquid in equilibrium.
