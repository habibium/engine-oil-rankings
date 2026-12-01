"""Merges worker research into data/motorcycle-10w-40.json and data/motorcycle-20w-50.json."""
import json
import re
import sys
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
RES = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT / "src"))
import rankings as R  # noqa: E402

BASE_FILES = ["w1-europe", "w2-majors", "w3-asia", "w4-oem-local", "w5-leads"]
OVERLAY_FILES = ["w6-gaps-majors", "w7-gaps-asia", "w8-popular-lube", "w9-restock"]
FIELDS = ["id", "name", "sub", "price", "type", "base", "ester", "api", "jaso", "jaso_note", "jaso_reg",
          "kv40", "kv100", "vi", "hths", "flash", "pour", "noack", "tbn", "sa", "protection_rank", "datasheets"]
LAB = ["kv40", "kv100", "vi", "hths", "flash", "pour", "noack", "tbn", "sa"]
FIXES = json.loads((RES / "fixes.json").read_text()) if (RES / "fixes.json").exists() else {}


def load(name):
    p = RES / f"{name}.json"
    return json.loads(p.read_text()) if p.exists() else None


def key(o):
    return (o["grade"], o["name"].lower())


oils = {}
for f in BASE_FILES:
    d = load(f)
    for o in (d or {}).get("oils", []):
        o["_src"] = f
        if key(o) in oils:
            print(f"duplicate {key(o)} in {oils[key(o)]['_src']} and {f}; keeping the one with more lab data")
            old = oils[key(o)]
            if sum(o.get(k) is not None for k in LAB) <= sum(old.get(k) is not None for k in LAB):
                continue
        oils[key(o)] = o
for f in OVERLAY_FILES:
    d = load(f)
    for o in (d or {}).get("oils", []):
        o["_src"] = f
        if o.get("replaces"):
            oils.pop((o["grade"], o["replaces"].lower()), None)
        oils[key(o)] = o

for k, fix in FIXES.items():
    grade, name = k.split("|", 1)
    if fix is None:
        oils.pop((grade, name.lower()), None)
    else:
        oils[(grade, name.lower())].update(fix)
oils = {k: o for k, o in oils.items() if o.get("type") != "mineral"}


BASE = {
    "Fully synthetic, group not stated": "Synthetic, group not stated",
    "Advanced full synthetic, group not stated": "Synthetic, group not stated",
    "100% synthetic, group not stated": "Synthetic, group not stated",
    "Fully synthetic, hydrotreated heavy paraffinic": "Synthetic, group not stated",
    "100% synthetic PurePlus": "Group III (GTL)",
    "HC-synthetic": "Group III (HC)",
    "Ester Core, group not stated": "Synthetic, ester",
    "HC-TECH, synthetic-reinforced": "Semi-synthetic (HC-Tech)",
    "Group II + Group III": "Group II/III",
    "Synthetic technology, group not stated": "Synthetic technology",
    "Semi-synthetic, group not stated": "Semi-synthetic",
    "Synthetic blend, group not stated": "Semi-synthetic",
    "Synthetic blend": "Semi-synthetic",
    "Synthetic blended, group not stated": "Semi-synthetic",
    "Mineral and synthetic": "Semi-synthetic",
    "Synthetic blend, ester": "Semi-synthetic, ester",
    "Mineral, group not stated": "Mineral",
    "Group II": "Mineral, Group II",
}
SUB_DROP = {"1 l", "1 l metal can", "mineral", "fully synthetic", "synthetic blended", "purepluS".lower(),
            "no datasheet", "motul · no datasheet"}


def pct(values, want_high):
    """Rank-percentile 0..1 per id among numeric values; ties share a score."""
    vals = {i: v for i, v in values.items() if isinstance(v, (int, float)) and not isinstance(v, bool)}
    srt = sorted(set(vals.values()), reverse=not want_high)
    if len(srt) < 2:
        return {}
    return {i: srt.index(v) / (len(srt) - 1) for i, v in vals.items()}


