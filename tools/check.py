#!/usr/bin/env python3
"""Checks every note and its Chinese, catalog.js, links.js and the styles, and brings outline.js, points.js and titles.js up to date. Run it before committing: python3 tools/check.py
Notes are read the way assets/note.js reads them. With RDKit installed (pip install rdkit), structures are checked too."""
import difflib
import json
import re
import shutil
import subprocess
import sys
import xml.etree.ElementTree as ET
from datetime import date
from html.parser import HTMLParser
from pathlib import Path

import notebook   # tools/notebook.py: the short form of a note, to be copied by hand
import zh as chinese   # tools/zh.py: the Chinese of the notes

try:
    from rdkit import Chem, RDLogger
    RDLogger.DisableLog("rdApp.*")
    import layouts   # tools/layouts.py: how a structure lies
    import stereo   # tools/stereo.py: does the stereochemistry hold together?
except ImportError:
    Chem = None

ROOT = Path(__file__).resolve().parent.parent
TEMPLATE = ROOT / "courses/_template/note.html"
CSS = re.sub(r"url\(.*?\)|/\*.*?\*/", "", (ROOT / "assets/note.css").read_text(encoding="utf-8"), flags=re.S)
CLASSES = set(re.findall(r"\.([A-Za-z][\w-]*)", CSS))   # every class the shared style knows
HEAD = ('<script src="../../assets/theme.js"></script>', '<link rel="stylesheet" href="../../assets/note.css">',
        '<script src="../../assets/note.js" defer></script>')
COLORS = "ink muted move arrow surface move2 plum kaki".split()   # the colors a drawing may use
FIXED_COLOR = re.compile(r"(?:fill|stroke|color)\s*[:=]\s*[\"']?\s*(#[0-9a-f]{3,8}|rgb|black|white)", re.I)
VOID = set("area base br col embed hr img input link meta source track wbr".split())
SPECIAL = re.compile(r"(#{1,3} |=== |---$|\? |: |!\w|- |\d+\. |\||<|\S.* :: )")   # lines that end a paragraph
TEX = re.compile(r"\\\((.*?)\\\)|\\\[(.*?)\\\]")
HINTS = []


# ---------- one line of text ----------
def check_text(text):
    """Math, formulas and bold that are not closed."""
    errors, text = [], re.sub(r"`[^`]+`", "", text)
    for m in TEX.finditer(text):
        tex = re.sub(r"\\[{}\\]", "", m.group(1) or m.group(2) or "")
        if tex.count("{") != tex.count("}"):
            errors.append(f"a brace is not closed in the math {m.group(0)[:50]}")
        if len(re.findall(r"\\left\b", tex)) != len(re.findall(r"\\right\b", tex)):
            errors.append(f"\\left and \\right do not match in the math {m.group(0)[:50]}")
        if re.findall(r"\\begin\{(\w+\*?)\}", tex) != re.findall(r"\\end\{(\w+\*?)\}", tex)[::-1]:
            errors.append(f"\\begin and \\end do not match in the math {m.group(0)[:50]}")
        if re.search(r"\\[cd]frac\b", tex):
            errors.append(f"\\cfrac and \\dfrac do not fit the text; use a slash, or \\frac between \\[ and \\]: {m.group(0)[:50]}")
        if m.group(1) and re.search(r"(?<!\\)[,.;:，。；：]\s*$", tex):
            errors.append(f"the comma or period goes after the \\): {m.group(0)[-50:]}")
    rest = TEX.sub(" ", text)
    if re.search(r"\\[()\[\]]", rest):
        errors.append(f"math is not closed: {text[:60]}")
    elif re.search(r"\$[^$]*\\[a-z]+[^$]*\$", rest):
        errors.append(f"math needs \\( and \\) instead of dollar signs: {text[:60]}")
    elif rest.count("{") != rest.count("}"):
        errors.append(f"a brace is not closed: {text[:60]}")
    if len(re.findall(r"\*\*", rest)) % 2:
        errors.append(f"bold is not closed: {text[:60]}")
    return errors


# ---------- drawings ----------
def check_drawing(text):
    """What assets/draw.js could not draw, or None."""
    text = re.sub(r"\s//\s.*$", "", text).strip()
    if text.count("{") != text.count("}"):
        return "a brace is not closed"
    kind, words = text.split()[0] if text else "", re.sub(r"\{[^}]*\}\s*$", "", text).split()[1:]
    if kind == "newman":
        options = dict(w.partition("=")[::2] for w in words)
        if any(len(options.get(side, "").split(",")) != 3 for side in ("front", "back")):
            return "front= and back= need three groups each"
    elif kind == "chair":
        wrong = [w for w in words if not re.fullmatch(r"[1-6][ud]=.+|flip|num|H", w)]
        return f"cannot read {wrong[0]}" if wrong else None
    elif kind == "energy":
        wrong = [w for w in words if not re.fullmatch(r"\d>\d:.+|-?[\d.]+(:.+)?|/", w)]
        points = " ".join(words).split(" / ")[0].split()
        spans = [int(n) for w in words for n in re.findall(r"^(\d)>(\d):", w) for n in n]
        if wrong or max(spans, default=0) >= len([w for w in points if ">" not in w.split(":")[0]]):
            return f"cannot read {wrong[0]}" if wrong else "a height difference points past the end of the curve"
    elif kind == "ir":
        wrong = [b for b in re.sub(r"\{[^}]*\}\s*$", "", text[2:]).split(";") if not re.match(r"\s*\d+(\s|$)", b)]
        return f"cannot read the band {wrong[0].strip()}" if wrong else None
    elif kind == "orbital":
        if not words or words[0] not in "s p sp3 sp2 sp sigma pi ethene ethyne cation".split():
            return f"there is no orbital picture called {' '.join(words[:1])}"
    else:
        return check_scheme(text)


# groups written as letters, such as [OTs], [Ph], [PPh3+] and [SnBu3•]: the same ones as in assets/draw.js
GROUP = re.compile(r"\[(?:R[′″]?|Ar|Ph|Me|Et|Ac|Ts|Bn|Nu|LG|EWG|EDG|N3|[EGLMXYZ]|(?:Si|Sn|Mg|Zn|Li|[BCNOPS])(?!H\d?[+−•-]?\])[A-Z][\w′″]*)([+−-]?)•?\]")


