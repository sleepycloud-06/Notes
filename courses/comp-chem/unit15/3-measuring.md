# What to measure | averages, functions, and enough time

## Averages over time | why a film replaces a flask
In a flask you measure an average over \(10^{20}\) molecules at one moment. In a simulation you have a few hundred molecules for a long time. If the simulation is long enough that every molecule visits all kinds of situations, the two averages are the same. This assumption is called **ergodicity**, and everything depends on the words “long enough”.

## The structure of a liquid | the function g(r)
Stand on one atom and count the others at the distance \(r\). Divide by the number that you would find if the liquid had no structure at all. This is the **pair distribution function** \(g(r)\):

<svg xmlns="http://www.w3.org/2000/svg" width="446" height="246" viewBox="0 0 446 246" role="img" aria-label="Pair distribution function of liquid argon: zero below 3.2 Å, first peak of 2.8 at 3.7 Å, second shell at 7.2 Å, then approaching 1" font-size="13.5" fill="var(--ink)"><text x="49" y="204.4" text-anchor="end" fill="var(--muted)" font-size="12.5">0</text><path d="M56 142.6H430" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="147" text-anchor="end" fill="var(--muted)" font-size="12.5">1</text><path d="M56 85.2H430" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="89.6" text-anchor="end" fill="var(--muted)" font-size="12.5">2</text><path d="M56 27.7H430" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="32.1" text-anchor="end" fill="var(--muted)" font-size="12.5">3</text><path d="M56 200L56 204" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="56" y="217" text-anchor="middle" fill="var(--muted)" font-size="12.5">2</text><path d="M134.7 200L134.7 204" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="134.7" y="217" text-anchor="middle" fill="var(--muted)" font-size="12.5">4</text><path d="M213.5 200L213.5 204" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="213.5" y="217" text-anchor="middle" fill="var(--muted)" font-size="12.5">6</text><path d="M292.2 200L292.2 204" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="292.2" y="217" text-anchor="middle" fill="var(--muted)" font-size="12.5">8</text><path d="M370.9 200L370.9 204" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="370.9" y="217" text-anchor="middle" fill="var(--muted)" font-size="12.5">10</text><path d="M56 16V200H430" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><text x="243" y="239" text-anchor="middle" fill="var(--muted)" font-size="13">distance <tspan font-style="italic">r</tspan> (Å)</text><text x="54" y="11" fill="var(--muted)" font-size="13"><tspan font-style="italic">g</tspan>(<tspan font-style="italic">r</tspan>)</text><path d="M89.9 200L98.9 199.8L108.4 165.1L117.4 57.1L122.1 36.9L126.9 43.1L135.9 84.5L145 121.3L154.4 143L163.5 155.4L172.5 162.2L182 164.6L182 200L89.9 200Z" fill="var(--move)" fill-opacity="0.16" stroke-linejoin="round"/><path d="M56 142.6L430 142.6" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="6 4" stroke-linejoin="round"/><path d="M56 200L91.4 200L98.9 199.8L108.4 165.1L117.4 57.1L122.1 36.9L126.9 43.1L135.9 84.5L145 121.3L154.4 143L163.5 155.4L172.5 162.2L182 164.6L191 164.7L200.1 161.5L209.5 156.6L218.6 149.2L227.6 141.1L237.1 134.4L246.1 129.9L255.2 127.7L264.7 128.9L273.7 133.4L283.2 139.6L292.2 144.9L301.3 148.7L310.7 151.2L319.8 151.4L328.8 150.1L338.3 147.2L347.3 144.2L356.4 140.8L365.8 138.3L374.9 137.4L383.9 137.2L393.4 138.3L402.4 139.8L411.5 141.8L420.9 143.6L430 145.2" fill="none" stroke="var(--move)" stroke-width="2.3" stroke-linejoin="round"/><text x="144.6" y="56.5" font-size="13">first shell: 12 neighbors</text><text x="256.8" y="118.5" text-anchor="middle" font-size="13">second shell</text><text x="339.5" y="107" fill="var(--muted)" font-size="13">no structure: <tspan font-style="italic">g</tspan> = 1</text></svg>
!cap Liquid argon at 94 K, from the program of Lab 15 with 256 atoms.

