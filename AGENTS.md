# Instructions for any AI working in this repo

This repo is a self-study base for several courses. The owner gives you course materials (slides, lecture notes, textbook pages, problem sets, exams). You turn them into a note, and the website shows it: https://sleepycloud-06.github.io/Notes/

You write plain text. The page's layout, index, answer buttons, colors, pictures and drawings are made from it by the scripts in `assets/`. A note never sets a color, a font or a style.

If the owner asks for a new style instead of a note, go to "Adding a style".

**You may not be the only AI working here.** Read the current version of every shared file, above all `catalog.js`, right before you change it. Add to it, and never replace somebody else's work with an older copy.

**The owner writes in these notes.** Stars, highlights, written notes and renamed titles are kept in the owner's browsers, never in this repo, and are tied to the words of each paragraph, heading and drawing. So do not reword, split or merge existing text without a reason. A small correction is fine, because the mark follows it.

**Notes are in English and in Chinese.** The owner changes the language in the settings, and the whole note changes with it. So a new note needs its Chinese, and when you change a text, its Chinese has to follow (see "English and Chinese").

## Files

| Path | What it is |
|---|---|
| `courses/_template/note.html` | The page to copy. It shows every feature once. |
| `courses/<course-id>/<note>.html` | The notes |
| `courses/<course-id>/<folder>/*.md` | The sections of a long note, one file each (see "Long notes") |
| `courses/<course-id>/zh/<note>.txt` | The Chinese of a note, text by text (see "English and Chinese") |
| `courses/<course-id>/notebook-<note>.html` | The short form of a note, which the owner copies by hand, with its Chinese in `zh/notebook-<note>.txt`. `tools/notebook.py` makes both from a draft (see "The notebook"). |
| `catalog.js` | The courses and notes the homepage lists, in this order. The format is explained at the top of the file. |
| `links.js` | What belongs together in different courses, and why (see "The knowledge map") |
| `outline.js`, `points.js`, `titles.js`, `structures.json` | The sections of every note for the progress squares on the homepage, its cards for the knowledge map, the Chinese of all titles, and how every structure lies. `tools/check.py` writes them. Never edit them by hand. |
| `tools/check.py` | Checks every note and its Chinese, the catalog, the connections, the styles and the Chinese words of the site, and updates the four files above (Python; structures need RDKit: `pip install rdkit`) |
| `tools/zh.py` | Lists the texts of a note that have no Chinese yet, ready to be filled in |
| `tools/notebook.py` | Makes the notebook page of a note from a draft, and opens a page as a draft again |
| `tools/stereo.py`, `tools/layouts.py` | Parts of the check: whether R, S, *cis*, *trans*, *meso* and the wedges of a scheme are true, and where the atoms of a structure lie |
| `tools/cage.py` | Gives the places for a cage such as norbornene, which is drawn in perspective |
| `tools/structures.py` | The older way to draw a scheme, which gives an SVG file. Notes use `!draw` now. |
| `labs/<course-id>/` | Programs that belong to a course, and in `expected/` what they printed (so far for Computational Chemistry) |
| `assets/`, `index.html`, `study.html`, `map.html`, `sw.js`, `manifest.webmanifest`, `icon.svg` | The site itself. Do not change it while adding a note (see "Changing the site itself"). |

## The courses so far

A new note in one of these courses follows the same book, the same codes and the same form as its neighbors. When you add a course, add it here.

| Course | Built on | Codes beside the questions | Besides the chapters |
|---|---|---|---|
| `chem-220` Organic Chemistry I | Solomons, *Organic Chemistry*, 13th ed.; the exams, problem sets and worksheets of the course | `E1-26 4b`, `F25 2d`, `PE1-24`, `PS4-26 2b`, `S6.36` | five honors notes |
| `chem-221` Organic Chemistry II | Solomons, 13th ed.; no exams yet | `S10.21` | start page, pericyclic reactions, synthesis workshop, reaction tables |
| `chem-201` Inorganic Chemistry | Weller, *Inorganic Chemistry*, 8th ed.; worksheets of an earlier course | `W7.26`, `WS7-2` | self-check over all units |
| `phys-142` Electricity and Magnetism | Purcell and Morin, 3rd ed.; Schey, 4th ed. | `Purcell 2.15` | |
| `math-185` Math Methods III | the lecture notes, problem sets and midterms of fall 2026 | `PS2-26`, `E1-26`, with ★ to ★★★ for how hard it is | final review, reference sheet |
| `comp-chem` Computational Chemistry | papers and manuals, named under each note | none | start page, reference, a lab at the end of units 1 to 15 |

## Steps