def check_places(mol, places):
    """Places given with `at`: one for every atom, and not those of the mirror image."""
    if len(places) != mol.GetNumAtoms():
        return f"has {mol.GetNumAtoms()} atoms, but there are {len(places)} places"
    if not any(place.count(",") > 1 for place in places):
        return   # a flat drawing gets its wedges from draw.js
    seen, shape = Chem.Mol(mol), Chem.Conformer(mol.GetNumAtoms())
    shape.Set3D(True)
    for i, place in enumerate(places):
        shape.SetAtomPosition(i, ([float(v) for v in place.split(",")] + [0.0])[:3])
    seen.RemoveAllConformers()
    seen.AddConformer(shape)
    Chem.AssignStereochemistryFrom3D(seen)
    if any(a.GetChiralTag() != Chem.ChiralType.CHI_UNSPECIFIED for a in mol.GetAtoms()) and Chem.MolToSmiles(seen) != Chem.MolToSmiles(mol):
        return f"looks like {Chem.MolToSmiles(seen)} in these places"


def check_scheme(text):
    """Molecules and reactions: can the SMILES be read, and do the curved arrows point at atoms that exist?"""
    sizes, curved, sides, steps = [], None, [[]], []
    for token in re.findall(r"[^\s{}]+(?:\{[^{}]*\})?|\{[^{}]*\}", text):
        head, _, inner = token.partition("{")
        if head == "|":
            curved = []
        elif curved is not None:
            curved += [head] if head != "half" else []   # arrows for single electrons
        elif head in ("->", "<->", "<=>", "=>"):
            steps.append(head)
            sides.append([])
        elif head != "+":
            size = None
            sides[-1].append(head)
            STRUCTURES.add(head)
            if Chem:
                params = Chem.SmilesParserParams()
                params.removeHs = False
                mol = Chem.MolFromSmiles(GROUP.sub(lambda m: f"[*{m[1].replace('−', '-')}]", head), params)
                if mol is None:
                    return f"cannot read the structure {head}"
                size = mol.GetNumAtoms()
                for words in re.findall(r"(?:^|;)\s*(?:lp|tag|mark|show|new)\s+([^;]+)", inner.rstrip("}")):
                    atoms = [int(n) for w in words.split(",") for n in re.findall(r"\d+", w.split(":")[0])]
                    if max(atoms, default=0) >= size:
                        return f"{head} has no atom {max(atoms)}"
                if (places := re.search(r"(?:^|;)\s*at\s+([^;]+)", inner.rstrip("}"))) and (wrong := check_places(mol, places[1].split())):
                    return f"{head} {wrong}"
                words = "; ".join(part for part in map(str.strip, inner.rstrip("}").split(";")) if not chinese.OPTION.match(part))
                if wrong := stereo.caption(head, words):
                    return f"{head} {wrong}"
            sizes.append(size)
    if not sizes:
        return "there is no structure in it"
    for arrow in curved or []:
        end = r"\d+:\d+(?:-\d+|\+\d+:\d+)?"   # an atom, a bond, or the place between two atoms: 0:1+1:0
        if not re.fullmatch(rf"{end}>{end}(?:~-?[\d.]+)?", arrow):
            return f"cannot read the curved arrow {arrow}"
        for mol, *atoms in ([int(x) if x else None for x in m] for m in re.findall(r"(\d+):(\d+)(?:-(\d+))?", arrow.split("~")[0])):
            if mol >= len(sizes):
                return f"the curved arrow {arrow} needs a structure number {mol}"
            if sizes[mol] and max(a or 0 for a in atoms) >= sizes[mol]:
                return f"the curved arrow {arrow} points at an atom that structure {mol} does not have"
    if Chem and "racem" not in text and "epimer" not in text:
        for sign, left, right in zip(steps, sides, sides[1:]):
            for one, two in ((a, b) for a in left for b in right if sign != "<->"):
                if stereo.turned(one, two):
                    return f"a stereocenter turns over between {one} and {two}, although nothing happens at it"


class Markup(HTMLParser):
    """HTML written straight into a note: drawings and figure grids."""
    def __init__(self, text):
        super().__init__()
        self.stack, self.errors = [], []
        self.feed(text)
        self.close()
        if self.stack:
            self.errors.append(f"<{self.stack[-1]}> is never closed")

    def handle_starttag(self, tag, attrs, closed=False):
        attrs = {k: v or "" for k, v in attrs}
        if tag in ("img", "script", "style", "link", "iframe"):
            self.errors.append(f"<{tag}> is not allowed: draw figures as inline SVG and load nothing from other sites")
        if tag == "svg" and not all(attrs.get(k) for k in ("width", "height", "viewbox", "aria-label")):
            self.errors.append("a drawing needs width, height, viewBox and an aria-label")
        if "svg" not in self.stack and tag != "svg":
            self.errors += [f'class "{c}" is not in assets/note.css' for c in set(attrs.get("class", "").split()) - CLASSES]
        styles = " ".join(f'{k}="{v}"' for k, v in attrs.items() if k != "aria-label")
        unknown = set(re.findall(r"var\(--([\w-]+)\)", styles)) - set(COLORS)
        if FIXED_COLOR.search(styles) or unknown:
            self.errors.append(f"<{tag}> has a color that not every style has; use var(--{'), var(--'.join(COLORS)})")
        if tag not in VOID and not closed:
            self.stack.append(tag)

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs, closed=True)

    def handle_endtag(self, tag):
        if tag not in VOID and (not self.stack or self.stack.pop() != tag):
            self.errors.append(f"</{tag}> does not match the open tag")


