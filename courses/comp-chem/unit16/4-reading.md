# Read a computational paper | believe the right half

## Ten minutes with a paper | the order that saves time
Do not read from the first line to the last. Go in this order:

1. **Abstract:** what is claimed? Write it down as an energy difference.
2. **Methods:** functional, dispersion, basis set, solvent, kind of energy. One minute with the list below.
3. **The key figure:** usually an energy profile. How large is the difference that carries the claim?
4. **Compare** this difference with the error that you expect for this method and this kind of system.
5. **The test:** did the authors compare anything with an experiment or a better method?
6. **Supporting information:** are there coordinates? Any imaginary vibrations?

!copy
| Warning sign | Why it matters |
|---|---|
| no dispersion correction, more than 20 atoms | binding and crowded transition states are wrong by many kcal/mol |
| 6-31G* for the final energies | too small, borrowed functions |
| only one functional for a transition metal | spin states and barriers may turn around |
| \(\Delta E\) discussed as if it were \(\Delta G\) | wrong by 10 when molecules join |
| ions without a solvent model | meaningless |
| no word about conformers of flexible molecules | an unknown error of 0 to 5 kcal/mol |
| differences of 1 kcal/mol called “clearly favored” | within the error |
| no coordinates | cannot be checked |

One warning sign does not make a paper worthless. Ask what it does to the claim. If the claim rests on a difference of 15 kcal/mol, a poor basis set will not turn it around.

### 讲解: 十分钟读懂一篇计算文章
顺序：摘要（主张是什么？写成能量差）→ 方法（对照警告清单）→ 关键图（差值多大？）→ 和该方法的典型误差比较 → 有没有和实验或更高级方法对照 → 支持信息里有没有坐标。

一个警告信号不等于全盘否定，要看**它会不会推翻结论**：结论靠 15 kcal/mol 的差值，基组小一点没关系；靠 1 kcal/mol 的差值，就什么都不能忽略。

### Worked example: Judge a claim
“B3LYP/6-31G(d) calculations in the gas phase show that the cationic path is favored over the radical path by 4.1 kcal/mol, which explains the observed product in methanol.”

1. **The claim:** \(\Delta\Delta E=4.1\) kcal/mol between a path with ions and a path with radicals.
2. **Do errors cancel?** No. The two paths have different kinds of electrons and different charges.
3. **The method:** no dispersion, small basis set, no solvent. In methanol the ions are stabilized by tens of kcal/mol, which would favor the cationic path even more. The radicals suffer from the self-interaction error, which makes them too stable.
4. **My judgment:** the direction may well be right, because the two missing effects both favor the ions. The number 4.1 has no meaning. I would like to see a calculation with a solvent.

## Papers with benchmarks | how to use them
When you look for a method, you will find papers that compare 30 functionals. Ask three questions. Are the molecules similar to mine? Where do the reference values come from, experiment or coupled cluster? Is the ranking clear, or are the first ten within 0.3 kcal/mol of each other? In the last case the choice among them does not matter.

## Common confusions | why each one is tempting
- **“It was published in a good journal, so the method is fine.”** Reviewers are often experts in the chemistry and not in the calculation.
- **“The paper is from 1998, so it is useless.”** The ideas may be right and the numbers wrong. Geometries from that time are often good, weak interactions are not.
- **“I do not understand the method, so I skip it.”** You now know enough to read every methods section of ordinary DFT studies. Try it with the next five papers.

## [copy] In your notebook | a form for each paper
### Five lines
claim :: as an energy difference
method :: functional, dispersion, basis set, solvent, E or G
expected error :: for this kind of system
test :: compared with what?
I believe :: the direction / the number / neither, because …

## [practice] Check yourself | try first, then open the answer
? A paper reports a barrier of 12.3 kcal/mol for a reaction that needs 24 hours at 100 °C. What do you think?
: Such a reaction has a barrier of about 29 to 30 kcal/mol (Unit 8). A gap of 17 cannot come from the functional. Perhaps the authors measured the barrier from a high-lying intermediate, missed the resting state, or calculated another mechanism.
? Two papers disagree about the spin state of an iron complex. One used BP86, the other B3LYP. Who is right?
: Neither can be trusted alone. Functionals without exact exchange favor low spin, B3LYP with 20% leans to high spin. Look for an experiment (magnetic moment, bond lengths) or a calculation with a method that does not depend on this choice.
? A profile shows \(\Delta E\) in the gas phase for A + B -> C -> D. What must you add in your head?
: The entropy of the first step, about +10 kcal/mol at 1 atm or +8 at 1 mol/L, for everything after A + B. And the solvent, which changes most where charges appear or disappear.
