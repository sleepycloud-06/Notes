#!/usr/bin/env python3
"""The notebook pages: the short form of a note, to be copied by hand. AGENTS.md says how to write one ("The notebook").

    python3 tools/notebook.py read chem-221/ch9-nmr.html          the course note without its questions, each drawing with a number, and its terms in Chinese
    python3 tools/notebook.py make chem-221/ch9-nmr.html draft    makes courses/chem-221/notebook-ch9-nmr.html and its Chinese from a draft, and checks both
    python3 tools/notebook.py open chem-221/ch9-nmr.html          gives the draft of a page that exists, to change it and make it again
    python3 tools/notebook.py fig chem-221/ch9-nmr.html 2.2       gives the code of one drawing of the course note, to make a simpler one of it

A draft has the text of the page in the format of the notes, and under each line that has words its Chinese after "= ":

    lead: One sentence that holds the whole chapter.
    = 一句话说完整章。

    # 1
    ## What makes a signal?
    = 什么产生信号？
    - Spin ½ nuclei act like small **magnets**: {^1H}, {^13C}
    = 自旋 ½ 的原子核像小**磁铁**：{^1H}、{^13C}
    !fig 1.2
    !sum …
    = …

"# 1" stands for section 1 of the note: its title comes from there. "!fig 1.2" is the second drawing of section 1, with its caption, unless a "!cap" of its own follows
(an empty one leaves the caption out). The words in these drawings, and every other text that the note has as well, bring their Chinese along. For a word in a drawing
of your own, write ": the word" and "= its Chinese" below the drawing. A table row has its Chinese as a row: "= | … | … |"."""
import html
import re
import sys
from pathlib import Path

import zh as chinese

ROOT = Path(__file__).resolve().parent.parent
PRACTICE = re.compile(r"(exam-style|honors) problems$", re.I)   # a section of questions only: it has no sheet
WORDS = re.compile(r"[A-Za-z0-9À-ž∂Δαβγδεθλμνπρσφψω][^\s|]*")


def notebook_of(page):
    course, note = page.split("/")
    return f"{course}/notebook-{note}"


def pieces(source):
    """The lines of a note, a drawing with all of its lines as one: (section, number of the drawing or 0, the text, its caption or None)."""
    lines, i, section, drawn = source.split("---", 2)[2].split("\n"), 0, 0, 0
    while i < len(lines):
        line = lines[i].strip()
        test = (lambda row: row.strip().startswith("!draw ")) if line.startswith("!draw ") else (lambda row: row.strip() and not row.strip().startswith("!cap")) if line.startswith("<") and not line.startswith("<pre") else None
        if test:
            block = []
            while i < len(lines) and test(lines[i]):
                block.append(lines[i].strip() if line[0] == "!" else lines[i].rstrip())
                i += 1
            drawn += 1
            caption = None
            if i < len(lines) and lines[i].strip().startswith("!cap"):
                caption = lines[i].strip()[4:].strip()
                i += 1
            yield section, drawn, "\n".join(block), caption
            continue
        if line.startswith("<pre"):
            block = []
            while i < len(lines) and lines[i].strip():
                block.append(lines[i].rstrip())
                i += 1
            yield section, 0, "\n".join(block), None
            continue
        if line.startswith("# "):
            section, drawn = section + 1, 0
        if line:
            yield section, 0, lines[i].rstrip(), None
        i += 1


def front(source):
    return dict(re.findall(r"^(\w+):\s*(.+)$", source.split("---", 2)[1], re.M))


def sheets(source):
    """The sections of a note that have a sheet: the line of its title, and of the part that begins there."""
    out, part = [], ""
    for _, _, text, _ in pieces(source):
        if text.startswith("=== "):
            part = text
        elif text.startswith("# "):
            if not PRACTICE.search(text[2:].split(" | ")[0].strip()):
                out.append((text, part))
            part = ""
    return out


def figures(source):
    return {f"{section}.{n}": (text, caption) for section, n, text, caption in pieces(source) if n}


