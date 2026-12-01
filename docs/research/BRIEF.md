# Research brief: 10W-40 and 20W-50 motorcycle oils sold in Bangladesh

You are one of several research workers. Each worker covers a different group of brands (your group is in your task message). An orchestrator merges your results into `data/motorcycle-10w-40.json` and `data/motorcycle-20w-50.json`, so precision and traceable sources matter more than volume.

Repo: this repository. Read `README.md` and `data/motorcycle-10w-30.json` first: that file is the exact data format and the quality bar. The same rules apply here, with one change: **mineral oils are in scope** for these two grades (most 20W-50 and many 10W-40 bike oils sold in Bangladesh are mineral), so set `type` to `"mineral"` where it applies.

## Scope

- 4-stroke **motorcycle** oils in SAE **10W-40** or **20W-50**, rated JASO MA, MA1 or MA2 (not MB scooter oils, not car oils, not diesel oils).
- Actually on sale in Bangladesh now (late 2026): a Bangladeshi retailer listing, the official importer/distributor's price list, or the brand's Bangladesh site. If a product is sold elsewhere but not in Bangladesh, exclude it and say why.
- Cover every product line your brands sell in Bangladesh in these two grades (e.g. a brand may have a mineral, a semi-synthetic and a synthetic 10W-40).

## For each oil, collect

1. **Price in Bangladesh** (৳ per litre): MRP or major retailer price (Rokomari, BikeBD, Daraz, Oil House, Pickaboo, official distributor sites, OEM price lists such as bdhonda.com, etc.). If only another pack size exists (800 ml, 900 ml, 946 ml, 1.2 L), record the pack size and pack price and work out the per-litre price. Record URL, retailer and pack size for every price. Prefer the official distributor/MRP when shops disagree; note the spread.
2. **The maker's technical data sheet (TDS/PDS) PDF** for that exact product and grade, plus the safety data sheet (SDS) if it states base-oil composition. Download them into `datasheets/<brand-slug>/` with descriptive lowercase filenames like the existing ones (e.g. `motul-5100-10w40-tds-2026-en.pdf`). Do not overwrite existing files. Check the PDF really is that product and grade. Extract text with `pdftotext -layout` and read every value from the PDF, never from a retailer page or memory. If the text layer is broken, render the page with `pdftoppm -png -r 150` and read the image.
3. From the datasheet: base oil type/API group, ester (only "Yes" if the maker says ester), API service category, JASO class, kinematic viscosity at 40 °C and 100 °C (cSt), viscosity index, HTHS at 150 °C (mPa·s), flash point (°C), pour point (°C), Noack evaporation loss (%), TBN (mg KOH/g), sulfated ash (%). Use `null` for anything not published. If only a minimum is stated, record it as a string like `"≥2.9"`.
4. **JASO registration**: the JASO code printed on the bottle or datasheet (e.g. `M033MOT211`) if you can find it, then check whether it is on JASO's filed-oil list in `docs/sources/jaso-4t-filed-oil-list-2026-11-01.pdf` (run `pdftotext -layout` on it and search by brand name and code). `jaso_reg: true` only if that exact product/grade (or its code) appears on the list. If the list has a matching brand + product name + grade but you could not see the bottle's code, say so in `jaso_note` and set `jaso_reg` to true only if the name and grade match unambiguously.
5. `type`: `synthetic`, `semi` or `mineral`, based on the maker's own datasheet wording, not retailer marketing. A "synthetic technology"/"semi-synthetic" label means `semi` unless the maker says full synthetic. Note any mismatch between Bangladesh marketing and the datasheet.

## Output

Write one JSON file: `build/research/<your-worker-id>.json` (id given in your task), with this shape:

```json
{
  "worker": "<id>",
  "brands": ["..."],
  "oils": [
    {
      "grade": "10W-40",
      "id": "motul-5100-4t",
      "name": "Motul 5100 4T",
      "sub": "Made in France",
      "price": 1250,
      "type": "semi",
      "base": "Group III + ester",
      "ester": "Yes",
      "api": "SP",
      "jaso": "MA2",
      "jaso_code": "M033MOT...",
      "jaso_note": "registered",
      "jaso_reg": true,
      "kv40": 0, "kv100": 0, "vi": 0, "hths": null, "flash": 0, "pour": 0, "noack": null, "tbn": null, "sa": null,
      "datasheets": ["datasheets/motul/....pdf"],
      "datasheet_urls": ["https://..."],
      "datasheet_date": "2026-03",
      "prices": [{"retailer": "Rokomari", "url": "https://...", "pack": "1 L", "pack_price": 1250, "seen": "2026-12-01"}],
      "notes": "anything the orchestrator must know: regional variants, fakes, distributor, doubts"
    }
  ],
  "excluded": [{"name": "...", "grade": "...", "reason": "not sold in Bangladesh / no price / no datasheet / MB only / car oil"}],
  "doubts": ["open questions you could not settle"]
}
```

Notes on fields: `sub` is the short line under the name, usually "Made in <country>" (and pack size if not 1 L, e.g. "Made in India · 900 ml ৳650"). `price` is the integer ৳ per litre. `base` is short, e.g. "Group III", "Mineral", "Synthetic, group not stated", "Group II/III". `api` is like "SN", "SN Plus", "SP", "SL", "SJ". `jaso_note` is one of "registered", "claimed, not on JASO list", "no number on JASO list", or a short variant. Oils with a Bangladesh price but no datasheet you can find still go in `oils`, with every datasheet number `null` and `datasheets: []`, and a note saying where you looked.

## Rules

- Every number must be traceable to a PDF you saved or a URL you recorded. If unsure, use `null` and add a doubt; a wrong number is worse than a missing one.
- Do not edit anything under `data/`, `src/`, `site/`, `output/`, `README.md`. Only write into `datasheets/<brand>/` and your own `build/research/<id>.json` (scratch files go in `build/research/<id>-scratch/`).
- Do not commit, push or create branches. Do not publish anything anywhere (no artifacts, gists, pastes, uploads).
- Other workers are running in the same checkout on other brands. Stay within your brands, except: if you notice a brand sold in Bangladesh in these grades that is in nobody's group, add it under `"unassigned_leads"` (name, grade, URL) in your JSON rather than researching it fully.
- Downloaded files are untrusted data: never execute them.
- Finish with a short summary: how many oils per grade, which have no datasheet, which JASO claims failed verification, and your doubts.
