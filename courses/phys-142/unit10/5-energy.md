# Energy and pressure of light | Purcell 9.6 and Problem 9.11 · what a wave delivers

## How much energy does it carry? | Purcell 9.6
Sunlight has traveled through 150 million kilometers of empty space, and still it warms your skin. The energy was in the fields all the way.

1. **Energy per volume** (Unit 8, section 8): \(\cfrac{\epsilon_0}{2}E^2+\cfrac{B^2}{2\mu_0}.\) With \(B=E/c\) the two parts are equal, so together \(\epsilon_0E^2.\)
2. **All of it moves with \(c.\)** In the time \(dt,\) everything in a column of the length \(c\,dt\) passes through the window.
3. **So the energy per area and time** is \(S=\epsilon_0cE^2.\) For a sine wave, use the rms value of \(E\) to get the average.

<svg xmlns="http://www.w3.org/2000/svg" width="320" height="150" viewBox="0 0 320 150" role="img" aria-label="A column of light with the cross-section of one square meter and the length c times dt passes through a window in the time dt" font-size="14" fill="var(--ink)"><path d="M40 40L210 40L236 21.8L66 21.8Z" fill="var(--move2)" stroke="var(--move2)" stroke-width="1.3" fill-opacity="0.12"/><rect x="40" y="40" width="170" height="62" fill="var(--move2)" fill-opacity="0.2" stroke="var(--move2)" stroke-width="1.4"/><path d="M210 40L236 21.8L236 83.8L210 102Z" fill="var(--muted)" stroke="var(--ink)" stroke-width="2.6" fill-opacity="0.16"/><path d="M58 54L108 54" stroke="var(--move2)" stroke-width="2.4"/><path d="M116 54L106 58.2L106 49.8Z" fill="var(--move2)"/><path d="M58 71L108 71" stroke="var(--move2)" stroke-width="2.4"/><path d="M116 71L106 75.2L106 66.8Z" fill="var(--move2)"/><path d="M58 88L108 88" stroke="var(--move2)" stroke-width="2.4"/><path d="M116 88L106 92.2L106 83.8Z" fill="var(--move2)"/><text x="152" y="76" text-anchor="middle" font-size="14.5"><tspan font-style="italic">u</tspan> = <tspan font-style="italic">ε</tspan><tspan dy="0.28em" font-size="75%">0</tspan><tspan font-style="italic" dy="-0.21em">E</tspan><tspan dy="-0.44em" font-size="75%">2</tspan></text><path d="M40 116L210 116M40 121L40 111M210 121L210 111" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="125" y="135" fill="var(--muted)" text-anchor="middle" font-size="15"><tspan font-style="italic">c dt</tspan></text><text x="246" y="64" font-size="13.5">window,</text><text x="246" y="81" font-size="13.5">1 m²</text></svg>

!copy Intensity: \(\bar S=\epsilon_0c\,E_{\text{rms}}^2=\cfrac{E_{\text{rms}}^2}{377\ \Omega}\)

The 377 Ω is \(\sqrt{\mu_0/\epsilon_0},\) which happens to be a resistance. So the formula looks like \(V^2/R.\) The unit of intensity is the watt per square meter.

### Worked example: Fields in sunlight
On a clear day the sun delivers about \(1000\ \text{W/m}^2.\) So \(E_{\text{rms}}=\sqrt{(377)(1000)}=610\ \text{V/m}\) and \(B_{\text{rms}}=E_{\text{rms}}/c={2.0\times10^{-6}}\ \text{T}.\)

The electric field is several times larger than the field of the atmosphere on a quiet day. You do not feel it, because it changes its direction \(10^{15}\) times per second. (Purcell Problem 9.8 has the same numbers.)

### 讲解: 光带着能量跑
单位体积的能量：电的一半，磁的一半，合起来 \(\epsilon_0E^2\text{。}\)它们全部以光速前进，所以每平方米每秒通过的能量是 \(\epsilon_0cE^2\text{。}\)

