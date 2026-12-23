# Which functional for what? | tests, tables and a sensible default

## What large tests say | GMTKN55
The best guide is a systematic comparison. The collection GMTKN55 contains 55 test sets with about 1500 reaction energies, barriers, conformers and weakly bound pairs of main group molecules. The reference values come from coupled cluster theory. One number, an average with weights, summarizes how a functional does:

<svg xmlns="http://www.w3.org/2000/svg" width="440" height="230" viewBox="0 0 440 230" role="img" aria-label="Average error on the 55 test sets of GMTKN55 for main group chemistry" font-size="13.5" fill="var(--ink)"><path d="M140 8L140 202" fill="none" stroke="var(--ink)" stroke-width="1.2" stroke-linejoin="round"/><rect x="140" y="14" width="226.8" height="15" rx="3" fill="var(--arrow)"/><text x="130" y="26" text-anchor="end">PBE-D3</text><text x="372.8" y="26" font-size="12.5">10.4</text><rect x="140" y="38" width="163.5" height="15" rx="3" fill="var(--arrow)"/><text x="130" y="50" text-anchor="end">r2SCAN-D4</text><text x="309.5" y="50" font-size="12.5">7.5</text><rect x="140" y="62" width="143.9" height="15" rx="3" fill="var(--move)"/><text x="130" y="74" text-anchor="end">PBE0-D3</text><text x="289.9" y="74" font-size="12.5">6.6</text><rect x="140" y="86" width="141.7" height="15" rx="3" fill="var(--move)"/><text x="130" y="98" text-anchor="end">B3LYP-D3</text><text x="287.7" y="98" font-size="12.5">6.5</text><rect x="140" y="110" width="104.7" height="15" rx="3" fill="var(--move)"/><text x="130" y="122" text-anchor="end">M06-2X</text><text x="250.7" y="122" font-size="12.5">4.8</text><rect x="140" y="134" width="87.2" height="15" rx="3" fill="var(--move)"/><text x="130" y="146" text-anchor="end">ωB97X-V</text><text x="233.2" y="146" font-size="12.5">4.0</text><rect x="140" y="158" width="72" height="15" rx="3" fill="var(--move)"/><text x="130" y="170" text-anchor="end">ωB97M-V</text><text x="218" y="170" font-size="12.5">3.3</text><rect x="140" y="182" width="50.2" height="15" rx="3" fill="var(--plum)"/><text x="130" y="194" text-anchor="end">revDSD-PBEP86-D4</text><text x="196.2" y="194" font-size="12.5">2.3</text><text x="287" y="224" text-anchor="middle" fill="var(--muted)" font-size="12.5">weighted average error (kcal/mol), lower is better</text></svg>
!cap Weighted average error in kcal/mol. Blue: no exact exchange. Green: hybrids. Purple: double hybrid. Sources: see the end of the page.

The ladder is clearly visible. But look closer. B3LYP, the most popular functional of all, is no better than PBE0 and only a little better than r2SCAN, which costs much less.

For reactions with transition metals there are other tests. MOBH35 contains the barriers of 35 organometallic reactions. The average errors are 5.0 kcal/mol for PBE-D3, 4.0 for SCAN-D3, 3.9 for B3LYP-D3, 2.7 for PBE0-D3 and 1.7 for ωB97M-V. The order is similar, but not the same.

### 讲解: 怎么看基准测试
GMTKN55：55 组、约 1500 个能量，参考值来自耦合簇。图里的数字是**加权平均误差**，用来排名次，不是你自己计算的误差。

三个结论：一、梯子成立（越高越准）；二、B3LYP 并不突出，和 PBE0 差不多，只比便宜得多的 r2SCAN 好一点；三、过渡金属要看另外的测试集（MOBH35），名次会变。

## A table to start from | reasonable choices in 2026

!copy
| Task | First choice | To check it |
|---|---|---|
| geometry and vibrations of molecules | r2SCAN-3c | PBE0-D4/def2-TZVP |
| energies of organic reactions, barriers | ωB97M-V or ωB97X-V, large basis set | double hybrid or DLPNO-CCSD(T) |
| conformers, hydrogen bonds, stacking | r2SCAN-3c, then ωB97M-V | DLPNO-CCSD(T) |
| transition metal reactions | PBE0-D4 or ωB97M-V | TPSSh-D4, r2SCAN-D4 |
| spin states of 3d metals | TPSSh, B3LYP with 15 to 20%, compared with each other | experiment, multireference |
| light absorption | PBE0, or a ω functional for charge transfer | ADC(2), CC2 |
| solids and surfaces | PBE-D3 or r2SCAN | HSE06 for gaps |

This is a starting point, not a law. The recommendations follow the review by Bursch, Mewes, Hansen and Grimme (2022), which is the best single paper to read on this subject. It is open access.

## Why not B3LYP/6-31G*? | a habit from 1995
You will find thousands of papers with this combination, and older colleagues may still recommend it. It has two defects. B3LYP without a correction has no dispersion. The basis set 6-31G* is too small, and the borrowed functions of Unit 4 make molecules attract each other. The two errors have opposite signs and often cancel, which is why the method survived. In larger molecules they do not cancel reliably. Today r2SCAN-3c gives better results for less computer time.

## How to choose, in four steps | also for your own project
1. **Name the difficulty.** Is there charge transfer, a radical, a metal, a weak interaction? Sections 3 to 5 tell you which error to fear.
2. **Look for tests** of similar molecules. Search for the class of compounds together with the word “benchmark”.
3. **Take two functionals from different rungs or schools.** If they agree within the accuracy that you need, go on.
4. **If they disagree,** calculate one small model reaction with a much better method (Unit 9), and let it decide.

