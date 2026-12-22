# Energy and forces with dielectrics | Purcell Problem 10.2 and Exercise 10.42 · what the material adds to Unit 3, section 7

## Energy in a dielectric | Purcell Exercise 10.42
At the same voltage, a filled capacitor holds more energy than an empty one. The field between the plates is no stronger. So where is the extra energy?

The formula \(U=\frac12CV^2\) still holds, with \(C=\kappa C_0.\) For filled plates it gives \(\cfrac12\,\cfrac{\kappa\epsilon_0A}{s}V^2.\) Divide by the volume \(As\) and use \(E=V/s{:}\) the energy per volume is \(\frac12\kappa\epsilon_0E^2.\) The extra part is in the molecules, which the field has stretched and turned.

There is a limit. Every insulator breaks down when the field gets too strong, and this field is called its **dielectric strength**. A good capacitor needs both a large \(\kappa\) and a large strength.

!copy Energy per volume \(\cfrac12\,\mathbf{E}\cdot\mathbf{D}=\cfrac{\kappa\epsilon_0}{2}E^2\)

### 讲解: 多出来的能量存在分子里
能量密度从 \(\frac{\epsilon_0}{2}E^2\) 变成 \(\frac{\kappa\epsilon_0}{2}E^2\text{：}\)多出来的部分是极化分子储存的能量（把电荷从分子里拉开也要做功）。

实际选电容器材料时，两个指标都重要：\(\kappa\) 大，同样电压下能存更多电荷；击穿强度大，能承受更高的电压。水的 \(\kappa\) 很大，但它会导电，不能用。

## A slab is pulled into the gap | Purcell Problem 10.2
Hold a slab of plastic at the edge of a charged capacitor, and it is pulled in. The energy tells you how strong the pull is, and the field at the edge tells you where it comes from.

<svg xmlns="http://www.w3.org/2000/svg" width="330" height="158" viewBox="0 0 330 158" role="img" aria-label="A dielectric slab pushed a distance x into the gap between two plates. At the edge the field lines bulge outward and pull the slab in" font-size="14" fill="var(--ink)"><rect x="24" y="28" width="190" height="8" fill="var(--kaki)"/><rect x="24" y="98" width="190" height="8" fill="var(--arrow)"/><rect x="128" y="37" width="172" height="60" fill="var(--plum)" fill-opacity="0.14" stroke="var(--plum)" stroke-width="1.5"/><text x="256" y="73" fill="var(--plum)" text-anchor="middle" font-size="16"><tspan font-style="italic">κ</tspan></text><path d="M44 39L44 89.4" stroke="var(--move)" stroke-width="1.6"/><path d="M44 95L41.1 88L46.9 88Z" fill="var(--move)"/><path d="M68 39L68 89.4" stroke="var(--move)" stroke-width="1.6"/><path d="M68 95L65.1 88L70.9 88Z" fill="var(--move)"/><path d="M92 39L92 89.4" stroke="var(--move)" stroke-width="1.6"/><path d="M92 95L89.1 88L94.9 88Z" fill="var(--move)"/><path d="M116 39L116 89.4" stroke="var(--move)" stroke-width="1.6"/><path d="M116 95L113.1 88L118.9 88Z" fill="var(--move)"/><path d="M144 39L144 89.4" stroke="var(--move)" stroke-width="1.6"/><path d="M144 95L141.1 88L146.9 88Z" fill="var(--move)"/><path d="M168 39L168 89.4" stroke="var(--move)" stroke-width="1.6"/><path d="M168 95L165.1 88L170.9 88Z" fill="var(--move)"/><path d="M192 39L192 89.4" stroke="var(--move)" stroke-width="1.6"/><path d="M192 95L189.1 88L194.9 88Z" fill="var(--move)"/><path d="M212 36C236 44 236 90 212 98" fill="none" stroke="var(--move)" stroke-width="1.6"/><path d="M229.2 71L225.8 63L232.5 63Z" fill="var(--move)"/><path d="M215 32C254 38 254 96 215 102" fill="none" stroke="var(--move)" stroke-width="1.6"/><path d="M243.2 71L239.8 63L246.6 63Z" fill="var(--move)"/><path d="M128 122L214 122M128 127L128 117M214 127L214 117" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="171" y="140" fill="var(--muted)" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">x</tspan></text><path d="M12 36L12 98M7 36L17 36M7 98L17 98" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="12" y="24" fill="var(--muted)" text-anchor="middle"><tspan font-style="italic">s</tspan></text><path d="M318 122L271.6 122" stroke="var(--plum)" stroke-width="3"/><path d="M262 122L274 117L274 127Z" fill="var(--plum)"/><text x="290" y="144" fill="var(--plum)" text-anchor="middle" font-size="16"><tspan font-weight="700">F</tspan></text></svg>
!cap Plates of length \(L\) and width \(w\) (into the page). The field lines bulge out at the edge.