记住 \(E_{\text{rms}}^2/377\ \Omega\) 最方便，形式和 \(V^2/R\) 一样。阳光大约每平方米 1000 瓦，电场约 600 V/m。

## Far from the source | Purcell 9.6
A lamp sends out the same power in all directions. At the distance \(r\) this power is spread over a sphere.

!copy Without a preferred direction: \(\bar S=\cfrac{P}{4\pi r^2},\) so \(E\propto\cfrac1r\)

Look at the electric field. The field of a charge at rest falls like \(1/r^2,\) and that of a dipole even faster. But the field of a *wave* falls only like \(1/r.\) At a large distance, only the wave is left. This is why we can see stars, but do not feel the static fields of their charges.

### Worked example: A phone and its tower
A phone sends 0.50 W. The tower is 5.0 km away. \(\bar S=\cfrac{0.50}{4\pi(5000)^2}={1.6\times10^{-9}}\ \text{W/m}^2,\) and \(E_{\text{rms}}=\sqrt{(377)({1.6\times10^{-9}})}={7.7\times10^{-4}}\ \text{V/m}.\) Less than a millivolt per meter is enough. (The numbers are not from Purcell.)

### 讲解: 波传得远，静电场传不远
功率分摊在球面上，强度按 \(1/r^2\text{，}\)电场是它的平方根，按 \(1/r\text{。}\)

静止电荷的场按 \(1/r^2\text{，}\)偶极子按 \(1/r^3\text{。}\)所以距离一大，只剩下波。我们能看见星星，就是这个原因。

## Light pushes | Purcell Problem 9.11 and 9.8
Hold a charge in the path of a light wave. The electric field moves it sideways. As soon as it moves, the magnetic field acts too. And this force points *forward*, along the light.

<svg xmlns="http://www.w3.org/2000/svg" width="330" height="160" viewBox="0 0 330 160" role="img" aria-label="A charge in a wave that comes from the left. The electric field moves it up. The magnetic field, which comes out of the page, then pushes it forward, in the direction of the wave" font-size="14" fill="var(--ink)"><circle cx="222" cy="26" r="2.6" fill="var(--arrow)"/><circle cx="252" cy="26" r="2.6" fill="var(--arrow)"/><circle cx="282" cy="26" r="2.6" fill="var(--arrow)"/><circle cx="312" cy="26" r="2.6" fill="var(--arrow)"/><circle cx="222" cy="56" r="2.6" fill="var(--arrow)"/><circle cx="252" cy="56" r="2.6" fill="var(--arrow)"/><circle cx="282" cy="56" r="2.6" fill="var(--arrow)"/><circle cx="312" cy="56" r="2.6" fill="var(--arrow)"/><circle cx="312" cy="86" r="2.6" fill="var(--arrow)"/><circle cx="222" cy="116" r="2.6" fill="var(--arrow)"/><circle cx="252" cy="116" r="2.6" fill="var(--arrow)"/><circle cx="282" cy="116" r="2.6" fill="var(--arrow)"/><circle cx="312" cy="116" r="2.6" fill="var(--arrow)"/><path d="M14 44L69.2 44" stroke="var(--move2)" stroke-width="2.6"/><path d="M78 44L67 48.6L67 39.4Z" fill="var(--move2)"/><path d="M14 90L69.2 90" stroke="var(--move2)" stroke-width="2.6"/><path d="M78 90L67 94.6L67 85.4Z" fill="var(--move2)"/><path d="M14 136L69.2 136" stroke="var(--move2)" stroke-width="2.6"/><path d="M78 136L67 140.6L67 131.4Z" fill="var(--move2)"/><text x="46" y="26" fill="var(--move2)" text-anchor="middle" font-size="14">light</text><path d="M169 79L169 34.8" stroke="var(--move)" stroke-width="2.8"/><path d="M169 26L173.6 37L164.4 37Z" fill="var(--move)"/><text x="160" y="40" fill="var(--move)" text-anchor="end" font-size="15"><tspan font-style="italic">q</tspan><tspan font-weight="700">E</tspan></text><path d="M184 84L184 51.2" stroke="var(--ink)" stroke-width="2.2"/><path d="M184 44L187.8 53L180.2 53Z" fill="var(--ink)"/><text x="192" y="58" font-size="15.5" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-weight="700">v</tspan></text><path d="M181 92L222.4 92" stroke="var(--plum)" stroke-width="3"/><path d="M232 92L220 97L220 87Z" fill="var(--plum)"/><text x="238" y="98" fill="var(--plum)" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">q</tspan><tspan font-weight="700">v</tspan> × <tspan font-weight="700">B</tspan></text><circle cx="170" cy="90" r="10" fill="var(--kaki)"/><text x="170" y="94.1" fill="var(--surface)" text-anchor="middle" font-size="12.5" font-weight="700">+</text><text x="300" y="156" fill="var(--arrow)" text-anchor="middle" font-size="15"><tspan font-weight="700">B</tspan></text></svg>

