#!/usr/bin/env python3
"""Checks every note, catalog.js and the styles. Run it before committing: python3 tools/check.py"""
import json
import re
import sys
from datetime import date
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TEMPLATE = ROOT / "courses/_template/note.html"
CSS = re.sub(r"url\(.*?\)|/\*.*?\*/", "", (ROOT / "assets/note.css").read_text(encoding="utf-8"), flags=re.S)
CLASSES = set(re.findall(r"\.([A-Za-z][\w-]*)", CSS)) | {"dtable"}   # every class the shared style knows
CARDS = {"rv": "Review notes", "traps": "Traps", "practice": "Practice"}   # what every section should have
VOID = set("area base br col embed hr img input link meta source track wbr".split())
FIXED_COLOR = re.compile(r"(?:fill|stroke|color)\s*[:=]\s*[\"']?\s*(#[0-9a-f]{3,8}|rgb|black|white)", re.I)
VARS = "<style>@layer benzene{ :root{--ink:#121212;--muted:#5f6673;--surface:#ffffff;--line:#ebebeb;--move:#2f5d50;--arrow:#1f6fae} }</style>"


HINTS = []


class Note(HTMLParser):
    def __init__(self, text):
        super().__init__()
        self.stack, self.ids, self.errors, self.sections, self.questions, self.cards = [], [], [], [], [], []
        self.title = self.h1 = ""
        self.html, self.body = {}, {}
        self.feed(text)
        self.close()
        if self.stack:
            self.errors.append(f"<{self.stack[-1][0]}> is never closed")

    def error(self, message):
        self.errors.append(f"line {self.getpos()[0]}: {message}")

    def inside(self, name):
        return any(tag == name or name in classes for tag, classes in self.stack)

    def handle_starttag(self, tag, attrs, closed=False):
        attrs = {k: v or "" for k, v in attrs}
        classes = attrs.get("class", "").split()
        if tag in ("html", "body"):
            setattr(self, tag, attrs)
        if attrs.get("id"):
            if attrs["id"] in self.ids:
                self.error(f'id "{attrs["id"]}" is used twice')
            self.ids.append(attrs["id"])
        if not self.inside("svg") and tag != "svg":
            for name in set(classes) - CLASSES:
                self.error(f'class "{name}" is not in assets/note.css (see AGENTS.md)')
        if tag == "section" and "scope" not in classes:
            self.sections.append([attrs.get("id", ""), ""])
            self.cards.append(set())
        if self.cards:
            self.cards[-1] |= {CARDS[c] for c in classes if c in CARDS}
        if tag == "img" or (tag in ("script", "link", "iframe") and "//" in attrs.get("src", attrs.get("href", ""))):
            self.error(f"<{tag}> is not allowed: draw figures as inline SVG and load nothing from other sites")
        if any(FIXED_COLOR.search(f'{k}="{v}"') for k, v in attrs.items()):
            self.error(f"<{tag}> has a fixed color; use var(--ink), var(--move), var(--arrow), var(--muted) or var(--surface)")
        if "q" in classes:
            self.questions.append({"line": self.getpos()[0], "answer": "", "button": False})
        if "reveal" in classes and self.questions:
            self.questions[-1]["button"] = True
        if tag not in VOID and not closed:
            self.stack.append((tag, classes))

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs, closed=True)

    def handle_endtag(self, tag):
        if tag in VOID:
            return
        if not self.stack or self.stack[-1][0] != tag:
            self.error(f"</{tag}> does not match the open <{self.stack[-1][0] if self.stack else 'nothing'}>")
            while self.stack and any(t == tag for t, _ in self.stack) and self.stack[-1][0] != tag:
                self.stack.pop()
        if self.stack and self.stack[-1][0] == tag:
            self.stack.pop()

    def handle_data(self, data):
        if self.inside("title") and not self.inside("svg"):
            self.title += data
        if self.inside("h1"):
            self.h1 += data
        if self.inside("part") and self.sections:
            self.sections[-1][1] += data.strip()
        if self.inside("ans") and self.questions:
            self.questions[-1]["answer"] += data.strip()


def check_note(path, course=None, entry=None):
    text = path.read_text(encoding="utf-8")
    note = Note(text)
    errors = note.errors
    if path != TEMPLATE and "data-template" in note.body:
        errors.append("still marked as the template: remove data-template from <body> and replace the sample content")
    for line in ('<script src="../../assets/theme.js"></script>', '<link rel="stylesheet" href="../../assets/note.css">', '<script src="../../assets/note.js" defer></script>', VARS):
        if line not in text:
            errors.append(f"missing from <head>: {line}")
    if text.count("<style") > 1 or text.count("<script") > 2:
        errors.append("has its own <style> or <script>; the shared ones in assets/ are the only ones allowed")
    if not note.html.get("lang"):
        errors.append('<html> needs lang, such as lang="en"')
    if not note.sections:
        errors.append("has no sections")
    for n, (sid, number) in enumerate(note.sections, 1):
        if sid != f"s{n}" or number != str(n):
            errors.append(f'section {n} should have id "s{n}" and number {n}, but has "{sid}" and "{number}"')
    for q in note.questions:
        if not q["answer"] or not q["button"]:
            errors.append(f"line {q['line']}: question without {'an answer' if not q['answer'] else 'a Show answer button'}")
    if entry:
        if " ".join(note.h1.split()).lower() != entry.get("title", "").lower():
            errors.append(f'<h1> is "{note.h1.strip()}", but catalog.js calls the note "{entry.get("title")}"')
        if note.html.get("data-seal") != course.get("seal"):
            errors.append(f'data-seal should be "{course.get("seal")}", the seal of {course.get("name")}')
    for n, found in enumerate(note.cards, 1):
        missing = [c for c in CARDS.values() if c not in found]
        if missing:
            HINTS.append(f"{path.relative_to(ROOT)}: section {n} has no {' or '.join(missing)}")
    return errors