# ---------- a whole note ----------
def read_note(path, add, needed=("title", "kicker", "lead", "sources")):
    """The front matter, and every line of the note with the place it comes from."""
    page, name = path.read_text(encoding="utf-8"), path.relative_to(ROOT)
    found = re.search(r'<script type="text/note"([^>]*)>(.*?)</script>', page, re.S)
    missing = [line for line in HEAD if line not in page]
    if missing or not found or page.count("<script") != 3 or "<style" in page:
        add(name, [f"missing from <head>: {line}" for line in missing] or
            ['the text goes inside one <script type="text/note">, and the page has no other scripts or styles of its own (copy the template)'])
    if not re.search(r"<html[^>]* lang=", page):
        add(name, ['<html> needs lang, such as lang="en"'])
    if not found:
        return {}, []
    first = page[:found.start(2)].count("\n") + 1
    lines = [(name, first + n, line) for n, line in enumerate(found.group(2).split("\n"))]
    for part in (re.search(r'data-parts="([^"]*)"', found.group(1)) or ["", ""])[1].split():
        file = path.parent / part
        if file.is_file() and re.fullmatch(r"[a-z0-9-]+/[a-z0-9-]+\.md", part):
            PARTS.add(file)
            where = file.relative_to(ROOT)
            lines += [(where, n, line) for n, line in enumerate(file.read_text(encoding="utf-8").split("\n"), 1)]
        else:
            add(name, [f"data-parts lists {part}, " + ("but the file does not exist" if not file.is_file() else "but names look like ch3/1-acids.md")])
    marks = [n for n, (_, _, line) in enumerate(lines) if line.strip() == "---"][:2]
    if len(marks) < 2:
        add(name, ["needs a title, kicker, lead and sources between two lines of ---"])
        return {}, []
    info = {m[1]: m[2] for _, _, line in lines[marks[0]:marks[1]] if (m := re.match(r"(\w+):\s*(.+)", line))}
    info["seal"] = (re.search(r'data-seal="([^"]*)"', page) or ["", ""])[1]
    add(name, [f"needs a line “{key}: …” at the top" for key in needed if not info.get(key)])
    add(name, [e for key in ("title", "lead", "src", "sources") for e in check_text(info.get(key, ""))])
    return info, lines[marks[1] + 1:]


PARTS, SAMPLE, STRUCTURES = set(), set(), set()   # section files that a note uses, the template's own sentences, and every structure in a drawing


def check_note(path, add, course=None, entry=None, book=False):
    info, lines = read_note(path, add, *([("title", "kicker", "lead")] if book else []))
    if not info:
        return
    if path == TEMPLATE:
        SAMPLE.update(s for _, _, line in lines if len(s := line.strip()) > 40 and not re.match(r"## (\[|Common |Before )", s))
    ids, links, sections, i = {"scope"}, [], [], 0   # sections: [where, cards, kinds of cards]
    kind, question, answered, drawn = "", None, True, False
    copied = 0

    def close():
        if question and not answered:
            add(question[0], [f"line {question[1]}: this question has no answer (a line that starts with “: ”)"])

    while i < len(lines):
        file, number, line = lines[i][0], lines[i][1], lines[i][2].strip()
        i += 1
        if not line:
            drawn = False
            continue
        here = lambda *errors: add(file, [f"line {number}: {e}" for e in errors if e])
        copied += path != TEMPLATE and line in SAMPLE
        mark, _, rest = line.partition(" ")
        rest = rest.strip()
        was_drawn, drawn = drawn, False

        if line.startswith("<"):   # a drawing or a figure grid runs to the next empty line (a caption also ends a drawing)
            block = [line]
            while i < len(lines) and lines[i][2].strip() and not (line.startswith("<svg") and lines[i][2].strip().startswith("!cap ")):
                block.append(lines[i][2])
                i += 1
            markup = "\n".join(block)
            here(*Markup(markup).errors)
            for svg in re.findall(r"<svg.*?</svg>", markup, re.S):
                try:
                    ET.fromstring(svg.replace("&nbsp;", " "))
                except ET.ParseError as e:
                    here(f"a drawing cannot be read: {e}")
            here(*check_text(re.sub(r"<svg.*?</svg>|<[^>]+>", " ", markup, flags=re.S).replace("\n", " ")))
            drawn = line.startswith("<svg")
            continue
        if mark == "!draw":
            here(f"this drawing does not work: {problem}" if (problem := check_drawing(rest)) else "")
            drawn = True
            continue
        if line.startswith("|") or line == "!copy":   # a table
            rows = [] if line == "!copy" else [line]
            while i < len(lines) and lines[i][2].strip().startswith("|"):
                rows.append(lines[i][2].strip())
                i += 1
            cells = [len(re.split(r"(?<!\\)\|", row.strip("|"))) for row in rows if not re.match(r"\|\s*# ", row)]
            if len(rows) < 3 or not re.fullmatch(r"[\s|:-]+", rows[1]):
                here("“!copy” on its own line needs a table right below it" if not rows else "a table needs a head, a line |---| and at least one row")
            elif len(set(cells)) > 1:
                here("the rows of this table do not have the same number of cells (write \\| for a bar inside a cell)")
            for row in rows:
                here(*check_text(row))
            continue

        # a paragraph or a list item may go on in the next lines
        while i < len(lines) and lines[i][2].strip() and (re.match(r"\s{2,}(?!- )\S", lines[i][2]) if re.match(r"- |\d+\. ", line) else not SPECIAL.match(line) and not SPECIAL.match(lines[i][2].strip())):
            line += " " + lines[i][2].strip()
            i += 1
        here(*check_text(line))
        links += [(file, number, target) for target in re.findall(r"\]\(#([\w-]+)\)", line)]

        if mark == "===":
            close()
            question = None
            ids.add(f"part{sum(x.startswith('part') for x in ids) + 1}")
            here("a part looks like “=== Part 1 · Ch. 1–3 | Title”" if " | " not in rest else "")
        elif mark == "#":
            close()
            question, kind = None, ""
            sections.append([(file, number), 0, set()])
            ids.add(f"s{len(sections)}")
        elif mark == "##":
            close()
            question = None
            kind = (re.match(r"\[(copy|practice)\]", rest) or ["", ""])[1]
            if sections:
                sections[-1][1] += 1
                sections[-1][2].add(kind)
                ids.add(f"s{len(sections)}-c{sections[-1][1]}")
        elif mark == "?":
            close()
            question, answered = (file, number), False
            here("a question belongs in a “## [practice] …” card" if kind != "practice" else "")
        elif mark == ":" and kind == "practice":
            here("an answer without a question" if not question else "a second answer to the same question" if answered else "")
            answered = True
        elif mark == "!cap":
            here("a caption goes on the line right below a drawing" if not was_drawn else "")
        elif mark.startswith("!") and mark not in ("!eq", "!copy", *(["!sum"] if book else [])):
            here(f"there is no “{mark}”: use !draw, !cap, !eq or !copy")
    close()
    for file, number, target in links:
        if target not in ids and not target.startswith("answer-"):
            add(file, [f"line {number}: the link #{target} leads nowhere"])
    if book:
        return info

    name = path.relative_to(ROOT)
    if not sections:
        add(name, ["has no sections (a section starts with “# Title”)"])
    for (file, number), _, kinds in sections:
        lacks = [word for kind, word in (("copy", "“In your notebook”"), ("practice", "“Check yourself”")) if kind not in kinds]
        if lacks and path != TEMPLATE:
            HINTS.append(f"{file}: the section at line {number} has no {' or '.join(lacks)} card")
    if copied:
        add(name, [f"{copied} line(s) of the template's sample text are left"])
    if entry:
        plain = lambda s: re.sub(r"[*{}_^]", "", " ".join(s.split())).lower()
        if plain(info.get("title", "")) != plain(entry.get("title", "")):
            add(name, [f'the title is "{info.get("title")}", but catalog.js calls the note "{entry.get("title")}"'])
        if info["seal"] != course.get("seal"):
            add(name, [f'data-seal should be "{course.get("seal")}", the seal of {course.get("name")}'])


