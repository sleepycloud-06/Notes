#!/usr/bin/env python3
"""The Chinese of the notes. Every note has a file courses/<course>/zh/<note>.txt with its texts in pairs:

    A **Brønsted acid** gives away a proton.
    = **布朗斯特酸**（Brønsted acid）给出一个质子。

The first line is a text exactly as the note has it, the second one its Chinese. Lines that start with // are remarks.

    python3 tools/zh.py chem-220/ch3-acids.html

brings the file of one note up to date: what has no Chinese yet stands in it with an empty “= ”, to be filled in, and what is no longer
in the note goes to the end, where it helps with the texts that were changed. check.py uses this file to say what is missing."""
import json
import re
import sys
from functools import cache
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SPECIAL = re.compile(r"(#{1,3} |=== |---$|\? |: |!\w|- |\d+\. |\||<|\S.* :: )")   # lines that end a paragraph, as in assets/build.js
MARK = re.compile(r"(#{1,3}|===|\?|:|!\w+)(?:\s+(.*))?$")
PLAIN = re.compile(r"(in your notebook|review notes)$", re.I)
SAID = re.compile(r"(^| · )(drawings first, then the why|what to write down by hand|the lecture in short|the steps|the record of this lab|the rules behind these questions)$", re.I)
OPTION = re.compile(r"(lp|tag|mark|show|new|flip|rot|all|ts|at(?=\s+-?[\d.]))(?:\s+(.*))?$")
CJK = re.compile(r"[\u3400-\u9fff]")
TEX = re.compile(r"\\\(.*?\\\)|\\\[.*?\\\]")
LINK = re.compile(r"\]\(([^)\s]+)\)")
OLD = "// No longer in the note"


def source(page):
    """The text of a note: from its page and its section files."""
    path = ROOT / "courses" / page
    found = re.search(r'<script type="text/note"([^>]*)>(.*?)</script>', path.read_text(encoding="utf-8"), re.S)
    parts = (re.search(r'data-parts="([^"]*)"', found.group(1)) or ["", ""])[1].split()
    return "\n".join([found.group(2)] + [(path.parent / p).read_text(encoding="utf-8") for p in parts])


# ---------- what a note says, text by text, cut the way assets/build.js and assets/bilingual.js cut it ----------
def drawing(code):
    """The words in the description of a drawing: captions, what stands on arrows, the labels of a curve or a spectrum."""
    label = re.search(r"\s//\s(.*)$", code)
    code = re.sub(r"\s//\s.*$", "", code).strip()
    kind = re.match(r"(newman|chair|energy|ir|orbital)\b", code)
    if kind:
        body, caption = re.fullmatch(r"(.*?)(?:\{([^{}]*)\}\s*)?", code).groups()
        if kind[1] == "energy":
            yield from (("label", w.replace("~", " ")) for w in re.findall(r"\s(?:-?[\d.]+|\d>\d):(\S+)", body))
        elif kind[1] == "ir":
            yield from (("label", m[1]) for band in body[2:].split(";") if (m := re.match(r"\s*\d+(?:\s+(?:broad|sharp|strong|medium|weak))*\s+(?!(?:broad|sharp|strong|medium|weak)\b)(\S.*?)\s*$", band)))
        if caption:
            yield "caption", caption.strip()
    else:
        for token in re.finditer(r"(?<=\s)\|(?=\s)|([^\s{}]*)\{([^{}]*)\}", code):
            if token[0] == "|":   # after it come the curved arrows
                break
            head, inner = token.groups()
            if re.fullmatch(r"<->|<=>|->|=>", head):
                yield from (("arrow", s.strip()) for half in inner.split("|") for s in re.split(r"\s+/\s+", half) if s.strip())
                continue
            parts = [s.strip() for s in inner.split(";") if s.strip()]
            yield from (("label", word.split(":")[1].strip()) for s in parts if s.startswith("tag ") for word in s[4:].split(",") if ":" in word)
            if caption := "; ".join(s for s in parts if not OPTION.match(s)):
                yield "caption", caption
    if label:
        yield "caption", label[1].strip()


