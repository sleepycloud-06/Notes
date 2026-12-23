# Four sources of error | and how to test each of them

## Where can it go wrong? | make a list before you calculate
When a calculation disagrees with an experiment, the first suspect is always the functional. Often it is innocent. There are four places where errors enter:

<svg xmlns="http://www.w3.org/2000/svg" width="446" height="178" viewBox="0 0 446 178" role="img" aria-label="Four sources of error: model, method, basis set, numbers. The model is the most dangerous one" font-size="13.5" fill="var(--ink)"><path d="M28 132V18Q28 14 32 14H92Q96 14 96 18V132Z" fill="var(--kaki)" fill-opacity="0.8" stroke-linejoin="round"/><text x="62" y="150" text-anchor="middle" font-size="13.2" font-weight="700">model</text><text x="62" y="167" text-anchor="middle" fill="var(--muted)" font-size="13">wrong molecule?</text><path d="M136 132V66Q136 62 140 62H200Q204 62 204 66V132Z" fill="var(--arrow)" fill-opacity="0.8" stroke-linejoin="round"/><text x="170" y="150" text-anchor="middle" font-size="13.2" font-weight="700">method</text><text x="170" y="167" text-anchor="middle" fill="var(--muted)" font-size="13">functional</text><path d="M244 132V94Q244 90 248 90H308Q312 90 312 94V132Z" fill="var(--move)" fill-opacity="0.8" stroke-linejoin="round"/><text x="278" y="150" text-anchor="middle" font-size="13.2" font-weight="700">basis set</text><text x="278" y="167" text-anchor="middle" fill="var(--muted)" font-size="13">too small?</text><path d="M352 132V120Q352 116 356 116H416Q420 116 420 120V132Z" fill="var(--muted)" fill-opacity="0.8" stroke-linejoin="round"/><text x="386" y="150" text-anchor="middle" font-size="13.2" font-weight="700">numbers</text><text x="386" y="167" text-anchor="middle" fill="var(--muted)" font-size="13">grid, thresholds</text><path d="M20 132L430 132" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><text x="436" y="22" text-anchor="end" fill="var(--muted)" font-size="13">typical size of the error,</text><text x="436" y="38" text-anchor="end" fill="var(--muted)" font-size="13">if nobody checks it</text></svg>

1. **The model.** Did you calculate the right molecule? The right conformer, protonation state and spin state? With the solvent, the counterion, the neighbors that matter?
2. **The method.** The functional and its known weaknesses: self-interaction, dispersion, static correlation.
3. **The basis set** and other cut-offs that can be made better systematically.
4. **The numbers.** The grid, loose convergence, a wrong solution of the SCF, a typing error in the input.

The order of the list is the order of the damage in published work. Wrong models are the most common serious error, and no functional can repair them.

### 讲解: 误差的四个来源
1. **模型**：算的是不是那个分子？构象、质子化状态、自旋态、溶剂、对离子对不对？
2. **方法**：泛函的固有弱点；
3. **基组**：可以系统性地加大来检验；
4. **数值**：格点、收敛阈值、SCF 收敛到错误的态、输入写错。

计算和实验不一致时，人们总先怪泛函，其实**模型错误**最常见、危害最大，而且换多好的泛函都救不了。

## An error budget | how large, and how to find out
For each source there is a test. Change this one thing, and see how much the answer moves:

!copy
| Source | Test | Typical effect on a reaction energy |
|---|---|---|
| conformer | search with CREST, for all species | 0 to 5 kcal/mol |
| protonation, spin state | calculate the alternatives | 0 to 50 |
| solvent | with and without; add one or two real molecules | 1 to 10, for ions up to 100 |
| functional | a second one from another school | 1 to 5 |
| basis set | one step larger | 0.5 to 3 with a triple-ζ basis set |
| entropy | 1 atm or 1 mol/L? soft modes? | 1 to 3 |
| grid, thresholds | one level finer | below 0.2 if the defaults are modern |

You do not need to do every test for every molecule. Do them for one typical reaction of your study, write down how much each one changes the answer, and spend your computer time on the largest.

### Worked example: A budget for one barrier
You calculated a barrier of 21.4 kcal/mol with PBE0-D4/def2-TZVPP and an implicit solvent, on r2SCAN-3c structures. The tests give:

| Test | New value | Change |
|---|---|---|
| ωB97M-V in place of PBE0-D4 | 22.9 | +1.5 |
| def2-QZVPP | 21.7 | +0.3 |
| second conformer of the transition state | 20.8 | −0.6 |
| one real water molecule at the oxygen atom | 17.6 | −3.8 |
| finer grid | 21.4 | 0.0 |

