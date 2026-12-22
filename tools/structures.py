#!/usr/bin/env python3
"""
structures.py: chemical structure drawings for the notes, as SVG that follows the page theme.

RDKit draws the molecules. This script lays them out as a scheme (molecules, "+" signs,
reaction arrows with reagents), adds lone pairs, curved electron arrows and captions, and
writes every color as a CSS variable, so a drawing turns light-on-dark in dark mode:

    var(--ink)    bonds, atom labels, lone pairs, reaction arrows, reagents
    var(--arrow)  curved electron arrows
    var(--muted)  captions

Bonds are 30 px long, the same as Benzene, so "Import notes" in Benzene reads these
drawings back as editable molecules. Print the SVG and paste it into a note's
<div class="rows"> or <div class="cell">.

Needs RDKit:   pip install rdkit

Usage
    python tools/structures.py "CC(C)Br"                          one molecule
    python tools/structures.py "CC(C)Br" --caption 2-bromopropane
    python tools/structures.py scheme.json                        a scheme (below)
    python tools/structures.py scheme.json -o figure.svg

Scheme file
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

    "mol"      counts molecules only (0 is the first molecule in "items").
    "atom"     an atom's position in its SMILES, from 0. Explicit [H] atoms are kept,
               so an arrow can point at the H of H-Br.
    "bond"     the two atoms of a bond. An arrow from a bond starts at its middle.
    "lp"       lone pairs: {"atom": number of pairs}. An arrow from an atom with lone
               pairs starts at the pair nearest its target.
    "above", "below"
               arrow text; "\\n" starts a new line (one step per line). Digits after a
               letter or ")" become subscripts (CH2Cl2) and a final + or - becomes a
               superscript (H3O+). SN1, SN2, E1 and E2 are left alone.
    "bend"     how far a curved arrow bows, default 0.4; negative bows the other way.
    "rotate"   on a molecule: turn it by this many degrees (counterclockwise).
    "flip"     on a molecule: "x" mirrors it left-right, "y" top-bottom.
"""
import argparse
import json
import math
import re
import sys

try:
    from rdkit import Chem
    from rdkit.Chem import rdDepictor
    from rdkit.Chem.Draw import rdMolDraw2D
    from rdkit.Geometry import Point2D, Point3D
except ImportError:  # pragma: no cover
    sys.exit("structures.py needs RDKit: pip install rdkit")

BOND = 30.0       # px per bond (Benzene's bond length)
MARGIN = 10.0     # px of empty space around the drawing
GAP = 12.0        # px between neighbouring items of a scheme
PLUS_W = 16.0     # px taken by a "+"
TEXT = 12.3       # arrow text size
LINE = 14.5       # arrow text line height
CAP = 11.5        # caption size
SUB = 'font-size="72%"'

rdDepictor.SetPreferCoordGen(True)
NUM_PAIR = re.compile(r"(-?\d+(?:\.\d+)?)([ ,]+)(-?\d+(?:\.\d+)?)")


# ---------- molecules ----------
def mol_from(item):
    params = Chem.SmilesParserParams()
    params.removeHs = False
    mol = Chem.MolFromSmiles(item["smiles"], params)
    if mol is None:
        sys.exit(f'structures.py: cannot read the SMILES "{item["smiles"]}"')
    rdDepictor.Compute2DCoords(mol)
    conf = mol.GetConformer()
    pos = [conf.GetAtomPosition(i) for i in range(mol.GetNumAtoms())]
    lengths = [(pos[b.GetBeginAtomIdx()] - pos[b.GetEndAtomIdx()]).Length() for b in mol.GetBonds()]
    scale = 1.0 / (sum(lengths) / len(lengths)) if lengths else 1.0
    turn = math.radians(float(item.get("rotate", 0)))
    flip = item.get("flip", "")
    for i, p in enumerate(pos):
        x, y = p.x * scale, p.y * scale
        x, y = x * math.cos(turn) - y * math.sin(turn), x * math.sin(turn) + y * math.cos(turn)
        if "x" in flip:
            x = -x
        if "y" in flip:
            y = -y
        conf.SetAtomPosition(i, Point3D(x, y, 0))
    return mol