### Worked example: A palladium-catalyzed coupling
You want the barrier of an oxidative addition of bromobenzene to a palladium complex with two phosphines.

1. **Difficulty.** Many contacts between phosphine and substrate, so dispersion. A 4d metal, so static correlation is moderate. A bond breaks in the transition state, so self-interaction.
2. **Tests.** MOBH35 contains similar reactions. PBE0-D3 and ωB97M-V do well there.
3. **Two functionals.** PBE0-D4 and ωB97M-V, both with def2-TZVPP, on geometries from r2SCAN-3c.
4. **Decision.** Suppose that they give 17.9 and 19.2 kcal/mol. The answer is “about 18 to 19, with an uncertainty of 2 to 3”. If they had given 14 and 22, a DLPNO-CCSD(T) calculation on a model with {PH3} or {PMe3} ligands would be the next step.

### 讲解: 选泛函的四步
1. **先说清难点**：电荷转移？自由基？金属？弱作用？对应哪一类误差？
2. **找同类体系的基准测试**（搜索“体系名 + benchmark”）。
3. **选两个不同级别或不同流派的泛函**，结果一致就继续。
4. **不一致时**，对一个小模型用更高级的方法裁决（第 9 单元）。

不要只因为“别人都用 B3LYP”就用 B3LYP。

## Common confusions | why each one is tempting
- **“The functional with the lowest average error is the right one for me.”** The average contains 55 kinds of problems. Look at the test sets that resemble yours.
- **“An average error of 3 kcal/mol means that my number is off by 3.”** It may be 0.2 or 10. The average says how surprised you should be.
- **“I chose the functional that reproduced the experiment.”** If you try ten functionals and keep the one that fits, you have fitted, not predicted. Choose first, and report the comparison honestly.

## [copy] In your notebook | drawings first, then the why
### The tests
<svg xmlns="http://www.w3.org/2000/svg" width="440" height="230" viewBox="0 0 440 230" role="img" aria-label="Average error on the 55 test sets of GMTKN55 for main group chemistry" font-size="13.5" fill="var(--ink)"><path d="M140 8L140 202" fill="none" stroke="var(--ink)" stroke-width="1.2" stroke-linejoin="round"/><rect x="140" y="14" width="226.8" height="15" rx="3" fill="var(--arrow)"/><text x="130" y="26" text-anchor="end">PBE-D3</text><text x="372.8" y="26" font-size="12.5">10.4</text><rect x="140" y="38" width="163.5" height="15" rx="3" fill="var(--arrow)"/><text x="130" y="50" text-anchor="end">r2SCAN-D4</text><text x="309.5" y="50" font-size="12.5">7.5</text><rect x="140" y="62" width="143.9" height="15" rx="3" fill="var(--move)"/><text x="130" y="74" text-anchor="end">PBE0-D3</text><text x="289.9" y="74" font-size="12.5">6.6</text><rect x="140" y="86" width="141.7" height="15" rx="3" fill="var(--move)"/><text x="130" y="98" text-anchor="end">B3LYP-D3</text><text x="287.7" y="98" font-size="12.5">6.5</text><rect x="140" y="110" width="104.7" height="15" rx="3" fill="var(--move)"/><text x="130" y="122" text-anchor="end">M06-2X</text><text x="250.7" y="122" font-size="12.5">4.8</text><rect x="140" y="134" width="87.2" height="15" rx="3" fill="var(--move)"/><text x="130" y="146" text-anchor="end">ωB97X-V</text><text x="233.2" y="146" font-size="12.5">4.0</text><rect x="140" y="158" width="72" height="15" rx="3" fill="var(--move)"/><text x="130" y="170" text-anchor="end">ωB97M-V</text><text x="218" y="170" font-size="12.5">3.3</text><rect x="140" y="182" width="50.2" height="15" rx="3" fill="var(--plum)"/><text x="130" y="194" text-anchor="end">revDSD-PBEP86-D4</text><text x="196.2" y="194" font-size="12.5">2.3</text><text x="287" y="224" text-anchor="middle" fill="var(--muted)" font-size="12.5">weighted average error (kcal/mol), lower is better</text></svg>

GMTKN55 :: main group: reaction energies, barriers, weak interactions
MOBH35 :: barriers with transition metals
### My defaults
geometry :: r2SCAN-3c
energy :: ωB97M-V or PBE0-D4, def2-TZVPP or larger
metals :: PBE0-D4 and a second functional
solids :: PBE-D3 or r2SCAN
rule :: two functionals from different schools

## [practice] Check yourself | try first, then open the answer
? Which error do you fear most in each case? (a) binding of a drug to a protein pocket; (b) the energy of a stretched radical cation; (c) the spin state of a cobalt(II) complex; (d) excitation from a donor to an acceptor at the other end of the molecule.
: (a) Missing or poor dispersion, and the solvent. (b) Self-interaction. (c) The share of exact exchange, which decides between high and low spin, and static correlation. (d) Self-interaction at long distance; use a range-separated functional.
? Two functionals give 12 and 13 kcal/mol for a barrier. A third one, which you try out of curiosity, gives 19. What do you do?
: Find out in which way the third one is different. If it has much more exact exchange, the molecule is sensitive to it. Then calculate a reference for a small model. Do not hide the third result.
? A paper from 2003 finds that a catalyst with large phosphines binds its substrate weakly, in contradiction to experiment. The method was B3LYP/6-31G*. What is your first guess?
: Dispersion was missing. Large ligands have many contacts with the substrate. A single-point calculation with a dispersion correction would test the guess in an hour.

**思路** 读旧文献时先看年代和方法：2010 年以前的 DFT 大多没有色散校正，结论涉及大分子结合能时要重新评估。
