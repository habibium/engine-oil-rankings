"""Shared ranking logic for the images (build_images.py) and the website (build_site.py)."""
import copy
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
COLUMNS = json.loads((ROOT / "src" / "columns.json").read_text(encoding="utf-8"))

# Suggested change intervals (city km, highway km) for Bangladesh's heat.
INTERVALS = {"synthetic": (3000, 4000), "semi": (2500, 3500), "mineral": (2000, 3000)}
API_ORDER = {"SG": -2, "SJ": -1, "SH": 0, "SL": 1, "SM": 2, "SN": 3, "SN Plus": 4, "SP": 5}
BASE_SCORE = {"mineral": 1, "semi": 2, "synthetic": 3}
TYPE_LABEL = {"synthetic": "Synthetic", "semi": "Semi-synthetic", "mineral": "Mineral"}
RANKINGS = ("protection", "performance", "value")
# A claim missing from JASO's list may still be filed under another name, so the wording stays neutral.
JASO_NOTE = {"claimed, not on JASO list": "not found on JASO list", "no number on JASO list": "not found on JASO list",
             "number not on JASO list": "not found on JASO list"}


def num(v):
    return v if isinstance(v, (int, float)) and not isinstance(v, bool) else None


def slug(text):
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")


def load_grades():
    grades = [load_grade(p) for p in sorted((ROOT / "data").glob("*.json"))]
    return sorted(grades, key=lambda g: (g["category"], g["grade"]))


def load_grade(path):
    g = json.loads(Path(path).read_text(encoding="utf-8"))
    g["slug"] = slug(f'{g["category"]} {g["grade"]}')
    g["stem"] = f'{slug(g["category"])}-{g["grade"].lower().replace("-", "")}'
    g["label"] = f'{g["grade"]} {g["category"]} oils'
    for o in g["oils"]:
        city, hwy = INTERVALS[o["type"]]
        o["city_km"], o["hwy_km"] = city, hwy
        o["tk_city"] = round(o["price"] / city, 2)
        o["tk_hwy"] = round(o["price"] / hwy, 2)
        o["has_datasheet"] = o["kv100"] is not None
        o["sport_score"] = sport_score(o, g["grade"]) if o["has_datasheet"] else None
    return g


def sae_hths_min(grade):
    """SAE J300 minimum HTHS at 150 °C (mPa·s) for a grade such as "10W-40"."""
    cold, hot = (int(x) for x in re.findall(r"\d+", grade)[:2])
    if hot <= 30:
        return 2.9
    if hot == 40 and cold <= 10:
        return 3.5
    return 3.7


def sport_score(o, grade):
    s = 2 if o["ester"] == "Yes" else 0
    s += bool(o["jaso_reg"])
    s += (num(o["vi"]) or 0) >= 150
    s += num(o["kv40"]) is not None and o["kv40"] <= 70
    # Every oil of a grade whose SAE minimum is 3.3 or more meets this, published or not.
    s += (num(o["hths"]) or sae_hths_min(grade)) >= 3.3
    return int(s)


def _extremes(scores, want_best=True, want_worst=True):
    scores = [(i, s) for i, s in scores if s is not None]
    if len(scores) < 2:
        return set(), set()
    hi, lo = max(s for _, s in scores), min(s for _, s in scores)
    if hi == lo:
        return set(), set()
    return ({i for i, s in scores if s == hi} if want_best else set(),
            {i for i, s in scores if s == lo} if want_worst else set())


def marks(oils):
    """Per column: (ids coloured best, ids coloured worst). Values given only as a minimum ("≥2.9") are skipped."""
    out = {}
    for c in COLUMNS:
        k, kind = c["key"], c["kind"]
        if kind in ("num", "price") and c["dir"]:
            sign = 1 if c["dir"] == "high" else -1
            out[k] = _extremes([(o["id"], None if num(o.get(k)) is None else sign * o[k]) for o in oils])
        elif kind == "api":
            out[k] = _extremes([(o["id"], API_ORDER.get(o["api"])) for o in oils])
        elif kind == "jaso":
            out[k] = _extremes([(o["id"], 2 if o["jaso_reg"] else 1) for o in oils])
        elif kind == "ester":
            out[k] = ({o["id"] for o in oils if o["ester"] == "Yes"}, set())
        else:
            out[k] = (set(), set())
    return out


def _pct(values, want_high):
    """Rank percentile 0..1 per id among the numeric values; ties share a score."""
    vals = {i: v for i, v in values.items() if num(v) is not None}
    srt = sorted(set(vals.values()), reverse=not want_high)
    if len(srt) < 2:
        return {}
    return {i: srt.index(v) / (len(srt) - 1) for i, v in vals.items()}


def protection_order(oils):
    """JASO-listed oils first, then the mean percentile of API, Noack, flash point, HTHS and TBN.

    The synthetic or semi-synthetic label plays no part. A figure the maker doesn't publish (or gives only as a
    minimum, or as a closed-cup flash point) scores 0.4, just below the middle of the field.
    """
    parts = [
        _pct({o["id"]: API_ORDER.get(o["api"]) for o in oils}, True),
        _pct({o["id"]: o["noack"] for o in oils}, False),
        _pct({o["id"]: o["flash"] for o in oils}, True),
        _pct({o["id"]: o["hths"] for o in oils}, True),
        _pct({o["id"]: o["tbn"] for o in oils}, True),
    ]
    score = {o["id"]: sum(p.get(o["id"], 0.4) for p in parts) / len(parts) for o in oils}
    return sorted(oils, key=lambda o: (not o["jaso_reg"], -score[o["id"]], o["name"]))