def labels(html):
    """The labels of a drawing written as SVG or HTML, and what stands below it."""
    for tag, words in re.findall(r'(<text\b[^>]*>|<div class="lab">|<figcaption>)(.*?)(?=</(?:text|div|figcaption)>)', html, re.S):
        yield ("label" if tag.startswith("<text") else "caption"), " ".join(words.split())


@cache
def texts(page):
    """Every text of a note in its order: (what it is, the English)."""
    lines, out = source(page).split("\n"), []
    i = next(k for k, line in enumerate(lines) if line.strip() == "---") + 1

    def add(what, text):
        if text:
            out.append((what, text))

    def cut(s):
        k = s.find(" | ")
        return (s, "") if k < 0 else (s[:k].strip(), s[k + 3:].strip())

    def run(test):
        nonlocal i
        got = []
        while i < len(lines) and test(lines[i]):
            got.append(lines[i])
            i += 1
        i -= 1
        return got

    def items(rows):
        got = []
        for row in rows:
            if got and not re.match(r"(\s*- |\d+\. )", row):
                got[-1] += " " + row.strip()
            else:
                got.append(row)
        for row in got:
            add("item", row.strip()[2:] if re.match(r"\s+- ", row) else re.sub(r"^(- |\d+\. )", "", row))

    def table(rows):
        for n, row in enumerate(row.strip() for row in rows):
            if re.match(r"\|\s*# ", row) and n > 1:
                add("cell", re.sub(r"^\|\s*# |\|\s*$", "", row).strip())
            elif n != 1:
                for cell in re.split(r"(?<!\\)\|", re.sub(r"^\||\|$", "", row)):
                    add("cell", cell.strip().replace("\\|", "|"))

    front = {}
    while lines[i].strip() != "---":
        if m := re.match(r"(\w+):\s*(.+)$", lines[i]):
            front[m[1]] = m[2]
        i += 1
    for what in ("kicker", "title", "lead", "src"):
        add(what, front.get(what))
    i += 1
    kind = ""
    while i < len(lines):
        line = lines[i].strip()
        m = MARK.match(line)
        mark, rest = (m[1], m[2] or "") if m else ("", "")
        title, note = cut(rest)
        if not line or line == "---":
            pass
        elif mark == "===":
            add("aside", title)
            add("part", note)
        elif mark == "#":
            add("section", title)
            add("aside", note)
            kind = ""
        elif mark == "##":
            kind = (re.match(r"\[(copy|practice)\]", title) or ["", ""])[1]
            called = re.sub(r"^\[\w+\]\s*", "", title)
            if kind == "copy" and PLAIN.match(called):   # its remark is the title, if it says something of its own
                words = re.match(r"([\d.]+(?= · |$))?(?: · )?(.*)$", SAID.sub("", note))[2]
                add("card", called)
                add("card", words[:1].upper() + words[1:])
            else:
                add("card", called)
                add("aside", note)
        elif mark == "###" and kind == "copy":
            add("heading", re.sub(r" \(wide\)$", "", title))
        elif mark == "###":
            label, name = re.match(r"(?:([^:]+):\s+)?(.+)$", title).groups()
            add("aside", label)
            add("heading", name)
            add("aside", note)
        elif mark == "?":
            add("question", title)
            add("aside", note)
        elif mark == ":":   # the rest of the line is read again, as the start of the answer
            lines[i] = rest
            out.append(("answer", ""))
            continue
        elif mark == "!draw":
            for row in run(lambda row: re.match(r"\s*!draw ", row)):
                for found in drawing(row.strip()[6:]):
                    add(*found)
            if i + 1 < len(lines) and re.match(r"\s*!cap ", lines[i + 1]):
                i += 1
                add("caption", lines[i].strip()[5:].strip())
        elif line.startswith("<svg"):
            for found in labels("\n".join(run(lambda row: row.strip() and not re.match(r"\s*!cap ", row)))):
                add(*found)
            if i + 1 < len(lines) and re.match(r"\s*!cap ", lines[i + 1]):
                i += 1
                add("caption", lines[i].strip()[5:].strip())
        elif mark == "!eq" or (mark == "!copy" and rest):
            add("formula", rest)
        elif mark == "!sum":
            add("text", rest)
        elif mark == "!copy" or line.startswith("|"):
            i += mark == "!copy"
            table(run(lambda row: row.strip().startswith("|")))
        elif line.startswith("- "):
            items(run(lambda row: re.match(r"(\s*- |\s{2,}\S)", row)))
        elif re.match(r"\d+\. ", line):
            items(run(lambda row: re.match(r"(\d+\. |\s{2,}\S)", row)))
        elif re.match(r"\S.*? :: ", line):
            for row in run(lambda row: " :: " in row):
                k = row.index(" :: ")
                add("term", row[:k].strip())
                add("meaning", row[k + 4:].strip())
        elif line.startswith("<"):
            for found in labels("\n".join(run(lambda row: row.strip()))):
                add(*found)
        else:
            first = i
            add("text", " ".join(row.strip() for row in run(lambda row: row.strip() and (i == first or not SPECIAL.match(row.strip())))))
        i += 1
    add("sources", front.get("sources"))
    return out


