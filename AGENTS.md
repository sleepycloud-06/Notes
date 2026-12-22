# Instructions for any AI working in this repo

This repo is a self-study base for several courses. The owner gives you course materials (slides, lecture notes, textbook pages, problem sets, past exams and keys). You turn them into one review page, save it in the course's folder, and list it on the homepage.

The model for every note is the owner's Chem 220 final review. `courses/_template/note.html` shows its structure. You write content only: `assets/` holds the layout, and its scripts build the index, part tiles, legends, answer buttons and math. The background and colors are separate from the notes. They come from a style that the reader picks on the page, so a note never sets a color of its own.

If the owner asks for a note, follow the steps below. If the owner asks for a new background or style, go to "Adding a style".

## Files

| Path | What it is |
|---|---|
| `courses/_template/note.html` | The page to copy, with the exact HTML of the parts below |
| `courses/<course-id>/<note>.html` | The notes |
| `catalog.js` | The courses and notes the homepage lists. The format is explained at the top of the file. |
| `assets/styles/<style>.css` | The styles: one file each, with the background and every color for light and dark |
| `assets/theme.js` | The list of styles, the style menu and the dark mode switch |
| `tools/check.py` | Checks every note, the catalog and the styles (Python, nothing to install) |
| `tools/structures.py` | Draws molecules, mechanisms and schemes for chemistry notes (needs RDKit) |
| `assets/note.css`, `assets/note.js`, `index.html` | Layout, behavior and homepage. Do not change these, or anything in `assets/`, while adding a note. |

## Steps

1. Read `catalog.js` and `courses/_template/note.html`.
2. Read all of the materials before writing. For each topic, list where it is taught, which exam questions tested it, how many points they gave, and what the key wanted. If you cannot read a file or page, tell the owner; never guess what it says.
3. Find the course in `catalog.js`, or add it. A new course needs a seal: one character that no other course uses, such as 化 chemistry, 生 biology, 物 physics, 数 math, 统 statistics, 计 computing, 心 psychology, 经 economics, 史 history, 文 literature, 语 languages, 哲 philosophy.
4. Plan the sections: one per topic, in the course's order. Give the most space to what exams test most. Every topic in scope gets covered, or you tell the owner what you left out.
5. Copy the template to `courses/<course-id>/<note>.html` and replace all of its content. Use lowercase file names with hyphens, such as `final-review.html`. Set `data-seal` to the course's seal and remove `data-template` from `<body>`.
6. Add the note to `catalog.js`. When you change an existing note, update its `updated` date.
7. Run `python3 tools/check.py` and fix what it reports. If you cannot run code, use the checklist at the end.
8. Commit the note and `catalog.js` together: `Add <course>: <title>`.
9. Tell the owner what the note covers, what you left out, and anything in the materials that looked wrong or unclear.

Ask a question first only if you cannot work out the course or the scope from the materials.

## The page

- **Title block:** `kicker` is "Course · Type · Scope". `lead` says what the note covers and how it is ordered. `src` lists the materials it was built from and explains the exam codes.
- **Scope box** (`scope`, `rulesbox`), for exam reviews: the format and points of the exam, what was skipped, and any required list. Put a required list in `<ol class="reqlist">`, each item linking to its card.
- **Parts** (`partdiv`) group the sections of a long review. Leave them out of a short note.
- **Sections** are numbered straight through: `s1`, `s2`, `s3` … The `sub` line gives the source and how the topic is tested: "Solomons 7.5–7.8 · ring eliminations on both finals (24 pts in 2025)".
- **Footer:** the full list of sources.

## Every section has the same cards, in this order

1. **What earns the points.** The exam codes that tested the topic (`seenrow`), then two to four `rules`: what the question asks for and what the key gives points for.
2. **One card per idea** (one to five cards), tagged with the textbook section, slide or lecture. Start with a drawing, then `rules`. Add what the idea needs:
   - `steps` for a method
   - `eq copy` for a formula to memorize
   - `copybox copy` with a table to memorize; a plain `tablewrap` for any other table
   - `ex` for a **Model answer** (a "why" question answered in full sentences, the way the key does) or a **Worked example** (a calculation or prediction), with its code and points in `ref`
3. **Review notes** (`rcard copy`, the vermilion card). This is what the owner copies by hand, so it must stand alone. One `rv` block per idea: a heading, the key drawing again, then a `dl` of short labels and lines ("arrows", "why", "when", "product", "rule"). Use `<ol class="mini">` for a method.
4. **Traps.** Two to five mistakes, each written as the mistake itself: "Eliminating an equatorial leaving group in a ring."
5. **Practice.** Two to four questions numbered section.question, easiest first. `src-q` says what each one is modelled on. Every answer explains the reasoning, not only the result.

A chapter or lecture note uses the same cards with fewer sections and more depth. A cheat sheet can be Review notes cards and tables only.

## How it reads

