=== Part 3 · before the exam | The sheet, two mock finals, and the real last problem

# The formula sheet, and how to write | what is on it, what is not · 官方公式表

## What full marks look like | from the two midterm keys
1. name the method and say **why** it applies
2. show the transformed or separated equation before solving it
3. justify the key logical step in words
4. check: initial values, \(t=0\), \(\hat f(0)=\int f\), limits
5. interpret in one sentence when asked

- **Rule 3:** E2-26 2(1): “for a nonzero solution \(B\ne0\), so \(\sin k\pi=0\) and \(k=n\)”
- **Rule 3:** E1-26 2(2): “no such particular solution exists … the reason is resonance: \(\cos2t,\sin2t\) are already homogeneous solutions”
- **Rule 4:** E1-26 2(1): “Check: \(F'+F=\dots=\cos2t\)”
- **Rule 5:** E2-26 2(2): “the rod cools to the temperature of its ends”

### 讲解: 每一步都写理由
这五条是从两次期中的官方解答里总结出来的：官方解答几乎每一步都写了理由，并且主动做检查、做解释。

最容易被扣分的是第 ③ 条：结论对了，但关键的一步没有说理由。例如分离变量时只写“\(k=n\)”，没写“因为要非零解，所以 \(B\ne0\)，于是 \(\sin k\pi=0\)”。

第 ④ 条的检查花不了半分钟，却能发现大部分计算错误。每一站都会告诉你那一类题该检查什么。

## [copy] The sheet, line by line
### What each line is for (wide)
- **Euler:** \(e^{i\theta}=\cos\theta+i\sin\theta\); \(e^{in\pi}=e^{-in\pi}=(-1)^n\). *Use:* \(e^{i\theta}-e^{-i\theta}=2i\sin\theta\) and \(e^{i\theta}+e^{-i\theta}=2\cos\theta\) to simplify \(c_n\) and \(\hat f\)
- **Complex FS:** \(f=\sum_{n=-\infty}^{\infty}c_ne^{inx}\), \(c_n=\frac1{2\pi}\int_{-\pi}^{\pi}f\,e^{-inx}dx\). *Use:* \(c_0\) separately; pair \(\pm n\) into \(2\,\mathrm{Re}\); values at points; heat on a ring ([station 5](#s5))
- **Laplace:** \(\mathcal L[\sin\omega t]=\frac{\omega}{s^2+\omega^2}\), \(\mathcal L[\cos\omega t]=\frac{s}{s^2+\omega^2}\), \(\mathcal L[\delta(t-c)]=e^{-cs}\); \(\mathcal L[y']\), \(\mathcal L[y'']\). *Use:* transform an IVP; with \(\omega=0\) the cosine line gives \(\mathcal L[1]=\frac1s\) ([station 3](#s3))
- **Shifts:** first: \(\mathcal L[e^{at}f]=\mathcal L[f](s-a)\); second: \(\mathcal L[H(t-c)f(t-c)]=e^{-cs}\mathcal L[f]\). *Use:* read right to left to invert: \((s+p)^2+q^2\) gives \(e^{-pt}\); a factor \(e^{-cs}\) gives \(H(t-c)\,h(t-c)\) ([station 4](#s4))
- **Fourier:** \(\hat f(y)=\int f e^{-ixy}dx\); \(\widehat{f'}=iy\hat f\); \(\widehat{e^{-ax^2}}=\sqrt{\pi/a}\,e^{-y^2/(4a)}\). *Use:* \(\hat f\) from the definition; \(f'\) with \(\delta\)'s at jumps; heat on \(\mathbb R\): the derivative rule twice, then the Gaussian formula read backwards ([station 1](#s1), [station 2](#s2))
- **Step and delta:** \(H(t-c)=1\) for \(t\ge c\); \(\int\delta(t-c)dt=1\), \(\int f(t)\delta(t-c)dt=f(c)\); \(\int_{-\infty}^t\delta(\tau-c)d\tau=H(t-c)\). *Use:* piecewise forces; \(\delta\) integrals; jumps; response to \(\delta\) = derivative of the response to \(H\) ([station 4](#s4))

## How to use the lines | 讲解
上面每一行的 *Use* 是它在题目里的用法，链接是站号。

几个容易忽略的用法：

- **余弦那一行**令 \(\omega=0\)，就得到表上没有的 \(\mathcal L[1]=\frac1s\)。常数外力（PS8-26 第 2(2) 题）就要用它。
- **平移公式**表上特意写了“求逆时从右往左读”。分母是 \((s+2)^2+4\)，就是把 \(\cos2t\)、\(\sin2t\) 的变换平移了 \(-2\)，对应乘 \(e^{-2t}\)。
- **高斯公式**正着用是求初值的变换，反着用是求逆：看到 \(e^{-y^2(\dots)}\)，就去找对应的 \(e^{-bx^2}\)。
- **\(\int_{-\infty}^t\delta=H\)** 说明 \(\delta\) 是 \(H\) 的导数。所以函数在某点跳了 \(J\)，导数里就多一个 \(J\delta\)；对冲击的响应是对阶跃的响应的导数。

## Not on the sheet: derive each in one line | sixteen facts
**Laplace**

- **1.** \(\mathcal L[1]=\frac1s\) (\(\mathcal L[\cos\omega t]\) with \(\omega=0\))
- **2.** \(\mathcal L[e^{at}]=\frac1{s-a}\) (first shift with \(f=1\))
- **3.** \(\mathcal L[t]=\frac1{s^2}\) (\(\mathcal L[y']=s\mathcal L[y]-y(0)\) with \(y=t\): \(\frac1s=s\,\mathcal L[t]\))
- **4.** \(\mathcal L[te^{at}]=\frac1{(s-a)^2}\) (first shift of 3)
- **5.** \(\mathcal L[e^{-pt}\cos qt]=\frac{s+p}{(s+p)^2+q^2}\), \(\mathcal L[e^{-pt}\sin qt]=\frac{q}{(s+p)^2+q^2}\) (first shift, \(a=-p\))
- **6.** \(\mathcal L[H(t-c)]=\frac{e^{-cs}}s\) (second shift with \(f=1\))
- **7.** \(H(t-c)\,g(t)\): write \(g(t)=g\big((t-c)+c\big)\) first, e.g. \(t\,H(t-2)\) \(=H(t-2)\big[(t-2)+2\big]\)
- **8.** partial fractions and completing the square

**Fourier**

- **9.** \(\delta(x-c)\to e^{-icy}\) (the \(\delta\) integral with \(f(x)=e^{-ixy}\))
- **10.** a jump \(J\) at \(c\) puts \(J\,\delta(x-c)\) into \(f'\) (because \(H'=\delta\))
- **11.** \(\hat f(0)=\int f\,dx\) (\(y=0\) in the definition)
- **12.** heat \(u_t=\alpha^2u_{xx}\): \(\partial_t\hat u=-\alpha^2y^2\hat u\) (derivative rule twice)

**Series and jumps**

- **13.** \(c_0=\)average; real \(f\): \(c_{-n}=\overline{c_n}\), pairs give \(2\,\mathrm{Re}(c_ne^{inx})\)
- **14.** ring: \(u=\sum c_ne^{-n^2t}e^{inx}\) (because \((e^{inx})''=-n^2e^{inx}\))
- **15.** \(c_n=\hat g(n)/2\pi\) (the same integral)
- **16.** kick \(k\,\delta(t-c)\) in \(my''+\dots\): \(y\) continuous, \(y'\) jumps by \(\frac km\) (integrate the equation across \(t=c\))

### 讲解: 忘了也能现推
这 16 条是公式表上没有、但做题几乎一定会用到的。每一条后面都写了怎么从表上推出来，考场上忘了也能现推。

最容易卡住的是第 3、6、7 条：

- 第 3 条：外力里有 \(t\)（比如斜坡），或者分母有重根 \((s+1)^2\)，都需要 \(\mathcal L[t]=\frac1{s^2}\)。
- 第 6 条：常数外力在 \(t=c\) 打开（PS8-26 第 2(2) 题）。
- 第 7 条：\(H(t-c)\) 后面跟的函数没有写成 \(t-c\) 的函数时，必须先改写，才能用第二平移公式。

第 16 条考过（PS8-26 第 2(3c) 题）。原理：方程两边从 \(c^-\) 积到 \(c^+\)，有限项的积分为 0，δ 的积分为 \(k\)，所以 \(m\,y'\) 跳了 \(k\)。

## Fifteen ways to lose a point | the traps of all stations
1. \(\int e^{-ixy}dx=\frac{e^{-ixy}}{-iy}\): sign of the denominator ([station 1](#s1))
2. \(\hat f(0)\) computed as \(\int f\), not from \(\frac00\) ([station 1](#s1))
3. jumps give \(\delta\)'s in the derivative, with the jump size ([station 1](#s1))
4. after inverting a Gaussian, fix the prefactor \(\sqrt{b/a}\) ([station 2](#s2))
5. \(\mathcal L[y'']\) keeps \(-sy(0)-y'(0)\) ([station 3](#s3))
6. \(\frac1{s+p}\leftrightarrow e^{-pt}\); \(\sin\) needs \(q\) on top ([station 3](#s3))
7. \(H(t-c)\,h(t-c)\): shift every \(t\), and rewrite \(g(t)\) as a function of \(t-c\) first ([station 4](#s4))
8. kick in a second-order equation: \(y'\) jumps, \(y\) does not ([station 4](#s4))
9. \(c_0\) separately; \(b_n=-2\,\mathrm{Im}\,c_n\); \(2\,\mathrm{Re}\) when pairing ([station 5](#s5))
10. “\(B\ne0\) for a nonzero solution, so \(\sin k\pi=0\)” ([station 6](#s6))
11. wave: \(u_t(x,0)\) matches \(b_n\,vk_n\); insulated ends include \(n=0\) ([station 6](#s6))
12. constant term \(\frac{a_0}2\); at a jump the series gives the average ([station 7](#s7))
13. the \(x^0\) equation in power series ([station 8](#s8))
14. divide by the coefficient of \(y''\) before variation of parameters ([station 9](#s9))
15. initial values go on \(y_h+y_p\); overlap ⇒ multiply by \(t\) ([station 10](#s10))

### 讲解: 怎么用这张表
这十五条来自各站的“易错点”，按站的顺序排列，括号里是站号。第 1–9 条是公式表上的主题，第 10–15 条是前面的内容。每做完一问，就对照一下相关的那一条。

## Skills checklist | 能独立做到吗
**On the official sheet (stations 1–5)**

- 按定义算方块函数、\(e^{-a|x|}\)、区间上的 \(x\) 的傅里叶变换，并单独写出 \(\hat f(0)\)。
- 用求导、乘 \(x\)、平移的性质代替积分；把有跳跃的函数的导数写成带 δ 的形式，并验证 \(\widehat{f'}=iy\hat f\)。
- 对热方程做变换、解关于 \(t\) 的 ODE、用高斯公式求逆，并求峰值减半的时间和总热量。
- 用达朗贝尔公式解整条直线上的波动方程（包括初速度）。
- 用拉普拉斯变换解二阶初值问题：实根、重根、复根（配方）三种情况。
- 用 \(H\) 写分段外力，用时间平移公式求解，并检查 \(y\)、\(y'\) 在开关时刻的跳跃和长期极限。
- 求对 δ 冲击的响应，说明 \(y'\) 跳了多少；算含 δ 的积分。
- 求复傅里叶系数（\(c_0\) 单独算），化成实数形式，代点求级数和。
- 说明 \(c_n=\hat g(n)/2\pi\)；解环上的热方程，写出极限和衰减最慢的项。

**Earlier tools, not on the sheet (stations 6–12)**

- 对固定端点、绝热端点、混合端点分离变量，写出本征函数和理由。
- 端点温度不为 0 时先求稳态；波动方程用初速度定 \(\sin\) 的系数。
- 写出奇偶延拓，求正弦、余弦级数，判断端点和跳跃点的收敛值。
- 平移下标得到递推关系，写出 \(y_1\)、\(y_2\) 的前几项，认出熟悉的级数。
- 化成标准形式后用参数变易法；解欧拉方程的三种情况。
- 待定系数法（包括重叠时乘 \(t\)）；说明共振和振幅的线性增长。
- 二阶方程化成方程组；求特征值和特征向量；分类并描述相图；常数外力平移平衡点。
- 复特征值的实解和旋转方向；重特征值的第二个解。
- 可分离方程、积分因子、自治方程的稳定性。

标准是：合上这一页，拿一道新题，能独立写出满分解答。没有把握的，回到对应的站，先遮住例题的解答重做，再做练习。

## In the exam room | five habits
1. read every problem first; start with the one you are surest of
2. for each part: method and reason → transformed equation → solve → check
3. keep exact answers (\(\pi\), \(e\), fractions); simplify with Euler's formula
4. stuck on a part? write “assume the answer to (a) is …” and continue: the later parts still show your method
5. last minutes: re-check initial values and limits, not new computations

### 讲解: 卡住了也要往下写
第 2 条就是这一节开头的“满分写法”。第 4 条：期中的题目都是一问接一问。不要因为一问卡住就停下来，写一句“假设 (a) 的结果是 …”，继续往下做，后面的方法照样能写出来。

最后几分钟用来检查最容易发现错误的地方：代 \(t=0\) 看初值，看长期极限是否等于平衡点。

## [practice] Check yourself | without the sheet, then with it
? Using only the lines of the sheet, derive \(\mathcal L[1]\), \(\mathcal L[e^{at}]\), \(\mathcal L[t]\) and \(\mathcal L[t\,e^{at}]\). | rules · ★
:
- \(\mathcal L[1]=\frac1s\): the cosine line with \(\omega=0\).
- \(\mathcal L[e^{at}]=\frac1{s-a}\): the first shift with \(f=1\).
- \(\mathcal L[t]=\frac1{s^2}\): put \(y=t\) into \(\mathcal L[y']=s\mathcal L[y]-y(0)\). This gives \(\frac1s=s\,\mathcal L[t]\).
- \(\mathcal L[t\,e^{at}]=\frac1{(s-a)^2}\): the first shift of the last line.

**思路** 顺序很重要：每一条都用到前一条。

? \(\hat f(y)=\frac4{4+y^2}\). Without finding \(f\): what is \(\int f\,dx\)? What are the transforms of \(f(x-1)\) and \(f'\)? | rules · ★
: \(\int f\,dx=\hat f(0)=1\).

\(\displaystyle f(x-1)\to\frac{4e^{-iy}}{4+y^2}\), and \(\displaystyle f'\to\frac{4iy}{4+y^2}\).

(This \(f\) is \(e^{-2|x|}\), and indeed \(\int e^{-2|x|}dx=1\).)

**思路** 面积、平移、求导，三条性质都不需要积分。

? \(2y''+8y=6\,\delta(t-1)\), \(y(0)=y'(0)=0\). By how much do \(y\) and \(y'\) jump at \(t=1\)? Write \(y\). | fact 16 · ★★
: Integrate the equation across \(t=1\): \(2\,\Delta y'=6\), so \(y'\) jumps by 3. \(y\) does not jump.

After the kick the motion is free with \(\omega=2\), \(y(1)=0\), \(y'(1)=3\):

\[y=\tfrac32\sin2(t-1)\;H(t-1)\]

**思路** 先除以 2，或者记住“跳跃 = 冲量 ÷ 质量”。忘记除以最高阶导数的系数，是这类题的陷阱。
