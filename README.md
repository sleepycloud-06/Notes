# Notes

A self-study base for all my courses. I give course materials to an AI, and it writes a review page here in the style of my Chem 220 final review: what earns the points, the ideas with drawings, notes to copy, traps, and practice with hidden answers.

**Read the notes:** https://sleepycloud-06.github.io/Notes/

## Add a note

Attach the course materials in a chat with any AI that can write to this repo, and paste:

> Read AGENTS.md in the GitHub repo sleepycloud-06/Notes and follow it. Make a final review for [course] from the attached files and commit it.

Change "final review" to whatever is needed, such as an exam 2 review, chapter notes or a cheat sheet. Past exams and keys help most, because each section starts with what earns the points.

This repo is public, so keep slides, exams and textbook files out of it. Attach them in the chat instead.

## Add or change a style

The background and colors are separate from the notes, and the **Style** menu on every page switches between them. To get a new one, describe it to an AI that can write to this repo:

> Read "Adding a style" in AGENTS.md in the GitHub repo sleepycloud-06/Notes and follow it. Add a style that looks like [description].

## Turn on the website (once)

Go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then **main** and **/ (root)**, and save.

## What is in here

| Path | What it is |
|---|---|
| `index.html` | Homepage: every course and its notes, with search |
| `catalog.js` | The list behind the homepage |
| `courses/` | One folder per course, plus `_template/note.html`, the page every note starts from |
| `AGENTS.md` | The instructions the AI follows |
| `assets/styles/` | The styles: one small file each, with the background and colors |
| `assets/` | The shared layout, taken from the Chem 220 final review |
| `tools/` | `check.py` checks the notes and styles, `structures.py` draws molecules |