# ---------- reading a course note ----------
def shown(number, text, caption):
    """A drawing for the one who writes: what it shows, instead of its code."""
    if text.startswith("!draw "):
        out = f"[fig {number}]\n{text}"
    else:
        sizes = re.findall(r'<svg\b[^>]*?\bwidth="([\d.]+)"[^>]*?\bheight="([\d.]+)"', text)
        about = re.findall(r'aria-label="([^"]*)"', text)
        words = list(dict.fromkeys(html.unescape(re.sub(r"<[^>]+>", "", w)) for _, w in chinese.labels(text)))
        out = f"[fig {number}] " + "; ".join(f"{w} × {h}" for w, h in sizes) + "\n  shows: " + " // ".join(about) + "\n  words in it: " + " | ".join(words)
    return out + (f"\n  caption: {caption}" if caption else "")


def terms(page):
    """The words a note defines, with their Chinese, and those of its titles."""
    found = {}
    for english, zh in chinese.read(chinese.file_of(page)).items():
        for m in re.finditer(r"\*\*([^*]+)\*\*（([^（），*\u3400-\u9fff]*[A-Za-z][^（），*\u3400-\u9fff]*)(?:，(?:简称)?\s*\**([\w/]+)\**)?）", zh):
            found.setdefault(m[2].strip() + (f", {m[3]}" if m[3] else ""), m[1].strip())
    return found


def read(page, everything=False):
    source, info = chinese.source(page), front(chinese.source(page))
    print(f"{info['title']} ({page})\n{info.get('lead', '')}\n")
    kind, left_out, last = "", 0, sum(line.startswith("# ") for line in source.split("\n"))
    for section, n, text, caption in pieces(source):
        if text.startswith("# "):
            title = text[2:].split(" | ")[0].strip()
            kind = "problems" if PRACTICE.search(title) else ""
            print(f"\n# {section} {text[2:]}" if not kind else f"\n({title}: left out, it has no sheet)")
            continue
        if text.startswith("## "):
            kind = kind if kind == "problems" else "practice" if text.startswith("## [practice]") else "" if section else "start"
            if kind == "practice" and not everything:
                print("\n(questions left out)")
        if kind in ("problems", "practice", "start") and not (everything and kind == "practice"):
            continue
        print(shown(f"{section}.{n}", text, caption) if n else ("\n" + text if text.startswith("#") else text))
    if words := terms(page):
        print("\n---------- terms in the Chinese of this note ----------")
        print("; ".join(f"{en} = {zh}" for en, zh in words.items()))


# ---------- a draft ----------
CELLS = lambda row: [c.strip().replace("\\|", "|") for c in re.split(r"(?<!\\)\|", re.sub(r"^\||\|$", "", row.strip()))]


def halves(line, zh):
    """The texts of a line with their Chinese, cut the way the page cuts them."""
    line, zh = line.strip(), zh.strip()
    if line.startswith("|"):
        if re.match(r"\|\s*# ", line):
            bare = lambda row: re.sub(r"^\|?\s*(# )?|\s*\|\s*$", "", row).strip()
            return [(bare(line), bare(zh))]
        a, b = CELLS(line), CELLS(zh)
        if len(a) != len(b):
            raise ValueError(f"this row has {len(a)} cells, its Chinese {len(b)}")
        return list(zip(a, b))
    zh = re.sub(r"^(#{1,3} |- |\d+\. |!\w+ |: )", "", zh)
    line = re.sub(r"^(#{1,3} |- |\d+\. |!\w+ |: |(lead|title|kicker|src|sources): )", "", line) if not re.match(r"### [^:]+: ", line) else line.split(": ", 1)[1]
    cut = " | " if " | " in line and " | " in zh else " :: " if " :: " in line else None
    if cut is None:
        return [(line.split(" | ")[0].strip(), zh)]
    if cut not in zh:
        raise ValueError(f"its Chinese needs{cut}as well")
    return [(a.strip(), b.strip()) for a, b in zip(line.split(cut, 1), zh.split(cut, 1))]