API = R.API_ORDER


def protection(group):
    """Within one type: JASO-registered first, then mean percentile of API, Noack, flash, HTHS, TBN."""
    ranked = [o for o in group if o["kv100"] is not None]
    parts = [
        pct({o["id"]: API.get(o["api"]) for o in ranked}, True),
        pct({o["id"]: o["noack"] for o in ranked}, False),
        pct({o["id"]: o["flash"] for o in ranked}, True),
        pct({o["id"]: o["hths"] for o in ranked}, True),
        pct({o["id"]: o["tbn"] for o in ranked}, True),
    ]
    for o in ranked:
        # an unpublished figure counts slightly below the middle of the field
        o["_score"] = sum(p.get(o["id"], 0.4) for p in parts) / len(parts)
    return sorted(ranked, key=lambda o: (not o["jaso_reg"], -o["_score"]))


def build(grade):
    rows = [o for (g, _), o in oils.items() if g == grade]
    seen = set()
    for o in rows:
        o["id"] = R.slug(unicodedata.normalize("NFKD", o["name"]).encode("ascii", "ignore").decode())
        assert o["id"] not in seen, f"duplicate id {o['id']} in {grade}"
        seen.add(o["id"])
        assert o["type"] in ("synthetic", "semi"), f"{o['name']}: type {o['type']}"
        assert isinstance(o["price"], int), f"{o['name']}: price {o['price']}"
        o["jaso"] = o.get("jaso") or "—"
        for k in LAB:
            if isinstance(o.get(k), str):
                o[k] = o[k].replace("-", "−")
        note = (o.get("jaso_note") or "").lower()
        o["jaso_note"] = ("registered" if o.get("jaso_reg") else "not stated" if o["jaso"] == "—"
                          else "claimed, not on JASO list")
        o["jaso_reg"] = bool(o.get("jaso_reg"))
        o["base"] = BASE.get(o.get("base"), o.get("base")) or {"synthetic": "Synthetic, group not stated",
                                                                  "semi": "Semi-synthetic"}[o["type"]]
        parts = [x.strip() for x in (o.get("sub") or "").split("·")]
        parts = [x for x in parts if x and x.lower() not in SUB_DROP]
        if o["kv100"] is None:
            parts.append("no datasheet" if not o.get("datasheets") else "no full lab data")
        o["sub"] = " · ".join(parts)
    order = []
    for t in ("synthetic", "semi"):
        order += protection([o for o in rows if o["type"] == t])
    for i, o in enumerate(order, 1):
        o["protection_rank"] = i
    for o in rows:
        if o not in order:
            o["protection_rank"] = None
    rows.sort(key=lambda o: (o["protection_rank"] is None, o["protection_rank"] or 0, o["name"]))
    return rows


for grade in ("10W-40", "20W-50"):
    rows = build(grade)
    meta = json.loads((RES / f"meta-{grade.lower()}.json").read_text()) if (RES / f"meta-{grade.lower()}.json").exists() else {}
    doc = {
        "category": "motorcycle",
        "grade": grade,
        "region": "Bangladesh",
        "updated": "December 2026",
        "scope": "Semi-synthetic and synthetic oils rated JASO MA, MA1 or MA2",
        "notes": meta.get("notes", {"prices": "", "excluded": ""}),
        "sources": meta.get("sources", ""),
        "oils": [{k: o.get(k) for k in FIELDS} for o in rows],
    }
    out = ROOT / "data" / f"motorcycle-{grade.lower()}.json"
    out.write_text(json.dumps(doc, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"\n{grade}: {len(rows)} oils -> {out.relative_to(ROOT)}")
    for o in rows:
        print(f'  {str(o["protection_rank"] or "-"):>3} {o["type"]:9} ৳{o["price"]:<5} reg={int(o["jaso_reg"])} '
              f'{o["name"][:40]:40} score={o.get("_score", 0):.2f} src={o["_src"]}')
