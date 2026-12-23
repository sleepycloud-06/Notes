# Instructions for any AI working in this repo

This repo is a self-study base for several courses. The owner gives you course materials (slides, lecture notes, textbook pages, problem sets, exams). You turn them into a note, and the website shows it: https://sleepycloud-06.github.io/Notes/

You write plain text. The page's layout, index, answer buttons, colors and drawings are made from it by the scripts in `assets/`. A note never sets a color, a font or a style.

If the owner asks for a new background or style instead of a note, go to "Adding a style".

**You may not be the only AI working here.** Read the current version of every shared file, above all `catalog.js`, right before you change it. Add to it, and never replace somebody else's work with an older copy.

**The owner writes in these notes.** Stars, highlights, written notes and renamed titles are kept in the owner's browser and are tied to the words of each paragraph, heading and drawing. So do not reword, split or merge existing text without a reason. A small correction is fine, because the mark follows it.

## Files

| Path | What it is |
|---|---|
| `courses/_template/note.html` | The page to copy. It shows every feature once. |
| `courses/<course-id>/<note>.html` | The notes |
| `courses/<course-id>/<folder>/*.md` | The sections of a long note, one file each (see "Long notes") |
| `catalog.js` | The courses and notes the homepage lists, in this order. The format is explained at the top of the file. |
| `outline.js` | The section titles of every note, for the progress squares on the homepage. `tools/check.py` writes it. Never edit it by hand. |
| `tools/check.py` | Checks every note, the catalog and the styles, and updates `outline.js` (Python; also checks structures if RDKit is installed) |
| `assets/`, `index.html`, `study.html` | The site itself. Do not change these while adding a note. |

## Steps

1. Read `catalog.js` and `courses/_template/note.html`. For a second note in a course, also read one of its existing notes and match it.
2. Read all of the materials before writing. Scanned pages have no text that a program can extract, so look at them as images. If you cannot read a file or page, tell the owner; never guess what it says. List which exam and homework problems tested each topic, because the last section of the note is built on them.
3. Find the course in `catalog.js`, or add it. A new course needs a seal: one character that no other course uses, such as 化 chemistry, 生 biology, 物 physics, 数 math, 统 statistics, 计 computing, 心 psychology, 经 economics, 史 history, 文 literature, 语 languages, 哲 philosophy.
4. Copy the template to `courses/<course-id>/<note>.html`, with a lowercase name such as `ch3-acids.html`. Set `data-seal` and `<title>`, and replace all of the text.
5. Add the note to `catalog.js`, where it belongs in the course. When you change a note, update its `updated` date.
6. Run `python3 tools/check.py` and look at the page. If you cannot run code, use the checklist at the end.
7. Commit the note, `catalog.js` and `outline.js` together: `Add <course>: <title>`. If you cannot run code, leave `outline.js` as it is; the site still works, and the next check brings it up to date.
8. Tell the owner what the note covers, what you left out, and anything in the materials that looked wrong or unclear.

## Two kinds of notes

**A study note** is for learning a subject and coming back to it later. This is the default. It explains everything from the ground up and is longer than a review. One note usually covers one chapter, in four to eight sections. A section has:

1. Two to five cards that each teach one idea: what it is, a drawing, why it is so, and an example. Write in connected paragraphs, and use bullets only for lists of facts. Start from something the reader already knows. Define each term in bold the first time.
2. `### Worked example:` blocks that show the thinking step by step, not only the result.
3. A **Common confusions** card: each wrong idea, why it is tempting, and what is true.
4. A `[copy]` card, "In your notebook": what is worth writing down by hand.
5. A `[practice]` card, "Check yourself": three to six questions, from easy to hard, with answers that explain the reasoning.

These sections teach. Keep exams, points and grading out of them. The **last section of every study note is "Exam-style problems"** (next heading), whenever the owner has given you exams or homework.

**An exam review** is for the last days before an exam. It is shorter and built around what gets tested. Each section starts with a "What earns the points" card (which past questions tested it, and what the key wanted), then short cards of rules, a `[copy]` card "Review notes", a "Traps" card and `[practice]`.

## Exam-style problems

This section prepares the owner for real exams, so its problems must be strongly connected with the real exams and homework of the course. `courses/chem-220/ch4/6-exam-style.md` is an example.

