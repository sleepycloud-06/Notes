# Molecular dynamics | Newton's law in very small steps

## The method in three lines | force, velocity, position
Give every atom a position and a velocity. Calculate the force on each atom from the energy surface. Then Newton's second law tells you where the atoms are a very short time later. Repeat this a million times, and you have a film of the molecules. This is **molecular dynamics**, MD.

The usual recipe is called **velocity Verlet**: half a kick, a drift, half a kick.

1. \(\mathbf v\leftarrow\mathbf v+\frac{\Delta t}{2m}\,\mathbf F\)
2. \(\mathbf r\leftarrow\mathbf r+\Delta t\,\mathbf v\), then new forces \(\mathbf F\)
3. \(\mathbf v\leftarrow\mathbf v+\frac{\Delta t}{2m}\,\mathbf F\)

It is simple, and it has a property that cleverer methods lack: the total energy does not drift away, even after millions of steps.

### 讲解: 分子动力学就是反复用牛顿第二定律
位置 → 力 → 加速度 → 新的速度和位置，每步约 1 飞秒，重复几百万次，就得到分子运动的“电影”。

velocity Verlet：先用旧力踢半步，漂移一整步，算新力，再踢半步。它的优点是长时间不漂移：总能量在小范围内波动，不会越跑越高。

## How long is a step? | the fastest vibration decides
A step must be short compared with the fastest motion. An O–H bond vibrates with about 3600 cm^-1, which is one period in 9 fs. You need at least 10 to 20 steps per period, so \(\Delta t\) is 0.5 to 1 fs. If the bonds to hydrogen are kept rigid, 2 fs are possible. For heavy atoms such as argon, 10 fs are fine.

This is the great problem of the method. A process that takes a microsecond needs a billion steps.

<svg xmlns="http://www.w3.org/2000/svg" width="446" height="168" viewBox="0 0 446 168" role="img" aria-label="Time scales from femtoseconds to seconds, and the reach of DFT dynamics, learned potentials and force fields" font-size="13.5" fill="var(--ink)"><path d="M34 92L442 92" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/><path d="M34 88L34 96" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><text x="34" y="112" text-anchor="middle" fill="var(--muted)" font-size="13">fs</text><path d="M115.6 88L115.6 96" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><text x="115.6" y="112" text-anchor="middle" fill="var(--muted)" font-size="13">ps</text><path d="M197.2 88L197.2 96" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><text x="197.2" y="112" text-anchor="middle" fill="var(--muted)" font-size="13">ns</text><path d="M278.8 88L278.8 96" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><text x="278.8" y="112" text-anchor="middle" fill="var(--muted)" font-size="13">µs</text><path d="M360.4 88L360.4 96" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><text x="360.4" y="112" text-anchor="middle" fill="var(--muted)" font-size="13">ms</text><path d="M442 88L442 96" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><text x="442" y="112" text-anchor="middle" fill="var(--muted)" font-size="13">s</text><text x="71.2" y="78" text-anchor="middle" font-size="13">bond vibration</text><path d="M61.2 82L61.2 90" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="134.6" y="60" text-anchor="middle" font-size="13">water turns</text><path d="M134.6 64L134.6 90" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="235.3" y="78" text-anchor="middle" font-size="13">side chain moves</text><path d="M235.3 82L235.3 90" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="346.8" y="60" text-anchor="middle" font-size="13">protein folds</text><path d="M346.8 64L346.8 90" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><path d="M34 126L170 126" fill="none" stroke="var(--move)" stroke-width="5" stroke-linejoin="round"/><text x="178" y="130.6" fill="var(--move)" font-size="13">DFT</text><path d="M34 142L216.2 142" fill="none" stroke="var(--arrow)" stroke-width="5" stroke-linejoin="round"/><text x="224.2" y="146.6" fill="var(--arrow)" font-size="13">learned potential</text><path d="M34 158L287 158" fill="none" stroke="var(--kaki)" stroke-width="5" stroke-linejoin="round"/><text x="295" y="162.6" fill="var(--kaki)" font-size="13">force field</text><text x="34" y="18" font-size="13.2">one step is 1 fs: a microsecond needs a billion steps</text></svg>

### Worked example: Is my time step short enough?
1. **The period of a vibration** with the wavenumber \(\tilde\nu\) is \(T=\frac1{c\tilde\nu}=\frac{33{,}356}{\tilde\nu}\) fs, with \(\tilde\nu\) in cm^-1.
2. **C–H stretch,** 3000 cm^-1: 11 fs. With \(\Delta t=0.5\) fs you have 22 steps per period. Good.
3. **C=O stretch,** 1750 cm^-1: 19 fs. If all hydrogens are rigid, 1 to 2 fs are enough.
4. **The test that always works:** run without a thermostat, and look at the total energy. It must stay constant. In the lab it changes by \(3\times10^{-5}\,\varepsilon\) per atom in 69 ps.

## A box without walls | periodic boundaries
A computer can treat perhaps 10,000 molecules. In a drop of this size a large part of them would sit at the surface. The trick is to repeat the box in all directions. A molecule that leaves on the right comes in again on the left, and each atom interacts with the nearest copy of every other atom. The box has no surface at all.

