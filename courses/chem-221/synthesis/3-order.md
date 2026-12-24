# The order of steps, and when to protect | What gets in the way

## Reagents and the groups they destroy
| Reagent | Destroys or attacks |
|---|---|
| RMgX, RLi, {RC≡C^−}, NaH | OH, NH, SH, {CO2H}, terminal {C≡CH}; also any other C=O in the flask |
| {LiAlH4} | Esters, acids, amides, nitriles, epoxides; water |
| Strong base ({RO^−}, KO*t*-Bu) | Halides (E2), esters (hydrolysis), acidic H |
| {H3O+}, {H2SO4} | Acetals, silyl ethers, THP ethers, epoxides; makes cations rearrange |
| {H2}, Pd | C=C, C≡C, benzylic C–O, nitro groups, aryl ketones |
| {KMnO4}, {H2CrO4} | Alcohols, aldehydes, benzylic C–H, C=C |
| {Br2}, mCPBA | The richest C=C first |
| {AlCl3} | A free {NH2}; does nothing on a poor ring |

## The three ways out
1. **Change the order.** Do the step that would be destroyed later, or make the dangerous group last. This is free, so try it first.
2. **Choose a milder reagent.** {NaBH4} instead of {LiAlH4}; 9-BBN instead of {BH3}; DIBAL at −78 °C instead of a full reduction; {POCl3}/pyridine instead of hot {H2SO4}.
3. **Protect.** Two extra steps, so only when 1 and 2 fail.

!copy
| Protect | As | On | Off |
|---|---|---|---|
| OH | TBS ether | TBSCl, imidazole | {Bu4N^+F^−} |
| OH | THP ether | DHP, {H^+} | {H3O+} |
| C=O | Cyclic acetal | Diol, TsOH, − {H2O} | {H3O+} |
| {ArNH2} | Amide | {(CH3CO)2O} | {H3O+}, heat |
| A position on a ring | {SO3H} | {SO3}, {H2SO4} | Dilute acid, steam |

### Worked example: The classic
Make 5-hydroxypentanal from 1,5-pentanediol. Oxidize one OH to an aldehyde and leave the other.
No reagent can tell the two equal ends apart. So: protect one end (TBSCl, 1 equivalent, which hits one of two equal groups by chance but gives the mono-protected compound as the main product), oxidize the free one with PCC, then take the helmet off with fluoride — mild enough to leave the aldehyde alone.

<svg xmlns="http://www.w3.org/2000/svg" width="513" height="49" viewBox="-6 -21.8 512.8 48" role="img" aria-label="OCCCCCO -&gt; (TBSCl, 1 equiv. | imidazole) OTBSCCCCCO"><path class="bond-0 atom-0 atom-1" d="M21.5,-0.1 L38.8,-10" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-1 atom-1 atom-2" d="M38.8,-10 L63.1,4" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-2 atom-2 atom-3" d="M63.1,4 L87.3,-10" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-3 atom-3 atom-4" d="M87.3,-10 L111.6,4" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-4 atom-4 atom-5" d="M111.6,4 L135.8,-10" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-5 atom-5 atom-6" d="M135.8,-10 L153.1,0" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><text class="atom-0" fill="var(--ink)" font-size="14" x="14.6" dx="-14.6" y="8.9">HO</text><text class="atom-6" fill="var(--ink)" font-size="14" x="160" dx="-4.8" y="9">OH</text><path class="bond-6 atom-7 atom-8" d="M347.7,-0.1 L365,-10" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-7 atom-8 atom-9" d="M365,-10 L389.2,4" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-8 atom-9 atom-10" d="M389.2,4 L413.5,-10" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-9 atom-10 atom-11" d="M413.5,-10 L437.7,4" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-10 atom-11 atom-12" d="M437.7,4 L462,-10" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-11 atom-12 atom-13" d="M462,-10 L479.3,0" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><text class="atom-7" fill="var(--ink)" font-size="14" x="340.7" dx="-33.3" y="8.9">TBSO</text><text class="atom-13" fill="var(--ink)" font-size="14" x="486.2" dx="-4.8" y="9">OH</text><line stroke="var(--ink)" stroke-width="1.25" x1="188.6" y1="0" x2="289.4" y2="0"></line><path d="M293.4,0 l-8,-3.4 l2,3.4 l-2,3.4 Z" fill="var(--ink)"></path><text fill="var(--ink)" font-size="12.3" text-anchor="middle" x="241" y="-6">TBSCl, 1 equiv.</text><text fill="var(--ink)" font-size="12.3" text-anchor="middle" x="241" y="16.5">imidazole</text></svg>