# ---------- the notebook: one sheet for each section of a note ----------
def check_notebook(path, add, page):
    """The sheets have the titles of the sections of the note, in the same order, and each one has cards and ends with its one line."""
    name = path.relative_to(ROOT)
    info = check_note(path, add, book=True)
    if not info:
        return
    own, note = chinese.source(notebook.notebook_of(page)), chinese.source(page)
    wanted = [line for line, _ in notebook.sheets(note)]
    errors = [f"the title is “{info['title']}”, but the note is called “{title}”"] if info["title"] != (title := notebook.front(note)["title"]) else []
    found, last = [], ""
    for _, drawing, text, _ in notebook.pieces(own):
        if text.startswith("# "):
            found.append([text, 0, 0])
        elif text.startswith("## [") or text.startswith("? ") or text.startswith(": "):
            errors.append(f"“{text[:50]}”: a notebook has no questions with answers, and no card in a red frame (frame a formula or a table with !copy)")
        elif found:
            found[-1][1] += text.startswith("## ")
            found[-1][2] += text.startswith("!sum ")
        elif text.startswith("## "):
            errors.append(f"“{text[:50]}” stands before the first sheet")
        last = text
    titles = [title for title, _, _ in found]
    if titles != wanted:
        wrong = next((i for i, (a, b) in enumerate(zip(titles + [""] * len(wanted), wanted)) if a != b), len(wanted))
        errors.append(f"sheet {wrong + 1} should be “{wanted[wrong] if wrong < len(wanted) else 'none'}”, but is “{titles[wrong] if wrong < len(titles) else 'missing'}”")
    errors += [f"sheet {n}: " + "; ".join(e) for n, (_, cards, sums) in enumerate(found, 1) if (e := (["no cards"] if not cards else []) + ([f"{sums} lines with !sum, one is needed"] if sums != 1 else []))]
    add(name, errors)


# ---------- styles: text on background, and the least contrast that is easy to read (3 is enough for lines and controls) ----------
READABLE = [(text, back, 4.5) for text, backs in {
    "ink": "bg surface side tint copy-bg", "muted": "bg surface side tint copy-bg", "move": "bg surface side",
    "copy": "surface copy-bg", "surface": "copy c1 c2 c3 c4 c5 c6 c7", **{f"c{n}": "bg surface side tint" for n in range(1, 8)}}.items() for back in backs.split()]
READABLE += [("arrow", "surface", 3), ("off", "bg", 3), ("off", "surface", 3), ("off", "side", 3)]


def contrast(a, b):
    def light(color):
        color = color.lstrip("#")
        color = "".join(c * 2 for c in color) if len(color) == 3 else color
        r, g, b = (((v / 255 + .055) / 1.055) ** 2.4 if v > 10 else v / 255 / 12.92 for v in bytes.fromhex(color[:6]))
        return .2126 * r + .7152 * g + .0722 * b
    low, high = sorted((light(a), light(b)))
    return (high + .05) / (low + .05)


def blend(a, b, part):
    """What color-mix(in srgb, a part%, b) gives."""
    pair = [bytes.fromhex(c.lstrip("#")) for c in (a, b)]
    return "#" + "".join(f"{round(x * part + y * (1 - part)):02x}" for x, y in zip(*pair))


