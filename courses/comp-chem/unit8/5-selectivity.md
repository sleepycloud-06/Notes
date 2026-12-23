# Which product? | the difference of two barriers

## Two passes from one valley | ratios are more accurate than rates
Often a molecule can react in two ways: at two positions, to the left or to the right face, to *cis* or *trans*. If both paths start from the same valley, the ratio of the products depends only on the difference of the two barriers:

!copy \(\displaystyle\frac{[P_1]}{[P_2]}=\frac{k_1}{k_2}=e^{\,(\Delta G_2^\ddagger-\Delta G_1^\ddagger)/RT}\)

<svg xmlns="http://www.w3.org/2000/svg" width="446" height="216" viewBox="0 0 446 216" role="img" aria-label="One reactant, two transition states: the lower pass leads to the main product" font-size="13.5" fill="var(--ink)"><path d="M223 158C172.2 158 160.8 52 110 52C81.2 52 74.8 176 46 176" fill="none" stroke="var(--move)" stroke-width="2.3" stroke-linejoin="round"/><path d="M223 158C273.9 158 285.1 28 336 28C364.8 28 371.2 190 400 190" fill="none" stroke="var(--kaki)" stroke-width="2.3" stroke-linejoin="round"/><circle cx="223" cy="158" r="5" fill="var(--ink)" stroke="var(--surface)" stroke-width="1.5"/><text x="223" y="180" text-anchor="middle" font-size="13">reactant</text><text x="110" y="40" text-anchor="middle" fill="var(--move)" font-size="13">lower pass</text><text x="336" y="17" text-anchor="middle" fill="var(--kaki)" font-size="13">higher pass</text><text x="54" y="197" text-anchor="middle" font-size="13">P<tspan dy="3.1" font-size="9.6">1</tspan><tspan dy="-3.1">: main product</tspan></text><text x="392" y="210" text-anchor="middle" font-size="13">P<tspan dy="3.1" font-size="9.6">2</tspan></text><path d="M134 52L262 52" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 4" stroke-linejoin="round"/><path d="M250 28L312 28" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 4" stroke-linejoin="round"/><path d="M256 49.2L256 30.8" fill="none" stroke="var(--arrow)" stroke-width="1.5" stroke-linejoin="round"/><path d="M256 26L258.5 32L253.5 32Z" fill="var(--arrow)"/><path d="M256 54L253.5 48L258.5 48Z" fill="var(--arrow)"/><text x="248" y="45" text-anchor="end" fill="var(--arrow)" font-size="13">ΔΔ<tspan font-style="italic">G</tspan><tspan dy="-4.7" font-size="9.6">‡</tspan></text></svg>

!copy
| \(\Delta\Delta G^\ddagger\) (kcal/mol) at 25 °C | Ratio | Enantiomeric excess |
|---|---|---|
| 0 | 50 : 50 | 0% |
| 0.5 | 70 : 30 | 40% |
| 1.0 | 84 : 16 | 69% |
| 1.36 | 91 : 9 | 82% |
| 2.0 | 97 : 3 | 93% |
| 3.0 | 99.4 : 0.6 | 99% |

This is one of the places where calculations are most useful. The two transition states contain the same atoms and nearly the same bonds, so the errors cancel almost completely. Differences of 1 kcal/mol can often be trusted, although each barrier by itself is uncertain by 3.

It is also dangerous. A few tenths of a kcal/mol decide between 70:30 and 50:50. Everything that was a small error before is now of the same size as the answer: missing conformers, the grid, soft vibrations, the solvent.

### 讲解: 选择性 = 两个势垒之差
从同一个谷底出发有两条路，产物比只取决于两个山口的**高度差** ΔΔG‡。两个过渡态组成相同、键几乎相同，误差大幅抵消，所以选择性常比绝对速率可靠得多。

但也很敏感：1.36 kcal/mol 就是 91:9。所以必须**穷尽每个过渡态的所有构象**，漏掉一个低 0.5 kcal/mol 的构象，结论就可能反过来。

## The shapes before the pass do not matter | Curtin and Hammett
Suppose that the reactant has two conformers, A and B, and each leads to its own product. If the conformers interchange much faster than they react, they form one common pool. Then the ratio of A and B is irrelevant. Only the heights of the two passes count, both measured from the same zero. This is the **Curtin–Hammett principle**.

So it is a mistake to argue: “conformer A is more stable, therefore product A dominates.” The minor conformer can lead to the major product.

## Speed or stability | kinetic and thermodynamic control
If the reaction is irreversible, the lower pass wins: **kinetic control**. If the products can go back, they exchange until the more stable one dominates: **thermodynamic control**. Then you must compare the free energies of the products and not the barriers. The temperature and the time decide which case you have. A calculation can tell you: look at the barrier of the way back. If it is below about 25 kcal/mol at the temperature of the experiment, the product can return.

