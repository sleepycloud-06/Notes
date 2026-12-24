#!/usr/bin/env python3
"""The places of the atoms of a cage, seen from the front, for `at` in a !draw line. Needs RDKit (pip install rdkit).

    python3 tools/cage.py "[CO2CH3][C@H]1C[C@H]2C=C[C@@H]1C2"

A ring with a bridge over it, such as norbornene, is hard to read as a flat drawing with wedges. So it is built in space and looked at the way
textbooks do: the bridge of one atom on top, the C=C at the front left, new groups on the right. Copy what it prints into the braces of the
structure. For another kind of cage say what is up and what is right, as atoms from and to: --up 1,5:7 --right 2,3:5,6. Try --turn and --tilt
(in degrees) until no atom hides another one, and look at the picture."""
import argparse
import math
import re

import numpy as np
from rdkit import Chem
from rdkit.Chem import AllChem

import check


def skeleton(mol):
    """For a [2.2.1] or [2.2.2] cage: (from, to) for up and for right."""
    rings = [set(r) for r in mol.GetRingInfo().AtomRings()]
    heads = [a.GetIdx() for a in mol.GetAtoms() if sum(a.GetIdx() in r for r in rings) > 1 and a.GetDegree() > 2]
    for p in heads:
        for q in heads:
            if p >= q or mol.GetBondBetweenAtoms(p, q):
                continue
            bridges = []
            for path in paths(mol, p, q, 4):
                if not any(set(path[1:-1]) & set(b[1:-1]) for b in bridges):
                    bridges.append(path)
            if sorted(len(b) - 2 for b in bridges) in ([1, 2, 2], [2, 2, 2]):
                bridges = [b[1:-1] for b in sorted(bridges, key=len)]
                double = lambda b: len(b) == 2 and mol.GetBondBetweenAtoms(*b).GetBondTypeAsDouble() > 1
                groups = lambda b: sum(mol.GetAtomWithIdx(i).GetDegree() for i in b)
                top = bridges[0] if len(bridges[0]) == 1 else max(bridges, key=lambda b: (not double(b), -groups(b)))
                left, right = sorted((b for b in bridges if b is not top), key=lambda b: (not double(b), groups(b)))
                return (left + right, top), (left, right)
    return None, None


def paths(mol, start, end, most):
    """All ways from one atom to another over at most `most` atoms, the short ones first."""
    found, queue = [], [[start]]
    for path in queue:
        for n in mol.GetAtomWithIdx(path[-1]).GetNeighbors():
            i = n.GetIdx()
            if i == end and len(path) > 1:
                found.append(path + [i])
            elif i not in path and len(path) < most - 1:
                queue.append(path + [i])
    return found


def places(smiles, up=None, right=None, turn=42, tilt=11, scale=0.8, seed=7):
    """[(x, y, z)] for every atom: x to the right, y up, z towards the reader, in lengths of a bond."""
    readable = check.GROUP.sub("C", smiles)   # a group written as letters takes the place of one carbon
    params = Chem.SmilesParserParams()
    params.removeHs = False
    flat = Chem.MolFromSmiles(readable, params)
    mol = Chem.AddHs(flat)
    if AllChem.EmbedMolecule(mol, randomSeed=seed):
        raise SystemExit("RDKit finds no shape for this cage")
    AllChem.MMFFOptimizeMolecule(mol, maxIters=5000)
    seen = mol.GetConformer().GetPositions()
    auto_up, auto_right = skeleton(flat)
    up, right = up or auto_up, right or auto_right
    if not up or not right:
        raise SystemExit("not a [2.2.1] or [2.2.2] cage: say what is up and right, such as --up 1,5:7 --right 2,3:5,6")
    way = lambda pair: seen[pair[1]].mean(0) - seen[pair[0]].mean(0)
    x = way(right) / np.linalg.norm(way(right))
    y = way(up) - x * np.dot(way(up), x)
    y /= np.linalg.norm(y)
    a, b = math.radians(turn), math.radians(tilt)
    around = np.array([[math.cos(a), 0, math.sin(a)], [0, 1, 0], [-math.sin(a), 0, math.cos(a)]])
    over = np.array([[1, 0, 0], [0, math.cos(b), -math.sin(b)], [0, math.sin(b), math.cos(b)]])
    shown = (seen - seen[: flat.GetNumAtoms()].mean(0)) @ np.array([x, y, np.cross(x, y)]).T @ (over @ around).T
    return shown[: flat.GetNumAtoms()] * scale


def written(points):
    number = lambda v: re.sub(r"^(-?)0\.", r"\1.", f"{v:.2f}".rstrip("0").rstrip(".")).replace("-0", "0")
    return "at " + " ".join(",".join(number(v) for v in p) for p in points)


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("smiles")
    pair = lambda s: tuple([int(i) for i in part.split(",")] for part in s.split(":"))
    ap.add_argument("--up", type=pair)
    ap.add_argument("--right", type=pair)
    ap.add_argument("--turn", type=float, default=42)
    ap.add_argument("--tilt", type=float, default=11)
    ap.add_argument("--scale", type=float, default=0.8)
    o = ap.parse_args()
    line = f"{o.smiles}{{{written(places(o.smiles, o.up, o.right, o.turn, o.tilt, o.scale))}}}"
    print(line)
    if wrong := check.check_drawing(line):
        print("careful:", wrong)
