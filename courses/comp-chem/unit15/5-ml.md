# Machine-learned potentials | quantum chemistry at the speed of a force field?

## Learn the surface from examples | the idea
A force field has a simple formula, so it is fast and not accurate. DFT is accurate and slow. In between there is a third way: calculate the energies and forces of many structures with DFT, and let a flexible function learn the connection between structure and energy. A **machine-learned potential** has no springs and no fixed charges. It contains thousands to millions of parameters, and it looks at each atom together with its neighbors up to some distance.

<svg xmlns="http://www.w3.org/2000/svg" width="446" height="176" viewBox="0 0 446 176" role="img" aria-label="Learning a potential: structures are calculated with DFT, energies and forces train a model, and the model runs the simulation; new structures go back to DFT" font-size="13.5" fill="var(--ink)"><rect x="14" y="33" width="116" height="58" rx="6" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.4"/><text x="72" y="58.7" text-anchor="middle">some 1000</text><text x="72" y="74.7" text-anchor="middle">structures</text><rect x="165" y="33" width="116" height="58" rx="6" fill="var(--surface)" stroke="var(--move)" stroke-width="1.4"/><text x="223" y="58.7" text-anchor="middle">DFT:</text><text x="223" y="74.7" text-anchor="middle">energies, forces</text><rect x="316" y="33" width="116" height="58" rx="6" fill="var(--surface)" stroke="var(--arrow)" stroke-width="1.4"/><text x="374" y="58.7" text-anchor="middle">model learns</text><text x="374" y="74.7" text-anchor="middle">the surface</text><path d="M132 62L157.4 62" fill="none" stroke="var(--ink)" stroke-width="1.5" stroke-linejoin="round"/><path d="M163 62L156 64.9L156 59.1Z" fill="var(--ink)"/><path d="M283 62L308.4 62" fill="none" stroke="var(--ink)" stroke-width="1.5" stroke-linejoin="round"/><path d="M314 62L307 64.9L307 59.1Z" fill="var(--ink)"/><path d="M374 92V124H72V98" fill="none" stroke="var(--kaki)" stroke-width="1.6" stroke-linejoin="round"/><path d="M72 104L72 98.6" fill="none" stroke="var(--kaki)" stroke-width="1.6" stroke-linejoin="round"/><path d="M72 93L74.9 100L69.1 100Z" fill="var(--kaki)"/><text x="223" y="118" text-anchor="middle" fill="var(--kaki)" font-size="13">simulate, collect new structures</text><text x="223" y="156" text-anchor="middle" fill="var(--muted)" font-size="13">never better than its teacher, but thousands of times faster</text><text x="223" y="18" text-anchor="middle" font-size="13.2">train once, then run millions of steps</text></svg>

Three ideas make it work:

1. **Local contributions.** The total energy is a sum of one contribution for each atom, which depends on its surroundings. So a model that was trained on small systems can be used for large ones.
2. **Symmetry is built in.** Turning the molecule, or exchanging two equal atoms, must not change the energy. Modern models such as MACE or NequIP contain this law in their structure, and they need far fewer examples.
3. **Forces.** Each DFT calculation gives one energy but \(3N\) forces. Learning from both makes every calculation count.

### 讲解: 让函数去“背”DFT
机器学习势：先用 DFT 算一批结构的能量和力，再训练一个灵活的函数去拟合“结构 → 能量”。

关键：能量按原子**局部环境**分摊，所以小体系训练、大体系使用；把旋转、交换对称性写进模型（MACE、NequIP）；每个 DFT 计算不但给 1 个能量，还给 3N 个力，信息量很大。

速度介于力场和 DFT 之间，精度接近它学的那个 DFT，**但不会比老师更好**。

## Big models for everybody | since 2023
At first, each group trained a small model for its own substance. Since 2023 there are models for nearly the whole periodic table, trained on millions of calculations that others have made. In May 2025 Meta and partners published **OMol25**, more than 100 million DFT calculations of molecules at the level ωB97M-V/def2-TZVPD, a good level even for a single study. Models trained on it give the energy of a molecule in a fraction of a second.

You can use such a model like any other calculator in ASE:

<pre>from mace.calculators import mace_mp        # a model for materials; mace_off is one for organic molecules
atoms.calc = mace_mp(model="medium")
print(atoms.get_potential_energy(), atoms.get_forces())</pre>

## Where they break | the teacher and the edge of the map
- **The teacher's errors are learned, too.** A model trained on PBE has the self-interaction error of PBE.
- **Outside the training data the model invents.** It gives a number for a structure that it has never seen anything similar to, without a warning. Transition states, unusual oxidation states and charged species are typical gaps.
- **Long-range forces.** A model that sees only 5 or 6 Å does not know about charges further away, unless they were added.
- **Charge and spin.** Many models do not know how many electrons the molecule has. Ask before you use one for ions or radicals.

