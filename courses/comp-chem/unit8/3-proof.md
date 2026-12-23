# Prove it | three tests for a transition state

## First test: exactly one imaginary vibration | a pass, not a slope and not a summit
Calculate the vibrations at the structure that the search has found. A transition state has exactly one imaginary vibration ([Unit 7](https://sleepycloud-06.github.io/Notes/courses/comp-chem/unit7-structures-energies.html#s2)). None means that you have a minimum. Two or more mean that you stand on a higher point, and a lower pass exists nearby.

For the reaction {Cl-} + {CH3Cl} the lab finds these values, in cm^-1:

!copy
| Structure | Vibrations (cm^-1) |
|---|---|
| complex | 74, 75, 120, 644, 976, 983, 1310, … (all real) |
| transition state | **414i**, 209, 209, 231, 943, 943, 1041, … |

The complex is a minimum. The transition state has one imaginary vibration, 414i. The first test is passed.

## Second test: the right motion | look at the film
The imaginary vibration must move the atoms along your reaction. Open it in a viewer such as Avogadro, and watch. In the example the program prints the motion of the three heavy atoms along the axis:

carbon −0.267, both chlorine atoms +0.045. The carbon atom moves from one chlorine atom toward the other, and the heavy chlorine atoms move a little in the opposite direction. The three hydrogen atoms fold over like an umbrella in the wind. This is the S_N2 reaction. The second test is passed.

<svg xmlns="http://www.w3.org/2000/svg" width="446" height="168" viewBox="0 0 446 168" role="img" aria-label="Imaginary vibration of the SN2 transition state: carbon moves toward one chlorine atom and away from the other, the hydrogen atoms follow" font-size="13.5" fill="var(--ink)"><path d="M83 72L199 72" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-dasharray="5 4" stroke-linejoin="round"/><path d="M247 72L363 72" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-dasharray="5 4" stroke-linejoin="round"/><circle cx="66" cy="72" r="19" fill="var(--move)" stroke="var(--surface)" stroke-width="1.5"/><circle cx="380" cy="72" r="19" fill="var(--move)" stroke="var(--surface)" stroke-width="1.5"/><text x="66" y="77" text-anchor="middle" fill="var(--surface)" font-size="14" font-weight="700">Cl</text><text x="380" y="77" text-anchor="middle" fill="var(--surface)" font-size="14" font-weight="700">Cl</text><path d="M223 72L223 22" fill="none" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round"/><circle cx="223" cy="22" r="8" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.2"/><path d="M234 22L248.2 22" fill="none" stroke="var(--arrow)" stroke-width="1.7" stroke-linejoin="round"/><path d="M253 22L247 24.5L247 19.5Z" fill="var(--arrow)"/><path d="M223 72L209 112" fill="none" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round"/><circle cx="209" cy="112" r="8" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.2"/><path d="M220 112L234.2 112" fill="none" stroke="var(--arrow)" stroke-width="1.7" stroke-linejoin="round"/><path d="M239 112L233 114.5L233 109.5Z" fill="var(--arrow)"/><path d="M223 72L237 118" fill="none" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round"/><circle cx="237" cy="118" r="8" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.2"/><path d="M248 118L262.2 118" fill="none" stroke="var(--arrow)" stroke-width="1.7" stroke-linejoin="round"/><path d="M267 118L261 120.5L261 115.5Z" fill="var(--arrow)"/><circle cx="223" cy="72" r="14" fill="var(--kaki)" stroke="var(--surface)" stroke-width="1.5"/><text x="223" y="77" text-anchor="middle" fill="var(--surface)" font-weight="700">C</text><path d="M240 58L276.8 58" fill="none" stroke="var(--arrow)" stroke-width="2.4" stroke-linejoin="round"/><path d="M284 58L275 61.8L275 54.2Z" fill="var(--arrow)"/><path d="M46 46L38.8 46" fill="none" stroke="var(--arrow)" stroke-width="1.6" stroke-linejoin="round"/><path d="M34 46L40 43.5L40 48.5Z" fill="var(--arrow)"/><path d="M360 46L352.8 46" fill="none" stroke="var(--arrow)" stroke-width="1.6" stroke-linejoin="round"/><path d="M348 46L354 43.5L354 48.5Z" fill="var(--arrow)"/><text x="141" y="63" text-anchor="middle" fill="var(--muted)" font-size="13">2.303 Å</text><text x="318" y="94" text-anchor="middle" fill="var(--muted)" font-size="13">2.303 Å</text><text x="223" y="156" text-anchor="middle" font-size="13.2">the only imaginary vibration: 414i cm<tspan dy="-4.8" font-size="9.8">−1</tspan></text></svg>

This test excludes a common mistake. A methyl group that turns also gives a transition state with one imaginary vibration, usually below 200i. It has nothing to do with your reaction.

!copy
| Imaginary value | Typical motion |
|---|---|
| 20i to 200i | a group turns, two molecules slide past each other |
| 200i to 700i | heavy atoms move: C–C, C–O, C–X bonds |
| 1000i to 2000i | a hydrogen atom moves |

### 讲解: 三重验证
1. **虚频恰好一个**；
2. **振动方向正确**：把虚频做成动画，看是不是你要的那根键在断、那根键在形成。甲基转动也会给出一个虚频（一般 < 200i），那不是你的反应；
3. **IRC**：从过渡态往两边滑下去，确认真的连着你的反应物和产物。

三个都通过，才能说“找到了这个反应的过渡态”。

## Third test: walk down on both sides | the IRC
Start at the pass and take the steepest way down, first to one side, then to the other. This path is called the **intrinsic reaction coordinate**, IRC. The two valleys at its ends must be your reactant and your product.

<pre>! r2SCAN-3c IRC
* xyzfile 0 1 ts.xyz</pre>

Very often one of the ends is a surprise: another conformer, an intermediate that you did not expect, or a different reaction altogether. This is the most instructive calculation of the whole study. The end of an IRC is not exactly at the bottom, so optimize both ends afterwards.

A cheap version is often enough. Push the atoms a little along the imaginary motion, once in each direction, and start a normal optimization from both structures.

### Worked example: Did I find the right one?
A student looks for the transition state of an ester hydrolysis by {OH-}. The search converges, with one imaginary vibration of 145i.

1. **First test:** passed, one imaginary vibration.
2. **Size:** 145i is low for a reaction in which a C–O bond forms (typical 200i to 500i).
3. **Second test:** the film shows that the methoxy group turns around its C–O bond. The oxygen atom of {OH-} does not move.
4. **Conclusion:** this is the transition state between two conformers. Start again, with the distance C···OH closer to 2.0 Å and frozen for the first optimization.

## Common confusions | why each one is tempting
- **“The energy is higher than that of the reactant and the product, so it must be the transition state.”** Every point on a slope is higher than the valley.
- **“The IRC is optional.”** For the hundredth reaction of the same kind perhaps. For the first one of a kind never.
- **“The motion in the film looks unsymmetric, so something is wrong.”** Transition states are usually not in the middle. In an exothermic reaction the pass lies close to the reactants (Hammond's rule).

## [copy] In your notebook | drawings first, then the why
### The motion
<svg xmlns="http://www.w3.org/2000/svg" width="446" height="168" viewBox="0 0 446 168" role="img" aria-label="Imaginary vibration of the SN2 transition state: carbon moves toward one chlorine atom and away from the other, the hydrogen atoms follow" font-size="13.5" fill="var(--ink)"><path d="M83 72L199 72" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-dasharray="5 4" stroke-linejoin="round"/><path d="M247 72L363 72" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-dasharray="5 4" stroke-linejoin="round"/><circle cx="66" cy="72" r="19" fill="var(--move)" stroke="var(--surface)" stroke-width="1.5"/><circle cx="380" cy="72" r="19" fill="var(--move)" stroke="var(--surface)" stroke-width="1.5"/><text x="66" y="77" text-anchor="middle" fill="var(--surface)" font-size="14" font-weight="700">Cl</text><text x="380" y="77" text-anchor="middle" fill="var(--surface)" font-size="14" font-weight="700">Cl</text><path d="M223 72L223 22" fill="none" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round"/><circle cx="223" cy="22" r="8" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.2"/><path d="M234 22L248.2 22" fill="none" stroke="var(--arrow)" stroke-width="1.7" stroke-linejoin="round"/><path d="M253 22L247 24.5L247 19.5Z" fill="var(--arrow)"/><path d="M223 72L209 112" fill="none" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round"/><circle cx="209" cy="112" r="8" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.2"/><path d="M220 112L234.2 112" fill="none" stroke="var(--arrow)" stroke-width="1.7" stroke-linejoin="round"/><path d="M239 112L233 114.5L233 109.5Z" fill="var(--arrow)"/><path d="M223 72L237 118" fill="none" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round"/><circle cx="237" cy="118" r="8" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.2"/><path d="M248 118L262.2 118" fill="none" stroke="var(--arrow)" stroke-width="1.7" stroke-linejoin="round"/><path d="M267 118L261 120.5L261 115.5Z" fill="var(--arrow)"/><circle cx="223" cy="72" r="14" fill="var(--kaki)" stroke="var(--surface)" stroke-width="1.5"/><text x="223" y="77" text-anchor="middle" fill="var(--surface)" font-weight="700">C</text><path d="M240 58L276.8 58" fill="none" stroke="var(--arrow)" stroke-width="2.4" stroke-linejoin="round"/><path d="M284 58L275 61.8L275 54.2Z" fill="var(--arrow)"/><path d="M46 46L38.8 46" fill="none" stroke="var(--arrow)" stroke-width="1.6" stroke-linejoin="round"/><path d="M34 46L40 43.5L40 48.5Z" fill="var(--arrow)"/><path d="M360 46L352.8 46" fill="none" stroke="var(--arrow)" stroke-width="1.6" stroke-linejoin="round"/><path d="M348 46L354 43.5L354 48.5Z" fill="var(--arrow)"/><text x="141" y="63" text-anchor="middle" fill="var(--muted)" font-size="13">2.303 Å</text><text x="318" y="94" text-anchor="middle" fill="var(--muted)" font-size="13">2.303 Å</text><text x="223" y="156" text-anchor="middle" font-size="13.2">the only imaginary vibration: 414i cm<tspan dy="-4.8" font-size="9.8">−1</tspan></text></svg>

test 1 :: exactly one imaginary vibration
test 2 :: it moves the right atoms
test 3 :: IRC down to both sides, then optimize the ends
size :: 200i to 700i heavy atoms, 1000i to 2000i hydrogen

## [practice] Check yourself | try first, then open the answer
? A structure has imaginary vibrations of 412i and 35i. The first belongs to the reaction. What do you do about the second?
: It is a small additional motion, often a methyl group or a solvent molecule. Push the structure along this motion, and search again with a finer grid and tighter limits. If it stays below about 30i after this, it may be noise, but say so in the report.
? The IRC leads on both sides to the same molecule. What have you found?
: A reaction that turns the molecule into itself, for example a conformational change or an exchange of two equal atoms. It is a real transition state, but not of the reaction that you want.
? Why should the vibrations be calculated with the same method as the search?
: Only for this method is the structure a flat point. With another method there are remaining forces, and the vibrations are not valid.