# ---------- which of them need Chinese ----------
NAMES = set("""rms enc Solomons Purcell Weller Schey Griffiths Fryhle Snyder Chem Math Phys Honors like tert sec iso cis trans syn anti endo exo meta ortho para Cis Trans Syn Anti Endo Exo Meta Ortho Para sin cos tan cot sinh cosh tanh
    ln log exp det mol min ppm pKa Boc Fmoc Mes Tol Bn Bu Pr Et Me Ph Ac Ar Ts Ms Tf py en bpy phen acac salen edta dppe dien dba cod nbd Cp pm nm eV kJ kcal kHz MHz GHz Hz bar atm
    Na Mg Al Si Cl Ca Ti Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te Xe Cs Ba La Ce Nd Gd Dy Lu Hf Ta Re Os Ir Pt Au Hg Tl Pb Bi Th Pu Li Be He Ne""".split())
try:
    SITE = json.loads((ROOT / "assets/zh.js").read_text(encoding="utf-8").split("window.CHINESE =", 1)[1].strip().rstrip(";"))
except (OSError, IndexError, ValueError):   # check.py says what is wrong with it
    SITE = {}


SHORT = re.compile(r"\b(?:So|If|It|Is|Or|To|We|By|On|Of)\b|^(?:As|At|In) +(?=$|\d|[A-Z]{2})")   # words of two letters; As, At and In can also be elements


def needs(what, text):
    """Whether a text has English words that a Chinese reader should not find there. Formulas, codes and names stay as they are."""
    if what == "answer" or CJK.search(text) and what not in ("src", "sources", "section", "card", "heading", "aside") or f"# {text}" in SITE:
        return False
    if any(word not in NAMES for tex in TEX.findall(text) for words in re.findall(r"\\text\{([^{}]*)\}", tex) for word in re.findall(r"[A-Za-zà-ž]{3,}", words)):
        return True   # a word inside a formula, such as I_{\text{enclosed}}
    text = re.sub(r"`[^`]*`|<[^>]+>|\{[^{}]*\}|https?:\S+|&\w+;", " ", TEX.sub(" ", LINK.sub("]", text)))
    if what == "aside":   # a source, such as “Solomons 9.2A” or “like E1-26 4b”: only “like” and “Honors” have a Chinese word
        rest = re.sub(r"\b(?:Solomons|Purcell|Weller|Schey|Chem|Math|Phys|Honors|like|and|[A-Z]+\d*[a-z]?(?:-\d+)?|[a-z]|\d[\d.–-]*[A-Za-z]?)\b|[\W\d_]", "", text)
        if not rest:
            return bool(re.search(r"\b(like|Honors)\b", text))
    return any(word not in NAMES for word in re.findall(r"[A-Za-zÀ-ž]*[a-zà-ž]{2,}[A-Za-zÀ-ž]*", text)) or bool(SHORT.search(text))


