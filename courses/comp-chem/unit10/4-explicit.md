# When the solvent takes part | explicit molecules

## Three cases in which a continuum fails | be alert
A continuum is an average. It fails when a single solvent molecule does something special.

1. **Strong hydrogen bonds to small ions.** {OH-}, {F-}, {H3O+} and metal ions hold their first water molecules like weak chemical bonds.
2. **The solvent is a reactant.** Hydrolysis, acid–base reactions, and all steps in which a proton moves.
3. **The solvent bridges.** A water or alcohol molecule passes a proton from one atom to another and turns a strained ring of four atoms into a comfortable one of six.

<svg xmlns="http://www.w3.org/2000/svg" width="446" height="196" viewBox="0 0 446 196" role="img" aria-label="Proton transfer without and with a water molecule: a strained ring of four atoms becomes a ring of six" font-size="13.5" fill="var(--ink)"><path d="M74.3 58.3L133.7 58.3" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/><path d="M133.7 58.3L133.7 117.7" fill="none" stroke="var(--arrow)" stroke-width="1.8" stroke-dasharray="4 4" stroke-linejoin="round"/><path d="M133.7 117.7L74.3 117.7" fill="none" stroke="var(--arrow)" stroke-width="1.8" stroke-dasharray="4 4" stroke-linejoin="round"/><path d="M74.3 117.7L74.3 58.3" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/><circle cx="74.3" cy="58.3" r="11" fill="var(--surface)"/><text x="74.3" y="63.3" text-anchor="middle" font-size="14">C</text><circle cx="133.7" cy="58.3" r="11" fill="var(--surface)"/><text x="133.7" y="63.3" text-anchor="middle" font-size="14">O</text><circle cx="133.7" cy="117.7" r="11" fill="var(--surface)"/><text x="133.7" y="122.7" text-anchor="middle" font-size="14" font-weight="700">H</text><circle cx="74.3" cy="117.7" r="11" fill="var(--surface)"/><text x="74.3" y="122.7" text-anchor="middle" font-size="14">N</text><path d="M275.5 60.5L322.6 34" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/><path d="M322.6 34L369 61.5" fill="none" stroke="var(--arrow)" stroke-width="1.8" stroke-dasharray="4 4" stroke-linejoin="round"/><path d="M369 61.5L368.5 115.5" fill="none" stroke="var(--arrow)" stroke-width="1.8" stroke-dasharray="4 4" stroke-linejoin="round"/><path d="M368.5 115.5L321.4 142" fill="none" stroke="var(--arrow)" stroke-width="1.8" stroke-dasharray="4 4" stroke-linejoin="round"/><path d="M321.4 142L275 114.5" fill="none" stroke="var(--arrow)" stroke-width="1.8" stroke-dasharray="4 4" stroke-linejoin="round"/><path d="M275 114.5L275.5 60.5" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/><circle cx="275.5" cy="60.5" r="11" fill="var(--surface)"/><text x="275.5" y="65.5" text-anchor="middle" font-size="14">C</text><circle cx="322.6" cy="34" r="11" fill="var(--surface)"/><text x="322.6" y="39" text-anchor="middle" font-size="14">O</text><circle cx="369" cy="61.5" r="11" fill="var(--surface)"/><text x="369" y="66.5" text-anchor="middle" font-size="14" font-weight="700">H</text><circle cx="368.5" cy="115.5" r="11" fill="var(--surface)"/><text x="368.5" y="120.5" text-anchor="middle" font-size="14">O</text><circle cx="321.4" cy="142" r="11" fill="var(--surface)"/><text x="321.4" y="147" text-anchor="middle" font-size="14" font-weight="700">H</text><circle cx="275" cy="114.5" r="11" fill="var(--surface)"/><text x="275" y="119.5" text-anchor="middle" font-size="14">N</text><text x="104" y="164" text-anchor="middle" font-size="13">alone: ring of 4</text><text x="104" y="183" text-anchor="middle" fill="var(--muted)" font-size="13">strained, high barrier</text><text x="322" y="164" text-anchor="middle" font-size="13">with one water: ring of 6</text><text x="322" y="183" text-anchor="middle" fill="var(--muted)" font-size="13">comfortable, low barrier</text><path d="M212 20L212 186" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 4" stroke-linejoin="round"/></svg>