1. Read `catalog.js` and `courses/_template/note.html`. For a second note in a course, also read one of its existing notes and match it.
2. Read all of the materials before writing. Scanned pages have no text that a program can extract, so look at them as images. If you cannot read a file or page, tell the owner; never guess what it says. List which exam and homework problems tested each topic, because the last section of the note is built on them.
3. Find the course in `catalog.js`, or add it. A new course needs a seal: one character that no other course uses, such as 化 chemistry, 生 biology, 物 physics, 数 math, 统 statistics, 计 computing, 心 psychology, 经 economics, 史 history, 文 literature, 语 languages, 哲 philosophy. The site shows these as small pictures (`PICTURES` in `assets/reader.js`); any other character stands as it is. In the landscapes of the style Hills, the character itself is the seal. Give the course a Chinese name as well (`"zh"`), for when the site is in Chinese.
4. Copy the template to `courses/<course-id>/<note>.html`, with a lowercase name such as `ch3-acids.html`. Set `data-seal` and `<title>`, and replace all of the text.
5. Add the note to `catalog.js`, where it belongs in the course. When you change a note, update its `updated` date.
6. Connect the note with the other courses in `links.js` (see "The knowledge map").
7. When the English is finished and checked, write the Chinese of the note (see "English and Chinese").
8. Write its notebook page, in both languages (see "The notebook").
9. Run `python3 tools/check.py` and look at the page in both languages, on a wide screen and on a phone. For this, start `python3 -m http.server` in the repo and open `http://localhost:8000/courses/<course-id>/<note>.html`. Opened as a file, a page does not find its section files. In a browser that you control, the choices are in `localStorage`: `notes-lang` is `zh` or `en`, `notes-theme` is `dark` or `light`, and `notes-style` is the id of a style. If you cannot run code, use the checklist at the end.
10. Commit the note, its Chinese, its notebook page, `catalog.js`, `links.js`, `outline.js`, `points.js`, `titles.js` and `structures.json` together: `Add <course>: <title>`. If you cannot run code, leave the last four as they are; the site still works, and the next check brings them up to date. Then `git pull --rebase`, run the check again if something came in, and push to `main`. GitHub builds the site from it in about a minute.
11. Tell the owner what the note covers, what you left out, and anything in the materials that looked wrong or unclear. Say "checked" only about what you really checked.

In a big job, such as a whole course, finish, check and push one note after the other. Then the owner can already read the first ones, and nothing is lost if your session ends.

## Kinds of notes

**A study note** is for learning a subject and coming back to it later. This is the default. It explains everything from the ground up and is longer than a review. It covers the whole chapter, also what no exam asks for: the exam is the occasion, and knowing the subject is the aim. One note usually covers one chapter, in four to eight sections, or up to twelve for a big one. It begins with the box "Before you start": what the reader needs, and what the reader can do **by the end**. A section has:

1. Two to five cards that each teach one idea: what it is, a drawing, why it is so, and an example. Write in connected paragraphs, and use bullets only for lists of facts. Start from something the reader already knows. Define each term in bold the first time.
2. `### Worked example:` blocks that show the thinking step by step, not only the result.
3. A **Common confusions** card: each wrong idea, why it is tempting, and what is true.
4. A `[copy]` card, "In your notebook": what is worth writing down by hand, with drawings first and then the why.
5. A `[practice]` card, "Check yourself": three to six questions, from easy to hard, with answers that explain the reasoning.

These sections teach. Keep exams, points and grading out of them. The **last section of every study note is "Exam-style problems"** (next heading), whenever there are exams, homework or textbook exercises to build it on.

**An exam review** is for the last days before an exam. It is shorter and built around what gets tested. Each section starts with a "What earns the points" card (which past questions tested it, and what the key wanted), then short cards of rules, a `[copy]` card "Review notes", a "Traps" card and `[practice]`. `courses/math-185/final-review.html` is an example.

**Other pages** that a course can have, when they help. Each of these is an example to follow:

- **A start page** says what the course covers and how to study it: `courses/chem-221/start.html`.
- **A self-check** asks questions over all units of a course, and each answer links to the section that explains it. So the owner sees what to learn and what to skip: `courses/chem-201/self-check.html`.
- **Honors notes** add what a harder version of the course asks for: `courses/chem-220/honors-1-orbitals.html`. Inside a normal note, a card that goes beyond the book has `Honors` after the ` | `.
- **A page to look things up** has tables instead of explanations: `courses/chem-221/reactions.html` (reactions, sorted by what you want) and `courses/math-185/reference.html` (formulas, words, mistakes in the lecture notes).
- **A workshop** trains one skill across the chapters: `courses/chem-221/synthesis.html`.
- **A lab** ends a unit of Computational Chemistry. Its programs are in `labs/comp-chem`, what they printed is in `expected/`, and the note takes its numbers from there. If you change a program, run it again and correct both.

## Exam-style problems

This section prepares the owner for real exams, so its problems must be strongly connected with the real exams and homework of the course. `courses/chem-220/ch4/6-exam-style.md` is an example.

- **Write new problems, each modelled on a real one.** Keep the type of task, the skills it needs, its length, its difficulty and its traps. Change the molecule, the numbers or the situation, so that knowing the old answer does not help.
- **Say which problem is the model,** after the ` | `: `like E1-26 4b`. The codes are `E1-26 4b` (Exam 1, 2026, problem 4b), `F25` (final 2025), `PE1-24` (practice exam), `PS4-26 2b` (Problem Set 4, 2026, problem 2b), `WS7-2` (worksheet), and the letter of the textbook with the number of the exercise, such as `S10.21` (Solomons) or `W7.26` (Weller). Use only codes from papers you have seen.
- **If there are no exams yet,** take the exercises at the end of the chapter in the textbook as models, and say so. When the owner sends real exams later, build the section again around them.
- **Cover what is tested most.** Six to ten problems for a chapter, with more for topics that come back every year.
- **The section has three cards.** `## How to use this section` says where the problems come from, what the codes mean and how to work. Then comes a `[copy]` card, "What the keys look for": what the answer keys reward, and what they take points off for. Without keys, it is called "What a full answer contains". The last one is `## [practice] Problems`.
- **Keep the title "Exam-style problems".** The page for exam practice finds these sections by the word "exam".
- **Answer in the form the key uses:** the same steps, drawings, tables and labels, with the reasoning.
- A real exam or homework problem may also be worked through as it is, if it teaches something a new one would not. Mark it with its code without "like".

## The text format

