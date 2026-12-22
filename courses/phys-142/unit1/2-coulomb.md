# Charge and Coulomb's law | Purcell 1.1–1.4 · the force between two charges, and among many

## Facts about charge | Purcell 1.1–1.3
Mass is always positive, and gravity only pulls. Electric charge is different: it comes in two kinds, and so matter can be held together by strong forces and still look neutral from outside. These facts about charge are used throughout the course.

- **Two kinds,** called + and −. Like charges repel and unlike charges attract.
- **Conserved:** the total charge of an isolated system never changes. A photon can turn into an electron and a positron, but \(-e+e=0.\)
- **Quantized:** every free charge is a whole number of \(e={1.602\times10^{-19}}\ \text{C}.\) A proton has \(+e,\) an electron \(-e.\)
- **Invariant:** a particle has the same charge however fast it moves. Unit 6 builds magnetism on this.
- **The unit** is the coulomb: \(1\ \text{C}\approx{6.24\times10^{18}}\,e.\) Everyday static charges are nanocoulombs to microcoulombs.
- **Conductors and insulators:** in a metal some electrons move freely; in an insulator charge stays where it is put.

### 讲解: 最常用的是前三条
电荷是物质的一种基本属性，就像质量一样，我们没法用更基本的东西去定义它，只能描述它怎么表现。这几条里最常用的是前三条。

**守恒**比“总量不变”更强：电荷不会在一处消失、同时在远处出现，只能靠电流从一处流到另一处。第 5 单元的电流连续性方程讲的就是这件事。

**量子化**在宏观问题里感觉不到：1 nC 已经是六十亿个电子，所以我们放心地把电荷当成连续分布，写成密度 \(\lambda\text{、}\)\(\sigma\text{、}\)\(\rho\text{。}\)

学过化学的人会觉得很亲切：化学键、离子晶体、分子间作用力，本质上全是电的作用力。

## Coulomb's law | Purcell 1.4
Rub a balloon on your hair and it pulls the hair along. Rub two balloons and they push each other away. **Coulomb's law** says how strongly: the force grows with each charge and falls with the square of the distance.

<svg xmlns="http://www.w3.org/2000/svg" width="340" height="104" viewBox="0 0 340 104" role="img" aria-label="Two positive point charges a distance r12 apart. The unit vector r-hat-12 points from q1 toward q2. The force on q2 points away from q1, and the force on q1 points the other way" font-size="14" fill="var(--ink)"><path d="M104 42L228 42" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="5 4"/><text x="166" y="33" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">r</tspan><tspan dy="0.28em" font-size="75%">12</tspan></text><path d="M148 66L178.8 66" stroke="var(--move2)" stroke-width="2.4"/><path d="M186 66L177 69.8L177 62.2Z" fill="var(--move2)"/><text x="163" y="90" fill="var(--move2)" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-weight="700">r</tspan><tspan dy="0.28em" font-size="75%">12</tspan></text><path d="M163.5 80.7L166.9 77.3L170.3 80.7" fill="none" stroke="var(--move2)" stroke-width="1.6"/><path d="M76 42L22.8 42" stroke="var(--plum)" stroke-width="2.6"/><path d="M14 42L25 37.4L25 46.6Z" fill="var(--plum)"/><text x="44" y="30" fill="var(--plum)" text-anchor="middle" font-size="15"><tspan font-weight="700">F</tspan><tspan dy="0.28em" font-size="75%">1</tspan></text><path d="M256 42L317.2 42" stroke="var(--plum)" stroke-width="2.6"/><path d="M326 42L315 46.6L315 37.4Z" fill="var(--plum)"/><text x="292" y="30" fill="var(--plum)" text-anchor="middle" font-size="15"><tspan font-weight="700">F</tspan><tspan dy="0.28em" font-size="75%">2</tspan></text><circle cx="90" cy="42" r="13" fill="var(--kaki)"/><text x="90" y="47.4" fill="var(--surface)" text-anchor="middle" font-size="16.2" font-weight="700">+</text><circle cx="242" cy="42" r="13" fill="var(--kaki)"/><text x="242" y="47.4" fill="var(--surface)" text-anchor="middle" font-size="16.2" font-weight="700">+</text><text x="90" y="78" text-anchor="middle"><tspan font-style="italic">q</tspan><tspan dy="0.28em" font-size="75%">1</tspan></text><text x="242" y="78" text-anchor="middle"><tspan font-style="italic">q</tspan><tspan dy="0.28em" font-size="75%">2</tspan></text></svg>
!cap Like charges. The force on \(q_2\) points along \(\hat{\mathbf{r}}_{12},\) away from \(q_1.\)