1. **The largest change** comes from the water molecule. It takes part in the reaction, so it belongs in the model. This is not an uncertainty. It is a discovery.
2. **Take the better model** and the better conformer: about 17.0.
3. **What remains** is the difference of the functionals, 1.5, and the usual error of the solvent model, about 2. Added as squares: \(\sqrt{1.5^2+2^2}=2.5\).
4. **Report** “17 ± 3 kcal/mol, with one explicit water molecule”.

### 讲解: 误差预算
对一个典型反应，把每个来源单独改一次，记下结果变多少。变化最大的那一项，就是最该花时间的地方。

例子里，换泛函变 1.5，加大基组变 0.3，而**加一个真实水分子变了 3.8**。这说明水参与了反应，模型本身需要改。继续纠结泛函就是浪费时间。

## Accuracy and precision | the digits do not tell
A program prints −457.283914726 hartree. All digits are reproducible, and this is **precision**. Whether the reaction energy made from such numbers is right to 1 or 10 kcal/mol is **accuracy**, and the digits say nothing about it. In a paper give energies to 0.1 kcal/mol. The second decimal place is noise, and more digits only show that the author has not thought about the error.

## Common confusions | why each one is tempting
- **“The result agrees with experiment, so the calculation is right.”** Two errors may have cancelled. Test the parts: does the result survive a better basis set and another functional?
- **“I used a very good method, so the result is reliable.”** For the wrong conformer a perfect method gives a perfect wrong answer.
- **“The experiment is the truth.”** Experiments have errors too, and they often measure something slightly different: another temperature, a mixture, an apparent barrier. Read how the number was obtained.

## [copy] In your notebook | drawings first, then the why
### Four sources
<svg xmlns="http://www.w3.org/2000/svg" width="446" height="178" viewBox="0 0 446 178" role="img" aria-label="Four sources of error: model, method, basis set, numbers. The model is the most dangerous one" font-size="13.5" fill="var(--ink)"><path d="M28 132V18Q28 14 32 14H92Q96 14 96 18V132Z" fill="var(--kaki)" fill-opacity="0.8" stroke-linejoin="round"/><text x="62" y="150" text-anchor="middle" font-size="13.2" font-weight="700">model</text><text x="62" y="167" text-anchor="middle" fill="var(--muted)" font-size="13">wrong molecule?</text><path d="M136 132V66Q136 62 140 62H200Q204 62 204 66V132Z" fill="var(--arrow)" fill-opacity="0.8" stroke-linejoin="round"/><text x="170" y="150" text-anchor="middle" font-size="13.2" font-weight="700">method</text><text x="170" y="167" text-anchor="middle" fill="var(--muted)" font-size="13">functional</text><path d="M244 132V94Q244 90 248 90H308Q312 90 312 94V132Z" fill="var(--move)" fill-opacity="0.8" stroke-linejoin="round"/><text x="278" y="150" text-anchor="middle" font-size="13.2" font-weight="700">basis set</text><text x="278" y="167" text-anchor="middle" fill="var(--muted)" font-size="13">too small?</text><path d="M352 132V120Q352 116 356 116H416Q420 116 420 120V132Z" fill="var(--muted)" fill-opacity="0.8" stroke-linejoin="round"/><text x="386" y="150" text-anchor="middle" font-size="13.2" font-weight="700">numbers</text><text x="386" y="167" text-anchor="middle" fill="var(--muted)" font-size="13">grid, thresholds</text><path d="M20 132L430 132" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><text x="436" y="22" text-anchor="end" fill="var(--muted)" font-size="13">typical size of the error,</text><text x="436" y="38" text-anchor="end" fill="var(--muted)" font-size="13">if nobody checks it</text></svg>

model :: conformer, protonation, spin, solvent
method :: functional
basis set :: can be improved step by step
numbers :: grid, thresholds, typing errors
### Budget
test :: change one thing, note the change
combine :: \(\sqrt{a^2+b^2+\ldots}\) for independent errors
report :: 0.1 kcal/mol, with an uncertainty and its reason

## [practice] Check yourself | try first, then open the answer
? A calculated acidity is wrong by 12 kcal/mol. Your colleague wants to try five more functionals. What do you suggest?
: Functionals differ by a few kcal/mol for such a reaction, so none of them can explain 12. Suspect the model: ions in water need a good description of the solvent, often with explicit water molecules. Also check the standard state and the free energy of the proton.
? Two results: 14.2 kcal/mol with a double-ζ basis set and 16.9 with a triple-ζ one. Is 16.9 converged?
: You cannot know from two numbers. The change of 2.7 is large. Go one step further. If the quadruple-ζ result is 17.4, the rest that is still missing is about 0.2 to 0.5.
? Why should the uncertainties of the functional and of the solvent model be added as squares and not directly?
: They have different origins and are independent. It is unlikely that both have their largest value in the same direction. For independent errors the squares add. If two errors have the same cause, they must be added directly.