The note sits inside `<script type="text/note">`. It starts with lines between `---` (title, kicker, lead, src, sources), then:

| Write | To get |
|---|---|
| `## Before you start` before the first section | A box at the top |
| `=== Part 1 · Ch. 1–3 \| Title` | A part that groups sections (long notes only) |
| `# Title \| source · short remark` | A numbered section |
| `## Title \| source` | A card. `## [copy] …` is the card in a red frame (see below), `## [practice] …` holds questions. |
| `### Worked example: Title \| source` | An example inside a card; `---` ends it early |
| `### Heading` in a `[copy]` card | A block of that card; add ` (wide)` for full width |
| `label :: text` | A labelled line, for `[copy]` cards |
| `- item`, `1. step` | A list, or numbered steps |
| `!eq text`, `!copy text` | A formula on its own line; the second is framed for copying |
| A Markdown table | A table. `\| # Group \|` is a group row. A line `!copy` just before it frames it. |
| `? question \| source`, then `: answer` | A practice question. Everything up to the next `?` belongs to the answer. What stands after the ` \| ` is shown beside the answer button: a code, a short hint such as `Count the electrons`, or `Harder`. |
| `!draw …`, then `!cap caption` | A drawing (below). Several `!draw` lines make one figure. End each with ` // label` to put them side by side (in an answer they stand below each other). |
| `<pre>…</pre>` | A program, or what it printed. It ends at the next empty line, so write `<!-- -->` for an empty line inside it, `&gt;` and `&lt;` for > and <, and `&#35;` for a # at the beginning of a line. |

Inside text: `**bold**`, `*italic*`, `[link](#s2-c1)`, `->` `<->` `<=>` `=>` for arrows, `_` and `^` for sub- and superscripts (`pK_a`, `sp^3`, `t_{1/2}`, `S_N2`), braces for chemical formulas (`{H3O+}`, `{(CH3)3COH}`, `{SO4^2-}`), `` `code` `` for names of files and commands, and TeX between `\(` and `\)` for real math. A link to another note needs the whole address: `[Chapter 11](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch11-alcohols.html#s8)`. The star of π^{∗} is ∗ and not *, because * begins italics.

**Capital letters.** Whatever stands by itself begins with a capital: a label and the text after its `::`, a cell of a table, an item of a list, a caption, a label in a drawing, a formula in words, and the remark after a ` | `.

- What has its own way of writing keeps it: `pK_a`, `sp^3`, `mCPBA`, `ee`, and a code such as `like E1-26 4b`.
- In a name, the prefix stays small and the name gets the capital: `*tert*-Butyl bromide`, `2-Pentanone`, `(*R*)-2-Butanol`. *Cis*, *trans*, *syn* and their like get it only where they are words of their own: `*Cis* alkene`.
- What stands on an arrow stays small (`heat`), and so does the second line of a label in a drawing.
- Organic Chemistry I and II follow this everywhere. Older notes of the other courses still have many small letters, but new ones should not.

**Cards in a red frame.** The top of every note says that a red frame is worth writing down by hand. So the site does not show the title "In your notebook" or "Review notes" on the card, only in the index. Begin the card with a `### Heading`, which is then the first thing in the frame. If the card is about something of its own, say it after the ` | `, and it becomes the title: `## [copy] In your notebook | The five numbers to know by heart`. Do not write there what is true of every such card, such as "what to write down". In a sentence, call them "the red cards".

**Formulas in TeX.** Set them the way LaTeX does, so that they all have one size and fit the text:

- In a sentence, use only small formulas, and write fractions with a slash: `\(kq/r^2\)`, `\(\frac12 mv^2\)`.
- A formula with a tall fraction, or with limits on a sum or an integral, goes between `\[` and `\]`. It gets a line of its own there, also in the middle of a paragraph. In `!eq` and `!copy` lines, `\(…\)` has the full size by itself. After a short label, such as "(a)" or in a `label ::` line, begin with `\(\displaystyle`.
- A formula that is too wide breaks by itself after = or +, but never inside `aligned` or a matrix. A phone has room for about 30 characters, so give `aligned` one term or one step per line.
- Never use `\cfrac` or `\dfrac`: next to small integrals and exponents they look too big. Let brackets grow with `\left(` and `\right)`.
- Units are upright, after a thin space: `\(E=3.0\,\mathrm{V/m}\)`. A value that stands without a formula is plain text: `4 × 10^-14 J/m^3`, `30°`. So are ions and molecules: `{Na+}`, `{O2}`.
- Commas and periods go after the `\)`.

**Long notes.** Keep each section in a file of its own, so that a small correction does not mean sending the whole note again. List the files in the page, in order, and leave only the lines between `---` and the "Before you start" box in the page itself:

```html
<script type="text/note" data-parts="ch3/1-arrows.md ch3/2-pka.md">
```

Each file starts with its `# Title` (or with `===` if a part begins there). `courses/chem-220/ch3-acids.html` is an example. The links to the previous and next note at the bottom of a page come from the order in `catalog.js`.

## Drawings

**Molecules and reactions** are written as SMILES, with details in braces:

```
!draw C=CC{Propene} + [H]Br{lp 1:3} ->{slow} C[CH+]C{2° carbocation} + [Br-]{lp 0:4} | 0:0-1>1:0 1:0-1>1:1
```

