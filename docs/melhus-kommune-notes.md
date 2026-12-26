# Melhus kommune — notes for the post and the CV

Raw material, captured 2026-12-14. First person. **No number goes in until it is counted** —
anything uncertain is `{{ }}`.

Repo: `MaciejPapke/MelhusKommune-public` (code only; data stays out).
Lived in: `MelhusKommune/` privately for the real thing.

---

## The line it all serves

> I was the person in the geodata department who turned manual, error-prone
> mapping work into code the municipality ran.

The work below is the evidence. The CV should lead with **what changed for the people
using it**, not with the libraries.

---

## 1. Geotechnical documentation — the biggest impact

**What I did:** organised hundreds of geotechnical documents/records and made them
findable. This is the one to lead the Melhus story with.

**Why it mattered (2026-12-14):** the documents *had to be published online*, on a short
deadline — a time-critical, high-pressure situation. He organised the pile and got it out.
Use that: "when hundreds of geotechnical documents had to go online at short notice, I
organised them and got them published."

**Also from 2026-12-14:** at Melhus he did things the municipality had not got done "for
years" — the public map, the automated sheets, the document publishing. Needs the exact
wording and numbers for the CV ("first time in N years").

| | |
|---|---|
| What the pile was | geotechnical reports / borresultater / grunnundersøkelser — `{{ exact terms }}` |
| How many | **hundreds** (get the count) |
| Before | `{{ where they were, who couldn't find what }}` |
| What I built / did | `{{ system, naming, index, map, database — to detail }}` |
| Who it changed | `{{ engineers, saksbehandlere, public? }}` |
| Evidence | `{{ is any code in the private repo, or was it process + tools? }}` |

**To fill when diving deeper** — this section is 60% memory so far.

---

## 2. Viltkartlegging — wildlife mapping

**His words:**

> Getting all the entries from different big Excel spreadsheets onto GIS maps
> programmatically, then cleaning that data programmatically, then showcasing it
> on Melhus kommune maps publicly.

Public map link: `TODO` — get from Melhus kommune's map service before publishing.

### What the code shows (checked in the repo, 2026-12-14)

| File | What it does |
|---|---|
| `Viltkartlegging/delete_duplicate_geometry.py` | merges duplicate SOSI elements by coordinates / `ID_LOKAL`; combines `ART` values, keeps the highest `VEKT` weight |
| `Viltkartlegging/inconsistent_points.py` | flags the same ID at different coordinates and the same coordinate with different IDs |
| `Viltkartlegging/take_out_omradebeskrivelse.py` | pulls area description and weight assessment out of the Excel workbook |
| `Viltkartlegging/skape_produktark.py` | generates one product sheet per wildlife area — PDF, fixed layout, map frame, legend, logo, text from Excel |

So the pipeline is: scattered Excel → GIS data (SOSI) → programmatic clean-up and
consistency check → public map + per-area PDF sheets.

**Numbers to retrieve:** how many rows / areas / properties, how many spreadsheets,
how long the manual version took, what errors the cleaning caught.

---

## 3. The rest of the repo (for the post and CV)

| Folder | What it is |
|---|---|
| `Grunneier_BiologiskMangfold/` | landowner property shapefiles joined with Excel (geopandas), SOSI ↔ shapefile |
| `CRS-sosi-shape/` | Norwegian SOSI ↔ shapefile conversion |
| `DroneTeknologi/` | drone photo EXIF / GPS metadata |
| `WideroeArkivet_Mockup/` | public historical photo archive: Google Photos API upload/sharing, shapefile export |
| `BlenderPython/` | mesh clean-up for terrain/BIM: separation, decimation, texture selection |
| `ModelReader/` | three.js viewer scaffold for 3D models |
| `QGIS_python/`, `Seminar_QGIS_LineCombiner/`, `NyeEiendomer/` | shortest path, 3D line/polygon building, CSV → shapefile |

---

## 4. CV bullets — impact-first drafts

Rule for every bullet: **plain outcome first, evidence second, ≤ 3 lines.** Fill numbers
from real counts, never estimates.

**Geotechnical documentation**
- `Turned {{ N }} geotechnical documents from {{ before }} into a searchable index — {{ who }} can now find {{ what }} in {{ how long }} instead of {{ old way }}.`

**Viltkartlegging**
- `Moved wildlife-mapping records from {{ N }} Excel spreadsheets into GIS and published them as a public map — cleaning duplicates and inconsistent coordinates in code first.`
- `Wrote the scripts that flagged duplicate records and conflicting coordinates across {{ N }} entries, so the map the public sees is checked rather than hand-cleaned.`

**Earlier-career line** stays: first person, three years, Norwegian was the working language.

Where they go: "Public projects" entry for Melhus, and one line in "Earlier career".
Do not let them stay generic ("GIS and cartography automation for a Norwegian
municipality") — that says nothing about impact.

---

## 5. Post outline — "The spreadsheet was the map"

1. Hook: the wildlife data existed for years in someone's Excel files. Nobody could
   see it together.
2. Why Excel is a bad map — different sheets, spelling, duplicates, two records for
   the same spot.
3. The pipeline: Excel → SOSI → clean → check → public map + PDF sheet per area.
4. The cleaning rules that mattered: merge duplicates, keep the highest weight, flag
   IDs that move coordinates.
5. Result: the public map (`<link>`) and `{{ time saved / count }}`.
6. What it says about me: I take messy real data and make it trustworthy.

Constraints: no raw data, no internal paths or contacts, no personal data; link to the
public municipality map is fine once we have the URL.

---

## 6. Open questions

- [ ] Geotechnical — what exactly was organised, with what tools, and how many?
- [ ] Viltkartlegging — row count, spreadsheet count, who used the map?
- [ ] Public map URL from Melhus kommune
- [ ] Was the geotech work code, or process + templates? (different post if process)
- [ ] Any numbers on time saved that he can defend in an interview