<svg xmlns="http://www.w3.org/2000/svg" width="465" height="38" viewBox="-6 -21.8 464.9 37.9" role="img" aria-label="OTBSCCCCCO -&gt; (PCC) OTBSCCCCC=O"><path class="bond-0 atom-0 atom-1" d="M40.2,-0.1 L57.6,-10" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-1 atom-1 atom-2" d="M57.6,-10 L81.8,4" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-2 atom-2 atom-3" d="M81.8,4 L106.1,-10" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-3 atom-3 atom-4" d="M106.1,-10 L130.3,4" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-4 atom-4 atom-5" d="M130.3,4 L154.6,-10" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-5 atom-5 atom-6" d="M154.6,-10 L171.9,0" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><text class="atom-0" fill="var(--ink)" font-size="14" x="33.3" dx="-33.3" y="8.9">TBSO</text><text class="atom-6" fill="var(--ink)" font-size="14" x="178.8" dx="-4.8" y="9">OH</text><path class="bond-6 atom-7 atom-8" d="M309.6,0.1 L326.9,10" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-7 atom-8 atom-9" d="M326.9,10 L351.2,-4" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-8 atom-9 atom-10" d="M351.2,-4 L375.4,10" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-9 atom-10 atom-11" d="M375.4,10 L399.7,-4" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-10 atom-11 atom-12" d="M399.7,-4 L423.9,10" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-11 atom-12 atom-13" d="M423.9,10 L441.3,0" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-11 atom-12 atom-13" d="M424.7,4.2 L439,-4" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><text class="atom-7" fill="var(--ink)" font-size="14" x="302.7" dx="-33.3" y="1.1">TBSO</text><text class="atom-13" fill="var(--ink)" font-size="14" x="448.2" dx="-4.8" y="1">O</text><line stroke="var(--ink)" stroke-width="1.25" x1="207.4" y1="0" x2="251.4" y2="0"></line><path d="M255.4,0 l-8,-3.4 l2,3.4 l-2,3.4 Z" fill="var(--ink)"></path><text fill="var(--ink)" font-size="12.3" text-anchor="middle" x="231.4" y="-6">PCC</text></svg>

<svg xmlns="http://www.w3.org/2000/svg" width="460" height="38" viewBox="-6 -21.8 459.5 37.9" role="img" aria-label="OTBSCCCCC=O -&gt; (Bu4N+ F−) OCCCCC=O"><path class="bond-0 atom-0 atom-1" d="M40.2,0.1 L57.6,10" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-1 atom-1 atom-2" d="M57.6,10 L81.8,-4" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-2 atom-2 atom-3" d="M81.8,-4 L106.1,10" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-3 atom-3 atom-4" d="M106.1,10 L130.3,-4" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-4 atom-4 atom-5" d="M130.3,-4 L154.6,10" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-5 atom-5 atom-6" d="M154.6,10 L171.9,0" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-5 atom-5 atom-6" d="M155.4,4.2 L169.6,-4" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><text class="atom-0" fill="var(--ink)" font-size="14" x="33.3" dx="-33.3" y="1.1">TBSO</text><text class="atom-6" fill="var(--ink)" font-size="14" x="178.8" dx="-4.8" y="1">O</text><path class="bond-6 atom-7 atom-8" d="M304.2,0.1 L321.5,10" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-7 atom-8 atom-9" d="M321.5,10 L345.7,-4" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-8 atom-9 atom-10" d="M345.7,-4 L370,10" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-9 atom-10 atom-11" d="M370,10 L394.2,-4" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-10 atom-11 atom-12" d="M394.2,-4 L418.5,10" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-11 atom-12 atom-13" d="M418.5,10 L435.8,0" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-11 atom-12 atom-13" d="M419.3,4.2 L433.5,-4" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><text class="atom-7" fill="var(--ink)" font-size="14" x="297.2" dx="-14.6" y="1.1">HO</text><text class="atom-13" fill="var(--ink)" font-size="14" x="442.7" dx="-4.8" y="1">O</text><line stroke="var(--ink)" stroke-width="1.25" x1="197.6" y1="0" x2="264.7" y2="0"></line><path d="M268.7,0 l-8,-3.4 l2,3.4 l-2,3.4 Z" fill="var(--ink)"></path><text fill="var(--ink)" font-size="12.3" text-anchor="middle" x="233.1" y="-6">Bu<tspan baseline-shift="sub" font-size="72%">4</tspan>N<tspan baseline-shift="super" font-size="72%">+</tspan> F<tspan baseline-shift="super" font-size="72%">−</tspan></text></svg>

Note the last step. {H3O+} would work for a THP ether but could also attack the aldehyde (hydrate, acetal). **The way the helmet comes off must fit what is in the molecule.**

