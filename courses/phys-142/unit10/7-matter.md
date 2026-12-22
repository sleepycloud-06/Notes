# Light in matter | Purcell 10.13–10.15 · why glass slows light down

## Slower by the root of κ | Purcell 10.14 and 10.15
Let the wave enter an insulator. Its electric field moves the bound charge back and forth. This is a real current: when the polarization \(\mathbf{P}\) changes, the current density is \(\partial\mathbf{P}/\partial t.\) Like every current it makes a magnetic field.

Add it to Maxwell's term: \(\epsilon_0\,\cfrac{\partial\mathbf{E}}{\partial t}+\cfrac{\partial\mathbf{P}}{\partial t}.\) In Unit 4 the sum \(\epsilon_0\mathbf{E}+\mathbf{P}\) was \(\kappa\epsilon_0\mathbf{E}.\) So in the whole calculation only one thing changes. \(\epsilon_0\) becomes \(\kappa\epsilon_0{:}\)

!copy Speed in matter: \(v=\cfrac{c}{\sqrt\kappa}=\cfrac cn\) with \(n=\sqrt\kappa\)

\(n\) is the **index of refraction**, which you know from lenses and from the lab. So a number from optics is the root of a number from capacitors.

<svg xmlns="http://www.w3.org/2000/svg" width="344" height="140" viewBox="0 0 344 140" role="img" aria-label="A light wave enters glass. In the glass it has the same frequency, but a shorter wavelength" font-size="14" fill="var(--ink)"><rect x="158" y="10" width="178" height="104" fill="var(--arrow)" fill-opacity="0.12" stroke="var(--ink)" stroke-width="1.2"/><path d="M8 78L19 48.5L23 39.4L26 34.3L28 31.9L30 30.5L31 30.1L33 30.1L35 31.1L37 33L39 35.8L42 41.4L46 51.1L55 75.5L60 86.5L63 91L65 92.9L67 93.9L68 94L70 93.5L72 92.1L74 89.7L78 82.6L82 72.9L91 48.5L96 37.5L98 34.3L100 31.9L102 30.5L104 30L106 30.5L108 31.9L110 34.3L112 37.5L117 48.5L126 72.9L130 82.6L133 88.2L135 91L137 92.9L139 93.9L141 93.9L143 92.9L145 91L148 86.5L151 80.4L155 70.3L164 43.9L167 38.3L169 36.6L170 36.4L171 36.6L173 38.3L176 43.9L179 52.2L187 77.6L190 84.2L192 86.7L193 87.4L194 87.6L196 86.7L197 85.7L199 82.3L202 74.8L209 52.2L212 43.9L215 38.3L217 36.6L218 36.4L219 36.6L221 38.3L224 43.9L227 52.2L235 77.6L238 84.2L240 86.7L241 87.4L242 87.6L244 86.7L245 85.7L247 82.3L250 74.8L257 52.2L260 43.9L263 38.3L265 36.6L266 36.4L267 36.6L269 38.3L272 43.9L275 52.2L283 77.6L286 84.2L288 86.7L290 87.6L291 87.4L293 85.7L295 82.3L298 74.8L305 52.2L308 43.9L311 38.3L313 36.6L314 36.4L315 36.6L317 38.3L320 43.9L323 52.2L329 71.8L332 80.1" fill="none" stroke="var(--move)" stroke-width="2.6"/><path d="M68 106L140 106M68 111L68 101M140 111L140 101" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="104" y="126" fill="var(--muted)" text-anchor="middle" font-size="16"><tspan font-style="italic">λ</tspan></text><path d="M218 100L266 100M218 105L218 95M266 105L266 95" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="242" y="132" fill="var(--muted)" text-anchor="middle" font-size="16"><tspan font-style="italic">λ</tspan>/<tspan font-style="italic">n</tspan></text><text x="20" y="22" font-size="13.5">vacuum: speed <tspan font-style="italic">c</tspan></text><text x="168" y="26" font-size="13.5" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">glass: speed <tspan font-style="italic">c</tspan>/<tspan font-style="italic">n</tspan></text></svg>