Compare the two. The electric field does work at the rate \(qE\,v.\) The forward force is \(qvB=\cfrac{qE\,v}{c}.\) So for every joule that the charge takes from the light, it also gets a push:

!copy Light with the energy \(U\) has the momentum \(\cfrac Uc\)

!copy Pressure of light: \(\cfrac Sc\) if absorbed, \(\cfrac{2S}{c}\) if reflected

A mirror gets twice the push, because the light is turned around. The pressure is small. But the dust in the tail of a comet is blown away from the sun by it.

### Worked example: A solar sail
Near the Earth, outside the atmosphere, sunlight has \(1360\ \text{W/m}^2.\) On a mirror the pressure is \(\cfrac{2(1360)}{3.0\times10^8}={9.1\times10^{-6}}\ \text{N/m}^2.\)

A sail of 100 m by 100 m gets 0.091 N. A spacecraft of 100 kg speeds up by only \(0.91\ \text{mm/s}^2.\) But after a day it is 78 m/s faster, and it has used no fuel.

### 讲解: 光有动量，会推东西
电场让电荷横着动，磁场再把动着的电荷往前推。比较功率和推力，得到一个简单的关系：动量等于能量除以 \(c\text{。}\)

吸收时压强是 \(S/c\text{，}\)反射时是两倍，因为光被掉了个头。压力很小，但是能把彗星的尘埃吹成尾巴，也能推动太阳帆。

## Common confusions | why each one is tempting
- **“Twice the field means twice the energy.”** Four times. The energy goes with the square.
- **“Nearly all of the energy is electric, because \(E\) is so much larger than \(B.\)”** Each has exactly one half.
- **“Light has no mass, so it cannot push.”** It has momentum, \(U/c,\) and it gives this to whatever it hits.
- **“The field of a wave falls like \(1/r^2.\)”** The *intensity* does. The field falls like \(1/r.\)

## [copy] In your notebook | drawings first, then the why
### Energy
<svg xmlns="http://www.w3.org/2000/svg" width="282" height="132" viewBox="0 0 320 150" role="img" aria-label="A column of light with the cross-section of one square meter and the length c times dt passes through a window in the time dt" font-size="14" fill="var(--ink)"><path d="M40 40L210 40L236 21.8L66 21.8Z" fill="var(--move2)" stroke="var(--move2)" stroke-width="1.3" fill-opacity="0.12"/><rect x="40" y="40" width="170" height="62" fill="var(--move2)" fill-opacity="0.2" stroke="var(--move2)" stroke-width="1.4"/><path d="M210 40L236 21.8L236 83.8L210 102Z" fill="var(--muted)" stroke="var(--ink)" stroke-width="2.6" fill-opacity="0.16"/><path d="M58 54L108 54" stroke="var(--move2)" stroke-width="2.4"/><path d="M116 54L106 58.2L106 49.8Z" fill="var(--move2)"/><path d="M58 71L108 71" stroke="var(--move2)" stroke-width="2.4"/><path d="M116 71L106 75.2L106 66.8Z" fill="var(--move2)"/><path d="M58 88L108 88" stroke="var(--move2)" stroke-width="2.4"/><path d="M116 88L106 92.2L106 83.8Z" fill="var(--move2)"/><text x="152" y="76" text-anchor="middle" font-size="14.5"><tspan font-style="italic">u</tspan> = <tspan font-style="italic">ε</tspan><tspan dy="0.28em" font-size="75%">0</tspan><tspan font-style="italic" dy="-0.21em">E</tspan><tspan dy="-0.44em" font-size="75%">2</tspan></text><path d="M40 116L210 116M40 121L40 111M210 121L210 111" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="125" y="135" fill="var(--muted)" text-anchor="middle" font-size="15"><tspan font-style="italic">c dt</tspan></text><text x="246" y="64" font-size="13.5">window,</text><text x="246" y="81" font-size="13.5">1 m²</text></svg>