Read the symbols in the formula carefully, because the directions are hidden there. \(\mathbf{F}_2\) is the force on \(q_2.\) The unit vector \(\hat{\mathbf{r}}_{12}\) points from \(q_1,\) the source, to \(q_2,\) where the force acts.

If you put the charges in with their signs, the direction takes care of itself. Equal signs make \(q_1q_2\) positive, and the force points along \(\hat{\mathbf{r}}_{12}{:}\) the charges repel. Opposite signs turn it around: they attract. The force on \(q_1\) is equal and opposite, \(\mathbf{F}_1=-\mathbf{F}_2,\) however unequal the charges are.

!copy \(\mathbf{F}_2=k\,\cfrac{q_1q_2}{r_{12}^2}\,\hat{\mathbf{r}}_{12}\) with \(k=\cfrac{1}{4\pi\epsilon_0}={8.99\times10^{9}}\ \text{N·m}^2/\text{C}^2\)

### Worked example: How strong is the electric force? Compare it with gravity for two protons.
Both forces fall as \(1/r^2,\) so the distance cancels: \[\begin{aligned}\frac{F_e}{F_g}&= \frac{ke^2}{Gm_p^2}\\ &= \frac{({8.99\times10^{9}})({1.602\times10^{-19}})^2}{({6.67\times10^{-11}})({1.673\times10^{-27}})^2}\\ &\approx {1.2\times10^{36}}\end{aligned}\]

You rarely notice this, because matter is almost exactly neutral and the pushes and pulls cancel.

### 讲解: 库仑定律只说了三件事
库仑定律和万有引力长得几乎一样：都和距离平方成反比，都沿着两点连线。区别有两点：电荷有正负，所以既能吸引也能排斥；电力比引力强得多（见上面的例题）。

向量写法看起来复杂，其实只编码了三件事：**大小** \(k|q_1q_2|/r^2\text{，}\)**方向**沿连线，**同号相斥、异号相吸**。好处是把电荷的正负号直接代进去，方向自动就对了。

读法：\(\mathbf{F}_2\) 是“\(q_2\) 受到的力”，\(\hat{\mathbf{r}}_{12}\) 从施力的电荷 \(q_1\) 指向受力的电荷 \(q_2\text{。}\)同号时 \(q_1q_2>0\text{，}\)力和 \(\hat{\mathbf{r}}_{12}\) 同向，也就是把 \(q_2\) 推开。

\(k\) 和 \(\epsilon_0\)（真空介电常数）是同一个常数的两种写法。算数时用 \(k\) 方便；写高斯定律时用 \(\epsilon_0\text{，}\)公式里不会出现 \(4\pi\text{。}\)

\(10^{36}\) 是一个几乎无法想象的比例。那为什么日常生活里感觉到的是引力，而不是电力？因为物质**几乎严格电中性**：正负电荷一样多，电力互相抵消；引力只有吸引，越加越多。

一旦电中性被稍稍打破，电力就会压过一切。Purcell 第 1.1 节的例子是：两个各带 1 C 的电荷相距 1 m，相互作用力约 \({9\times10^{9}}\) N，相当于一百万吨的重量。所以 1 C 是一个巨大的电荷。

## Superposition | Purcell 1.4
With three or more charges you might worry that they disturb one another. They do not. The force between two charges is the same whether or not others are nearby. This is the principle of **superposition**. It is a fact of experiment, not of logic.

