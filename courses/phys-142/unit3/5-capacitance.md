=== Part 2 · Purcell 3.5–3.7 | Capacitors

# Capacitance | Purcell 3.5 · how much charge two conductors hold per volt

## Charge per volt | Purcell 3.5
Take some charge from one conductor and put it on another one nearby. The more you move, the higher the voltage between them. Such a pair is a **capacitor**, a store for charge and energy.

<svg xmlns="http://www.w3.org/2000/svg" width="330" height="150" viewBox="0 0 330 150" role="img" aria-label="Two conductors carrying plus Q and minus Q. Field lines run from one to the other, and the voltage V is the difference of their potentials" font-size="14" fill="var(--ink)"><path d="M30 78C28 44 62 30 88 42C116 56 112 94 92 108C68 122 34 112 30 78Z" fill="var(--muted)" stroke="var(--ink)" stroke-width="1.6" fill-opacity="0.2"/><path d="M238 46C262 28 300 42 302 76C302 108 268 120 244 108C218 94 214 64 238 46Z" fill="var(--muted)" stroke="var(--ink)" stroke-width="1.6" fill-opacity="0.2"/><path d="M109 74Q165 74 218 74" fill="none" stroke="var(--move)" stroke-width="2"/><path d="M171 74L161 78.2L161 69.8Z" fill="var(--move)"/><path d="M106 58Q165 38 221 58" fill="none" stroke="var(--move)" stroke-width="2"/><path d="M171 48L161 52.2L161 43.8Z" fill="var(--move)"/><path d="M106 92Q165 112 221 92" fill="none" stroke="var(--move)" stroke-width="2"/><path d="M171 102L161 106.2L161 97.8Z" fill="var(--move)"/><text x="70" y="83" fill="var(--kaki)" text-anchor="middle" font-size="16" font-weight="700">+<tspan font-style="italic">Q</tspan></text><text x="262" y="83" fill="var(--arrow)" text-anchor="middle" font-size="16" font-weight="700">−<tspan font-style="italic">Q</tspan></text><text x="165" y="134" text-anchor="middle" font-size="15"><tspan font-style="italic">V</tspan> = <tspan font-style="italic">φ</tspan><tspan dy="0.28em" font-size="75%">+</tspan><tspan dy="-0.21em"> − </tspan><tspan font-style="italic">φ</tspan><tspan dy="0.28em" font-size="75%">−</tspan></text></svg>
!cap \(Q\) is the charge on one conductor. The other has \(-Q,\) so the total is zero.

Charge and voltage are proportional. To see why, double all the charges. The field doubles everywhere, each conductor is still at one potential, and by uniqueness this is the solution. So \(V\) doubles too. The ratio \(C=Q/V\) is the **capacitance**. It depends only on the shapes and positions of the conductors.

A single conductor has a capacitance as well, with its partner at infinity. A sphere with \(\phi=kQ/R\) has \(C=4\pi\epsilon_0R.\) For the whole earth this is only \({7\times10^{-4}}\) F.

!copy \(C=\cfrac QV,\) with \(V=\phi_+-\phi_-\)

1. **Put \(+Q\) and \(-Q\)** on the two conductors.
2. **Find \(E\) between them,** usually with Gauss's law.
3. **Integrate:** \(V=\int E\,dl\) from the \(+\) conductor to the \(-\) conductor.
4. **Divide:** \(C=Q/V.\) Every \(Q\) must cancel.

### 讲解: 每伏电压能存多少电荷
电容器就是两个靠得很近、带等量异号电荷的导体。电荷越多，电压越高，而且严格成正比。比例系数就是电容，它表示“每伏电压能存多少电荷”。

为什么成正比？电荷加倍，把原来的电场整体乘以 2，导体仍然是等势体，所有条件都满足，由唯一性定理这就是新的解，所以电压也乘以 2。电容因此只和几何形状有关，与电荷多少无关。