def prepared(mol):
    return rdMolDraw2D.PrepareMolForDrawing(Chem.Mol(mol), kekulize=True, addChiralHs=False, wedgeBonds=True, forceCoords=False)


def new_drawer(width, height):
    d = rdMolDraw2D.MolDraw2DSVG(int(round(width)), int(round(height)))
    o = d.drawOptions()
    o.useBWAtomPalette()
    o.clearBackground = False
    o.fixedBondLength = BOND
    o.bondLineWidth = 2
    o.padding = 0.0
    o.addStereoAnnotation = False
    return d


def path_points(svg):
    pts = []
    for d in re.findall(r" d='([^']*)'", svg):
        pts += [(float(a), float(b)) for a, _, b in NUM_PAIR.findall(d)]
    return pts


def extents(mol):
    """Left, right, bottom, top of a drawn molecule (labels included), in bond units."""
    d = new_drawer(1200, 900)
    d.DrawMolecule(prepared(mol))
    d.FinishDrawing()
    pts = path_points(d.GetDrawingText())
    o = d.GetDrawCoords(Point2D(0, 0))
    if not pts:
        return -0.3, 0.3, -0.3, 0.3
    xs = [(x - o.x) / BOND for x, _ in pts]
    ys = [-(y - o.y) / BOND for _, y in pts]
    return min(xs), max(xs), min(ys), max(ys)


# ---------- text ----------
MECH = re.compile(r"\b(?:S[NE]Ar|S[NE]i|S[NE][12]|E1cb|E[12])")