<svg xmlns="http://www.w3.org/2000/svg" width="260" height="178" viewBox="0 0 260 178" role="img" aria-label="An equilateral triangle with positive charges at the two bottom corners and a negative charge at the top. The two attractions on the negative charge run along the sides; their sum points straight down" font-size="14" fill="var(--ink)"><path d="M60 142L200 142L130 20.8Z" fill="none" stroke="var(--muted)" stroke-width="1.2"/><path d="M100 72.8L130 124.8" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="4 3"/><path d="M160 72.8L130 124.8" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="4 3"/><path d="M130 20.8L104 65.9" stroke="var(--plum)" stroke-width="2.4"/><path d="M100 72.8L101.4 62L108.6 66.2Z" fill="var(--plum)"/><path d="M130 20.8L156 65.9" stroke="var(--plum)" stroke-width="2.4"/><path d="M160 72.8L151.4 66.2L158.6 62Z" fill="var(--plum)"/><path d="M130 20.8L130 115.2" stroke="var(--move)" stroke-width="3"/><path d="M130 124.8L125 112.8L135 112.8Z" fill="var(--move)"/><circle cx="60" cy="142" r="12" fill="var(--kaki)"/><text x="60" y="146.9" fill="var(--surface)" text-anchor="middle" font-size="15" font-weight="700">+</text><circle cx="200" cy="142" r="12" fill="var(--kaki)"/><text x="200" y="146.9" fill="var(--surface)" text-anchor="middle" font-size="15" font-weight="700">+</text><circle cx="130" cy="20.8" r="12" fill="var(--arrow)"/><text x="130" y="25.8" fill="var(--surface)" text-anchor="middle" font-size="15" font-weight="700">−</text><text x="84" y="62" fill="var(--plum)" text-anchor="end" font-size="15"><tspan font-weight="700">F</tspan><tspan dy="0.28em" font-size="75%">1</tspan></text><text x="176" y="62" fill="var(--plum)" font-size="15"><tspan font-weight="700">F</tspan><tspan dy="0.28em" font-size="75%">2</tspan></text><text x="139" y="112" fill="var(--move)" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-weight="700">F</tspan></text><text x="60" y="172" fill="var(--muted)" text-anchor="middle">+<tspan font-style="italic">q</tspan></text><text x="200" y="172" fill="var(--muted)" text-anchor="middle">+<tspan font-style="italic">q</tspan></text><text x="130" y="160" fill="var(--muted)" text-anchor="middle"><tspan font-style="italic">a</tspan></text><text x="150" y="20" fill="var(--muted)">−<tspan font-style="italic">q</tspan></text></svg>
!cap The two attractions are mirror images, so their sideways parts cancel.

So the total force is the vector sum of the separate forces. Before you add anything, look for symmetry. Parts that must cancel never need to be computed.

!copy \(\mathbf{F}_0=\displaystyle\sum_ik\,\frac{q_0q_i}{r_{i0}^2}\,\hat{\mathbf{r}}_{i0}\)

### Worked example: Charges \(+q\) at two corners of an equilateral triangle of side \(a,\) and \(-q\) at the third. Find the force on \(-q.\)
Each force is an attraction of size \(kq^2/a^2\) along a side. The horizontal parts cancel by symmetry. Each vertical part is \(\cfrac{kq^2}{a^2}\cdot\cfrac{\sqrt3}{2}.\)

So \(F=\sqrt3\,\cfrac{kq^2}{a^2},\) straight down toward the middle of the base.

### 讲解: 先画，再看对称性，最后加分量
**叠加原理**是实验事实：一个电荷受到的力，等于其他每个电荷单独对它的力的向量和，彼此互不干扰。它让整个电磁学变成“线性”的：复杂分布永远可以拆成简单部分，再加起来。

做这类题的固定动作：

- 每个力**单独画**，先用正负号定方向（吸引还是排斥），再写大小；
- **先看对称性**，判断哪些分量一定抵消，可以少算一半；
- 剩下的分量用坐标相加。

例题里两个力关于竖直线左右对称，水平分量必然抵消，只需要算竖直分量。最后答案指向底边中点，和图上的直觉一致。

## Common confusions | why each one is tempting
- **“Add the sizes of the forces.”** This is right only if they point the same way. Two forces of 3 N can add up to 6 N, to nothing, or to anything in between. Add components.
- **“Twice as far means half the force.”** The law has \(r^2,\) so twice as far means a quarter.
- **“The larger charge pushes harder.”** It feels natural, but both forces contain the same product \(q_1q_2.\) They are equal and opposite. What can differ is the acceleration, if the masses differ.
- **“\(\hat{\mathbf{r}}_{12}\) points toward the source.”** It runs from the source to the charge that feels the force.

