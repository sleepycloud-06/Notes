# Show what you found | one figure, one message

## The energy profile | the picture everybody reads first
Most studies of reactions have one central figure, the profile of free energies. It works if a chemist who does not calculate understands it in ten seconds.

<svg xmlns="http://www.w3.org/2000/svg" width="446" height="232" viewBox="0 0 446 232" role="img" aria-label="A clear energy profile: labelled axis, one zero, flat lines with numbers, two colors, one arrow for the difference that matters" font-size="13.5" fill="var(--ink)"><path d="M30 212L30 27.6" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><path d="M30 22L32.9 29L27.1 29Z" fill="var(--ink)"/><text x="38" y="18" fill="var(--muted)" font-size="13">Δ<tspan font-style="italic">G</tspan> (298 K, 1 mol/L), kcal/mol</text><path d="M52 156L100 156" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/><path d="M156 55.9L204 55.9" fill="none" stroke="var(--move)" stroke-width="3" stroke-linejoin="round"/><path d="M262 174.8L310 174.8" fill="none" stroke="var(--move)" stroke-width="3" stroke-linejoin="round"/><path d="M268 39.4L316 39.4" fill="none" stroke="var(--kaki)" stroke-width="3" stroke-linejoin="round"/><path d="M100 156L156 55.9" fill="none" stroke="var(--move)" stroke-width="1.2" stroke-dasharray="4 3" stroke-linejoin="round"/><path d="M204 55.9L262 174.8" fill="none" stroke="var(--move)" stroke-width="1.2" stroke-dasharray="4 3" stroke-linejoin="round"/><path d="M100 156L268 39.4" fill="none" stroke="var(--kaki)" stroke-width="1.2" stroke-dasharray="4 3" stroke-linejoin="round"/><path d="M316 39.4L352 137.2" fill="none" stroke="var(--kaki)" stroke-width="1.2" stroke-dasharray="4 3" stroke-linejoin="round"/><text x="76" y="174" text-anchor="middle" font-size="13">0.0</text><text x="76" y="191" text-anchor="middle" fill="var(--muted)" font-size="13">reactants</text><text x="180" y="46.9" text-anchor="middle" fill="var(--move)" font-size="13">21.3</text><text x="292" y="30.4" text-anchor="middle" fill="var(--kaki)" font-size="13">24.8</text><text x="286" y="192.8" text-anchor="middle" fill="var(--move)" font-size="13">−4.0</text><text x="286" y="209.8" text-anchor="middle" fill="var(--muted)" font-size="13">product</text><path d="M206 55.9L344 55.9" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="2 3" stroke-linejoin="round"/><path d="M336 51.1L336 44.2" fill="none" stroke="var(--arrow)" stroke-width="1.5" stroke-linejoin="round"/><path d="M336 39.4L338.5 45.4L333.5 45.4Z" fill="var(--arrow)"/><path d="M336 55.9L333.5 49.9L338.5 49.9Z" fill="var(--arrow)"/><text x="346" y="50.7" fill="var(--arrow)" font-size="13">3.5: path A wins</text></svg>

- **Write the kind of energy** on the axis: \(\Delta G\) (298 K, 1 mol/L) in kcal/mol.
- **One zero.** Say what it is: the separated reactants, or the resting catalyst.
- **Flat lines** for the states, thin lines between them. A smooth curve suggests knowledge about the way between the states that you do not have.
- **Numbers with one decimal place,** next to the lines.
- **Two colors at most** for two paths, and the difference that matters marked with an arrow.
- **Small structures** of the key transition states with the lengths of the reacting bonds.

### 讲解: 一张图只讲一件事
能量剖面图的规矩：纵轴写清楚是哪种能量（ΔG，298 K，1 mol/L）；零点是谁；状态画短横线，数字保留一位小数；最多两种颜色；把**支撑结论的那个差值**用箭头标出来。

让不做计算的同学看十秒，问他这张图说了什么。答不上来就重画。

## Pictures of molecules, orbitals and densities | honest settings
- **Isovalue.** An orbital has no edge. The surface in the picture depends on the chosen value (typically 0.03 to 0.05 for orbitals, 0.001 for the size of a molecule). State it, and use the same for all pictures.
- **Color scale.** For electrostatic potentials the scale must be the same in all pictures that are compared. A narrow scale makes any molecule look highly polar.
- **Orientation.** Show the same view of similar molecules.
- **Hide hydrogen atoms** that do not matter, never those that react.

## Talk to experimentalists | translate back
Your partners think in yields, colors and bands. Translate each result:

!copy
| You found | Say |
|---|---|
| \(\Delta\Delta G^\ddagger=1.5\) kcal/mol | “about 12 to 1 for this product, if nothing else happens” |
| \(\Delta G^\ddagger=28\) | “hours at 100 °C, nothing at room temperature” |
| a vibration that moves by −25 cm^-1 | “look for a band that shifts to lower wavenumbers when the ligand binds” |
| two mechanisms within 1 kcal/mol | “the calculation cannot decide, but this experiment could” |

