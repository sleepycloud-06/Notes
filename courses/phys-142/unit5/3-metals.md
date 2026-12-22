# Why Ohm's law works | Purcell 4.4–4.5 · electrons that collide

## Fast in all directions, slow in one | Purcell 4.4
The electrons in a metal are never at rest. They fly about at something like \(10^5\ \text{m/s},\) in all directions, and collide again and again. Think of a hall full of running children. Everybody moves, but the crowd as a whole stays where it is. So there is no current.

<svg xmlns="http://www.w3.org/2000/svg" width="336" height="190" viewBox="0 0 336 190" role="img" aria-label="The zigzag path of an electron between collisions. Without a field it goes nowhere on average. With a field to the left every stretch bends a little to the right, and the end point has moved to the right" font-size="14" fill="var(--ink)"><path d="M57.8 126.3L111.4 98.9L139.5 76.4L101.4 51.5L64.8 44.5L81.2 87.6L89.6 133.2L125.2 138.8L113.9 94.8L59.8 90.5L37.6 117.8L47.9 68.7L20 26L63.1 18" fill="none" stroke="var(--muted)" stroke-width="1.6" stroke-dasharray="4 4"/><path d="M57.8 126.3L63.5 123.6L69.7 120.8L76.6 118.1L84.1 115.3L92.2 112.6L110.3 107.1L130.7 101.7L141.9 98.9L147.9 94.4L154.9 89.9L158.6 87.7L162.6 85.4L171.3 80.9L180.8 76.4L177.2 73.9L173.9 71.4L171 69L168.4 66.5L166.1 64L164.2 61.5L162.7 59L161.5 56.5L160.6 54L160.1 51.5L153.3 50.1L144.7 48L140.2 46.6L135.2 44.5L137 48.8L139.2 53.2L141.7 57.5L144.6 61.8L147.9 66.1L151.5 70.4L155.5 74.7L159.8 79L164.4 83.3L169.5 87.6L170.5 92.2L171.9 96.7L173.6 101.3L175.7 105.8L178.2 110.4L181 115L184.2 119.5L187.8 124.1L191.7 128.6L196 133.2L216.5 136L242.5 138.8L241.5 134.4L240.9 130L240.6 125.6L240.7 121.2L241.2 116.8L241.9 112.4L243.1 108L244.5 103.6L246.4 99.2L248.5 94.8L234.5 93.5L227.7 92.6L221.1 91.4L219.9 90.9L219.2 90.5L215.2 96L213.4 98.7L210.7 104.1L208.7 109.6L208 112.3L207.6 115.1L207.3 117.8L208.6 112.9L210.3 108L212.4 103.1L214.9 98.2L217.8 93.3L221.2 88.4L224.9 83.4L229.2 78.5L233.8 73.6L238.8 68.7L236.3 64.5L234.1 60.2L232.4 55.9L231.2 51.6L230.4 47.4L230 43.1L230 38.8L230.5 34.6L231.5 30.3L232.8 26L247.2 23.6L258.4 22L277.6 19.6L292 18" fill="none" style="stroke:var(--arrow)" stroke-width="2.2"/><circle cx="141.9" cy="98.9" r="2.6" fill="var(--arrow)"/><circle cx="180.8" cy="76.4" r="2.6" fill="var(--arrow)"/><circle cx="160.1" cy="51.5" r="2.6" fill="var(--arrow)"/><circle cx="135.2" cy="44.5" r="2.6" fill="var(--arrow)"/><circle cx="169.5" cy="87.6" r="2.6" fill="var(--arrow)"/><circle cx="196" cy="133.2" r="2.6" fill="var(--arrow)"/><circle cx="242.5" cy="138.8" r="2.6" fill="var(--arrow)"/><circle cx="248.5" cy="94.8" r="2.6" fill="var(--arrow)"/><circle cx="219.2" cy="90.5" r="2.6" fill="var(--arrow)"/><circle cx="207.3" cy="117.8" r="2.6" fill="var(--arrow)"/><circle cx="238.8" cy="68.7" r="2.6" fill="var(--arrow)"/><circle cx="232.8" cy="26" r="2.6" fill="var(--arrow)"/><circle cx="57.8" cy="126.3" r="5" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.8"/><circle cx="292" cy="18" r="8" fill="var(--arrow)"/><text x="292" y="21.3" fill="var(--surface)" text-anchor="middle" font-size="10" font-weight="700">−</text><circle cx="63.1" cy="18" r="6" fill="var(--surface)" stroke="var(--muted)" stroke-width="1.8"/><path d="M73.1 18L273.8 18" stroke="var(--ink)" stroke-width="2"/><path d="M281 18L272 21.8L272 14.2Z" fill="var(--ink)"/><text x="177.5" y="36" text-anchor="middle" font-size="13" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">drift</text><text x="48.8" y="118.3" text-anchor="middle" font-size="13" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">start</text><path d="M330 178L278 178" stroke="var(--move)" stroke-width="2.6"/><path d="M270 178L280 173.8L280 182.2Z" fill="var(--move)"/><text x="262" y="183" fill="var(--move)" text-anchor="end" font-size="16"><tspan font-weight="700">E</tspan></text><text x="14" y="182" fill="var(--muted)" font-size="13">dashed: no field</text></svg>
!cap The same electron without a field (dashed) and with a field. Between collisions its path bends a little to the right.