def check_styles(add):
    """Every style in theme.js has a file that sets every color, readable in light and in dark."""
    listed = re.search(r"const STYLES = \{(.*?)\};", (ROOT / "assets/theme.js").read_text(encoding="utf-8"), re.S)
    ids = re.findall(r"^\s*['\"]?([a-z0-9-]+)['\"]?\s*:", listed.group(1), re.M) if listed else []
    if not ids:
        add("assets/theme.js", ["the list of styles is missing or empty"])
    drawn = set(re.findall(r"^    (\w+)\(r\b", (ROOT / "assets/plates.js").read_text(encoding="utf-8"), re.M))
    unknown = set(re.findall(r"\[[^\[\]]*,\s*'([\w-]+)'\]", listed.group(1))) - drawn if listed else set()
    if unknown:
        add("assets/theme.js", [f"names a picture that plates.js does not draw: {', '.join(sorted(unknown))}"])
    page = CSS + (ROOT / "index.html").read_text(encoding="utf-8")
    needed = set(re.findall(r"var\(--([\w-]+)\)", page)) - set(re.findall(r"--([\w-]+):", CSS)) - {"c", "hue", "fig", "bar"} | {"move2", "plum", "kaki"}   # the last three are for drawings
    for path in sorted((ROOT / "assets/styles").glob("*.css")):
        if path.stem not in ids:
            add(path.relative_to(ROOT), ["not in the list at the top of assets/theme.js"])
    for sid in ids:
        path, errors = ROOT / f"assets/styles/{sid}.css", []
        if not path.is_file():
            add("assets/theme.js", [f'lists the style "{sid}", but assets/styles/{sid}.css does not exist'])
            continue
        css, me = re.sub(r"/\*.*?\*/", "", path.read_text(encoding="utf-8"), flags=re.S), rf'\[data-style="{sid}"\]'
        rules = re.sub(r"@import[^\n]*", "", css)
        for selector in re.findall(r"(?:^|[{}])\s*([^{}@]+?)\s*\{", rules):   # the settings show all styles at once, so none may speak for the others
            if any(f'[data-style="{sid}"]' not in part for part in re.sub(r"\([^()]*(?:\([^()]*\)[^()]*)*\)", "", selector).split(",")):
                errors.append(f'the rule "{" ".join(selector.split())[:60]}" does not start with [data-style="{sid}"]')
        for mode, start in (("light", me), ("dark", rf'\[data-theme="dark"\]{me}[^{{}}]*?')):
            block = re.search(start + r"\s*\{([^}]*)\}", css)
            colors = {name: value.strip() for name, value in re.findall(r"--([\w-]+):\s*([^;]+);", block.group(1))} if block else {}
            missing = sorted(needed - set(colors) - ({"page"} if mode == "dark" else set()))
            if missing:
                errors.append(f"{mode}: does not set --{', --'.join(missing)}")
            solid = lambda name: colors.get(name, "") if re.fullmatch(r"#[0-9a-fA-F]{6}", colors.get(name, "")) else None
            pairs = [(f"--{text}", solid(text), f"--{back}", solid(back), least) for text, back, least in READABLE if not (text == "surface" and f"{back}-fill" in colors)]
            share = colors.get("pale-mix") or share if mode == "dark" else colors.get("pale-mix") or re.search(r"--pale-mix:\s*([\d.]+%)", CSS).group(1)
            for n in range(1, 8):
                fill = solid(f"c{n}-fill") or solid(f"c{n}")
                if f"c{n}-fill" in colors:
                    pairs.append((f"--c{n}-on", solid(f"c{n}-on"), f"--c{n}-fill", fill, 4.5))
                if fill and solid("surface"):
                    pairs.append((f"--c{n}", solid(f"c{n}"), "a chosen row in that color", blend(fill, solid("surface"), float(share.rstrip("%")) / 100 * .8), 4.5))
            for text, a, back, b, least in pairs:
                if a and b and contrast(a, b) < least:
                    errors.append(f"{mode}: {text} on {back} is hard to see ({contrast(a, b):.1f}, needs {least})")
        add(path.relative_to(ROOT), errors)
    return len(ids)


# ---------- the scripts of the site ----------
PARSE = "const fs = require('fs'), vm = require('vm'); for (const f of process.argv.slice(1)) try { new vm.Script(fs.readFileSync(f, 'utf8'), { filename: f }); } catch (e) { console.log(`${f}\\t${e.message}, line ${/:(\\d+)\\n/.exec(e.stack)?.[1]}`); }"


def check_scripts(add):
    """Every script can be read (needs Node), and every file in assets/ is kept for reading without a connection."""
    if node := shutil.which("node"):
        scripts = [str(p) for p in [*sorted((ROOT / "assets").glob("*.js")), ROOT / "sw.js"]]
        for line in subprocess.run([node, "-e", PARSE, *scripts], capture_output=True, text=True).stdout.splitlines():
            file, why = line.split("\t")
            add(Path(file).relative_to(ROOT), [f"the browser cannot read this script, so every page with it stays empty: {why}"])
    files = {p.name for p in (ROOT / "assets").glob("*.*")} - {"plates.js"}   # that one and the styles come from styleFiles() in theme.js
    lists = re.findall(r"\[([^\[\]]*)\]\.map\(\(f\) => `assets/\$\{f\}`\)", (ROOT / "assets/study.js").read_text(encoding="utf-8"))
    kept = {name for names in lists for name in re.findall(r"'([^']+)'", names)}
    add("assets/study.js", [f"the list at the top does not have assets/{name}, so it is missing without a connection" for name in sorted(files - kept)]
        + [f"the list at the top has assets/{name}, but there is no such file" for name in sorted(kept - files)])


# ---------- the words of the site, in English and in Chinese ----------
def check_words(add):
    """Everything the scripts say has its Chinese in zh.js, with the same {names}, and zh.js holds nothing that is no longer said."""
    code = {p.name: p.read_text(encoding="utf-8") for p in sorted((ROOT / "assets").glob("*.js")) if p.name != "zh.js"}
    try:
        chinese = json.loads((ROOT / "assets/zh.js").read_text(encoding="utf-8").split("window.CHINESE =", 1)[1].strip().rstrip(";"))
    except (OSError, IndexError, ValueError) as e:
        return add("assets/zh.js", [f"cannot be read: {e}"])
    said = {name: "theme.js" for name in re.findall(r":\s*\['([^']+)'", code["theme.js"].split("};")[0])}   # the names of the styles
    for name, text in code.items():
        said |= {words.replace("\\'", "'"): name for words in re.findall(r"\bsay\('((?:[^'\\]|\\.)*)'", text)}
        said |= {"{n} " + noun: name for noun in re.findall(r"\bplural\(.*?, '(\w+)'\)", text)}
        bare = re.findall(r"(?:\bbutton\(|\btoast\(|\b(?:label|title|placeholder): |\.(?:title|textContent) = )'([A-Z][a-z][^']*)'", text)
        add(f"assets/{name}", [f'"{words}" is only in English: write say(\'{words}\') and add the Chinese to assets/zh.js' for words in bare])
    names, everything = lambda words: set(re.findall(r"\{(\w+)\}", words)), "".join(code.values())
    errors = [f'has no Chinese for "{words}", from {name}' for words, name in said.items() if words not in chinese]
    errors += [f'"{words}", from {name}, mixes English and Chinese' for words, name in said.items() if re.search(r"[\u3400-\u9fff]", words)]
    errors += [f'"{words}" needs the same {{names}} in both languages' for words, zh in chinese.items() if names(words) != names(zh)]
    errors += [f'"{words}" is no longer said anywhere' for words in chinese if words not in said and words[0] != "#" and f'"{words}"' not in everything and f"{words}:" not in everything]   # "# …" is a heading of the notes
    add("assets/zh.js", errors)