- In braces after a molecule, separated by `;`: a caption, `lp 1:3` (atom 1 has 3 lone pairs), `tag 2:β` (a small label), `mark 2` (highlight an atom), `new 1-4` (highlight a bond), `show 0` (write out a carbon), `all` (write out every atom), `flip x`, `flip y`, `rot 30` (counterclockwise), `at …` (a place for every atom, see below), `ts` (transition state brackets).
- Atoms count from 0 in the order of the SMILES. A written `[H]` counts too, so an arrow can point at it. Charges are drawn from the SMILES, and so is a single electron: `C[CH2]` gets its dot. `[2H]` is deuterium. `~` is a partial bond.
- A group can stand as letters in brackets: `[OTs]`, `[OAc]`, `[N3]`, `[Ph]`, `[CO2CH3]`, `[PPh3+]`, `[SnBu3•]`, `[R]`, `[Nu]`. It counts as one atom.
- ` + ` stands between the structures. In a line without any arrow it only lists them (*cis* and *trans*, three isomers), and no plus is drawn.
- Arrows: `->`, `<->` (resonance), `<=>` (equilibrium), `=>` ("can be made from"). In braces: `{above | below}`, with ` / ` for a new line. The numbers of a formula become small there by themselves. A caption needs them written: `CH_3`, `H_2O`, `S_N2`.
- After ` | ` come curved arrows, as `structure:atom>structure:atom`. `0:0-1>1:0` goes from the bond between atoms 0 and 1 of the first structure to atom 0 of the second. An arrow finds its way around letters and signs. If you want it rounder, end it with `~0.7`, and with `~-0.4` it bends the other way.
- Half arrows, for single electrons, have the word `half` in front. Two of them can meet between two atoms, `0:1+1:0`:

```
!draw C[CH]C + BrBr{lp 0:3,1:3} -> CC(C)Br{lp 3:3} + [Br]{lp 0:3} | half 0:1>0:1+1:0 1:0-1>0:1+1:0 1:0-1>1:1~-0.6
```

**The script decides how a structure lies and which bond is the wedge,** the way a textbook does it:

- Rings stand upright and open chains lie flat. The wedge or the hash is on the group that hangs on them. Where rings meet, it is on the H, and an epoxide shows it on its O.
- A structure lies as the one before the arrow did, so one sees what has changed. If a wedge becomes a hash, the center has turned over. For this, write a stereocenter that does not react with the same hand in both, and the forms of a resonance with their atoms in the same order. A ring in capital letters keeps its double bonds where they are written: `C1=CC=CC=C1` and `C1C=CC=CC=1` are the two forms of benzene.
- A structure with curved arrows does not follow. If its arrows are long or cross something, turn it with `flip` or `rot`, so that what reacts faces its partner.
- When a text says where something stands ("the wedge on the left"), look whether it is true.
- A ring with a bridge over it is drawn in perspective, without wedges: `python3 tools/cage.py "<SMILES>"` prints the `at` for it. For a flat drawing, `at` has two numbers for each atom: to the right and up, in bond lengths.

**Other drawings:**

```
!draw newman front=CH3,H,H back=CH3,H,H turn=180 {Anti}
!draw chair 1u=CH3 3d=OH num
!draw energy 0:R–Br 22:TS1 12:R^+ 16:TS2 -7:R–OH 0>1:E_a {S_N1}
!draw ir 3300 broad strong O–H; 1715 strong C=O {A carboxylic acid}
```

