# Three ways to change a partner | Weller 23.2, 23.5 · A, D and I

## Who moves first? | Weller 23.2(a)
A ligand X leaves and Y takes its place. There are only three possible orders.

<svg xmlns="http://www.w3.org/2000/svg" width="440" height="292" viewBox="0 0 440 292" role="img" aria-label="Reaction profiles of the three mechanisms. Associative: an intermediate with one ligand more. Dissociative: an intermediate with one ligand less. Interchange: one step without an intermediate" font-size="13.5" fill="var(--ink)"><path d="M21 150H28C41.8 150 44.8 74 58.6 74C69.1 74 71.5 108 82 108C92.5 108 94.9 80 105.4 80C119.2 80 122.2 168 136 168H143" fill="none" stroke="var(--move)" stroke-width="2.3" stroke-linejoin="round"/><text x="82" y="212" text-anchor="middle" font-weight="700">associative, A</text><text x="82" y="126" text-anchor="middle" font-size="12.5" fill="var(--arrow)">ML<tspan dy="3.2" font-size="9.2">n</tspan><tspan dy="-3.2">XY</tspan></text><text x="82" y="232" text-anchor="middle" font-size="12" fill="var(--muted)">7 or 5 neighbors</text><path d="M167 150H174C198.3 150 203.7 66 228 66C252.3 66 257.7 168 282 168H289" fill="none" stroke="var(--move)" stroke-width="2.3" stroke-linejoin="round"/><text x="228" y="212" text-anchor="middle" font-weight="700">interchange, I</text><text x="228" y="56" text-anchor="middle" font-size="12.5" fill="var(--arrow)">[Y⋯M⋯X]<tspan dy="-4.5" font-size="9.2">‡</tspan></text><text x="228" y="232" text-anchor="middle" font-size="12" fill="var(--muted)">no intermediate</text><path d="M313 150H320C333.8 150 336.8 60 350.6 60C361.1 60 363.5 92 374 92C384.5 92 386.9 68 397.4 68C411.2 68 414.2 168 428 168H435" fill="none" stroke="var(--move)" stroke-width="2.3" stroke-linejoin="round"/><text x="374" y="212" text-anchor="middle" font-weight="700">dissociative, D</text><text x="374" y="110" text-anchor="middle" font-size="12.5" fill="var(--arrow)">ML<tspan dy="3.2" font-size="9.2">n</tspan></text><text x="374" y="232" text-anchor="middle" font-size="12" fill="var(--muted)">5 or 3 neighbors</text><text x="220" y="262" text-anchor="middle" font-size="12.5">Y comes first (A), at the same time (I), or after X has left (D)</text><text x="220" y="282" text-anchor="middle" font-size="12" fill="var(--muted)">left: ML<tspan dy="3.1" font-size="8.9">n</tspan><tspan dy="-3.1">X + Y, right: ML</tspan><tspan dy="3.1" font-size="8.9">n</tspan><tspan dy="-3.1">Y + X</tspan></text></svg>
!cap Energy along the reaction for the three mechanisms.

- **Associative (A):** Y comes first. For a moment the metal has one ligand *more*. This intermediate is a real, short-lived molecule, a valley in the profile. (Compare the attack on a carbonyl group in organic chemistry.)
- **Dissociative (D):** X leaves first. For a moment the metal has one ligand *less*. (Compare S_N1.)
- **Interchange (I):** Y comes while X leaves. There is no intermediate, only one transition state. (Compare S_N2.) One writes **I_a** if the new bond matters more for the rate, **I_d** if the breaking of the old bond matters more.

!copy **A or I_a:** the rate depends strongly on the **entering** ligand Y. · **D or I_d:** the rate depends on the **leaving** ligand X and hardly on Y.

### 讲解: 三种机理对应有机里的 S_N1 和 S_N2
D 机理像 S_N1：先断后接，有中间体（少一个配体）。I 机理像 S_N2：边进边出，没有中间体，只有一个过渡态。A 机理是先接后断，中间体多一个配体，这在碳上几乎没有，但在平面四方配合物里很常见。

判断靠实验：换不同的进入基团 Y，速率变化很大 → 缔合型（A、I_a）；换离去基团 X 影响大、换 Y 几乎不变 → 解离型（D、I_d）。

## What an experiment can tell | Weller 23.2(b), 23.6(e)
**The rate law.** For A it contains [Y]. For a pure D reaction with much Y it does not. But a rate law alone can mislead. In water nearly every substitution goes over the aqua complex, and water is always there in huge excess, so it does not show up.

**Changing X and Y.** This is the best test, as said above.

**Entropy and volume of activation.** If two particles come together in the transition state, disorder and volume decrease: ΔS^‡ and ΔV^‡ are **negative** for A and I_a. If a ligand is on its way out, both are **positive** for D and I_d. The volume is found by measuring the rate under high pressure.

### Worked example: Two reactions
1. **{[PtCl(dien)]+} + Y:** with Y = {Br-}, {I-} and thiourea the rate rises by a factor of more than 100. ΔV^‡ is about −17 cm^3/mol. The entering ligand matters, the volume shrinks: **associative**.
2. **{[Ni(OH2)6]^2+} + Y:** with {NH3}, {F-}, {SCN-} and pyridine the rate constants are nearly equal. ΔV^‡ for water exchange is +7 cm^3/mol. The entering ligand does not matter, the volume grows: **dissociative interchange, I_d**.

## The pair before the reaction | Weller 23.5(a), (b)
Before Y can enter, it must be next to the complex. The complex and Y form a loose pair, the **encounter complex**, in a fast equilibrium K_E. Then the exchange happens inside the pair with the constant k (**Eigen–Wilkins mechanism**).