def parse(draft):
    """(the lines of a draft without the Chinese, the pairs, what cannot be read)."""
    lines, pairs, errors, last = [], {}, [], None
    for number, raw in enumerate(draft.split("\n"), 1):
        raw = re.sub(r"^\s*- (?=[^:|]+ :: )", "", raw)   # a labelled line, such as "Rate :: …", is no item of a list
        line = raw.strip()
        if re.match(r"= ", line):
            line = re.sub(r"(\\\(.*?\\\)|\*{2,3}[^*].*?\*{2,3})|\*([^*]+)\*", lambda m: m[2] if m[2] and re.search(r"[\u3400-\u9fff]", m[2]) and m[2] not in ("叔", "仲") else m[0], line)   # Chinese words have no italics. A star in a formula stays
            if last is None:
                errors.append(f"line {number}: a Chinese line without an English one above it")
                continue
            try:
                for english, zh in halves(last, line[2:]):
                    if english and zh and english != zh:
                        if pairs.get(english, zh) != zh:
                            errors.append(f"line {number}: “{english[:50]}” is {zh[:30]} here, but {pairs[english][:30]} above; a text has one Chinese on the whole page")
                        pairs[english] = zh
            except ValueError as e:
                errors.append(f"line {number}: {e}")
            last = None
        else:
            if line and not re.fullmatch(r"\|[\s|:-]+\|", line):
                last = line
            if not re.match(r": \S", line):   # a word of a drawing stands there only for its Chinese
                lines.append(raw.rstrip())
    return lines, pairs, errors


