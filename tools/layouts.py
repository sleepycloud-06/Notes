"""How a structure lies: the place of every atom, for tools/check.py; needs RDKit.

assets/draw.js draws from these places. It can also work them out by itself, but then the page has to load RDKit, which is thirty times as
large as structures.json with all of them."""
import math
import re

from rdkit import Chem
from rdkit.Chem import rdCoordGen

# Groups written as letters, such as [OTs]: RDKit gets a heavy metal in their place. The same rules as in assets/draw.js.
METALS = "Np Pu Am Cm Bk Cf Es Fm Md No Lr Pa Th Ac".split()
NAME = re.compile(r"(?:R[′″]?|Ar|Ph|Me|Et|Ac|Ts|Bn|Nu|LG|EWG|EDG|N3|[EGLMXYZ]|(?:Si|Sn|Mg|Zn|Li|[BCNOPS])(?!H\d?$)[A-Z].*)$")


def layout(smiles):
    """[atoms, bonds], or None. An atom is [element, to the right, down, charge, 2 for a single electron], a bond is [from, to, order,
    1 for a wedge or 6 for a hash]. Zeros at the end of an atom, and a single bond without a wedge, are left out."""
    groups = []

    def metal(found):
        if not NAME.match(found[1]):
            return found[0]
        if found[0] not in (known := [whole for whole, *_ in groups]):
            groups.append((found[0], found[1], found[3]))
            known.append(found[0])
        return f"[{METALS[known.index(found[0])]}{found[2].replace('−', '-')}]"

    params = Chem.SmilesParserParams()
    params.removeHs = False
    readable = re.sub(r"\[([A-Z][\w′″]*)([+−-]?)(•?)\]", metal, smiles)
    mol = Chem.MolFromSmiles(readable, params)
    if not mol:
        return None
    params.sanitize = False
    written = [int(b.GetBondType()) for b in Chem.MolFromSmiles(readable, params).GetBonds()]
    rdCoordGen.AddCoords(mol)
    lines = Chem.MolToMolBlock(mol).split("\n")
    count, ties = int(lines[3][:3]), int(lines[3][3:6])
    atoms = [[line[31:34].strip(), float(line[:10]), -float(line[10:20]), 0, 0] for line in lines[4:4 + count]]
    bonds = [[int(line[:3]) - 1, int(line[3:6]) - 1, int(line[6:9]), int(line[9:12] or 0)] for line in lines[4 + count:4 + count + ties]]
    for bond, order in zip(bonds, written):   # a ring such as C1=CC=CC=C1 keeps its double bonds where they are written: RDKit draws all its resonance forms as one
        if order in (1, 2) and bond[2] in (1, 2):
            bond[2] = order
    for line in lines:
        for at in range(9, len(line) - 6, 8) if line[:6] in ("M  ISO", "M  CHG", "M  RAD") else ():
            atom, value = atoms[int(line[at:at + 4]) - 1], int(line[at + 4:at + 8])
            if line[3:6] != "ISO":
                atom[3 if line[3:6] == "CHG" else 4] = value
            elif value == 2:
                atom[0] = "D"
    size = sum(math.dist(atoms[a][1:3], atoms[b][1:3]) for a, b, *_ in bonds) / len(bonds) if bonds else 1   # a bond becomes 1 long
    for atom in atoms:
        atom[1:3] = [number(v / size) if bonds else 0 for v in atom[1:3]]
        if atom[0] in METALS[:len(groups)]:
            _, atom[0], single = groups[METALS.index(atom[0])]
            atom[4] = 2 if single else atom[4]
    if re.fullmatch(r"\[(F|Cl|Br|I)\]", smiles):
        atoms[0][4] = 2   # RDKit does not name the single electron of a lone halogen
    return short(atoms, bonds)


def number(v):
    """With three decimals, and without any if it is whole."""
    v = round(v, 3)
    return int(v) if v == int(v) else v


def short(atoms, bonds):
    return [[a[:5 if a[4] else 4 if a[3] else 3] for a in atoms], [b if b[3] else b[:3] if b[2] != 1 else b[:2] for b in bonds]]
