# STEPS — what I build, what I learn, in what order

One list. Each step names **what to build**, **the language**, **the architecture idea being
learned**, **what to read**, and **how I know it is done**. Learning backlog with more detail:
[LEARNING.md](LEARNING.md). Market reasons: [`../../jobsearch/market-research-2026-12.md`](../../jobsearch/market-research-2026-12.md).

Rules: one step at a time, in order. Arc stays public and working at every step.
Approved 2026-12-24.

---

## Master table

| # | Build | Language / tools | Main architecture idea | Job proof |
|---|---|---|---|---|
| 0 | systems knowledge: concepts first — OSTEP, CS:APP, DDIA; C only as side practice | concepts · C optional | how processes, memory, storage and networks actually work | "knows what's under the hood" |
| 1 | Arc: IFC4 out → read back → clip plane → 2D plan, public URL | Python, TypeScript, React, three.js | schema ↔ engine ↔ adapter ↔ UI; round-trip | IFC/Revit/BIM + browser 3D |
| 2 | TEK17 rules as data: PASS / FAIL / UNKNOWN | Python, JSON/YAML | rules as data, three-valued logic | Norway compliance niche |
| 3 | Eval harness for the AI command layer | Python, pytest, tool calling | LLM plans, engine computes, evals prove | applied AI / RAG / evals |
| 4 | `arc` CLI + Dockerfile | Python (C concepts from OSER) | process boundary, exit codes, packaging | production CLI |
| 5 | `arc-geom` Rust kernel + PyO3/WASM + benchmark | Rust | ownership, FFI boundary, measurement | systems / performance |
| 6 | One C# Revit add-in repo | C# / .NET, Revit API | typed API, transactions | closes the C#/.NET AEC gap |
| 7 | Fuzz the IFC import | Rust or C | hostile input, memory safety | security on the side |

---

## Step 0 — Systems knowledge (background, always on; **concepts first, C second**)

**Priority:** understand what matters about how machines work *before* learning C syntax.
C is a practice tool to touch a concept, not the curriculum. (Corrected 2026-12-25.)

**Learn in this order** — full titles and links are in the [reading list](#reading-list--what-the-short-names-mean) at the bottom of this file.
1. **OSTEP** — *Operating Systems: Three Easy Pieces* (free) — processes, threads,
   scheduling, virtual memory, file systems, concurrency, locks. Start at chapters 1–4. This
   is the book that explains what you already fought: why a thread blocked a worker, why a
   child process fixed it, what a timeout really is.
2. **CS:APP** — *Computer Systems: A Programmer's Perspective*: chapters 1–3 — bits,
   integers, floats, machine code; then ch. 6 (memory hierarchy), ch. 9 (virtual memory),
   ch. 10 (I/O).
3. **DDIA** — *Designing Data-Intensive Applications*: storage engines, indexes,
   replication, partitioning, transactions, queues. Maps onto the job state machine,
   transaction boundaries and presigned URL delivery.
4. **Networking basics** — TCP/IP, TLS, HTTP/1-2-3, DNS, proxies, load balancers.
5. **Performance** — profiling, flamegraphs, cache effects, I/O vs CPU.

**C alongside — optional practice, not a gate**
- [ ] Beej's Guide to C: pointers, arrays, strings (the chapters only when a concept needs it)
- [ ] OSER Foundation stage 1 (`echo`, `cat`, `wc` …) or a tiny own-malloc / buffer exercise
      run under AddressSanitizer to *see* the concept — skip if it slows the main reading
- [ ] CHIP-8 or mesh parser only if it stays fun

**Done when:** the five "map to my own experience" paragraphs in LEARNING.md are written
(GIL → process isolation, job state machine → conditional updates, transactional rebuild,
presigned URLs, converter pipeline) and I can explain: process vs thread, virtual memory,
why the GIL blocks a worker, what a transaction boundary does, and where a system fails
when a job dies.

---

## Step 1 — IFC round trip in the browser (the flagship)

**Why first:** it is the one thing a stranger can open and click, and it proves the domain.
**Build:**
1. IFC4 **export** from Arc's own schema — subset: `IfcProject`, `IfcSite`, `IfcBuilding`,
   `IfcBuildingStorey`, `IfcWall`/`IfcWallStandardCase`, `IfcSlab`, `IfcOpeningElement`,
   `IfcDoor`, `IfcWindow`, `IfcSpace` + relationships (`ContainedInSpatialStructure`,
   `VoidsElement`, `FillsElement`).
2. IFC **import** of that file + 2–3 public sample files.
3. Clip plane → 2D plan in the browser; public URL; README GIF + 3 screenshots.
4. Round-trip test: Arc → IFC → Arc is lossless on the subset.

**Language / tools:** Python (FastAPI, STEP text writer/reader), TypeScript + React +
three.js. `ifcopenshell` allowed for validation, not required for the writer.
**Architecture you learn:** STEP/ISO 10303 text format; entity vs instance; GUIDs;
spatial hierarchy; the separation **schema → pure engine → adapters (IFC, API, CLI) → UI**;
orthographic section instead of re-export; golden-file and round-trip tests.
**Read:** IFC4 schema subset (buildingSMART docs / IfcOpenShell docs); three.js clipping
planes; STEP syntax.
**IFC sources:** Arc's own output; public samples (buildingSMART datasets, IfcOpenShell
tests, KIT IFC examples, web-ifc/Bonsai/FreeCAD test files — check licence, prefer
fetch-in-test); generated `ifcopenshell` fixtures for edge cases.
**Done when:** URL live; Arc's own IFC opens in Arc and in an independent viewer (web-ifc or
Bonsai); round-trip test green; README has the GIF.

