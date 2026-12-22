# Instructions for any AI working in this repo

This repo is a self-study base for several courses. The owner gives you course materials (slides, lecture notes, textbook pages, problem sets, past exams). You turn them into one review page in the house style, save it in the course's folder, and list it on the homepage.

You write content only. The look, contents list, toolbar, answer buttons, dark mode and math drawing come from `assets/`.

## Files

| Path | What it is |
|---|---|
| `courses/_template/note.html` | The page to copy. It shows every component once, with the exact HTML. |
| `courses/<course-id>/<note>.html` | The notes |
| `catalog.js` | The courses and notes the homepage lists. Its format is explained at the top of the file. |
| `tools/check.py` | Checks every note and the catalog (Python, nothing to install) |
| `tools/structures.py` | Draws molecules and reaction schemes for chemistry notes (needs RDKit) |
| `assets/`, `index.html` | Shared design and homepage. Do not change these while adding a note. |

## Steps

1. Read `catalog.js` and `courses/_template/note.html`.
2. Read all of the materials before writing. List the topics, where each one is covered, and what past exams asked about it. If you cannot read a file or page, tell the owner; never guess what it says.
3. Find the course in `catalog.js`. If it is new, add it.
4. Plan the sections: one per topic, in the course's order. Give the most space to what exams test most. Every topic in scope gets covered, or you tell the owner what you left out.
5. Copy the template to `courses/<course-id>/<note>.html` and replace all of its content. Use lowercase file names with hyphens, such as `final-review.html`. Set `data-color` to the course's color and remove `data-template` from `<body>`.
6. Add the note to `catalog.js`. When you change an existing note, update its `updated` date.
7. Run `python3 tools/check.py` and fix what it reports. If you cannot run code, go through the checklist at the end.
8. Commit the note and `catalog.js` together: `Add <course>: <title>`.
9. Tell the owner what the note covers, what you left out, and anything in the materials that looked wrong or unclear.

Ask a question first only if you cannot work out the course or the scope from the materials.

## What goes in a section

Sections are numbered straight through the note (`s1`, `s2`, …), and their cards are `s1-c1`, `s1-c2`, …. A section usually has these cards, in this order:

1. **Explanation** (one or more cards): what happens, why, and how to recognise it. Add figures, traps and at least one worked example.
2. **What to use when**: a table, if the topic involves choosing between methods, reagents, formulas, tests or theories.
3. **Notes to copy**: three to six short lines worth writing out by hand.
4. **Practice**: three to six questions, each with a full answer.

Match the depth to the note. A final review covers every topic, a chapter or lecture note goes deeper on a few, and a cheat sheet is mostly tables and notes to copy.

## Components

Take the HTML from the template. Use only these classes: Benzene, the owner's chemistry notebook app, reads them when it imports a note.

| Class | Use it for |
|---|---|
| `hero`, `kicker`, `lead`, `src` | Title block: course and type, title, scope, and which materials the note was made from |
| `partdiv` | Grouping sections in a long review; leave it out of short notes |
| `sechead`, `part`, `sub` | Section number, title, and where the topic is in the materials |
| `rcard`, `rhead`, `sec-tag` | A card, its heading, and its source (chapter, slide or lecture) |
| `seenrow`, `seen` | The past exam questions that tested this |
| `prose` | Explanation, in short paragraphs |
| `eq` | One key equation or relationship on its own line; add `copy` if it must be memorised |
| `fig` with `rows` | Drawings stacked in one column, with a `figcaption` |
| `fig` with `figgrid`, `cell`, `lab` | Small drawings side by side, each with a label |
| `callout` with `callout-k` | The one idea that makes the topic click |
| `traps` | Mistakes that cost marks |
| `ex`, `ex-head`, `ex-n`, `ref`, `ex-body` | A worked example, one step per paragraph |
| `rcard copy` with `callout notes` | Notes to copy |
| `copybox`, `tablewrap` | Tables; group rows use `<th scope="rowgroup">` |
| `practice`, `q`, `q-n`, `q-body`, `qfoot`, `reveal`, `src-q`, `ans` | Practice questions with hidden answers |
| `<details>` | A side question that would interrupt the main text |

## Rules for the content

- **The materials come first.** Use the course's notation, names and conventions. If you add something the materials do not cover, mark it "(not in your materials)".
- **Exam codes come only from the owner's own papers.** `F25 2d` is question 2d of the 2025 final, `E2-25 4a` is exam 2 of 2025, and `PS1-24 2` is problem set 1 of 2024. Without past papers, leave out `seenrow` and never write "on every exam".
- **Work out every answer yourself** and check it a second way. Recalculate all numbers, with units.
- **Write new practice questions** in the style of the exams, marked `like F24 3` when one is modelled on a real question.
- **This repo is public.** Never commit the uploaded files. Never copy exam questions, slides, textbook passages or their figures into a note; explain in your own words and redraw. Leave out names, grades and student numbers.
- **Write plainly.** Short sentences, everyday words, one idea per paragraph. Use the language of the materials unless the owner asks for another.

## By subject

- **Chemistry:** write formulas with tags, `H<sub>2</sub>O`, `H<sub>3</sub>O<sup>+</sup>`, and use "−" for negative charges. Make structures and mechanisms with `tools/structures.py` (its first lines explain how) and paste the SVG into the figure. Do not draw molecules by hand unless you cannot run code. In reagent tables, name the columns "To make" and "Reagents". Write simple equations with tags too, such as `rate = <i>k</i>[RX]`, because Benzene cannot read TeX.
- **Math, physics, statistics, economics:** write TeX between `\(` and `\)`, or `\[` and `\]` for a display line. Say what every symbol means the first time it appears.
- **Biology:** show pathways and cycles as simple SVG diagrams, and comparisons as tables.
- **Programming:** put code in `<pre><code>`, and trace what it does in a worked example.
- **Humanities and social sciences:** use tables for theories, evidence and dates. Practice questions are short-answer prompts, and each answer is a model response.

## Drawings

Draw figures as inline SVG with `width`, `height`, `viewBox` and an `aria-label`. Use only these colors, so drawings work in dark mode: `var(--ink)` for lines and labels, `var(--muted)` for secondary text, `var(--pen)` for the main curve or highlight, `var(--arrow)` for electron arrows, and `var(--surface)` for white fills. No image files, and no scripts, fonts or styles from other sites.

## Checklist

- [ ] `data-template` is gone, and none of the template's sample content is left
- [ ] `<title>` and `<h1>` match the title in `catalog.js`, and `data-color` matches the course
- [ ] Sections are numbered 1, 2, 3 … with ids `s1`, `s2`, `s3` …, and no id is used twice
- [ ] Every question has a full answer, and every number has been recalculated
- [ ] Every topic in scope is covered, and every source tag points to the right place
- [ ] No added `<style>`, `<script>`, new classes, or fixed colors such as `#000`
- [ ] `catalog.js` is still valid after the "="