The box must be large enough that a molecule does not feel its own copy. As a rule, the cut-off for the forces is less than half of the box length.

## Temperature and pressure | thermostats and barostats
Temperature is the average kinetic energy:

!copy \(\left\langle\sum_i\frac12m_iv_i^2\right\rangle=\frac32Nk_BT\)

Newton's equations alone keep the total energy constant, not the temperature. In a real flask the surroundings hold the temperature. In a simulation a **thermostat** does it, by small corrections to the velocities. A **barostat** changes the size of the box to hold the pressure. The names on the first line of a paper tell you what was kept constant: NVE (energy), NVT (temperature), NPT (temperature and pressure).

### 讲解: 恒温器和系综
牛顿方程保持总能量不变（NVE）。实验通常是恒温恒压，所以加**恒温器**（NVT）和**恒压器**（NPT），对速度和盒子大小做微小修正。

注意：算**扩散系数**等动力学性质时，恒温器会干扰运动，最好平衡之后改用 NVE，或者用很弱的恒温器。

## Common confusions | why each one is tempting
- **“MD shows how a reaction happens.”** Only if the energy surface allows bonds to break. And a barrier of 20 kcal/mol is crossed about once per minute, a trillion times longer than a simulation with DFT.
- **“The temperature in a simulation must be exactly 300 K at every moment.”** For a small system it fluctuates by several percent, and it should. Only the average is fixed.
- **“A larger time step is a little less accurate.”** Beyond a limit the simulation explodes: atoms come too close, get enormous forces and fly away.

## [copy] In your notebook | drawings first, then the why
### One step
velocity Verlet :: half a kick, drift, half a kick
\(\Delta t\) :: 0.5 to 1 fs with hydrogen, 2 fs with rigid bonds
test :: total energy constant without a thermostat
### Times
<svg xmlns="http://www.w3.org/2000/svg" width="446" height="168" viewBox="0 0 446 168" role="img" aria-label="Time scales from femtoseconds to seconds, and the reach of DFT dynamics, learned potentials and force fields" font-size="13.5" fill="var(--ink)"><path d="M34 92L442 92" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/><path d="M34 88L34 96" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><text x="34" y="112" text-anchor="middle" fill="var(--muted)" font-size="13">fs</text><path d="M115.6 88L115.6 96" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><text x="115.6" y="112" text-anchor="middle" fill="var(--muted)" font-size="13">ps</text><path d="M197.2 88L197.2 96" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><text x="197.2" y="112" text-anchor="middle" fill="var(--muted)" font-size="13">ns</text><path d="M278.8 88L278.8 96" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><text x="278.8" y="112" text-anchor="middle" fill="var(--muted)" font-size="13">µs</text><path d="M360.4 88L360.4 96" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><text x="360.4" y="112" text-anchor="middle" fill="var(--muted)" font-size="13">ms</text><path d="M442 88L442 96" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><text x="442" y="112" text-anchor="middle" fill="var(--muted)" font-size="13">s</text><text x="71.2" y="78" text-anchor="middle" font-size="13">bond vibration</text><path d="M61.2 82L61.2 90" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="134.6" y="60" text-anchor="middle" font-size="13">water turns</text><path d="M134.6 64L134.6 90" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="235.3" y="78" text-anchor="middle" font-size="13">side chain moves</text><path d="M235.3 82L235.3 90" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="346.8" y="60" text-anchor="middle" font-size="13">protein folds</text><path d="M346.8 64L346.8 90" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><path d="M34 126L170 126" fill="none" stroke="var(--move)" stroke-width="5" stroke-linejoin="round"/><text x="178" y="130.6" fill="var(--move)" font-size="13">DFT</text><path d="M34 142L216.2 142" fill="none" stroke="var(--arrow)" stroke-width="5" stroke-linejoin="round"/><text x="224.2" y="146.6" fill="var(--arrow)" font-size="13">learned potential</text><path d="M34 158L287 158" fill="none" stroke="var(--kaki)" stroke-width="5" stroke-linejoin="round"/><text x="295" y="162.6" fill="var(--kaki)" font-size="13">force field</text><text x="34" y="18" font-size="13.2">one step is 1 fs: a microsecond needs a billion steps</text></svg>

box :: periodic, cut-off below half of its length
NVE, NVT, NPT :: what is kept constant

## [practice] Check yourself | try first, then open the answer
? How many steps of 1 fs do you need for 100 ns? If one step of a force field takes 1 ms, how long does the simulation run?
: \(10^{-7}/10^{-15}=10^8\) steps, so \(10^5\) s, a little more than one day. With DFT at 30 s per step it would be a hundred years.
? A molecule of water has a mass of 18 u. What is its typical speed at 300 K?
: From \(\frac12m\langle v^2\rangle=\frac32k_BT\): \(v=\sqrt{3k_BT/m}=\sqrt{3\times8.314\times300/0.018}=645\) m/s, or 6.5 Å in a picosecond.
? The total energy in an NVE run rises steadily by 1% per picosecond. What is wrong?
: The step is too long, or the forces are not exact derivatives of the energy, for example because of a sudden cut-off or a loose SCF. Shorten the step first and see whether the drift disappears.
