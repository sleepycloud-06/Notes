# Notes

A self-study base for all my courses. I give course materials to an AI, and it writes study notes here: full explanations with drawings, worked examples, notes to copy by hand, and practice with hidden answers.

**Read the notes:** https://sleepycloud-06.github.io/Notes/

**New here?** Open **Settings** on any page and choose **How this study base works**. It explains how to study a chapter and what each page is for, in English or Chinese.

## Add a note

Attach the course materials in a chat with any AI that can write to this repo, and paste:

> Read AGENTS.md in the GitHub repo sleepycloud-06/Notes and follow it. Make a study note for [course, chapter] from the attached files and commit it.

For the days before an exam, ask for an "exam review" instead. That is a shorter note built around past exams.

This repo is public, so keep slides, exams and textbook files out of it. Attach them in the chat instead.

## See what belongs together

The **knowledge map** shows all notes and what connects them. Choose a point, and everything it belongs to stands around it, with the reason. The most useful lines run between two courses, such as from a rule in organic chemistry to the equation in physics that explains it. They also stand at the end of the card in each note.

I can add connections and points of my own. On the map, choose a point and press **Connect**. In a note, click a paragraph and choose the sign with the two links. These are kept with my marks, not in this repo.

The lines between the courses are written in `links.js`. An AI that adds a note also connects it. To get more of them, ask:

> Read "The knowledge map" in AGENTS.md in the GitHub repo sleepycloud-06/Notes and follow it. Look for more connections between [course] and [course].

## Switch or add a style

Open **Settings** on any page and choose one of the ten styles. The browser remembers it. Every style has a light and a dark side, and follows the device unless you set dark mode yourself.

Styles are separate from the notes, so a new one never changes a note. To get one, describe it to an AI that can write to this repo:

> Read "Adding a style" in AGENTS.md in the GitHub repo sleepycloud-06/Notes and follow it. Add a style that looks like [description].

## Chinese or English

Open **Settings** on any page and choose **English** or **中文**. This changes the menus, the notes with their questions and answers, and the words in the drawings. Math 185 and Computational Chemistry are in English only for now, and so are the reasons for the connections between courses. Marks, notes of your own, finished sections and answers belong to the paragraph, so they are there in both languages. The search finds words of both.

The Chinese of a note is a file of its own, `courses/<course>/zh/<note>.txt`. If a sentence sounds wrong, change it there, or tell an AI which one it is.

## The same marks and notes on every device

Stars, highlights, notes and connections of your own, new titles, finished sections and answered questions are kept in the browser. With sync, they are the same on all your devices. You set it up once:

1. Open **Settings** on any page and choose **Set up sync**. It leads you through three steps: make a private repository called `notes-sync`, make a key that opens only this repository, and paste the key.
2. To add your phone, choose **Connect another device** and point its camera at the code. For another computer, copy the link and open it there.

After that it works by itself. What you change goes out after a few seconds, and when you open a page or come back to it, it shows what you changed elsewhere. Without a connection, everything waits in the browser. If two devices wrote different notes on the same paragraph, both notes stay.

- The code, the link and the key open your marks and notes, so show them only to your own devices. To lock out a lost phone, delete the key on GitHub (Settings → Developer settings → Personal access tokens) and enter a new one on the devices you still have.
- Every earlier version is in the history of `notes-sync`.
- Style, dark mode, text size and language are chosen on each device.

## What is in here

| Path | What it is |
|---|---|
| `index.html` | Homepage: where you stopped, tools, what to review, and how far each course is |
| `study.html` | Key points, review, exam practice and marks across all notes |
| `map.html` | The knowledge map |
| `catalog.js` | The list behind the homepage |
| `links.js` | The connections between the courses, each with its reason |
| `outline.js`, `points.js`, `titles.js` | The sections and cards of every note, and their Chinese titles, written by `tools/check.py` |
| `courses/` | One folder per course, plus `_template/note.html`, the page every note starts from. The Chinese of the notes is in the folders called `zh`. |
| `labs/` | Programs that belong to a course, to download and run (so far for Computational Chemistry) |
| `AGENTS.md` | The instructions the AI follows |
| `assets/styles/` | The styles: one small file each, with letters, colors and background. Their pictures are drawn by `assets/plates.js`. |
| `assets/zh.js` | The menus, buttons and messages in Chinese |
| `assets/sync.js` | Keeps marks, notes and progress the same on all devices |
| `assets/help.js` | The intro under Help in the settings |
| `assets/` | The site itself: layout, index, and the scripts that draw structures from text |
| `tools/check.py` | Checks the notes and their Chinese, the catalog, the connections and the styles, and updates `outline.js`, `points.js` and `titles.js` |
