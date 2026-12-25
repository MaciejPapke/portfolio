# Post ideas — capture first, triage later

Master task list and strategy: [`../../jobsearch/README.md`](../../jobsearch/README.md).

Rule: **dump anything here, in any format, unfinished.** No idea is too small to write
down. Triage once a week; delete freely.

Sources: `../../ifc-revit-learnings.md` (§n) for the technical ones, `PLAN.md` for order.

---

## Untriaged dump

<!-- Anything goes. One line each. No promises. -->

- **What AI engineering hiring actually asks for** — RAG, evals, tool calling, agents, fine-tuning. Research the job ads + interview loops, don't guess. (2026-12-17)
- **Local, data-safe LLMs on my own machine** — run open models locally, test them, keep data off the cloud. Evidence + post.


---

## Triage

Columns: **Proves** = what a hiring manager concludes · **Effort** = S/M/L ·
**Status** = idea / drafting / written / published

| Idea | From | Proves | Effort | Status |
|---|---|---|---|---|
| A wall is not a wall: what an IFC file actually contains | §1 | domain depth no CS grad has | M | idea |
| Nothing exists until the commit survives | §2 | you debug systems that fail silently | M | idea |
| The thing that can only be copied, never created | §2 | API fluency at the edges | S | idea |
| Type vs instance: n elements, k types, not n types | §2 | you think about cost, not just correctness | S | idea |
| Bounding boxes lie | §2 | you distrust convenient APIs | S | idea |
| The cloud sandbox has no network | §2 | you know why local works and prod doesn't | S | idea |
| Publishing is not deploying | §3 | ops maturity beyond code | S | idea |
| Turning walls into rooms: polygonising a plan | §4 | the visually impressive one | L | idea |
| Outline extraction, or: why the outline was 12 cm wrong | §4 | geometric rigour | M | idea |
| Glass, frame, or garbage: splitting a mesh by meaning | §4 | ML-free classification, judgement | M | idea |
| An unknown survey: deriving scale from area | §4 | real-world problem solving, great diagram | M | idea |
| Your CPU-heavy endpoint is holding the interpreter lock | §5 | backend maturity | M | idea |
| Every state transition is a conditional update | §5 | you've been burned by races | S | idea |
| Most performance work is deleting work you throw away | §6 | measurement discipline | L | idea |
| "Shipped" is not "works" | §7 | honesty about verification | S | idea |
| Golden files, or why your axis was swapped | §7 | test design at a level above unit tests | M | idea |
| Keep a debug visualiser and stop guessing | §9 | tooling instinct | M | idea |
| One scene, two cameras | §9 | graphics judgement, great demo | S | idea |
| Your AI editor can't tell you when it's wrong | Jev / Arc | the differentiated post | L | idea |
| Architect by training, engineer by trade: what transferred | career | the positioning, and it's shareable | M | idea |
| What a permit drawing actually requires | domain | authority, and it's searchable | M | idea |
| The spreadsheet was the map: wildlife records from Excel to a public municipal map | Melhus (`melhus-kommune-notes.md`) | messy real data → trustworthy public output | M | idea |
| Hundreds of geotechnical documents, organised | Melhus (`melhus-kommune-notes.md`) | biggest impact at Melhus; process + tooling | M | idea |
| The AI engineer hiring bar: what they test and which parts I can already show | research (below) | direction for learning + which repo to build next | M | idea |
| Local, data-safe LLMs: running models on my own machine and testing them | research (below) | privacy-first AI; no cloud needed for sensitive building data | M | idea |
| What writing a little C taught me about memory | `LEARNING.md` Track 1 | you understand the machine, not just frameworks | S | idea |
| From Python to Rust: rewriting Arc's geometry kernel (with benchmarks) | `LEARNING.md` Track 2 | low-level + own code + measured | M | idea |
| Why I did not rewrite my whole app in Rust | `LEARNING.md` Track 2 | judgement: scope, boundaries, cost | S | idea |
| Fuzzing an IFC parser: what a malicious building file can do | `LEARNING.md` Track 3 | security inside the domain | M | idea |
| What systems programming changed about how I direct AI | `LEARNING.md` Track 0 | architecture judgement over code generation | M | idea |
| From checklist to PASS/FAIL/UNKNOWN: a compliance checker | TEK17 | you design for uncertainty | M | idea |
| How do you know a 3D viewer is correct? | research | you work on the unsolved part | L | idea |
| Do LLMs actually author geometry? (Blender, Bonsai, Rhino, Revit) | research | you measure what others only demo | L | idea |
| Demand factory: from shipping software to shipping results | research | you think past the deliverable | L | idea |
| Application architecture: the choices inside one app (case study 1) | roadmap.sh | you can defend a module boundary | M | idea |
| Solution architecture: how the pieces talk (case study 2, after 1) | roadmap.sh | you can scope a system, not a module | M | idea |