Now switch on a field. Between two collisions it pulls every electron a little way in the same direction. At the next collision the electron flies off in some random direction, and what it had gained is forgotten. So it does not get faster and faster. The crowd as a whole creeps along with a small, constant **drift velocity**.

### 讲解: 乱跑很快，整体漂移很慢
没有电场时，电子朝各个方向乱飞，平均速度是零，所以没有电流。加上电场，每两次碰撞之间，每个电子都被朝同一个方向拉偏一点点。一碰撞，方向又乱了，刚才得到的那点速度就“忘掉”了。

所以电子不会一直加速，而是像在糖浆里运动一样，保持一个很小的平均速度。这个平均速度叫**漂移速度**，电流就是由它产生的。

## From collisions to Ohm's law | Purcell 4.4
How large is the drift velocity? You only have to know for how long the field has been pulling.

1. **Between collisions** a carrier with the charge \(q\) and the mass \(m\) has the acceleration \(q\mathbf{E}/m.\)
2. **Pick any moment.** For the average carrier, the last collision was a time \(\tau\) ago. Since then the field has added the velocity \(q\mathbf{E}\tau/m.\)
3. **The velocities right after a collision** point in all directions, and their average is zero. So the drift velocity is \(\mathbf{u}=\cfrac{q\tau}{m}\,\mathbf{E}.\)
4. **The current density** is \(\mathbf{J}=nq\mathbf{u}=\cfrac{nq^2\tau}{m}\,\mathbf{E}.\)

This is \(\mathbf{J}=\sigma\mathbf{E},\) and it even tells us what \(\sigma\) is. The relation is a straight line because neither \(n\) nor \(\tau\) depends on the field. For \(\tau\) this holds as long as the drift is tiny compared with the random speed. In a wire it always is. In a very strong field it is not, and then Ohm's law fails, for example in a spark.

The charge enters as a square. Negative carriers drift the other way, but their charge is negative too, so they add to the current.

!copy \(\mathbf{u}=\cfrac{q\tau}{m}\,\mathbf{E}\) and \(\sigma=\cfrac{nq^2\tau}{m}\)

### Worked example: How fast do the electrons drift?
A copper wire of 1.0 mm² carries 5.0 A, so \(J={5.0\times10^{6}}\ \text{A/m}^2.\) Copper has \(n={8\times10^{28}}\) free electrons per m³. \[\begin{aligned}u&= \frac{J}{ne}\\ &= \frac{5.0\times10^6}{({8\times10^{28}})({1.60\times10^{-19}})}\\ &= {3.9\times10^{-4}}\ \text{m/s}\end{aligned}\] This is 1.4 meters in an hour. A snail is faster.