The last line is the most valuable one. A calculation that suggests the deciding experiment is better than one that claims to have the answer.

### Worked example: From result to message
Results: path A 21.3, path B 24.8 kcal/mol with PBE0-D4; 22.0 and 24.1 with ωB97M-V. The labeling of a C–H position by deuterium should slow down path A only, by a factor of 5.

1. **Message:** path A is favored by 2 to 3.5 kcal/mol.
2. **Confidence:** two functionals agree on the direction. The difference is larger than the usual error of a comparison.
3. **Prediction:** a kinetic isotope effect near 5 if path A is right, near 1 for path B.
4. **One sentence for the group meeting:** “I believe that the C–H bond breaks in the slow step. If you measure the deuterated substrate and it is five times slower, we know.”

## Common confusions | why each one is tempting
- **“More data in the figure looks more convincing.”** It hides the message. Put the full table in the supporting information.
- **“I show the orbital because it is beautiful.”** Show it if it explains something. Otherwise leave it out.
- **“I should not mention the weak points.”** Name them first. Then the discussion is about chemistry and not about what you have hidden.

## [copy] In your notebook | drawings first, then the why
### A good profile
<svg xmlns="http://www.w3.org/2000/svg" width="446" height="232" viewBox="0 0 446 232" role="img" aria-label="A clear energy profile: labelled axis, one zero, flat lines with numbers, two colors, one arrow for the difference that matters" font-size="13.5" fill="var(--ink)"><path d="M30 212L30 27.6" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><path d="M30 22L32.9 29L27.1 29Z" fill="var(--ink)"/><text x="38" y="18" fill="var(--muted)" font-size="13">Δ<tspan font-style="italic">G</tspan> (298 K, 1 mol/L), kcal/mol</text><path d="M52 156L100 156" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/><path d="M156 55.9L204 55.9" fill="none" stroke="var(--move)" stroke-width="3" stroke-linejoin="round"/><path d="M262 174.8L310 174.8" fill="none" stroke="var(--move)" stroke-width="3" stroke-linejoin="round"/><path d="M268 39.4L316 39.4" fill="none" stroke="var(--kaki)" stroke-width="3" stroke-linejoin="round"/><path d="M100 156L156 55.9" fill="none" stroke="var(--move)" stroke-width="1.2" stroke-dasharray="4 3" stroke-linejoin="round"/><path d="M204 55.9L262 174.8" fill="none" stroke="var(--move)" stroke-width="1.2" stroke-dasharray="4 3" stroke-linejoin="round"/><path d="M100 156L268 39.4" fill="none" stroke="var(--kaki)" stroke-width="1.2" stroke-dasharray="4 3" stroke-linejoin="round"/><path d="M316 39.4L352 137.2" fill="none" stroke="var(--kaki)" stroke-width="1.2" stroke-dasharray="4 3" stroke-linejoin="round"/><text x="76" y="174" text-anchor="middle" font-size="13">0.0</text><text x="76" y="191" text-anchor="middle" fill="var(--muted)" font-size="13">reactants</text><text x="180" y="46.9" text-anchor="middle" fill="var(--move)" font-size="13">21.3</text><text x="292" y="30.4" text-anchor="middle" fill="var(--kaki)" font-size="13">24.8</text><text x="286" y="192.8" text-anchor="middle" fill="var(--move)" font-size="13">−4.0</text><text x="286" y="209.8" text-anchor="middle" fill="var(--muted)" font-size="13">product</text><path d="M206 55.9L344 55.9" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="2 3" stroke-linejoin="round"/><path d="M336 51.1L336 44.2" fill="none" stroke="var(--arrow)" stroke-width="1.5" stroke-linejoin="round"/><path d="M336 39.4L338.5 45.4L333.5 45.4Z" fill="var(--arrow)"/><path d="M336 55.9L333.5 49.9L338.5 49.9Z" fill="var(--arrow)"/><text x="346" y="50.7" fill="var(--arrow)" font-size="13">3.5: path A wins</text></svg>

axis :: which energy, temperature, standard state, zero
marks :: one decimal place, one arrow for the message
pictures :: same isovalue, same color scale, same view
### A good sentence
result + confidence + test :: “A by 2 to 3 kcal/mol, two methods agree, the isotope effect would prove it”

## [practice] Check yourself | try first, then open the answer
? What is wrong with a profile whose axis says “Energy” and whose zero is not explained?
: The reader cannot know whether the numbers are \(E\), \(H\) or \(G\), whether the entropy of joining molecules is contained, or whether a barrier is measured from the resting state. The central numbers of the paper are then not usable.
? Two electrostatic potential maps are shown side by side with scales of ±20 and ±50 kcal/mol. What is the effect?
: The first molecule looks much more polar than it is in comparison with the second. The two pictures cannot be compared.
? Translate for a synthetic chemist: \(\Delta G=+3.0\) kcal/mol for the formation of an intermediate at 25 °C.
: The equilibrium constant is \(e^{-3.0/0.5925}=0.006\). “Less than one percent is present at any time. You will not see it in the NMR spectrum, but it can still be on the way.”