Read it from left to right. Below 3.2 Å there is nothing, because two atoms cannot overlap. The high peak at 3.7 Å is the first shell of neighbors. The second shell is broader. Far away \(g=1\): the atoms no longer know of each other. A crystal has sharp peaks at all distances, a gas has only one weak one.

\(g(r)\) can be measured with X-rays or neutrons, so it is one of the best tests of a simulation. The area under the first peak gives the number of neighbors:
\[N=4\pi\rho\int_0^{r_{\min}}g(r)\,r^2\,dr\]
For liquid argon it is about 12 to 13, nearly as many as in the crystal.

### 讲解: g(r) 是液体的“指纹”
站在一个原子上，数距离 r 处有多少邻居，除以完全无结构时该有的数目，就是**径向分布函数** g(r)。

第一个高峰 = 第一配位层；峰下面积 = 配位数；远处趋于 1 = 失去关联。水的 O–O 第一峰在 2.8 Å，配位数约 4–5，正是氢键网络的体现。

## How fast molecules move | diffusion
Follow one atom and note how far it has come after the time \(t\). On average the square of the distance grows linearly, and the slope is the **diffusion constant**:

!copy \(\langle|\mathbf r(t)-\mathbf r(0)|^2\rangle=6Dt\)

The lab finds \(2.4\times10^{-5}\) cm²/s for argon at 94 K. Rahman found 2.43 in the first simulation of a real liquid in 1964, with 864 atoms on one of the largest computers of his time.

## Did it run long enough? | the most important question
One long film is not a collection of independent snapshots. Two frames that follow each other closely are nearly the same, so they count as one. This is why the error of an average is larger than it looks. A simple and honest method is the **block average**: cut the run into 5 to 10 blocks, calculate the average of each block, and take the scatter between the blocks as the error.

!copy
| Check | What you want to see |
|---|---|
| start | throw away the first part, until energy and density no longer drift |
| blocks | the average of each block agrees with the others |
| second run | another start gives the same result within the error |
| the slow motion | whatever you study has happened many times, not once |

### Worked example: One event is no statistics
In a simulation of 200 ns a drug molecule leaves its pocket once, after 150 ns. What do you know about the lifetime of the complex?

1. It is probably of the order of \(10^{-7}\) s. But a process with a lifetime of 50 ns or of 1000 ns could also have given exactly one event.
2. For random events the relative error is about \(1/\sqrt{n}\). With \(n=1\) it is 100%.
3. To know the lifetime to 20% you need about 25 events, so 5 to 10 µs of simulation, or a method of section 4.

### 讲解: “跑得够不够长”是最关键的问题
相邻两帧几乎一样，不算独立样本。可靠做法：把轨迹切成 5–10 块，各算一次平均，用**块与块之间的离散**估计误差。

事件只发生一次就没有统计意义：n 次事件的相对误差约 1/√n。看到文献说“模拟中观察到某过程”，先问：发生了几次？换个起点还会发生吗？

## Common confusions | why each one is tempting
- **“The simulation is long: 100 ns.”** Long compared with what? For the rotation of water (picoseconds) it is endless, for the folding of a protein (microseconds) it is nothing.
- **“The energy is constant, so the system is in equilibrium.”** Slow changes hardly show in the total energy. Look at the quantity that you want to know.
- **“The film looks realistic.”** Every film looks realistic. Compare numbers.