Why does the lamp light up at once? The switch does not send electrons on a trip to the lamp. It sets up a field along the whole wire, almost at the speed of light, and then all the electrons everywhere start to drift together. Water in a full hose does the same.

### 讲解: 四步推出电导率
关键的一步是第二步：随便挑一个时刻去看，平均来说，一个电子距离上一次碰撞已经过了 \(\tau\) 这么久，电场在这段时间里给它加上了速度 \(qE\tau/m\text{。}\)碰撞后的初速度方向是乱的，平均为零。

得到的 \(\sigma=nq^2\tau/m\) 里没有 \(E\text{，}\)所以 \(J\) 和 \(E\) 成正比，这就是欧姆定律的来历。

例子里的数字值得记住：电子的漂移速度每秒不到半毫米。灯立刻亮，是因为**电场**几乎以光速传遍整条导线，所有电子一起动，而不是某个电子从开关跑到了灯泡。

## Many carriers, and a long free flight | Purcell 4.4–4.5
The formula says what makes a good conductor: many carriers, and a long time \(\tau\) between collisions. Materials differ mostly in the number of carriers.

- **Metals** have about one free electron per atom, \(10^{28}\) to \(10^{29}\) per m³.
- **Salt water** has some \(10^{26}\) ions per m³. They are heavy, and they collide all the time.
- **Pure water** has only \({6\times10^{19}}\) ions of each sign per m³. This is pH 7: about two molecules in a billion have split.
- **Gases** have none, until light or radiation makes some.

<svg xmlns="http://www.w3.org/2000/svg" width="330" height="160" viewBox="0 0 330 160" role="img" aria-label="Two sketches of resistivity against temperature. In a metal it rises with temperature. In a semiconductor it falls steeply" font-size="14" fill="var(--ink)"><path d="M26 118L151.6 118" stroke="var(--ink)" stroke-width="1.5"/><path d="M158 118L150 121.4L150 114.6Z" fill="var(--ink)"/><path d="M26 118L26 18.4" stroke="var(--ink)" stroke-width="1.5"/><path d="M26 12L29.4 20L22.6 20Z" fill="var(--ink)"/><text x="20" y="20" text-anchor="end" font-size="15"><tspan font-style="italic">ρ</tspan></text><text x="156" y="134" text-anchor="middle" font-size="14"><tspan font-style="italic">T</tspan></text><path d="M26 104L38 103.4L50 101.7L52 101.3L60 97.7L68 93.7L76 89.1L144 47" fill="none" stroke="var(--move2)" stroke-width="2.6"/><text x="88" y="154" text-anchor="middle" font-size="13.5">metal</text><path d="M190 118L315.6 118" stroke="var(--ink)" stroke-width="1.5"/><path d="M322 118L314 121.4L314 114.6Z" fill="var(--ink)"/><path d="M190 118L190 18.4" stroke="var(--ink)" stroke-width="1.5"/><path d="M190 12L193.4 20L186.6 20Z" fill="var(--ink)"/><text x="184" y="20" text-anchor="end" font-size="15"><tspan font-style="italic">ρ</tspan></text><text x="320" y="134" text-anchor="middle" font-size="14"><tspan font-style="italic">T</tspan></text><path d="M198 23L202 36.1L206 47.4L210 57L214 65.3L218 72.4L224 81.2L230 88.1L236 93.7L242 98.1L248 101.6L256 105.1L264 107.7L274 110.1L284 111.6L296 112.9L310 113.8" fill="none" stroke="var(--move2)" stroke-width="2.6"/><text x="252" y="154" text-anchor="middle" font-size="13.5">semiconductor</text></svg>
!cap Resistivity against temperature, as a sketch. A hot metal conducts worse, a hot semiconductor conducts better.

