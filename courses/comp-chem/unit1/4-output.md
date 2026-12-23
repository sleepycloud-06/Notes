# What comes out | two loops, and how to see that they finished

## The loops inside | electrons first, then atoms
When you start an optimization, two loops run, one inside the other. Knowing them makes every output readable.

The **inner loop** settles the electrons. Each electron moves in the field of all the others, but the others move too. So the program guesses where the electrons are, calculates the field, finds better orbitals, and starts again, until nothing changes any more. This is the **self-consistent field**, or SCF. It usually takes 8 to 20 rounds.

The **outer loop** moves the atoms. Once the electrons are settled, the program knows the energy and the **force** on each atom, which is the slope of the landscape. It moves the atoms a little downhill and lets the electrons settle again. When the forces are close to zero, a valley is reached.

<svg xmlns="http://www.w3.org/2000/svg" width="446" height="210" viewBox="0 0 446 210" role="img" aria-label="A geometry optimization: the electrons are solved at the present geometry, the forces on the atoms are computed, the atoms move, and the loop repeats until the forces vanish" font-size="13.5" fill="var(--ink)"><rect x="15" y="34" width="134" height="48" rx="6" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.4"/><text x="82" y="54.7" text-anchor="middle" font-size="13" font-weight="700">geometry</text><text x="82" y="70.7" text-anchor="middle" fill="var(--muted)" font-size="13">positions of the atoms</text><rect x="245" y="34" width="150" height="48" rx="6" fill="var(--surface)" stroke="var(--move)" stroke-width="1.4"/><text x="320" y="54.7" text-anchor="middle" font-size="13" font-weight="700">SCF</text><text x="320" y="70.7" text-anchor="middle" fill="var(--muted)" font-size="13">electrons settle down</text><rect x="245" y="128" width="150" height="48" rx="6" fill="var(--surface)" stroke="var(--arrow)" stroke-width="1.4"/><text x="320" y="148.7" text-anchor="middle" font-size="13" font-weight="700">forces</text><text x="320" y="164.7" text-anchor="middle" fill="var(--muted)" font-size="13">slope of the energy</text><rect x="15" y="128" width="134" height="48" rx="6" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.4"/><text x="82" y="148.7" text-anchor="middle" font-size="13" font-weight="700">step</text><text x="82" y="164.7" text-anchor="middle" fill="var(--muted)" font-size="13">atoms move downhill</text><path d="M152 58L235.6 58" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/><path d="M242 58L234 61.4L234 54.6Z" fill="var(--ink)"/><path d="M320 84L320 119.6" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/><path d="M320 126L316.6 118L323.4 118Z" fill="var(--ink)"/><path d="M243 152L157.4 152" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/><path d="M151 152L159 148.6L159 155.4Z" fill="var(--ink)"/><path d="M82 126L82 90.4" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/><path d="M82 84L85.4 92L78.6 92Z" fill="var(--ink)"/><text x="197" y="144" text-anchor="middle" fill="var(--muted)" font-size="12.5">not zero yet</text><text x="200" y="105" text-anchor="middle" fill="var(--move)" font-size="13">forces near zero: done</text></svg>
!cap The optimization loop. Inside the green box, the SCF loop runs again at every step.

### 讲解: 两层循环
**内层循环（SCF）**：原子不动，让电子分布自洽。先猜电子在哪，算出电场，求出新的轨道，再算新的电场……直到不再变化。通常 8 到 20 圈。

**外层循环（优化）**：电子稳定后，算出每个原子受的力，沿下坡方向挪一小步，再回到内层循环。力接近零就停。

看输出文件时先认清自己在哪一层：SCF 每一圈能量变化越来越小，优化每一步结构变化越来越小。

## Reading an ORCA output | you need six places
An output file has thousands of lines. You need six places in it. Search for the words on the left.

!copy
| Search for | It tells you |
|---|---|
| `ORCA TERMINATED NORMALLY` | the job ran to its end; it is the last thing in the file |
| `SCF CONVERGED AFTER` | the electrons settled |
| `HURRAY` | the optimization reached a valley |
| `FINAL SINGLE POINT ENERGY` | the energy in hartree; after an optimization the last one counts |
| `VIBRATIONAL FREQUENCIES` | the vibrations; a minus sign means imaginary |
| `Final Gibbs free energy` | the free energy at 298 K |

The final structure is written to a file of its own, `water.xyz`. Open it in Avogadro.