def esc(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def formula_spans(s):
    """Reagent text with sub/superscripts as SVG tspans (H2O2 -> H<tspan…>2</tspan>O…)."""
    keep = [(m.start(), m.end()) for m in MECH.finditer(s)]
    out, i = [], 0
    while i < len(s):
        if any(a <= i < b for a, b in keep):
            out.append(esc(s[i]))
            i += 1
            continue
        m = re.match(r"\d+", s[i:])
        if m and i > 0 and (s[i - 1].isalpha() or s[i - 1] in ")]"):
            out.append(f'<tspan baseline-shift="sub" {SUB}>{m.group(0)}</tspan>')
            i += len(m.group(0))
            continue
        if s[i] in "+-−" and i > 0 and (s[i - 1].isalnum() or s[i - 1] in ")]") and (i + 1 == len(s) or s[i + 1] in " ,;/)"):
            out.append(f'<tspan baseline-shift="super" {SUB}>{"−" if s[i] == "-" else esc(s[i])}</tspan>')
            i += 1
            continue
        out.append(esc(s[i]))
        i += 1
    return "".join(out)


def text_width(s, size):
    """Rough width of sans-serif text in px (subscripts count smaller)."""
    plain = re.sub(r"(?<=[A-Za-z)\]])\d+", lambda m: "x" * max(1, round(len(m.group(0)) * 0.72)), s)
    w = 0.0
    for ch in plain:
        w += 0.66 if ch.isupper() else 0.32 if ch in " .,;:'|!il()[]" else 0.56
    return w * size


def lines_of(text):
    return [t for t in str(text or "").split("\n") if t.strip()]


# ---------- geometry helpers ----------
def unit(dx, dy):
    n = math.hypot(dx, dy) or 1.0
    return dx / n, dy / n


def exit_point(cx, cy, hw, hh, tx, ty):
    """Where the ray from the box centre toward (tx, ty) leaves the box."""
    dx, dy = tx - cx, ty - cy
    if abs(dx) < 1e-9 and abs(dy) < 1e-9:
        return cx, cy
    t = min(hw / abs(dx) if dx else math.inf, hh / abs(dy) if dy else math.inf)
    t = min(t, 1.0)
    return cx + dx * t, cy + dy * t


class Drawing:
    def __init__(self):
        self.svg_parts = []  # (kind, data) drawn after the molecules
        self.points = []     # every overlay point, for the final crop

    def add(self, markup, pts):
        self.svg_parts.append(markup)
        self.points += pts


def fmt(v):
    return f"{v:.1f}"


# ---------- the scheme ----------
def scheme(spec):
    items = spec["items"] if isinstance(spec, dict) else spec
    curved = spec.get("curved", []) if isinstance(spec, dict) else []

    # 1. measure every item
    laid = []
    for it in items:
        if isinstance(it, str) and it.strip() == "+":
            laid.append({"kind": "plus", "w": PLUS_W})
        elif isinstance(it, dict) and "arrow" in it:
            above, below = lines_of(it.get("above")), lines_of(it.get("below"))
            tw = max([text_width(t, TEXT) for t in above + below] + [0.0])
            length = max(float(it.get("length", 0) or 0), 44.0, tw + 14.0)
            laid.append({"kind": "arrow", "w": length + 4, "above": above, "below": below, "len": length})
        elif isinstance(it, dict) and "smiles" in it:
            mol = mol_from(it)
            left, right, bottom, top = extents(mol)
            laid.append({"kind": "mol", "mol": mol, "item": it, "ext": (left, right, bottom, top),
                         "w": (right - left) * BOND})
        else:
            sys.exit(f"structures.py: do not know what to draw for {it!r}")

    # 2. place them left to right on one line (y = 0 is the arrow line)
    x = 0.0
    for k, it in enumerate(laid):
        it["x0"] = x
        it["x1"] = x + it["w"] / BOND
        x = it["x1"] + GAP / BOND
    mols = [it for it in laid if it["kind"] == "mol"]
    if not mols:
        sys.exit("structures.py: a scheme needs at least one molecule")

    combined, offsets, start = None, [], 0
    for it in mols:
        left, right, bottom, top = it["ext"]
        dx, dy = it["x0"] - left, -(top + bottom) / 2
        mol = Chem.Mol(it["mol"])
        conf = mol.GetConformer()
        for i in range(mol.GetNumAtoms()):
            p = conf.GetAtomPosition(i)
            conf.SetAtomPosition(i, Point3D(p.x + dx, p.y + dy, 0))
        it["top"], it["bottom"] = top + dy, bottom + dy
        offsets.append(start)
        start += mol.GetNumAtoms()
        combined = mol if combined is None else Chem.CombineMols(combined, mol)

    # 3. draw the molecules on a roomy canvas (crop later)
    width = x * BOND + 400
    height = max((it["top"] - it["bottom"]) * BOND for it in mols) + 400
    d = new_drawer(width, height)
    combined = prepared(combined)
    d.DrawMolecule(combined)
    d.FinishDrawing()
    svg = d.GetDrawingText()

    def px(ux, uy):
        p = d.GetDrawCoords(Point2D(ux, uy))
        return p.x, p.y

    def atom_px(i):
        p = d.GetDrawCoords(i)
        return p.x, p.y

    # atom label boxes from RDKit's glyph paths (class='atom-N')
    glyphs = {}
    for cls, dstr in re.findall(r"<path class='atom-(\d+)' d='([^']*)'", svg):
        pts = [(float(a), float(b)) for a, _, b in NUM_PAIR.findall(dstr)]
        if pts:
            glyphs.setdefault(int(cls), []).append(pts)

    def label_box(i, symbol_only=False):
        if i not in glyphs:
            return None
        sets = glyphs[i]
        if symbol_only:
            tall = max(max(y for _, y in g) - min(y for _, y in g) for g in sets)
            sets = [g for g in sets if max(y for _, y in g) - min(y for _, y in g) > 0.55 * tall] or sets
        xs = [x for g in sets for x, _ in g]
        ys = [y for g in sets for _, y in g]
        return min(xs), min(ys), max(xs), max(ys)

    out = Drawing()

    # 4. "+" signs and reaction arrows
    for it in laid:
        if it["kind"] == "plus":
            cx, cy = px((it["x0"] + it["x1"]) / 2, 0)
            out.add(f'<text fill="var(--ink)" font-family="sans-serif" font-size="18.9" text-anchor="middle" '
                    f'x="{fmt(cx)}" y="{fmt(cy + 6.5)}">+</text>', [(cx - 6, cy - 7), (cx + 6, cy + 7)])
        elif it["kind"] == "arrow":
            (x0, y0), (x1, _) = px(it["x0"], 0), px(it["x1"], 0)
            tip = x1
            out.add(f'<line stroke="var(--ink)" stroke-width="1.25" x1="{fmt(x0)}" x2="{fmt(tip - 4)}" '
                    f'y1="{fmt(y0)}" y2="{fmt(y0)}"></line>', [(x0, y0), (tip, y0)])
            out.add(f'<path d="M{fmt(tip)},{fmt(y0)} l-8,-3.4 l2,3.4 l-2,3.4 Z" fill="var(--ink)"></path>',
                    [(tip - 8, y0 - 3.4), (tip, y0 + 3.4)])
            mid = (x0 + tip - 4) / 2
            for k, t in enumerate(reversed(it["above"])):
                y = y0 - 6 - k * LINE
                w = text_width(t, TEXT)
                out.add(f'<text fill="var(--ink)" font-family="sans-serif" font-size="{TEXT}" text-anchor="middle" '
                        f'x="{fmt(mid)}" y="{fmt(y)}">{formula_spans(t)}</text>', [(mid - w / 2, y - 10), (mid + w / 2, y + 3)])
            for k, t in enumerate(it["below"]):
                y = y0 + 17 + k * LINE
                w = text_width(t, TEXT)
                out.add(f'<text fill="var(--ink)" font-family="sans-serif" font-size="{TEXT}" text-anchor="middle" '
                        f'x="{fmt(mid)}" y="{fmt(y)}">{formula_spans(t)}</text>', [(mid - w / 2, y - 10), (mid + w / 2, y + 3)])

    # 5. captions under molecules
    for it in mols:
        cap = str(it["item"].get("caption", "") or "").strip()
        if not cap:
            continue
        cx, _ = px((it["x0"] + it["x1"]) / 2, 0)
        _, by = px(0, it["bottom"])
        w = text_width(cap, CAP)
        out.add(f'<text fill="var(--muted)" font-family="sans-serif" font-size="{CAP}" text-anchor="middle" '
                f'x="{fmt(cx)}" y="{fmt(by + 16)}">{esc(cap)}</text>', [(cx - w / 2, by + 6), (cx + w / 2, by + 19)])

    # 6. lone pairs
    pairs = {}  # global atom index -> list of pair midpoints
    for n, it in enumerate(mols):
        for key, count in (it["item"].get("lp") or {}).items():
            a = offsets[n] + int(key)
            count = max(0, min(4, int(count)))
            ax, ay = atom_px(a)
            box = label_box(a, symbol_only=True) or (ax - 4, ay - 4, ax + 4, ay + 4)
            full = label_box(a) or box
            cx, cy = (box[0] + box[2]) / 2, (box[1] + box[3]) / 2
            bonds = []
            for nb in combined.GetAtomWithIdx(a).GetNeighbors():
                bx, by = atom_px(nb.GetIdx())
                bonds.append(math.atan2(by - ay, bx - ax))
            sides = {"right": 0.0, "bottom": math.pi / 2, "left": math.pi, "top": -math.pi / 2}

            def clearance(angle):
                if not bonds:
                    return math.pi
                return min(abs((angle - b + math.pi) % (2 * math.pi) - math.pi) for b in bonds)

            order = sorted(sides, key=lambda s: -clearance(sides[s]))
            pref = ["top", "left", "bottom", "right"]
            chosen = sorted(order[:count], key=pref.index) if count < 4 else pref
            mids = []
            for side in chosen:
                if side == "top":
                    pts = [(cx - 2.9, box[1] - 3.6), (cx + 2.9, box[1] - 3.6)]
                elif side == "bottom":
                    pts = [(cx - 2.9, box[3] + 3.6), (cx + 2.9, box[3] + 3.6)]
                elif side == "left":
                    pts = [(box[0] - 3.6, cy - 2.9), (box[0] - 3.6, cy + 2.9)]
                else:
                    drop = 5.6 if full[2] - box[2] > 2 else 0  # sit below a charge sign
                    pts = [(box[2] + 3.6, cy - 2.9 + drop), (box[2] + 3.6, cy + 2.9 + drop)]
                for (x, y) in pts:
                    out.add(f'<circle cx="{fmt(x)}" cy="{fmt(y)}" fill="var(--ink)" r="1.5"></circle>', [(x - 2, y - 2), (x + 2, y + 2)])
                mids.append(((pts[0][0] + pts[1][0]) / 2, (pts[0][1] + pts[1][1]) / 2))
            pairs[a] = mids

    # 7. curved electron arrows
    def resolve(ref):
        n = int(ref["mol"])
        if "bond" in ref:
            a, b = (offsets[n] + int(v) for v in ref["bond"])
            (x1, y1), (x2, y2) = atom_px(a), atom_px(b)
            return {"kind": "bond", "x": (x1 + x2) / 2, "y": (y1 + y2) / 2}
        a = offsets[n] + int(ref["atom"])
        x, y = atom_px(a)
        return {"kind": "atom", "x": x, "y": y, "atom": a, "box": label_box(a)}

    for arrow in curved:
        src, dst = resolve(arrow["from"]), resolve(arrow["to"])
        if src["kind"] == "atom" and src["atom"] in pairs and pairs[src["atom"]]:
            px0 = min(pairs[src["atom"]], key=lambda m: math.hypot(m[0] - dst["x"], m[1] - dst["y"]))
            ux, uy = unit(px0[0] - src["x"], px0[1] - src["y"])
            sx, sy = px0[0] + ux * 2.5, px0[1] + uy * 2.5
        else:
            sx, sy = src["x"], src["y"]
        tx, ty = dst["x"], dst["y"]
        chord = math.hypot(tx - sx, ty - sy)
        nx, ny = unit(-(ty - sy), tx - sx)
        if abs(ty - sy) > 4 * abs(tx - sx):      # near-vertical: positive bows left
            if nx > 0:
                nx, ny = -nx, -ny
        elif ny > 0:                             # otherwise positive bows up
            nx, ny = -nx, -ny
        bend = float(arrow.get("bend", 0.4))
        bulge = math.copysign(max(abs(bend) * chord, 16.0), bend)
        qx, qy = (sx + tx) / 2 + nx * bulge, (sy + ty) / 2 + ny * bulge
        # trim the ends so they do not run into labels or bonds
        if src["kind"] == "bond":
            ux, uy = unit(qx - sx, qy - sy)
            sx, sy = sx + ux * 3, sy + uy * 3
        elif src["kind"] == "atom" and src["atom"] not in pairs:
            b = src["box"]
            if b:
                sx, sy = exit_point((b[0] + b[2]) / 2, (b[1] + b[3]) / 2, (b[2] - b[0]) / 2 + 3, (b[3] - b[1]) / 2 + 3, qx, qy)
            else:
                ux, uy = unit(qx - sx, qy - sy)
                sx, sy = sx + ux * 4, sy + uy * 4
        sym = label_box(dst["atom"], symbol_only=True) if dst["kind"] == "atom" else None
        if sym and dst["box"][2] - sym[2] > 2 and sx > sym[2] and qy < sym[1]:
            # the target carries a charge sign at its upper right: come down on top of the letter
            cx = (sym[0] + sym[2]) / 2
            qx, qy = cx + 0.3 * (sx - cx), min(qy, sym[1] - 24)
            ex, ey = cx, sym[1] - 5
        elif dst["kind"] == "atom" and dst["box"]:
            b = dst["box"]
            ex, ey = exit_point((b[0] + b[2]) / 2, (b[1] + b[3]) / 2, (b[2] - b[0]) / 2 + 4.5, (b[3] - b[1]) / 2 + 4.5, qx, qy)
        else:
            ux, uy = unit(qx - tx, qy - ty)
            ex, ey = tx + ux * 6, ty + uy * 6
        ux, uy = unit(ex - qx, ey - qy)
        tipx, tipy = ex + ux * 3, ey + uy * 3
        bx1, by1 = tipx - ux * 7.5 - uy * 3.4, tipy - uy * 7.5 + ux * 3.4
        bx2, by2 = tipx - ux * 7.5 + uy * 3.4, tipy - uy * 7.5 - ux * 3.4
        out.add(f'<path d="M{fmt(sx)},{fmt(sy)} Q{fmt(qx)},{fmt(qy)} {fmt(ex)},{fmt(ey)}" fill="none" '
                f'stroke="var(--arrow)" stroke-linecap="round" stroke-width="1.35"></path>',
                [(sx, sy), ((sx + 2 * qx + ex) / 4, (sy + 2 * qy + ey) / 4), (ex, ey)])
        out.add(f'<path d="M{fmt(tipx)},{fmt(tipy)} L{fmt(bx1)},{fmt(by1)} L{fmt(ex)},{fmt(ey)} '
                f'L{fmt(bx2)},{fmt(by2)} Z" fill="var(--arrow)"></path>', [(tipx, tipy), (bx1, by1), (bx2, by2)])

    # 8. crop to what was drawn and theme the colors
    pts = path_points(svg) + out.points
    minx = math.floor(min(p[0] for p in pts) - MARGIN)
    miny = math.floor(min(p[1] for p in pts) - MARGIN)
    w = math.ceil(max(p[0] for p in pts) + MARGIN - minx)
    h = math.ceil(max(p[1] for p in pts) + MARGIN - miny)

    def shift_d(m):
        moved = NUM_PAIR.sub(lambda q: f"{float(q.group(1)) - minx:.1f}{q.group(2)}{float(q.group(3)) - miny:.1f}", m.group(1))
        return f" d='{moved}'"

    body = svg[svg.index("<!-- END OF HEADER -->") + len("<!-- END OF HEADER -->"):svg.rindex("</svg>")]
    body = re.sub(r" d='([^']*)'", shift_d, body)
    body = body.replace("#000000", "var(--ink)").replace("#FFFFFF", "var(--surface)")
    extra = []
    for part in out.svg_parts:
        part = re.sub(r'\b(x|x1|x2|cx)="(-?[\d.]+)"', lambda m: f'{m.group(1)}="{float(m.group(2)) - minx:.1f}"', part)
        part = re.sub(r'\b(y|y1|y2|cy)="(-?[\d.]+)"', lambda m: f'{m.group(1)}="{float(m.group(2)) - miny:.1f}"', part)
        part = re.sub(r'd="([^"]*)"', lambda m: 'd="' + re.sub(
            r"([ML])(-?[\d.]+),(-?[\d.]+)|(Q)(-?[\d.]+),(-?[\d.]+) (-?[\d.]+),(-?[\d.]+)",
            lambda q: (f"{q.group(1)}{float(q.group(2)) - minx:.1f},{float(q.group(3)) - miny:.1f}" if q.group(1) else
                       f"Q{float(q.group(5)) - minx:.1f},{float(q.group(6)) - miny:.1f} {float(q.group(7)) - minx:.1f},{float(q.group(8)) - miny:.1f}"),
            m.group(1)) + '"', part)
        extra.append(part)
    head = ("<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n"
            "                      xmlns:rdkit='http://www.rdkit.org/xml'\n"
            "                      xmlns:xlink='http://www.w3.org/1999/xlink'\n"
            "                  xml:space='preserve'\n"
            f"width='{w}px' height='{h}px' viewBox='0 0 {w} {h}'>\n<!-- END OF HEADER -->")
    return head + body.rstrip() + "\n" + "\n".join(extra) + "\n</svg>"


def main(argv=None):
    ap = argparse.ArgumentParser(description="Draw structures for the notes as theme-aware SVG.")
    ap.add_argument("source", help="a SMILES string, or a .json scheme file")
    ap.add_argument("--caption", default="", help="caption under a single molecule")
    ap.add_argument("-o", "--out", help="write the SVG here instead of printing it")
    args = ap.parse_args(argv)
    if args.source.endswith(".json"):
        with open(args.source, encoding="utf-8") as f:
            spec = json.load(f)
    else:
        spec = {"items": [{"smiles": args.source, "caption": args.caption}]}
    svg = scheme(spec)
    if args.out:
        with open(args.out, "w", encoding="utf-8") as f:
            f.write(svg + "\n")
    else:
        sys.stdout.write(svg + "\n")


if __name__ == "__main__":
    main()