- `newman`: groups clockwise from the top; `turn` is the angle between the two first groups. `*` after a group highlights it.
- `chair`: `1u` is up on carbon 1 and `3d` is down on carbon 3, so axial and equatorial come out right by themselves. `flip` draws the other chair, `H` adds all hydrogens, `num` numbers the ring.
- `energy`: heights and labels from left to right (`~` for a space, `\` for a new line). `0>1:E_a` marks a height difference. `/ 0 12 -7` adds a second, dashed curve.
- `ir`: position, then broad, sharp, strong, medium or weak, then a label.
- `orbital` with `s`, `p`, `sp3`, `sp2`, `sp`, `sigma`, `pi`, `ethene`, `ethyne` or `cation`: ready-made orbital pictures.

For anything else, write an inline `<svg>` with `width`, `height`, `viewBox` and an `aria-label`. Use only `var(--ink)` for lines, `var(--move)` for the part to look at, `var(--arrow)`, `var(--muted)`, `var(--surface)`, `var(--move2)`, `var(--plum)` and `var(--kaki)`, so that it works in every style and in dark mode. In its labels, write a variable in italics (`<tspan font-style="italic">E</tspan>`), a vector in bold (`font-weight="700"`), and numbers, units and words upright. In a note with TeX, the site then shows these labels in the letters of the formulas, about a tenth wider than they are written.

**Look for a drawing of the same kind first,** and keep its form: NMR spectra are in `courses/chem-221/ch9-nmr/`, mass spectra in `courses/chem-221/ch9-structures/`, orbital diagrams in `courses/chem-201/unit2/`, unit cells in `courses/chem-201/unit4/`, field lines and circuits in `courses/phys-142/`. Keep a label in one `<text>`. If it needs two lines, end the first one where the meaning ends, because each `<text>` is translated by itself.

Always look at the finished drawings, and check the chemistry: wedges, charges, and where each arrow starts and ends. With RDKit, `tools/check.py` compares captions such as (*R*), *cis*, E or *meso* with their structures, and finds a stereocenter that turns over although it keeps all of its groups. It does not know whether a reaction goes *syn* or *anti*, or whether it inverts, so check that yourself.

## Rules for the content

- **The materials come first.** Use the course's order, notation and conventions. If you add something the materials do not cover, say so.
- **Get it right.** Work out every answer yourself and check it a second way. Recalculate all numbers, with units. A result has to agree with the rounded numbers that stand beside it.
- **Then read the practice answers, the examples and the tables once more, on their own.** Most mistakes so far were found there, not in the explanations. Count the carbons and the charges, name the product from its drawing, and ask of every row of a table whether it is always true.
- **Write plainly.** Short sentences, everyday words, one idea at a time. Say why, not only what. No filler. Write the note in English, whatever the language of the materials, and then its Chinese.
- **Exams and homework are welcome as a source.** Build on them as closely as you like (see "Exam-style problems"). For the textbook and slides, explain in your own words and redraw the figures instead of copying them.
- **Do not commit the uploaded files themselves,** and leave out names, grades and student numbers.

## The notebook

Every study note has three lengths. The course note explains. The red cards hold what to know by heart. Between them is the notebook: **everything the course note teaches, in the short form one would write by hand.** The owner copies it on paper while studying a chapter for the first time, and learns from it later. The button "Notebook" at the top of the note opens it, and so does the link at the end of each section.

The page is `courses/<course-id>/notebook-<note>.html`. Each section of the note has one sheet there, with the same number and title. A start page, a page to look things up, a self-check, a workshop and a final review have none, and neither has the section "Exam-style problems" or "Honors problems".

A sheet looks like a page of Cornell notes: questions in the margin, the notes beside them, and one line at the bottom that sums it up. "Recall" covers the notes, so that the questions in the margin test the owner. `courses/chem-221/notebook-ch9-nmr.html` is an example.

**1. What goes in**

- **All of the substance.** Go through the section card by card. Every definition, rule, trend, reagent, condition, mechanism, formula, number and exception goes in, each with its reason in a few words. A reader who has only the notebook has to be able to answer the questions of the section. Honors cards as well.
- **None of the talk.** Leave out comparisons with everyday life, introductions, what was said before, the second example of the same thing, and how to study. The practice questions stay in the course note. If a question there teaches something that no card says, put that in as a line.
- **Only what the note says,** with the same numbers, signs, names and conventions. Work out the numbers of an example once more. If something in the note looks wrong, tell the owner instead of changing it quietly.

**2. How it is written**

- **The question in the margin** (`## …`) has up to eight words and sounds like a question one asks oneself: `Why is benzene at 7.3?`, `Which base for which product?`. The notes beside it answer it completely, and nothing else. So a card of the note becomes one question, or two if it has two ideas, or shares one with its neighbor. A sheet has four to eight of them, in the order of the note. For a card beyond the book, write `## … | Honors`.
- **One fact on a line, up to about 15 words.** Leave out "the" and "is" where the line is clear without them. Write → for "leads to" or "so", ↑ and ↓ for more and less, = for "means", ≈, <, >. But the line has to be clear to somebody who reads it a month later: no abbreviation that the course does not use, and no line that only makes sense with the course note beside it.
- **The reason stands in the same line:** `Fewer electrons → **deshielded** → left, large δ`.
- **Take the form that fits:** `label :: text` for what is what, a table for a comparison along two directions (at most four columns, few words in a cell), `1.` for steps, `- ` for everything else, and `  - ` below it for a detail. No paragraphs.
- **`!copy`** frames what to know by heart, at most three times on a sheet, for a formula or right before a table. Other formulas are `!eq`.
- **A mechanism** is a drawing with curved arrows, one step on a line, with few words beside it. **A derivation** is a list of its steps, each with its reason; leave the algebra between them out. **Of a program,** give the lines that do the work, not the file.
- **An example** is worth its place if it shows how to use a rule: `### Example: What it is about` and one to three lines. One for a question is enough.
- **The last question of every sheet is `## Don't mix up`:** what is easily confused, one line each, three to five of them, with what is true instead.
- **The last line, `!sum …`,** says the section in one sentence of up to 20 words.
- The words of the page follow "The text format". A bold word is a term at the place where it is defined.

**3. Drawings**

- Two to five on a sheet, wherever one says it faster than words. Each has to be simple enough to copy with a pen.
- Take a drawing of the note with `!fig 2.3` if it is simple already. If it has whole sentences in it, or more than it needs, make a simpler one: the same thing with labels only, and say the rest in lines. Inline `<svg>` and `!draw` work as in a note.
- Put it right after the lines it belongs to. Up to 440 wide, it stands on the right of all the lines before it in its card, back to the last drawing or a wide table, and what follows goes below. So keep it about as high as these lines, or the page has an empty place. Up to 300 wide, a phone shows all of it.
- `!cap` with nothing behind it leaves out the caption of the note. Do this whenever the lines beside it say the same.

**4. How long**

About one handwritten page for a section: 200 to 400 words as the tool counts them (formulas and numbers count as words), or about 40% of what the note needs for it, and 50% where it has many formulas. A short section gets a short sheet. If a sheet gets longer, look for lines that say something twice, before you leave out substance.

**5. The steps**

1. `python3 tools/notebook.py read <course-id>/<note>.html` prints the course note without its questions, with a number for each drawing (section.drawing), and at the end the Chinese of its terms. `… fig <course-id>/<note>.html 2.3` prints the code of one drawing.
2. Write a draft, in a file outside of the repo. It has the lines of the page, and under each line with words its Chinese after `= `:

```
lead: Each kind of H gives one signal. Its place shows the electrons around it, its area counts the H.
= 每一种 H 给出一个信号：位置说明周围有多少电子，面积数出有几个 H。

# 1
## What is δ?
= δ 是什么？
!copy δ = Hz from TMS ÷ MHz of the instrument
= δ = 与 TMS 相差的 Hz ÷ 仪器的 MHz
- Left: higher frequency ("downfield")
= 左边：频率更高（“downfield”，低场）
!fig 1.2
!cap
MS :: Mass of the molecule and of its pieces
= MS :: 分子和碎片的质量
| Neighbors | Name |
|---|---|
| 2 | Triplet (t) |
= | 2 | 三重峰（t） |

## Don't mix up
- Left = *higher* frequency
= 左边 = 频率更高

!sum Place = surroundings, area = how many H, splitting = how many neighbors.
= 位置 = 周围环境，面积 = 有几个 H，裂分 = 有几个邻居。
```

   `lead` is the whole chapter in one or two sentences. `# 1` is the sheet of section 1; its title comes from the note. A text that the note has in the same words, such as the head of a table or a word in one of its drawings, needs no Chinese, because the tool takes it from there. For a word in a drawing of your own, write `: the word` and `= its Chinese` below the drawing.
3. `python3 tools/notebook.py make <course-id>/<note>.html <draft>` makes the page and its Chinese, counts the words, and says what to correct. `… open <course-id>/<note>.html` turns a page into a draft again, so that you can change it and make it again. Never change the page or its Chinese by hand.
4. Look at every sheet in both languages. Then go through the course note once more, card by card, and ask of each sentence whether its substance is on the sheet.
5. Give the note `"notebook": true` in `catalog.js` and run `python3 tools/check.py`.

**When you change a course note, change its notebook as well.** The check says when a title no longer fits, but not when a number has changed.

The Chinese follows "English and Chinese". It is as short as the English, in the words that the Chinese of the note uses. A defined term has its English once in brackets behind the bold. Chinese words never stand in italics; *cis*, *ortho*, *J* and their like keep them, with a space on both sides.

## By subject

- **Chemistry:** draw structures with `!draw`, never by hand. Show mechanisms with curved arrows, one step per line. Name the columns of a reagent table "To make" and "Reagents". Avoid TeX, because Benzene, the owner's chemistry app, cannot read it. ("Save this note as a file", in the settings of a page, makes the file that Benzene imports.)
- **Math, physics, statistics, economics:** use TeX. Say what every symbol means the first time it appears.
- **Biology:** show pathways as simple SVG diagrams, and comparisons as tables.
- **Humanities and social sciences:** use tables for theories, evidence and dates. Practice answers are short model responses.

## The knowledge map

`map.html` shows all notes with their sections, and which points belong together. The owner chooses a point and reads what it is connected with, and why. Connections between courses also stand at the end of the card, in both notes. They come from three places:

- **Between two courses:** you write them in `links.js`, each with its reason.
- **Inside a course:** they come from the text. Wherever a note links to a card of another note, or says "Unit 4" or "Chapter 7, section 4", `tools/check.py` finds it and takes the sentence as the reason. So when you build on something, name the place, in a sentence that says what comes from there.
- **The owner's own:** they are kept with the marks and never stand in this repo.

To connect a new note, go through its cards and ask of each one: does the owner know this from another course, or need it in one? Read the other card as well. Then add an entry like this after the last one in `links.js`:

```
  { "from": "chem-221/ch14-aromaticity.html | Hückel’s rule: aromatic, antiaromatic, neither | Why antiaromatic molecules deform",
    "to": "chem-201/unit9-d-electrons.html | Other shapes, other splittings | The Jahn–Teller effect",
    "why": "If equal orbitals are filled unevenly, the molecule changes its shape until they are no longer equal. So cyclobutadiene becomes a rectangle, and {Cu^2+} stretches its octahedron.",
    "zh": "能量相同的轨道如果填得不均匀，分子就会改变形状，直到它们不再相同。所以环丁二烯变成矩形，{Cu^2+} 把它的八面体拉长。" }
```

- **The two ends** are `note | section | card`, with the titles exactly as they stand in the notes, without the source. They are in different courses. Choose the card that says it, not a whole section, and never an exam-style problem or a card that every section has.
- **The reason** says in one to three short sentences what one of them does for the other: the same equation, the cause behind a rule, the way to measure something. "Both are about acids" is no reason. Keep it under 200 characters. It can use everything of "Inside text"; in TeX, write each backslash twice.
- **It is read from both sides.** So it has to be true and clear on either of them. Do not write "here", "there", "later" or "as you will see"; name the thing instead.
- **`zh`** is the same reason in Chinese. The titles of the two ends stay English in this file; the site shows their Chinese by itself. Every connection has it, so give it to the ones you write as well. Without it, the reason is in English on every page. Use the words that the Chinese of the two notes uses.
- **Connect only what helps.** A chapter has about 10 to 20 good ones, a very long one up to 30. If the reason needs a long explanation, leave it out.
- If you change the title of a section or a card, change it in `links.js` as well. `tools/check.py` names every end that does not exist.

If you change the map itself: `assets/connect.js` knows what is connected, for the map and for the notes. `map.js` says where everything stands, `looks.js` draws it in each style, and `why.js` fills the panel beside it.

## Adding a style

The owner switches styles in the settings of any page. A style changes the letters, the colors, the background and the picture at the top of every page at once. No note has to change.

**A style is more than new colors.** Start from one idea that belongs to what is studied here, as the others do: Atlas shows the energy of a reaction as a survey map, Star chart shows an orbital as a cloud of stars, Cyanotype is a photograph made with iron salts. Let that idea decide the letters, the colors, how sections are numbered, and the picture. Look at the styles that exist, and make something that none of them is. The idea belongs in the titles, the menu and the picture. The text itself stays calm, because it is read for hours.

1. Copy `assets/styles/clear.css` to `assets/styles/<id>.css`, with a short lowercase id, and write that id in every `[data-style="…"]`. The comments say what each color does. Set every color for light and for dark. Every rule starts with `[data-style="<id>"]`, because the settings show all styles side by side.
2. Set what else should differ from Clear: letters, corners, sizes. The names are at the top of `assets/note.css`, and `assets/styles/atlas.css` is an example. Load fonts with `@import` from Google Fonts, and end each list of fonts with Chinese ones. Drawings keep their own letters, because `draw.js` knows how wide those are.
3. Draw a picture, if the style wants one: a function in `PICTURES` in `assets/plates.js` that returns SVG in the colors `--p0` to `--p6`. It is 1200 wide and 400 high, or 240 high in a low band, where it goes on to the left as far as `x0`. Titles stand on the left half, so keep that quiet. Every course gets its own version.
4. Add the id, the name and the picture to the list at the top of `assets/theme.js`, and the Chinese name to `assets/zh.js`. The first style is the default, so add new ones at the end unless the owner wants a new default. The knowledge map takes the colors of the style by itself. If it should also have shapes of its own, give it brushes in `assets/looks.js`, under the name of the picture.
5. Run `python3 tools/check.py`. It finds missing colors and text that is hard to read.
6. Look at the homepage, the page of a course, `study.html#exam`, `map.html`, `courses/_template/note.html` and the settings, in light and in dark, on a wide screen and on a phone.
7. Commit all of it together: `Add style: <name>`.

The file of a style loads before those of the pages, so a rule that should win over one of theirs needs one more bracket: `[data-style="dusk"][data-plate] .cover`, not `[data-style="dusk"] .cover`.

Chinese titles use the fonts at the end of the list. If the letters of the style are fat but come in one weight only, Chinese titles look thin beside them; the first lines of `dusk.css` show what to do then.

To change an existing style, edit only its file. To remove one, delete its file and its line in the list, and its picture if no other style uses it.

## English and Chinese

The owner switches between English and Chinese in the settings. This changes everything: the menus, the titles, the text of the notes, their questions and answers, and the words in the drawings.

Every note of the six courses has its Chinese. `tools/check.py` names what is missing as a hint, not as an error, and on the page a text without Chinese stays English.

**The English note is the original.** It alone decides what a page has: its sections, its formulas, its drawings, the ids that the marks of the owner are tied to. The Chinese stands beside it, in `courses/<course-id>/zh/<note>.txt`, as pairs: a text exactly as the note has it, and below it, after `= `, its Chinese.

```
A **Brønsted acid** gives away a proton.
= **布朗斯特酸**（Brønsted acid）给出一个质子。
```

A text is a title, the remark beside a title, a paragraph (its lines joined by spaces), an item of a list, a cell of a table, each half of a `label :: text` line, a question, a formula line with words in it, or a word in a drawing: a caption, a label (all of one `<text>` in an `<svg>`), what stands on an arrow. Lines that start with `//` are remarks.

**One text has one Chinese on the whole page.** It stands in the file only once, however often the note uses it. So before you translate a short label, such as "good", "none" or "square", search the note for it, and choose a word that is right in every place.

1. Run `python3 tools/zh.py <course-id>/<note>.html`. It writes every text that has no Chinese yet into the file, with an empty `= ` below it. If you cannot run code, write the pairs by hand.
2. Fill them in, section by section, with the note open beside them: a label means little without its drawing. Do not change the English lines.
3. Give the note a `"zh"` line in `catalog.js`, the Chinese of `covers`. A new course also needs `"zh"` and `"termZh"`.
4. Run `python3 tools/check.py`. It says what is still empty, and where a formula or a link is not the same as in the English. Then look at the page in Chinese, above all at its drawings and tables.

**When you change an English text, change it in the pair as well,** and see whether its Chinese is still right. A text whose pair no longer fits falls back to English on the page. `tools/zh.py` puts pairs that no longer belong to anything at the end of the file, so you can copy from them.

How the Chinese should read:

- **Translate the meaning, not the words.** Write the way a good Chinese textbook speaks to one student: short sentences, "你", no translated idioms. A reader should not notice that there was an English version first.
- **Formulas, numbers, units, links and codes stay exactly as they are,** and so does the bold. A word inside a formula is translated: `\text{enclosed}` becomes `\text{包住}`. `like E1-26 4b` becomes `仿 E1-26 4b`.
- **A defined term gives its English once,** in brackets behind the bold: `**亲核试剂**（nucleophile）`. The exams are in English, so the owner needs both. After that, use only the Chinese.
- **Use one word for one thing,** the same as in the other notes of the course. Look it up first: `grep -rh -A1 "ligand field" courses/*/zh`. In a course with blocks marked 讲解, these show which words it already uses. Rules and reactions named after chemists keep the name (Zaitsev 规则, Diels–Alder 反应); laws of physics and mathematics have their usual Chinese name (高斯定律, 傅里叶级数). A singlet state is 单线态 in every course, as the owner wants it, and a triplet state 三线态; in an NMR spectrum a singlet is 单峰.
- Chinese punctuation, quotation marks “ ”, and a space between Chinese and Latin letters or numbers.
- **Names of compounds** are translated: 2-甲基丁烷. Where the name itself is the answer, it stays English, with the Chinese in brackets: `**3-ethyl-2-methylhexane**（2-甲基-3-乙基己烷）`. Names of complexes stay English.
- Labels in drawings have little room: keep them as short as the English ones, and look at the drawing. If a label stands on two lines, each half is a text of its own, and the two have to read well one under the other.
- "Unit 3: Symmetry" becomes "第 3 单元：对称性", with this colon, because lists cut the number off. "Unit 3, section 7" becomes "第 3 单元第 7 节", and "practice 4.3" becomes "练习 4.3".
- What comes back in many notes is always the same: "Study note" 学习笔记, "You need" 你需要, "By the end you can" 学完之后，你能, "The idea in one line" 一句话说完, "How the unit hangs together" 这个单元怎样连起来, "Where it goes on" 往后去哪里, "Harder" 较难, "Measured" 测量值.

Besides:

- The headings that all notes share have their Chinese in `assets/zh.js`, such as "Check yourself", "In your notebook", "Common confusions", "Exam-style problems" and "Worked example". Write them exactly like this, as the template does, and they need no pair.
- **One label, one language.** No button, title or remark mixes the two. Some notes have blocks that explain an idea once more in Chinese (`### 讲解: 标题`). They are Chinese throughout, stand in both versions, and need no pair.

## Changing the site itself

Only do this when the owner asks for it. Nothing has to be built: GitHub shows the files as they are. A note loads `assets/theme.js`, `assets/note.css` and `assets/note.js`, and these load the rest.

- Write every word that the site says as `say('English words')`, with `{names}` for what is filled in, and `plural(n, 'question')` for a number of things. Add the Chinese to `assets/zh.js`. `tools/check.py` finds what is missing.
- The intro under Help in the settings (`assets/help.js`) tells how to study a chapter and what each page is for. If you change one of these things, change its words there as well.
- The key points of a course can be printed (`study.html#print/<course-id>`). `assets/paper.js` fills every page itself, in two columns, because browsers cut through lines and drawings at the end of a page. The sizes are under `.paper` in `assets/study.css`. If you change them, or how a red card is built, print a whole course in Chrome and in Safari: every page must carry its own number at the top.
- `sw.js` stands between every page and the network. While nothing new is published, a visit asks GitHub only for the page itself, and the browser has the rest. After a push, the first click or reload brings everything new. So no file needs a number behind its name, and the `?v=14` in `index.html`, `study.html` and `map.html` can stay as it is.
- **Keep it quick.** What is needed only later comes with `await bring('assets/search.js')`, the one loader of the whole site (in `assets/theme.js`). What goes through a whole note works in small steps, beginning with what is on the screen (`inSteps()` in `assets/build.js`). Cards far from the screen are skipped at first (`.rcard` in `assets/note.css`) and laid out one after the other when the browser has nothing else to do (`layAll()` in `assets/build.js`), so do not measure all of them at once.
- Add a new file to the list at the top of `assets/study.js` as well. It names what is kept for reading without a connection. `tools/check.py` says when one is missing there, and, if Node is installed, when a script cannot be read.
- A notebook page is a note as well. `assets/note.js` sees it by its name (`book`), `assets/build.js` puts its sections on sheets, and `assets/notebook.js` and `assets/notebook.css` add what only these pages have. The titles, the marks and the finished sections work as in a note, and a title that the owner has changed in the note is changed there too.
- Look at the result in both languages, in light and in dark, on a wide screen and on a phone, and in more than one style. On a wide screen, look at a note with its index and without it (the key i hides it).

## What the owner adds, and sync

Everything the owner adds is one object, `mine` in `assets/reader.js`: titles, icons, colors, marks, connections and points of the knowledge map, finished sections, answers, places and days. The icon of a course stands under its id, and the seal in its landscapes under `stamp:<course-id>`, because the owner can change them one by one. The browser keeps it. With sync, it also stands in `notes.json` in a private repository of the owner, `notes-sync`, and `assets/sync.js` joins what the devices changed. None of it goes into this repo, which is public.

Marks and answers belong to the English words of a paragraph or question, also while the page is Chinese. So they stand at the same place in both languages. A mark on a drawing belongs to its `!draw` line. In December 2026 many pasted pictures became such lines, and `assets/moved.json` takes their marks along; leave it as it is.

Write to `mine` only through `change()`. If you change what it holds:

1. Let `clean()` in `assets/reader.js` accept the new form. It checks what comes from a backup or from another device, and leaves out whatever it does not know.
2. Add a new part to `empty()` in the same file and to `PARTS` in `assets/sync.js`, and let `merge()` there say what is right when two devices changed the same thing.
3. Raise `FORMAT` in `assets/sync.js`. A page that was loaded before then stops syncing and asks to be loaded again, so it cannot damage the new data.

Style, dark mode, text size and language belong to each device and are not synced. The key stays in the owner's browsers: never ask for it, and never write it down.

## Checklist for a note

- [ ] None of the template's sample text is left
- [ ] The note is connected with other courses in `links.js`, and every reason is true from both sides
- [ ] The title matches `catalog.js`, `data-seal` matches the course, and `catalog.js` is still valid after the "="
- [ ] Every section has a `[copy]` card and a `[practice]` card, and every `?` has a `: ` answer
- [ ] The last section has exam-style problems, each with the code of the real problem it is modelled on
- [ ] Every brace is closed, and no drawing shows an error on the page
- [ ] The note has its notebook page, and that page has everything the note teaches, in both languages
- [ ] Every text has its Chinese, with the same formulas and links, and `catalog.js` and `links.js` have their `zh`
- [ ] A label that the page uses twice has a Chinese word that is right in both places
- [ ] Every number and every structure has been checked, and the practice answers and tables a second time on their own