Now you can explain the two curves. In a metal the number of carriers is fixed. When it gets hot, its atoms shake more, the electrons collide more often, and the resistivity rises. In a semiconductor such as silicon, almost all electrons are tied to their atoms. Heat sets some of them free. Their number grows fast, and the resistivity falls.

Some metals do something stranger. Below 7.2 K the resistance of lead is not small, it is zero. The lead has become a **superconductor**, and a current in a lead ring runs on for years without a battery.

### Worked example: A puzzle: electrons fly past ten atoms
Turn the formula around for copper, with \(\sigma={5.9\times10^{7}}\) and \(n={8\times10^{28}}\) in SI units: \[\tau=\frac{\sigma m}{ne^2}={2.6\times10^{-14}}\ \text{s}\] At \(10^5\ \text{m/s}\) an electron covers 2.6 nm in this time. That is ten atoms in a row, and in a metal the atoms touch each other. How does it get past them?

Only quantum mechanics has the answer. The electron is a wave, and a wave runs through a perfectly regular row of atoms without being scattered. It is scattered only where the order is broken, by the shaking of the atoms or by foreign atoms. This is why heat and impurities raise the resistance of a metal.

### 讲解: 看两件事：载流子有多少，能自由飞多久
\(\sigma=nq^2\tau/m\) 里，\(n\) 决定了数量级：金属每立方米有 \(10^{28}\) 以上个自由电子，纯水里的离子少了九个数量级，所以纯水几乎不导电，加一点盐就大不一样。测溶液的电导率其实就是在数离子。

温度的影响要分开看。金属的 \(n\) 不变，越热碰撞越频繁，电阻变大。半导体越热，挣脱束缚的电子越多，电阻反而变小。

最后的例子是经典理论解释不了的：电子能连续穿过十来个原子。量子力学的回答是，电子是波，规则排列的原子不会散射它，只有热振动和杂质才会。

## Common confusions | why each one is tempting
- **“Electrons in a wire move at almost the speed of light.”** The *field* spreads that fast. The electrons drift less than a millimeter per second.
- **“The field makes the electrons faster and faster.”** It would, if they never collided. Each collision throws away what the field has added.
- **“The average gain should be half of \(qE\tau/m,\) because each flight starts from zero.”** A tempting thought. But collisions come at random. If you pick an electron at some moment, its last collision was on average a full \(\tau\) ago (practice 3.4).
- **“Heat always raises the resistance.”** In metals it does. In semiconductors and in salt water it lowers it.