1. **Two parts in parallel:** \(C(x)=\cfrac{\epsilon_0w}{s}\big[\kappa x+(L-x)\big].\)
2. **Isolated, \(Q\) fixed:** \(U=\cfrac{Q^2}{2C}\) gets smaller as the slab goes in.
3. **So the slab is pulled in,** with \(F=-\cfrac{dU}{dx}=\cfrac{Q^2}{2C^2}\cfrac{dC}{dx}=\cfrac12V^2\cfrac{dC}{dx}.\)

With a battery connected, the force at the same position and the same voltage is the same, because it depends only on the field that is there. But then you must not find it from \(-dU/dx,\) because the battery does work too.

Where does the pull come from? In the middle the field points straight from plate to plate and cannot pull sideways. At the edge the field lines bulge out. There the field polarizes the slab and draws the dipoles toward the stronger field between the plates, just as the balloon draws the paper.

!copy \(F=\cfrac12V^2\,\cfrac{dC}{dx}=\cfrac{\epsilon_0w(\kappa-1)V^2}{2s},\) inward

### Worked example: An isolated capacitor swallows a slab with \(\kappa=4.\) Where does the energy go?
\(Q\) stays the same and \(C\) grows from \(C_0\) to \(4C_0,\) so \(U=Q^2/2C\) falls to a quarter. Three quarters are missing.

Add up the work of the force on the way in: \[\begin{aligned}\int F\,dx&= \int\frac{Q^2}{2C^2}\,dC\\ &= \frac{Q^2}{2}\Big(\frac{1}{C_0}-\frac{1}{4C_0}\Big)\\ &= \frac34\,U_0\end{aligned}\] This is exactly the missing part. The field did this work on the slab.

### 讲解: 能量给出大小，边缘场给出原因
能量方法很干净：电荷不变时，介质插得越深，电容越大，能量 \(Q^2/(2C)\) 越小，系统倾向于让介质往里走。

但“力是从哪里来的”值得想清楚：电容器中间的电场是均匀的，方向垂直于极板，它不会把介质板沿 \(x\) 方向推。真正的拉力来自极板**边缘**的弯曲电场（边缘场）：这里的场越往极板里面越强，介质里的感应偶极子被拉向强场区，也就是被拉进电容器。

能量方法的好处是：完全不用知道边缘场的细节，就能算出精确的力。

## Common confusions | why each one is tempting
- **“\(F=-dU/dx,\) also with the battery connected.”** It gives the wrong sign, because the battery does work too.
- **“The field between the plates pulls the slab in.”** In the middle it points straight across. The pull comes from the bulging field at the edge.
- **“The energy per volume is \(\frac12\epsilon_0E^2.\)”** That is for vacuum. In a dielectric there is a factor \(\kappa,\) for the energy in the molecules.

## [copy] In your notebook | drawings first, then the why
### Energy
capacitor :: \(\frac12CV^2\) with \(C=\kappa C_0\)
per volume :: \(\frac12\kappa\epsilon_0E^2\)
limit :: \(E\) up to the dielectric strength

