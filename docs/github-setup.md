# GitHub profile — setup checklist

Target: 20 minutes. The profile is what sourcing tools and hiring managers read first, and
it is currently bare.

## 1. Create the profile repo (5 min)

1. github.com → **New repository**.
2. Name it **exactly** `MaciejPapke` (same as the username). Public.
3. Tick **Add a README file**.
4. Paste the contents of [`github-profile-README.md`](github-profile-README.md) over it.
5. Commit.

A repo named after your username renders its README at the top of your profile. Any other
name does nothing.

## 2. Profile fields (3 min)

- **Bio**: `Software engineer — IFC, Revit API, computational geometry. Python.`
- **Location**: `Trondheim, Norway`
- **Website**: the portfolio site once deployed
- **Social**: LinkedIn
- Leave the company field empty.

## 3. Repositories to pin (5 min)

Pin exactly three. Swap as better work lands.

| Pin | Repo | State |
|---|---|---|
| 1 | `MelhusKommune-public` | public, 77 files, sanitised, README already good — **pin now** |
| 2 | `Konsekvensutredning` | public, README is thin (533 B) — rewrite, still fine to pin |
| 3 | `Walltype-Export-Autodesk-Revit-API` | public, README decent — add a screenshot of the output |

`MelhusKommune` (private, 40 MB) is the source for the public copy. Keep it private.

**Not pinned, on purpose:** `work-timer` (a real tool — extension, installer, selfcheck —
just less relevant than the other three), `TEK17-tester` (empty, 1 KB), `threejs` /
`City_Planning` (no README). Swap in `ifc2plan` when it lands.

Every pinned repo needs: a one-line description, at least 3 topics, and a README whose
first paragraph says what it is and why it exists.

## 4. Topics (5 min)

Use only what's true for the repo. Consistent vocabulary is what makes you searchable.

```
ifc  revit-api  bim  aec  computational-geometry
python  fastapi  threejs  autodesk-platform-services  typescript  react
```

Aim for: `ifc`, `revit-api`, `bim` on the geometry repos; `python`, `fastapi` on the
services; `react`, `typescript`, `i18n` on the site.

## 5. Turn on private contributions (30 seconds)

Settings → Public profile → **Include private contributions on my profile**.

You have two years of work in private repos. This shows the activity graph without exposing
a single repository name or line of code. It is the difference between "did nothing since
2024" and "works constantly, just not publicly".

## 6. Clean up — do NOT archive

Earlier advice to archive the old repos was wrong: **archiving does not hide them.** They
stay in your repository list with an "Archived" badge, and the contribution history stays
either way. Making them private is what hides them — and that also deletes the green
squares, which is the opposite of what you want.

Leave everything public. The fix for a profile that looks empty is pins plus private
contribution counts, not deletion.

## Rules

- **No client names anywhere.** Not in the README, not in a repo description, not in a
  commit message. See the no-naming rules in `../../jobsearch/strategy.md`.
- No emoji, no badges, no "passionate developer", no skill percentages.
- Every claim in the README must be something you can talk about for five minutes.
