# How to study with these pages | make every number yours

## Predict, run, compare, explain | four steps for every lab
Running a script teaches little. What teaches is the moment when the number is not what you expected. To have this moment, you must expect something. So write down a guess before every run, even a rough one: “the bond gets longer”, “about 5 kcal/mol”, “B3LYP higher than PBE”.

<svg xmlns="http://www.w3.org/2000/svg" width="446" height="100" viewBox="0 0 446 100" role="img" aria-label="Predict, run, compare, explain: four steps in a loop" font-size="13.5" fill="var(--ink)"><rect x="7" y="10" width="94" height="44" rx="6" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.4"/><text x="54" y="28.7" text-anchor="middle" font-size="13" font-weight="700">1 predict</text><text x="54" y="44.7" text-anchor="middle" fill="var(--muted)" font-size="13">write a guess</text><path d="M102 32L112.4 32" fill="none" stroke="var(--ink)" stroke-width="1.5" stroke-linejoin="round"/><path d="M118 32L111 34.9L111 29.1Z" fill="var(--ink)"/><rect x="119" y="10" width="94" height="44" rx="6" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.4"/><text x="166" y="28.7" text-anchor="middle" font-size="13" font-weight="700">2 run</text><text x="166" y="44.7" text-anchor="middle" fill="var(--muted)" font-size="13">and check</text><path d="M214 32L224.4 32" fill="none" stroke="var(--ink)" stroke-width="1.5" stroke-linejoin="round"/><path d="M230 32L223 34.9L223 29.1Z" fill="var(--ink)"/><rect x="231" y="10" width="94" height="44" rx="6" fill="var(--surface)" stroke="var(--move)" stroke-width="2.2"/><text x="278" y="28.7" text-anchor="middle" font-size="13" font-weight="700">3 compare</text><text x="278" y="44.7" text-anchor="middle" fill="var(--muted)" font-size="13">surprised?</text><path d="M326 32L336.4 32" fill="none" stroke="var(--ink)" stroke-width="1.5" stroke-linejoin="round"/><path d="M342 32L335 34.9L335 29.1Z" fill="var(--ink)"/><rect x="343" y="10" width="94" height="44" rx="6" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.4"/><text x="390" y="28.7" text-anchor="middle" font-size="13" font-weight="700">4 explain</text><text x="390" y="44.7" text-anchor="middle" fill="var(--muted)" font-size="13">in one sentence</text><path d="M390 55V76H54" fill="none" stroke="var(--muted)" stroke-width="1.3" stroke-linejoin="round"/><path d="M54 76L54 61.6" fill="none" stroke="var(--muted)" stroke-width="1.3" stroke-linejoin="round"/><path d="M54 56L56.9 63L51.1 63Z" fill="var(--muted)"/><text x="222" y="90" text-anchor="middle" fill="var(--muted)" font-size="12.5">change one thing and do it again</text></svg>
!cap The third step is the important one. A surprise is either a mistake or something new to learn, and you have to find out which.

Then compare, and explain the difference in one sentence. If you cannot, you have found the next thing to read. After a few weeks your guesses become good. This feeling for sizes is what experienced people have, and it is the best protection against wrong results.

### 讲解: 先猜，再算
直接跑脚本学不到多少东西。**每次运行前先写下一个猜测**，哪怕很粗：键会变长还是变短？能量差大概几个 kcal/mol？

结果和猜测不一样时，要么是操作有错，要么是有新东西可学，两种情况都值得花时间弄清楚。坚持几个星期，你会对“数量级”有感觉，这正是有经验的人一眼看出错误结果的原因。

## The rule of the course | no check, no meaning
Never interpret a number that has not passed its check. The checks are simple, and each unit adds one or two.

!copy
| You calculated | Check before you believe it |
|---|---|
| any energy | Did the program say it converged? Right charge and multiplicity? |
| a structure | Vibrations: no imaginary one for a stable molecule |
| a transition state | Exactly one imaginary vibration, and it moves the right atoms |
| an energy difference | Same functional, same basis set, same settings on both sides |
| anything new | A similar case with a known answer, calculated in the same way |

**Which numbers in these pages are real?** Tables, figures and labs contain measured values, or calculations that were run for these notes. Worked examples about a compound without a name, such as “a dye” or “a catalyst”, are practice cases. Their numbers are invented, but have a realistic size.

### 讲解: 不检查就不解读
这是全课唯一的“硬规则”：**没有通过检查的数字，不要解读**。最常用的是最后一行：先用同样的方法算一个已知答案的类似体系，看误差有多大，再去算未知的。

## Good company | a few sources that are worth your time
You will meet questions that these pages do not answer. A few sources are better than a long list.

- **For ORCA:** the [official tutorials](https://www.faccts.de/docs/orca/7.0/tutorials/). They are written by the developers and go from the first water molecule to transition states.
- **For choosing a method:** Bursch, Mewes, Hansen and Grimme, [Best-Practice DFT Protocols](https://doi.org/10.1002/anie.202205735), 2022, free to read. Read it after Unit 6; it will then be easy.
- **In Chinese:** the blog of Sobereva (卢天), starting with [how to begin with quantum chemistry](http://sobereva.com/355). His forum, [计算化学公社](http://bbs.keinsci.com), has answers to almost every error message.
- **For Python:** the free [MolSSI course](https://education.molssi.org/resources.html) on scripting for molecular scientists.
- **For numbers to compare with:** the [NIST database CCCBDB](https://cccbdb.nist.gov) holds measured and calculated values for small molecules, and the [NIST WebBook](https://webbook.nist.gov/chemistry/) has heats of formation and spectra.

At the University of Chicago, CHEM 26100 (quantum mechanics) and CHEM 26800 (Quantum Molecular and Materials Modeling) lead further. These pages prepare you well for both.

## Common confusions | about learning, not about chemistry
- **“I understood the page, so I can do it.”** Close the page and do the example again on paper. This is where the gaps show.
- **“The lab worked, so I am done.”** Change one thing and predict what happens: another molecule, another basis set. This second run teaches more than the first.
- **“My result differs in the sixth decimal, so something is wrong.”** Different computers and versions differ there. Look at differences in kcal/mol, and worry above 0.1.

## [copy] In your notebook | a page for every lab
### Head of the page
question :: one sentence
guess :: a number, or at least a direction
method :: functional / basis set, charge, multiplicity
### After the run
check :: converged? vibrations? right molecule?
result :: with unit and method
because :: one sentence that explains it

## [practice] Check yourself | try first, then open the answer
? You calculate the binding energy of a new host and guest and get −9 kcal/mol. There is no experiment. What gives you a reason to trust or doubt the number?
: A similar case with a known answer. Take a smaller complex with the same kind of attraction, for which a measured or very accurate value exists, and calculate it in exactly the same way. If you are 1 kcal/mol off there, expect an error of about that size here, or somewhat more, because the errors grow with the size of the contact.
? Why is it a bad idea to compare an energy from a paper with your own, when the functional is the same but the basis set is not?
: Total energies depend strongly on the basis set. Between a small and a large basis set the energy of a single water molecule changes by about 70 kcal/mol, far more than any chemical effect. Only differences that were calculated with the same settings on both sides can be compared.