The frequency stays the same, because the electrons in the glass swing in step with the wave. But the wave is slower, so the wavelength is shorter, \(\lambda/n.\) This difference in speed is what bends light at the surface of a lens.

### Worked example: Orange light in glass
Glass has \(n=1.5.\) Light of 600 nm travels in it with \(\cfrac{3.0\times10^8}{1.5}={2.0\times10^{8}}\ \text{m/s},\) and its wavelength is 400 nm. It still looks orange, because the frequency has not changed. For light, this glass has \(\kappa=n^2=2.25.\)

### 讲解: 折射率就是 κ 的平方根
电场变化时，束缚电荷跟着来回移动，这是真正的电流 \(\partial\mathbf{P}/\partial t\text{。}\)加进去以后，方程里只有一处改变：\(\epsilon_0\) 换成 \(\kappa\epsilon_0\text{。}\)

于是光速变成 \(c/\sqrt\kappa\text{，}\)折射率 \(n=\sqrt\kappa\text{。}\)测电容得到的数，居然能预言光怎样拐弯。

进入介质后频率不变，波长变短。颜色由频率决定，所以看上去颜色不变。

## Water: 80 or 1.77? | Purcell 10.13 and 10.15
Now try it with water. From Unit 4, \(\kappa=80.\) So \(n\) should be about 9. But every chemist knows that water has \(n=1.33,\) and this means \(\kappa=1.77.\) What is wrong?

<svg xmlns="http://www.w3.org/2000/svg" width="336" height="184" viewBox="0 0 336 184" role="img" aria-label="The dielectric constant of water against the frequency. It is 80 up to about ten to the tenth hertz and then falls to a small value" font-size="14" fill="var(--ink)"><path d="M40 136L317.6 136" stroke="var(--ink)" stroke-width="1.4"/><path d="M324 136L316 139.4L316 132.6Z" fill="var(--ink)"/><path d="M40 136L40 14.4" stroke="var(--ink)" stroke-width="1.4"/><path d="M40 8L43.4 16L36.6 16Z" fill="var(--ink)"/><path d="M40 36.8L124.7 37.1L130.5 37.5L134.8 38.1L139.1 39.4L142 40.9L144.8 43.1L147.7 46.4L150.6 51.1L153.5 57.6L157.8 70.8L166.4 101.5L170.7 113.1L173.6 118.5L176.4 122.3L179.3 125L183.6 127.3L187.9 128.5L192.2 129.2L223.8 130.3L242.5 132.8L249.7 133.4L264 133.7L310 133.8" fill="none" stroke="var(--move)" stroke-width="2.8"/><path d="M36 36.8L40 36.8" stroke="var(--ink)" stroke-width="1.2"/><text x="32" y="41.8" text-anchor="end" font-size="13.5">80</text><text x="49" y="18" fill="var(--move)" font-size="14"><tspan font-style="italic">κ</tspan> of water</text><path d="M40 133L40 139" stroke="var(--ink)" stroke-width="1.1"/><text x="40" y="155" text-anchor="middle" font-size="13">10<tspan dy="-0.44em" font-size="75%">6</tspan></text><path d="M97.4 133L97.4 139" stroke="var(--ink)" stroke-width="1.1"/><text x="97.4" y="155" text-anchor="middle" font-size="13">10<tspan dy="-0.44em" font-size="75%">8</tspan></text><path d="M154.9 133L154.9 139" stroke="var(--ink)" stroke-width="1.1"/><text x="154.9" y="155" text-anchor="middle" font-size="13">10<tspan dy="-0.44em" font-size="75%">10</tspan></text><path d="M212.3 133L212.3 139" stroke="var(--ink)" stroke-width="1.1"/><text x="212.3" y="155" text-anchor="middle" font-size="13">10<tspan dy="-0.44em" font-size="75%">12</tspan></text><path d="M269.8 133L269.8 139" stroke="var(--ink)" stroke-width="1.1"/><text x="269.8" y="155" text-anchor="middle" font-size="13">10<tspan dy="-0.44em" font-size="75%">14</tspan></text><text x="320" y="174" text-anchor="end" font-size="13">frequency in Hz</text><path d="M137.4 136L137.4 38.8" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="4 3"/><text x="132.4" y="106" fill="var(--muted)" text-anchor="end" font-size="13">microwave</text><text x="132.4" y="122" fill="var(--muted)" text-anchor="end" font-size="13">oven</text><text x="289.9" y="104" text-anchor="middle" font-size="13">light:</text><text x="289.9" y="121" text-anchor="middle" font-size="13">1.77</text></svg>
!cap Simplified, after Purcell Figure 10.29.