## [copy] In your notebook | drawings first, then the why
### Liquid argon
<svg xmlns="http://www.w3.org/2000/svg" width="446" height="246" viewBox="0 0 446 246" role="img" aria-label="Pair distribution function of liquid argon: zero below 3.2 Å, first peak of 2.8 at 3.7 Å, second shell at 7.2 Å, then approaching 1" font-size="13.5" fill="var(--ink)"><text x="49" y="204.4" text-anchor="end" fill="var(--muted)" font-size="12.5">0</text><path d="M56 142.6H430" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="147" text-anchor="end" fill="var(--muted)" font-size="12.5">1</text><path d="M56 85.2H430" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="89.6" text-anchor="end" fill="var(--muted)" font-size="12.5">2</text><path d="M56 27.7H430" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="32.1" text-anchor="end" fill="var(--muted)" font-size="12.5">3</text><path d="M56 200L56 204" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="56" y="217" text-anchor="middle" fill="var(--muted)" font-size="12.5">2</text><path d="M134.7 200L134.7 204" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="134.7" y="217" text-anchor="middle" fill="var(--muted)" font-size="12.5">4</text><path d="M213.5 200L213.5 204" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="213.5" y="217" text-anchor="middle" fill="var(--muted)" font-size="12.5">6</text><path d="M292.2 200L292.2 204" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="292.2" y="217" text-anchor="middle" fill="var(--muted)" font-size="12.5">8</text><path d="M370.9 200L370.9 204" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="370.9" y="217" text-anchor="middle" fill="var(--muted)" font-size="12.5">10</text><path d="M56 16V200H430" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><text x="243" y="239" text-anchor="middle" fill="var(--muted)" font-size="13">distance <tspan font-style="italic">r</tspan> (Å)</text><text x="54" y="11" fill="var(--muted)" font-size="13"><tspan font-style="italic">g</tspan>(<tspan font-style="italic">r</tspan>)</text><path d="M89.9 200L98.9 199.8L108.4 165.1L117.4 57.1L122.1 36.9L126.9 43.1L135.9 84.5L145 121.3L154.4 143L163.5 155.4L172.5 162.2L182 164.6L182 200L89.9 200Z" fill="var(--move)" fill-opacity="0.16" stroke-linejoin="round"/><path d="M56 142.6L430 142.6" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="6 4" stroke-linejoin="round"/><path d="M56 200L91.4 200L98.9 199.8L108.4 165.1L117.4 57.1L122.1 36.9L126.9 43.1L135.9 84.5L145 121.3L154.4 143L163.5 155.4L172.5 162.2L182 164.6L191 164.7L200.1 161.5L209.5 156.6L218.6 149.2L227.6 141.1L237.1 134.4L246.1 129.9L255.2 127.7L264.7 128.9L273.7 133.4L283.2 139.6L292.2 144.9L301.3 148.7L310.7 151.2L319.8 151.4L328.8 150.1L338.3 147.2L347.3 144.2L356.4 140.8L365.8 138.3L374.9 137.4L383.9 137.2L393.4 138.3L402.4 139.8L411.5 141.8L420.9 143.6L430 145.2" fill="none" stroke="var(--move)" stroke-width="2.3" stroke-linejoin="round"/><text x="144.6" y="56.5" font-size="13">first shell: 12 neighbors</text><text x="256.8" y="118.5" text-anchor="middle" font-size="13">second shell</text><text x="339.5" y="107" fill="var(--muted)" font-size="13">no structure: <tspan font-style="italic">g</tspan> = 1</text></svg>

\(g(r)\) :: neighbors at the distance \(r\), compared with no structure
first peak :: first shell, 3.7 Å; area = 12 to 13 neighbors
diffusion :: \(\langle r^2\rangle=6Dt\), \(D=2.4\times10^{-5}\) cm²/s
### Trust
blocks :: scatter between blocks = error
\(n\) events :: error \(1/\sqrt n\)

## [practice] Check yourself | try first, then open the answer
? How far does an argon atom travel, on average, in 10 ps at 94 K? Use \(D=2.4\times10^{-5}\) cm²/s \(=0.24\) Å²/ps.
: \(\sqrt{6\times0.24\times10}=3.8\) Å, about the size of one atom. In a liquid the atoms exchange their places slowly.
? What would \(g(r)\) look like for an ideal gas?
: 1 at every distance. The atoms do not interact, so there is no structure.
? Five blocks give a density of 0.781, 0.779, 0.790, 0.784 and 0.776 g/cm³. What do you report?
: The mean is 0.782. The scatter (standard deviation) is 0.0054, and the error of the mean is \(0.0054/\sqrt5=0.0024\). So 0.782 ± 0.002 g/cm³ for the statistics. The error of the force field is not contained in this number and is probably larger.