def make(page, draft):
    import check
    source, info = chinese.source(page), front(chinese.source(page))
    own, figs, titles = chinese.read(chinese.file_of(page)), figures(source), sheets(source)
    lines, pairs, errors = parse(draft)
    lead = next((m[1].strip() for line in lines if (m := re.match(r"lead:\s*(.+)", line))), "")
    kicker = lambda words, note, book: words.replace(note, book) if note in words else f"{words} · {book}"
    title = kicker(info["kicker"], "Study note", "Notebook")
    pairs[title] = kicker(own.get(info["kicker"], info["kicker"]), "学习笔记", "手写笔记")
    body, section, blank = [], 0, lambda: body and body[-1] and body.append("")
    i = 0
    while i < len(lines):
        line = lines[i].strip()
        i += 1
        if m := re.match(r"# (\d+)?", line):
            section += 1
            if m[1] and int(m[1]) != section or section > len(titles):
                errors.append(f"“{line}”: the sheets are the sections 1 to {len(titles)} of the note, in this order")
                continue
            heading, part = titles[section - 1]
            blank()
            body += [part, ""] if part else []
            body += [heading, ""]
        elif not section:
            if line and not line.startswith(("lead:", "---", "title:", "kicker:", "src:", "sources:")):
                errors.append(f"“{line[:50]}” stands before the first sheet")
        elif m := re.match(r"!fig (\d+\.\d+)$", line):
            if m[1] not in figs:
                errors.append(f"there is no drawing {m[1]}; section {m[1].split('.')[0]} has {sum(k.split('.')[0] == m[1].split('.')[0] for k in figs)}")
                continue
            code, caption = figs[m[1]]
            if i < len(lines) and lines[i].strip().startswith("!cap"):
                caption = lines[i].strip()[4:].strip()
                i += 1
            blank()
            body += [code] + ([f"!cap {caption}"] if caption else []) + [""]
        else:
            if line.startswith("## ") or line.startswith("!sum"):
                blank()
            if line or (body and body[-1]):
                body.append(lines[i - 1].rstrip() if line.startswith("- ") or lines[i - 1].startswith("  ") else line)
    if section != len(titles):
        errors.append(f"the draft has {section} sheets, the note needs {len(titles)}")
    head = (ROOT / "courses" / page).read_text(encoding="utf-8").split("<body>")[0]
    head = re.sub(r"</title>", " (notebook)</title>", head)
    text = "\n".join(["---", f"title: {info['title']}", f"kicker: {title}", f"lead: {lead}", "---", "", *body]).rstrip() + "\n"
    book = notebook_of(page)
    path = ROOT / "courses" / book
    path.write_text(f'{head}<body>\n<div class="shell"><main><script type="text/note">\n{text}</script></main></div>\n</body>\n</html>\n', encoding="utf-8")
    chinese.texts.cache_clear()
    known = [t for _, t in chinese.texts(book)]
    for t in [t for t in pairs if t not in known]:   # a label of a drawing with one part in bold or italics
        for whole in (k for k in known if k.startswith("<") and html.unescape(re.sub(r"<[^>]+>", "", k)) == t and k.count("</") == 1):
            pairs[whole] = whole.replace(html.escape(t, quote=False), pairs[t]) if html.escape(t, quote=False) in whole else pairs[t]
            pairs.pop(t, None)
            break
    chinese.write(book, {t: pairs.get(t) or own.get(t, "") for t in known if pairs.get(t) or own.get(t)})
    # ---------- what came out ----------
    found = {}
    check.check_notebook(path, lambda where, wrong: wrong and found.setdefault(str(where), []).extend(wrong), page)
    errors += [e for wrong in found.values() for e in wrong] + chinese.check(book)[0]
    errors += [f"no Chinese for “{t}”" for t in dict.fromkeys(t for what, t in chinese.texts(book) if chinese.needs(what, t)) if not (pairs.get(t) or own.get(t))]
    errors += [f"the pair “{t[:60]}” belongs to nothing on the page" for t in pairs if t not in known]
    other = [f"“{t[:50]}” is {zh[:30]} here, but {own[t][:30]} in the note" for t, zh in pairs.items() if own.get(t, zh) != zh and t in known]
    print(f"{path.relative_to(ROOT)}: {len(titles)} sheets")
    total = 0
    for n, ((words, cards, long), hints) in enumerate(zip(sizes(text), looks(text)), 1):
        total += words
        hints = [f"“{line[:60]}…” is long ({k} words)" for line, k in long] + hints + ([f"{words} words are more than one handwritten page"] if words > 450 else [])
        print(f"  sheet {n}: {words} words, {cards} cards" + "".join(f"\n      {hint}" for hint in hints))
    print(f"  together {total} words; the note teaches with {sum(w for w, _, _ in sizes(source, True))}")
    if other:
        print("\n".join(["Is another word right here?"] + [f"  - {o}" for o in other]))
    print("\n".join(["To correct:"] + [f"  - {e}" for e in errors]) if errors else "No problems found.")
    return not errors


def sizes(source, note=False):
    """For each section: its words, its cards, and the lines that are too long to copy."""
    out, kind = [], ""
    for _, drawing, text, caption in pieces(source):
        if text.startswith("# "):
            if PRACTICE.search(text[2:].split(" | ")[0].strip()):
                break
            out.append([0, 0, []])
        elif text.startswith("## "):
            kind = text
            if out:
                out[-1][1] += 1
        if not out or note and kind.startswith("## [practice]"):
            continue
        words = len(WORDS.findall(re.sub(r"\\\(.*?\\\)|\\\[.*?\\\]", " X ", (caption or "") if drawing else "" if text.startswith("<") else text)))
        out[-1][0] += words
        if words > 24 and not text.startswith("|") and not drawing:
            out[-1][2].append((text.strip(), words))
    return [tuple(row) for row in out]