# ---------- outline.js: the sections of every note, so that the homepage can show progress without loading the notes ----------
# ---------- points.js: also their cards, and which of them refer to each other, for the map ----------
SHARED = re.compile(r"\[|(common (confusions|mistakes)|traps|before you go on|the plan of this lecture|why these steps|how to use this (paper|section)|what (earns the points|the keys look for))$", re.I)   # cards that every note has: no points of their own


def sections_of(path):
    """The sections and cards of a note, numbered the way assets/build.js numbers them: [title, questions, cards, text], with [title, text] for a card."""
    source = path.read_text(encoding="utf-8")
    found = re.search(r'<script type="text/note"([^>]*)>(.*?)</script>', source, re.S)
    parts = (re.search(r'data-parts="([^"]*)"', found.group(1)) or ["", ""])[1].split()
    text = "\n".join([found.group(2)] + [(path.parent / p).read_text(encoding="utf-8") for p in parts])
    sections, kind, markup = [], "", False
    for line in text.split("---", 2)[2].splitlines():
        line = line.strip()
        markup = bool(line) and (markup or line.startswith("<"))   # a drawing or a program runs to the next empty line
        here = None if not sections else sections[-1][2][-1] if sections[-1][2] else sections[-1]
        if markup or line.startswith("!draw"):
            continue
        if line.startswith("# "):
            sections.append([line[2:].strip().split(" | ")[0].strip(), 0, [], ""])
            kind = ""
        elif line.startswith("## "):
            kind = line[3:].strip()
            if sections:
                sections[-1][2].append([kind.split(" | ")[0].strip(), ""])
        elif here:
            here[-1] += line + "\n"
            if line.startswith("? ") and kind.startswith("[practice]"):
                sections[-1][1] += 1
    return sections


def exam(title):
    return int(bool(re.search("exam", title, re.I)))


LINK = re.compile(r"\[([^\]]*)\]\(([^)\s]+)\)")
MENTION = re.compile(r"\b(?:([A-Z][a-z]+ \w+), )?(Unit|Chapter|Honors)s? (\d+(?:(?:, | and |, and | to |–)\d+)*)(?:, section (\d+))?")
EMPTY = re.compile(r"(used in|used for|go to|see|see also|more about|more problems|explained from|example|from|in)\b[^a-z]*", re.I)   # a sentence that says no more than where to look


def whole(words):
    """A sentence without a bracket at its start or its end whose partner stands in another sentence."""
    for a, b in ("()", "（）"):
        if words.startswith(a) and words.count(a) > words.count(b):
            words = words[1:]
        if words.endswith(b) and not words.endswith("\\)") and words.count(b) > words.count(a):
            words = words[:-1]
    return words


def sentence(line, start, end):
    """The sentence of a line that holds a reference, without the marks of its links, if it says why the two belong together."""
    if line.startswith("|"):   # only this cell of the table
        left, right = line.rfind("|", 0, start) + 1, line.find("|", end)
        line, start, end = line[left:right], start - left, end - left
    ends = [m.end() for m in re.finditer(r"(?<=[a-z0-9)}\]*”])[.!?]\)? +(?=[^a-z])|[。！？](?!$)", line) if m.end() <= start or m.start() >= end]
    ends = [e for e in ends if line[:e].count("\\(") == line[:e].count("\\)") and line[:e].count("\\[") == line[:e].count("\\]")]
    first, last = max([e for e in ends if e <= start], default=0), min([e for e in ends if e >= end], default=len(line))
    words = LINK.sub(r"\1", re.sub(r"^(- |\d+\. |: |\? |!\w+ |\*\*(Why|Use|Used|So|Note):\*\* )+", "", line[first:last].strip())).strip()
    if words.count("**") % 2:
        words = words.replace("**", "")
    said = MENTION.sub("", EMPTY.sub("", LINK.sub("", line[first:last])))
    return whole(words) if len(re.findall(r"[A-Za-z]{2,}|[\u3400-\u9fff]{2}", said)) > 5 and len(words) <= 300 else ""


def in_chinese(words, link, numbers, table):
    """The Chinese of a sentence of a note that refers to something, or "": the sentence that has the same link or names the same number."""
    for english, zh in table.items():
        if zh and words in (plain := LINK.sub(r"\1", english)) or zh and words == plain.replace("**", ""):
            break
    else:
        return ""
    marked = lambda s: s.count("**") % 2 or s.replace("**", "").count("*") % 2   # bold or italics is still open
    cuts = [m.end() for m in re.finditer(r"[。！？][”’）]*", zh) if not (zh.startswith("*", m.end()) and marked(zh[:m.end()]))]   # what is bold in front of a sentence stays with it, as in English
    parts = [zh[a:b] for a, b in zip([0, *cuts], [*cuts, len(zh)]) if zh[a:b].strip()]
    named = re.compile("|".join(rf"(?<!\d){n}(?!\d)" for n in numbers)) if numbers else None
    best = [s for s in parts if link and link in s] or [s for s in parts if named and named.search(LINK.sub(r"\1", s)) and re.search("单元|章|荣誉", s)] or (parts if len(zh) <= 140 else [])
    said = LINK.sub(r"\1", (best[0] if len(best) == 1 or link else "".join(best)).strip())
    return whole(said.replace("**", "") if said.count("**") % 2 else said) if len(said) <= 200 else ""


