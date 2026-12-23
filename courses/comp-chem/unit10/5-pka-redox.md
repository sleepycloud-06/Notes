# Acids and electrode potentials | two thermodynamic cycles

## The direct way and its trap | an acid in water
The acid constant follows from the free energy of the dissociation HA -> {A-} + {H+} in water:

!copy \(\displaystyle\mathrm{p}K_a=\frac{\Delta G}{2.303\,RT}=\frac{\Delta G}{1.364}\ \) at 25 °C, in kcal/mol

The free energy of the proton cannot be calculated, since it has no electron. It is taken from experiments: −6.3 kcal/mol in the gas phase (from its entropy) and −265.9 for the solvation. Then you need the solvation energies of HA and of the ion {A-}. The first is known to 1 kcal/mol, the second only to 3 to 5, for small anions even worse. So the error of the p\(K_a\) is **3 to 4 units**. A result of this kind cannot tell acetic acid from phenol.

## The better way: exchange with a relative | the errors cancel
Let two similar acids compete for the proton, HA + {B-} -> {A-} + HB:

<svg xmlns="http://www.w3.org/2000/svg" width="446" height="150" viewBox="0 0 446 150" role="img" aria-label="Exchange of a proton between two similar acids: similar ions on both sides, so the errors of the solvent model cancel" font-size="13.5" fill="var(--ink)"><rect x="26" y="28" width="72" height="40" rx="6" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.4"/><text x="62" y="52.7" text-anchor="middle" font-size="15">HA</text><rect x="122" y="28" width="72" height="40" rx="6" fill="var(--surface)" stroke="var(--arrow)" stroke-width="1.4"/><text x="158" y="52.7" text-anchor="middle" font-size="15">B<tspan dy="-5.4" font-size="11.1">−</tspan></text><rect x="252" y="28" width="72" height="40" rx="6" fill="var(--surface)" stroke="var(--arrow)" stroke-width="1.4"/><text x="288" y="52.7" text-anchor="middle" font-size="15">A<tspan dy="-5.4" font-size="11.1">−</tspan></text><rect x="348" y="28" width="72" height="40" rx="6" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.4"/><text x="384" y="52.7" text-anchor="middle" font-size="15">HB</text><text x="110" y="53" text-anchor="middle" font-size="16">+</text><text x="336" y="53" text-anchor="middle" font-size="16">+</text><path d="M204 48L235.6 48" fill="none" stroke="var(--move)" stroke-width="1.8" stroke-linejoin="round"/><path d="M242 48L234 51.4L234 44.6Z" fill="var(--move)"/><path d="M158 74V96H288V74" fill="none" stroke="var(--arrow)" stroke-width="1.4" stroke-dasharray="4 4" stroke-linejoin="round"/><text x="223" y="114" text-anchor="middle" fill="var(--arrow)" font-size="13">similar ions: errors cancel</text><text x="223" y="138" text-anchor="middle" fill="var(--muted)" font-size="13">pK<tspan dy="3.1" font-size="9.6">a</tspan><tspan dy="-3.1"> of HB is known</tspan></text></svg>

!copy \(\displaystyle\mathrm{p}K_a(\mathrm{HA})=\mathrm{p}K_a(\mathrm{HB})+\frac{\Delta G}{1.364}\)

The proton has disappeared from the calculation, and there is one similar ion on each side. The errors of the solvent model cancel, and you reach 0.5 to 1 units. The reference acid HB must resemble HA: a carboxylic acid for a carboxylic acid, a phenol for a phenol.

### 讲解: 为什么要用“质子交换法”
直接算 HA → A⁻ + H⁺：阴离子的溶剂化能误差 3–5 kcal/mol，换成 pKa 就是 3–4 个单位，完全没用。

**质子交换**：HA + B⁻ → A⁻ + HB，用一个结构相似、pKa 已知的酸 HB 作参考。两边都有一个相似的阴离子，溶剂模型的误差大半抵消，精度提高到 0.5–1 个单位。

这是“让误差抵消”原则最漂亮的应用之一。

### Worked example: Chloroacetic acid
Acetic acid has a p\(K_a\) of 4.76. How much stronger is chloroacetic acid, {ClCH2COOH}? The energies of all four molecules were calculated with PBE0-D4/def2-TZVPD, in the gas phase and with SMD in water. Vibrations were left out, since they hardly change in such an exchange.

1. **In water** the exchange {ClCH2COOH} + {CH3COO-} -> {ClCH2COO-} + {CH3COOH} gives −2.89 kcal/mol.
2. **The result:** \(\mathrm{p}K_a=4.76-2.89/1.364=2.64\). The measured value is 2.87, which corresponds to −2.58 kcal/mol. The error is only 0.2 units.
3. **The sign:** a negative energy means that the proton prefers to sit on acetate. So chloroacetic acid gives it away more easily and is the stronger acid. The chlorine atom pulls electrons and stabilizes the anion.
4. **In the gas phase** the same exchange gives −10.8 kcal/mol. Water weakens the effect of the chlorine atom by a factor of almost four, because it stabilizes the more concentrated charge of acetate better (−70.5 against −64.7 kcal/mol for chloroacetate).
5. **What cancelled?** The measured value for the solvation of acetate is −77.6 kcal/mol, not −70.5. With the direct way this error of 7 kcal/mol alone would shift the p\(K_a\) by 5 units.

