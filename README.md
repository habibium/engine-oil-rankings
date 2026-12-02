# Engine oil rankings (Bangladesh)

This project compares engine oils sold in Bangladesh, using the makers' datasheets and JASO's filed-oil list. Each grade is ranked three ways: engine protection, performance and sporty feel, and value for money.

**Website: https://oils.habibium.com/** On the site you can switch grade and ranking, filter by oil type, choose city or highway riding for the change interval and Taka/km, search, sort any column in either direction, and switch between light and dark themes. The site is in English and Bangla (বাংলা, at [/bn/](https://oils.habibium.com/bn/)).

So far it covers three motorcycle grades, all rated JASO MA or MA2:

| Grade | Oils | Types | Prices |
|---|---|---|---|
| **10W-30** | 12 | semi-synthetic and synthetic | November 2026 |
| **10W-40** | 33 | semi-synthetic and synthetic | December 2026 |
| **20W-50** | 7 | semi-synthetic and synthetic | December 2026 |

More grades can be added as data files without changing any code (see [Adding a grade](#adding-a-grade)). Car oils fit the same structure but need their own columns and ranking rules (see [Car oils](#car-oils)).

If you find this useful, please ⭐ star the repo.

## Rankings as files

Each ranking is a single-page PDF, which stays sharp at any zoom, and a 2048 px PNG for social media.

| Ranking | 10W-30 | 10W-40 | 20W-50 |
|---|---|---|---|
| Engine protection (oil type, verified specs, lab data) | [PDF](output/motorcycle-10w30-oils-ranked-by-protection.pdf) · [PNG](output/motorcycle-10w30-oils-ranked-by-protection.png) | [PDF](output/motorcycle-10w40-oils-ranked-by-protection.pdf) · [PNG](output/motorcycle-10w40-oils-ranked-by-protection.png) | [PDF](output/motorcycle-20w50-oils-ranked-by-protection.pdf) · [PNG](output/motorcycle-20w50-oils-ranked-by-protection.png) |
| Performance and sporty feel | [PDF](output/motorcycle-10w30-oils-ranked-by-performance.pdf) · [PNG](output/motorcycle-10w30-oils-ranked-by-performance.png) | [PDF](output/motorcycle-10w40-oils-ranked-by-performance.pdf) · [PNG](output/motorcycle-10w40-oils-ranked-by-performance.png) | [PDF](output/motorcycle-20w50-oils-ranked-by-performance.pdf) · [PNG](output/motorcycle-20w50-oils-ranked-by-performance.png) |
| Value for money (Taka/km) | [PDF](output/motorcycle-10w30-oils-ranked-by-value.pdf) · [PNG](output/motorcycle-10w30-oils-ranked-by-value.png) | [PDF](output/motorcycle-10w40-oils-ranked-by-value.pdf) · [PNG](output/motorcycle-10w40-oils-ranked-by-value.png) | [PDF](output/motorcycle-20w50-oils-ranked-by-value.pdf) · [PNG](output/motorcycle-20w50-oils-ranked-by-value.png) |

![10W-30 motorcycle oils ranked by engine protection](output/motorcycle-10w30-oils-ranked-by-protection.png)

## What's compared (10W-30 motorcycle oils)

| Oil | Type | Price (৳/L) | JASO MA2 on JASO's list |
|---|---|---|---|
| Ravenol Motobike 4-T Ester | synthetic, ester | 1,700 | yes |
| Motul 7100 4T | synthetic (Group III), ester | 1,650 | yes |
| Liqui Moly Motorbike 4T Street | synthetic (Group III) | 1,450 | yes |
| AMSOIL Synthetic Motorcycle Oil | synthetic | 1,850 (946 ml ৳1,750) | no, claimed only |
| Pakelo Krypton MBK | synthetic (Group II/III) | 1,650 | no |
| Shell Advance 4T Fuel Save | synthetic (GTL Group III) | 1,080 | no |
| Maxima Pro Plus+ | synthetic, ester | 2,200 | no |
| Champion Propulse TT 4T Ester | semi-synthetic, ester | 1,450 | yes |
| Motul 5100 4T | semi-synthetic, ester | 1,150 | yes |
| Sinopec Xplore 4T | semi-synthetic | 840 | yes |
| Champion Moto HP 4T | semi-synthetic | 950 | yes |
| Pakelo Multisint MBK | semi-synthetic | 1,200 | no |

Every number comes from the maker's technical or safety data sheet in [`datasheets/`](datasheets). JASO registrations were checked against JASO's filed-oil list of 1 November 2026, which is in [`docs/sources/`](docs/sources).

Left out, with the reason printed on each image:

- Mineral oils.
- Pertamina and ELF: no 10W-30 motorcycle oil on sale in Bangladesh.
- Motorex: no current price.
- Essenza, Kixx Ultra 4T SN and Pro Honda Full Synthetic: no datasheet.
- 5W-30s: no gain in Bangladesh's heat, and most are car oils that can make a wet clutch slip.

## 10W-40 and 20W-50 motorcycle oils

Mineral oils are left out here too, which removes most of the 20W-50 bike oils sold in Bangladesh. An oil counts as on sale if a Bangladeshi shop or distributor currently lists a price for it, even when that listing is out of stock; the notes on each image name those listings. Leading picks from the current data:

| | 10W-40 | 20W-50 |
|---|---|---|
| Best protection | Ravenol Motobike 4-T Ester | Repsol Moto Sport 4T |
| Top sport formulation | Ravenol Racing 4-T Motobike | Champion Propulse TT 4T Ester |
| Best value | Repsol Moto Sintético 4T (৳890) | Repsol Moto Sport 4T (৳890) |

The full tables, with every oil, its price, JASO status and lab data, are on the website and in the files above. Oils without a datasheet that gives lab figures (several Yamalube and Suzuki Ecstar oils, Idemitsu, Essenza, Pertamina and Zinol, among others) are left out. Each image lists what was left out and why.

## How each ranking works

Every grade is ranked by the same code; nothing is placed by hand.

**Engine protection.** Oils whose JASO registration (MA or MA2) appears on JASO's list come first. Then each oil's position among all the oils in its grade is averaged over five measures: API service category, Noack evaporation loss (lower is better), flash point, HTHS viscosity and TBN. The synthetic or semi-synthetic label plays no part: it has been largely a marketing term since the Castrol and Mobil dispute, and many semi-synthetics have better figures than oils sold as synthetic. A figure the maker doesn't publish counts as slightly below the middle (0.4 on a 0 to 1 scale), on the view that a maker proud of its oil publishes it. Closed-cup flash points, marked (CC), read lower than the usual open-cup figure, so they count as unpublished and aren't coloured. The code is `protection_order()` in [`src/rankings.py`](src/rankings.py).

**Performance and sporty feel.** A datasheet can't measure feel, so each oil gets a sport score out of 6 for formulation features linked to quick revving, smooth shifting and a firm clutch:

| Feature | Points |
|---|---|
| Contains ester | 2 |
| JASO registration (MA or MA2) on JASO's list | 1 |
| Viscosity index 150 or more | 1 |
| Viscosity at 40 °C of 70 cSt or less | 1 |
| HTHS 3.3 mPa·s or more (every 10W-40 and 20W-50 meets this, because SAE J300 requires at least 3.5) | 1 |

Ties go to the higher viscosity index. The scoring is `sport_score()` in [`src/rankings.py`](src/rankings.py).

**Value for money.** Oils that appear on JASO's list come first, ordered by city Taka/km. All other oils follow, also ordered by Taka/km.

**Change intervals and Taka/km.** The suggested intervals for Bangladesh's heat are:

| Oil type | City | Highway |
|---|---|---|
| Semi-synthetic | 2,500 km | 3,500 km |
| Synthetic | 3,000 km | 4,000 km |

Change the oil at that distance or every 4 months, whichever comes first, and never later than the bike maker's interval. Taka/km is the price of 1 litre divided by the interval.

**Cell colours.** In each column the best value is shown in green and the worst in red. Values published only as a minimum (such as "≥2.9") are left out of this comparison, and so are columns where fewer than two oils have a figure.

## How it was made

The work was done in one Claude Code session; the full conversation is in [`docs/conversation.md`](docs/conversation.md). The steps were:

1. **Collect the datasheets.** Each maker's technical data sheet was downloaded, plus the safety data sheet where one gives the base-oil composition. They came from Motul's PIM server, Liqui Moly's PIM API, Maxima's Shopify CDN, Ravenol, Shell LiveDocs, Sinopec, Champion, Pakelo and AMSOIL (data bulletin G3348). The text was extracted with `pdftotext`, and each value was checked against the PDF.
2. **Verify JASO claims.** JASO's filed-oil list (`4T_EV_LIST.pdf` from jalos.or.jp) was searched for every oil. An "MA2" printed on a bottle counts as registered only if the oil's number appears on that list.
3. **Collect prices.** Prices are MRPs or major Bangladeshi retailer prices from November 2026: Rokomari, BikeBD, Daraz, Oil House, Sinopec Bangladesh, the Bangladesh Honda price list and the Shell Bangladesh catalogue. The AMSOIL price is a quote from a seller.
4. **Record the data.** Everything went into `data/motorcycle-10w-30.json`, one object per oil. `null` means the maker doesn't publish that figure.
5. **Rank and render.** `src/rankings.py` works out the intervals, Taka/km, sport scores, the three orderings and the green and red cells. The PDF/PNG images and the website both use it, so they always agree.

**10W-40 and 20W-50** were researched the same way, by nine research agents (Grok 4.7), mostly working in parallel, with Claude Code directing them and checking their work. Each agent covered a group of brands, followed the brief in [`docs/research/BRIEF.md`](docs/research/BRIEF.md) (gap-filling rounds used [`GAPS.md`](docs/research/GAPS.md)), saved the datasheets to `datasheets/<brand>/`, and wrote one JSON file in [`docs/research/`](docs/research). Those files record every price with its shop link and date, the datasheet URLs, and notes on doubts and exclusions. Before merging, every lab figure was checked against the text of the saved PDF, and every JASO code against the filed-oil list. [`docs/research/merge.py`](docs/research/merge.py) then combines the files, applies the corrections in `fixes.json` and the English and Bangla grade notes in `meta-*.json`, and writes `data/motorcycle-10w-40.json` and `data/motorcycle-20w-50.json`. Large brand catalogues were cut down to the cover and the pages for the oils used.

## Project layout

```
data/        one JSON file per vehicle and grade (motorcycle-10w-30.json, …); the files you edit to change data
src/
  rankings.py       shared logic: intervals, Taka/km, sport score, orderings, best/worst cells
  columns.json      table columns, units and which direction is better
  build_images.py   writes one HTML page per grade and ranking from template.html
  render.sh         prints those pages to output/*.pdf and output/*.png
  build_site.py     writes the website's data, downloads and datasheets into web/public
web/         the website: Astro, with one React + TypeScript island for the table, styled with Tailwind CSS
output/      generated PDFs and PNGs, committed so they can be linked and shared
datasheets/  makers' technical and safety data sheets, by brand
docs/        conversation.md and the JASO filed-oil list
  research/         10W-40 and 20W-50 research: brief, per-agent findings with sources, merge script
.github/workflows/pages.yml   builds and deploys the website on every push to main
```

## Regenerating

**Images.** You need Python 3 (standard library only), Google Chrome or Chromium, and ImageMagick 7 (`magick`).

```sh
./src/render.sh                   # writes output/<vehicle>-<grade>-oils-ranked-by-<ranking>.{pdf,png}
CHROME=chromium ./src/render.sh   # on Linux
```

Headless Chrome prints each page to a single-page PDF; the template sets the `@page` size to fit the content. Chrome also takes a 2× screenshot, which ImageMagick trims, pads and resizes to 2048 px wide.

**Website.** Pushing to `main` deploys it automatically. To preview locally:

```sh
cd web
npm install
npm run data    # runs src/build_site.py: grade JSON, PDFs, PNGs and datasheets into web/public
npm run dev     # then open http://localhost:4321
```

`npm run build` writes the static site to `web/dist`, which is what the workflow deploys. All values, sort keys and cell colours are worked out in Python, so the React table only displays, filters and sorts them. The current view is stored in the URL (for example `#grade=motorcycle-10w-30&rank=value&sort=price&dir=asc`), so a sorted or filtered table can be shared as a link.

## Adding a grade

1. Copy `data/motorcycle-10w-30.json` to, say, `data/motorcycle-10w-40.json`.
2. Set `grade` to `"10W-40"` (keep `category` as `"motorcycle"`), then update `updated`, `notes`, `sources` and the `oils` list.
3. Fill in each oil's fields. Use `null` for any figure the maker doesn't publish; `"≥2.9"`-style strings are fine for minimum-only values. Set `type` to `synthetic` or `semi`. Add Bangla versions of the notes and sources as `notes_bn` and `sources_bn`; the rankings are worked out by the code.
4. Put the datasheets in `datasheets/<brand>/` and list their paths in `datasheets`.
5. Run `./src/render.sh` and commit. The website picks up the new grade automatically and shows it in the Grade switch.

### Car oils

A data file with `"category": "car"` is shown under a Vehicle switch, which appears once there is more than one category. The columns and ranking rules in `src/columns.json` and `src/rankings.py` are written for motorcycles, though: JASO MA/MA2 for wet clutches, and a sport score. Car oils would need their own, based on API SP/ILSAC and ACEA approvals and the car makers' approvals (VW, MB, BMW). The natural next step is to make the columns and rules depend on `category`.

To correct a price or a value, edit the data file and open a pull request, or [open an issue](https://github.com/habibium/engine-oil-rankings/issues) with a source.

## Caveats

- Prices change, and fake or refilled oil is sold in Bangladesh. Buy from the official importer or a trusted shop, and check the seal.
- AMSOIL's figures come from its 2018 data bulletin. The Pakelo and Motul 5100 figures come from current datasheets, but stock in Bangladesh may be an older or regional version.
- The sport score is a proxy. It ranks formulation features, not measured riding feel.
- Always check your bike's owner's manual for the required grade and specification.

## Licence

- **Code** (`src/`, `web/`, `.github/`) is under the [MIT License](LICENSE).
- **Data, rankings and images** (`data/`, `output/`, and the write-ups in this README and `docs/conversation.md`) are under [Creative Commons Attribution 4.0](LICENSE-DATA). You can share and adapt them, including commercially, as long as you credit this project and link back to it.
- **Third-party documents** are not covered by either licence. The makers' datasheets in `datasheets/` and JASO's list in `docs/sources/` are their owners' copyright and are included only as evidence for the figures.