## [copy] In your notebook | drawings first, then the why
### Coulomb's law
<svg xmlns="http://www.w3.org/2000/svg" width="340" height="104" viewBox="0 0 340 104" role="img" aria-label="Two positive point charges a distance r12 apart. The unit vector r-hat-12 points from q1 toward q2. The force on q2 points away from q1, and the force on q1 points the other way" font-size="14" fill="var(--ink)"><path d="M104 42L228 42" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="5 4"/><text x="166" y="33" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">r</tspan><tspan dy="0.28em" font-size="75%">12</tspan></text><path d="M148 66L178.8 66" stroke="var(--move2)" stroke-width="2.4"/><path d="M186 66L177 69.8L177 62.2Z" fill="var(--move2)"/><text x="163" y="90" fill="var(--move2)" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-weight="700">r</tspan><tspan dy="0.28em" font-size="75%">12</tspan></text><path d="M163.5 80.7L166.9 77.3L170.3 80.7" fill="none" stroke="var(--move2)" stroke-width="1.6"/><path d="M76 42L22.8 42" stroke="var(--plum)" stroke-width="2.6"/><path d="M14 42L25 37.4L25 46.6Z" fill="var(--plum)"/><text x="44" y="30" fill="var(--plum)" text-anchor="middle" font-size="15"><tspan font-weight="700">F</tspan><tspan dy="0.28em" font-size="75%">1</tspan></text><path d="M256 42L317.2 42" stroke="var(--plum)" stroke-width="2.6"/><path d="M326 42L315 46.6L315 37.4Z" fill="var(--plum)"/><text x="292" y="30" fill="var(--plum)" text-anchor="middle" font-size="15"><tspan font-weight="700">F</tspan><tspan dy="0.28em" font-size="75%">2</tspan></text><circle cx="90" cy="42" r="13" fill="var(--kaki)"/><text x="90" y="47.4" fill="var(--surface)" text-anchor="middle" font-size="16.2" font-weight="700">+</text><circle cx="242" cy="42" r="13" fill="var(--kaki)"/><text x="242" y="47.4" fill="var(--surface)" text-anchor="middle" font-size="16.2" font-weight="700">+</text><text x="90" y="78" text-anchor="middle"><tspan font-style="italic">q</tspan><tspan dy="0.28em" font-size="75%">1</tspan></text><text x="242" y="78" text-anchor="middle"><tspan font-style="italic">q</tspan><tspan dy="0.28em" font-size="75%">2</tspan></text></svg>

rule :: \(\mathbf{F}_2=k\,\cfrac{q_1q_2}{r_{12}^2}\,\hat{\mathbf{r}}_{12}\)
signs :: same sign: push; opposite: pull
direction :: \(\hat{\mathbf{r}}_{12}\) runs from the source \(q_1\) to \(q_2\)
pair :: \(\mathbf{F}_1=-\mathbf{F}_2\) always

### Adding forces
<svg xmlns="http://www.w3.org/2000/svg" width="229" height="157" viewBox="0 0 260 178" role="img" aria-label="An equilateral triangle with positive charges at the two bottom corners and a negative charge at the top. The two attractions on the negative charge run along the sides; their sum points straight down" font-size="14" fill="var(--ink)"><path d="M60 142L200 142L130 20.8Z" fill="none" stroke="var(--muted)" stroke-width="1.2"/><path d="M100 72.8L130 124.8" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="4 3"/><path d="M160 72.8L130 124.8" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="4 3"/><path d="M130 20.8L104 65.9" stroke="var(--plum)" stroke-width="2.4"/><path d="M100 72.8L101.4 62L108.6 66.2Z" fill="var(--plum)"/><path d="M130 20.8L156 65.9" stroke="var(--plum)" stroke-width="2.4"/><path d="M160 72.8L151.4 66.2L158.6 62Z" fill="var(--plum)"/><path d="M130 20.8L130 115.2" stroke="var(--move)" stroke-width="3"/><path d="M130 124.8L125 112.8L135 112.8Z" fill="var(--move)"/><circle cx="60" cy="142" r="12" fill="var(--kaki)"/><text x="60" y="146.9" fill="var(--surface)" text-anchor="middle" font-size="15" font-weight="700">+</text><circle cx="200" cy="142" r="12" fill="var(--kaki)"/><text x="200" y="146.9" fill="var(--surface)" text-anchor="middle" font-size="15" font-weight="700">+</text><circle cx="130" cy="20.8" r="12" fill="var(--arrow)"/><text x="130" y="25.8" fill="var(--surface)" text-anchor="middle" font-size="15" font-weight="700">−</text><text x="84" y="62" fill="var(--plum)" text-anchor="end" font-size="15"><tspan font-weight="700">F</tspan><tspan dy="0.28em" font-size="75%">1</tspan></text><text x="176" y="62" fill="var(--plum)" font-size="15"><tspan font-weight="700">F</tspan><tspan dy="0.28em" font-size="75%">2</tspan></text><text x="139" y="112" fill="var(--move)" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-weight="700">F</tspan></text><text x="60" y="172" fill="var(--muted)" text-anchor="middle">+<tspan font-style="italic">q</tspan></text><text x="200" y="172" fill="var(--muted)" text-anchor="middle">+<tspan font-style="italic">q</tspan></text><text x="130" y="160" fill="var(--muted)" text-anchor="middle"><tspan font-style="italic">a</tspan></text><text x="150" y="20" fill="var(--muted)">−<tspan font-style="italic">q</tspan></text></svg>