Nothing. \(\kappa\) depends on the frequency. In a steady field the water molecules turn along the field, and this gives the large value of 80. But a molecule needs about \(10^{-11}\ \text{s}\) to turn. In visible light the field changes its direction \(10^{15}\) times per second. The heavy molecules do not even begin to move. Only the light electrons can follow, and they give 1.77.

A nonpolar substance has no such difference. Its electrons follow slow and fast fields equally well.

Near the border something else happens. At 2.45 GHz the molecules still turn with the field, but they lag behind a little, as if they were stirring honey. This friction takes energy from the wave and heats the water. It is how a microwave oven works. (This last part is not in Purcell.)

### Worked example: Radio waves under water
At 100 MHz the molecules follow easily, so \(\kappa=80.\) The wave travels with \(\cfrac{c}{\sqrt{80}}={3.4\times10^{7}}\ \text{m/s},\) and its wavelength is 34 cm instead of 3.0 m.

### 讲解: 水的介电常数和频率有关
静电场里水分子能转向，\(\kappa=80\text{。}\)可见光的电场每秒换向 \(10^{15}\) 次，水分子转一下需要约 \(10^{-11}\) 秒，根本来不及，只有电子跟得上，所以 \(\kappa=1.77\text{，}\)\(n=1.33\text{。}\)

非极性物质没有这个差别，因为它本来就只靠电子极化。

在两者交界的频率附近，分子转得动但总是慢半拍，像在蜂蜜里搅动，于是吸收能量发热，微波炉就是这样加热的。

## Clear, colored or shiny | Purcell 9.6; the first part is not in Purcell
Why can you look through glass, but not through a leaf or a spoon? It depends on what the electrons do with the wave.

- **Clear.** The electrons in glass or water have their resonances in the ultraviolet (compare Unit 9, section 5). Visible light is far below them. The electrons swing along a little, slow the wave down, and give all of the energy back.
- **Colored.** A dye has a resonance in the visible range. Light of this frequency is absorbed, and you see the rest. A leaf takes red and blue light and leaves the green.
- **Shiny.** The free electrons of a metal follow the field at once. Their currents send out a wave of their own. Backward it is the reflection. Forward it cancels the light, so that nothing gets deeper than a thin skin.

### 讲解: 透明、有颜色、闪亮
玻璃里电子的共振在紫外区，可见光离得远，电子只是轻轻跟着摆，能量全部还给光，所以透明，只是变慢。

染料的共振正好在可见光区，对应的颜色被吸收，我们看到剩下的颜色。金属里的自由电子立刻跟着电场动，发出的波向后就是反射光，向前正好抵消入射光，所以光进不去。

学有机化学时常说“共轭体系越大，吸收波长越长”，说的就是共振频率降低，进入了可见光区。

## Common confusions | why each one is tempting
- **“Light gets another color in glass, because its wavelength changes.”** The frequency stays the same, and the eye reacts to the frequency.
- **“\(n=\sqrt\kappa\) is wrong, because it fails for water.”** You have to take \(\kappa\) at the frequency of the light.
- **“Light is slower in glass because it bumps into the atoms.”** The electrons swing with the wave and send out waves of their own. The sum of all these waves moves more slowly.
- **“A metal is shiny because its surface is smooth.”** A smooth surface makes a clear mirror image. But the reflection itself comes from the free electrons.