四步法要熟练到不用想：设电荷 → 高斯定律求场 → 积分求电压 → 相除。最后 \(Q\) 一定会消掉，消不掉说明哪里算错了。

法拉是一个很大的单位：整个地球作为孤立导体，电容也只有约 0.7 mF。实际电路里的电容一般是 pF\(\text{（}10^{-12}\text{）}\)到 μF\(\text{（}10^{-6}\text{）}\text{。}\)

## Three shapes to know | Purcell 3.5
You know the field between each of these pairs from Unit 1. One integral gives the voltage, and one division gives \(C.\)

<svg xmlns="http://www.w3.org/2000/svg" width="344" height="150" viewBox="0 0 344 150" role="img" aria-label="Three capacitors: parallel plates of area A a distance s apart, concentric spheres of radii a and b, and coaxial cylinders of radii a and b" font-size="14" fill="var(--ink)"><rect x="14" y="34" width="76" height="7" fill="var(--kaki)"/><rect x="14" y="80" width="76" height="7" fill="var(--arrow)"/><path d="M100 41L100 80M95 41L105 41M95 80L105 80" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="107" y="65" fill="var(--muted)"><tspan font-style="italic">s</tspan></text><text x="52" y="26" text-anchor="middle" font-size="13">area <tspan font-style="italic">A</tspan></text><path d="M28 44L28 70.6" stroke="var(--move)" stroke-width="1.8"/><path d="M28 77L24.6 69L31.4 69Z" fill="var(--move)"/><path d="M52 44L52 70.6" stroke="var(--move)" stroke-width="1.8"/><path d="M52 77L48.6 69L55.4 69Z" fill="var(--move)"/><path d="M76 44L76 70.6" stroke="var(--move)" stroke-width="1.8"/><path d="M76 77L72.6 69L79.4 69Z" fill="var(--move)"/><circle cx="182" cy="62" r="44" fill="none" style="stroke:var(--arrow)" stroke-width="3"/><circle cx="182" cy="62" r="20" fill="none" stroke="var(--kaki)" stroke-width="3"/><path d="M182 62L194.4 46.3" stroke="var(--muted)" stroke-width="1.1"/><path d="M182 62L143.4 83.1" stroke="var(--muted)" stroke-width="1.1"/><text x="183" y="58" fill="var(--muted)" text-anchor="end" font-size="13"><tspan font-style="italic">a</tspan></text><text x="156" y="93" fill="var(--muted)" font-size="13" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">b</tspan></text><ellipse cx="262" cy="62" rx="13" ry="34" fill="none" style="stroke:var(--arrow)" stroke-width="2.6"/><path d="M262 28H324A13 34 0 0 1 324 96H262" fill="none" style="stroke:var(--arrow)" stroke-width="2.6"/><ellipse cx="262" cy="62" rx="6" ry="14" fill="var(--kaki)" fill-opacity="0.25" stroke="var(--kaki)" stroke-width="2.4"/><path d="M275 48H328M275 76H328" fill="none" stroke="var(--kaki)" stroke-width="1.4" stroke-dasharray="4 3"/><path d="M262 108L324 108M262 113L262 103M324 113L324 103" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="293" y="124" fill="var(--muted)" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">L</tspan></text><text x="52" y="142" text-anchor="middle" font-size="13">plates</text><text x="182" y="142" text-anchor="middle" font-size="13">spheres</text><text x="293" y="142" text-anchor="middle" font-size="13">coax</text></svg>

!copy
| Shape | \(E\) between | \(V\) | \(C\) |
|---|---|---|---|
| plates, area \(A,\) gap \(s\) | \(\cfrac{Q}{\epsilon_0A}\) | \(\cfrac{Qs}{\epsilon_0A}\) | \(\cfrac{\epsilon_0A}{s}\) |
| spheres, \(a<b\) | \(\cfrac{kQ}{r^2}\) | \(kQ\Big(\cfrac1a-\cfrac1b\Big)\) | \(\cfrac{4\pi\epsilon_0ab}{b-a}\) |
| coax, \(a<b,\) length \(L\) | \(\cfrac{2kQ}{Lr}\) | \(\cfrac{2kQ}{L}\ln\cfrac ba\) | \(\cfrac{2\pi\epsilon_0L}{\ln(b/a)}\) |