## Electrode potentials | the same with electrons
The potential of a reduction, Ox + \(n\,e^-\) -> Red, follows from its free energy in solution:

!copy \(\displaystyle E^\circ=-\frac{\Delta G}{nF}-E_{\mathrm{ref}}\)

The constant \(F=23.06\) kcal/(mol V) converts between the units. \(E_{\mathrm{ref}}\) is the absolute potential of the reference electrode. For the standard hydrogen electrode it is 4.28 V if you use −265.9 kcal/mol for the proton, and 4.44 V according to the recommendation of IUPAC. The difference of 0.16 V is a matter of convention, so state which one you used.

1 kcal/mol is 43 mV. A good calculation has an error of 0.1 to 0.2 V. Again a relative of known potential helps: calculate the difference to it, and the reference electrode disappears.

### Worked example: From an energy to a potential
The reduction of a quinone by one electron has \(\Delta G=-96.2\) kcal/mol in acetonitrile.

1. \(-\Delta G/F=96.2/23.06=4.17\) V on the absolute scale.
2. Against the standard hydrogen electrode: \(4.17-4.28=-0.11\) V.
3. A similar quinone with a measured potential of −0.51 V was calculated as −0.38 V with the same method. So the method is too positive by 0.13 V for this family, and the corrected value is −0.24 V.

## Common confusions | why each one is tempting
- **“The LUMO energy is the reduction potential.”** It often follows the trend within one family, since both depend on the same thing. But it is not the same quantity, and it depends on the functional (Unit 5).
- **“My calculated p\(K_a\) of 9 instead of 5 shows that the functional is bad.”** 4 units are 5.5 kcal/mol, the normal error of the solvation of an ion. Use the exchange.
- **“Protons and electrons always come one by one.”** Often they move together. Then neither step alone has the right energy, and you need the potential as a function of the pH.

## [copy] In your notebook | drawings first, then the why
### Exchange of a proton
<svg xmlns="http://www.w3.org/2000/svg" width="446" height="150" viewBox="0 0 446 150" role="img" aria-label="Exchange of a proton between two similar acids: similar ions on both sides, so the errors of the solvent model cancel" font-size="13.5" fill="var(--ink)"><rect x="26" y="28" width="72" height="40" rx="6" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.4"/><text x="62" y="52.7" text-anchor="middle" font-size="15">HA</text><rect x="122" y="28" width="72" height="40" rx="6" fill="var(--surface)" stroke="var(--arrow)" stroke-width="1.4"/><text x="158" y="52.7" text-anchor="middle" font-size="15">B<tspan dy="-5.4" font-size="11.1">−</tspan></text><rect x="252" y="28" width="72" height="40" rx="6" fill="var(--surface)" stroke="var(--arrow)" stroke-width="1.4"/><text x="288" y="52.7" text-anchor="middle" font-size="15">A<tspan dy="-5.4" font-size="11.1">−</tspan></text><rect x="348" y="28" width="72" height="40" rx="6" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.4"/><text x="384" y="52.7" text-anchor="middle" font-size="15">HB</text><text x="110" y="53" text-anchor="middle" font-size="16">+</text><text x="336" y="53" text-anchor="middle" font-size="16">+</text><path d="M204 48L235.6 48" fill="none" stroke="var(--move)" stroke-width="1.8" stroke-linejoin="round"/><path d="M242 48L234 51.4L234 44.6Z" fill="var(--move)"/><path d="M158 74V96H288V74" fill="none" stroke="var(--arrow)" stroke-width="1.4" stroke-dasharray="4 4" stroke-linejoin="round"/><text x="223" y="114" text-anchor="middle" fill="var(--arrow)" font-size="13">similar ions: errors cancel</text><text x="223" y="138" text-anchor="middle" fill="var(--muted)" font-size="13">pK<tspan dy="3.1" font-size="9.6">a</tspan><tspan dy="-3.1"> of HB is known</tspan></text></svg>

1 unit of p\(K_a\) :: 1.364 kcal/mol
direct :: error 3 to 4 units; exchange with a relative: 0.5 to 1
### Electrons
\(E^\circ\) :: \(-\Delta G/nF-4.28\) V (or 4.44, say which)
1 kcal/mol :: 43 mV
calibrate :: with a known compound of the same family

## [practice] Check yourself | try first, then open the answer
? For phenol against acetic acid (4.76) you calculate \(\Delta G_{\mathrm{exchange}}=+8.9\) kcal/mol. What p\(K_a\) do you get? The measured value is 10.0. Comment on the error.
: \(4.76+8.9/1.364=11.3\). The error is 1.3 units, larger than usual, because a phenolate spreads its charge into the ring and a carboxylate does not. Another phenol would be a better reference.
? Why is the solvation energy of the neutral acid less critical than that of its anion?
: It is about −5 to −10 kcal/mol, and its error is below 1. The anion has about −70, with an error of several kcal/mol.
? Convert: a potential changes by +0.25 V when a methyl group is replaced by {CF3}. How large is this in kcal/mol, and which form is stabilized?
: \(0.25\times23.06=5.8\) kcal/mol. A more positive potential means an easier reduction, so the reduced form (with the extra electron) is stabilized relative to the oxidized one. {CF3} pulls electrons.