!copy rate = k K_E [ML_6][Y] at low concentration of Y, so k_{obs} = k K_E

This explains why anions seem to react faster than neutral ligands with {[Ni(OH2)6]^2+}. Their K_E is larger, because opposite charges attract. After dividing by K_E, the k values are the same.

K_E is hard to measure, but it can be estimated from the size and the charges of the two partners (**Fuoss–Eigen equation**). Typical values for a 2+ ion are 0.15 L/mol with a neutral Y, 1 to 3 with an anion of charge −1, and only 0.02 with a cation of charge +1.

## Common confusions | why each one is tempting
- **“[Y] in the rate law proves an associative mechanism.”** With the encounter complex, I_d reactions contain [Y] too.
- **“An interchange has an intermediate.”** It has a transition state only.
- **“A is for d and D is for a.”** A: associative, coordination number goes up. D: dissociative, it goes down.

## [copy] In your notebook | drawings first, then the why
### Profiles (wide)
<svg xmlns="http://www.w3.org/2000/svg" width="410" height="272.1" viewBox="0 0 440 292" role="img" aria-label="Reaction profiles of the three mechanisms. Associative: an intermediate with one ligand more. Dissociative: an intermediate with one ligand less. Interchange: one step without an intermediate" font-size="13.5" fill="var(--ink)"><path d="M21 150H28C41.8 150 44.8 74 58.6 74C69.1 74 71.5 108 82 108C92.5 108 94.9 80 105.4 80C119.2 80 122.2 168 136 168H143" fill="none" stroke="var(--move)" stroke-width="2.3" stroke-linejoin="round"/><text x="82" y="212" text-anchor="middle" font-weight="700">associative, A</text><text x="82" y="126" text-anchor="middle" font-size="12.5" fill="var(--arrow)">ML<tspan dy="3.2" font-size="9.2">n</tspan><tspan dy="-3.2">XY</tspan></text><text x="82" y="232" text-anchor="middle" font-size="12" fill="var(--muted)">7 or 5 neighbors</text><path d="M167 150H174C198.3 150 203.7 66 228 66C252.3 66 257.7 168 282 168H289" fill="none" stroke="var(--move)" stroke-width="2.3" stroke-linejoin="round"/><text x="228" y="212" text-anchor="middle" font-weight="700">interchange, I</text><text x="228" y="56" text-anchor="middle" font-size="12.5" fill="var(--arrow)">[Y⋯M⋯X]<tspan dy="-4.5" font-size="9.2">‡</tspan></text><text x="228" y="232" text-anchor="middle" font-size="12" fill="var(--muted)">no intermediate</text><path d="M313 150H320C333.8 150 336.8 60 350.6 60C361.1 60 363.5 92 374 92C384.5 92 386.9 68 397.4 68C411.2 68 414.2 168 428 168H435" fill="none" stroke="var(--move)" stroke-width="2.3" stroke-linejoin="round"/><text x="374" y="212" text-anchor="middle" font-weight="700">dissociative, D</text><text x="374" y="110" text-anchor="middle" font-size="12.5" fill="var(--arrow)">ML<tspan dy="3.2" font-size="9.2">n</tspan></text><text x="374" y="232" text-anchor="middle" font-size="12" fill="var(--muted)">5 or 3 neighbors</text><text x="220" y="262" text-anchor="middle" font-size="12.5">Y comes first (A), at the same time (I), or after X has left (D)</text><text x="220" y="282" text-anchor="middle" font-size="12" fill="var(--muted)">left: ML<tspan dy="3.1" font-size="8.9">n</tspan><tspan dy="-3.1">X + Y, right: ML</tspan><tspan dy="3.1" font-size="8.9">n</tspan><tspan dy="-3.1">Y + X</tspan></text></svg>

A :: Y in first; negative ΔS^‡ and ΔV^‡; Y matters
D :: X out first; positive ΔS^‡ and ΔV^‡; X matters
I :: one step, no intermediate

## [practice] Check yourself | try first, then open the answer
? Assign A/I_a or D/I_d: (a) ΔS^‡ = −100 J/(K mol); (b) the rate is the same for ten different entering ligands; (c) bulky ligands on the metal make the reaction faster; (d) bulky ligands make it slower. | signs
: (a) **A or I_a**. (b) **D or I_d**. (c) **D**: crowding helps X to leave. (d) **A**: crowding keeps Y away.

? Draw in words the profile of a dissociative reaction in which breaking the M–X bond is the slow step. Where is the intermediate? | profile
: First a **high** hill (M–X breaks), then a valley (the intermediate {ML_n}), then a **lower** hill (Y binds), then the product. The intermediate lies between the two hills.

? For {[Ni(OH2)6]^2+} the constant k_{obs} is 1 × 10^5 with acetate (K_E = 3) and 5 × 10^3 L mol^{−1} s^{−1} with ammonia (K_E = 0.15). Calculate k for both. Water exchange has k = 3.2 × 10^4 s^{−1}. | Eigen–Wilkins
: Acetate: 10^5/3 = **3.3 × 10^4 s^{−1}**. Ammonia: 5 × 10^3/0.15 = **3.3 × 10^4 s^{−1}**. Both are equal, and equal to the water exchange. The rate is set by the leaving water molecule: I_d.

? Why is a real A mechanism rare for octahedral 3d complexes with many d electrons, but common for square-planar ones? | room
: An octahedron has six ligands and filled or half-filled d orbitals in the gaps: **no room** for a seventh. The square has two open sides and an empty p_z orbital that can take a pair.