The plate formula needs a gap much smaller than the plates, so that the bulging field at the edges does not matter.

The other two must turn into it when the gap is thin, \(s=b-a\ll a,\) because a small piece of a curved gap looks flat. They do. The spheres give \(4\pi\epsilon_0a^2/s,\) and with \(\ln(b/a)\approx s/a\) the coax gives \(2\pi\epsilon_0aL/s.\) Both are \(\epsilon_0A/s,\) with \(A\) the area of the inner conductor.

### Worked example: How large is a farad?
Take parallel plates 1 mm apart and solve \(C=\epsilon_0A/s\) for the area. For \(C=1\) F: \(A=\cfrac{Cs}{\epsilon_0}={1.1\times10^{8}}\ \text{m}^2.\)

That is a square more than 10 km on a side. Real capacitors have much less than a farad, or a much thinner gap with a good insulator in it (Unit 4).

### 讲解: 电场都求过了，只多一步积分
三个形状对应第 1 单元高斯定律的三种对称性：平面、球、圆柱。电场都已经会求了，这里只多了“积分得电压”一步。

平行板公式的物理意义：面积越大，存电荷的地方越多；间距越小，同样的电荷产生的电压越低。两者都让电容变大。

检查极限是好习惯：间隙很窄时，球和圆柱从近处看都像平板，公式都应该退化成 \(\epsilon_0A/s\text{，}\)确实如此。另外让同心球的 \(b\to\infty\text{，}\)得到孤立球 \(4\pi\epsilon_0a\text{；}\)同轴电缆的电容和 \(\ln(b/a)\) 有关，只和半径的**比值**有关。

## Common confusions | why each one is tempting
- **“More charge means more capacitance.”** The voltage grows along with the charge, and the ratio stays the same. Think of a glass: it does not get wider when you pour in more water.
- **“\(Q\) is the charge on both plates together.”** That sum is zero. \(Q\) is the charge on one of them.
- **“\(C=\epsilon_0A/s\) for any two plates.”** Only if the gap is much smaller than the plates.
- **“\(V=Es\) for spheres and coax.”** There the field changes with \(r.\) Integrate.

## [copy] In your notebook | drawings first, then the why
### Capacitance
<svg xmlns="http://www.w3.org/2000/svg" width="290" height="132" viewBox="0 0 330 150" role="img" aria-label="Two conductors carrying plus Q and minus Q. Field lines run from one to the other, and the voltage V is the difference of their potentials" font-size="14" fill="var(--ink)"><path d="M30 78C28 44 62 30 88 42C116 56 112 94 92 108C68 122 34 112 30 78Z" fill="var(--muted)" stroke="var(--ink)" stroke-width="1.6" fill-opacity="0.2"/><path d="M238 46C262 28 300 42 302 76C302 108 268 120 244 108C218 94 214 64 238 46Z" fill="var(--muted)" stroke="var(--ink)" stroke-width="1.6" fill-opacity="0.2"/><path d="M109 74Q165 74 218 74" fill="none" stroke="var(--move)" stroke-width="2"/><path d="M171 74L161 78.2L161 69.8Z" fill="var(--move)"/><path d="M106 58Q165 38 221 58" fill="none" stroke="var(--move)" stroke-width="2"/><path d="M171 48L161 52.2L161 43.8Z" fill="var(--move)"/><path d="M106 92Q165 112 221 92" fill="none" stroke="var(--move)" stroke-width="2"/><path d="M171 102L161 106.2L161 97.8Z" fill="var(--move)"/><text x="70" y="83" fill="var(--kaki)" text-anchor="middle" font-size="16" font-weight="700">+<tspan font-style="italic">Q</tspan></text><text x="262" y="83" fill="var(--arrow)" text-anchor="middle" font-size="16" font-weight="700">−<tspan font-style="italic">Q</tspan></text><text x="165" y="134" text-anchor="middle" font-size="15"><tspan font-style="italic">V</tspan> = <tspan font-style="italic">φ</tspan><tspan dy="0.28em" font-size="75%">+</tspan><tspan dy="-0.21em"> − </tspan><tspan font-style="italic">φ</tspan><tspan dy="0.28em" font-size="75%">−</tspan></text></svg>

