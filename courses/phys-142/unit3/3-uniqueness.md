# The uniqueness theorem | Purcell 3.3 and 3.8 · Schey chapter IV · one problem has only one answer

## One problem, one answer | Purcell 3.3
In Units 1 and 2 you were given the charges. With conductors you usually know the potentials instead, and nobody tells you how the charge is spread. Is that enough to fix the field? It is, and there is only one answer.

<svg xmlns="http://www.w3.org/2000/svg" width="330" height="170" viewBox="0 0 330 170" role="img" aria-label="Two conductors at given potentials with empty space between them, where Laplace's equation holds" font-size="14" fill="var(--ink)"><path d="M34 88C30 48 68 34 98 48C130 62 128 96 108 116C84 138 40 130 34 88Z" fill="var(--muted)" stroke="var(--ink)" stroke-width="1.6" fill-opacity="0.2"/><path d="M218 60C240 30 296 40 304 78C310 116 276 136 246 122C216 110 200 86 218 60Z" fill="var(--muted)" stroke="var(--ink)" stroke-width="1.6" fill-opacity="0.2"/><text x="78" y="92" text-anchor="middle" font-size="15"><tspan font-style="italic">φ</tspan> = <tspan font-style="italic">φ</tspan><tspan dy="0.28em" font-size="75%">1</tspan></text><text x="260" y="86" text-anchor="middle" font-size="15"><tspan font-style="italic">φ</tspan> = <tspan font-style="italic">φ</tspan><tspan dy="0.28em" font-size="75%">2</tspan></text><text x="165" y="84" fill="var(--move)" text-anchor="middle" font-size="15">∇²<tspan font-style="italic">φ</tspan> = 0</text><text x="165" y="156" fill="var(--muted)" text-anchor="middle" font-size="13">far away <tspan font-style="italic">φ</tspan> → 0</text></svg>
!cap Given: the potential of every conductor. Wanted: \(\phi\) in the empty space between them.

The problem is this: find \(\phi\) in the space between the conductors, where \(\nabla^2\phi=0\), with a given value on each conductor and \(\phi\to0\) far away. The **uniqueness theorem** says that if you have found a solution, there is no other. This is also true when some of the conductors have a given total charge instead of a given potential. The proof takes four steps:

1. **Suppose there are two,** \(\phi\) and \(\psi\). Look at the difference \(W=\phi-\psi\).
2. **\(W\) also solves Laplace's equation,** and \(W=0\) on every conductor and far away.
3. **No hills and no valleys** (Unit 2, section 7): the largest and the smallest value of \(W\) lie on the boundary, where \(W=0\).
4. **So \(W=0\) everywhere,** and the two solutions are the same.

!copy If it solves Laplace's equation and fits every boundary value, it is **the** solution, however you found it

### 讲解: 答案只有一个，所以可以猜
导体问题的一般形式是：给定每个导体的电势（或总电荷），求周围空间的电势。唯一性定理说：**这个问题的答案只有一个**。

证明的关键是第 2 单元的平均值性质：拉普拉斯方程的解在区域内部没有极大值也没有极小值。两个解的差 \(W\) 也满足拉普拉斯方程，而它在所有边界上都是零。既然最大值和最小值都只能出现在边界上，而边界上全是零，那 \(W\) 只能处处为零。

这个定理本身不告诉你答案是什么，但它给了一种非常强大的解题方法：**不管用什么办法（包括瞎猜），只要找到一个满足方程和所有边界条件的 \(\phi\)，它就是唯一正确的答案。**第 4 节的镜像法就是这样用的。

## Guess, check, done | Purcell 3.3 and 3.8
The theorem is a license to guess. Every trick is allowed, as long as the result fits. Here is a problem that looks hard and takes three lines.

