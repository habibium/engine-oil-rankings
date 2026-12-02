"""Writes the website's generated files into web/public: one JSON per grade, PDFs, PNGs, datasheets, sitemap."""
import datetime
import json
import os
import shutil
import sys
from pathlib import Path

import copy

import i18n as T
import rankings as R

out = Path(sys.argv[1]) if len(sys.argv) > 1 else R.ROOT / "web" / "public"
# Absolute URL for the sitemap; CI passes the Pages URL, which follows a custom domain.
site_url = os.environ.get("SITE_URL", "https://oils.habibium.com").rstrip("/") + "/"
for name in ("data", "downloads", "datasheets", "sources"):
    shutil.rmtree(out / name, ignore_errors=True)
out.mkdir(parents=True, exist_ok=True)
shutil.copytree(R.ROOT / "output", out / "downloads")
shutil.copytree(R.ROOT / "datasheets", out / "datasheets")
shutil.copytree(R.ROOT / "docs" / "sources", out / "sources")
(out / "data").mkdir()

BRANDS = ["AMSOIL", "Castrol", "Champion", "ELF", "ENEOS", "Gulf", "Havoline", "Idemitsu", "Kixx", "Liqui Moly", "Maxima", "Mobil",
          "Motorex", "Motul", "PTT", "Pakelo", "Petronas", "Ravenol", "Repsol", "Rowe", "Shell", "Sinopec", "Valvoline", "Yamalube"]


def logo(name):
    """Logo file in web/public/logos for the brand an oil's name starts with, if there is one."""
    brand = next((b for b in BRANDS if name.lower().startswith(b.lower())), None)
    if not brand:
        return None
    return next((f"logos/{f.name}" for f in sorted((out / "logos").glob(f"{R.slug(brand)}.*")) if f.suffix in (".svg", ".png")), None)


SPORT = {"key": "sport_score", "label": "Sport score", "unit": "out of 6, higher is sportier", "dir": "high", "kind": "num", "d": 0}
columns = [SPORT] + R.COLUMNS



def bangla(doc, g):
    """The same grade document with every word a reader sees in Bangla; names, codes and numbers stay as they are."""
    bn = copy.deepcopy(doc)
    bn["label"] = T.LABEL_BN.format(grade=g["grade"])
    bn["region"] = T.REGION_BN.get(g["region"], g["region"])
    bn["updated"] = T.date_bn(g["updated"])
    bn["notes"] = g["notes_bn"]
    bn["sources"] = g["sources_bn"]
    bn["types"] = [{"id": t["id"], "label": T.TYPE_BN[t["id"]]} for t in doc["types"]]
    for c in bn["columns"]:
        c["label"], c["unit"] = T.COLUMNS_BN[c["key"]]
        if c.get("warn"):
            c["warn"] = T.WARN_BN[c["key"]]
    for o in bn["oils"]:
        o["sub"] = T.SUB_BN.get(o["sub"], o["sub"])
        for cell in o["cells"].values():
            cell["t"] = T.CELL_BN.get(cell["t"], cell["t"])
            if cell["sub"]:
                cell["sub"] = T.CELL_BN.get(cell["sub"], cell["sub"])
    for key, r in bn["rankings"].items():
        words = dict(grade=g["grade"], region_in=T.REGION_IN_BN.get(g["region"], bn["region"]), updated=bn["updated"])
        r["title"] = T.RANKINGS_BN[key]["title"].format(**words)
        r["lede"] = T.RANKINGS_BN[key]["lede"].format(**words)
        r["picks"] = [{"label": T.PICKS_BN[p["label"]], "name": p["name"]} for p in r["picks"]]
    return bn


index, index_bn = [], []
(out / "data" / "bn").mkdir()
for g in R.load_grades():
    marks = R.marks(g["oils"])
    marks["sport_score"] = R._extremes([(o["id"], o["sport_score"]) for o in g["oils"]])
    oils = []
    for o in g["oils"]:
        cells = {}
        for c in columns:
            text, sub = R.cell_text(c, o)
            best, worst = marks[c["key"]]
            cells[c["key"]] = {
                "t": text,
                "sub": sub,
                "v": R.sort_value(c, o),
                "m": "best" if o["id"] in best else "worst" if o["id"] in worst else None,
            }
        oils.append({k: o[k] for k in ("id", "name", "sub", "type", "datasheets")} | {"logo": logo(o["name"]), "cells": cells})
    ranks = {}
    for key, v in R.rankings(g).items():
        ranks[key] = {
            "title": v["title"],
            "lede": v["lede"],
            "picks": [{"label": label, "name": name} for label, name in v["picks"]],
            "order": [r["id"] for r in v["rows"]],
            "rank": {r["id"]: r["rank"] for r in v["rows"]},
            "pdf": f'downloads/{g["stem"]}-oils-ranked-by-{key}.pdf',
            "png": f'downloads/{g["stem"]}-oils-ranked-by-{key}.png',
        }
    types = [t for t in R.TYPE_LABEL if any(o["type"] == t for o in g["oils"])]
    doc = {k: g[k] for k in ("category", "grade", "label", "slug", "region", "updated", "scope", "notes", "sources")} | {
        "types": [{"id": t, "label": R.TYPE_LABEL[t]} for t in types],
        "columns": columns,
        "rankings": ranks,
        "oils": oils,
    }
    (out / "data" / f'{g["slug"]}.json').write_text(json.dumps(doc, ensure_ascii=False), encoding="utf-8")
    bn = bangla(doc, g)
    (out / "data" / "bn" / f'{g["slug"]}.json').write_text(json.dumps(bn, ensure_ascii=False), encoding="utf-8")
    index.append({k: g[k] for k in ("category", "grade", "label", "slug", "updated")} | {"count": len(oils)})
    index_bn.append({k: bn[k] for k in ("category", "grade", "label", "slug", "updated")} | {"count": len(oils)})
    print(f'{g["grade"]}: {len(oils)} oils')

(out / "data" / "grades.json").write_text(json.dumps(index, ensure_ascii=False), encoding="utf-8")
(out / "data" / "bn" / "grades.json").write_text(json.dumps(index_bn, ensure_ascii=False), encoding="utf-8")

today = datetime.date.today().isoformat()
(out / "sitemap.xml").write_text(
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    f"  <url><loc>{site_url}</loc><lastmod>{today}</lastmod></url>\n"
    f"  <url><loc>{site_url}bn/</loc><lastmod>{today}</lastmod></url>\n</urlset>\n", encoding="utf-8")
(out / "robots.txt").write_text(f"User-agent: *\nAllow: /\nSitemap: {site_url}sitemap.xml\n", encoding="utf-8")