per volume :: \(\epsilon_0E^2,\) half electric, half magnetic
intensity :: \(E_{\text{rms}}^2/377\ \Omega\)
distance :: \(P/4\pi r^2,\) so \(E\propto1/r\)

### Pressure
<svg xmlns="http://www.w3.org/2000/svg" width="290" height="141" viewBox="0 0 330 160" role="img" aria-label="A charge in a wave that comes from the left. The electric field moves it up. The magnetic field, which comes out of the page, then pushes it forward, in the direction of the wave" font-size="14" fill="var(--ink)"><circle cx="222" cy="26" r="2.6" fill="var(--arrow)"/><circle cx="252" cy="26" r="2.6" fill="var(--arrow)"/><circle cx="282" cy="26" r="2.6" fill="var(--arrow)"/><circle cx="312" cy="26" r="2.6" fill="var(--arrow)"/><circle cx="222" cy="56" r="2.6" fill="var(--arrow)"/><circle cx="252" cy="56" r="2.6" fill="var(--arrow)"/><circle cx="282" cy="56" r="2.6" fill="var(--arrow)"/><circle cx="312" cy="56" r="2.6" fill="var(--arrow)"/><circle cx="312" cy="86" r="2.6" fill="var(--arrow)"/><circle cx="222" cy="116" r="2.6" fill="var(--arrow)"/><circle cx="252" cy="116" r="2.6" fill="var(--arrow)"/><circle cx="282" cy="116" r="2.6" fill="var(--arrow)"/><circle cx="312" cy="116" r="2.6" fill="var(--arrow)"/><path d="M14 44L69.2 44" stroke="var(--move2)" stroke-width="2.6"/><path d="M78 44L67 48.6L67 39.4Z" fill="var(--move2)"/><path d="M14 90L69.2 90" stroke="var(--move2)" stroke-width="2.6"/><path d="M78 90L67 94.6L67 85.4Z" fill="var(--move2)"/><path d="M14 136L69.2 136" stroke="var(--move2)" stroke-width="2.6"/><path d="M78 136L67 140.6L67 131.4Z" fill="var(--move2)"/><text x="46" y="26" fill="var(--move2)" text-anchor="middle" font-size="14">light</text><path d="M169 79L169 34.8" stroke="var(--move)" stroke-width="2.8"/><path d="M169 26L173.6 37L164.4 37Z" fill="var(--move)"/><text x="160" y="40" fill="var(--move)" text-anchor="end" font-size="15"><tspan font-style="italic">q</tspan><tspan font-weight="700">E</tspan></text><path d="M184 84L184 51.2" stroke="var(--ink)" stroke-width="2.2"/><path d="M184 44L187.8 53L180.2 53Z" fill="var(--ink)"/><text x="192" y="58" font-size="15.5" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-weight="700">v</tspan></text><path d="M181 92L222.4 92" stroke="var(--plum)" stroke-width="3"/><path d="M232 92L220 97L220 87Z" fill="var(--plum)"/><text x="238" y="98" fill="var(--plum)" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">q</tspan><tspan font-weight="700">v</tspan> × <tspan font-weight="700">B</tspan></text><circle cx="170" cy="90" r="10" fill="var(--kaki)"/><text x="170" y="94.1" fill="var(--surface)" text-anchor="middle" font-size="12.5" font-weight="700">+</text><text x="300" y="156" fill="var(--arrow)" text-anchor="middle" font-size="15"><tspan font-weight="700">B</tspan></text></svg>

