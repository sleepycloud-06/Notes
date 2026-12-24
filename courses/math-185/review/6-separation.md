=== Part 2 · the earlier tools | Heat, waves and ordinary equations

# Separation of variables on an interval | station 6 · 区间上的分离变量

## What earns the points
- **E2-26 2(1)(2):** \(u_t=u_{xx}\), \(u(0,t)=u(\pi,t)=0\): \(X=B\sin kx\), \(B\ne0\) ⇒ \(k=n\); \(u(x,0)=\sin x+\frac12\sin3x\) ⇒ \(u=e^{-t}\sin x+\frac12e^{-9t}\sin3x\to0\)
- **E2-26 2(3):** \(u_{tt}=u_{xx}\), same ends, \(u_t(x,0)=0\): \(u=\cos t\sin x+\frac12\cos3t\sin3x\)
- **PS5-26 1:** \(u_t=u_{xx}-u\), \(u(0)=1\), \(u(L)=0\): steady state \(\frac{\sinh(L-x)}{\sinh L}\) (below \(1-\frac xL\)); \(w=u-y\); \(T_n=e^{-(n^2\pi^2/L^2+1)t}\), so the loss makes the rod settle faster
- **PS6-26:** insulated ends: \(X_n=\cos nx\), \(n\ge0\); \(u(x,0)=x\) ⇒ \(u\to\frac\pi2\) (total heat conserved); wave: \(u=\frac12\big[F(x-t)+F(x+t)\big]\)