<svg xmlns="http://www.w3.org/2000/svg" width="344" height="92" viewBox="0 0 344 92" role="img" aria-label="Four square pipes, each with a different side at V zero and the others grounded, add up to one pipe with all four sides at V zero" font-size="14" fill="var(--ink)"><rect x="4" y="14" width="42" height="42" fill="none" stroke="var(--muted)" stroke-width="1.4"/><path d="M4 14L46 14" stroke="var(--plum)" stroke-width="4.4"/><circle cx="25" cy="35" r="3" fill="var(--ink)"/><text x="25" y="78" text-anchor="middle"><tspan font-style="italic">x</tspan></text><text x="61.5" y="40" text-anchor="middle" font-size="17">+</text><rect x="77" y="14" width="42" height="42" fill="none" stroke="var(--muted)" stroke-width="1.4"/><path d="M119 14L119 56" stroke="var(--plum)" stroke-width="4.4"/><circle cx="98" cy="35" r="3" fill="var(--ink)"/><text x="98" y="78" text-anchor="middle"><tspan font-style="italic">x</tspan></text><text x="134.5" y="40" text-anchor="middle" font-size="17">+</text><rect x="150" y="14" width="42" height="42" fill="none" stroke="var(--muted)" stroke-width="1.4"/><path d="M150 56L192 56" stroke="var(--plum)" stroke-width="4.4"/><circle cx="171" cy="35" r="3" fill="var(--ink)"/><text x="171" y="78" text-anchor="middle"><tspan font-style="italic">x</tspan></text><text x="207.5" y="40" text-anchor="middle" font-size="17">+</text><rect x="223" y="14" width="42" height="42" fill="none" stroke="var(--muted)" stroke-width="1.4"/><path d="M223 14L223 56" stroke="var(--plum)" stroke-width="4.4"/><circle cx="244" cy="35" r="3" fill="var(--ink)"/><text x="244" y="78" text-anchor="middle"><tspan font-style="italic">x</tspan></text><text x="280.5" y="40" text-anchor="middle" font-size="17">=</text><rect x="296" y="14" width="42" height="42" fill="none" stroke="var(--muted)" stroke-width="1.4"/><path d="M296 14L338 14" stroke="var(--plum)" stroke-width="4.4"/><path d="M338 14L338 56" stroke="var(--plum)" stroke-width="4.4"/><path d="M296 56L338 56" stroke="var(--plum)" stroke-width="4.4"/><path d="M296 14L296 56" stroke="var(--plum)" stroke-width="4.4"/><circle cx="317" cy="35" r="3" fill="var(--ink)"/><text x="317" y="78" fill="var(--plum)" text-anchor="middle"><tspan font-style="italic">V</tspan><tspan dy="0.28em" font-size="75%">0</tspan></text></svg>
!cap A square pipe with one side at \(V_0\) (thick) and the other three grounded, turned four times. The dot is the axis, at the unknown potential \(x\).

### Worked example: The potential on the axis of a square pipe with one side at \(V_0\)
1. **Turn the pipe by \(90^\circ\) three times and add the four problems.** The sum has all four sides at \(V_0\).
2. **\(\phi=V_0\) everywhere** also fits that, so by uniqueness it is the sum.
3. **On the axis** the four problems give the same value \(x\), by symmetry. So \(4x=V_0\).

---

!copy On the axis of the square pipe \(\phi=\frac{V_0}{4}\), with no equation solved