## [copy] In your notebook | drawings first, then the why
### In an insulator
<svg xmlns="http://www.w3.org/2000/svg" width="303" height="123" viewBox="0 0 344 140" role="img" aria-label="A light wave enters glass. In the glass it has the same frequency, but a shorter wavelength" font-size="14" fill="var(--ink)"><rect x="158" y="10" width="178" height="104" fill="var(--arrow)" fill-opacity="0.12" stroke="var(--ink)" stroke-width="1.2"/><path d="M8 78L19 48.5L23 39.4L26 34.3L28 31.9L30 30.5L31 30.1L33 30.1L35 31.1L37 33L39 35.8L42 41.4L46 51.1L55 75.5L60 86.5L63 91L65 92.9L67 93.9L68 94L70 93.5L72 92.1L74 89.7L78 82.6L82 72.9L91 48.5L96 37.5L98 34.3L100 31.9L102 30.5L104 30L106 30.5L108 31.9L110 34.3L112 37.5L117 48.5L126 72.9L130 82.6L133 88.2L135 91L137 92.9L139 93.9L141 93.9L143 92.9L145 91L148 86.5L151 80.4L155 70.3L164 43.9L167 38.3L169 36.6L170 36.4L171 36.6L173 38.3L176 43.9L179 52.2L187 77.6L190 84.2L192 86.7L193 87.4L194 87.6L196 86.7L197 85.7L199 82.3L202 74.8L209 52.2L212 43.9L215 38.3L217 36.6L218 36.4L219 36.6L221 38.3L224 43.9L227 52.2L235 77.6L238 84.2L240 86.7L241 87.4L242 87.6L244 86.7L245 85.7L247 82.3L250 74.8L257 52.2L260 43.9L263 38.3L265 36.6L266 36.4L267 36.6L269 38.3L272 43.9L275 52.2L283 77.6L286 84.2L288 86.7L290 87.6L291 87.4L293 85.7L295 82.3L298 74.8L305 52.2L308 43.9L311 38.3L313 36.6L314 36.4L315 36.6L317 38.3L320 43.9L323 52.2L329 71.8L332 80.1" fill="none" stroke="var(--move)" stroke-width="2.6"/><path d="M68 106L140 106M68 111L68 101M140 111L140 101" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="104" y="126" fill="var(--muted)" text-anchor="middle" font-size="16"><tspan font-style="italic">λ</tspan></text><path d="M218 100L266 100M218 105L218 95M266 105L266 95" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="242" y="132" fill="var(--muted)" text-anchor="middle" font-size="16"><tspan font-style="italic">λ</tspan>/<tspan font-style="italic">n</tspan></text><text x="20" y="22" font-size="13.5">vacuum: speed <tspan font-style="italic">c</tspan></text><text x="168" y="26" font-size="13.5" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">glass: speed <tspan font-style="italic">c</tspan>/<tspan font-style="italic">n</tspan></text></svg>

speed :: \(c/n\) with \(n=\sqrt\kappa\)
same :: the frequency
shorter :: the wavelength, \(\lambda/n\)