- **Write new problems, each modelled on a real one.** Keep the type of task, the skills it needs, its length, its difficulty and its traps. Change the molecule, the numbers or the situation, so that knowing the old answer does not help.
- **Say which problem is the model,** after the ` | `: `like E1-26 4b`. The codes are `E1-26 4b` (Exam 1, 2026, problem 4b), `F25` (final 2025), `PE1-24` (practice exam) and `PS3-26` (problem set). Use only codes from papers you have seen.
- **Cover what is tested most.** Six to ten problems for a chapter, with more for topics that come back every year.
- **Start with a `[copy]` card, "What the keys look for"**: what the answer keys reward, and what they take points off for.
- **Answer in the form the key uses:** the same steps, drawings, tables and labels, with the reasoning.
- A real exam or homework problem may also be worked through as it is, if it teaches something a new one would not. Mark it with its code without "like".

## The text format

The note sits inside `<script type="text/note">`. It starts with lines between `---` (title, kicker, lead, src, sources), then:

| Write | To get |
|---|---|
| `## Before you start` before the first section | A box at the top |
| `=== Part 1 · Ch. 1–3 \| Title` | A part that groups sections (long notes only) |
| `# Title \| source · short remark` | A numbered section |
| `## Title \| source` | A card. `## [copy] …` is the vermilion card, `## [practice] …` holds questions. |
| `### Worked example: Title \| source` | An example inside a card; `---` ends it early |
| `### Heading` in a `[copy]` card | A block of that card; add ` (wide)` for full width |
| `label :: text` | A labelled line, for `[copy]` cards |
| `- item`, `1. step` | A list, or numbered steps |
| `!eq text`, `!copy text` | A formula on its own line; the second is framed for copying |
| A Markdown table | A table. `\| # Group \|` is a group row. A line `!copy` just before it frames it. |
| `? question \| source`, then `: answer` | A practice question. Everything up to the next `?` belongs to the answer. |
| `!draw …`, then `!cap caption` | A drawing (below). Several `!draw` lines make one figure. End each with ` // label` to put them side by side (in an answer they stand below each other). |

Inside text: `**bold**`, `*italic*`, `[link](#s2-c1)`, `->` `<->` `<=>` `=>` for arrows, `_` and `^` for sub- and superscripts (`pK_a`, `sp^3`, `t_{1/2}`, `S_N2`), braces for chemical formulas (`{H3O+}`, `{(CH3)3COH}`, `{SO4^2-}`), and TeX between `\(` and `\)` for real math.

**Formulas in TeX.** Set them the way LaTeX does, so that they all have one size and fit the text:

- In a sentence, use only small formulas, and write fractions with a slash: `\(kq/r^2\)`, `\(\frac12 mv^2\)`.
- A formula with a tall fraction, or with limits on a sum or an integral, goes between `\[` and `\]`. It gets a line of its own there, also in the middle of a paragraph. In `!eq` and `!copy` lines, `\(…\)` has the full size by itself. After a short label, such as "(a)" or in a `label ::` line, begin with `\(\displaystyle`.
- Never use `\cfrac` or `\dfrac`: next to small integrals and exponents they look too big. Let brackets grow with `\left(` and `\right)`.
- Units are upright, after a thin space: `\(E=3.0\,\mathrm{V/m}\)`. A value that stands without a formula is plain text: `4 × 10^-14 J/m^3`.
- Commas and periods go after the `\)`.

**Long notes.** Keep each section in a file of its own, so that a small correction does not mean sending the whole note again. List the files in the page, in order, and leave only the lines between `---` and the "Before you start" box in the page itself:

```html
<script type="text/note" data-parts="ch3/1-arrows.md ch3/2-pka.md">
```

Each file starts with its `# Title` (or with `===` if a part begins there). `courses/chem-220/ch3-acids.html` is an example. The links to the previous and next note at the bottom of a page come from the order in `catalog.js`.

## Drawings

**Molecules and reactions** are written as SMILES, with details in braces:

```
!draw C=CC{propene} + [H]Br{lp 1:3} ->{slow} C[CH+]C{2° carbocation} + [Br-]{lp 0:4} | 0:0-1>1:0 1:0-1>1:1
```

- In braces after a molecule, separated by `;`: a caption, `lp 1:3` (atom 1 has 3 lone pairs), `tag 2:β` (a small label), `mark 2` (highlight an atom), `new 1-4` (highlight a bond), `show 0` (write out a carbon), `all` (write out every atom), `flip x`, `flip y`, `rot 30`, `ts` (transition state brackets).
- Atoms count from 0 in the order of the SMILES. A written `[H]` counts too, so an arrow can point at it. Charges are drawn from the SMILES. `[2H]` is deuterium. `~` is a partial bond.
- Arrows: `->`, `<->` (resonance), `<=>` (equilibrium), `=>` ("can be made from"). In braces: `{above | below}`, with ` / ` for a new line.
- After ` | ` come curved arrows, as `structure:atom>structure:atom`. `0:0-1>1:0` goes from the bond between atoms 0 and 1 of the first structure to atom 0 of the second. End with `~-0.4` to bend it the other way.

