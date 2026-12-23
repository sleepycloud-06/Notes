# Two double bonds: which one reacts? | builds on Solomons 8.1–8.11 · chemoselectivity

## Hungry reagents take the rich one
{Br2}, {H+}, Hg^{2+}, mCPBA and carbenes look for electrons. Alkyl groups give electrons to a C=C. So the *more substituted* alkene reacts faster, and by a lot:

<svg xmlns="http://www.w3.org/2000/svg" width="440" height="176" viewBox="0 0 440 176" role="img" aria-label="Relative rates on a log scale: bromine prefers alkenes with many alkyl groups, bulky boranes and hydrogen on a metal prefer those with few" font-size="12.5" fill="var(--ink)"><text x="278" y="16" text-anchor="middle" font-weight="700">relative rate with Br<tspan dy="3.2" font-size="9.2">2</tspan><tspan dy="-3.2"> in methanol</tspan></text><text x="122" y="45" text-anchor="end" font-size="13">CH<tspan dy="3.4" font-size="9.6">2</tspan><tspan dy="-3.4">=CH</tspan><tspan dy="3.4" font-size="9.6">2</tspan></text><rect x="132" y="32" width="2" height="17" rx="2" fill="var(--move)" stroke="var(--move)" stroke-width="0.8" fill-opacity="0.45"/><text x="140" y="45" font-size="12">1</text><text x="122" y="69" text-anchor="end" font-size="13">RCH=CH<tspan dy="3.4" font-size="9.6">2</tspan></text><rect x="132" y="56" width="72.4" height="17" rx="2" fill="var(--move)" stroke="var(--move)" stroke-width="0.8" fill-opacity="0.45"/><text x="210.4" y="69" font-size="12">61</text><text x="122" y="93" text-anchor="end" font-size="13">R<tspan dy="3.4" font-size="9.6">2</tspan><tspan dy="-3.4">C=CH</tspan><tspan dy="3.4" font-size="9.6">2</tspan></text><rect x="132" y="80" width="151.4" height="17" rx="2" fill="var(--move)" stroke="var(--move)" stroke-width="0.8" fill-opacity="0.45"/><text x="289.4" y="93" font-size="12">5,400</text><text x="122" y="117" text-anchor="end" font-size="13">R<tspan dy="3.4" font-size="9.6">2</tspan><tspan dy="-3.4">C=CHR</tspan></text><rect x="132" y="104" width="207.4" height="17" rx="2" fill="var(--move)" stroke="var(--move)" stroke-width="0.8" fill-opacity="0.45"/><text x="345.4" y="117" font-size="12">130,000</text><text x="122" y="141" text-anchor="end" font-size="13">R<tspan dy="3.4" font-size="9.6">2</tspan><tspan dy="-3.4">C=CR</tspan><tspan dy="3.4" font-size="9.6">2</tspan></text><rect x="132" y="128" width="241.9" height="17" rx="2" fill="var(--move)" stroke="var(--move)" stroke-width="0.8" fill-opacity="0.45"/><text x="379.9" y="141" font-size="12">920,000</text><path d="M132 28L132 152" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="278" y="170" text-anchor="middle" font-size="11.8" fill="var(--muted)">logarithmic scale</text></svg>

mCPBA follows the same order: a trisubstituted alkene reacts several hundred times faster than a monosubstituted one. An acceptor on the C=C (C=O, {CO2R}, {CF3}) slows it down strongly.

## Bulky reagents take the open one
Boranes and hydrogen on a metal surface must come very close to the C=C. For them **room** counts, and the order is turned around. The champion is **9-BBN**, a borane in which boron sits in a cage. It takes a terminal {CH2=} group and does not touch anything else.

!copy
| Reagent | Prefers | Reason |
|---|---|---|
| {Br2}, mCPBA, {H+}, carbenes | *more* substituted C=C | electrons |
| 9-BBN, disiamylborane | *less* substituted C=C | room |
| {H2}, Pd or Rh | *less* substituted C=C | room |
| {OsO4}, {O3} | the richer one, if there is room | both |
| diimide, HN=NH | strained and *trans* C=C | strain |

### Worked example: Limonene has two
!draw CC1=CCC(CC1)C(C)=C{limonene, the scent of oranges}

The ring C=C has three carbon groups, the side chain C=C has two and an open {CH2} end.

!draw CC1=CCC(CC1)C(C)=C ->{mCPBA, 1 equiv.} CC12CCC(CC1O2)C(C)=C{the richer one}
!draw CC1=CCC(CC1)C(C)=C ->{1. 9-BBN / 2. H2O2, HO^−} CC1=CCC(CC1)C(C)CO{the open one}

One molecule, two answers. The reagent decides.