1. Draw each force. The signs say push or pull.
2. Cross out the components that cancel by symmetry.
3. Add what is left, component by component.
4. Compare the direction with your drawing.

### Facts about charge
conserved :: total charge of an isolated system never changes
quantized :: in units of \(e={1.602\times10^{-19}}\ \text{C}\)
invariant :: the same at any speed

## [practice] Check yourself | try first, then open the answer

? Charges of \(+3.0\) nC and \(-5.0\) nC are 2.0 cm apart. Find the force on each. What does it become if the distance is doubled? | Coulomb's law with numbers
: \(F=k|q_1q_2|/r^2\) with \(|q_1q_2|={1.5\times10^{-17}}\ \text{C}^2\) and \(r^2={4.0\times10^{-4}}\ \text{m}^2,\) so \(F={3.4\times10^{-4}}\ \text{N}.\) The signs are opposite, so each charge is pulled toward the other, with the same size of force on both.

Twice the distance gives one quarter of the force: \({8.4\times10^{-5}}\ \text{N}.\)

? A charge \(q\) sits at the origin, \(2q\) at \((a,0)\) and \(-q\) at \((0,a),\) with \(q>0.\) Find the net force on the charge at the origin: components, size and direction. | superposition without symmetry
: The charge \(2q\) repels \(q\) and pushes it away from \((a,0),\) toward \(-x{:}\) \(\mathbf{F}_1=-\cfrac{2kq^2}{a^2}\,\hat{\mathbf{x}}.\) The charge \(-q\) attracts it toward \((0,a),\) toward \(+y{:}\) \(\mathbf{F}_2=+\cfrac{kq^2}{a^2}\,\hat{\mathbf{y}}.\)

Add the two: \[\mathbf{F}=\frac{kq^2}{a^2}\,(-2,\,1)\] Its size is \(\sqrt5\,kq^2/a^2=2.24\,kq^2/a^2.\) It points up and to the left, at \(153^\circ\) from the \(+x\) axis.

**思路** 先用正负号定每个力的方向（推开还是拉近），再写大小，最后按分量相加。不要一上来就套向量公式算 \(\hat{\mathbf{r}}\text{，}\)容易把方向弄反。

? Two small balls of mass \(m\) hang from one point on threads of length \(L\) and carry equal charges \(q.\) They settle with each thread at angle \(\theta\) to the vertical. Find \(q.\) Evaluate it for \(m=1.0\) g, \(L=50\) cm, \(\theta=10^\circ.\) | a balance of forces
: Three forces act on each ball: gravity \(mg\) down, the tension along the thread, and the repulsion \(F\) sideways. Vertical: \(T\cos\theta=mg.\) Horizontal: \(T\sin\theta=F.\) Divide: \(F=mg\tan\theta.\)

The balls are \(r=2L\sin\theta\) apart, and \(F=kq^2/r^2,\) so \(q=2L\sin\theta\,\sqrt{\cfrac{mg\tan\theta}{k}}.\)

Numbers: \(r=0.174\) m and \(F={1.73\times10^{-3}}\) N, so \(q={7.6\times10^{-8}}\ \text{C}=\) **76 nC**.

**思路** 先把每个球的受力画出来，再分解成竖直和水平两个方向。张力是未知量，两式相除就能消掉它。