## [copy] In your notebook | drawings first, then the why
### Drift
<svg xmlns="http://www.w3.org/2000/svg" width="296" height="167" viewBox="0 0 336 190" role="img" aria-label="The zigzag path of an electron between collisions. Without a field it goes nowhere on average. With a field to the left every stretch bends a little to the right, and the end point has moved to the right" font-size="14" fill="var(--ink)"><path d="M57.8 126.3L111.4 98.9L139.5 76.4L101.4 51.5L64.8 44.5L81.2 87.6L89.6 133.2L125.2 138.8L113.9 94.8L59.8 90.5L37.6 117.8L47.9 68.7L20 26L63.1 18" fill="none" stroke="var(--muted)" stroke-width="1.6" stroke-dasharray="4 4"/><path d="M57.8 126.3L63.5 123.6L69.7 120.8L76.6 118.1L84.1 115.3L92.2 112.6L110.3 107.1L130.7 101.7L141.9 98.9L147.9 94.4L154.9 89.9L158.6 87.7L162.6 85.4L171.3 80.9L180.8 76.4L177.2 73.9L173.9 71.4L171 69L168.4 66.5L166.1 64L164.2 61.5L162.7 59L161.5 56.5L160.6 54L160.1 51.5L153.3 50.1L144.7 48L140.2 46.6L135.2 44.5L137 48.8L139.2 53.2L141.7 57.5L144.6 61.8L147.9 66.1L151.5 70.4L155.5 74.7L159.8 79L164.4 83.3L169.5 87.6L170.5 92.2L171.9 96.7L173.6 101.3L175.7 105.8L178.2 110.4L181 115L184.2 119.5L187.8 124.1L191.7 128.6L196 133.2L216.5 136L242.5 138.8L241.5 134.4L240.9 130L240.6 125.6L240.7 121.2L241.2 116.8L241.9 112.4L243.1 108L244.5 103.6L246.4 99.2L248.5 94.8L234.5 93.5L227.7 92.6L221.1 91.4L219.9 90.9L219.2 90.5L215.2 96L213.4 98.7L210.7 104.1L208.7 109.6L208 112.3L207.6 115.1L207.3 117.8L208.6 112.9L210.3 108L212.4 103.1L214.9 98.2L217.8 93.3L221.2 88.4L224.9 83.4L229.2 78.5L233.8 73.6L238.8 68.7L236.3 64.5L234.1 60.2L232.4 55.9L231.2 51.6L230.4 47.4L230 43.1L230 38.8L230.5 34.6L231.5 30.3L232.8 26L247.2 23.6L258.4 22L277.6 19.6L292 18" fill="none" style="stroke:var(--arrow)" stroke-width="2.2"/><circle cx="141.9" cy="98.9" r="2.6" fill="var(--arrow)"/><circle cx="180.8" cy="76.4" r="2.6" fill="var(--arrow)"/><circle cx="160.1" cy="51.5" r="2.6" fill="var(--arrow)"/><circle cx="135.2" cy="44.5" r="2.6" fill="var(--arrow)"/><circle cx="169.5" cy="87.6" r="2.6" fill="var(--arrow)"/><circle cx="196" cy="133.2" r="2.6" fill="var(--arrow)"/><circle cx="242.5" cy="138.8" r="2.6" fill="var(--arrow)"/><circle cx="248.5" cy="94.8" r="2.6" fill="var(--arrow)"/><circle cx="219.2" cy="90.5" r="2.6" fill="var(--arrow)"/><circle cx="207.3" cy="117.8" r="2.6" fill="var(--arrow)"/><circle cx="238.8" cy="68.7" r="2.6" fill="var(--arrow)"/><circle cx="232.8" cy="26" r="2.6" fill="var(--arrow)"/><circle cx="57.8" cy="126.3" r="5" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.8"/><circle cx="292" cy="18" r="8" fill="var(--arrow)"/><text x="292" y="21.3" fill="var(--surface)" text-anchor="middle" font-size="10" font-weight="700">−</text><circle cx="63.1" cy="18" r="6" fill="var(--surface)" stroke="var(--muted)" stroke-width="1.8"/><path d="M73.1 18L273.8 18" stroke="var(--ink)" stroke-width="2"/><path d="M281 18L272 21.8L272 14.2Z" fill="var(--ink)"/><text x="177.5" y="36" text-anchor="middle" font-size="13" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">drift</text><text x="48.8" y="118.3" text-anchor="middle" font-size="13" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">start</text><path d="M330 178L278 178" stroke="var(--move)" stroke-width="2.6"/><path d="M270 178L280 173.8L280 182.2Z" fill="var(--move)"/><text x="262" y="183" fill="var(--move)" text-anchor="end" font-size="16"><tspan font-weight="700">E</tspan></text><text x="14" y="182" fill="var(--muted)" font-size="13">dashed: no field</text></svg>

random motion :: fast \((10^5\ \text{m/s}),\) average zero
drift :: \(\mathbf{u}=q\tau\mathbf{E}/m,\) less than 1 mm/s in a wire
why constant :: every collision wipes out what the field has added

### Conductivity
formula :: \(\sigma=nq^2\tau/m\)
why Ohm's law :: \(n\) and \(\tau\) do not depend on \(E\)
hot metal :: \(\tau\) shorter, \(\rho\) up
hot semiconductor :: \(n\) larger, \(\rho\) down
salt water :: plus and minus ions both add

