# Heat and waves on the whole line | station 2 · 整条直线上的 PDE

## What earns the points | PS8-26 1(2), \(u_t=u_{xx}\)
- **(a):** \(\partial_t\hat u=-y^2\hat u\) ⇒ \(\hat u(y,t)=\hat u(y,0)\,e^{-y^2t}\)
- **(b)(c):** \(u(x,0)=e^{-x^2/4}\) ⇒ \(\hat u=2\sqrt\pi\,e^{-y^2(1+t)}\) ⇒ \(\displaystyle u=\frac{e^{-x^2/(4(1+t))}}{\sqrt{1+t}}\)
- **(d):** \(u(0,t)=\frac1{\sqrt{1+t}}\) is half of \(u(0,0)\) at \(t=3\)
- **(e):** total heat \(\int u\,dx=\hat u(0,t)=2\sqrt\pi\), independent of \(t\)
- **(f):** box data: \(\displaystyle \hat u=\frac{2\sin2y}{y}e^{-y^2t}\), total heat \(\hat f(0)=4\)

Explained from the beginning: [Unit 6, section 3](https://sleepycloud-06.github.io/Notes/courses/math-185/unit6-fourier-transform.html#s3). More problems of this kind: [Unit 6, section 4](https://sleepycloud-06.github.io/Notes/courses/math-185/unit6-fourier-transform.html#s4).

### 讲解: 标准模板
这道题就是“整条直线上的热方程”的标准模板，期末第 3 题也是它：变换 → 解关于 \(t\) 的 ODE → 高斯求逆 → 检查 \(t=0\) → 问一个物理量（峰值什么时候减半、总热量是否守恒）。

下面的步骤把这个过程写成对任意 \(a\) 和 \(\alpha\) 都适用的形式，考试时换了数字也不怕。

## [copy] Review notes | the steps
### Heat equation \(u_t=\alpha^2u_{xx}\) on \(\mathbb R\) (wide)
① transform in \(x\) (\(t\) is a parameter): \(\widehat{u_{xx}}=(iy)^2\hat u\)

\[\partial_t\hat u=-\alpha^2y^2\,\hat u\]

② for each fixed \(y\) this is a first-order ODE in \(t\):

\[\hat u(y,t)=\hat u(y,0)\,e^{-\alpha^2y^2t}\]

③ Gaussian data \(e^{-ax^2}\): \(\hat u(y,0)=\sqrt{\pi/a}\;e^{-y^2/4a}\), so the exponent becomes \(-y^2\big(\frac1{4a}+\alpha^2t\big)\)

④ choose \(b\) with \(\frac1{4b}=\frac1{4a}+\alpha^2t\) and match \(\widehat{e^{-bx^2}}=\sqrt{\pi/b}\;e^{-y^2/4b}\):

### Result (wide)
\[u(x,t)=\sqrt{\frac ba}\;e^{-bx^2}\] \[b=\frac{a}{1+4a\alpha^2t}\]

### Then (wide)
⑤ checks: \(t=0\) gives \(e^{-ax^2}\); total heat \(\int u\,dx=\hat u(0,t)=\hat u(0,0)\) is constant

### Wave equation \(u_{tt}=v^2u_{xx}\), \(u=f\), \(u_t=g\) at \(t=0\) (wide)
(because \(\hat u=\hat f\cos vyt+\hat g\,\frac{\sin vyt}{vy}\), and \(e^{\pm ivty}\hat f\) is the transform of \(f(x\pm vt)\))

### d'Alembert (wide)
\[\begin{aligned}u={}&\tfrac12\big[f(x-vt)+f(x+vt)\big]\\&+\frac1{2v}\int_{x-vt}^{x+vt}g(z)\,dz\end{aligned}\]

## Why these steps | 讲解
① 只对 \(x\) 做变换，\(t\) 当作常数，所以 \(\partial_t\) 可以直接移到变换外面。

② 这一步的“常数”其实依赖于 \(y\)，所以写成 \(\hat u(y,0)\)，不能写成一个数 \(C\)。

③④ 是求逆的关键：两个高斯指数相加还是高斯，只要找到新的 \(b\)，再把前面的系数配好。结果框里的公式可以直接用，但考试时最好像 PS8-26 那样写出“找 \(b\) 使得 \(\frac1{4b}=\dots\)”这一步。

⑤ 总热量守恒是热方程的物理性质：热量只在扩散，没有流失。\(y=0\) 时 \(\hat u(0,t)=\int u\,dx\)，而 \(e^{-\alpha^2\cdot0\cdot t}=1\)，所以它不随时间变。

波动方程只要记住达朗贝尔公式：初始形状分成两半，一半向左、一半向右以速度 \(v\) 移动；初速度的部分是一个积分。

## Traps
- **Wrong:** \(\hat u=Ce^{-y^2t}\) with a number \(C\). **Right:** \(\hat u=\hat u(y,0)e^{-y^2t}\): the constant depends on \(y\).
- **Wrong:** inverting \(e^{-y^2(1+t)}\) with the old \(a\). **Right:** find the new \(b\) and fix the prefactor \(\sqrt{b/a}\).
- **Wrong:** “total heat decreases because \(u(0,t)\) decreases”. **Right:** the peak drops but the width grows; \(\hat u(0,t)\) is constant.

**Check:** \(t=0\); \(u\gt0\); total heat \(=\int u(x,0)dx\); the width grows like \(\sqrt t\)

### 讲解: 易错点
第二条最常见：只改了指数，没有改前面的系数。写完答案后代 \(t=0\) 检查就能发现。

## [practice] Model problems | cover the solution first
? \(u_t=2u_{xx}\) on \(\mathbb R\), \(u(x,0)=e^{-x^2}\). Find \(u\), the time when \(u(0,t)\) is half of \(u(0,0)\), and the total heat. | like PS8-26 1(2) · ★★
: ① transform: \(\partial_t\hat u=-2y^2\hat u\) ⇒ \(\hat u=\hat u(y,0)e^{-2y^2t}\)

② Gaussian formula with \(a=1\): \(\hat u(y,0)=\sqrt\pi\,e^{-y^2/4}\)

\[\hat u(y,t)=\sqrt\pi\,e^{-y^2(1+8t)/4}\]

③ \(\frac1{4b}=\frac{1+8t}4\) ⇒ \(b=\frac1{1+8t}\); then \(\widehat{e^{-bx^2}}=\sqrt{\pi(1+8t)}\;e^{-y^2(1+8t)/4}\)

!copy **Answer:** \(u(x,t)=\frac{1}{\sqrt{1+8t}}\;e^{-x^2/(1+8t)}\)

**Check:** \(t=0\): \(e^{-x^2}\)

④ \(u(0,t)=\frac1{\sqrt{1+8t}}=\frac12\) ⇔ \(1+8t=4\) ⇔ \(t=\frac38\)

⑤ \(\int u\,dx=\hat u(0,t)=\sqrt\pi\) for all \(t\)

**讲解** 和 PS8-26 完全一样的流程，只是 \(\alpha^2=2\)、\(a=1\)。用结果框的公式检查：\(b=\frac{a}{1+4a\alpha^2t}=\frac1{1+8t}\)，前面的系数 \(\sqrt{b/a}=\frac1{\sqrt{1+8t}}\)，一致。

物理意义：峰值按 \(\frac1{\sqrt{1+8t}}\) 下降，宽度按 \(\sqrt{1+8t}\) 变大，面积（总热量）不变。

? \(u_{tt}=4u_{xx}\) on \(\mathbb R\). (a) \(u=e^{-x^2}\), \(u_t=0\) at \(t=0\). (b) \(u=0\), \(u_t=\frac1{1+x^2}\) at \(t=0\). | like PS8-26 1 · ★★
: (a) \(v=2\), \(g=0\):

\[u=\tfrac12\Big[e^{-(x-2t)^2}+e^{-(x+2t)^2}\Big]\]

Two bumps of height \(\frac12\) moving apart at speed 2.

(b) \(f=0\):

\[\begin{aligned}u&=\frac14\int_{x-2t}^{x+2t}\frac{dz}{1+z^2}\\&=\tfrac14\arctan(x+2t)\\&\quad-\tfrac14\arctan(x-2t)\end{aligned}\]

**Check:** \(u(x,0)=0\); \(u_t(x,0)=\frac14\cdot\frac{2+2}{1+x^2}=\frac1{1+x^2}\)

**讲解** (a) 初始形状分成两半，各以速度 \(v=2\) 向左右移动。

(b) 只有初速度时，答案是一个积分，前面的系数是 \(\frac1{2v}=\frac14\)。检查初速度时要对上下限求导：上限 \(x+2t\) 对 \(t\) 求导得 2，下限得 \(-2\)，合起来是 \(\frac14\cdot\frac{4}{1+x^2}\)。