**Other drawings:**

```
!draw newman front=CH3,H,H back=CH3,H,H turn=180 {anti}
!draw chair 1u=CH3 3d=OH num
!draw energy 0:R–Br 22:TS1 12:R^+ 16:TS2 -7:R–OH 0>1:E_a {S_N1}
!draw ir 3300 broad strong O–H; 1715 strong C=O {a carboxylic acid}
```

- `newman`: groups clockwise from the top; `turn` is the angle between the two first groups. `*` after a group highlights it.
- `chair`: `1u` is up on carbon 1 and `3d` is down on carbon 3, so axial and equatorial come out right by themselves. `flip` draws the other chair, `H` adds all hydrogens, `num` numbers the ring.
- `energy`: heights and labels from left to right (`~` for a space, `\` for a new line). `0>1:E_a` marks a height difference. `/ 0 12 -7` adds a second, dashed curve.
- `ir`: position, then broad, sharp, strong, medium or weak, then a label.
- `orbital` with `s`, `p`, `sp3`, `sp2`, `sp`, `sigma`, `pi`, `ethene`, `ethyne` or `cation`: ready-made orbital pictures.

For anything else, write an inline `<svg>` with `width`, `height`, `viewBox` and an `aria-label`. Use only `var(--ink)` for lines, `var(--move)` for the part to look at, `var(--arrow)`, `var(--muted)`, `var(--surface)`, `var(--move2)`, `var(--plum)` and `var(--kaki)`, so that it works in every style and in dark mode.

Always look at the finished drawings, and check the chemistry: wedges, charges, and where each arrow starts and ends. If you can run RDKit, let it work out R and S, E and Z, and *cis* and *trans* instead of trusting your eye.

## Rules for the content

- **The materials come first.** Use the course's order, notation and conventions. If you add something the materials do not cover, say so.
- **Get it right.** Work out every answer yourself and check it a second way. Recalculate all numbers, with units.
- **Write plainly.** Short sentences, everyday words, one idea at a time. Say why, not only what. No filler. Use the language of the materials unless the owner asks for another.
- **Exams and homework are welcome as a source.** Build on them as closely as you like (see "Exam-style problems"). For the textbook and slides, explain in your own words and redraw the figures instead of copying them.
- **Do not commit the uploaded files themselves,** and leave out names, grades and student numbers.

## By subject

- **Chemistry:** draw structures with `!draw`, never by hand. Show mechanisms with curved arrows, one step per line. Name the columns of a reagent table "To make" and "Reagents". Avoid TeX, because Benzene, the owner's chemistry app, cannot read it. ("Save this note as a file", in the settings of a page, makes the file that Benzene imports.)
- **Math, physics, statistics, economics:** use TeX. Say what every symbol means the first time it appears.
- **Biology:** show pathways as simple SVG diagrams, and comparisons as tables.
- **Humanities and social sciences:** use tables for theories, evidence and dates. Practice answers are short model responses.

## Adding a style

A style changes the background and colors of every page at once. No note has to change.

1. Copy `assets/styles/clear.css` to `assets/styles/<id>.css`, with a short lowercase id, and change the values. The comments in that file say what each one does. Set every color for light and for dark. `--page` can hold a gradient or a pattern drawn with CSS.
2. Add the id and its display name to the list at the top of `assets/theme.js`. The first style in the list is the default, so add new ones at the end unless the owner wants a new default.
3. Run `python3 tools/check.py`. It finds missing colors and text that is hard to read.
4. Look at the homepage and at `courses/_template/note.html` in the new style, in light and in dark.
5. Commit both files together: `Add style: <name>`.

To change an existing style, edit only its file. To remove one, delete its file and its line in the list.

**Covers.** Every course has a printed cover in two flat inks, `--k1` … `--k7` with `--s1` … `--s7`, and a picture from its subject. The picture is chosen by the seal and drawn in `assets/art.js`; a new seal gets plain circles until somebody adds a picture there. Keep to the look: flat inks, no gradients or shadows, and no cream, terracotta or thin elegant serifs, because the owner finds that style too typical of AI.

## Checklist for a note

- [ ] None of the template's sample text is left
- [ ] The title matches `catalog.js`, `data-seal` matches the course, and `catalog.js` is still valid after the "="
- [ ] Every section has a `[copy]` card and a `[practice]` card, and every `?` has a `: ` answer
- [ ] The last section has exam-style problems, each with the code of the real problem it is modelled on
- [ ] Every brace is closed, and no drawing shows an error on the page
- [ ] Every number and every structure has been checked
