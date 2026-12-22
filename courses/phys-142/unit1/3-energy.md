# The energy of a set of charges | Purcell 1.5–1.6 · the work it takes to bring charges together

## Assembling charges takes work | Purcell 1.5
Pushing two charges of the same sign together is like compressing a spring. The work you do is not lost. It is stored, and it comes back when you let go. This stored work is the **potential energy** \(U\) of the arrangement.

<svg xmlns="http://www.w3.org/2000/svg" width="250" height="170" viewBox="0 0 250 170" role="img" aria-label="Four charges at the corners of a square: four sides and two diagonals make six pairs" font-size="14" fill="var(--ink)"><path d="M40 30L150 30" stroke="var(--ink)" stroke-width="1.6"/><path d="M150 30L150 140" stroke="var(--ink)" stroke-width="1.6"/><path d="M150 140L40 140" stroke="var(--ink)" stroke-width="1.6"/><path d="M40 140L40 30" stroke="var(--ink)" stroke-width="1.6"/><path d="M40 30L150 140" stroke="var(--move)" stroke-width="1.8" stroke-dasharray="6 4"/><path d="M150 30L40 140" stroke="var(--move)" stroke-width="1.8" stroke-dasharray="6 4"/><circle cx="40" cy="30" r="12" fill="var(--kaki)"/><text x="40" y="35" fill="var(--surface)" text-anchor="middle" font-size="15" font-weight="700">+</text><circle cx="150" cy="30" r="12" fill="var(--kaki)"/><text x="150" y="35" fill="var(--surface)" text-anchor="middle" font-size="15" font-weight="700">+</text><circle cx="150" cy="140" r="12" fill="var(--kaki)"/><text x="150" y="144.9" fill="var(--surface)" text-anchor="middle" font-size="15" font-weight="700">+</text><circle cx="40" cy="140" r="12" fill="var(--kaki)"/><text x="40" y="144.9" fill="var(--surface)" text-anchor="middle" font-size="15" font-weight="700">+</text><text x="95" y="22" text-anchor="middle"><tspan font-style="italic">a</tspan></text><text x="116" y="104" fill="var(--move)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">√2 <tspan font-style="italic">a</tspan></text><text x="172" y="74">4 sides</text><text x="172" y="96" fill="var(--move)" font-size="13">2 diagonals</text></svg>
!cap Four charges make six pairs: four sides and two diagonals.

To find it, bring the charges in from far away, one at a time. The first costs nothing, because there is nothing to push against. Moving \(q_2\) in against \(q_1\) takes the work \[W=-\int_\infty^{r_{12}}\frac{kq_1q_2}{r^2}\,dr=\frac{kq_1q_2}{r_{12}}\] Every further charge is pushed against all those already in place. In the end there is one term for each pair, whatever the order was. \(N\) charges make \(N(N-1)/2\) pairs.

The sign tells you what happens when you let go. If \(U>0\) the set flies apart. If \(U<0\) it is **bound**, and you must supply \(|U|\) to pull it to pieces.

!copy \(U=\displaystyle\sum_{\text{pairs}}\frac{kq_iq_j}{r_{ij}}=\frac12\sum_i\sum_{j\ne i}\frac{kq_iq_j}{r_{ij}}\)

### Worked example: Four charges \(+q\) at the corners of a square of side \(a\)
Count the pairs first: four sides of length \(a\) and two diagonals of length \(\sqrt2\,a.\) Each pair gives \(kq^2\) divided by its distance: \[\begin{aligned}U&= \frac{kq^2}{a}\Big(4+\frac{2}{\sqrt2}\Big)\\ &= (4+\sqrt2)\frac{kq^2}{a}\\ &\approx 5.41\,\frac{kq^2}{a}\end{aligned}\]

The energy is positive. Let go, and the four charges fly apart.

### 讲解: 每一对电荷只算一次
“一组电荷的能量”的意思是：把它们一个一个从无穷远处搬到最后的位置，**外力**总共要做多少功。搬第一个不用做功（还没有别的电荷）；搬第二个要克服第一个的力；搬第三个要同时克服前两个，依此类推。

