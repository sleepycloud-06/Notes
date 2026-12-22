# A dipole in a field | Purcell 10.2–10.4 · torque, energy and force

## Dipole moment | Purcell 10.2–10.3
A molecule can be neutral as a whole and still have a positive and a negative end. One vector says how strongly its charges are separated, and in which direction.

<svg xmlns="http://www.w3.org/2000/svg" width="344" height="142" viewBox="0 0 344 142" role="img" aria-label="Three neutral charge distributions: a pair with moment q l, a bent molecule like water with a moment, and a symmetric line of three charges with none" font-size="14" fill="var(--ink)"><circle cx="24" cy="62" r="12" fill="var(--arrow)"/><text x="24" y="67" fill="var(--surface)" text-anchor="middle" font-size="15" font-weight="700">−</text><circle cx="94" cy="62" r="12" fill="var(--kaki)"/><text x="94" y="67" fill="var(--surface)" text-anchor="middle" font-size="15" font-weight="700">+</text><path d="M38 62L72.8 62" stroke="var(--move2)" stroke-width="2.4"/><path d="M80 62L71 65.8L71 58.2Z" fill="var(--move2)"/><text x="59" y="52" fill="var(--move2)" text-anchor="middle" font-size="15"><tspan font-weight="700">p</tspan></text><path d="M24 88L94 88M24 93L24 83M94 93L94 83" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="59" y="105" fill="var(--muted)" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">l</tspan></text><path d="M176 42L141.1 68.8" stroke="var(--ink)" stroke-width="1.8"/><circle cx="141.1" cy="68.8" r="12" fill="var(--kaki)"/><text x="141.1" y="73.7" fill="var(--surface)" text-anchor="middle" font-size="15" font-weight="700">+</text><path d="M176 42L210.9 68.8" stroke="var(--ink)" stroke-width="1.8"/><circle cx="210.9" cy="68.8" r="12" fill="var(--kaki)"/><text x="210.9" y="73.7" fill="var(--surface)" text-anchor="middle" font-size="15" font-weight="700">+</text><circle cx="176" cy="42" r="15" fill="var(--arrow)"/><text x="176" y="46.7" fill="var(--surface)" text-anchor="middle" font-size="14.2" font-weight="700">−2</text><path d="M176 62L176 92.8" stroke="var(--move2)" stroke-width="2.4"/><path d="M176 100L172.2 91L179.8 91Z" fill="var(--move2)"/><text x="185" y="102" fill="var(--move2)" font-size="15"><tspan font-weight="700">p</tspan></text><circle cx="258" cy="62" r="12" fill="var(--kaki)"/><text x="258" y="67" fill="var(--surface)" text-anchor="middle" font-size="15" font-weight="700">+</text><circle cx="292" cy="62" r="14" fill="var(--arrow)"/><text x="292" y="66.4" fill="var(--surface)" text-anchor="middle" font-size="13.3" font-weight="700">−2</text><circle cx="326" cy="62" r="12" fill="var(--kaki)"/><text x="326" y="67" fill="var(--surface)" text-anchor="middle" font-size="15" font-weight="700">+</text><text x="292" y="100" fill="var(--move2)" text-anchor="middle" font-size="15"><tspan font-weight="700">p</tspan> = 0</text><text x="59" y="134" text-anchor="middle" font-size="13">a pair</text><text x="176" y="134" text-anchor="middle" font-size="13">bent, like water</text><text x="292" y="134" text-anchor="middle" font-size="13">symmetric</text></svg>
!cap \(\mathbf{p}\) points from the negative to the positive charge. Two equal and opposite moments cancel.

The **dipole moment** is charge times position, added up: \(\mathbf{p}=\sum q_i\mathbf{r}_i.\) For \(+q\) and \(-q\) at the distance \(l\) its size is \(ql,\) and it points from − to +. If the object is neutral, the sum does not depend on where you put the origin.

Why is one vector enough? From far away, any set of charges looks like a point charge, plus a dipole, plus smaller terms: \(\phi=k\Big[\cfrac Qr+\cfrac{\mathbf{p}\cdot\hat{\mathbf{r}}}{r^2}+\cdots\Big].\) For a neutral object the first term is missing, and the dipole term is the largest one left.

One warning: chemistry books often draw the arrow the other way, from + to −. (This is not in Purcell.)