### Worked example: Is this job usable?
You find `SCF CONVERGED AFTER 11 CYCLES`, `HURRAY`, an energy of −76.418, and the vibrations 1648, 3818 and 3936 cm^-1, but the last line of the file is not there. The structure and the energy are fine. But the job stopped early, perhaps because the time or the disk ran out, so the part after the vibrations is missing. Read what the file says at its end before you use anything from it.

### 讲解: 输出文件只看六个地方
几千行输出不用从头读，搜六个关键词就够：`ORCA TERMINATED NORMALLY`（正常结束）、`SCF CONVERGED`（电子收敛）、`HURRAY`（几何优化收敛）、`FINAL SINGLE POINT ENERGY`（能量，优化任务看**最后一个**）、`VIBRATIONAL FREQUENCIES`（频率，负号代表虚频）、`Final Gibbs free energy`（自由能）。

没有正常结束的任务，先读文件最后几十行，错误原因几乎都写在那里。

## Orbitals and charges | what the electrons look like
Besides the energy, the program prints the orbitals and their energies. For water they look like this.

<svg xmlns="http://www.w3.org/2000/svg" width="452" height="206" viewBox="0 0 452 206" role="img" aria-label="Occupied orbital energies of water from PBE0: 1s of oxygen at −522 eV, then −28.3, −14.9, −10.9 and −8.9 eV" font-size="13.5" fill="var(--ink)"><path d="M74 192L74 19.6" fill="none" stroke="var(--muted)" stroke-width="1.2" stroke-linejoin="round"/><path d="M74 14L76.9 21L71.1 21Z" fill="var(--muted)"/><text x="84" y="18" fill="var(--muted)" font-size="12.5">energy (eV)</text><path d="M106 44L162 44" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><path d="M129.4 52V36M126.2 41.5L129.4 36L132.6 41.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M138.6 36V52M135.4 46.5L138.6 52L141.8 46.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><text x="66" y="48" text-anchor="end" fill="var(--muted)" font-size="12.5">−8.9</text><text x="174" y="48" font-size="13">1b<tspan dy="3.1" font-size="9.6">1</tspan></text><text x="214" y="48" fill="var(--muted)" font-size="13">lone pair on O, out of the plane</text><path d="M106 66L162 66" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><path d="M129.4 74V58M126.2 63.5L129.4 58L132.6 63.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M138.6 58V74M135.4 68.5L138.6 74L141.8 68.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><text x="66" y="70" text-anchor="end" fill="var(--muted)" font-size="12.5">−10.9</text><text x="174" y="70" font-size="13">3a<tspan dy="3.1" font-size="9.6">1</tspan></text><text x="214" y="70" fill="var(--muted)" font-size="13">lone pair on O, in the plane</text><path d="M106 102L162 102" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><path d="M129.4 110V94M126.2 99.5L129.4 94L132.6 99.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M138.6 94V110M135.4 104.5L138.6 110L141.8 104.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><text x="66" y="106" text-anchor="end" fill="var(--muted)" font-size="12.5">−14.9</text><text x="174" y="106" font-size="13">1b<tspan dy="3.1" font-size="9.6">2</tspan></text><text x="214" y="106" fill="var(--muted)" font-size="13">O–H bonds</text><path d="M106 150L162 150" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><path d="M129.4 158V142M126.2 147.5L129.4 142L132.6 147.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M138.6 142V158M135.4 152.5L138.6 158L141.8 152.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><text x="66" y="154" text-anchor="end" fill="var(--muted)" font-size="12.5">−28.3</text><text x="174" y="154" font-size="13">2a<tspan dy="3.1" font-size="9.6">1</tspan></text><text x="214" y="154" fill="var(--muted)" font-size="13">mostly 2s of O</text><path d="M106 184L162 184" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><path d="M129.4 192V176M126.2 181.5L129.4 176L132.6 181.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M138.6 176V192M135.4 186.5L138.6 192L141.8 186.5" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><text x="66" y="188" text-anchor="end" fill="var(--muted)" font-size="12.5">−522.5</text><text x="174" y="188" font-size="13">1a<tspan dy="3.1" font-size="9.6">1</tspan></text><text x="214" y="188" fill="var(--muted)" font-size="13">the 1s of O, far below</text><path d="M69 171L79 166M69 176L79 171" fill="none" stroke="var(--muted)" stroke-width="1.3" stroke-linejoin="round"/></svg>
!cap The five occupied orbitals of water (PBE0-D4/def2-TZVP). Ten electrons, two in each.

