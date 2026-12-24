# Radicals and double bonds | Solomons 10.10–10.11 · HBr the wrong way round, and polymers

## A puzzle from Chicago | Solomons 10.10
For years chemists quarreled about HBr and alkenes. Some found Markovnikov’s product, others the opposite, and sometimes the same chemist found both. In 1933 Kharasch and Mayo at the University of Chicago solved the puzzle. The difference was *old alkene*. On standing in air an alkene takes up oxygen and forms traces of **peroxides**. With pure alkene HBr follows Markovnikov. With peroxides it does the reverse:

!draw CC=C ->{HBr | no peroxide} CC(C)Br{Markovnikov}
!draw CC=C ->{HBr | ROOR, heat} CCCBr{Anti-Markovnikov}

## The mechanism explains the direction | Solomons 10.10
**Initiation.** The peroxide breaks, and the alkoxy radical takes the H of HBr. (O–H is much stronger than H–Br.)

!draw CC(C)(C)[O] + [H]Br{lp 1:3} -> CC(C)(C)O + [Br]{lp 0:3} | half 0:4>0:4+1:0 1:0-1>0:4+1:0 1:0-1>1:1~0.7

**Propagation 1.** Br^{•} adds to the end of the double bond, where there is more room, and leaves the electron on the *secondary* carbon.

!draw [Br]{lp 0:3} + C=CC -> BrC[CH]C{lp 0:3; 2° radical} | half 0:0>0:0+1:0 1:0-1>0:0+1:0 1:0-1>1:1~-0.6

**Propagation 2.** The carbon radical takes the H from the next HBr.

!draw BrC[CH]C{lp 0:3} + [H]Br{lp 1:3} -> BrCCC{lp 0:3} + [Br]{lp 0:3} | half 0:2>0:3+1:0 1:0-1>0:3+1:0 1:0-1>1:1~-0.6

Compare this with the ionic addition. *Both* reactions follow the same rule: the first particle adds so that the more stable intermediate forms. In the ionic reaction the first particle is H^{+}, so H goes to the end. In the radical reaction it is Br^{•}, so *Br* goes to the end. The rule has not changed. The order of arrival has.

## Why only HBr? | Solomons 10.10
HCl and HI do not do this. A chain runs only if *both* steps go downhill. With about 264 kJ/mol for the π bond you can check it yourself:

!copy
| | X^{•} adds to C=C | R^{•} takes H from HX | Chain? |
|---|---|---|---|
| HCl | −90 | **+19** | No: second step uphill |
| HBr | −30 | −47 | **Yes** |
| HI | **+25** | −115 | No: first step uphill |

H–Cl is too strong to give its H away. I^{•} makes too weak a bond to pay for the π bond. HBr is just right on both sides.

## Alkynes, and the shape of the product | Honors
The same reaction works with alkynes. With one equivalent of HBr and a peroxide a terminal alkyne gives a 1-bromo-1-alkene:

!draw CCCC#C ->{HBr | ROOR} CCC/C=C\Br{Mixture of Z and E}

This is a second road to anti-Markovnikov products besides hydroboration. For a *ring* alkene the H usually comes from the side opposite to Br, so H and Br end up *trans* at low temperature. The preference is not perfect.

## One radical, a thousand alkenes | Solomons 10.11
What if there is no HBr? Then the carbon radical has nothing to take an H from, and it does the next best thing: it adds to another alkene. And another. A **polymer** grows.

!draw CC(C)(C)[O] + C=C{Ethene} -> CC(C)(C)OC[CH2] | half 0:4>0:4+1:0 1:0-1>0:4+1:0 1:0-1>1:1~0.7

!draw [R]C[CH2] + C=C ->{again and again} [R]CCC[CH2]

- **Initiation:** a peroxide or AIBN gives the first radical.
- **Propagation:** the chain end adds to the next monomer. Each time a π bond (264) becomes a σ bond (about 350 to 370), so every step is downhill by some 90 kJ/mol. This is why polymerizations get hot.
- **Termination:** two chain ends combine, or one takes an H from the other (disproportionation).

With a substituted alkene {CH2=CHX} the growing end always adds to the {CH2} side, for the same reason as Br^{•}: more room, and a better radical on the CHX carbon. The groups X end up on every second carbon, **head to tail**:

!draw C=Cc1ccccc1{Styrene} ->{ROOR} CC(c1ccccc1)CC(c1ccccc1)CC(C)c1ccccc1{A piece of polystyrene}

!copy
| Monomer | Polymer | Used for |
|---|---|---|
| {CH2=CH2} | Polyethylene | Bags, bottles |
| {CH2=CHCl} | PVC | Pipes, floors |
| {CF2=CF2} | Teflon | Pans, sealing tape |
| {CH2=CHC6H5} | Polystyrene | Cups, foam |
| {CH2=C(CH3)CO2CH3} | Plexiglas, Lucite | Windows |
| {CH2=CHCN} | Acrylic fiber | Sweaters |