In these cases put one or a few real molecules into the model, and surround the whole with the continuum. This is called the **cluster–continuum** approach.

### 讲解: 什么时候必须放真实的溶剂分子
连续介质只是平均效果。当某个溶剂分子“亲自下场”时就不够了：
1. 小而带电的离子（OH⁻、F⁻、{H3O+}、金属离子）紧紧抓住第一层水；
2. 溶剂是反应物（水解、质子转移）；
3. 溶剂当“桥”，帮质子接力，把四元环过渡态变成六元环，势垒可以降 15–20 kcal/mol。

做法：放 1–3 个真实分子，外面再包一层连续介质。

## How many? | as few as possible
Each molecule that you add brings many possible positions, and the number of conformers explodes. With five water molecules the search becomes a project of its own. So follow the chain of models:

- Add one molecule at the place where chemistry says that it matters. Does the barrier change by more than 2 kcal/mol? Then it stays.
- Add a second one. If nothing changes, stop.
- If the result keeps changing with every molecule, the cluster approach is the wrong tool. Then you need a simulation with many solvent molecules (Unit 15).

## The price in free energy | do not forget what the solvent molecule loses
A water molecule that joins your complex loses its freedom. The calculation knows this and charges about 10 kcal/mol for it (at 1 atm). But in liquid water it was not free either. The correction is the standard state of the solvent: water in water has a concentration of 55.5 mol/L, not 1.

!copy \(\displaystyle\Delta G^{*\to\mathrm{liquid}}=RT\ln55.5=2.4\ \mathrm{kcal/mol}\ \) for each water molecule that is taken from the liquid

### Worked example: Is the water-assisted path better?
A proton transfer has a barrier of 34.0 kcal/mol by itself. With one water molecule as a bridge, the transition state lies at 17.5 kcal/mol in **energy** (\(\Delta E\)) relative to the reactant and one free water.

1. **Thermal corrections** from the vibrations: +9.0 at 1 atm, because two molecules join. So \(\Delta G^\ddagger=26.5\) at 1 atm.
2. **From 1 atm to 1 mol/L:** two molecules become one, −1.9. Now 24.6.
3. **Water is the solvent,** 55.5 mol/L and not 1: −2.4. Now 22.2.
4. **Compare:** 22.2 with the bridge and 34.0 without. The bridge wins by 12 kcal/mol, a factor of \(10^9\).

If you had compared \(\Delta E\) values, you would have found a difference of 16.5. If you had forgotten the last two steps, 7.5.

## Common confusions | why each one is tempting
- **“More explicit molecules are always better.”** Three badly placed molecules are worse than none. Each one must be in its best position, in all species of the reaction.
- **“I add the water molecule only to the transition state.”** The reactant must also be calculated with it, or with a separate water molecule and the right standard state. Otherwise the two sides do not have the same atoms.
- **“With explicit molecules I do not need the continuum.”** The first shell is only a small part of the solvation of an ion.