### Pulled in
<svg xmlns="http://www.w3.org/2000/svg" width="290" height="139" viewBox="0 0 330 158" role="img" aria-label="A dielectric slab pushed a distance x into the gap between two plates. At the edge the field lines bulge outward and pull the slab in" font-size="14" fill="var(--ink)"><rect x="24" y="28" width="190" height="8" fill="var(--kaki)"/><rect x="24" y="98" width="190" height="8" fill="var(--arrow)"/><rect x="128" y="37" width="172" height="60" fill="var(--plum)" fill-opacity="0.14" stroke="var(--plum)" stroke-width="1.5"/><text x="256" y="73" fill="var(--plum)" text-anchor="middle" font-size="16"><tspan font-style="italic">κ</tspan></text><path d="M44 39L44 89.4" stroke="var(--move)" stroke-width="1.6"/><path d="M44 95L41.1 88L46.9 88Z" fill="var(--move)"/><path d="M68 39L68 89.4" stroke="var(--move)" stroke-width="1.6"/><path d="M68 95L65.1 88L70.9 88Z" fill="var(--move)"/><path d="M92 39L92 89.4" stroke="var(--move)" stroke-width="1.6"/><path d="M92 95L89.1 88L94.9 88Z" fill="var(--move)"/><path d="M116 39L116 89.4" stroke="var(--move)" stroke-width="1.6"/><path d="M116 95L113.1 88L118.9 88Z" fill="var(--move)"/><path d="M144 39L144 89.4" stroke="var(--move)" stroke-width="1.6"/><path d="M144 95L141.1 88L146.9 88Z" fill="var(--move)"/><path d="M168 39L168 89.4" stroke="var(--move)" stroke-width="1.6"/><path d="M168 95L165.1 88L170.9 88Z" fill="var(--move)"/><path d="M192 39L192 89.4" stroke="var(--move)" stroke-width="1.6"/><path d="M192 95L189.1 88L194.9 88Z" fill="var(--move)"/><path d="M212 36C236 44 236 90 212 98" fill="none" stroke="var(--move)" stroke-width="1.6"/><path d="M229.2 71L225.8 63L232.5 63Z" fill="var(--move)"/><path d="M215 32C254 38 254 96 215 102" fill="none" stroke="var(--move)" stroke-width="1.6"/><path d="M243.2 71L239.8 63L246.6 63Z" fill="var(--move)"/><path d="M128 122L214 122M128 127L128 117M214 127L214 117" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="171" y="140" fill="var(--muted)" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">x</tspan></text><path d="M12 36L12 98M7 36L17 36M7 98L17 98" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="12" y="24" fill="var(--muted)" text-anchor="middle"><tspan font-style="italic">s</tspan></text><path d="M318 122L271.6 122" stroke="var(--plum)" stroke-width="3"/><path d="M262 122L274 117L274 127Z" fill="var(--plum)"/><text x="290" y="144" fill="var(--plum)" text-anchor="middle" font-size="16"><tspan font-weight="700">F</tspan></text></svg>

force :: \(\frac12V^2\,dC/dx\)
flat plates :: \(\epsilon_0w(\kappa-1)V^2/2s\)
direction :: into the gap, always
why :: the edge field pulls the dipoles toward the stronger field

## [practice] Check yourself | try first, then open the answer

? Polyethylene \((\kappa=2.3)\) stands a field of \({2.0\times10^{7}}\) V/m; air stands \({3.0\times10^{6}}\) V/m. (a) Find the largest energy per volume in each. (b) What volume of each stores 100 J? | energy per volume
: (a) \(\frac12\kappa\epsilon_0E^2\) gives \({4.1\times10^{3}}\ \text{J/m}^3\) for polyethylene and \(40\ \text{J/m}^3\) for air, 100 times less.

(b) \(100/4070=0.025\ \text{m}^3,\) or 25 liters, against \(2.5\ \text{m}^3\) of air. Most of the gain comes from the field strength, which enters squared.