## A neighbor that calls the reagent | directed reactions
An OH group next to a C=C can hold a reagent and guide it. You saw how it directs mCPBA to one *face* in [Honors 3](https://sleepycloud-06.github.io/Notes/courses/chem-220/honors-3-shapes.html#s1). It can also choose the *double bond*. Geraniol (roses) has two trisubstituted alkenes:

!draw CC(C)=CCC/C(C)=C/CO{geraniol} ->{mCPBA} CC1(C)OC1CC/C(C)=C/CO{far from OH}
!draw CC(C)=CCC/C(C)=C/CO ->{(CH3)3COOH | VO(acac)2} CC(C)=CCCC1(C)OC1CO{next to OH}

mCPBA goes to the richer alkene, away from the OH (which pulls a little). **Vanadium** first binds to the OH as an alkoxide and hands over its oxygen to the C=C within reach. The Sharpless epoxidation works in the same way, with titanium.

## Common confusions | why each one is tempting
- **"The more stable alkene reacts more slowly."** With electrophiles it is the other way round. Its cation or bridged ion is even more stabilized (late transition state, [Honors 2](https://sleepycloud-06.github.io/Notes/courses/chem-220/honors-2-energy.html#s3)).
- **Using {BH3} when two alkenes are present.** {BH3} is small and not very choosy. Take 9-BBN.
- **Forgetting the number of equivalents.** Write "1 equiv."; with an excess both alkenes react.
- **"OH always helps."** It helps reagents that can bind to it. For the others it is an acceptor and slows the C=C down.

## [copy] In your notebook
### Rich or open? (wide)
<svg xmlns="http://www.w3.org/2000/svg" width="440" height="176" viewBox="0 0 440 176" role="img" aria-label="Relative rates on a log scale: bromine prefers alkenes with many alkyl groups, bulky boranes and hydrogen on a metal prefer those with few" font-size="12.5" fill="var(--ink)"><text x="278" y="16" text-anchor="middle" font-weight="700">relative rate with Br<tspan dy="3.2" font-size="9.2">2</tspan><tspan dy="-3.2"> in methanol</tspan></text><text x="122" y="45" text-anchor="end" font-size="13">CH<tspan dy="3.4" font-size="9.6">2</tspan><tspan dy="-3.4">=CH</tspan><tspan dy="3.4" font-size="9.6">2</tspan></text><rect x="132" y="32" width="2" height="17" rx="2" fill="var(--move)" stroke="var(--move)" stroke-width="0.8" fill-opacity="0.45"/><text x="140" y="45" font-size="12">1</text><text x="122" y="69" text-anchor="end" font-size="13">RCH=CH<tspan dy="3.4" font-size="9.6">2</tspan></text><rect x="132" y="56" width="72.4" height="17" rx="2" fill="var(--move)" stroke="var(--move)" stroke-width="0.8" fill-opacity="0.45"/><text x="210.4" y="69" font-size="12">61</text><text x="122" y="93" text-anchor="end" font-size="13">R<tspan dy="3.4" font-size="9.6">2</tspan><tspan dy="-3.4">C=CH</tspan><tspan dy="3.4" font-size="9.6">2</tspan></text><rect x="132" y="80" width="151.4" height="17" rx="2" fill="var(--move)" stroke="var(--move)" stroke-width="0.8" fill-opacity="0.45"/><text x="289.4" y="93" font-size="12">5,400</text><text x="122" y="117" text-anchor="end" font-size="13">R<tspan dy="3.4" font-size="9.6">2</tspan><tspan dy="-3.4">C=CHR</tspan></text><rect x="132" y="104" width="207.4" height="17" rx="2" fill="var(--move)" stroke="var(--move)" stroke-width="0.8" fill-opacity="0.45"/><text x="345.4" y="117" font-size="12">130,000</text><text x="122" y="141" text-anchor="end" font-size="13">R<tspan dy="3.4" font-size="9.6">2</tspan><tspan dy="-3.4">C=CR</tspan><tspan dy="3.4" font-size="9.6">2</tspan></text><rect x="132" y="128" width="241.9" height="17" rx="2" fill="var(--move)" stroke="var(--move)" stroke-width="0.8" fill-opacity="0.45"/><text x="379.9" y="141" font-size="12">920,000</text><path d="M132 28L132 152" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="278" y="170" text-anchor="middle" font-size="11.8" fill="var(--muted)">logarithmic scale</text></svg>

{Br2}, mCPBA, {H+} :: more substituted first
9-BBN, {H2} and metal :: less substituted first
V or Ti + {(CH3)3COOH} :: the C=C next to OH

## [practice] Check yourself | try first, then open the answer
? Which C=C of 2-methyl-1,5-hexadiene reacts first with (a) mCPBA (b) 9-BBN (c) {Br2}?
: {CH2=C(CH3)–CH2CH2–CH=CH2}. (a) and (c) the one with {CH3} (1,1-disubstituted, richer). (b) the monosubstituted one: the reagent adds to both ends in principle, but the {CH=CH2} group is more open.
? Order by speed with mCPBA: 1-hexene, 2-methyl-2-pentene, methyl acrylate, cyclohexene.
: Methyl acrylate (acceptor) < 1-hexene < cyclohexene < 2-methyl-2-pentene. More alkyl groups, more electrons.
? You want to hydrogenate only the side chain of limonene. Which reagent and how much?
: One equivalent of {H2} with a metal catalyst such as Pt or the rhodium catalyst of Wilkinson. The 1,1-disubstituted C=C is more open than the one in the ring.
? A diene has a normal *cis* C=C and a strained C=C in a norbornene ring. Which one takes up an electrophile faster, and why?
: The **strained** one. The addition turns *sp*^2 into *sp*^3 and releases the strain.