## [copy] In your notebook | drawings first, then the why
### The relay
<svg xmlns="http://www.w3.org/2000/svg" width="446" height="196" viewBox="0 0 446 196" role="img" aria-label="Proton transfer without and with a water molecule: a strained ring of four atoms becomes a ring of six" font-size="13.5" fill="var(--ink)"><path d="M74.3 58.3L133.7 58.3" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/><path d="M133.7 58.3L133.7 117.7" fill="none" stroke="var(--arrow)" stroke-width="1.8" stroke-dasharray="4 4" stroke-linejoin="round"/><path d="M133.7 117.7L74.3 117.7" fill="none" stroke="var(--arrow)" stroke-width="1.8" stroke-dasharray="4 4" stroke-linejoin="round"/><path d="M74.3 117.7L74.3 58.3" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/><circle cx="74.3" cy="58.3" r="11" fill="var(--surface)"/><text x="74.3" y="63.3" text-anchor="middle" font-size="14">C</text><circle cx="133.7" cy="58.3" r="11" fill="var(--surface)"/><text x="133.7" y="63.3" text-anchor="middle" font-size="14">O</text><circle cx="133.7" cy="117.7" r="11" fill="var(--surface)"/><text x="133.7" y="122.7" text-anchor="middle" font-size="14" font-weight="700">H</text><circle cx="74.3" cy="117.7" r="11" fill="var(--surface)"/><text x="74.3" y="122.7" text-anchor="middle" font-size="14">N</text><path d="M275.5 60.5L322.6 34" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/><path d="M322.6 34L369 61.5" fill="none" stroke="var(--arrow)" stroke-width="1.8" stroke-dasharray="4 4" stroke-linejoin="round"/><path d="M369 61.5L368.5 115.5" fill="none" stroke="var(--arrow)" stroke-width="1.8" stroke-dasharray="4 4" stroke-linejoin="round"/><path d="M368.5 115.5L321.4 142" fill="none" stroke="var(--arrow)" stroke-width="1.8" stroke-dasharray="4 4" stroke-linejoin="round"/><path d="M321.4 142L275 114.5" fill="none" stroke="var(--arrow)" stroke-width="1.8" stroke-dasharray="4 4" stroke-linejoin="round"/><path d="M275 114.5L275.5 60.5" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/><circle cx="275.5" cy="60.5" r="11" fill="var(--surface)"/><text x="275.5" y="65.5" text-anchor="middle" font-size="14">C</text><circle cx="322.6" cy="34" r="11" fill="var(--surface)"/><text x="322.6" y="39" text-anchor="middle" font-size="14">O</text><circle cx="369" cy="61.5" r="11" fill="var(--surface)"/><text x="369" y="66.5" text-anchor="middle" font-size="14" font-weight="700">H</text><circle cx="368.5" cy="115.5" r="11" fill="var(--surface)"/><text x="368.5" y="120.5" text-anchor="middle" font-size="14">O</text><circle cx="321.4" cy="142" r="11" fill="var(--surface)"/><text x="321.4" y="147" text-anchor="middle" font-size="14" font-weight="700">H</text><circle cx="275" cy="114.5" r="11" fill="var(--surface)"/><text x="275" y="119.5" text-anchor="middle" font-size="14">N</text><text x="104" y="164" text-anchor="middle" font-size="13">alone: ring of 4</text><text x="104" y="183" text-anchor="middle" fill="var(--muted)" font-size="13">strained, high barrier</text><text x="322" y="164" text-anchor="middle" font-size="13">with one water: ring of 6</text><text x="322" y="183" text-anchor="middle" fill="var(--muted)" font-size="13">comfortable, low barrier</text><path d="M212 20L212 186" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 4" stroke-linejoin="round"/></svg>

explicit :: small ions, solvent as a reactant, proton relays
how many :: add one, look, stop when nothing changes
price :: \(G\) of the complex, then −1.9 (1 mol/L), then −2.4 (liquid water)

## [practice] Check yourself | try first, then open the answer
? Which of these need explicit solvent molecules? (a) A Diels–Alder reaction in toluene; (b) hydrolysis of an ester in basic water; (c) the acidity of phenol; (d) the UV spectrum of a nonpolar dye in hexane.
: (b) certainly: {OH-} is a small ion, and water takes part. (c) perhaps: compare with a similar acid so that the error cancels (section 5). (a) and (d) not.
? Your barrier is 25 kcal/mol without a water molecule, 21 with one, 20.5 with two and 20.7 with three. What do you report?
: About 21 kcal/mol with one explicit water molecule. The second and third change nothing within the uncertainty.
? Why is the correction for the liquid 2.4 kcal/mol for water, but only 1.3 for toluene? (9.4 mol/L)
: \(RT\ln9.4=1.33\) kcal/mol. Toluene molecules are larger, so fewer of them fit into one liter.