---

## Research topic: how do you know a 3D viewer is correct?

Status: open problem, unresolved. Not a post yet — a research project that produces one.
Effort: L. This is the most interesting thing in this file.

### The problem

Everything else in the stack has a verification story. Logic has unit tests. A pipeline
has end-to-end tests that assert on output. A UI has Playwright. A 3D viewer has
**nothing** — you can prove the app didn't crash, and prove the state is right, and still
ship a model that renders the north wall inside out.

And the fallback today is embarrassing: to check that a drawing or a model is right, an
agent (or a human) has to **go and read the source files** — parse the IFC, count the
walls, measure the areas. The viewer is the thing under test, and we verify it by not
looking at it.

### Why it's hard

- **The camera is an unbounded parameter.** One scene, infinite valid images. Coverage is
  a search problem, not a checklist.
- **Rendering isn't deterministic across machines.** Drivers, precision, AA, shadow
  filtering, GPU rasterisation. A golden PNG is a golden PNG *on one laptop*.
- **The failures are subtle, not loud.** Z-fighting, inverted winding, missing backfaces,
  depth precision, a clipped section box. Visually obvious to a human, invisible to a
  pixel diff, and often invisible in the data too.
- **No benchmark exists.** There is no "is this render correct" corpus, no metric, no
  baseline. Which is exactly why it's worth doing.
- **VLMs are weak where it matters.** Counting, occlusion, mirroring, left/right,
  inside/outside, scale. All measurable — and measuring them is a contribution.

### The ladder (cheap to expensive, most of it nobody does)

1. **Data-level invariants** — what we do now. Parse the model, assert counts, areas,
   connected components, no zero-area sub-shapes. Cheap, real, and says nothing about
   what a user sees.
2. **Deterministic snapshot** — fixed camera, fixed seed, AA and soft shadows off,
   `preserveDrawingBuffer`, wait for frames to settle, then perceptual diff (SSIM or
   pixelmatch) against a golden image. Works on one machine; ports badly.
3. **Projective invariants** — the good one. Take known model points and edges, project
   them through the *same* camera matrix, and assert the rendered result agrees:
   silhouette area, screen-space bounding box, edge intersections, occlusion order.
   Robust to shading, resolution and GPU. This is what a renderer actually promises.
4. **Differential rendering** — draw the same scene two ways (exploded plan projection vs
   3D silhouette, or two renderers) and compare the derived signatures. Disagreement is
   a bug in one of them.
5. **Instrumented render report** — have the renderer emit what it *believes* it did:
   camera pose, draw-call count, culled object ids, per-mesh screen-space bounds, LOD
   used. Then "visual testing" becomes "compare the report to the model", and the
   screenshot is only the last mile.
6. **VLM as judge** — a vision model answers "is the north wall present". Presumed
   brittle and uncalibrated until measured. Include it, but as a *subject*, not an oracle.

### What the post delivers

- The ladder above, with the honest cost of each rung.
- A small harness (one viewer, one scene set, ~10 cases) that asserts projective
  invariants, plus the numbers: what it catches that unit tests miss.
- A VLM evaluation: 20 rendered scenes, 5 injected defects each (mirrored, occluded,
  missing wall, wrong scale, wrong floor), asking a vision model to spot them. Report
  accuracy per defect type and the calibration curve.