def _first(oils, pred=lambda o: True):
    return next((o["name"] for o in oils if pred(o)), None)


def rankings(g):
    """The three orderings of one grade: title, lede, picks and rows (each row a copy of the oil with "rank")."""
    oils, region, updated = g["oils"], g["region"], g["updated"]
    label = g["label"]
    by_tk = lambda o: o["tk_city"]

    verified = [o for o in oils if o["jaso_reg"] and o["has_datasheet"]]
    value_order = sorted(verified, key=by_tk) + sorted([o for o in oils if o not in verified], key=by_tk)

    prot = protection_order(oils)
    top_half = {o["id"] for o in prot[: (len(prot) + 1) // 2]}

    perf_pool = sorted([o for o in oils if o["has_datasheet"]],
                       key=lambda o: (-o["sport_score"], -(num(o["vi"]) or 0), o["name"]))
    perf_order = perf_pool + [o for o in oils if not o["has_datasheet"]]

    out = {
        "protection": dict(
            title=f"{label} ranked by engine protection: verified specs and lab data",
            lede=("Oils whose JASO registration is on JASO's own list come first. Then the API rating and the makers' published lab data "
                  "(evaporation loss, flash point, HTHS, TBN) set the order, whatever the oil's synthetic or semi-synthetic label; "
                  "a figure the maker doesn't publish counts as slightly below average. "
                  f"Oils commonly sold in {region}, {updated} prices; running cost per km is on the right."),
            picks=[("Best protection", prot[0]["name"]),
                   ("Runner-up", prot[1]["name"] if len(prot) > 1 else None),
                   ("Best value with top-half protection", _first(value_order, lambda o: o["id"] in top_half and o in verified and o not in prot[:2]))],
            order=prot,
            unranked=set(),
        ),
        "performance": dict(
            title=f"{label} ranked for performance and sporty feel",
            lede=("Feel can't be read off a datasheet, so this ranks the formulation features linked to quick revving, smooth shifting and a firm clutch: "
                  "ester content (2 points), JASO registration on JASO's list, viscosity index 150 or higher, viscosity at 40 °C of 70 cSt or less, "
                  "and HTHS 3.3 or higher, which every 10W-40 and 20W-50 meets by SAE definition (1 point each; sport score out of 6). Ties go to the higher viscosity index. "
                  f"{updated} {region} prices."),
            picks=[("Top sport formulation", _first(perf_pool)),
                   ("Runner-up", perf_pool[1]["name"] if len(perf_pool) > 1 else None),
                   ("Best value with sport score 4 or more", _first(value_order, lambda o: (o["sport_score"] or 0) >= 4 and o not in perf_pool[:2]))],
            order=perf_order,
            unranked={o["id"] for o in oils if not o["has_datasheet"]},
        ),
        "value": dict(
            title=f"{label} ranked by value for money",
            lede=("Oils whose JASO registration is on JASO's own list come first, ordered by city running cost (Taka/km); "
                  "the rest follow, also by Taka/km. Taka/km is the price of a litre divided by the suggested change interval. "
                  f"Oils commonly sold in {region}, {updated} prices."),
            picks=[("Best value overall", _first(value_order)),
                   ("Runner-up", value_order[1]["name"] if len(value_order) > 1 else None),
                   ("Best-value ester oil", _first(value_order, lambda o: o["ester"] == "Yes" and o not in value_order[:2]))],
            order=value_order,
            unranked=set(),
        ),
    }
    for v in out.values():
        v["picks"] = [(label, name) for label, name in v["picks"] if name]
        rows, n = [], 0
        for o in v["order"]:
            o = copy.deepcopy(o)
            if o["id"] in v["unranked"]:
                o["rank"] = None
            else:
                n += 1
                o["rank"] = n
            rows.append(o)
        v["rows"] = rows
    return out


def fmt(v, d=1):
    if v is None:
        return "—"
    if isinstance(v, str):
        return v
    return f"{v:,.{d}f}".replace("-", "−")


def cell_text(col, o):
    """Display text and optional sub-line for one cell, shared by the images and the website."""
    v, kind = o.get(col["key"]), col["kind"]
    if kind == "price":
        return f"৳{v:,}", None
    if kind == "km":
        return f"{v:,}", None
    if kind == "jaso":
        return o["jaso"], JASO_NOTE.get(o["jaso_note"], o["jaso_note"])
    if kind == "type":
        return TYPE_LABEL[v], None
    if kind in ("ester", "api"):
        return (v if v else "—"), None
    return fmt(v, col.get("d", 1)), None


def sort_value(col, o):
    """Number used to sort a column on the website; None sorts last in both directions."""
    v, kind = o.get(col["key"]), col["kind"]
    if kind == "api":
        return API_ORDER.get(v)
    if kind == "jaso":
        return (2 if o["jaso_reg"] else 0) + (0.5 if v == "MA2" else 0)
    if kind == "type":
        return BASE_SCORE[v]
    if kind == "ester":
        return 1 if v == "Yes" else 0
    if isinstance(v, str):
        m = re.search(r"-?\d+(\.\d+)?", v)
        return float(m.group()) if m else None
    return num(v)