!copy \(\mathbf{p}=\displaystyle\sum_iq_i\mathbf{r}_i;\) for \(\pm q\) a distance \(l\) apart, \(p=ql\)

### Worked example: Does the origin matter?
Take \(+q\) at \(z=s\) and \(-q\) at \(z=0.\) The sum is \(p=qs.\)

Now measure positions from a point \(a\) higher up. The charges sit at \(s-a\) and \(-a,\) and the sum is \(q(s-a)-q(-a)=qs\) again. The shift cancels, because the two charges are equal and opposite.

### 讲解: 用一个向量概括“正负分开了多少”
偶极矩把电荷分布的“正负分离程度”压缩成一个向量：从负电荷指向正电荷，大小是电荷乘以距离。总电荷为零时，它和原点选在哪里无关，所以是分布本身的性质。

多极展开的意思是：从很远处看，任何电荷分布的电势都可以写成一串项，第一项像点电荷\(\text{（}1/r\text{）}\text{，}\)第二项像偶极子\(\text{（}1/r^2\text{）}\text{，}\)再往后是四极子等，衰减越来越快。中性分子的第一项是零，所以偶极项最重要。

## Torque and energy in a uniform field | Purcell 10.4
Put a dipole into a uniform field. It does not go anywhere, but it turns, like a compass needle.

<svg xmlns="http://www.w3.org/2000/svg" width="320" height="184" viewBox="0 0 320 184" role="img" aria-label="A dipole at angle theta to a uniform field. The forces on its two ends are equal and opposite; they turn it toward the field" font-size="14" fill="var(--ink)"><path d="M8 18L305.6 18" stroke="var(--move)" stroke-width="1.2" opacity="0.45"/><path d="M312 18L304 21.4L304 14.6Z" fill="var(--move)" opacity="0.45"/><path d="M8 50L305.6 50" stroke="var(--move)" stroke-width="1.2" opacity="0.45"/><path d="M312 50L304 53.4L304 46.6Z" fill="var(--move)" opacity="0.45"/><path d="M8 82L305.6 82" stroke="var(--move)" stroke-width="1.2" opacity="0.45"/><path d="M312 82L304 85.4L304 78.6Z" fill="var(--move)" opacity="0.45"/><path d="M8 114L305.6 114" stroke="var(--move)" stroke-width="1.2" opacity="0.45"/><path d="M312 114L304 117.4L304 110.6Z" fill="var(--move)" opacity="0.45"/><path d="M8 146L305.6 146" stroke="var(--move)" stroke-width="1.2" opacity="0.45"/><path d="M312 146L304 149.4L304 142.6Z" fill="var(--move)" opacity="0.45"/><path d="M8 176L305.6 176" stroke="var(--move)" stroke-width="1.2" opacity="0.45"/><path d="M312 176L304 179.4L304 172.6Z" fill="var(--move)" opacity="0.45"/><path d="M94 140.6L198 59.4" stroke="var(--ink)" stroke-width="2"/><path d="M94 140.6L198 140.6" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="5 4"/><path d="M136 140.6A42 42 0 0 0 127.1 114.8" fill="none" stroke="var(--ink)" stroke-width="1.4"/><text x="144" y="130.6" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">θ</tspan></text><path d="M211 59.4L255.2 59.4" stroke="var(--plum)" stroke-width="2.8"/><path d="M264 59.4L253 64L253 54.7Z" fill="var(--plum)"/><path d="M81 140.6L36.8 140.6" stroke="var(--plum)" stroke-width="2.8"/><path d="M28 140.6L39 136L39 145.3Z" fill="var(--plum)"/><circle cx="198" cy="59.4" r="12" fill="var(--kaki)"/><text x="198" y="64.3" fill="var(--surface)" text-anchor="middle" font-size="15" font-weight="700">+</text><circle cx="94" cy="140.6" r="12" fill="var(--arrow)"/><text x="94" y="145.6" fill="var(--surface)" text-anchor="middle" font-size="15" font-weight="700">−</text><text x="240" y="50.4" fill="var(--plum)" text-anchor="middle" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">q</tspan><tspan font-weight="700">E</tspan></text><text x="52" y="131.6" fill="var(--plum)" text-anchor="middle" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">−<tspan font-style="italic">q</tspan><tspan font-weight="700">E</tspan></text><path d="M128.2 96.5L158.7 72.6" stroke="var(--move2)" stroke-width="2.4"/><path d="M164.4 68.1L159.7 76.7L155 70.7Z" fill="var(--move2)"/><text x="124" y="82" fill="var(--move2)" text-anchor="end" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-weight="700">p</tspan></text><text x="300" y="40" fill="var(--move)" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-weight="700">E</tspan></text></svg>
!cap The two forces cancel as a push, but not as a twist.