### Worked example: Predict an enantiomeric excess
A chiral catalyst gives two transition states. For the (*R*) product you found conformers at 0.0 and 0.6 kcal/mol, for the (*S*) product at 1.4 and 1.5. Calculate the ratio at 25 °C, with \(RT=0.5925\).

1. **Add up all conformers of each path.** For *R*: \(1+e^{-0.6/0.5925}=1+0.363=1.363\). For *S*: \(e^{-1.4/0.5925}+e^{-1.5/0.5925}=0.094+0.080=0.174\).
2. **The ratio** is \(1.363:0.174=7.8:1\), or 89 : 11.
3. **The enantiomeric excess** is \(89-11=77\%\) (without rounding in between).
4. **The uncertainty.** An error of 0.5 kcal/mol in the difference leads to anything between 54 and 90%. So report “about 80%, *R* preferred”, and trust the direction more than the number.

## Common confusions | why each one is tempting
- **“The larger the difference in the stability of the products, the better the selectivity.”** Only under thermodynamic control.
- **“I found the best transition state for each product, and that is enough.”** Several conformers of similar energy add their rates. And have you really found the best one? Search with CREST, with the reacting bonds frozen.
- **“My calculation gives 95% ee and the experiment 80%, so the mechanism is wrong.”** The two correspond to 2.2 and 1.3 kcal/mol. The difference is 0.9, a small error.

## [copy] In your notebook | drawings first, then the why
### Two passes
<svg xmlns="http://www.w3.org/2000/svg" width="446" height="216" viewBox="0 0 446 216" role="img" aria-label="One reactant, two transition states: the lower pass leads to the main product" font-size="13.5" fill="var(--ink)"><path d="M223 158C172.2 158 160.8 52 110 52C81.2 52 74.8 176 46 176" fill="none" stroke="var(--move)" stroke-width="2.3" stroke-linejoin="round"/><path d="M223 158C273.9 158 285.1 28 336 28C364.8 28 371.2 190 400 190" fill="none" stroke="var(--kaki)" stroke-width="2.3" stroke-linejoin="round"/><circle cx="223" cy="158" r="5" fill="var(--ink)" stroke="var(--surface)" stroke-width="1.5"/><text x="223" y="180" text-anchor="middle" font-size="13">reactant</text><text x="110" y="40" text-anchor="middle" fill="var(--move)" font-size="13">lower pass</text><text x="336" y="17" text-anchor="middle" fill="var(--kaki)" font-size="13">higher pass</text><text x="54" y="197" text-anchor="middle" font-size="13">P<tspan dy="3.1" font-size="9.6">1</tspan><tspan dy="-3.1">: main product</tspan></text><text x="392" y="210" text-anchor="middle" font-size="13">P<tspan dy="3.1" font-size="9.6">2</tspan></text><path d="M134 52L262 52" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 4" stroke-linejoin="round"/><path d="M250 28L312 28" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 4" stroke-linejoin="round"/><path d="M256 49.2L256 30.8" fill="none" stroke="var(--arrow)" stroke-width="1.5" stroke-linejoin="round"/><path d="M256 26L258.5 32L253.5 32Z" fill="var(--arrow)"/><path d="M256 54L253.5 48L258.5 48Z" fill="var(--arrow)"/><text x="248" y="45" text-anchor="end" fill="var(--arrow)" font-size="13">ΔΔ<tspan font-style="italic">G</tspan><tspan dy="-4.7" font-size="9.6">‡</tspan></text></svg>

ratio :: \(e^{\Delta\Delta G^\ddagger/RT}\); 1.36 kcal/mol = 10 : 1
conformers :: add the rates of all of them on each path
Curtin–Hammett :: fast exchange before the pass: only the passes count
### Control
kinetic :: no way back, compare barriers
thermodynamic :: products exchange, compare products

## [practice] Check yourself | try first, then open the answer
? An experiment gives 95 : 5 at −20 °C. How large is \(\Delta\Delta G^\ddagger\)? Which ratio do you expect at 25 °C, if it stays the same?
: \(RT=0.503\) at 253 K. \(\Delta\Delta G^\ddagger=0.503\ln19=1.48\) kcal/mol. At 25 °C: \(e^{1.48/0.5925}=12.2\), so 92 : 8. Cooling improves selectivity, because the same difference counts more.
? A diene exists to 97% in the *s-trans* form, which cannot react in a Diels–Alder reaction. Does this make the reaction 33 times slower? Does it change the *endo*/*exo* ratio?
: The rate is lower, because the barrier must be counted from the stable *s-trans* form, about 2 kcal/mol lower than the *s-cis* form. This is a factor of about 30. The *endo*/*exo* ratio depends only on the two passes and does not change.
? Two functionals agree that path 1 is favored, by 1.8 and by 2.3 kcal/mol. The individual barriers differ by 5 kcal/mol between the functionals. Is the prediction reliable?
: The direction is quite reliable. The large common error cancels in the difference. The size lies between 95 : 5 and 98 : 2.
