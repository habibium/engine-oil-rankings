"""Writes the 1200x630 link-preview cards (English and Bangla) as HTML; render.sh screenshots them into web/public/og/."""
import html
import sys
from pathlib import Path

import i18n as T
import rankings as R

out_dir = Path(sys.argv[1])
out_dir.mkdir(parents=True, exist_ok=True)
fonts = R.ROOT / "web" / "node_modules" / "@fontsource-variable"
esc = html.escape

grades = R.load_grades()
oil_count = sum(len(g["oils"]) for g in grades)
grade_names = [g["grade"] for g in grades]
best = [(g["grade"], R.protection_order(g["oils"])[0]["name"]) for g in grades]

TEXT = {
    "en": dict(
        brand="Engine oil rankings",
        title="Motorcycle engine oils in Bangladesh, ranked",
        lede=f"{oil_count} oils in {', '.join(grade_names[:-1])} and {grade_names[-1]}, compared on makers' datasheets and JASO's list. "
             "Ranked for engine protection and sporty feel.",
        panel="Best engine protection",
    ),
    "bn": dict(
        brand=T.SITE_BN["brand"],
        title=T.SITE_BN["title"],
        lede=T.SITE_BN["lede"].format(count=oil_count, grades=", ".join(grade_names[:-1]), last=grade_names[-1]),
        panel=T.SITE_BN["panel"],
    ),
}

PAGE = """<!doctype html>
<html lang="{lang}"><head><meta charset="utf-8"><style>
@font-face {{ font-family: Archivo; font-weight: 100 900; font-stretch: 62% 125%;
  src: url("file://{fonts}/archivo/files/archivo-latin-wdth-normal.woff2") format("woff2"); }}
@font-face {{ font-family: "Noto Sans Bengali"; font-weight: 100 900; font-stretch: 62.5% 100%;
  src: url("file://{fonts}/noto-sans-bengali/files/noto-sans-bengali-bengali-wdth-normal.woff2") format("woff2"); }}
* {{ box-sizing: border-box; margin: 0; }}
html, body {{ width: 1200px; height: 630px; }}
body {{ background: #13171c; color: #f1f3f5; font-family: Archivo, "Noto Sans Bengali", sans-serif;
  display: grid; grid-template-columns: 1fr 380px; gap: 56px; padding: 60px 72px 54px; }}
.brand {{ display: flex; align-items: center; gap: 12px; font-size: 26px; font-weight: 700; font-stretch: 112%; color: #f5a524; }}
h1 {{ margin-top: 34px; font-size: {title_size}px; line-height: 1.04; font-weight: 800; font-stretch: 125%; letter-spacing: -0.01em; }}
p {{ margin-top: 22px; font-size: 24px; line-height: 1.4; color: #b4bcc6; }}
main {{ display: flex; flex-direction: column; }}
.url {{ margin-top: auto; font-size: 24px; font-weight: 600; color: #f1f3f5; }}
aside {{ align-self: center; background: #1c2127; border-radius: 18px; padding: 30px 32px; }}
aside h2 {{ font-size: 20px; font-weight: 600; color: #b4bcc6; }}
dl {{ margin-top: 10px; }}
dl div {{ padding: 16px 0; border-top: 1px solid #2f363e; }}
dl div:first-child {{ border-top: 0; }}
dt {{ font-size: 20px; font-weight: 700; color: #f5a524; }}
dd {{ margin-top: 4px; font-size: 24px; font-weight: 650; line-height: 1.2; }}
</style></head><body>
<main>
  <div class="brand"><svg width="30" height="30" viewBox="0 0 32 32"><path d="M16 3c5 7 9 11.5 9 16.5a9 9 0 0 1-18 0C7 14.5 11 10 16 3z" fill="#f5a524"/></svg>{brand}</div>
  <h1>{title}</h1>
  <p>{lede}</p>
  <div class="url">oils.habibium.com{path}</div>
</main>
<aside><h2>{panel}</h2><dl>{rows}</dl></aside>
</body></html>
"""

for lang, t in TEXT.items():
    rows = "".join(f"<div><dt>{esc(g)}</dt><dd>{esc(name)}</dd></div>" for g, name in best)
    (out_dir / f"{lang}.html").write_text(PAGE.format(
        lang=lang, fonts=fonts, brand=esc(t["brand"]), title=esc(t["title"]), lede=esc(t["lede"]), panel=esc(t["panel"]),
        rows=rows, path="" if lang == "en" else "/bn", title_size=58 if lang == "en" else 56), encoding="utf-8")
    print(f"wrote {out_dir / lang}.html")