The forces \(+q\mathbf{E}\) and \(-q\mathbf{E}\) are equal and opposite, so they cancel as a push. But they act along different lines, and this makes a **torque** that turns \(\mathbf{p}\) toward \(\mathbf{E}.\)

To turn the dipole away from the field costs work, so its energy depends on the angle. It is lowest when \(\mathbf{p}\) points along \(\mathbf{E}\) and highest when it points against it. The difference is \(2pE.\)

!copy \(\mathbf{N}=\mathbf{p}\times\mathbf{E},\) of size \(pE\sin\theta\)

!copy \(U=-\mathbf{p}\cdot\mathbf{E}=-pE\cos\theta\)

### Worked example: A water molecule in \(10^6\) V/m
With \(p={6.1\times10^{-30}}\ \text{C·m}\) the largest torque is \(pE={6.1\times10^{-24}}\ \text{N·m}.\) To turn the molecule from along the field to against it costs \(2pE={1.2\times10^{-23}}\ \text{J}.\)

Is that much? The thermal energy at room temperature is \(kT={4.1\times10^{-21}}\ \text{J},\) over 300 times more. So heat turns the molecule as it likes, and the field has little say.

### 讲解: 和指南针一样
匀强电场里，正端受力 \(q\mathbf{E}\text{，}\)负端受力 \(-q\mathbf{E}\text{，}\)合力为零，但两个力不在一条线上，形成力偶，把偶极子转向电场方向。Purcell 把力矩写成 \(\mathbf{N}\)（不是 \(\vec\tau\text{）}\text{，}\)看书时注意。

势能 \(-\mathbf{p}\cdot\mathbf{E}\) 的意思：和电场同向最稳定（能量最低），反向能量最高。这和指南针在地磁场里的行为一样，第 7 单元的磁偶极子会用到完全相同的公式。

例子的结论很重要：常见电场下，\(pE\) 比热运动能量 \(kT\) 小得多，所以分子只会**稍微**偏向电场方向，不会整齐排列（见第 3 节）。

## A field that changes pulls on a dipole | Purcell 10.4
Rub a balloon, and it picks up bits of paper, although the paper is neutral. A uniform field could not do this.