## Why cheap polyethylene is soft | Solomons 10.11
A growing chain can bend back and take an H from its own fifth carbon, through a comfortable six-membered ring. The radical is now in the *middle* of the chain, and it goes on growing from there. This **back-biting** produces a short branch of four carbons. Chains can also take an H from each other, which gives long branches.

!draw [CH2]1~[H]C([R])CCC1 -> CCCC[CH][R]{Grows on from here; flip y} | half 0:0>0:0-1~0.7 0:1-2>0:0-1~-0.7 0:1-2>0:2

Branched chains cannot pack well. The result is soft, clear low-density polyethylene, LDPE. Certain metal catalysts (Ziegler–Natta, named after two Nobel laureates) build the chain without radicals and without branches. That gives the stiff, high-density HDPE of milk bottles.

## Other ways to grow a chain | Honors
The chain end does not have to be a radical. It depends on which intermediate the group X can stabilize:

- **Cation:** alkenes that make good carbocations, such as isobutylene, with a trace of strong acid. Butyl rubber is made this way.
- **Anion:** alkenes with an electron-pulling group, such as {CH2=CHCN} or methyl 2-cyanoacrylate. The latter is superglue. The moisture on your skin is enough to start it.
- **Metal:** Ziegler–Natta and similar catalysts. They also control the *stereochemistry*: all side groups on one side (**isotactic**), alternating (**syndiotactic**), or at random (**atactic**). Radical polymerization at normal temperature is atactic. Atactic polypropylene is a sticky gum. Isotactic polypropylene is a hard plastic that melts at 165 °C.

## How long does a chain get? | Honors
The chain grows at the rate k_p[M][{R^{•}}] and ends at the rate 2k_t[{R^{•}}]^2. Divide the first by the second. The average number of monomers per chain is proportional to

!eq [M] ÷ [{R^{•}}], that is [M] ÷ (initiator)^{1/2}

So more initiator makes the reaction faster but the chains *shorter*. To get very long chains, use much monomer, little initiator and a low temperature. The square root comes from the steady state of section 3.

## Common confusions | Why each one is tempting
- **"Peroxides change the rule."** They change *who comes first*. The more stable intermediate still wins.
- **Writing the peroxide effect with HCl.** It works with HBr only.
- **Adding H^{•} first in the radical mechanism.** Then the chain would need a free hydrogen atom. Br^{•} adds first.
- **"Anti-Markovnikov means anti addition."** Two different things. One is about *which carbon*, the other about *which face*.
- **Drawing C=C in the polymer.** Every monomer loses its double bond.

## [copy] In your notebook
### HBr with peroxides (wide)
!draw [Br]{lp 0:3} + C=CC -> BrC[CH]C{lp 0:3; 2° radical} | half 0:0>0:0+1:0 1:0-1>0:0+1:0 1:0-1>1:1~-0.6

!draw BrC[CH]C{lp 0:3} + [H]Br{lp 1:3} -> BrCCC{lp 0:3} + [Br]{lp 0:3} | half 0:2>0:3+1:0 1:0-1>0:3+1:0 1:0-1>1:1~-0.6

Direction :: Br^{•} comes first, to the less crowded end
Only HBr :: Both steps downhill
### Polymers
!draw [R]C[CH2] + C=C -> [R]CCC[CH2]

Head to tail :: X on every second carbon
Branches :: Chain end bites back into a six-membered ring

## [practice] Check yourself | Try first, then open the answer
? Give the product of each alkene with HBr and a peroxide: (a) 1-methylcyclohexene (b) 2-methyl-1-butene (c) styrene.
: Br goes to the less substituted carbon.
!draw CC1=CCCCC1 ->{HBr | ROOR} CC1CCCCC1Br{a} + CCC(C)CBr{b} + BrCCc1ccccc1{c}
? How do you make 1-bromohexane and 2-bromohexane from 1-hexene? And how would you make 2-hexanol and 1-hexanol?
: 1-Bromohexane: **HBr, ROOR**. 2-Bromohexane: **HBr**, no peroxide. 2-Hexanol: dilute acid or, better, **{Hg(OAc)2}/{H2O}, then {NaBH4}**. 1-Hexanol: **{BH3}·THF, then {H2O2}/NaOH**.
? Someone wants 1-chlorohexane and tries HCl with a peroxide. What happens? Suggest a better way.
: The second step of the chain is uphill (+19), so the chain does not run. The ionic addition gives **2-chlorohexane**. Better: hydroboration to 1-hexanol, then {SOCl2} (Chapter 11).
? Draw three repeating units of poly(vinyl chloride) and of the polymer of {CH2=CCl2}.
: 
!draw CC(Cl)CC(Cl)CC(C)Cl{PVC} + CC(Cl)(Cl)CC(Cl)(Cl)CC(C)(Cl)Cl{Poly(vinylidene chloride)}
? You double the initiator in a polymerization of styrene. How do the rate and the chain length change? | Honors
: The number of radicals grows by √2. The rate goes up by a factor of **1.4**, and the chains become shorter by the same factor (**0.71** of the length).