You can recognize the Lewis structure: two orbitals for the O–H bonds, one of them mixed with a lone pair, one pure lone pair on top, and the inner electrons far below. The topmost occupied orbital is the **HOMO**, the lowest empty one the **LUMO**. Section 4 of Unit 3 explains what their energies mean, and what they do not mean.

## Common confusions | why each one is tempting
- **“The job finished, so the result is right.”** It means only that the program did what the input said.
- **“`FINAL SINGLE POINT ENERGY` appears twelve times, so I take the first.”** In an optimization every step prints one. The last belongs to the finished structure.
- **“Negative frequency.”** Programs print a minus sign, but the vibration is imaginary: the atoms sit on a hill, and the force pushes them away instead of back.

## [copy] In your notebook | drawings first, then the why
### Two loops
<svg xmlns="http://www.w3.org/2000/svg" width="446" height="210" viewBox="0 0 446 210" role="img" aria-label="A geometry optimization: the electrons are solved at the present geometry, the forces on the atoms are computed, the atoms move, and the loop repeats until the forces vanish" font-size="13.5" fill="var(--ink)"><rect x="15" y="34" width="134" height="48" rx="6" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.4"/><text x="82" y="54.7" text-anchor="middle" font-size="13" font-weight="700">geometry</text><text x="82" y="70.7" text-anchor="middle" fill="var(--muted)" font-size="13">positions of the atoms</text><rect x="245" y="34" width="150" height="48" rx="6" fill="var(--surface)" stroke="var(--move)" stroke-width="1.4"/><text x="320" y="54.7" text-anchor="middle" font-size="13" font-weight="700">SCF</text><text x="320" y="70.7" text-anchor="middle" fill="var(--muted)" font-size="13">electrons settle down</text><rect x="245" y="128" width="150" height="48" rx="6" fill="var(--surface)" stroke="var(--arrow)" stroke-width="1.4"/><text x="320" y="148.7" text-anchor="middle" font-size="13" font-weight="700">forces</text><text x="320" y="164.7" text-anchor="middle" fill="var(--muted)" font-size="13">slope of the energy</text><rect x="15" y="128" width="134" height="48" rx="6" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.4"/><text x="82" y="148.7" text-anchor="middle" font-size="13" font-weight="700">step</text><text x="82" y="164.7" text-anchor="middle" fill="var(--muted)" font-size="13">atoms move downhill</text><path d="M152 58L235.6 58" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/><path d="M242 58L234 61.4L234 54.6Z" fill="var(--ink)"/><path d="M320 84L320 119.6" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/><path d="M320 126L316.6 118L323.4 118Z" fill="var(--ink)"/><path d="M243 152L157.4 152" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/><path d="M151 152L159 148.6L159 155.4Z" fill="var(--ink)"/><path d="M82 126L82 90.4" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/><path d="M82 84L85.4 92L78.6 92Z" fill="var(--ink)"/><text x="197" y="144" text-anchor="middle" fill="var(--muted)" font-size="12.5">not zero yet</text><text x="200" y="105" text-anchor="middle" fill="var(--move)" font-size="13">forces near zero: done</text></svg>

inner :: SCF, the electrons settle, 8 to 20 rounds
outer :: the atoms move downhill, 5 to 50 steps
force :: slope of the energy surface
### Did it work?
1. terminated normally?
2. SCF converged?
3. optimization converged?
4. no imaginary vibration?
5. looked at the structure?

## [practice] Check yourself | try first, then open the answer
? An optimization stops after 50 steps without `HURRAY`. The energy still falls by 0.0001 hartree in each step. What do you do?
: The atoms are still moving downhill, only slowly. Take the last structure as the new start and continue, with a separate folder for the new job. If the energy goes up and down instead, something else is wrong, for example a very flat landscape or a bad description of the electrons.
? The vibrations of your “optimized” molecule are −45, 210, 380 cm^-1 and more. What does the first number mean, and what can you do?
: The structure is not in a valley, but on a low hill in one direction. Look at this motion in Avogadro. It is often a methyl group that is turned the wrong way. Move the atoms a little along the motion and optimize again.
? Why does the program need the SCF loop at all? Why can it not calculate the orbitals in one go?
: The field in which an electron moves depends on where all the other electrons are, and this is described by the orbitals you want to find. The answer is needed to state the question. The way out is to guess, improve and repeat, until the orbitals and their own field agree.