## [practice] Check yourself | try first, then open the answer

? It is 5.0 m from the switch to the lamp. The electrons drift at \({3.9\times10^{-4}}\ \text{m/s}.\) How long does an electron take to get there? Why is the lamp on at once? | drift velocity
: \(5.0/({3.9\times10^{-4}})={1.3\times10^{4}}\ \text{s},\) about three and a half hours.

The lamp does not wait for electrons from the switch. When the switch closes, a field appears in the whole wire within some billionths of a second, and the electrons that are already in the lamp start to drift.

**思路** 区分两种速度：电子的漂移速度（很慢）和电场建立的速度（接近光速）。

? A copper wire is connected to a battery with a fixed voltage. (a) You take a wire of the same length with twice the cross-section. What happens to the current, and what to the drift velocity? (b) Instead, the first wire gets hot, so that \(\tau\) falls by 10 percent. What happens now? | what drift depends on
: (a) The field \(E=V/L\) is the same as before, so the drift velocity \(q\tau E/m\) is the same too. There are twice as many electrons side by side, so the current doubles.

(b) The drift velocity is proportional to \(\tau,\) so it falls by 10 percent. The number of electrons is the same, so the current also falls by 10 percent.

**思路** 漂移速度只由电场和 \(\tau\) 决定，和导线粗细无关。粗导线电流大，是因为并排走的电子多了。

? Pure water at 18 °C has the conductivity \({4.0\times10^{-6}}\ (\Omega\text{·m})^{-1}\) and about \({6\times10^{19}}\) ions of each sign per m³. (a) In a field of 100 V/m, how fast do the \(\text{H}^+\) and \(\text{OH}^-\) ions drift, added together? (b) Table salt is dissolved, 0.10 mol per liter. Estimate the new conductivity. | ions as carriers
: (a) \(J=\sigma E={4.0\times10^{-4}}\ \text{A/m}^2,\) and \(J=ne(u_++u_-).\) With \(ne=9.6\ \text{C/m}^3\) this gives \(u_++u_-={4.2\times10^{-5}}\ \text{m/s},\) or 42 μm/s.

(b) 0.10 mol per liter is \({6\times10^{25}}\) ions of each sign per m³, a million times more. If they were as mobile as before, \(\sigma\) would be about \(4\ (\Omega\text{·m})^{-1}.\)

The measured value is about 1, because \(\text{Na}^+\) and \(\text{Cl}^-\) are slower than \(\text{H}^+\) and \(\text{OH}^-.\) (This last number is not in Purcell.) The order of magnitude is right.

**思路** 电导率大约和离子浓度成正比，所以可以用电导率来测浓度。\(\text{H}^+\) 和 \(\text{OH}^-\) 特别快，因为质子可以沿着氢键一个接一个地“传递”。

? The chance that a carrier collides in the next short time \(dt\) is \(dt/\tau,\) whatever happened before. Show that the average time since its last collision is \(\tau.\) | Purcell 4.23 · harder
: Let \(p(t)\) be the chance that there was no collision during the last time \(t.\) In each further \(dt\) it shrinks by the fraction \(dt/\tau,\) so \(dp/dt=-p/\tau\) and \(p=e^{-t/\tau}.\)

The chance that the last collision lies between \(t\) and \(t+dt\) in the past is \(e^{-t/\tau}\,dt/\tau.\) The average time is \[\int_0^\infty t\,e^{-t/\tau}\,\frac{dt}{\tau}=\tau\]

By the same argument the *next* collision is on average \(\tau\) away. So the flight you happened to hit lasts \(2\tau\) on average, although the average flight lasts only \(\tau.\) This is no contradiction. A moment picked at random falls into a long flight more often than into a short one.

**思路** 最后一段就是有名的“等车悖论”：随机去等车，平均等的时间比你想的长，因为你更容易碰上间隔长的那一段。推导里没有因子 1/2，原因就在这里。
