# When a job fails | a list in the order in which to try things

## Read before you repeat | the message is near the end
A failed job is normal. The worst reaction is to start the same input again. Open the output and look at three places: the last 50 lines, the last SCF table, and the structure at the last step in a viewer. In nine of ten cases the cause is visible: two atoms on top of each other, a wrong charge, a molecule that has fallen apart.

<svg xmlns="http://www.w3.org/2000/svg" width="446" height="216" viewBox="0 0 446 216" role="img" aria-label="When a job fails: first read the end of the output, then check the input, then the SCF, then the optimization, and always ask whether the molecule is what you think" font-size="13.5" fill="var(--ink)"><rect x="98" y="8" width="250" height="32" rx="6" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.4"/><text x="223" y="28.7" text-anchor="middle" font-size="13.2">read the last 50 lines of the output</text><path d="M149.5 40L81.3 64.1" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><path d="M76 66L81.6 60.9L83.6 66.4Z" fill="var(--ink)"/><rect x="7" y="67" width="138" height="66" rx="6" fill="var(--surface)" stroke="var(--kaki)" stroke-width="1.4"/><text x="76" y="88.7" text-anchor="middle" font-size="13" font-weight="700">input</text><text x="76" y="104.7" text-anchor="middle" fill="var(--muted)" font-size="13">charge, multiplicity,</text><text x="76" y="120.7" text-anchor="middle" fill="var(--muted)" font-size="13">coordinates, memory</text><path d="M76 134L137.1 163.6" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><path d="M142.1 166L134.6 165.6L137.1 160.3Z" fill="var(--ink)"/><path d="M223 40L223 60.4" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><path d="M223 66L220.1 59L225.9 59Z" fill="var(--ink)"/><rect x="154" y="67" width="138" height="66" rx="6" fill="var(--surface)" stroke="var(--arrow)" stroke-width="1.4"/><text x="223" y="88.7" text-anchor="middle" font-size="13" font-weight="700">SCF</text><text x="223" y="104.7" text-anchor="middle" fill="var(--muted)" font-size="13">SlowConv, better start,</text><text x="223" y="120.7" text-anchor="middle" fill="var(--muted)" font-size="13">level shift, 2nd order</text><path d="M223 134L223 160.4" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><path d="M223 166L220.1 159L225.9 159Z" fill="var(--ink)"/><path d="M296.5 40L364.7 64.1" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><path d="M370 66L362.4 66.4L364.4 60.9Z" fill="var(--ink)"/><rect x="301" y="67" width="138" height="66" rx="6" fill="var(--surface)" stroke="var(--move)" stroke-width="1.4"/><text x="370" y="88.7" text-anchor="middle" font-size="13" font-weight="700">optimization</text><text x="370" y="104.7" text-anchor="middle" fill="var(--muted)" font-size="13">watch the film,</text><text x="370" y="120.7" text-anchor="middle" fill="var(--muted)" font-size="13">grid, first Hessian</text><path d="M370 134L308.9 163.6" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><path d="M303.9 166L308.9 160.3L311.4 165.6Z" fill="var(--ink)"/><rect x="58" y="168" width="330" height="36" rx="6" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.4"/><text x="223" y="190.7" text-anchor="middle" font-size="13.2">still failing? the state or the model may be wrong</text></svg>

## The input was wrong | half of all cases
Check these first, because they cost nothing:

- **Charge and multiplicity.** Do they fit the number of electrons? A metal complex with the wrong oxidation state often shows up as an SCF that does not converge.
- **Coordinates.** Units in ångström? Hydrogen atoms present? No distance below 0.7 Å?
- **Keywords.** A typing error is sometimes ignored silently. Compare the list of settings that the program prints with what you wanted.
- **Memory and disk.** “Killed” or “segmentation fault” without a message usually means that the memory was full.

## The SCF does not converge | from gentle to strong
1. **More rounds and the slow mode:** `! SlowConv` in ORCA, or `VerySlowConv` for difficult metals.
2. **A better start:** converge first with a small basis set or with a functional without exact exchange (BP86, PBE), and read these orbitals with `! MORead`.
3. **Move the empty orbitals up:** level shift 0.2 to 0.5 hartree.
4. **Another algorithm:** the second-order method. ORCA starts it on its own (TRAH), PySCF with `mf = mf.newton()`.
5. **Ask the molecule.** Is the gap very small? Is another spin state lower? Is the structure strange? An SCF that refuses to converge often tells you that the electronic state is not the one you think.

Do not simply loosen the convergence limit. The energy would look normal and be wrong.

### 讲解: SCF 不收敛怎么办
先检查**电荷和多重度**，再看结构有没有离谱。然后按顺序：慢收敛模式 → 用小基组/纯泛函先算出轨道再读入 → 能级上移（level shift）→ 二阶算法。

反复不收敛往往是分子在告诉你：能隙太小、自旋态不对、或者氧化态猜错了。千万不要靠放宽收敛标准来“解决”。

## It converged, but to the wrong state | the silent failure
The SCF stops at a stationary point, which is not always the lowest one. This happens with metals, radicals and stretched bonds. Two checks:

- **Stability analysis.** The program looks for a direction that lowers the energy (`%scf STABPerform true end` in ORCA, `mf.stability()` in PySCF). If there is one, follow it and converge again.
- **Several starts.** Begin from different guesses, for example from the orbitals of another spin state, and keep the lowest result.

Look at the spin on each atom, too. If an iron(III) center shows a spin population of 1 where you expect about 4, you have another state.

## The optimization does not finish | look at the film
Load all steps in a viewer and watch them.