# ---------- the files ----------
def file_of(page):
    course, note = page.split("/")
    return ROOT / "courses" / course / "zh" / (note.removesuffix(".html") + ".txt")


def read(path):
    """The pairs of a file, English → Chinese, in their order. An empty Chinese is one that nobody has written yet."""
    pairs, english = {}, ""
    for line in path.read_text(encoding="utf-8").splitlines() if path.is_file() else []:
        if english and re.match(r"=( |$)", line):
            pairs[english], english = line[1:].strip(), ""
        else:
            english = "" if line.startswith("//") else line.strip()
    return pairs


def write(page, pairs):
    """Writes the pairs of a note in the order of its text, each section under a remark with its title."""
    path, out, seen = file_of(page), [f"// The Chinese of {page}: a text of the note, and below it its Chinese. See AGENTS.md, “English and Chinese”."], set()
    for what, text in texts(page):
        if what == "section":
            out.append(f"\n// ---------- {text} ----------")
        if text in seen or not (needs(what, text) or pairs.get(text)):
            continue
        seen.add(text)
        out.append(f"\n{text}\n= {pairs.get(text, '')}".rstrip(" ") if pairs.get(text) else f"\n{text}\n=")
    if old := {text: zh for text, zh in pairs.items() if text not in seen and zh}:
        out.append(f"\n{OLD}: its Chinese may help with a text that was changed. Remove what is not needed.")
        out += [f"\n{text}\n= {zh}" for text, zh in old.items()]
    path.parent.mkdir(exist_ok=True)
    path.write_text("\n".join(out) + "\n", encoding="utf-8")
    return path


def compare(english, chinese):
    """What a translation has lost or added: formulas, links, marks."""
    bare = lambda s: sorted(re.sub(r"\\text\{[^{}]*\}|\s", "", tex) for tex in TEX.findall(s))
    errors = []
    if bare(english) != bare(chinese):
        errors.append("the formulas are not the same as in the English")
    if sorted(LINK.findall(english)) != sorted(LINK.findall(chinese)):
        errors.append("the links do not lead to the same places as in the English")
    if len(re.findall(r"\*\*", re.sub(r"`[^`]*`", "", TEX.sub("", chinese)))) % 2 or chinese.count("{") != chinese.count("}"):   # ** in code is no bold
        errors.append("bold or a brace is not closed")
    return errors


def check(page, strict=True):
    """(what is wrong with the Chinese of a note, how many of its texts have none)."""
    pairs, wanted = read(file_of(page)), dict.fromkeys(text for what, text in texts(page) if needs(what, text))
    known, errors = {text for _, text in texts(page)}, []
    for english, chinese in pairs.items():
        if english not in known:
            errors.append(f"no longer in the note: “{english[:70]}”")
        elif chinese:
            errors += [f"“{english[:50]}”: {e}" for e in compare(english, chinese)]
    return errors, sum(not pairs.get(text) for text in wanted)


if __name__ == "__main__":
    if len(sys.argv) != 2 or not (ROOT / "courses" / sys.argv[1]).is_file():
        sys.exit(__doc__)
    page = sys.argv[1]
    path = write(page, read(file_of(page)))
    empty = sum(not zh for zh in read(path).values())
    print(f"{path.relative_to(ROOT)}: {empty} text(s) to translate" if empty else f"{path.relative_to(ROOT)}: every text has its Chinese")