? For the slab being pulled into an isolated capacitor, does the force stay the same as the slab moves in? Compare with the case of a capacitor connected to a battery. Evaluate the force for \(w=10\ \text{cm},\) \(s=1\ \text{mm},\) \(\kappa=2.3,\) \(V=1000\ \text{V}.\) | battery or no battery
: In both cases \(F=\cfrac12V^2\cfrac{dC}{dx},\) with the voltage \(V\) at that moment, and \(\cfrac{dC}{dx}=\cfrac{\epsilon_0w(\kappa-1)}{s}\) is a constant.

**Battery:** \(V\) is fixed, so \(F\) is constant. **Isolated:** \(V=Q/C\) falls as \(C\) grows, so \(F\) gets weaker as the slab goes in.

**Numbers:** \(\cfrac{dC}{dx}={1.15\times10^{-9}}\) F/m, so \(F=\frac12(1000)^2({1.15\times10^{-9}})={5.8\times10^{-4}}\) N, or 0.58 mN.

**思路** 两种情况的力在同一时刻、同一电压下相同，区别只在电压会不会随位置变化。这和第 3 单元第 7 节的极板受力是同一个道理：力只取决于此刻的电荷和电场。

? Two vertical plates a distance \(s=1.0\) mm apart dip into oil \((\kappa=2.3,\) density \(\rho_m=900\ \text{kg/m}^3)\) and are connected to 2.0 kV. How high does the oil rise between them? | the slab, replaced by a liquid · harder

<svg xmlns="http://www.w3.org/2000/svg" width="240" height="168" viewBox="0 0 240 168" role="img" aria-label="Two vertical plates dipping into oil. With a voltage between them the oil stands higher between the plates by h" font-size="14" fill="var(--ink)"><rect x="10" y="112" width="220" height="48" fill="var(--plum)" fill-opacity="0.16"/><path d="M10 112L90 112" stroke="var(--plum)" stroke-width="1.6"/><path d="M150 112L230 112" stroke="var(--plum)" stroke-width="1.6"/><rect x="98" y="72" width="44" height="41" fill="var(--plum)" fill-opacity="0.16"/><path d="M98 72L142 72" stroke="var(--plum)" stroke-width="1.8"/><rect x="90" y="10" width="8" height="130" fill="var(--kaki)"/><rect x="142" y="10" width="8" height="130" fill="var(--arrow)"/><path d="M166 72L166 112M161 72L171 72M161 112L171 112" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="174" y="97" fill="var(--muted)"><tspan font-style="italic">h</tspan></text><path d="M98 26L142 26M98 31L98 21M142 31L142 21" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="120" y="44" fill="var(--muted)" text-anchor="middle"><tspan font-style="italic">s</tspan></text><text x="30" y="142" fill="var(--plum)" font-size="14">oil, <tspan font-style="italic">κ</tspan></text><text x="84" y="20" fill="var(--kaki)" text-anchor="end" font-size="16" font-weight="700">+</text><text x="156" y="20" fill="var(--arrow)" font-size="16" font-weight="700">−</text></svg>

: With plates of width \(w,\) the upward force is that of this section: \(F=\cfrac{\epsilon_0w(\kappa-1)V^2}{2s}.\) It does not depend on the height.

It carries the weight of the raised oil, \(\rho_mg\cdot whs.\) So \[h=\frac{(\kappa-1)\,\epsilon_0V^2}{2\rho_mg\,s^2}\]

The top is \(1.3\,\epsilon_0(2000)^2={4.6\times10^{-5}}\) and the bottom \(2(900)(9.8)(10^{-3})^2={1.76\times10^{-2}}\) in SI units, so \(h={2.6\times10^{-3}}\) m, or **2.6 mm**.

**思路** 把介质板换成液体，力的公式完全一样，再和重力平衡就行。历史上这是测量液体介电常数的一种方法（教材里没有）。