- **It wanders slowly:** the surface is flat. Tighter grid, `TightOpt`, or accept a structure whose energy no longer changes.
- **It jumps back and forth:** noise from the grid or the SCF, or two electronic states. Tighten both.
- **Something flies away:** the complex is not bound at this level, or the start was bad. This can be a result and not a failure.
- **The transition state search slides into a valley:** the first Hessian or the guess was poor. Go back to the scan (Unit 8).

### Worked example: An iron complex that will not converge
An iron(II) complex with two chlorides, input `* xyz 0 1`, PBE0. The energy jumps between two values for 125 rounds.

1. **The input:** Fe(II) has six 3d electrons. With weak ligands such as chloride the ground state should have four unpaired electrons, multiplicity 5. The input says 1.
2. **Repair the model, not the algorithm.** With multiplicity 5 the job converges in 30 rounds.
3. **Check:** \(\langle S^2\rangle=6.03\), expected 6.00. The spin on iron is 3.8. Good.
4. **Then** calculate the singlet and the triplet as well, with `SlowConv`, to show that they are higher.

The convergence problem was a hint about the chemistry.

## Common confusions | why each one is tempting
- **“The program is broken.”** It is almost never the program.
- **“I use looser settings until it works.”** You turn an honest failure into a hidden one.
- **“ORCA TERMINATED NORMALLY means that the result is good.”** It means that the program reached its last line. Look for the optimization banner and the vibrations.

## [copy] In your notebook | drawings first, then the why
### Where to look
<svg xmlns="http://www.w3.org/2000/svg" width="446" height="216" viewBox="0 0 446 216" role="img" aria-label="When a job fails: first read the end of the output, then check the input, then the SCF, then the optimization, and always ask whether the molecule is what you think" font-size="13.5" fill="var(--ink)"><rect x="98" y="8" width="250" height="32" rx="6" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.4"/><text x="223" y="28.7" text-anchor="middle" font-size="13.2">read the last 50 lines of the output</text><path d="M149.5 40L81.3 64.1" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><path d="M76 66L81.6 60.9L83.6 66.4Z" fill="var(--ink)"/><rect x="7" y="67" width="138" height="66" rx="6" fill="var(--surface)" stroke="var(--kaki)" stroke-width="1.4"/><text x="76" y="88.7" text-anchor="middle" font-size="13" font-weight="700">input</text><text x="76" y="104.7" text-anchor="middle" fill="var(--muted)" font-size="13">charge, multiplicity,</text><text x="76" y="120.7" text-anchor="middle" fill="var(--muted)" font-size="13">coordinates, memory</text><path d="M76 134L137.1 163.6" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><path d="M142.1 166L134.6 165.6L137.1 160.3Z" fill="var(--ink)"/><path d="M223 40L223 60.4" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><path d="M223 66L220.1 59L225.9 59Z" fill="var(--ink)"/><rect x="154" y="67" width="138" height="66" rx="6" fill="var(--surface)" stroke="var(--arrow)" stroke-width="1.4"/><text x="223" y="88.7" text-anchor="middle" font-size="13" font-weight="700">SCF</text><text x="223" y="104.7" text-anchor="middle" fill="var(--muted)" font-size="13">SlowConv, better start,</text><text x="223" y="120.7" text-anchor="middle" fill="var(--muted)" font-size="13">level shift, 2nd order</text><path d="M223 134L223 160.4" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><path d="M223 166L220.1 159L225.9 159Z" fill="var(--ink)"/><path d="M296.5 40L364.7 64.1" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><path d="M370 66L362.4 66.4L364.4 60.9Z" fill="var(--ink)"/><rect x="301" y="67" width="138" height="66" rx="6" fill="var(--surface)" stroke="var(--move)" stroke-width="1.4"/><text x="370" y="88.7" text-anchor="middle" font-size="13" font-weight="700">optimization</text><text x="370" y="104.7" text-anchor="middle" fill="var(--muted)" font-size="13">watch the film,</text><text x="370" y="120.7" text-anchor="middle" fill="var(--muted)" font-size="13">grid, first Hessian</text><path d="M370 134L308.9 163.6" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><path d="M303.9 166L308.9 160.3L311.4 165.6Z" fill="var(--ink)"/><rect x="58" y="168" width="330" height="36" rx="6" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.4"/><text x="223" y="190.7" text-anchor="middle" font-size="13.2">still failing? the state or the model may be wrong</text></svg>

first :: charge, multiplicity, coordinates, memory
SCF :: SlowConv -> better start -> level shift -> second order -> think
wrong state :: stability analysis, several guesses, spin on the atoms
optimization :: watch the film of all steps

## [practice] Check yourself | try first, then open the answer
? A job for a neutral organic radical with multiplicity 1 stops at once with an error about electrons. Why?
: A radical has an odd number of electrons. Multiplicity 1 needs an even number. Use 2.
? The SCF of a zinc complex does not converge, and the output shows two atoms at a distance of 0.35 Å. What happened, and what do you do?
: The starting structure is wrong, perhaps because two pieces were placed on top of each other in the drawing program. Clean the structure with a force field or xTB, and start again. No SCF setting would help.
? A stability analysis of a closed-shell calculation reports an instability toward a lower UHF solution. What does this say about the molecule?
: The electrons gain energy by separating, one spin here, the other there. The molecule has some biradical character. Continue with separate spins, look at \(\langle S^2\rangle\), and treat the result with the caution of Unit 6, section 5.

**思路** 稳定性分析报告“不稳定”不是坏消息，它替你发现了一个会悄悄毁掉结论的问题。
