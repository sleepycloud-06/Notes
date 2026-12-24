# Making C–C bonds | The small list that decides every synthesis

## The complete list
Everything else only changes groups. Only these make the skeleton longer:

!copy
| New bond | Reagents | From | Gives | Where |
|---|---|---|---|---|
| R–C≡C–R′ | 1. {NaNH2} 2. R′–X (1°) | Terminal alkyne | Longer alkyne | (220) |
| {R–CH2–CN} | NaCN, S_N2 | 1° or 2° halide | Nitrile: acid, aldehyde or amine | (220), [16](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch16-aldehydes.html#s2) |
| {R3C–OH} | 1. R′MgX or R′Li 2. {H3O+} | Aldehyde, ketone, ester, epoxide, {CO2} | Alcohol or acid | [12](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch12-carbonyls.html#s6) |
| R–CO–R′ | 1. R′MgX 2. {H3O+} | Nitrile | Ketone | [16](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch16-aldehydes.html#s2) |
| R–CO–R′ | 1. R′Li, 2 equiv. 2. {H3O+} | Carboxylic acid | Ketone | [16](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch16-aldehydes.html#s2) |
| R–CO–R′ | R′MgX, −78 °C | Weinreb amide | Ketone, stops there | [12](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch12-carbonyls.html#s8) · Honors |
| R–R′ | {R2CuLi} + R′–X | Halide, tosylate, epoxide, enone | Alkane or alcohol | [12](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch12-carbonyls.html#s8) · Honors |
| {RCH(OH)–CN} | HCN, NaCN (cat.) | Aldehyde, ketone | One carbon more, two groups | [16](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch16-aldehydes.html#s8) |
| C=C | Ylide, {Ph3P=CR2} | Aldehyde, ketone | Alkene, exactly there | [16](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch16-aldehydes.html#s9) |
| C=C | Phosphonate, NaH | Aldehyde, ketone | *E* unsaturated ester | [16](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch16-aldehydes.html#s9) |
| Ar–R | R–X, {AlCl3} | Benzene | Alkylbenzene (rearranges!) | [15](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch15-aromatics.html#s3) |
| Ar–CO–R | RCOCl, {AlCl3} | Benzene | Aryl ketone | [15](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch15-aromatics.html#s3) |
| Ring + 2 bonds | Diene + dienophile | Two pieces | Cyclohexene, up to 4 centers | [13](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch13-conjugation.html#s7) |
| R–CO–R′ | 1. BuLi 2. R–X; again; {HgCl2} | 1,3-Dithiane | Ketone from two halides | [16](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch16-aldehydes.html#s5) · Honors |
| R–R (radical) | {Bu3SnH}, AIBN | Halide + alkene | New C–C, rings of five | [10](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch10-radicals.html#s8) · Honors |

**How to use it.** In a synthesis problem, first count the carbons. If the product has more than the starting material, your answer *must* contain a line from this table.

## Which cut is the best?
When several lines fit, choose by these rules, in this order:

1. **The halide must be primary** (or methyl, allylic, benzylic). S_N2 on a secondary carbon loses material to E2, on a tertiary one it fails.
2. **No acidic H in the molecule** with RMgX, RLi or an acetylide: no OH, NH, SH, {CO2H}, terminal alkyne. If there is one, protect it ([11](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch11-alcohols.html#s6)) or choose another cut.
3. **No electrophile that you do not want** in the same molecule: a Grignard reagent attacks its own C=O.
4. **Take the shorter way.** Two cuts of four carbons beat one of seven.

### Worked example: Count first
Target: 2-methyl-3-hexanol, seven carbons. You have alcohols with at most four carbons.
The OH carbon takes one side as RMgX, the other side comes as the C=O. Two cuts: isopropyl-MgBr + butanal (3 + 4), or propyl-MgBr + 2-methylpropanal (3 + 4). Both work, both start from alcohols you can oxidize. Write either.

## [copy] In your notebook
### The only C–C makers
{RC≡C^−} :: + 1° halide
{CN^−} :: + 1° or 2° halide
RMgX, RLi :: + C=O, epoxide, {CO2}, nitrile
Cuprate :: + halide, epoxide, enone
HCN :: + C=O
Ylide :: + C=O
{AlCl3} :: + benzene
Diels–Alder :: Two pieces, one ring
### Before you write them
Count the carbons :: The difference must come from this list
Check for acidic H :: OH, NH, {CO2H}, {C≡CH}

## [practice] Check yourself | Try first, then open the answer
? Which reactions of this list make a bond to a *ring* carbon of benzene?
: Friedel–Crafts alkylation and acylation. (And with an aryl halide: the cuprate, or a metal-catalyzed coupling, which is Chapter 21.)
? You need {C6H5CH2CH2OH} (2-phenylethanol) from benzene. Name two routes with a C–C bond.
: (1) {C6H5MgBr} (from bromobenzene) + **oxirane**, then {H3O+}: two carbons at once, and the OH ends up at the far one. (2) Toluene, NBS, then {C6H5CH2MgBr} + **formaldehyde**: one carbon at a time. A Friedel–Crafts acylation is no help, because it puts the C=O *on* the ring.
? Can you make 2,2-dimethyl-1-propanol (neopentyl alcohol) from a tertiary halide and formaldehyde?
: Yes. *tert*-Butylmagnesium chloride + {HCHO} works: the magnesium reagent is a nucleophile at carbon, and {HCHO} has no β hydrogen to be taken instead. What fails on these same partners is S_N2: a tertiary halide with a nucleophile gives elimination.
