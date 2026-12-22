#!/usr/bin/env python3
"""
Draws molecules, mechanisms and reaction schemes for chemistry notes, in the style of the
Chem 220 final review: bond-line structures, circled charges, lone pairs as dots, blue curved
arrows, reagents above the reaction arrow. Colors are CSS variables, so drawings follow dark
mode, and Benzene's "Import notes" reads them back as editable molecules.

Needs RDKit:  pip install rdkit

    python3 tools/structures.py "CC(C)Br"            one molecule
    python3 tools/structures.py scheme.json          a scheme
    python3 tools/structures.py scheme.json -o fig.svg

Paste the SVG into <div class="rows"> or <div class="cell"> of a figure. A scheme file:

    {
      "items": [
        {"smiles": "C=CC", "caption": "propene"},
        "+",
        {"smiles": "[H]Br", "lp": {"1": 3}},
        {"arrow": "->", "above": "slow"},
        {"smiles": "C[CH+]C", "caption": "2° carbocation"},
        "+",
        {"smiles": "[Br-]", "lp": {"0": 4}}
      ],
      "curved": [
        {"from": {"mol": 0, "bond": [0, 1]}, "to": {"mol": 1, "atom": 0}},
        {"from": {"mol": 1, "bond": [0, 1]}, "to": {"mol": 1, "atom": 1}}
      ]
    }

Molecules   "smiles"; "caption" (text underneath); "lp" (lone pairs, {"atom": pairs});
            "mark" ([atoms] whose labels turn green); "rotate" (degrees, counterclockwise);
            "flip" ("x" left-right, "y" top-bottom). Atoms count from 0 in SMILES order, and a
            written [H] counts too, so arrows can point at it. Charges come from the SMILES.
Arrows      "->" reaction, "<->" resonance, "<=>" equilibrium. "above" and "below" take text;
            "\\n" starts a new line. CH2Cl2 and H3O+ get their sub- and superscripts; write
            others as pK_a and 10^6.
Curved      from a bond, or from an atom (its lone pair, if it has one), to an atom or bond.
            "mol" counts molecules from 0. "bend" sets the bow (default 0.4, negative flips it).

Always look at the finished drawing, and check wedges and arrows against the chemistry. Use
"flip" and "rotate" to face groups the right way, such as a nucleophile opposite the leaving group.
"""
import argparse
import itertools
import json
import math
import re
import sys

try:
    from rdkit import Chem
    from rdkit.Chem import rdDepictor
    from rdkit.Chem.Draw import rdMolDraw2D
    from rdkit.Geometry import Point2D, Point3D
except ImportError:
    sys.exit("structures.py needs RDKit: pip install rdkit")

BOND, GAP, MARGIN = 28.0, 14.0, 6.0   # px: bond length, space between items, space around the drawing
TEXT, LINE, CAPTION = 12.3, 14.5, 11.5
PAIR = re.compile(r"(-?\d+(?:\.\d+)?)[ ,]+(-?\d+(?:\.\d+)?)")
NAMES = re.compile(r"S[NE][12]|E1cB|E[12](?![A-Za-z0-9])")   # not formulas: no subscripts
rdDepictor.SetPreferCoordGen(True)


# ---------- molecules ----------
def load(item):
    """A molecule laid out with bond length 1, with its charges lifted off to be drawn circled."""
    params = Chem.SmilesParserParams()
    params.removeHs = False
    mol = Chem.MolFromSmiles(item["smiles"], params)
    if mol is None:
        sys.exit(f'structures.py: cannot read the SMILES "{item["smiles"]}"')
    rdDepictor.Compute2DCoords(mol)
    conf, bonds = mol.GetConformer(), list(mol.GetBonds())
    at = conf.GetAtomPosition
    size = sum((at(b.GetBeginAtomIdx()) - at(b.GetEndAtomIdx())).Length() for b in bonds) / len(bonds) if bonds else 1
    turn, flip = math.radians(item.get("rotate", 0)), item.get("flip", "")
    for i in range(mol.GetNumAtoms()):
        x, y = at(i).x / size, at(i).y / size
        x, y = x * math.cos(turn) - y * math.sin(turn), x * math.sin(turn) + y * math.cos(turn)
        conf.SetAtomPosition(i, Point3D(-x if "x" in flip else x, -y if "y" in flip else y, 0))
    mol = rdMolDraw2D.PrepareMolForDrawing(mol, kekulize=True, addChiralHs=False, wedgeBonds=True, forceCoords=False)
    charges = {}
    for a in mol.GetAtoms():
        if a.GetFormalCharge():
            charges[a.GetIdx()], hs = a.GetFormalCharge(), a.GetTotalNumHs()
            a.SetFormalCharge(0)
            a.SetNoImplicit(True)
            a.SetNumExplicitHs(hs)
    return mol, charges


