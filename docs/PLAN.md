# Public proof — plan

Companion to [`../../jobsearch/README.md`](../../jobsearch/README.md), which holds the
master task list. This file covers only the public artefacts: the site, the posts, the
repositories, and how they reach people.

Knowledge source: [`../../ifc-revit-learnings.md`](../../ifc-revit-learnings.md) — scrubbed,
safe to publish from. Post backlog and research topics: [`IDEAS.md`](IDEAS.md).

Rule throughout: **techniques, never their code.** No client names, no customer data, no
business figures, no screenshots of their output.

---

## What exists now

| Artefact | State |
|---|---|
| Site (React + MDX, EN/NO) | live at https://portfolio.maciejpapke.workers.dev, one placeholder post |
| `docs/PLAN.md` | this file |
| `docs/IDEAS.md` | 22 post ideas + 3 research topics |
| `docs/arc-editor-chat-post.md` | hook, thesis, structure, distribution |
| `docs/github-profile-README.md` | draft; the live version is on GitHub |
| `ifc-revit-learnings.md` | 10 sections, scrubbed |
| GitHub profile | README live, 3 repos pinned with topics |
| **Arc** | code exists, but **no git repo, no README, not deployed** — the gap now |

---

## 1. GitHub profile — 2 hours, first

- [ ] `MaciejPapke/MaciejPapke` repo with `README.md` (draft in `docs/`)
- [ ] Avatar, bio, location, LinkedIn link
- [ ] Pin exactly 3 repos
- [ ] Every pinned repo: description, **topics**, README with a screenshot
- [ ] Archive or privatise the graveyard (`tattoo-artist-website`, `the-game`,
      `generative_ai_discord_bot`) — an empty-but-recent profile reads better

Topics to use: `ifc`, `revit-api`, `bim`, `computational-geometry`, `python`,
`autodesk-platform-services`, `aec`, `threejs`.

## 2. Arc — make it public, 2–3 weeks

The flagship is Arc, not a separate plan generator. A plan is a section through a model, and
the honest way to show that is to do it in the viewer: open a real IFC file in the browser,
cut it with a clip plane, and read the result as a drawing — same Three.js scene, orthographic
camera. That is one artefact instead of two, and it is the thing a recruiter can click.

- [ ] `git init`, public repo `MaciejPapke/arc`, README with the problem and one screenshot
- [ ] Deploy the frontend (Cloudflare Worker, same pipeline as the site) so a stranger can open it
- [ ] Load a public IFC file, orbit it in 3D, cut it with a clip plane, show the plan section
- [ ] README: one architecture diagram, the clip-plane plan as the hero image, install,
      "what I'd do differently"
- [ ] Tests over a small public IFC corpus (geometry in, expected counts/sections out)
- [ ] Tag `v0.1.0`, then post

Blocker to accept up front: no viewer, no demo. If the IFC loading is not already working, cut
the scope to one sample file and one clip plane — not an editor, not compliance, not the LLM
harness.

## 3. Two posts, then stop writing

- [ ] **"A wall is not a wall: what an IFC file actually contains"** — from §1, no IP risk,
      publishable today
- [ ] **"Your AI editor can't tell you when it's wrong"** — `docs/arc-editor-chat-post.md`,
      needs the Arc command bus to exist first

Both: hook in the first 40 words, one hand-drawn SVG diagram, under 1,200 words, one
failure case shown.

## 4. Distribution

The site is the archive, not the channel.

1. **LinkedIn, native long-form** — hook in the first three lines, 300 words, link in the
   first comment. AEC-tech hiring happens here more than on any job board.
2. **The communities** — Speckle forum, That Open Company, IfcOpenShell Discourse,
   r/Revit, r/BIM. Post the result and the numbers, never "check out my blog". Answer one
   existing question in the same visit.
3. **Hacker News** — the Jev post only; one shot, Tue–Thu, US morning.
4. **dev.to cross-post** with a canonical link back.

Cadence: one post every 10 days. Consistency is the signal, not volume.

## 5. Research topics — bottom of the list, on purpose

In [`IDEAS.md`](IDEAS.md): **3D-viewer verification**, **LLM geometry authoring**,
**demand factory**. They share one thesis — *verification is what makes autonomy
possible* — and together they're the strongest long-term signal. Each needs something
that doesn't exist yet (a viewer, a licence-free harness, a site with traffic). Start
them when there are interviews to discuss them in, not before.

---

## Sequencing

| When | Work |
|---|---|
| Week 1 | GitHub profile, CV variants, 10 base-camp applications |
| Weeks 2–4 | Arc public: repo, deploy, IFC clip-plane demo, v0.1 tag + post #1 |
| Week 5 | Outreach: 20 messages, 10 companies |
| Week 6+ | Jev post + demo; applications continue in parallel |

Applications run from week 1 regardless. This plan stacks the odds; it does not replace
applying.