<svg xmlns="http://www.w3.org/2000/svg" width="320" height="150" viewBox="0 0 320 150" role="img" aria-label="A dipole along a field that gets stronger to the right. The pull on the plus end is larger than the pull on the minus end, so the net force is to the right" font-size="14" fill="var(--ink)"><path d="M10 8L310 47" fill="none" stroke="var(--move)" stroke-width="1.2" opacity="0.45"/><path d="M70 15.8L61.6 18.1L62.5 11.4Z" fill="var(--move)" opacity="0.45"/><path d="M10 28L310 54" fill="none" stroke="var(--move)" stroke-width="1.2" opacity="0.45"/><path d="M70 33.2L61.7 35.9L62.3 29.2Z" fill="var(--move)" opacity="0.45"/><path d="M10 48L310 61" fill="none" stroke="var(--move)" stroke-width="1.2" opacity="0.45"/><path d="M70 50.6L61.9 53.6L62.2 46.9Z" fill="var(--move)" opacity="0.45"/><path d="M10 68L310 68" fill="none" stroke="var(--move)" stroke-width="1.2" opacity="0.45"/><path d="M70 68L62 71.4L62 64.6Z" fill="var(--move)" opacity="0.45"/><path d="M10 88L310 75" fill="none" stroke="var(--move)" stroke-width="1.2" opacity="0.45"/><path d="M70 85.4L62.2 89.1L61.9 82.4Z" fill="var(--move)" opacity="0.45"/><path d="M10 108L310 82" fill="none" stroke="var(--move)" stroke-width="1.2" opacity="0.45"/><path d="M70 102.8L62.3 106.8L61.7 100.1Z" fill="var(--move)" opacity="0.45"/><path d="M10 128L310 89" fill="none" stroke="var(--move)" stroke-width="1.2" opacity="0.45"/><path d="M70 120.2L62.5 124.6L61.6 117.9Z" fill="var(--move)" opacity="0.45"/><path d="M116 68L196 68" stroke="var(--ink)" stroke-width="2"/><path d="M212 68L264.4 68" stroke="var(--plum)" stroke-width="3"/><path d="M274 68L262 73L262 63Z" fill="var(--plum)"/><path d="M102 68L74.8 68" stroke="var(--plum)" stroke-width="3"/><path d="M66 68L77 63.4L77 72.6Z" fill="var(--plum)"/><circle cx="116" cy="68" r="12" fill="var(--arrow)"/><text x="116" y="73" fill="var(--surface)" text-anchor="middle" font-size="15" font-weight="700">−</text><circle cx="200" cy="68" r="12" fill="var(--kaki)"/><text x="200" y="73" fill="var(--surface)" text-anchor="middle" font-size="15" font-weight="700">+</text><text x="248" y="56" fill="var(--plum)" text-anchor="middle" font-size="13" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">larger</text><text x="82" y="56" fill="var(--plum)" text-anchor="middle" font-size="13" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">smaller</text><text x="310" y="146" fill="var(--move)" text-anchor="end" font-size="13">strong field</text><text x="10" y="146" fill="var(--move)" text-anchor="start" font-size="13">weak field</text></svg>
!cap \(\mathbf{p}\) along \(\mathbf{E}.\) The + end sits in the stronger field, so its pull wins.

Close to the balloon the field is strong, farther away it is weaker. So the two ends of a dipole feel different fields, and the forces no longer cancel. If \(\mathbf{p}\) points along \(\mathbf{E},\) the net force is \(p\,dE/dx,\) toward the *stronger* field. If \(\mathbf{p}\) points against \(\mathbf{E},\) the force is toward the weaker field.

Now the paper makes sense. The field first makes dipoles in it, along the field, and then pulls them to where the field is strongest.

!copy \(F_x=\mathbf{p}\cdot\nabla E_x,\) and the same for \(y\) and \(z\)

### 讲解: 顺着场的偶极子，总被拉向强场区
非匀强电场里，两端的场不一样大，合力不再为零。偶极子顺着场时，会被拉向场更强的地方。这就是摩擦过的气球能吸起小纸屑的原因：纸屑被感应成偶极子，再被拉向气球附近的强场区。

## Common confusions | why each one is tempting
- **“\(\mathbf{p}\) points from + to −.”** Many chemistry books draw it so. In physics it points from − to +.
- **“A field pulls a dipole along.”** A uniform field only turns it. To pull, the field must change from place to place.
- **“The energy is \(+pE\cos\theta.\)”** Then the dipole would like to stand against the field. The minus sign puts the lowest energy along it.
- **“The stronger the field, the stronger the pull.”** What counts is how fast the field *changes*.