---

## Step 2 — TEK17 rules as data: PASS / FAIL / UNKNOWN

**Build:** a small rules file (JSON/YAML) → rule engine over the parsed model → per-rule
result on the sample house, with the reason shown. Keep it a demo, not a rule database.
**Language / tools:** Python (Arc `law.py`), dataclasses/Pydantic, pytest.
**Architecture you learn:** rules-as-data vs rules-in-code (a regulation change is an edit);
three-valued logic (PASS / FAIL / UNKNOWN — never guess); explanations attached to results;
tests per rule.
**Read:** TEK17 chapters relevant to the rules you pick (e.g. ceiling height, window area,
door widths); how rule engines separate facts from rules.
**Done when:** at least 5–8 rules on the sample house, tests pass, one page in docs explains
what PASS/FAIL/UNKNOWN mean.

---

## Step 3 — Eval harness for the AI command layer

**Build:** ~20 golden commands (text → expected operations on the model); a pytest run that
reports pass/fail and a score; the command layer returns typed operations the engine
executes. Optional: tiny RAG over public TEK17 text that feeds an answer into an eval.
**Language / tools:** Python, pytest, JSONL golden set, tool calling / typed schemas.
**Architecture you learn:** the model plans, deterministic code computes; structured
output at the boundary; evals vs tests; golden sets; regression gates; where RAG helps and
where it lies (groundedness, "I don't know"); LLM-as-judge pitfalls; precision/recall on
command intent.
**Read:** the RAG/evals research notes in [IDEAS.md](IDEAS.md); tool-calling / structured
output docs; embeddings + vector store basics; RAG evaluation basics.
**Done when:** `pytest evals` prints a score and failures; a failing command is visible and
explainable; post draft.

---

## Step 4 — `arc` CLI + Dockerfile

**Build:** `arc stats`, `arc validate`, `arc clip` on a project/IFC file; exit codes; Dockerfile.
**Language / tools:** Python (argparse/typer), Docker. C concepts from Step 0 apply here.
**Architecture you learn:** argv / stdin / stdout / stderr / exit codes; a thin CLI over the
same engine the API uses; packaging; containers; the process boundary (same reason a GIL-bound
worker needs a child process).
**Read:** OSER Unix utilities (Step 0); CLI design conventions; a Dockerfile minimal guide.
**Done when:** installs and runs on a clean folder; tests; README has a one-line demo.

---

## Step 5 — `arc-geom` Rust kernel

**Build:** crate porting `backend/arc/geometry.py` functions (`wall_length`, `polygon_area`,
`shared_edge`, `offset_polygon`, `trim_corners`, `facts`); golden tests copied; `criterion`
benchmark vs Python; PyO3 + maturin; optional WASM for `frontend/src/geometry.ts`.
**Language / tools:** Rust, cargo, criterion, PyO3/maturin, wasm-bindgen.
**Architecture you learn:** ownership, borrowing, lifetimes; `Result`/`Option`; FFI boundary
(Python ↔ Rust, browser ↔ WASM); what crosses the boundary and what is copied; benchmark
design; keeping the API contract identical while replacing the implementation.
**Read:** Rust Book chapters 1–10; rustlings; PyO3 user guide; criterion docs.
**Done when:** Arc backend uses the Rust module, `pytest` passes unchanged, benchmark table
in README, post: *"Same answers, measured speed"*.