def looks(source):
    """For each sheet, what the guide in AGENTS.md would have otherwise."""
    out, cues, framed, last = [], 0, 0, ""

    def close():
        if out:
            out[-1] += [f"{framed} red frames (!copy): keep them for what to know by heart"] if framed > 3 else []
            out[-1] += ["its last question is not “Don't mix up”"] if last != "Don't mix up" else []
    for _, drawing, text, _ in pieces(source):
        line = text.strip()
        if line.startswith("# "):
            close()
            out.append([])
            framed, last = 0, ""
        elif not out or drawing:
            continue
        elif line.startswith("## "):
            last = line[3:].split(" | ")[0].strip()
            if len(last.split()) > 9:
                out[-1].append(f"“{last}” is long for the margin")
        elif line.startswith("!copy"):
            framed += 1
        elif not re.match(r"(- |\d+\. |!|\||### |=== |---$|<|\\\[|.* :: )", line) and not text.startswith(" "):
            out[-1].append(f"“{line[:50]}…” is a paragraph: make lines of it")
    close()
    return out


# ---------- a page that exists, as a draft ----------
def open_page(page):
    book, source = notebook_of(page), chinese.source(page)
    own, note, numbers = chinese.read(chinese.file_of(book)), chinese.read(chinese.file_of(page)), {code: (n, caption) for n, (code, caption) in figures(source).items()}
    info = front(chinese.source(book))
    say = lambda text: own.get(text)
    out = [f"lead: {info.get('lead', '')}"] + ([f"= {say(info['lead'])}"] if say(info.get("lead", "")) else [])
    section = 0
    for _, drawing, text, caption in pieces(chinese.source(book)):
        line = text.strip()
        if line.startswith("# "):
            section += 1
            out += ["", f"# {section}"]
            continue
        if line.startswith("=== "):
            continue
        if drawing:
            number, was = numbers.get(text, (None, None))
            out.append(f"!fig {number}" if number else text)
            if caption != was or not number and caption:
                out.append(f"!cap {caption or ''}".rstrip())
                if caption and say(caption):
                    out.append(f"= {say(caption)}")
            if not number:
                words = [w for row in text.split("\n") for _, w in (chinese.drawing(row.strip()[6:]) if text.startswith("!draw") else [])] or [w for _, w in chinese.labels(text)]
                for word in dict.fromkeys(words):
                    if say(word) and not note.get(word):
                        out += [f": {word}", f"= {say(word)}"]
            continue
        if line.startswith("## "):
            out.append("")
        out.append(text)
        if text.startswith("<") or re.fullmatch(r"\|[\s|:-]+\|", line):
            continue
        if line.startswith("|"):
            if re.match(r"\|\s*# ", line):
                bare = re.sub(r"^\|\s*# |\s*\|\s*$", "", line).strip()
                if say(bare):
                    out.append(f"= | # {say(bare)} |")
            elif any(say(c) for c in CELLS(line)):
                out.append("= | " + " | ".join((say(c) or c).replace("|", "\\|") for c in CELLS(line)) + " |")
            continue
        bare = line.split(": ", 1)[1] if re.match(r"### [^:]+: ", line) else re.sub(r"^(#{1,3} |- |\d+\. |!\w+ )", "", line)
        if " :: " in bare:
            a, b = (s.strip() for s in bare.split(" :: ", 1))
            if say(a) or say(b):
                out.append(f"= {say(a) or a} :: {say(b) or b}")
        elif say(bare.split(" | ")[0].strip()):
            out.append(f"= {say(bare.split(' | ')[0].strip())}")
    print("\n".join(out))


if __name__ == "__main__":
    what, page = (sys.argv[1:3] + ["", ""])[:2]
    if what not in ("read", "make", "open", "fig") or not (ROOT / "courses" / page).is_file() or what in ("make", "fig") and len(sys.argv) != 4:
        sys.exit(__doc__)
    if what == "read":
        read(page, "--all" in sys.argv)
    elif what == "open":
        open_page(page)
    elif what == "fig":
        print("\n!cap ".join(part for part in figures(chinese.source(page)).get(sys.argv[3], ("There is no such drawing.", None)) if part))
    else:
        sys.exit(0 if make(page, Path(sys.argv[3]).read_text(encoding="utf-8")) else 1)