### Water
<svg xmlns="http://www.w3.org/2000/svg" width="296" height="162" viewBox="0 0 336 184" role="img" aria-label="The dielectric constant of water against the frequency. It is 80 up to about ten to the tenth hertz and then falls to a small value" font-size="14" fill="var(--ink)"><path d="M40 136L317.6 136" stroke="var(--ink)" stroke-width="1.4"/><path d="M324 136L316 139.4L316 132.6Z" fill="var(--ink)"/><path d="M40 136L40 14.4" stroke="var(--ink)" stroke-width="1.4"/><path d="M40 8L43.4 16L36.6 16Z" fill="var(--ink)"/><path d="M40 36.8L124.7 37.1L130.5 37.5L134.8 38.1L139.1 39.4L142 40.9L144.8 43.1L147.7 46.4L150.6 51.1L153.5 57.6L157.8 70.8L166.4 101.5L170.7 113.1L173.6 118.5L176.4 122.3L179.3 125L183.6 127.3L187.9 128.5L192.2 129.2L223.8 130.3L242.5 132.8L249.7 133.4L264 133.7L310 133.8" fill="none" stroke="var(--move)" stroke-width="2.8"/><path d="M36 36.8L40 36.8" stroke="var(--ink)" stroke-width="1.2"/><text x="32" y="41.8" text-anchor="end" font-size="13.5">80</text><text x="49" y="18" fill="var(--move)" font-size="14"><tspan font-style="italic">κ</tspan> of water</text><path d="M40 133L40 139" stroke="var(--ink)" stroke-width="1.1"/><text x="40" y="155" text-anchor="middle" font-size="13">10<tspan dy="-0.44em" font-size="75%">6</tspan></text><path d="M97.4 133L97.4 139" stroke="var(--ink)" stroke-width="1.1"/><text x="97.4" y="155" text-anchor="middle" font-size="13">10<tspan dy="-0.44em" font-size="75%">8</tspan></text><path d="M154.9 133L154.9 139" stroke="var(--ink)" stroke-width="1.1"/><text x="154.9" y="155" text-anchor="middle" font-size="13">10<tspan dy="-0.44em" font-size="75%">10</tspan></text><path d="M212.3 133L212.3 139" stroke="var(--ink)" stroke-width="1.1"/><text x="212.3" y="155" text-anchor="middle" font-size="13">10<tspan dy="-0.44em" font-size="75%">12</tspan></text><path d="M269.8 133L269.8 139" stroke="var(--ink)" stroke-width="1.1"/><text x="269.8" y="155" text-anchor="middle" font-size="13">10<tspan dy="-0.44em" font-size="75%">14</tspan></text><text x="320" y="174" text-anchor="end" font-size="13">frequency in Hz</text><path d="M137.4 136L137.4 38.8" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="4 3"/><text x="132.4" y="106" fill="var(--muted)" text-anchor="end" font-size="13">microwave</text><text x="132.4" y="122" fill="var(--muted)" text-anchor="end" font-size="13">oven</text><text x="289.9" y="104" text-anchor="middle" font-size="13">light:</text><text x="289.9" y="121" text-anchor="middle" font-size="13">1.77</text></svg>

slow fields :: molecules turn: \(\kappa=80\)
light :: only electrons follow: \(\kappa=1.77,\) \(n=1.33\)

## [practice] Check yourself | try first, then open the answer

? Diamond has \(n=2.42.\) Find (a) the speed of light in it, (b) the wavelength of yellow light (589 nm in a vacuum), (c) its dielectric constant for light. | light in diamond
: (a) \(\cfrac{c}{2.42}={1.24\times10^{8}}\ \text{m/s}.\)

(b) \(\cfrac{589}{2.42}=243\ \text{nm}.\)

(c) \(\kappa=n^2=5.9.\)

**思路** 速度和波长都除以 \(n\text{，}\)频率不变，\(\kappa\) 等于 \(n\) 的平方。

? The space between the wire and the tube of a coaxial cable is filled with plastic, \(\kappa=2.25.\) How fast does a signal travel, and how long does it take for one meter? (Compare Unit 8, practice 6.4.) | signals in a cable
: The capacitance per meter is \(\kappa\) times larger, and the inductance stays the same. So \(\cfrac1{\sqrt{L^{\prime}C^{\prime}}}=\cfrac{c}{\sqrt\kappa}={2.0\times10^{8}}\ \text{m/s}.\)

One meter takes 5.0 ns. The signal is a wave in the plastic, and the metal only guides it.

**思路** 第 8 单元里 \(1/\sqrt{L^{\prime}C^{\prime}}\) 等于光速的“巧合”，现在有了解释：电缆里的信号就是绝缘层里的电磁波。

? In matter \(E=vB\) takes the place of \(E=cB.\) (a) Show that the intensity is \(\bar S=n\,\epsilon_0c\,E_{\text{rms}}^2.\) (b) Light with the same intensity travels in a vacuum and in glass \((n=1.5).\) Compare the electric fields. | Purcell 10.15, intensity in glass
: (a) \(S=\cfrac{EB}{\mu_0}=\cfrac{E^2}{\mu_0v}=\cfrac{nE^2}{\mu_0c},\) and \(\cfrac1{\mu_0c}=\epsilon_0c.\)