所以总能量就是**每一对电荷各算一次** \(kq_iq_j/r_{ij}\text{，}\)再全部加起来。双重求和写法里每一对会被算两次\(\text{（}i,j\) 和 \(j,i\text{）}\text{，}\)所以前面要乘 \(\tfrac12\text{。}\)

数电荷对的方法：\(N\) 个电荷有 \(N(N-1)/2\) 对。正方形四个角共 6 对：4 条边加 2 条对角线。漏掉对角线是最常见的错。

正负号很重要：同号电荷挤在一起，\(U>0\text{，}\)松手就会散开；正负交错排列时 \(U<0\text{，}\)这就是离子晶体能结合在一起的原因（见下一张卡片）。

## A one-dimensional ionic crystal | Purcell 1.6
A salt crystal holds together, although half of the ions around any ion repel it. A row of alternating charges shows why. The row has far too many pairs to list. But every ion sees the same surroundings, so it is enough to study one of them.

<svg xmlns="http://www.w3.org/2000/svg" width="344" height="78" viewBox="0 0 344 78" role="img" aria-label="A row of ions, alternately plus and minus, equally spaced a distance a apart" font-size="14" fill="var(--ink)"><circle cx="43" cy="30" r="11" fill="var(--arrow)"/><text x="43" y="34.5" fill="var(--surface)" text-anchor="middle" font-size="13.8" font-weight="700">−</text><circle cx="86" cy="30" r="11" fill="var(--kaki)"/><text x="86" y="34.5" fill="var(--surface)" text-anchor="middle" font-size="13.8" font-weight="700">+</text><circle cx="129" cy="30" r="11" fill="var(--arrow)"/><text x="129" y="34.5" fill="var(--surface)" text-anchor="middle" font-size="13.8" font-weight="700">−</text><circle cx="172" cy="30" r="14" fill="var(--kaki)"/><text x="172" y="35.8" fill="var(--surface)" text-anchor="middle" font-size="17.5" font-weight="700">+</text><circle cx="215" cy="30" r="11" fill="var(--arrow)"/><text x="215" y="34.5" fill="var(--surface)" text-anchor="middle" font-size="13.8" font-weight="700">−</text><circle cx="258" cy="30" r="11" fill="var(--kaki)"/><text x="258" y="34.5" fill="var(--surface)" text-anchor="middle" font-size="13.8" font-weight="700">+</text><circle cx="301" cy="30" r="11" fill="var(--arrow)"/><text x="301" y="34.5" fill="var(--surface)" text-anchor="middle" font-size="13.8" font-weight="700">−</text><circle cx="172" cy="30" r="18" fill="none" stroke="var(--ink)" stroke-width="1.6"/><text x="17" y="35" fill="var(--muted)" text-anchor="middle" font-size="16">⋯</text><text x="327" y="35" fill="var(--muted)" text-anchor="middle" font-size="16">⋯</text><path d="M172 60L215 60M172 65L172 55M215 65L215 55" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="193.5" y="75" fill="var(--muted)" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">a</tspan></text></svg>
!cap Every ion sees the same surroundings, so it is enough to add up the terms for one of them.

1. **Pick one ion.** Its neighbors at distance \(na,\) one on each side, have the sign \((-1)^n\) relative to it.
2. **Add their terms:** \[\begin{aligned}&\frac{2ke^2}{a}\Big(-1+\frac12-\frac13+\cdots\Big)\\ &\quad=-2\ln2\,\frac{ke^2}{a}\end{aligned}\]
3. **Multiply by \(N\) and halve,** because every pair was counted from both ends: \(U=-N\ln2\,\cfrac{ke^2}{a}\approx-0.693\,N\,\cfrac{ke^2}{a}.\)
4. **Check the sign.** It is negative, so the chain is bound. For the real three-dimensional NaCl lattice Purcell finds \(-0.874\,N\,ke^2/a.\)

### 讲解: 只算一个离子，再乘 N/2
这是 Purcell 1.6 节 NaCl 晶体能量的一维简化版，思路完全一样：