def references(page, sections, pages, codes, table):
    """What a note refers to: [section, card, page, section, card, the sentence that does it, and its Chinese], where 0 stands for the whole
    section or note."""
    found, numbers = {}, {(other.split("/")[0], m[1] == "honors", int(m[2])): other for other in pages if (m := re.search(r"/(unit|ch|chapter|week|lecture|honors)-?(\d+)", other))}
    for s, (_, _, cards, own) in enumerate(sections, 1):
        for c, line in ((c, line) for c, text in enumerate([own] + [card[1] for card in cards]) for line in text.splitlines()):
            targets = []
            for link in LINK.finditer(line):
                there, _, spot = link[2].partition("#")
                m = re.search(r"([a-z0-9-]+/[a-z0-9-]+\.html)$", there.split("?")[0])
                to = page if not there else m[1] if m and m[1] in pages else None
                at = re.fullmatch(r"s(\d+)(?:-c(\d+))?", spot)
                if to and (to != page or at):
                    targets.append((link, to, int(at[1]) if at else 0, int(at[2] or 0) if at else 0))
            for name in MENTION.finditer(LINK.sub(lambda link: " " * len(link[0]), line)):   # named without a link
                named = {int(n) for n in re.findall(r"\d+", name[3])} | {n for a, b in re.findall(r"(\d+)(?: to |–)(\d+)", name[3]) for n in range(int(a), int(b))}
                others = [numbers.get((codes.get(name[1], page.split("/")[0]), name[2] == "Honors", n), page) for n in sorted(named)]
                targets += [(name, other, int(name[4] or 0) if len(others) == 1 else 0, 0) for other in others if other != page]
            for where, *to in targets:
                if to != [page, s, c] and to != [page, s, 0]:
                    key, words = (s, c, *to), sentence(line, *where.span())
                    if not found.get(key) or (words and re.search(r"[\u3400-\u9fff]", found[key][0])):   # English, if there is a choice
                        found[key] = (words, in_chinese(words, where[2] if where.re is LINK else "", re.findall(r"\d+", where[3]) if where.re is MENTION else [], table) if words else "")
    return [[*key, *(words[:1] if words[0] and not words[1] else words if words[0] else [])] for key, words in sorted(found.items())]


def write(name, text):
    file = ROOT / name
    if not file.is_file() or file.read_text(encoding="utf-8") != text:
        file.write_text(text, encoding="utf-8")
        print(f"{name} was brought up to date: commit it together with the note.")


def write_titles(courses, add):
    """titles.js: the Chinese of every title of a note, a section or a card, for the pages that show titles of other notes."""
    titles, tables = {}, {}
    for page in (f"{c['id']}/{n['file']}" for c in courses for n in c["notes"]):
        tables[page] = table = chinese.read(chinese.file_of(page))
        for what, text in chinese.texts(page):
            if what in ("title", "part", "section", "card") and table.get(text):
                if titles.setdefault(text, table[text]) != table[text]:
                    add(chinese.file_of(page).relative_to(ROOT), [f"the title “{text}” is {table[text]} here, but {titles[text]} in another note"])
    write("titles.js", "/* The Chinese titles of all notes, sections and cards, for the homepage, the knowledge map and the links between notes. It only loads\n"
          "   while the site is in Chinese. tools/check.py writes this file from the files in courses/<course>/zh. Do not edit it by hand. */\n"
          f"window.TITLES = {{\n" + ",\n".join(f"{json.dumps(k, ensure_ascii=False)}: {json.dumps(v, ensure_ascii=False)}" for k, v in titles.items()) + "\n};\n")
    return tables


def check_chinese(courses, add):
    """Every text of a note has its Chinese, with the same formulas and links, and so has what catalog.js says about it."""
    for c in courses:
        empty = {}
        for page in [page for n in c["notes"] for page in (f"{c['id']}/{n['file']}", *([notebook.notebook_of(f"{c['id']}/{n['file']}")] if n.get("notebook") else []))]:
            errors, missing = chinese.check(page)
            add(chinese.file_of(page).relative_to(ROOT), errors)
            if missing:
                empty[page] = missing
        if empty:
            HINTS.append(f"courses/{c['id']}/zh: {sum(empty.values())} text(s) have no Chinese yet, in " + ", ".join(p.split("/")[1] for p in empty)
                         + f" (python3 tools/zh.py {next(iter(empty))} lists those of one note)")
        if without := [n["file"] for n in c["notes"] if not n.get("zh")] + ([] if c.get("zh") and (c.get("termZh") or not c.get("term")) else ["the course itself"]):
            HINTS.append(f"catalog.js, {c['id']}: the Chinese (“zh”, “termZh”) is missing for " + ", ".join(without))


def write_outline(courses, tables):
    pages = {f"{c['id']}/{n['file']}": sections_of(ROOT / "courses" / c["id"] / n["file"]) for c in courses for n in c["notes"]}
    codes = {c.get("code", "").split(" / ")[0]: c["id"] for c in courses}   # "Chem 220, Chapter 5" in a note of another course
    table = lambda rows: ",\n".join(f"{json.dumps(page)}: {json.dumps(found, ensure_ascii=False, separators=(',', ':'))}" for page, found in rows.items())
    write("outline.js", "/* The sections of every note: title, number of questions, and 1 for exam-style problems.\n"
          "   tools/check.py writes this file. Do not edit it by hand. */\n"
          f"window.OUTLINE = {{\n{table({page: [[title, n, exam(title)] for title, n, _, _ in found] for page, found in pages.items()})}\n}};\n")
    points = {page: [[title, exam(title), ["" if SHARED.match(card) else card for card, _ in cards]] for title, _, cards, _ in found] for page, found in pages.items()}
    write("points.js", "/* For the map. POINTS: the sections of every note with 1 for exam-style problems, and the titles of their cards (\"\" for one that every\n"
          "   section has). REFERENCES: which of them name each other, as section, card, note, section, card, and the sentence, also in Chinese; 0 stands for all of it.\n"
          "   tools/check.py writes this file. Do not edit it by hand. */\n"
          f"window.POINTS = {{\n{table(points)}\n}};\nwindow.REFERENCES = {{\n{table({page: references(page, found, pages, codes, tables[page]) for page, found in pages.items()})}\n}};\n")
    return points


# ---------- structures.json: how every structure lies, so that no page has to load RDKit ----------
def write_structures():
    """One that stands there stays as it is, so a drawing never moves because RDKit has changed. One that no note uses leaves."""
    file = ROOT / "structures.json"
    known = json.loads(file.read_text(encoding="utf-8")) if file.is_file() else {}
    if not Chem:
        if missing := len(STRUCTURES - known.keys()):
            HINTS.append(f"structures.json: {missing} new structure(s) are not in it, because that needs RDKit (pip install rdkit); until then their pages work them out themselves, slowly")
        return
    found = {smiles: known.get(smiles) or layouts.layout(smiles) for smiles in sorted(STRUCTURES)}
    pack = lambda value: json.dumps(value, ensure_ascii=False, separators=(",", ":"))
    write("structures.json", "{\n" + ",\n".join(f"{pack(smiles)}:{pack(places)}" for smiles, places in found.items() if places) + "\n}\n")