1. \(\pm Q\) on the conductors.
2. \(E\) between them, by Gauss's law.
3. \(V=\int E\,dl\) from \(+\) to \(-.\)
4. \(C=Q/V;\) \(Q\) cancels.

### Three shapes
<svg xmlns="http://www.w3.org/2000/svg" width="303" height="132" viewBox="0 0 344 150" role="img" aria-label="Three capacitors: parallel plates of area A a distance s apart, concentric spheres of radii a and b, and coaxial cylinders of radii a and b" font-size="14" fill="var(--ink)"><rect x="14" y="34" width="76" height="7" fill="var(--kaki)"/><rect x="14" y="80" width="76" height="7" fill="var(--arrow)"/><path d="M100 41L100 80M95 41L105 41M95 80L105 80" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="107" y="65" fill="var(--muted)"><tspan font-style="italic">s</tspan></text><text x="52" y="26" text-anchor="middle" font-size="13">area <tspan font-style="italic">A</tspan></text><path d="M28 44L28 70.6" stroke="var(--move)" stroke-width="1.8"/><path d="M28 77L24.6 69L31.4 69Z" fill="var(--move)"/><path d="M52 44L52 70.6" stroke="var(--move)" stroke-width="1.8"/><path d="M52 77L48.6 69L55.4 69Z" fill="var(--move)"/><path d="M76 44L76 70.6" stroke="var(--move)" stroke-width="1.8"/><path d="M76 77L72.6 69L79.4 69Z" fill="var(--move)"/><circle cx="182" cy="62" r="44" fill="none" style="stroke:var(--arrow)" stroke-width="3"/><circle cx="182" cy="62" r="20" fill="none" stroke="var(--kaki)" stroke-width="3"/><path d="M182 62L194.4 46.3" stroke="var(--muted)" stroke-width="1.1"/><path d="M182 62L143.4 83.1" stroke="var(--muted)" stroke-width="1.1"/><text x="183" y="58" fill="var(--muted)" text-anchor="end" font-size="13"><tspan font-style="italic">a</tspan></text><text x="156" y="93" fill="var(--muted)" font-size="13" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">b</tspan></text><ellipse cx="262" cy="62" rx="13" ry="34" fill="none" style="stroke:var(--arrow)" stroke-width="2.6"/><path d="M262 28H324A13 34 0 0 1 324 96H262" fill="none" style="stroke:var(--arrow)" stroke-width="2.6"/><ellipse cx="262" cy="62" rx="6" ry="14" fill="var(--kaki)" fill-opacity="0.25" stroke="var(--kaki)" stroke-width="2.4"/><path d="M275 48H328M275 76H328" fill="none" stroke="var(--kaki)" stroke-width="1.4" stroke-dasharray="4 3"/><path d="M262 108L324 108M262 113L262 103M324 113L324 103" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="293" y="124" fill="var(--muted)" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">L</tspan></text><text x="52" y="142" text-anchor="middle" font-size="13">plates</text><text x="182" y="142" text-anchor="middle" font-size="13">spheres</text><text x="293" y="142" text-anchor="middle" font-size="13">coax</text></svg>

plates :: \(\epsilon_0A/s\)
spheres :: \(4\pi\epsilon_0ab/(b-a)\)
coax :: \(2\pi\epsilon_0L/\ln(b/a)\)
one sphere :: \(4\pi\epsilon_0R\)
why :: \(V\propto Q,\) so \(C\) is geometry only