Explained from the beginning: [Unit 5, section 1](https://sleepycloud-06.github.io/Notes/courses/math-185/unit5-fourier-series-heat-wave.html#s1), [Unit 5, section 4](https://sleepycloud-06.github.io/Notes/courses/math-185/unit5-fourier-series-heat-wave.html#s4). More problems of this kind: [Unit 5, section 6](https://sleepycloud-06.github.io/Notes/courses/math-185/unit5-fourier-series-heat-wave.html#s6).

### 讲解: 骨架都一样
这一类题的骨架都一样：分离变量 → 边界条件定出本征函数 → 时间部分 → 叠加 → 初值定系数 → 长期行为。变化只在三个地方：边界条件的类型（固定或绝热），方程是热方程还是波动方程，端点温度是不是 0。

期中二第 2 题的初值已经是有限个正弦的和，系数直接读出来；也可能给一个要积分求系数的初值（比如 \(u(x,0)=1\)），模拟期末第 4 题就是这种。

## [copy] Review notes | the steps
### The steps (wide)
① nonzero end values: find the steady state \(y(x)\) (set \(u_t=0\)), then \(w=u-y\) has zero end values

② \(u=X(x)T(t)\):

\[\frac{T'}{\alpha^2T}=\frac{X''}{X}=-k^2\]

(because the left side depends only on \(t\), the right only on \(x\) ⇒ both are constant)

③ the boundary conditions decide \(X_n\):

| ends | \(X_n\) |
|---|---|
| \(X(0)=X(L)=0\) | \(\sin\frac{n\pi x}{L}\), \(n\ge1\) |
| \(X'(0)=X'(L)=0\) | \(\cos\frac{n\pi x}{L}\), \(n\ge0\) |
| \(X(0)=X'(L)=0\) | \(\sin\frac{(2n-1)\pi x}{2L}\), \(n\ge1\) |

\(k_n\) is the coefficient of \(x\) in \(X_n\).

④ time part: heat \(T_n=e^{-\alpha^2k_n^2t}\); wave \(u_{tt}=v^2u_{xx}\): \(T_n=a_n\cos vk_nt+b_n\sin vk_nt\)

⑤ superpose and match \(t=0\) with a sine or cosine series (read off if \(u(x,0)\) is already a finite sum)

\[b_n=\frac2L\int_0^Lf(x)\sin\frac{n\pi x}L\,dx\]

(wave: \(u_t(x,0)=\sum b_n\,vk_n\,X_n\), so match \(g\) with \(b_n\,vk_n\))

⑥ long time: heat → the steady state (fixed ends) or the average (insulated ends); wave → no limit (periodic)

## Why these steps | 讲解
① 端点温度不是 0 时，不能直接分离变量（\(X(0)=1\) 这样的条件在叠加之后不成立）。先求稳态，再减掉它。PS5-26 第 1 题就是这样做的。

② 常数取 \(-k^2\)（负数），因为正的常数在这些边界条件下只有零解，题目一般允许直接引用这个结论。

③ 这张表要背。记法：固定端点 → \(\sin\)（在端点为 0）；绝热端点 → \(\cos\)（导数在端点为 0），而且 \(n=0\) 的常数也是解；一端固定一端绝热 → 四分之一波长的奇数倍。

⑤ 写出“因为要非零解，\(B\ne0\)，所以 \(\sin k\pi=0\)，\(k=n\)”这一句，这是期中二官方解答里的原话，也是给分点。

⑥ 热方程的每个模态都在衰减，最后剩下稳态（固定端点）或平均值（绝热端点，总热量守恒）。波动方程的模态只振动不衰减，所以没有极限。

## Traps
- **Wrong:** writing “\(k=n\)” without the reason. **Right:** “nonzero solution ⇒ \(B\ne0\) ⇒ \(\sin k\pi=0\) ⇒ \(k=n\)”.
- **Wrong:** insulated ends without the constant mode. **Right:** \(n=0\) gives \(X_0=1\), \(T_0=1\) (heat) or \(A+Bt\) (wave).
- **Wrong:** separating directly with \(u(0)=1\). **Right:** subtract the steady state first.
- **Wrong:** on \([0,L]\) using \(e^{-n^2t}\). **Right:** \(e^{-\alpha^2(n\pi/L)^2t}\).

**Check:** boundary values; \(t=0\); limit = steady state or average; wave is periodic

### 讲解: 易错点
PS6-26 第 1(4b) 题特别要求单独讨论 \(k=0\)：\(X=A+Bx\)，绝热条件给出 \(B=0\)，得到常数本征函数。这一项就是最后的平均温度。

## [practice] Model problems | cover the solution first
? \(u_t=u_{xx}\), \(0\lt x\lt\pi\), \(u(0,t)=0\), \(u(\pi,t)=\pi\), \(u(x,0)=0\). Find \(u\) and its limit. | like PS5-26 1 · ★★★
: ① steady state: \(y''=0\), \(y(0)=0\), \(y(\pi)=\pi\) ⇒ \(y=x\)

② \(w=u-x\): \(w_t=w_{xx}\), \(w(0,t)=w(\pi,t)=0\), \(w(x,0)=-x\)

③ separation as in E2-26 2(1): \(w=\sum_{n\ge1}b_ne^{-n^2t}\sin nx\)

④ sine coefficients of \(-x\), using \(\int_0^\pi x\sin nx\,dx=\frac{\pi(-1)^{n+1}}n\):

\[b_n=\frac2\pi\int_0^\pi(-x)\sin nx\,dx=\frac{2(-1)^n}{n}\]

!copy **Answer:** \[u=x+\sum_{n\ge1}\frac{2(-1)^n}{n}\,e^{-n^2t}\sin nx\]

**Check:** \(t=0\): \(x+(-x)=0\); ends: \(u(0)=0\), \(u(\pi)=\pi\)

**So:** \(u\to x\); the slowest term is \(-2e^{-t}\sin x\)

**讲解** 杆原来是 0 度，右端突然升到 \(\pi\)。稳态是连接两端温度的直线 \(y=x\)。

减掉稳态以后，\(w\) 满足零边界条件，初值是 \(-x\)，于是正弦系数就是 \(x\) 的正弦系数取负号。检查 \(t=0\)：级数部分正好是 \(-x\)（在 \([0,\pi)\) 上），加上 \(x\) 得 0。

长期行为：所有模态衰减，温度趋于直线 \(x\)。衰减最慢的是 \(n=1\)，衰减率 \(e^{-t}\)。

? \(u_{tt}=4u_{xx}\), \(u(0,t)=u(\pi,t)=0\), \(u(x,0)=\sin3x\), \(u_t(x,0)=\sin x+3\sin2x\). | like E2-26 2(3) · ★★
: ① \(X_n=\sin nx\), \(v=2\):

\[u=\sum_{n\ge1}\big(a_n\cos2nt+b_n\sin2nt\big)\sin nx\]

② \(u(x,0)=\sum a_n\sin nx=\sin3x\) ⇒ \(a_3=1\), other \(a_n=0\)

③ \(u_t(x,0)=\sum2n\,b_n\sin nx\) ⇒ \(2b_1=1\), \(4b_2=3\)

!copy **Answer:** \[\begin{aligned}u={}&\cos6t\,\sin3x+\tfrac12\sin2t\,\sin x\\&+\tfrac34\sin4t\,\sin2x\end{aligned}\]

**So:** every term has period dividing \(\pi\) in \(t\): \(u(x,t+\pi)=u(x,t)\); no limit

**讲解** ③ 是最容易错的一步：对 \(t\) 求导时，\(\sin2nt\) 会带出因子 \(2n\)，所以初速度的系数是 \(2n\,b_n\)，不是 \(b_n\)。

位移和速度分别决定 \(\cos\) 和 \(\sin\) 的系数，两者互不影响。