## [copy] In your notebook | drawings first, then the why
### Dipole in a uniform field
<svg xmlns="http://www.w3.org/2000/svg" width="282" height="162" viewBox="0 0 320 184" role="img" aria-label="A dipole at angle theta to a uniform field. The forces on its two ends are equal and opposite; they turn it toward the field" font-size="14" fill="var(--ink)"><path d="M8 18L305.6 18" stroke="var(--move)" stroke-width="1.2" opacity="0.45"/><path d="M312 18L304 21.4L304 14.6Z" fill="var(--move)" opacity="0.45"/><path d="M8 50L305.6 50" stroke="var(--move)" stroke-width="1.2" opacity="0.45"/><path d="M312 50L304 53.4L304 46.6Z" fill="var(--move)" opacity="0.45"/><path d="M8 82L305.6 82" stroke="var(--move)" stroke-width="1.2" opacity="0.45"/><path d="M312 82L304 85.4L304 78.6Z" fill="var(--move)" opacity="0.45"/><path d="M8 114L305.6 114" stroke="var(--move)" stroke-width="1.2" opacity="0.45"/><path d="M312 114L304 117.4L304 110.6Z" fill="var(--move)" opacity="0.45"/><path d="M8 146L305.6 146" stroke="var(--move)" stroke-width="1.2" opacity="0.45"/><path d="M312 146L304 149.4L304 142.6Z" fill="var(--move)" opacity="0.45"/><path d="M8 176L305.6 176" stroke="var(--move)" stroke-width="1.2" opacity="0.45"/><path d="M312 176L304 179.4L304 172.6Z" fill="var(--move)" opacity="0.45"/><path d="M94 140.6L198 59.4" stroke="var(--ink)" stroke-width="2"/><path d="M94 140.6L198 140.6" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="5 4"/><path d="M136 140.6A42 42 0 0 0 127.1 114.8" fill="none" stroke="var(--ink)" stroke-width="1.4"/><text x="144" y="130.6" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">θ</tspan></text><path d="M211 59.4L255.2 59.4" stroke="var(--plum)" stroke-width="2.8"/><path d="M264 59.4L253 64L253 54.7Z" fill="var(--plum)"/><path d="M81 140.6L36.8 140.6" stroke="var(--plum)" stroke-width="2.8"/><path d="M28 140.6L39 136L39 145.3Z" fill="var(--plum)"/><circle cx="198" cy="59.4" r="12" fill="var(--kaki)"/><text x="198" y="64.3" fill="var(--surface)" text-anchor="middle" font-size="15" font-weight="700">+</text><circle cx="94" cy="140.6" r="12" fill="var(--arrow)"/><text x="94" y="145.6" fill="var(--surface)" text-anchor="middle" font-size="15" font-weight="700">−</text><text x="240" y="50.4" fill="var(--plum)" text-anchor="middle" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">q</tspan><tspan font-weight="700">E</tspan></text><text x="52" y="131.6" fill="var(--plum)" text-anchor="middle" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">−<tspan font-style="italic">q</tspan><tspan font-weight="700">E</tspan></text><path d="M128.2 96.5L158.7 72.6" stroke="var(--move2)" stroke-width="2.4"/><path d="M164.4 68.1L159.7 76.7L155 70.7Z" fill="var(--move2)"/><text x="124" y="82" fill="var(--move2)" text-anchor="end" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-weight="700">p</tspan></text><text x="300" y="40" fill="var(--move)" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-weight="700">E</tspan></text></svg>

moment :: \(\mathbf{p}=\sum q_i\mathbf{r}_i,\) from − to +
force :: zero
torque :: \(\mathbf{N}=\mathbf{p}\times\mathbf{E},\) turns \(\mathbf{p}\) toward \(\mathbf{E}\)
energy :: \(-\mathbf{p}\cdot\mathbf{E}\)
turn around :: costs \(2pE\)

### In a changing field
<svg xmlns="http://www.w3.org/2000/svg" width="282" height="132" viewBox="0 0 320 150" role="img" aria-label="A dipole along a field that gets stronger to the right. The pull on the plus end is larger than the pull on the minus end, so the net force is to the right" font-size="14" fill="var(--ink)"><path d="M10 8L310 47" fill="none" stroke="var(--move)" stroke-width="1.2" opacity="0.45"/><path d="M70 15.8L61.6 18.1L62.5 11.4Z" fill="var(--move)" opacity="0.45"/><path d="M10 28L310 54" fill="none" stroke="var(--move)" stroke-width="1.2" opacity="0.45"/><path d="M70 33.2L61.7 35.9L62.3 29.2Z" fill="var(--move)" opacity="0.45"/><path d="M10 48L310 61" fill="none" stroke="var(--move)" stroke-width="1.2" opacity="0.45"/><path d="M70 50.6L61.9 53.6L62.2 46.9Z" fill="var(--move)" opacity="0.45"/><path d="M10 68L310 68" fill="none" stroke="var(--move)" stroke-width="1.2" opacity="0.45"/><path d="M70 68L62 71.4L62 64.6Z" fill="var(--move)" opacity="0.45"/><path d="M10 88L310 75" fill="none" stroke="var(--move)" stroke-width="1.2" opacity="0.45"/><path d="M70 85.4L62.2 89.1L61.9 82.4Z" fill="var(--move)" opacity="0.45"/><path d="M10 108L310 82" fill="none" stroke="var(--move)" stroke-width="1.2" opacity="0.45"/><path d="M70 102.8L62.3 106.8L61.7 100.1Z" fill="var(--move)" opacity="0.45"/><path d="M10 128L310 89" fill="none" stroke="var(--move)" stroke-width="1.2" opacity="0.45"/><path d="M70 120.2L62.5 124.6L61.6 117.9Z" fill="var(--move)" opacity="0.45"/><path d="M116 68L196 68" stroke="var(--ink)" stroke-width="2"/><path d="M212 68L264.4 68" stroke="var(--plum)" stroke-width="3"/><path d="M274 68L262 73L262 63Z" fill="var(--plum)"/><path d="M102 68L74.8 68" stroke="var(--plum)" stroke-width="3"/><path d="M66 68L77 63.4L77 72.6Z" fill="var(--plum)"/><circle cx="116" cy="68" r="12" fill="var(--arrow)"/><text x="116" y="73" fill="var(--surface)" text-anchor="middle" font-size="15" font-weight="700">−</text><circle cx="200" cy="68" r="12" fill="var(--kaki)"/><text x="200" y="73" fill="var(--surface)" text-anchor="middle" font-size="15" font-weight="700">+</text><text x="248" y="56" fill="var(--plum)" text-anchor="middle" font-size="13" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">larger</text><text x="82" y="56" fill="var(--plum)" text-anchor="middle" font-size="13" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">smaller</text><text x="310" y="146" fill="var(--move)" text-anchor="end" font-size="13">strong field</text><text x="10" y="146" fill="var(--move)" text-anchor="start" font-size="13">weak field</text></svg>