## [practice] Check yourself | try first, then open the answer

? A parallel-plate capacitor has plates of area \(100\ \text{cm}^2\) a distance \(1.0\ \text{mm}\) apart and is connected to \(12\ \text{V}.\) Find \(C,\) \(Q,\) \(\sigma,\) \(E\) between the plates, and the stored energy. | parallel plates, with numbers
: \(C=\cfrac{\epsilon_0A}{s}=\cfrac{({8.85\times10^{-12}})(0.010)}{1.0\times10^{-3}}=88.5\) pF and \(Q=CV=1.06\) nC.

\(\sigma=Q/A={1.06\times10^{-7}}\ \text{C/m}^2,\) and \(E=V/s={1.2\times10^{4}}\) V/m. Check: \(\sigma/\epsilon_0\) gives the same.

The energy ([section 7](#s7)) is \(\frac12CV^2=6.4\) nJ.

**思路** 单位换算是这类题的主要陷阱：\(100\ \text{cm}^2=0.010\ \text{m}^2\text{。}\)\(E\) 有两种算法\(\text{（}V/s\) 和 \(\sigma/\epsilon_0\text{）}\text{，}\)算两次互相核对。第 7 节的练习会接着用这个电容器。

? Derive the capacitance of two concentric spherical shells, radii \(a<b.\) Check the limits \(b\to\infty\) and \(b-a\ll a.\) Evaluate it for \(a=10\ \text{cm},\) \(b=11\ \text{cm}.\) | spheres and their limits
: Put \(\pm Q\) on the shells. Between them \(E=kQ/r^2,\) so \[\begin{aligned}V&= \int_a^b\frac{kQ}{r^2}\,dr\\ &= kQ\,\frac{b-a}{ab}\end{aligned}\] and \[C=\frac QV=\frac{4\pi\epsilon_0\,ab}{b-a}\]

**Limits.** \(b\to\infty{:}\) \(C\to4\pi\epsilon_0a,\) an isolated sphere. For a thin gap \(s=b-a\ll a{:}\) \(C\approx\cfrac{4\pi\epsilon_0a^2}{s}=\cfrac{\epsilon_0A}{s}.\)

**Numbers.** \(\cfrac{ab}{b-a}=\cfrac{(0.10)(0.11)}{0.01}=1.1\) m, so \(C=4\pi\epsilon_0(1.1\ \text{m})=122\) pF. The plate formula with the inner area gives 111 pF, 9% too low, because the outer area is larger.

**思路** 标准的四步法。两个极限一定要检查：它们分别对应“孤立导体”和“平行板”，是这个公式最好的自检。

? A coaxial cable has inner radius \(0.50\ \text{mm}\) and outer radius \(2.0\ \text{mm},\) with vacuum between. Find its capacitance per meter. At \(100\ \text{V},\) find the charge per meter, the field at the surface of the inner wire, and the energy per meter. | a coaxial cable
: \(\cfrac CL=\cfrac{2\pi\epsilon_0}{\ln(b/a)}=\cfrac{2\pi({8.85\times10^{-12}})}{\ln4}=40\) pF/m, and \(\lambda=\cfrac CL\,V=4.0\) nC/m.

Since \(E=2k\lambda/r\) and \(V=2k\lambda\ln(b/a),\) at the inner wire \[\begin{aligned}E(a)&= \frac{V}{a\ln(b/a)}\\ &= \frac{100}{({5.0\times10^{-4}})(1.386)}\\ &= {1.4\times10^{5}}\ \text{V/m}\end{aligned}\]

The energy per meter is \(\cfrac12\cdot\cfrac CL\,V^2={2.0\times10^{-7}}\) J/m.

**思路** 电场在内导线表面最强\(\text{（}\propto1/r\text{）}\text{，}\)所以电缆的耐压由内导线的半径决定。\(E(a)\) 的表达式把 \(\lambda\) 消掉了，直接用电压写出来，这个技巧很常用。