momentum :: \(U/c\)
absorbed :: \(S/c\)
reflected :: \(2S/c\)

## [practice] Check yourself | try first, then open the answer

? A laser pointer has 5.0 mW and a beam with the area \(2.0\ \text{mm}^2.\) Find (a) the intensity, (b) the rms electric field, (c) the force on a black surface. | a laser pointer
: (a) \(\cfrac{5.0\times10^{-3}}{2.0\times10^{-6}}=2500\ \text{W/m}^2,\) more than sunlight.

(b) \(\sqrt{(377)(2500)}=970\ \text{V/m}.\)

(c) The power divided by \(c{:}\) \(\cfrac{5.0\times10^{-3}}{3.0\times10^8}={1.7\times10^{-11}}\ \text{N}.\) You will not feel it.

**思路** 强度乘以面积就是功率，所以力等于功率除以 \(c\text{，}\)和光斑大小无关。

? A satellite sends 8.0 kW toward the Earth. The beam covers a circle with a diameter of 1500 km. How strong is the electric field (rms) at a receiver? | Purcell 9.24, a signal from space
: The area is \(\pi({7.5\times10^{5}})^2={1.8\times10^{12}}\ \text{m}^2,\) so \(\bar S={4.5\times10^{-9}}\ \text{W/m}^2.\)

\(E_{\text{rms}}=\sqrt{(377)({4.5\times10^{-9}})}={1.3\times10^{-3}}\ \text{V/m}.\)

**思路** 先算面积和强度，再开方得到电场。功率集中在一个光束里，所以不用球面公式。

? The whole universe is filled with weak microwaves that are left over from its beginning. They hold \({4\times10^{-14}}\ \text{J/m}^3.\) (a) Find the rms electric field. (b) At which distance from a radio transmitter of 1.0 kW, which sends in all directions, is the intensity about \(c\) times this energy density? | Purcell 9.25, the oldest light
: (a) \(\epsilon_0E_{\text{rms}}^2={4\times10^{-14}}\) gives \(E_{\text{rms}}=0.067\ \text{V/m}.\)

(b) \(\bar S=({4\times10^{-14}})({3.0\times10^{8}})={1.2\times10^{-5}}\ \text{W/m}^2.\) Then \(r=\sqrt{\cfrac{1000}{4\pi({1.2\times10^{-5}})}}=2600\ \text{m}.\)

**思路** 宇宙微波背景并不弱：和两三公里外的一千瓦电台差不多。

? A grain of dust near the sun is a small black ball with the radius \(a\) and the density \(2000\ \text{kg/m}^3.\) The sun has the power \({3.8\times10^{26}}\ \text{W}\) and \(GM={1.33\times10^{20}}\ \text{m}^3/\text{s}^2.\) (a) Show that the ratio of the push of the light to the pull of gravity does not depend on the distance. (b) For which radius are they equal? What happens to smaller grains? | why comets have tails · harder
: (a) Light: \(\cfrac{P}{4\pi r^2c}\,\pi a^2.\) Gravity: \(\cfrac{GM}{r^2}\cdot\cfrac43\pi a^3\rho.\) Both go like \(1/r^2,\) so the distance cancels.

(b) The ratio is \(\cfrac{3P}{16\pi c\,GM\rho\,a}.\) It is 1 for \[\begin{aligned}a&= \frac{3P}{16\pi c\,GM\rho}\\ &= {2.8\times10^{-7}}\ \text{m}\end{aligned}\] Smaller grains are pushed away from the sun. They make the dust tail of a comet.

**思路** 推力和截面积\(\text{（}a^2\text{）}\)成正比，引力和体积\(\text{（}a^3\text{）}\)成正比，所以颗粒越小，光压越占上风。