---

## Step 6 — One C# Revit add-in (separate repo)

**Why:** Reope, DiRoots, Speckle and Modmation all ask C#/.NET + Revit API. This closes the
only recurring AEC gap.
**Build:** a small Revit add-in in C# — e.g. wall-type exporter (the C# cousin of the
pyRevit Walltype repo) — with README and a screenshot of the result.
**Language / tools:** C#, .NET, Revit API (`ExternalCommand`, transactions), NuGet.
**Architecture you learn:** typed API + transactions (seen from C# instead of IronPython);
.NET project layout; build/deploy of a Revit add-in; unit-testable logic separated from
the Revit host.
**Read:** Revit API getting-started + SDK samples; C# basics for .NET developers.
**Watch out:** needs Revit installed/licensed on the machine — confirm access before starting.
**Done when:** repo builds in Visual Studio, README explains run steps, screenshot exists.

---

## Step 7 — Fuzz the IFC import

**Build:** a fuzz target for the Rust IFC reader (cargo-fuzz) or the parser; seed corpus of
public files; run; triage crashes; fix or report; write-up.
**Language / tools:** Rust (cargo-fuzz) or C (AFL++/libFuzzer); ASan if C.
**Architecture you learn:** untrusted input, input limits, defensive parsing, memory safety;
threat model of a file parser; fuzzing vs unit tests; coverage.
**Read:** cargo-fuzz book; *Security Engineering* (Anderson) threat-modelling chapters;
OWASP input validation.
**Done when:** fuzz test committed, write-up of what was found, a short threat model for
Arc's IFC import.

---

## Reading list — what the short names mean

| Short name | What it is | Link |
|---|---|---|
| **OSTEP** | *Operating Systems: Three Easy Pieces* — Remzi & Andrea Arpaci-Dusseau. Free online. Start ch. 1–4 | https://ostep.org/ |
| **CS:APP** | *Computer Systems: A Programmer's Perspective* — Bryant & O'Hallaron. Use ch. 1–3, 6, 9, 10 | https://csapp.cs.cmu.edu/ |
| **DDIA** | *Designing Data-Intensive Applications* — Martin Kleppmann | https://dataintensive.net/ |
| **Networking** | *Beej's Guide to Network Programming* (free) + *High Performance Browser Networking* (free) | https://beej.us/guide/bgnet/ · https://hpbn.co/ |
| **Performance** | Brendan Gregg — *Systems Performance*; free talks & flamegraph material on his site | https://www.brendangregg.com/ |
| **OSER** | Open Systems Engineering Roadmap — projects with concepts and sources (optional C practice) | https://oser.cc/ |
| **Beej C** | *Beej's Guide to C Programming* — free, HTML | https://beej.us/guide/bgc/html/split/ |
| **Security Engineering** | Ross Anderson — free chapters online (Step 7 reading) | https://www.cl.cam.ac.uk/~rja14/book.html |
| **cargo-fuzz** | Rust fuzzing book (Step 7) | https://rust-fuzz.github.io/book/cargo-fuzz.html |
| **PyO3 guide** | Calling Rust from Python (Step 5) | https://pyo3.rs/ |
| **Rust Book** | *The Rust Programming Language* — free (Step 5) | https://doc.rust-lang.org/book/ |
| **The Revit API** | Revit API docs + SDK samples (Step 6) | https://www.revitapidocs.com/ |

## Where the languages are used (quick map)

| Language | Used in | Steps |
|---|---|---|
| **Python** | Arc backend, IFC export/import, rules, evals, CLI | 1, 2, 3, 4 |
| **TypeScript / React / three.js** | Arc frontend, plan view, viewer | 1 |
| **C** | optional practice only — memory model, OSER exercises, possible fuzzing | 0 (optional), 7 |
| **Rust** | `arc-geom` kernel, WASM, cargo-fuzz | 5, 7 |
| **C# / .NET** | Revit add-in repo | 6 |

## Rules for every step

- One step at a time; finish the "done when" before starting the next.
- Every step ends in a repo, a test, a benchmark or a post — not in reading alone.
- Never name the former client/product; techniques in my own words only.
- Job search runs in parallel; Arc is proof, not a job by itself.
