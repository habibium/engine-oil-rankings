"""Writes one HTML page per grade and ranking to the given folder; render.sh prints them to PDF and PNG."""
import html
import sys
from pathlib import Path

import rankings as R

out_dir = Path(sys.argv[1])
out_dir.mkdir(parents=True, exist_ok=True)
tpl = (R.ROOT / "src" / "template.html").read_text(encoding="utf-8")
esc = html.escape


COLUMNS = [R.SPORT] + R.COLUMNS
NUMERIC = {"num", "price", "km"}
GROUP_START = {"sport_score", "price", "kv40"}
JASO_NOTE = {"registered": "listed", "not found on JASO list": "not found on list", "not stated": ""}
FONTS = (R.ROOT / "web" / "node_modules" / "@fontsource-variable").as_uri()


def cls(*names):
    return " ".join(n for n in names if n)


def table(rows, marks):
    head = "".join(
        f'<th class="{cls("c-" + c["key"], "num" if c["kind"] in NUMERIC else "", "g" if c["key"] in GROUP_START else "")}">'
        f'{esc(c["label"])}' + (f'<span class="unit">{esc(c["unit"])}</span>' if c["unit"] else "")
        + (f'<span class="warn">{esc(c["warn"])}</span>' if c.get("warn") else "") + "</th>" for c in COLUMNS)
    body = []
    for r in rows:
        tds = []
        for c in COLUMNS:
            best, worst = marks[c["key"]]
            text, sub = R.cell_text(c, r)
            note = JASO_NOTE.get(sub, sub) if c["kind"] == "jaso" else sub
            tone = "best" if r["id"] in best else "worst" if r["id"] in worst else "na" if text == "—" else ""
            inner = esc(text) + (f'<span class="note">{esc(note)}</span>' if note else "")
            tds.append(f'<td class="{cls(tone, "num" if c["kind"] in NUMERIC else "", "g" if c["key"] in GROUP_START else "")}">{inner}</td>')
        rank = r["rank"]
        logo = R.logo(r["name"])
        img = f'<img class="logo" src="{(R.ROOT / "web" / "public" / logo).as_uri()}" alt="">' if logo else ""
        body.append(
            f'<tr><td class="c-name"><div class="oil"><span class="rank{" lead" if rank is not None and rank <= 3 else ""}">'
            f'{rank if rank is not None else "–"}</span><div>{img}<div class="name">{esc(r["name"])}</div>'
            + (f'<div class="sub">{esc(r["sub"])}</div>' if r["sub"] else "") + f'</div></div></td>{"".join(tds)}</tr>'
        )
    return head, "\n".join(body)


for g in R.load_grades():
    marks = R.marks(g["oils"])
    marks["sport_score"] = R._extremes([(o["id"], o["sport_score"]) for o in g["oils"]])
    for key, v in R.rankings(g).items():
        rows = v["rows"]
        head, body = table(rows, marks)
        picks = "".join(f"<div><dt>{esc(label)}</dt><dd>{esc(name)}</dd></div>" for label, name in v["picks"])
        page = (tpl.replace("{{FONTS}}", FONTS).replace("{{HEAD}}", head).replace("{{BODY}}", body).replace("{{PICKS}}", picks)
                .replace("{{TITLE}}", esc(v["title"])).replace("{{HEADLINE}}", esc(v["title"].split(":")[0]))
                .replace("{{LEDE}}", esc(v["lede"]))
                .replace("{{GRADE}}", esc(g["grade"])).replace("{{PRICE_NOTE}}", esc(g["notes"]["prices"]))
                .replace("{{EXCLUDED}}", esc(g["notes"]["excluded"])).replace("{{SOURCES}}", esc(g["sources"])))
        name = f'{g["stem"]}-oils-ranked-by-{key}'
        (out_dir / f"{name}.html").write_text(page, encoding="utf-8")
        print(name, [(r["rank"], r["name"]) for r in rows])