# ---------- styles: text on background, and the least contrast that is easy to read (3 is enough for lines and controls) ----------
READABLE = [(text, back, 4.5) for text, backs in {
    "ink": "bg surface side tint copy-bg", "muted": "bg surface side copy-bg", "move": "bg surface side tint",
    "copy": "surface copy-bg", "surface": "move copy"}.items() for back in backs.split()]
READABLE += [("arrow", "surface", 3), ("off", "bg", 3), ("off", "surface", 3), ("off", "side", 3)]


def contrast(a, b):
    def light(color):
        color = color.lstrip("#")
        color = "".join(c * 2 for c in color) if len(color) == 3 else color
        r, g, b = (((v / 255 + .055) / 1.055) ** 2.4 if v > 10 else v / 255 / 12.92 for v in bytes.fromhex(color[:6]))
        return .2126 * r + .7152 * g + .0722 * b
    low, high = sorted((light(a), light(b)))
    return (high + .05) / (low + .05)


def check_styles(add):
    """Every style in theme.js has a file that sets every color, readable in light and in dark."""
    listed = re.search(r"const STYLES = \{(.*?)\};", (ROOT / "assets/theme.js").read_text(encoding="utf-8"), re.S)
    ids = re.findall(r"^\s*['\"]?([a-z0-9-]+)['\"]?\s*:", listed.group(1), re.M) if listed else []
    if not ids:
        add("assets/theme.js", ["the list of styles is missing or empty"])
    page = CSS + (ROOT / "index.html").read_text(encoding="utf-8")
    needed = set(re.findall(r"var\(--([\w-]+)\)", page)) - set(re.findall(r"--([\w-]+):", CSS)) - {"c"} | {"move2", "plum", "kaki"}   # the last three are for drawings
    for path in sorted((ROOT / "assets/styles").glob("*.css")):
        if path.stem not in ids:
            add(path.relative_to(ROOT), ["not in the list at the top of assets/theme.js"])
    for sid in ids:
        path, errors = ROOT / f"assets/styles/{sid}.css", []
        if not path.is_file():
            add("assets/theme.js", [f'lists the style "{sid}", but assets/styles/{sid}.css does not exist'])
            continue
        css = re.sub(r"/\*.*?\*/", "", path.read_text(encoding="utf-8"), flags=re.S)
        for mode, start in (("light", r":root"), ("dark", r"\[data-theme=[\"']?dark[\"']?\]")):
            block = re.search(start + r"\s*\{([^}]*)\}", css)
            colors = dict(re.findall(r"--([\w-]+):\s*([^;]+);", block.group(1))) if block else {}
            missing = sorted(needed - set(colors) - ({"page"} if mode == "dark" else set()))
            if missing:
                errors.append(f"{mode}: does not set --{', --'.join(missing)}")
            for text, back, least in READABLE:
                pair = [colors.get(name, "").strip() for name in (text, back)]
                if all(re.fullmatch(r"#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})", c) for c in pair) and contrast(*pair) < least:
                    errors.append(f"{mode}: --{text} on --{back} is hard to see ({contrast(*pair):.1f}, needs {least})")
        add(path.relative_to(ROOT), errors)
    return len(ids)


def main():
    problems = {}
    add = lambda where, errors: errors and problems.setdefault(str(where), []).extend(errors)
    add("courses/_template/note.html", check_note(TEMPLATE))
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
                add(path.relative_to(ROOT), check_note(path, c, n))
            else:
                errors.append(f"courses/{cid}/{n.get('file')} is listed but does not exist")
        add("catalog.js", errors)
    for path in sorted((ROOT / "courses").glob("*/*")):
        if path.parent.name == "_template":
            continue
        if path.suffix != ".html":
            add(path.relative_to(ROOT), ["only notes belong here; keep course materials out of this public repo"])
        elif path not in listed:
            add(path.relative_to(ROOT), ["not listed in catalog.js"])
    styles = check_styles(add)
    for where, errors in problems.items():
        print(where, *(f"  - {e}" for e in errors), sep="\n")
    if HINTS:
        print("Worth a look (fine for a cheat sheet):", *(f"  - {h}" for h in HINTS), sep="\n")
    if problems:
        sys.exit(f"\n{sum(map(len, problems.values()))} problem(s) to fix")
    print(f"All good: {count} note(s) in {len(courses)} course(s), {styles} style(s)")


if __name__ == "__main__":
    main()