- 晶体里每个离子的环境都一样，所以只算**一个离子**和其他所有离子的作用，再乘离子总数 \(N\text{；}\)
- 乘 \(\tfrac12\text{，}\)因为每一对被两个离子各算了一次。

求和用到 \(\ln2=1-\tfrac12+\tfrac13-\cdots\text{。}\)这个级数只是条件收敛：如果先把正项加完，会发散。物理上要按“近似电中性的一圈一圈”往外加，Purcell 在 3D 的情况下特别强调了这一点。

结论 \(U<0\text{：}\)要把晶体拆成分散的离子，需要外界提供能量。这正是化学里“晶格能”的静电部分。

## Common confusions | why each one is tempting
- **“A square of charges has four pairs.”** The four sides are easy to see, but the two diagonals are pairs as well. Four charges make six pairs.
- **“Sum over all \(i\) and all \(j.\)”** Then you meet every pair twice, once from each end. Divide by 2, or list each pair once.
- **“Energy goes as \(1/r^2,\) like the force.”** Energy is force added up along a path, and the integral of \(1/r^2\) is \(1/r.\)
- **“Energy is positive.”** Two opposite charges have negative energy: you have to pay to separate them. Keep the signs of the charges.

## [copy] In your notebook | drawings first, then the why
### Energy of a set of charges
<svg xmlns="http://www.w3.org/2000/svg" width="220" height="150" viewBox="0 0 250 170" role="img" aria-label="Four charges at the corners of a square: four sides and two diagonals make six pairs" font-size="14" fill="var(--ink)"><path d="M40 30L150 30" stroke="var(--ink)" stroke-width="1.6"/><path d="M150 30L150 140" stroke="var(--ink)" stroke-width="1.6"/><path d="M150 140L40 140" stroke="var(--ink)" stroke-width="1.6"/><path d="M40 140L40 30" stroke="var(--ink)" stroke-width="1.6"/><path d="M40 30L150 140" stroke="var(--move)" stroke-width="1.8" stroke-dasharray="6 4"/><path d="M150 30L40 140" stroke="var(--move)" stroke-width="1.8" stroke-dasharray="6 4"/><circle cx="40" cy="30" r="12" fill="var(--kaki)"/><text x="40" y="35" fill="var(--surface)" text-anchor="middle" font-size="15" font-weight="700">+</text><circle cx="150" cy="30" r="12" fill="var(--kaki)"/><text x="150" y="35" fill="var(--surface)" text-anchor="middle" font-size="15" font-weight="700">+</text><circle cx="150" cy="140" r="12" fill="var(--kaki)"/><text x="150" y="144.9" fill="var(--surface)" text-anchor="middle" font-size="15" font-weight="700">+</text><circle cx="40" cy="140" r="12" fill="var(--kaki)"/><text x="40" y="144.9" fill="var(--surface)" text-anchor="middle" font-size="15" font-weight="700">+</text><text x="95" y="22" text-anchor="middle"><tspan font-style="italic">a</tspan></text><text x="116" y="104" fill="var(--move)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">√2 <tspan font-style="italic">a</tspan></text><text x="172" y="74">4 sides</text><text x="172" y="96" fill="var(--move)" font-size="13">2 diagonals</text></svg>

rule :: \(U=\displaystyle\sum_{\text{pairs}}\frac{kq_iq_j}{r_{ij}},\) each pair once
pairs :: \(N(N-1)/2;\) a square has 4 sides and 2 diagonals
sign :: \(U>0\) pushed together; \(U<0\) bound
why :: it is the work to bring the charges in from infinity