# ---------- links.js: the connections between courses ----------
def check_links(points, add):
    """Every connection has a reason and two ends that exist, in two different courses."""
    try:
        links = json.loads((ROOT / "links.js").read_text(encoding="utf-8").split("window.LINKS =", 1)[1].strip().rstrip(";"))
    except (OSError, IndexError, ValueError) as e:
        return add("links.js", [f"cannot be read: {e}"])
    spots, seen, errors = {}, set(), []
    for page, sections in points.items():
        spots[page] = 0
        for title, exam, cards in sections:
            for end in [] if exam else [f"{page} | {title}"] + [f"{page} | {title} | {card}" for card in cards if card]:
                spots[end] = spots.get(end, 0) + 1
    for link in links:
        ends = [link.get("from", ""), link.get("to", "")]
        errors += [f"there is no {end}" + ("; is it " + near[0] + "?" if (near := difflib.get_close_matches(end, spots, 1)) else "") for end in ends if end not in spots]
        errors += [f"{end} stands there twice, so nobody can tell which one is meant" for end in ends if spots.get(end, 0) > 1]
        if ends[0].split("/")[0] == ends[1].split("/")[0]:
            errors.append(f"{ends[0]} and {ends[1]} are in the same course: write a link into the note instead")
        if tuple(sorted(ends)) in seen:
            errors.append(f"{ends[0]} and {ends[1]} are connected twice")
        seen.add(tuple(sorted(ends)))
        errors += check_text(link.get("why", "")) if link.get("why", "").strip() else [f"{ends[0]} and {ends[1]}: say why they belong together"]
        errors += [f"{ends[0]} and {ends[1]}: {e}" for e in chinese.compare(link.get("why", ""), link["zh"])] if link.get("zh") else []
    if missing := sum(not link.get("zh") for link in links):
        HINTS.append(f"links.js: {missing} connection(s) need “zh”, the reason in Chinese")
    add("links.js", errors)


def main():
    problems = {}
    add = lambda where, errors: errors and problems.setdefault(str(where), []).extend(errors)
    check_note(TEMPLATE, add)
    listed, courses, count = set(), [], 0
    try:
        source = (ROOT / "catalog.js").read_text(encoding="utf-8")
        courses = json.loads(source.split("window.CATALOG =", 1)[1].strip().rstrip(";"))["courses"]
    except (IndexError, KeyError, ValueError) as e:
        add("catalog.js", [f"cannot be read: {e}"])
    ids, seals = [c.get("id") for c in courses], [c.get("seal") for c in courses]
    for c in courses:
        cid, errors = c.get("id", ""), []
        if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", cid) or ids.count(cid) > 1:
            errors.append(f'course id "{cid}" must be unique, in lowercase letters, digits and hyphens')
        if not c.get("name") or "code" not in c or "term" not in c:
            errors.append(f'course "{cid}" needs a name, a code and a term ("" is fine for the last two)')
        if len(c.get("seal") or "") != 1 or seals.count(c.get("seal")) > 1:
            errors.append(f'course "{cid}" needs a seal: one character that no other course uses')
        for n in c.get("notes", []):
            path = ROOT / "courses" / cid / n.get("file", "?")
            count += 1
            listed.add(path)
            if not n.get("title") or not n.get("covers"):
                errors.append(f"{cid}/{n.get('file')} needs a title and a covers line")
            try:
                date.fromisoformat(n.get("updated", ""))
            except ValueError:
                errors.append(f"{cid}/{n.get('file')}: updated must be a date like 2026-12-21")
            if path.is_file():
                check_note(path, add, c, n)
            else:
                errors.append(f"courses/{cid}/{n.get('file')} is listed but does not exist")
            page = f"{cid}/{n.get('file', '?')}"
            book = ROOT / "courses" / notebook.notebook_of(page)
            if path.is_file() and book.is_file():
                listed.add(book)
                check_notebook(book, add, page)
            if bool(n.get("notebook")) != book.is_file():
                errors.append(f"{page} has " + (f'"notebook": true, but {book.name} does not exist' if n.get("notebook") else f'a page {book.name}, so it needs "notebook": true'))
        add("catalog.js", errors)
    for path in sorted((ROOT / "courses").glob("*/*.html")):
        if path not in listed and path != TEMPLATE:
            add(path.relative_to(ROOT), ["not listed in catalog.js"])
            check_note(path, add)
    for path in sorted((ROOT / "courses").glob("**/*")):   # after the notes, which say what section files they use
        if path.parent.name == "zh" and path.with_suffix(".html").name in {p.name for p in path.parent.parent.glob("*.html")}:
            continue
        if path.is_file() and path != TEMPLATE and path not in PARTS and not (path.suffix == ".html" and path.parent.parent.name == "courses"):
            add(path.relative_to(ROOT), ["no note uses this file; keep course materials out of this public repo"])
    styles = check_styles(add)
    check_scripts(add)
    check_words(add)
    try:
        check_links(write_outline(courses, write_titles(courses, add)), add)
        check_chinese(courses, add)
        write_structures()
    except (OSError, AttributeError, KeyError, IndexError) as e:   # the problem itself is already in the list
        print(f"outline.js, points.js and titles.js were not updated: {e}")
    for where, errors in problems.items():
        print(where, *(f"  - {e}" for e in errors), sep="\n")
    if HINTS:
        print("Worth a look (fine for a cheat sheet):", *(f"  - {h}" for h in HINTS), sep="\n")
    if not Chem and any("!draw" in p.read_text(encoding="utf-8") for p in PARTS | listed if p.is_file()):
        print("Structures were not checked: that needs RDKit (pip install rdkit)")
    if problems:
        sys.exit(f"\n{sum(map(len, problems.values()))} problem(s) to fix")
    print(f"All good: {count} note(s) in {len(courses)} course(s), {styles} style(s)")


if __name__ == "__main__":
    main()