rule :: \(F_x=\mathbf{p}\cdot\nabla E_x\)
along the field :: pulled toward the stronger field
why :: the two ends feel different fields

## [practice] Check yourself | try first, then open the answer

? Three charges lie in a plane: \(+2q\) at the origin, \(-q\) at \((a,0)\) and \(-q\) at \((0,a).\) Find the dipole moment. Would it change if you moved the origin? | the definition
: \(\mathbf{p}=2q(0,0)-q(a,0)-q(0,a)=(-qa,\,-qa).\) Its size is \(\sqrt2\,qa,\) and it points from between the two negative charges toward the positive one.

The total charge is zero, so moving the origin changes nothing.

**思路** 这就是水分子那种“弯”的形状，只是正负号反过来了。

? A water molecule \((p={6.1\times10^{-30}}\ \text{C·m})\) sits in a field of \({1.0\times10^{6}}\ \text{V/m}.\) Find the largest possible torque on it and the work to turn it from along \(\mathbf{E}\) to against \(\mathbf{E}.\) Compare that work with \(kT\) at \(300\ \text{K}.\) | torque and energy, with numbers
: The torque is largest at \(90^\circ{:}\) \(pE={6.1\times10^{-24}}\ \text{N·m}.\)

The work is the change of \(U=-pE\cos\theta{:}\) \(pE-(-pE)=2pE={1.2\times10^{-23}}\ \text{J}.\)

At 300 K, \(kT={4.1\times10^{-21}}\ \text{J}.\) The work is about \(1/340\) of that.

**思路** \(-pE\cos\theta\) 从 \(\theta=0\) 到 \(180^\circ\) 的变化是 \(2pE\text{。}\)和 \(kT\) 的比较说明，即使在一百万伏每米的强场中，热运动仍然占绝对优势，分子只会稍微偏向电场方向（第 3 节）。

? A water molecule \((p={6.1\times10^{-30}}\ \text{C·m})\) sits 0.27 nm from the center of a sodium ion, \(+e.\) Which way does it turn? Estimate the energy that holds it there, in eV and in units of \(kT\) at 300 K. Treat the molecule as a point dipole. | Purcell 10.32, hydration
: Its negative side, the oxygen, turns toward the ion. Then \(\mathbf{p}\) points away from the ion, along its field, which is the position of lowest energy.

The field there is \(E=ke/r^2={2.0\times10^{10}}\) V/m. So \(pE={1.2\times10^{-19}}\ \text{J}=0.75\) eV.

That is about \(29\,kT,\) so the molecule stays. This binding pays for much of the energy needed to pull a salt crystal apart in water.

**思路** 离子附近的场强有 \(10^{10}\) V/m，比实验室电场大四个数量级，所以这里 \(pE\gg kT\text{，}\)水分子会牢牢地朝着离子排好。这就是溶剂化。