### Crystal
<svg xmlns="http://www.w3.org/2000/svg" width="344" height="78" viewBox="0 0 344 78" role="img" aria-label="A row of ions, alternately plus and minus, equally spaced a distance a apart" font-size="14" fill="var(--ink)"><circle cx="43" cy="30" r="11" fill="var(--arrow)"/><text x="43" y="34.5" fill="var(--surface)" text-anchor="middle" font-size="13.8" font-weight="700">−</text><circle cx="86" cy="30" r="11" fill="var(--kaki)"/><text x="86" y="34.5" fill="var(--surface)" text-anchor="middle" font-size="13.8" font-weight="700">+</text><circle cx="129" cy="30" r="11" fill="var(--arrow)"/><text x="129" y="34.5" fill="var(--surface)" text-anchor="middle" font-size="13.8" font-weight="700">−</text><circle cx="172" cy="30" r="14" fill="var(--kaki)"/><text x="172" y="35.8" fill="var(--surface)" text-anchor="middle" font-size="17.5" font-weight="700">+</text><circle cx="215" cy="30" r="11" fill="var(--arrow)"/><text x="215" y="34.5" fill="var(--surface)" text-anchor="middle" font-size="13.8" font-weight="700">−</text><circle cx="258" cy="30" r="11" fill="var(--kaki)"/><text x="258" y="34.5" fill="var(--surface)" text-anchor="middle" font-size="13.8" font-weight="700">+</text><circle cx="301" cy="30" r="11" fill="var(--arrow)"/><text x="301" y="34.5" fill="var(--surface)" text-anchor="middle" font-size="13.8" font-weight="700">−</text><circle cx="172" cy="30" r="18" fill="none" stroke="var(--ink)" stroke-width="1.6"/><text x="17" y="35" fill="var(--muted)" text-anchor="middle" font-size="16">⋯</text><text x="327" y="35" fill="var(--muted)" text-anchor="middle" font-size="16">⋯</text><path d="M172 60L215 60M172 65L172 55M215 65L215 55" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="193.5" y="75" fill="var(--muted)" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">a</tspan></text></svg>

one ion :: \(-2\ln2\,\cfrac{ke^2}{a}\) (alternating signs, both sides)
all :: \(U=\frac12N\times\) (one ion) \(=-N\ln2\,\cfrac{ke^2}{a}\)
why ½ :: each pair belongs to two ions

## [practice] Check yourself | try first, then open the answer

? Charges \(+q,\) \(+q\) and \(-q\) sit at the corners of an equilateral triangle of side \(a.\) Find the energy. Does it take work to pull the set apart? | the sum over pairs
: Three pairs, all at distance \(a{:}\) one \((+,+)\) gives \(+kq^2/a\) and two \((+,-)\) give \(-2kq^2/a.\) So \(U=-\cfrac{kq^2}{a}.\)

It is negative, so the set is bound: you must supply \(kq^2/a\) to take it apart completely.

? Four charges of size \(q\) sit at the corners of a square of side \(a,\) with signs alternating around the square: \(+,-,+,-.\) Find the energy and compare it with four charges \(+q.\) | the worked example with signs
: The four sides join opposite charges: \(-4kq^2/a.\) The two diagonals join equal charges: \(+2kq^2/(\sqrt2a).\) So \(U=(-4+\sqrt2)\cfrac{kq^2}{a}=-2.59\,\cfrac{kq^2}{a}.\)

With four \(+q\) it was \(+5.41\,kq^2/a.\) Alternating signs put opposite charges next to each other, which is why ionic crystals hold together.

? In a simple picture of the hydrogen atom the electron is \({0.53\times10^{-10}}\) m from the proton. How much energy, in joules and in electron volts \((1\ \text{eV}={1.602\times10^{-19}}\ \text{J}),\) does it take to pull the two charges apart, starting and ending at rest? | one pair, with numbers
: \(|U|=\cfrac{ke^2}{r}\) with \(ke^2={2.31\times10^{-28}}\ \text{J·m},\) so \(|U|=\cfrac{2.31\times10^{-28}}{0.53\times10^{-10}}={4.35\times10^{-18}}\ \text{J}=\) **27.2 eV**.

The measured ionization energy is 13.6 eV, half of this. In the real atom the electron already has 13.6 eV of kinetic energy, so only half has to be supplied. (This goes beyond Purcell chapter 1.)

**思路** 只有一对电荷，所以能量就是一项。和化学里 13.6 eV 的电离能相差一倍，是因为原子里的电子本来就有动能。
