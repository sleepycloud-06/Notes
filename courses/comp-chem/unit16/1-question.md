# From a question to a calculation | sharpen it until it is an energy difference

## Three kinds of questions | and what a calculation can add
“I want to understand my catalyst” is not a question. A calculation needs something that can be true or false. Most useful questions belong to one of three kinds:

!copy
| Kind | Example | What you calculate |
|---|---|---|
| **Decide** between explanations | Does the acid attack the oxygen or the nitrogen atom? | two competing paths |
| **Explain** a trend | Why is the fluorinated catalyst 50 times faster? | the same path for both, and what differs |
| **Predict** and rank | Which of these 30 molecules absorbs near 600 nm? | the same number for all 30 |

The first kind is the strongest use of theory. An experiment shows what happened, a calculation shows what the alternatives would have cost.

### 讲解: 把想法磨成“可以判断对错”的问题
“我想了解我的催化剂”不是问题。能算的问题必须能归结为**能量差**或某个可测的量，而且答案可以是“否”。

三类好问题：**判别**（两种解释哪个对）、**解释**（为什么 A 比 B 快）、**预测/排序**（30 个分子里哪个最好）。第一类最能发挥计算的长处：实验告诉你发生了什么，计算告诉你“没发生的那些路”有多贵。

## Four tests before you start | ten minutes that save a month
1. **Can it be false?** If every possible result would fit your story, the calculation is useless.
2. **How large is the effect?** A factor of 2 in a rate is 0.4 kcal/mol, smaller than any error. A factor of 1000 is 4 kcal/mol, and this can work.
3. **Do the errors cancel?** Two similar paths of one molecule: yes. Two reactions with different charges: no.
4. **What is known?** Is there at least one measured number that you can use as a test of the method?

### Worked example: Sharpen a vague wish
A student in a synthesis group says: “My coupling gives a side product. Can you calculate why?”

1. **Ask back.** Which side product, how much, does the ratio change with temperature or solvent? Answer: 20% of the product of a hydrogen transfer (\(\beta\)-elimination), more at higher temperature.
2. **Translate.** Two paths start from the same intermediate, so the ratio 80:20 at 80 °C means \(\Delta\Delta G^\ddagger=RT\ln4=0.7\times1.39=0.97\) kcal/mol.
3. **Is it large enough?** The absolute value is too small for a prediction from nothing. But the *change* with a different ligand could be 2 to 3 kcal/mol, and that can be calculated.
4. **The sharp question:** “For which of these five ligands is the difference between the two barriers largest?” The known 80:20 is the test of the method.

## When not to calculate | honest advice
- When the experiment is quicker. Trying four solvents takes an afternoon.
- When the system is not known: a mixture, an undefined solid, an unknown active species. A calculation needs a structure.
- When the answer needs an accuracy that nobody has, such as a solubility within 10%.

## Common confusions | why each one is tempting
- **“First I calculate everything, then I see what comes out.”** You will find a hundred numbers and no question that they answer.
- **“A calculation proves the mechanism.”** It can exclude mechanisms. The one that remains is only the best that you have thought of.
- **“A negative result is a failure.”** “The proposed path has a barrier of 45 kcal/mol and is impossible” is a strong and useful result.

## [copy] In your notebook | the start of every project
### The question
one sentence :: that can be false
translation :: which difference of energies
size of the effect :: factor 10 = 1.4 kcal/mol; compare with the error
known number :: my test
### Not suited
too small, no structure, quicker by experiment :: do something else

## [practice] Check yourself | try first, then open the answer
? Sharpen this wish: “I want to know whether my new porous material is good for {CO2}.”
: For example: “Is the binding of {CO2} in the pore stronger than that of {N2} by at least 3 kcal/mol, and weaker than 12, so that it can be released by mild heating?” It can be false, it has numbers, and measured heats of adsorption of a similar material can serve as a test.
? A trend: catalyst B is 5 times faster than A. Is this a good target for a calculation?
: \(1.36\log5=0.95\) kcal/mol. It is at the limit. If A and B differ only in a distant substituent, the errors cancel and it may work. It would be better to find a pair with a larger difference, and to look at a whole series of catalysts.
? Why should you decide which measured number is your test *before* you calculate?
: Afterwards you are tempted to choose the number that fits. A test only counts if it could have failed.