(b) The product \(nE^2\) is the same. So in the glass the field is smaller by the factor \(\cfrac1{\sqrt{1.5}}=0.82.\) The magnetic field is larger by \(\sqrt{1.5}=1.22.\)

**思路** 介质里 \(B=nE/c\text{，}\)磁场变强，电场变弱，乘积（能流）不变。

? In a metal the current \(\mathbf{J}=\sigma\mathbf{E}\) is much larger than Maxwell's term, and the fields obey \(\cfrac{\partial^2E}{\partial x^2}=\mu_0\sigma\,\cfrac{\partial E}{\partial t}.\) (a) Try \(E=e^{i(qx-\omega t)}\) and find \(q.\) (b) Show that the wave dies away like \(e^{-x/\delta}.\) (c) Find the depth \(\delta\) in copper \((\sigma={5.9\times10^{7}}\ \Omega^{-1}\text{m}^{-1})\) at 60 Hz and at 100 MHz. | how deep does a wave go into copper? · harder

<svg xmlns="http://www.w3.org/2000/svg" width="330" height="150" viewBox="0 0 330 150" role="img" aria-label="A wave enters a metal and dies away within a short distance" font-size="14" fill="var(--ink)"><rect x="120" y="10" width="200" height="112" fill="var(--muted)" fill-opacity="0.3" stroke="var(--ink)" stroke-width="1.4"/><path d="M10 36.4L12 36L14 37.1L16 39.5L18 43.1L22 53.5L31 83.4L34 92.1L36 96.9L38 100.5L40 102.9L42 104L44 103.6L46 101.9L48 98.9L50 94.6L54 83.4L61 59.8L65 47.9L67 43.1L69 39.5L71 37.1L72 36.4L74 36L76 37.1L78 39.5L80 43.1L84 53.5L93 83.4L96 92.1L99 98.9L102 102.9L104 104L106 103.6L108 101.9L110 98.9L114 89.4L120 70" fill="none" stroke="var(--move)" stroke-width="2.4"/><path d="M120 70L125 62.8L128 59.7L131 57.3L134 55.6L137 54.5L140 53.8L144 53.6L149 54L155 55.4L178 63.1L189 66.2L199 68.2L210 69.6L222 70.4L236 70.7L315 70" fill="none" stroke="var(--move)" stroke-width="2.6"/><path d="M120 24L124 29.7L128 34.8L132 39.2L136 43L144 49.3L152 54.2L160 57.9L168 60.7L176 62.9L184 64.6L196 66.3L220 68.4L252 69.4L308 69.9" fill="none" stroke="var(--muted)" stroke-width="1.3" stroke-dasharray="4 3"/><path d="M120 132L150 132M120 136L120 128M150 136L150 128" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="158" y="138" font-size="16"><tspan font-style="italic">δ</tspan></text><text x="220" y="34" text-anchor="middle" font-size="14">metal</text><text x="56" y="22" fill="var(--move)" text-anchor="middle" font-size="14">wave</text></svg>

: (a) \(-q^2=-i\omega\mu_0\sigma,\) so \(q^2=i\mu_0\sigma\omega.\) The root of \(i\) has the length 1 and the angle 45°: \(\sqrt i=\cfrac{1+i}{\sqrt2}\) (Unit 9, section 2). So \(q=\cfrac{1+i}{\delta}\) with \(\delta=\sqrt{\cfrac{2}{\mu_0\sigma\omega}}.\)

(b) \(e^{iqx}=e^{ix/\delta}\,e^{-x/\delta}.\) The first factor is a wave, and the second one makes it die away.

(c) At 60 Hz: 8.5 mm. At 100 MHz: 6.6 μm. So a thin foil is enough to keep radio waves out. And at high frequencies a current runs only in the outer skin of a wire.

**思路** \(\delta\) 叫趋肤深度。频率越高，波进得越浅。手机信号进不了金属盒子，电梯里没有信号，都是这个原因。