!copy Use a learned potential like a cheap method: check it against DFT for a few structures of your own system, above all at the points that decide the answer.

### Worked example: Is the general model good enough for my reaction?
You want to use a pretrained model to search for conformers and transition states of an organic reaction.

1. Take 20 structures from your system: conformers, a few distorted ones, the approximate transition state.
2. Calculate each with DFT and with the model, and plot the relative energies against each other.
3. Suppose that the conformers agree within 0.5 kcal/mol, but the transition state is off by 6. Then use the model for the conformers and DFT for the transition state.
4. If you need thousands of structures near the transition state, calculate a few hundred with DFT and train the model further on them (**fine-tuning**). Then test again with structures that it has not seen.

## Common confusions | why each one is tempting
- **“AI has replaced DFT.”** It repeats DFT quickly. New chemistry, spectra, charged states and the training data themselves still need the original.
- **“The average error of the model is 1 kcal/mol, so my barrier is right to 1.”** The average is over structures similar to the training set. Your transition state may be a stranger there.
- **“The simulation was stable for a nanosecond, so the model is right.”** Stable and right are different things. Compare measurable quantities.

## [copy] In your notebook | drawings first, then the why
### Learning a surface
<svg xmlns="http://www.w3.org/2000/svg" width="446" height="176" viewBox="0 0 446 176" role="img" aria-label="Learning a potential: structures are calculated with DFT, energies and forces train a model, and the model runs the simulation; new structures go back to DFT" font-size="13.5" fill="var(--ink)"><rect x="14" y="33" width="116" height="58" rx="6" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.4"/><text x="72" y="58.7" text-anchor="middle">some 1000</text><text x="72" y="74.7" text-anchor="middle">structures</text><rect x="165" y="33" width="116" height="58" rx="6" fill="var(--surface)" stroke="var(--move)" stroke-width="1.4"/><text x="223" y="58.7" text-anchor="middle">DFT:</text><text x="223" y="74.7" text-anchor="middle">energies, forces</text><rect x="316" y="33" width="116" height="58" rx="6" fill="var(--surface)" stroke="var(--arrow)" stroke-width="1.4"/><text x="374" y="58.7" text-anchor="middle">model learns</text><text x="374" y="74.7" text-anchor="middle">the surface</text><path d="M132 62L157.4 62" fill="none" stroke="var(--ink)" stroke-width="1.5" stroke-linejoin="round"/><path d="M163 62L156 64.9L156 59.1Z" fill="var(--ink)"/><path d="M283 62L308.4 62" fill="none" stroke="var(--ink)" stroke-width="1.5" stroke-linejoin="round"/><path d="M314 62L307 64.9L307 59.1Z" fill="var(--ink)"/><path d="M374 92V124H72V98" fill="none" stroke="var(--kaki)" stroke-width="1.6" stroke-linejoin="round"/><path d="M72 104L72 98.6" fill="none" stroke="var(--kaki)" stroke-width="1.6" stroke-linejoin="round"/><path d="M72 93L74.9 100L69.1 100Z" fill="var(--kaki)"/><text x="223" y="118" text-anchor="middle" fill="var(--kaki)" font-size="13">simulate, collect new structures</text><text x="223" y="156" text-anchor="middle" fill="var(--muted)" font-size="13">never better than its teacher, but thousands of times faster</text><text x="223" y="18" text-anchor="middle" font-size="13.2">train once, then run millions of steps</text></svg>

local :: sum of contributions from each atom and its neighbors
symmetry :: built in
data :: energies and forces from DFT, never better than the teacher
### Before use
test :: 20 structures of my own system, with the difficult ones
gaps :: transition states, ions, radicals, long range

## [practice] Check yourself | try first, then open the answer
? Why can a model that was trained on molecules with up to 50 atoms be used for a liquid with 5000?
: The energy is a sum of contributions from atoms with their neighbors within a few ångström. The surroundings in the liquid resemble those in the training set. The cost grows only in proportion to the number of atoms.
? A model was trained on PBE-D3 data. It gives a barrier for a hydrogen transfer that is 6 kcal/mol lower than the measured one. Is the model bad?
: Perhaps not. PBE itself makes such barriers too low. Compare the model with PBE-D3 first. If both agree, the teacher is the problem.
? You train a model on structures from a simulation at 300 K. Why can it fail at 600 K?
: At the higher temperature the atoms come closer together and bonds stretch further. Such structures were not in the training set. Add configurations from hotter simulations.