## The order on a benzene ring
This is the most common planning question of the course.

1. **Draw the target** and mark which group directs where.
2. **Decide the order by the final positions:**
   - Two groups *ortho* or *para* to each other: the **donor** goes on first.
   - Two groups *meta* to each other: the **acceptor** goes on first.
3. **Check the rules that forbid steps:** no Friedel–Crafts on a ring with a strong acceptor or a free {NH2}.
4. **Only now write the reagents.**

| The trick | What it does | Where |
|---|---|---|
| Acylate, then Clemmensen or Wolff–Kishner | A straight chain, no rearrangement | [15](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch15-aromatics.html#s3) |
| {NH2} as the amide | Tames it for {HNO3} and {Br2} | [15](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch15-aromatics.html#s7) |
| {SO3H} as a blocker | Keeps the *para* place free, comes off with steam | [15](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch15-aromatics.html#s7) |
| {KMnO4} on a side chain | Turns an *o*/*p* director into a *meta* director | [15](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch15-aromatics.html#s6) |
| {NO2} then Fe/HCl | Makes a strong acceptor into a strong donor | [15](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch15-aromatics.html#s7) |

## Common confusions | Why each one is tempting
- **Protecting first, thinking later.** Try the order first; it costs nothing.
- **Taking the helmet off with a reagent that eats the product.**
- **Reducing a nitro group too early,** so that the next Friedel–Crafts fails.
- **Forgetting that {H3O+} after a Grignard reaction also removes acetals.** Often this is what you want. Say so.

## [copy] In your notebook
### Before every step
Does this reagent meet :: OH, NH, {CO2H}, another C=O, a C=C, an acetal?
### Three ways out
1 :: Change the order
2 :: A milder reagent
3 :: Protect (and check how it comes off)
### On a ring
*o*/*p* to each other :: Donor first
*m* to each other :: Acceptor first
No Friedel–Crafts :: Poor ring, free {NH2}

## [practice] Check yourself | Try first, then open the answer
? Make 4-bromoaniline from benzene. Why not nitrate, reduce, then brominate?
: Nitrate, reduce to aniline, **protect as the amide**, brominate (*para*), then {H3O+}, heat. Free aniline with {Br2} gives the 2,4,6-tribromide at once.
!draw c1ccccc1 ->{1. HNO3, H2SO4 / 2. Fe, HCl} Nc1ccccc1 ->{(CH3CO)2O} CC(=O)Nc1ccccc1
!draw CC(=O)Nc1ccccc1 ->{Br2} CC(=O)Nc1ccc(Br)cc1
!draw CC(=O)Nc1ccc(Br)cc1 ->{H3O^+, heat} Nc1ccc(Br)cc1
? Make 3-nitroacetophenone and 4-nitroacetophenone from benzene.
: **3-Nitro:** acylate first, then nitrate. {COCH3} is a *meta* director, so the nitro group goes where you want it.
**4-Nitro:** the acetyl group must not be on the ring while you nitrate, and it cannot go on afterwards either (no Friedel–Crafts on a nitro ring). So bring the carbon on as an **alkyl** group, nitrate, and build the C=O at the end: ethylbenzene, nitrate (*para*), NBS at the benzylic position, hydrolyze, oxidize.
!draw c1ccccc1 ->{1. CH3COCl, AlCl3 / 2. HNO3, H2SO4} CC(=O)c1cccc([N+](=O)[O-])c1{3-Nitro}
!draw CCc1ccccc1 ->{HNO3 | H2SO4} CCc1ccc([N+](=O)[O-])cc1
!draw CCc1ccc([N+](=O)[O-])cc1 ->{NBS | light} CC(Br)c1ccc([N+](=O)[O-])cc1
!draw CC(Br)c1ccc([N+](=O)[O-])cc1 ->{1. H2O / 2. PCC} CC(=O)c1ccc([N+](=O)[O-])cc1{4-Nitro}
? A molecule has a ketone and a primary alcohol. You want the aldehyde from the alcohol and the ketone unchanged. Do you need to protect?
: No. PCC or Swern oxidizes the alcohol and does not touch a ketone. Reducing the ketone and leaving the alcohol needs no helmet either, because {NaBH4} passes an OH by. What does need one is **adding a Grignard reagent to the ketone**: the free OH would destroy the reagent before it arrives.
? Which helmet for an OH if the next step is {LiAlH4} and the one after that is aqueous acid?
: A **THP ether** is enough: it survives {LiAlH4} and comes off in the acid you use anyway. A TBS ether would also survive but would need fluoride.
