"""Is the stereochemistry of a scheme true? For tools/check.py; needs RDKit.

A drawing always shows the structure that the line describes, so it cannot tell that the line itself is wrong. Two things can:
caption() compares a caption such as (R), (2S,3R), cis, E or meso with its structure, and
turned() looks at every step for a stereocenter that turns over although nothing happens at it."""
import re

from rdkit import Chem
from rdkit.Chem import rdFMCS

# Groups in brackets, written out: as they follow an atom, and as they stand in front of one. With any other group, such as [R], nothing can be said.
GROUPS = {"Ph": ("c%99ccccc%99", "c%99ccccc%99"), "Me": ("C", "C"), "Et": ("CC", "CC"), "Ac": ("C(C)=O", "CC(=O)"), "N3": ("N=[N+]=[N-]", "[N-]=[N+]=N"),
          "OMe": ("OC", "CO"), "OEt": ("OCC", "CCO"), "OAc": ("OC(C)=O", "CC(=O)O"), "OBn": ("OCc%99ccccc%99", "c%99ccccc%99CO"), "OSOCl": ("OS(=O)Cl", "ClS(=O)O"),
          **dict.fromkeys(("OTs", "OMs", "OTf"), ("OS(C)(=O)=O", "CS(=O)(=O)O")), **dict.fromkeys(("OTBS", "TBSO", "OTMS", "TMSO"), ("O[Si](C)(C)C", "C[Si](C)(C)O")),
          "CO2CH3": ("C(=O)OC", "COC(=O)"), "CO2Me": ("C(=O)OC", "COC(=O)"), "NO2": ("[N+](=O)[O-]", "[O-][N+](=O)")}
HANDS = (Chem.ChiralType.CHI_TETRAHEDRAL_CCW, Chem.ChiralType.CHI_TETRAHEDRAL_CW)


def read(smiles):
    """The molecule with its groups written out, or None."""
    whole = re.sub(r"\[(\w+)\]", lambda m: GROUPS[m[1]][m.start() == 0] if m[1] in GROUPS else m[0], smiles)
    return Chem.MolFromSmiles(whole)


def odd(one, two):
    """Is the second list an odd permutation of the first?"""
    places = [two.index(x) for x in one]
    return sum(a > b for i, a in enumerate(places) for b in places[i + 1:]) % 2


def around(atom):
    """Its neighbors in the order that its hand refers to; an H that is not written comes last."""
    near = [bond.GetOtherAtomIdx(atom.GetIdx()) for bond in atom.GetBonds()]
    return near + ["H"] * (4 - len(near))


def relation(mol, doubles):
    """cis or trans: at the only double bond, or for two groups on one ring."""
    if doubles:
        return {"Z": "cis", "E": "trans"}[doubles[0]] if len(doubles) == 1 else None
    for ring in sorted(mol.GetRingInfo().AtomRings(), key=len):
        centers = [i for i, a in enumerate(ring) if mol.GetAtomWithIdx(a).GetChiralTag() in HANDS]
        if len(centers) == 2 and all(mol.GetAtomWithIdx(ring[i]).GetTotalNumHs() == 1 for i in centers):
            sides = []
            for i in centers:
                atom, before, after = mol.GetAtomWithIdx(ring[i]), ring[i - 1], ring[(i + 1) % len(ring)]
                near = around(atom)
                group = next(x for x in near if x not in (before, after, "H"))
                sides.append(HANDS.index(atom.GetChiralTag()) ^ odd([group, before, after, "H"], near))
            return "cis" if sides[0] == sides[1] else "trans"
    return None


def caption(smiles, words):
    """What is wrong about the words under a structure, or None."""
    mol = read(smiles)
    if not mol or not words:
        return None
    doubles = [str(b.GetStereo())[-1] for b in mol.GetBonds() if b.GetStereo() in (Chem.BondStereo.STEREOE, Chem.BondStereo.STEREOZ)]   # before the centers, which change it
    centers = [hand for _, hand in Chem.FindMolChiralCenters(mol, useLegacyImplementation=False)]
    named = re.findall(r"\(((?:\d*′?[RSEZ](?:,\s*)?)+)\)", words)   # "(R,R) / (S,S)" names two; one of them is enough
    fits = lambda name: all(sorted(x for x in name if x in kind) in ([], sorted(found)) for kind, found in (("RS", centers), ("EZ", doubles)))
    if named and not any(map(fits, named)) or words in ("RSEZ" if centers and doubles else "RS" if centers else "EZ" if doubles else "") and not fits(words):
        return f"is called {words}, but it is {', '.join(centers + doubles) or 'drawn without a configuration'}"
    said, is_ = re.match(r"(cis|trans)\b", words, re.I), relation(mol, doubles)
    if said and is_ and said[1].lower() != is_:
        return f"is called {said[1]}, but it is {is_}"
    mirror = Chem.MolFromSmiles(re.sub("@@?", lambda m: "@" if m[0] == "@@" else "@@", Chem.MolToSmiles(mol)))
    if re.search(r"\bmeso\b", words, re.I) and (not centers or Chem.MolToSmiles(mirror) != Chem.MolToSmiles(mol)):
        return "is called meso, but it is not"
    return None


def place(atom):
    """What an atom is and what stands around it."""
    return atom.GetSymbol(), atom.GetTotalNumHs(), atom.GetFormalCharge(), sorted(n.GetSymbol() for n in atom.GetNeighbors())


def turned(before, after):
    """Does a stereocenter turn over although it keeps all of its groups?"""
    one, two = read(before), read(after)
    if not one or not two or not all(any(a.GetChiralTag() in HANDS for a in m.GetAtoms()) for m in (one, two)):
        return False
    common = rdFMCS.FindMCS([one, two], atomCompare=rdFMCS.AtomCompare.CompareElements, bondCompare=rdFMCS.BondCompare.CompareAny, timeout=5)
    if common.numAtoms < 4:
        return False
    core, fewest = Chem.MolFromSmarts(common.smartsString), None
    for left in one.GetSubstructMatches(core, uniquify=False, maxMatches=60):
        for right in two.GetSubstructMatches(core, uniquify=False, maxMatches=60):
            to, wrong = {"H": "H", **dict(zip(left, right))}, 0
            for a in one.GetAtoms():
                b = two.GetAtomWithIdx(to[a.GetIdx()]) if a.GetIdx() in to else None
                if not b or a.GetChiralTag() not in HANDS or b.GetChiralTag() not in HANDS:
                    continue
                near, there = [to.get(x) for x in around(a)], around(b)
                hetero = [x for x in around(a) if x != "H" and one.GetAtomWithIdx(x).GetSymbol() != "C"]   # an O may have been replaced by another O
                if set(near) == set(there) and all(place(one.GetAtomWithIdx(x)) == place(two.GetAtomWithIdx(to[x])) for x in hetero):
                    wrong += (a.GetChiralTag() == b.GetChiralTag()) == bool(odd(near, there))
            fewest = wrong if fewest is None else min(fewest, wrong)
    return bool(fewest)