def draw(mol, w=4000, h=1600):
    d = rdMolDraw2D.MolDraw2DSVG(w, h)
    o = d.drawOptions()
    o.useBWAtomPalette()
    o.clearBackground = o.prepareMolsBeforeDrawing = False
    o.fixedBondLength, o.bondLineWidth, o.padding = BOND, 1.5, 0.0
    d.DrawMolecule(mol)
    d.FinishDrawing()
    svg = d.GetDrawingText()
    return d, svg[svg.index("<!-- END OF HEADER -->") + 22:svg.rindex("</svg>")].strip()


def points(svg):
    return [(float(x), float(y)) for d in re.findall(r" d='([^']*)'", svg) for x, y in PAIR.findall(d)]


def box(pts):
    xs, ys = zip(*pts)
    return min(xs), min(ys), max(xs), max(ys)


# ---------- text ----------
def esc(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def formula(s, auto=True):
    """H3O+ -> H<sub>3</sub>O<sup>+</sup> as SVG tspans; _x and ^x (pK_a, 10^6) work everywhere."""
    names = [m.span() for m in NAMES.finditer(s)]
    shift = lambda how, t: f'<tspan baseline-shift="{how}" font-size="72%">{t}</tspan>'

    def script(m):
        if any(a <= m.start() < b for a, b in names):
            return m.group(0)
        return shift("sub", m.group(1)) if m.group(1) else shift("super", m.group(2).replace("-", "−"))

    s = re.sub(r"(?<=[A-Za-z)\]])(\d+)|(?<=[A-Za-z0-9)\]])([+−-])(?=$|[\s,;/)])", script, esc(s)) if auto else esc(s)
    return re.sub(r"([_^])(\{[^}]*\}|[−-]?\d+|\w)", lambda m: shift("sub" if m.group(1) == "_" else "super", m.group(2).strip("{}")), s)


def width(s, size=TEXT):
    return size * sum(0.66 if c.isupper() else 0.3 if c in " .,;:'|!il()[]" else 0.4 if c.isdigit() else 0.56 for c in s)


# ---------- the scheme ----------
def scheme(spec):
    out, extra = [], []                    # overlay markup, and points it covers (for the crop)

    def text(x, y, s, size=TEXT, color="ink", w=None):
        w = width(s, size) if w is None else w
        out.append(f'<text fill="var(--{color})" font-family="sans-serif" font-size="{size}" text-anchor="middle" x="{x:.1f}" y="{y:.1f}">{s if s == "+" else formula(s, color == "ink")}</text>')
        extra.extend([(x - w / 2, y - size * 0.8), (x + w / 2, y + size * 0.3)])

    def line(x1, y1, x2, y2, w=1.25):
        out.append(f'<line stroke="var(--ink)" stroke-width="{w}" x1="{x1:.1f}" x2="{x2:.1f}" y1="{y1:.1f}" y2="{y2:.1f}"></line>')
        extra.extend([(x1, y1), (x2, y2)])

    # measure the items and set them on one line (y = 0)
    row, mols, x = [], [], 0.0
    for it in spec["items"]:
        if it == "+":
            row.append(("+", None, x + 5))
            x += 10 + GAP
        elif "arrow" in it:
            above, below = ([t for t in str(it.get(k, "")).split("\n") if t.strip()] for k in ("above", "below"))
            length = max([48.0] + [width(t) + 16 for t in above + below])
            row.append((it["arrow"], (above, below, length), x))
            x += length + GAP
        else:
            mol, charges = load(it)
            d, svg = draw(mol)
            o, b = d.GetDrawCoords(Point2D(0, 0)), box(points(svg) or [(2000, 800)])
            conf, dx, dy = mol.GetConformer(), x - (b[0] - o.x), -((b[1] + b[3]) / 2 - o.y)
            for i in range(mol.GetNumAtoms()):
                p = conf.GetAtomPosition(i)
                conf.SetAtomPosition(i, Point3D(p.x + dx / BOND, p.y - dy / BOND, 0))
            start = sum(m["mol"].GetNumAtoms() for m in mols)
            mols.append({"mol": mol, "charges": charges, "item": it, "start": start, "x": x + (b[2] - b[0]) / 2, "bottom": (b[3] - b[1]) / 2})
            room = 14 if any(q for q in charges) or it.get("lp") else 0
            x += b[2] - b[0] + GAP + room
    if not mols:
        sys.exit("structures.py: a scheme needs at least one molecule")
    whole = mols[0]["mol"]
    for m in mols[1:]:
        whole = Chem.CombineMols(whole, m["mol"])
    d, svg = draw(whole)
    zero = d.GetDrawCoords(Point2D(0, 0))
    X, Y = (lambda v: zero.x + v), (lambda v: zero.y + v)
    atom = lambda i: (d.GetDrawCoords(i).x, d.GetDrawCoords(i).y)

    glyphs = {}                            # atom -> boxes of its letters
    for i, path in re.findall(r"<path class='atom-(\d+)' d='([^']*)'", svg):
        glyphs.setdefault(int(i), []).append(box([(float(a), float(b)) for a, b in PAIR.findall(path)]))

    def letters(i):
        """Boxes of the element symbol and of the rest of the label (its H atoms)."""
        g, (ax, ay) = glyphs.get(i, []), atom(i)
        g = sorted(g, key=lambda b: math.hypot((b[0] + b[2]) / 2 - ax, (b[1] + b[3]) / 2 - ay))
        n = len(whole.GetAtomWithIdx(i).GetSymbol())
        join = lambda bs: box([p for b in bs for p in (b[:2], b[2:])]) if bs else None
        return join(g[:n]), join(g[n:]), join(g)

    def leave(b, angle, by, bare):
        """The point `by` px outside a label box in some direction (or `bare` px from a plain carbon)."""
        ux, uy = math.cos(angle), math.sin(angle)
        if b is None:
            return bare * ux, bare * uy
        hw, hh = (b[2] - b[0]) / 2, (b[3] - b[1]) / 2
        t = min(hw / abs(ux) if abs(ux) > 1e-6 else 1e9, hh / abs(uy) if abs(uy) > 1e-6 else 1e9) + by
        return t * ux, t * uy

    apart = lambda a, b: abs((a - b + math.pi) % (2 * math.pi) - math.pi)

    # "+" signs, arrows and captions
    for kind, data, x in row:
        x = X(x)
        if kind == "+":
            text(x, Y(6.5), "+", 18.9)
            continue
        above, below, length = data
        end, y = x + length, Y(0)
        if kind == "<=>":
            line(x, y - 2.3, end - 1, y - 2.3)
            line(x + 1, y + 2.3, end, y + 2.3)
            heads = [f"M{end:.1f},{y - 2.3:.1f} l-8,-4 l1.5,4 Z", f"M{x:.1f},{y + 2.3:.1f} l8,4 l-1.5,-4 Z"]
        else:
            line(x + (4 if kind == "<->" else 0), y, end - 4, y)
            heads = [f"M{end:.1f},{y:.1f} l-8,-3.4 l2,3.4 l-2,3.4 Z"] + ([f"M{x:.1f},{y:.1f} l8,-3.4 l-2,3.4 l2,3.4 Z"] if kind == "<->" else [])
        out.extend(f'<path d="{h}" fill="var(--ink)"></path>' for h in heads)
        extra.append((end, y))
        for k, t in enumerate(reversed(above)):
            text((x + end) / 2, y - 6 - k * LINE, t)
        for k, t in enumerate(below):
            text((x + end) / 2, y + 16.5 + k * LINE, t)

    # lone pairs and circled charges (kept clear of arrows that end on the same atom)
    pairs, incoming = {}, {}
    for arrow in spec.get("curved", []):
        if "atom" in arrow["to"]:
            src, i = arrow["from"], mols[arrow["to"]["mol"]]["start"] + arrow["to"]["atom"]
            sx, sy = atom(mols[src["mol"]]["start"] + (src["atom"] if "atom" in src else src["bond"][0]))
            up = math.copysign(0.8, arrow.get("bend", 0.4))
            incoming.setdefault(i, []).append(math.atan2(sy - atom(i)[1] - up * abs(sx - atom(i)[0]), sx - atom(i)[0]))
    for m in mols:
        lone = {m["start"] + int(k): int(v) for k, v in (m["item"].get("lp") or {}).items()}
        charged = {m["start"] + k: v for k, v in m["charges"].items()}
        for i in sorted(set(lone) | set(charged)):
            ax, ay = atom(i)
            symbol, rest, _ = letters(i)
            cx, cy = ((symbol[0] + symbol[2]) / 2, (symbol[1] + symbol[3]) / 2) if symbol else (ax, ay)
            taken = [math.atan2(atom(n.GetIdx())[1] - ay, atom(n.GetIdx())[0] - ax) for n in whole.GetAtomWithIdx(i).GetNeighbors()]
            if rest:
                taken.append(math.atan2((rest[1] + rest[3]) / 2 - cy, (rest[0] + rest[2]) / 2 - cx))
            ring = [math.radians(a) for a in range(-90, 270, 15)]
            free = lambda a, others: min([apart(a, b) for b in others] or [math.pi])
            square = lambda a: 0.02 * (round(math.degrees(a)) % 90 == 0)
            chosen = max(itertools.combinations(ring, min(4, lone.get(i, 0))), key=lambda c: min(
                [free(a, taken) for a in c] + [apart(a, b) for a, b in itertools.combinations(c, 2)] or [0]) + sum(map(square, c)))
            pairs[i] = []
            for a in chosen:
                px, py = leave(symbol, a, 4.2, 8)
                px, py, qx, qy = cx + px, cy + py, -math.sin(a) * 2.95, math.cos(a) * 2.95
                for s in (1, -1):
                    out.append(f'<circle cx="{px + s * qx:.1f}" cy="{py + s * qy:.1f}" fill="var(--ink)" r="1.5"></circle>')
                    extra.append((px + s * qx, py + s * qy))
                pairs[i].append((px, py))
            if i in charged:
                a = max(ring, key=lambda a: min(free(a, taken + list(chosen) + incoming.get(i, [])), 1.2) - 0.12 * apart(a, -0.9))
                px, py = leave(symbol, a, 9 if chosen else 7.5, 11.8)
                px, py = cx + px, cy + py
                out.append(f'<circle cx="{px:.1f}" cy="{py:.1f}" fill="var(--surface)" r="4.9" stroke="var(--ink)" stroke-width="0.85"></circle>')
                line(px - 2.9, py, px + 2.9, py, 1.05)
                if charged[i] > 0:
                    line(px, py - 2.9, px, py + 2.9, 1.05)
                extra.extend([(px - 5, py - 5), (px + 5, py + 5)])
        if m["item"].get("caption"):
            low = max([Y(m["bottom"])] + [p[1] + 4 for i in lone for p in pairs[i]])
            text(X(m["x"]), low + 16, m["item"]["caption"], CAPTION, "muted")

    # curved arrows
    for arrow in spec.get("curved", []):
        ends = []
        for ref in (arrow["from"], arrow["to"]):
            s = mols[ref["mol"]]["start"]
            if "bond" in ref:
                (x1, y1), (x2, y2) = (atom(s + i) for i in ref["bond"])
                ends.append(((x1 + x2) / 2, (y1 + y2) / 2, None))
            else:
                ends.append((*atom(s + ref["atom"]), s + ref["atom"]))
        (sx, sy, si), (tx, ty, ti) = ends
        gap = 3.0
        if pairs.get(si):
            ax, ay = sx, sy
            sx, sy = min(pairs[si], key=lambda p: math.hypot(p[0] - tx, p[1] - ty))
            n = math.hypot(sx - ax, sy - ay)
            sx, sy, gap = sx + (sx - ax) / n * 3, sy + (sy - ay) / n * 3, 0
        chord = math.hypot(tx - sx, ty - sy) or 1
        nx, ny = (ty - sy) / chord, -(tx - sx) / chord          # a unit normal, turned to point up (or left)
        if ny > 1e-6 or (abs(ny) <= 1e-6 and nx > 0):
            nx, ny = -nx, -ny
        bend = arrow.get("bend", 0.4)
        bow = math.copysign(max(abs(bend) * chord, 16), bend)
        qx, qy = (sx + tx) / 2 + nx * bow, (sy + ty) / 2 + ny * bow
        a = math.atan2(qy - sy, qx - sx)
        sx, sy = sx + gap * math.cos(a), sy + gap * math.sin(a)
        full = letters(ti)[2] if ti is not None else None
        if full:
            tx, ty = (full[0] + full[2]) / 2, (full[1] + full[3]) / 2
        px, py = leave(full, math.atan2(qy - ty, qx - tx), 7, 8)
        ex, ey = tx + px, ty + py
        a = math.atan2(ey - qy, ex - qx)
        ux, uy = math.cos(a), math.sin(a)
        hx, hy = ex + 4 * ux, ey + 4 * uy
        wing = lambda s: f"{hx - 7.5 * ux - s * 3.4 * uy:.1f},{hy - 7.5 * uy + s * 3.4 * ux:.1f}"
        out.append(f'<path d="M{sx:.1f},{sy:.1f} Q{qx:.1f},{qy:.1f} {ex:.1f},{ey:.1f}" fill="none" stroke="var(--arrow)" stroke-linecap="round" stroke-width="1.35"></path>')
        out.append(f'<path d="M{hx:.1f},{hy:.1f} L{wing(1)} L{ex:.1f},{ey:.1f} L{wing(-1)} Z" fill="var(--arrow)"></path>')
        extra.extend([(hx, hy), ((sx + 2 * qx + ex) / 4, (sy + 2 * qy + ey) / 4)])

    svg = svg.replace("#000000", "var(--ink)")
    for m in mols:
        for i in m["item"].get("mark", []):
            svg = re.sub(rf"(<path class='atom-{m['start'] + i}' d='[^']*' fill=')var\(--ink\)", r"\1var(--move)", svg)
    x0, y0, x1, y1 = box(points(svg) + extra)
    x0, y0, w, h = x0 - MARGIN, y0 - MARGIN, x1 - x0 + 2 * MARGIN, y1 - y0 + 2 * MARGIN
    label = spec.get("label") or " ".join(
        i if i == "+" else {"->": "gives", "<->": "is in resonance with", "<=>": "is in equilibrium with"}.get(i["arrow"], "gives") if "arrow" in i
        else i.get("caption") or i["smiles"] for i in spec["items"])
    return (f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:rdkit="http://www.rdkit.org/xml" width="{w:.0f}" height="{h:.0f}" '
            f'viewBox="{x0:.1f} {y0:.1f} {w:.1f} {h:.1f}" role="img" aria-label="{esc(label)}">\n' + svg + "\n" + "\n".join(out) + "\n</svg>")


def main():
    ap = argparse.ArgumentParser(description="Draw structures for the notes.")
    ap.add_argument("source", help="a SMILES string or a .json scheme file")
    ap.add_argument("-o", "--out", help="write the SVG to this file instead of printing it")
    args = ap.parse_args()
    if args.source.endswith(".json"):
        with open(args.source, encoding="utf-8") as f:
            spec = json.load(f)
    else:
        spec = {"items": [{"smiles": args.source}]}
    svg = scheme(spec)
    if args.out:
        with open(args.out, "w", encoding="utf-8") as f:
            f.write(svg + "\n")
    else:
        print(svg)


if __name__ == "__main__":
    main()
