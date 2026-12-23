# Fourier series and extensions | station 7 · 傅里叶级数与奇偶延拓

## What earns the points
- **PS6-26 1(1):** \(f=x\) on \([0,\pi]\): \(F_e(x)=-x\), \(F_o(x)=x\) for \(x\lt0\), i.e. \(F_e=|x|\), \(F_o=x\)
- **PS6-26 1(2):** cosine: \(x=\frac\pi2-\frac4\pi\sum_{\text{odd}}\frac{\cos nx}{n^2}\) on all of \([0,\pi]\); sine: \(\sum\frac{2(-1)^{n+1}}{n}\sin nx\) equals \(x\) on \([0,\pi)\) but gives 0 at \(x=\pi\)
- **E2-26 2(4):** \(f=\sin x+\frac12\sin3x\): \(F_o\) is the same formula (\(f\) is already odd); \(F_e=\sin|x|+\frac12\sin3|x|\)

Explained from the beginning: [Unit 5, section 2](https://sleepycloud-06.github.io/Notes/courses/math-185/unit5-fourier-series-heat-wave.html#s2), [Unit 5, section 3](https://sleepycloud-06.github.io/Notes/courses/math-185/unit5-fourier-series-heat-wave.html#s3). More problems of this kind: [Unit 5, section 6](https://sleepycloud-06.github.io/Notes/courses/math-185/unit5-fourier-series-heat-wave.html#s6).

### 讲解: 两种延拓
区间 \([0,\pi]\) 上的函数可以有两种级数：延拓成奇函数得到正弦级数，延拓成偶函数得到余弦级数。选哪一个由边界条件决定（第 6 站）。

端点的收敛值是常考点：\(x\) 的奇延拓在 \(x=\pi\) 处从 \(\pi\) 跳到 \(-\pi\)，所以正弦级数在那里收敛到平均值 0；偶延拓在 \(x=\pi\) 处连续，所以余弦级数等于 \(\pi\)。

## [copy] Review notes | the steps
### The steps (wide)
① period \(2L\):

\[a_n=\frac1L\int_{-L}^{L}f\cos\frac{n\pi x}L\,dx\] \[b_n=\frac1L\int_{-L}^{L}f\sin\frac{n\pi x}L\,dx\] \[\begin{aligned}f=\frac{a_0}2+\sum_{n\ge1}\Big(&a_n\cos\frac{n\pi x}L\\&+b_n\sin\frac{n\pi x}L\Big)\end{aligned}\]

② even ⇒ only cosines, \(a_n=\frac2L\int_0^L\!f\cos\); odd ⇒ only sines, \(b_n=\frac2L\int_0^L\!f\sin\)

③ \(f\) on \([0,L]\): for \(-L\le x\lt0\), \(F_e(x)=f(-x)\), \(F_o(x)=-f(-x)\)

④ convergence: \(f(x)\) where the periodic extension is continuous; the average at a jump

⑤ integrals to know (\(n\ge1\)):

| integral | value |
|---|---|
| \(\int_0^\pi\sin nx\,dx\) | \(\frac{1-(-1)^n}{n}\) |
| \(\int_0^\pi x\sin nx\,dx\) | \(\frac{\pi(-1)^{n+1}}{n}\) |
| \(\int_0^\pi x\cos nx\,dx\) | \(\frac{(-1)^n-1}{n^2}\) |
| \(\int_0^\pi x^2\cos nx\,dx\) | \(\frac{2\pi(-1)^n}{n^2}\) |

## Why these steps | 讲解
② 奇偶性来自 PS6-26 开头给的事实：奇函数在对称区间上积分为 0，偶函数的积分是半区间的两倍。

③ 延拓公式：偶延拓是“左边照镜子”，奇延拓是“照镜子再上下翻转”。

④ 正弦级数在 \(x=0\) 和 \(x=L\) 处总是 0（每一项都是 0），所以只有 \(f(0)=f(L)=0\) 时才等于 \(f\)。余弦级数对连续的 \(f\) 在整个 \([0,L]\) 上都等于 \(f\)。

⑤ 这四个积分考试时会反复用到，背下来可以省很多时间。都可以用一次或两次分部积分推出来，以及 \(\cos n\pi=(-1)^n\)、\(\sin n\pi=0\)。

## Traps
- **Wrong:** taking the constant term as \(a_0\). **Right:** it is \(\frac{a_0}2\), the average of \(f\).
- **Wrong:** putting \(n=0\) into an \(a_n\) formula with \(\frac1{n^2}\). **Right:** integrate \(a_0\) separately.
- **Wrong:** “the sine series equals \(f(\pi)\) at \(x=\pi\)”. **Right:** it gives 0; check the extension for jumps.
- **Wrong:** \(\frac1\pi\int_0^\pi\) for a half-range series. **Right:** \(\frac2\pi\int_0^\pi\).

**Check:** plug in a point where you know \(f\); odd \(n\) only when \(1-(-1)^n\) appears

### 讲解: 易错点
代一个已知的点（比如 \(x=0\) 或 \(x=\frac\pi2\)）检查级数，是发现系数错误最快的方法。

## [practice] Model problems | cover the solution first
? \(f=\pi-x\) on \([0,\pi]\). Find the sine series and the cosine series. Where does each equal \(f\)? Use one of them to find \(\sum_{n\text{ odd}}\frac1{n^2}\). | like PS6-26 1(1)(2) · ★★★
: ① sine series (odd extension), with the table:

\[\begin{aligned}b_n&=\frac{2(1-(-1)^n)}{n}-\frac{2(-1)^{n+1}}{n}\\&=\frac2n\end{aligned}\] \[\pi-x=\sum_{n\ge1}\frac2n\sin nx\]

for \(0\lt x\le\pi\).

(at \(x=0\) the odd extension jumps from \(-\pi\) to \(\pi\): the series gives 0, not \(\pi\))

② cosine series (even extension); \(a_0\) separately:

\[a_0=\frac2\pi\int_0^\pi(\pi-x)\,dx=\pi\] \[\begin{aligned}a_n&=-\frac2\pi\int_0^\pi x\cos nx\,dx\\&=\frac{2(1-(-1)^n)}{\pi n^2}\end{aligned}\] \[\pi-x=\frac\pi2+\frac4\pi\sum_{n\text{ odd}}\frac{\cos nx}{n^2}\]

for all \(0\le x\le\pi\).

③ \(x=0\) in the cosine series: \(\pi=\frac\pi2+\frac4\pi\sum_{\text{odd}}\frac1{n^2}\)

!copy **Answer:** \(\sum_{n\text{ odd}}\frac1{n^2}=\frac{\pi^2}8\)

**讲解** ① 把 \(\pi-x\) 拆成 \(\pi\) 和 \(-x\) 两个积分，直接用表里的结果。结果很简单：\(b_n=\frac2n\)。

② \(\int_0^\pi\pi\cos nx\,dx=0\)，所以 \(a_n\) 只来自 \(-x\)。\(a_0\) 必须单独算，因为 \(a_n\) 的公式里有 \(\frac1{n^2}\)。常数项是 \(\frac{a_0}2=\frac\pi2\)，也就是 \(f\) 的平均值。

③ 选余弦级数代 \(x=0\)，是因为偶延拓在 0 处连续，级数确实等于 \(f(0)=\pi\)。用正弦级数在 \(x=0\) 只能得到 \(0=0\)。