- Rules open with a bold phrase that carries the point, then explain it: "**Bulky bases** (KOtBu) remove the most accessible H and give more of the less substituted alkene."
- Say why, not only what. Cite the exam or textbook in parentheses where it helps: "(F25 4e)".
- Short sentences and everyday words. No filler, no praise, no "it is important to note".
- Use the language of the materials unless the owner asks for another.

## Parts you can use

Take the HTML from the template, and use only classes that are in `assets/note.css`. Benzene, the owner's chemistry notebook app, reads these names when it imports a note.

| Class | Use it for |
|---|---|
| `fig` with `rows` | Drawings stacked in one column, with a `figcaption` |
| `fig` with `figgrid`, `cell`, `lab` | Drawings side by side, each with a label |
| `figpair` | Two whole figures side by side |
| `split` with `facts` | A small drawing on the left, its explanation on the right |
| `tablewrap dtable`, `ttable`, `rtable` | A small, medium or wide table. In `rtable` the last column is for sources. Group rows use `<th colspan="…" scope="rowgroup">`. |
| `rv wide` | A Review notes block across the full width |
| `qfig` | A drawing inside a question or answer |
| `prose` | Plain paragraphs, at most three in a row |

## Rules for the content

- **The materials come first.** Use the course's notation, names and conventions. If you add something the materials do not cover, mark it "(not in your materials)".
- **Exam codes come only from the owner's own papers.** `F25 2d` is final 2025, problem 2d; `E2-25 4a` is Exam 2 2025; `PS1-26` is problem set 1, 2026; `PE1-24` is a 2024 practice exam. With no past papers, leave out `seenrow`, tag the first card "what to be able to do", and never claim that something is on the exam.
- **Work out every answer yourself** and check it a second way. Recalculate all numbers, with units.
- **Write new practice questions** in the style of the exams, marked `like F24 3` when one is modelled on a real question.
- **This repo is public.** Never commit the uploaded files. Never copy exam questions, keys, slides, textbook passages or their figures into a note; explain in your own words and redraw. Leave out names, grades and student numbers.

## By subject

- **Chemistry:** write formulas with tags, `H<sub>2</sub>O`, `H<sub>3</sub>O<sup>+</sup>`, and use "−" for negative charges. Make structures and mechanisms with `tools/structures.py` (its first lines explain how). Do not draw molecules by hand unless you cannot run code. Name the columns of a reagent table "To make" and "Reagents". Write simple equations with tags too, because Benzene cannot read TeX.
- **Math, physics, statistics, economics:** write TeX between `\(` and `\)`, or `\[` and `\]` for a display line. Say what every symbol means the first time it appears.
- **Biology:** show pathways and cycles as simple SVG diagrams, and comparisons as tables.
- **Programming:** put code in `<pre><code>`, and trace what it does in a worked example.
- **Humanities and social sciences:** use tables for theories, evidence and dates. Practice questions are short-answer prompts, and each answer is a model response.

## Drawings

Draw figures as inline SVG with `width`, `height`, `viewBox` and an `aria-label`. Use only these colors, so drawings work in every style and in dark mode: `var(--ink)` for lines and labels, `var(--move)` for the part to look at, `var(--arrow)` for curved arrows, `var(--muted)` for secondary text, `var(--surface)` for fills, and `var(--move2)`, `var(--plum)` or `var(--kaki)` when more are needed. No image files, and no scripts, fonts or styles of your own.

## Adding a style

A style changes the background and colors of every page at once. No note, and nothing in `note.css`, has to change.

1. Copy `assets/styles/zhihu.css` to `assets/styles/<id>.css`, with a short lowercase id, and change the values. The comments in that file say what each one does. Set every color for light and for dark. `--page` can hold a gradient or a pattern drawn with CSS.
2. Add the id and its display name to the list at the top of `assets/theme.js`. The first style in the list is the default, so add new ones at the end unless the owner wants a new default.
3. Run `python3 tools/check.py`. It finds missing colors and text that is hard to read.
4. Look at the homepage and at `courses/_template/note.html` in the new style, in light and in dark.
5. Commit both files together: `Add style: <name>`.

To change an existing style, edit only its file. To remove one, delete its file and its line in the list.

## Checklist

For a note:

- [ ] `data-template` is gone, and none of the template's sample content is left
- [ ] `<h1>` matches the title in `catalog.js`, and `data-seal` matches the course
- [ ] Sections are numbered 1, 2, 3 … with ids `s1`, `s2`, `s3` …, cards are `s1-c1`, `s1-c2` …, and no id is used twice
- [ ] Every section has What earns the points, Review notes, Traps and Practice
- [ ] Every question has a full answer, and every number has been recalculated
- [ ] Every exam code and source tag points to the right place
- [ ] No added `<style>`, `<script>`, new classes, or fixed colors such as `#000`
- [ ] `catalog.js` is still valid after the "="