The empty cavity of [section 2](#s2) can be settled in the same way. Its wall is at one potential \(\phi_0\). The constant \(\phi=\phi_0\) solves Laplace's equation and fits the wall. So it is the solution, and \(\mathbf{E}=0\).

When no trick is in sight, a computer can help. On a grid of points, Laplace's equation says that each value is the average of its four neighbors. Replace every value by that average, again and again, until nothing changes. This is the **relaxation method**.

### 讲解: 转几次叠加，再用对称性分回去
方管的例子是唯一性定理加叠加原理的漂亮应用，值得记住这个套路：把问题转几次叠加起来，凑出一个一眼就能看出答案的问题，再用唯一性定理确认，最后用对称性分回去。

弛豫法是平均值性质的离散版本：网格上每个点等于上下左右四个邻居的平均。把边界值固定，反复用“取平均”更新内部的点，数值就会收敛到正确的解。这就是计算机解静电问题最朴素的方法。

## Common confusions | why each one is tempting
- **“The theorem gives me the solution.”** It only tells you that a solution you have found is the right one. To find it is still your job.
- **“The boundary is the surface of the conductors.”** Infinity belongs to it as well, and it is easily forgotten.
- **“I may put extra charges anywhere.”** Only outside the region where you solve, that is, inside the metal. A charge in the region would change the equation there.
- **“The center of a box is always at the average of its walls.”** This holds if all walls look the same from the center, as in a cube or a square pipe. In a long, flat box the near walls count more.

## [copy] In your notebook | drawings first, then the why
### Uniqueness
<svg xmlns="http://www.w3.org/2000/svg" width="290" height="150" viewBox="0 0 330 170" role="img" aria-label="Two conductors at given potentials with empty space between them, where Laplace's equation holds" font-size="14" fill="var(--ink)"><path d="M34 88C30 48 68 34 98 48C130 62 128 96 108 116C84 138 40 130 34 88Z" fill="var(--muted)" stroke="var(--ink)" stroke-width="1.6" fill-opacity="0.2"/><path d="M218 60C240 30 296 40 304 78C310 116 276 136 246 122C216 110 200 86 218 60Z" fill="var(--muted)" stroke="var(--ink)" stroke-width="1.6" fill-opacity="0.2"/><text x="78" y="92" text-anchor="middle" font-size="15"><tspan font-style="italic">φ</tspan> = <tspan font-style="italic">φ</tspan><tspan dy="0.28em" font-size="75%">1</tspan></text><text x="260" y="86" text-anchor="middle" font-size="15"><tspan font-style="italic">φ</tspan> = <tspan font-style="italic">φ</tspan><tspan dy="0.28em" font-size="75%">2</tspan></text><text x="165" y="84" fill="var(--move)" text-anchor="middle" font-size="15">∇²<tspan font-style="italic">φ</tspan> = 0</text><text x="165" y="156" fill="var(--muted)" text-anchor="middle" font-size="13">far away <tspan font-style="italic">φ</tspan> → 0</text></svg>

problem :: \(\nabla^2\phi=0\) between; \(\phi\) given on each conductor; 0 far away
theorem :: at most one solution
proof :: the difference \(W\) is 0 on all boundaries and has no maximum or minimum inside
use :: any guess that fits is right

### Symmetry trick
<svg xmlns="http://www.w3.org/2000/svg" width="303" height="81" viewBox="0 0 344 92" role="img" aria-label="Four square pipes, each with a different side at V zero and the others grounded, add up to one pipe with all four sides at V zero" font-size="14" fill="var(--ink)"><rect x="4" y="14" width="42" height="42" fill="none" stroke="var(--muted)" stroke-width="1.4"/><path d="M4 14L46 14" stroke="var(--plum)" stroke-width="4.4"/><circle cx="25" cy="35" r="3" fill="var(--ink)"/><text x="25" y="78" text-anchor="middle"><tspan font-style="italic">x</tspan></text><text x="61.5" y="40" text-anchor="middle" font-size="17">+</text><rect x="77" y="14" width="42" height="42" fill="none" stroke="var(--muted)" stroke-width="1.4"/><path d="M119 14L119 56" stroke="var(--plum)" stroke-width="4.4"/><circle cx="98" cy="35" r="3" fill="var(--ink)"/><text x="98" y="78" text-anchor="middle"><tspan font-style="italic">x</tspan></text><text x="134.5" y="40" text-anchor="middle" font-size="17">+</text><rect x="150" y="14" width="42" height="42" fill="none" stroke="var(--muted)" stroke-width="1.4"/><path d="M150 56L192 56" stroke="var(--plum)" stroke-width="4.4"/><circle cx="171" cy="35" r="3" fill="var(--ink)"/><text x="171" y="78" text-anchor="middle"><tspan font-style="italic">x</tspan></text><text x="207.5" y="40" text-anchor="middle" font-size="17">+</text><rect x="223" y="14" width="42" height="42" fill="none" stroke="var(--muted)" stroke-width="1.4"/><path d="M223 14L223 56" stroke="var(--plum)" stroke-width="4.4"/><circle cx="244" cy="35" r="3" fill="var(--ink)"/><text x="244" y="78" text-anchor="middle"><tspan font-style="italic">x</tspan></text><text x="280.5" y="40" text-anchor="middle" font-size="17">=</text><rect x="296" y="14" width="42" height="42" fill="none" stroke="var(--muted)" stroke-width="1.4"/><path d="M296 14L338 14" stroke="var(--plum)" stroke-width="4.4"/><path d="M338 14L338 56" stroke="var(--plum)" stroke-width="4.4"/><path d="M296 56L338 56" stroke="var(--plum)" stroke-width="4.4"/><path d="M296 14L296 56" stroke="var(--plum)" stroke-width="4.4"/><circle cx="317" cy="35" r="3" fill="var(--ink)"/><text x="317" y="78" fill="var(--plum)" text-anchor="middle"><tspan font-style="italic">V</tspan><tspan dy="0.28em" font-size="75%">0</tspan></text></svg>

1. Turn the problem and add the copies.
2. All sides at \(V_0\): the answer is \(V_0\) everywhere.
3. By symmetry each copy gives \(V_0/4\) on the axis.

## [practice] Check yourself | try first, then open the answer

? A hollow cube is made of six metal plates, insulated from one another. Find the potential at its center when (a) one plate is at \(V_0\) and the others are grounded; (b) two opposite plates are at \(V_0\) and the others are grounded; (c) the plates are at 1, 2, 3, 4, 5 and 6 V. | the square pipe, in three dimensions
: (a) Turn the cube into its six positions and add. All six plates are then at \(V_0\), and so is the center. By symmetry each position gives \(V_0/6\).

(b) Add two problems of type (a): \(V_0/3\).

(c) Each plate at \(V\) adds \(V/6\) at the center. The sum is the average, \(21/6=3.5\,\mathrm{V}\).

? The drawing shows a square pipe on a coarse grid: the top side is at 100 V, the others at 0. By symmetry the two upper points have the same value \(a\) and the two lower points the same value \(b\). Find \(a\) and \(b\) with the rule that each point is the average of its four neighbors. | Purcell 3.76, the relaxation method

<svg xmlns="http://www.w3.org/2000/svg" width="240" height="196" viewBox="0 0 240 196" role="img" aria-label="A square with its top side at 100 volts and the other three at 0. Two rows of two grid points inside carry the unknown values a and b" font-size="14" fill="var(--ink)"><rect x="50" y="34" width="132" height="132" fill="none" stroke="var(--ink)" stroke-width="1.6"/><path d="M50 34L182 34" stroke="var(--plum)" stroke-width="4.4"/><path d="M94 34L94 166" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3"/><path d="M50 78L182 78" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3"/><path d="M138 34L138 166" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3"/><path d="M50 122L182 122" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3"/><circle cx="94" cy="78" r="11" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.4"/><text x="94" y="83" text-anchor="middle" font-size="15" font-style="italic">a</text><circle cx="94" cy="122" r="11" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.4"/><text x="94" y="127" text-anchor="middle" font-size="15" font-style="italic">b</text><circle cx="138" cy="78" r="11" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.4"/><text x="138" y="83" text-anchor="middle" font-size="15" font-style="italic">a</text><circle cx="138" cy="122" r="11" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.4"/><text x="138" y="127" text-anchor="middle" font-size="15" font-style="italic">b</text><text x="116" y="24" fill="var(--plum)" text-anchor="middle">100 V</text><text x="41" y="105" text-anchor="end">0</text><text x="191" y="105">0</text><text x="116" y="186" text-anchor="middle">0</text></svg>

: Upper point: its neighbors are 100, 0, \(a\) and \(b\), so \(4a=100+a+b\). Lower point: its neighbors are \(a\), \(b\), 0 and 0, so \(4b=a+b\).

The second gives \(a=3b\). The first is \(3a-b=100\), so \(b=12.5\,\mathrm{V}\) and \(a=37.5\,\mathrm{V}\).

The center lies between the four points. Their average is 25 V, which is \(V_0/4\).

**思路** 四个点只要两个方程就能解。真正的计算机解法网格要细得多，就用反复取平均来代替解方程。

? A neutral metal ball of radius \(R\) is put into a uniform field \(E_0\) along \(z\). Show that outside it \[\phi=-E_0\left(r-\frac{R^3}{r^2}\right)\cos\theta\] Then find the charge density on the ball. | Purcell 3.51 · harder
:
<svg xmlns="http://www.w3.org/2000/svg" width="240" height="196" viewBox="0 0 240 196" role="img" aria-label="A metal ball in a uniform field pointing right. Field lines bend toward the ball, meet it at right angles, and are strongest at the two poles" font-size="14" fill="var(--ink)"><path d="M0 98L83 98" fill="none" stroke="var(--move)" stroke-width="1.7"/><path d="M46 98L38 101.4L38 94.6Z" fill="var(--move)"/><path d="M157 98L240 98" fill="none" stroke="var(--move)" stroke-width="1.7"/><path d="M199 98L191 101.4L191 94.6Z" fill="var(--move)"/><path d="M0 79L32 79.8L53.9 81.1L70.8 83.5L84.3 86.9" fill="none" stroke="var(--move)" stroke-width="1.7"/><path d="M47 80.6L38.8 83.3L39.2 76.6Z" fill="var(--move)"/><path d="M155.7 86.9L169.2 83.5L186.1 81.1L208 79.8L240 79" fill="none" stroke="var(--move)" stroke-width="1.7"/><path d="M198 80.2L190.2 84.1L189.8 77.3Z" fill="var(--move)"/><path d="M0 117L32 116.2L53.9 114.9L70.8 112.5L84.3 109.1" fill="none" stroke="var(--move)" stroke-width="1.7"/><path d="M47 115.4L39.2 119.4L38.8 112.7Z" fill="var(--move)"/><path d="M155.7 109.1L169.2 112.5L186.1 114.9L208 116.2L240 117" fill="none" stroke="var(--move)" stroke-width="1.7"/><path d="M198 115.8L189.8 118.7L190.2 111.9Z" fill="var(--move)"/><path d="M0 60L36 61.5L48.9 62.7L59.8 64.2L69.6 66.3L77.2 68.8L83.5 71.7L89.4 75.5" fill="none" stroke="var(--move)" stroke-width="1.7"/><path d="M50.9 62.9L42.5 65.2L43.4 58.6Z" fill="var(--move)"/><path d="M150.6 75.5L156.5 71.7L162.8 68.8L170.4 66.3L180.2 64.2L191.1 62.7L204 61.5L240 60" fill="none" stroke="var(--move)" stroke-width="1.7"/><path d="M194.1 62.3L186.5 66.5L185.8 59.8Z" fill="var(--move)"/><path d="M0 136L36 134.5L48.9 133.3L59.8 131.8L69.6 129.7L77.2 127.2L83.5 124.3L89.4 120.5" fill="none" stroke="var(--move)" stroke-width="1.7"/><path d="M50.9 133.1L43.4 137.4L42.5 130.8Z" fill="var(--move)"/><path d="M150.6 120.5L156.5 124.3L162.8 127.2L170.4 129.7L180.2 131.8L191.1 133.3L204 134.5L240 136" fill="none" stroke="var(--move)" stroke-width="1.7"/><path d="M194.1 133.7L185.8 136.2L186.5 129.5Z" fill="var(--move)"/><path d="M0 41L25 41.9L43.9 43.2L59.8 45.1L72.6 47.4L83.2 50.5L92.3 54.6L95.6 56.7L98.7 59.3L101.2 62.4L102.7 65" fill="none" stroke="var(--move)" stroke-width="1.7"/><path d="M59.8 45.1L51.4 47.2L52.4 40.6Z" fill="var(--move)"/><path d="M137.3 65L138.8 62.4L141.3 59.3L144.4 56.7L147.7 54.6L156.8 50.5L167.4 47.4L180.2 45.1L196.1 43.2L215 41.9L240 41" fill="none" stroke="var(--move)" stroke-width="1.7"/><path d="M186.1 44.3L178.6 48.6L177.8 41.9Z" fill="var(--move)"/><path d="M0 155L25 154.1L43.9 152.8L59.8 150.9L72.6 148.6L83.2 145.5L92.3 141.4L95.6 139.3L98.7 136.7L101.2 133.6L102.7 131" fill="none" stroke="var(--move)" stroke-width="1.7"/><path d="M59.8 150.9L52.4 155.4L51.4 148.8Z" fill="var(--move)"/><path d="M137.3 131L138.8 133.6L141.3 136.7L144.4 139.3L147.7 141.4L156.8 145.5L167.4 148.6L180.2 150.9L196.1 152.8L215 154.1L240 155" fill="none" stroke="var(--move)" stroke-width="1.7"/><path d="M186.1 151.7L177.8 154.1L178.6 147.4Z" fill="var(--move)"/><path d="M0 22L30 23.1L54.9 24.7L75.8 26.9L107.5 31.4L120.5 32.2L132.4 31.4L164.1 26.9L185 24.7L209.9 23.1L240.9 22" fill="none" stroke="var(--move)" stroke-width="1.7"/><path d="M59.9 25.2L51.6 27.8L52.3 21.1Z" fill="var(--move)"/><path d="M193 24.1L185.2 28L184.7 21.3Z" fill="var(--move)"/><path d="M0 174L30 172.9L54.9 171.3L75.8 169.1L107.5 164.6L120.5 163.8L132.4 164.6L164.1 169.1L185 171.3L209.9 172.9L240.9 174" fill="none" stroke="var(--move)" stroke-width="1.7"/><path d="M59.9 170.8L52.3 174.9L51.6 168.2Z" fill="var(--move)"/><path d="M193 171.9L184.7 174.7L185.2 168Z" fill="var(--move)"/><circle cx="120" cy="98" r="38" fill="var(--surface)"/><circle cx="120" cy="98" r="38" fill="var(--muted)" fill-opacity="0.2" stroke="var(--ink)" stroke-width="1.6"/><text x="138.6" y="125.2" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="101.4" y="125.2" fill="var(--arrow)" text-anchor="middle" font-size="14" font-weight="700">−</text><text x="146.3" y="115.3" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="93.7" y="115.3" fill="var(--arrow)" text-anchor="middle" font-size="14" font-weight="700">−</text><text x="149" y="103" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="91" y="103" fill="var(--arrow)" text-anchor="middle" font-size="14" font-weight="700">−</text><text x="146.3" y="90.7" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="93.7" y="90.7" fill="var(--arrow)" text-anchor="middle" font-size="14" font-weight="700">−</text><text x="138.6" y="80.8" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="101.4" y="80.8" fill="var(--arrow)" text-anchor="middle" font-size="14" font-weight="700">−</text><text x="120" y="103" text-anchor="middle" font-size="13"><tspan font-weight="700">E</tspan> = 0</text></svg>

**It solves Laplace's equation.** The first term is the uniform field, since \(z=r\cos\theta\). The second is the potential of a dipole at the center. Both satisfy \(\nabla^2\phi=0\) for \(r>R\).

**It fits the boundaries.** At \(r=R\) the bracket is zero, so the ball is at one potential. Far away only the uniform field is left. A dipole has no net charge, so the ball stays neutral. By uniqueness this is the answer.

**At the surface** \(\displaystyle E_r=-\frac{\partial\phi}{\partial r}=E_0\left(1+\frac{2R^3}{r^3}\right)\cos\theta\) becomes \(3E_0\cos\theta\), so \(\sigma=3\epsilon_0E_0\cos\theta\).

**思路** 先认出两项各是什么场，再逐条核对边界条件，不用解微分方程。两极处的电场是外场的 3 倍，赤道处为零。第 4 单元的介质球会用同样的思路。