- The takeaway: **make the model answer questions about itself** — a machine-readable
  render report — so an agent verifies geometry without guessing from pixels.

### Scope discipline

One viewer, one scene set, ten defects. No framework, no plugin API, no generality.
The value is the measurement, not the tool.

### Why it's worth doing

This is a known-unsolved problem in the exact niche being hired for. AEC companies all
have it, none of them have solved it, and "I built a way to tell whether a 3D view is
wrong, and here is where vision fails" is a stronger signal than any tutorial post.

---

## Research topic: do LLMs actually author geometry?

Status: idea. Effort: L. Second best idea in this file.

### The problem

There are videos of people asking a model to model a chair in Blender or a room in
Rhino. They all show one run that worked. Nobody shows the run rate, the rejected
outputs, the cost per usable asset, or whether the result is geometrically valid at all.

So the question isn't "can it" — it's **"at what rate, and can you trust the output"**.
Same question as the viewer post, pointed at the authoring side.

### Why it's worth doing

- It's the intersection of the two other projects: the command-bus design (how you make
  a model do something reliable) and the verification problem (how you know it's right).
  Same harness, third use.
- Nobody has numbers. Everyone has opinions and demo clips.
- Every AEC company is currently asking this internally and has no answer.

### Licence reality (this shapes the whole thing)

| Stack | Cost | Verdict |
|---|---|---|
| **Blender** (`bpy`) | free | the tractable one — script-only, headless, fast |
| **Bonsai / BlenderBIM** | free | **the differentiator** — free IFC authoring, closest open equivalent to Revit |
| **FreeCAD** | free | optional fourth, OCCT kernel |
| **Rhino** | 90-day eval | one deliberate push, not the baseline |
| **Revit** | 30-day trial, education licence, or APS Design Automation credits | headless via APS avoids a local licence entirely |

The free stack is the selling point: **anyone can rerun the benchmark.** "Trust me, I
had a licence" is exactly what makes this genre of post worthless.

### What makes it credible (most versions of this post are not)

- **Fixed task battery**, difficulty laddered: box → wall with an opening → L-shaped room
  → stair with 12 risers → a sheet with a title block. Ten tasks, published in the repo.
- **Harness**: script-only, headless, no GUI, no "it works on my machine".
- **N runs per task per model**, not one. LLMs are stochastic; a single run is an anecdote.
- **Metrics**: runs to first *valid* output · geometric validity (manifold, watertight,
  dimension error in mm) · semantic correctness (is it a wall? does the opening cut it?)
  · time and cost per valid asset.
- **Publish the failures.** The interesting finding is always the tail.

### Shelf life

Scores rot in three months. The harness doesn't. Ship the repo, date the snapshot in the
title ("September 2026"), and let the article be the method plus the numbers of that day.

---

## Research topic: demand factory — from shipping software to shipping results

Status: idea, and the most hype-contaminated one in this file. Effort: L.
Source: Diffusion AI's framing ("Build your Demand Factory", "Reboot your Product
Management"). Careful: the page actually linked — `/brownfield` — is about *verifying
rewrites*, not demand. Cite it for what it says.

### The claim worth taking seriously

When producing software becomes cheap, the constraint moves downstream. A software
factory optimises supply; nobody buys a factory. What stays scarce is knowing what
someone wants and reaching the person who wants it.

### The claim to distrust

"Demand factory" as a slogan. You cannot automate trust. Marketing is a feedback loop
with humans in it, and a loop only closes if the agent can see the outcome.

### The one genuinely new idea

An agent that **operates the thing it built and reads the results**: publish → watch
impressions, replies, signups, retention → change the product or the message → repeat.

That needs instrumentation, and instrumentation is the same problem as the geometry
posts. So: **verification is what makes autonomy possible — in geometry and in demand.**
That sentence is the whole article, and it's the thread joining three of the ideas here.

### Why it's yours to write

Two years where the product was specified by domain experts and the deliverable was a
drawing that either got approved or didn't. The value was never the code. You can write
this without being a marketer — and most people writing it are marketers.

### The pilot (this is the blocker — solve it with something free)

**This site.** The software is already built; the missing half is demand.

- Loop: publish → measure (Search Console impressions, referrers, replies, direct
  inbound) → rewrite the title and the opening based on what got clicked → publish again.
- Report: impressions → clicks, conversations per post, hours per post, cost per
  conversation. Small n, honestly labelled as small n.
- Second pilot: **Arc** — build nothing beyond the IFC clip-plane demo until ten people say
  they'd use it. That is the demand test, and it costs a week instead of a month.

### Where it goes wrong

- Reading as "I stopped coding and became a marketer". The moat is *both*. If the post
  implies you no longer build, it damages the job search it was meant to help.
- Selling hours. "More clients, more gross margin" only holds with a productised offer
  and a measurable outcome; otherwise it's agency work with extra steps.
- Framework-first writing. Credibility is one pilot and its numbers, not a diagram with
  five boxes and arrows.

---

## Research topic: the AI engineer hiring bar — and local, data-safe LLMs

Status: to research (noted 2026-12-17). Two linked things: **what employers actually test
for an AI engineer role**, and **how to run/test LLMs locally so data never leaves the
machine**. Do not write a post before a small experiment exists.

### A. What the market looks for — read the ads, then the interview loops

Collect 20–30 job descriptions (AI engineer / applied AI / forward-deployed / LLM engineer,
Norway + EU remote + AEC-tech) and tally which words actually repeat. Working list to verify,
not assume:

- [ ] **RAG** — chunking, embeddings, vector store, hybrid search, reranking, citations,
      "answer only from the sources" and measuring groundedness
- [ ] **Evals** — golden datasets, regression tests for prompts, LLM-as-judge and its
      failure modes, pass/fail metrics, cost/latency per query
- [ ] **Tool calling / structured output** — typed schemas, function calling, retries,
      validation at the boundary (this is the Arc / Jev pattern)
- [ ] **Agents** — planning vs execution, MCP, sandboxing, human approval, failure recovery
- [ ] **Fine-tuning** — LoRA / small training runs, when it beats RAG (usually it doesn't),
      dataset prep; know the trade-off and say so
- [ ] **Serving / infra** — vLLM, quantization, GPU vs CPU, streaming, tokens/sec, context
      limits, embeddings at scale
- [ ] **Safety, privacy and observability** — prompt injection, data residency, traces,
      prompt versioning

Output of A: a one-page table "what they ask → do I have evidence → what to build" with
the gaps ranked.

### B. Local, data-safe LLMs on my own machine

Why it matters for my domain: municipal geodata, customer drawings and building models are
sensitive. "The model runs locally, nothing leaves the machine" is a selling point in AEC /
public sector and a way to show AI infra skills without an API key.

- [ ] **What I already have:** local models on this PC (check the HF cache / odysseus setup)
      — which models, which sizes, which runtime (Ollama, llama.cpp, vLLM, LM Studio)
- [ ] Run one small open model locally for real (e.g. Qwen / Llama / ERNIE class, 4-bit)
- [ ] **Build a tiny local RAG:** 50–200 of my own documents (IFC/Revit notes, TEK17
      snippets, Melhus code comments, plan docs) → embeddings → local vector store → local
      model answers with citations → a small eval set of ~20 questions and a score
- [ ] **Test the model, not just demo it:** groundedness, hallucination on unanswerable
      questions (must say "I don't know"), latency, RAM/VRAM, cost = zero
- [ ] Compare: local 4-bit model vs a hosted API on the same eval — where local wins
      (privacy, cost, offline) and where it loses (quality)
- [ ] **Possible public repo:** `local-rag-eval` or similar — runnable on a laptop, tests,
      README with the numbers, Docker
- [ ] **Post angle:** "I asked an AI about my own documents without anything leaving my
      laptop — here is what it got wrong" + a second one "RAG is not magic: what the eval
      showed"

### Guardrails

- No client data, customer drawings or internal files in any public eval. Use own notes,
  public regulations (TEK17), public IFC samples and published code.
- A post only counts once the eval exists — numbers, not impressions.
- This is for the current AI work pipeline and Arc; it does not replace `Arc` shipping.

---

## Case study pair: application architecture → solution architecture

Status: idea. Effort: M for the first, M for the second. Source:
[roadmap.sh/software-architect](https://roadmap.sh/software-architect) — the nodes
`levels-of-architecture`, `application-architecture`, `solution-architecture`.

### Why a pair, and why in this order

The roadmap splits architecture by **scope**, not by tool. Application architecture is
the internals of one application — modules, layers, and how data access, business logic
and UI are kept apart. Solution architecture is how several applications and systems
work together to satisfy one business need — integration points, data flow, technology
choices across components. Enterprise architecture is the company-wide level and is not
ours to write about.

Writing one post per level, on the same system, proves the distinction instead of
quoting it. The pair also fixes the usual failure of architecture posts: they describe a
diagram nobody had to live with. Here every section is **the choice, the alternatives,
what it cost** — and a section without a cost gets cut, because a choice with no cost is
a preference.

Both use an **architecture decision record** format, published as the body: context,
options considered, decision, consequences, and what would make us reverse it.

### Post 1 — Application architecture: how one app is put together

The system: one real application, scrubbed (or Arc if the real one can't be scrubbed).

- **Where the boundary sits.** The document model is IFC itself, not an internal model
  that exports IFC. Native means every edit is a model operation, not a conversion —
  what that bought and what it made expensive.
- **One owner for mutations.** A command bus instead of setters scattered across the UI.
  The wrong assumption it kills: "the next render will sort out the state".
- **Layers that actually exist** — model, geometry, render, UI — and the dependency
  direction between them, enforced by a lint on the import graph rather than by a wiki.
- **What we deliberately did not use**: no ORM, no CQRS, no microservices, no plugin
  API. Each with the reason, not the fashion.
- **Measurement** (required): one representative feature's diff before and after the
  command bus — files touched, lines changed, tests added — plus the forbidden-import
  count the lint now blocks.
- **Diagram**: module graph with the arrows that are not allowed to exist.

Proves: you can draw your own system and defend every line on it.

### Post 2 — Solution architecture: how the pieces talk (later, separate)

Same system, wider zoom. Written only after post 1 is published, because it references
it and because the two must not blur.

- **Integration points**: browser editor ↔ compute backend ↔ authoring environment ↔
  drawing/sheet output. Who owns state at each hop, and what the contract is.
- **The identity problem**: one stable per-element id across processes, and where it
  breaks (regenerated ids, copied elements, partial imports).
- **Transport choices**: one-shot HTTP job vs stream (SSE/WebSocket); why polling was
  correct first and what forced the change.
- **Sync vs async**: what must be deterministic and recomputable, what may be eventual,
  and which decisions became eventual *by accident*.
- **Runtime choice**: serverless for the site, containers for the compute — the reason
  is execution limits, not enthusiasm.
- **Trust boundaries and auth**: who can see a design, where the token lives, what the
  backend refuses to accept from the client.
- **Measurement** (required): cost and latency per hop for one real request, and the
  concrete failure that forced each split.
- **Diagrams**: a solution context diagram and one sequence diagram of a single request.

Proves: you can scope a whole system, not just a module.

### Guardrails

- Post 2 needs post 1 in the world first. Do not draft both; max 3 in drafting applies.
- **Scrub test is mandatory**: techniques and choices only — no client names, no
  customer drawings, no business figures, no screenshots of their output.
- roadmap.sh nodes to *cite*, not re-teach: `ddd`, `cqrs-eventual-consistency`,
  `microservices`, `serverless`, `layered`, `patterns--design-principles`,
  `apis--integrations`, `documentation`, `decision-making`. The value is the case, not
  the glossary.
- Each post gets one diagram the reader could redraw from memory, not a matrix of boxes.

---

## Rules

- **Max 3 in drafting.** More than that and nothing ships.
- A post is worth writing when it has: one problem, one wrong assumption, one measurement,
  one diagram. If it has no measurement, it's a note, not a post.
- If an idea survives two weeks in "idea" without you wanting to write it, delete it.
- Anything touching former-employer material must pass the scrub test first (technique
  only, no names, no client data, no figures).
