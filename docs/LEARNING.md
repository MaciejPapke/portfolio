# Learning backlog — as a to-do list

Captured 2026-12-24. Three tracks, in this order: **systems knowledge** (the map), **C**
(short, for the memory model), **Rust** (longer, on the real Arc codebase), with
**security / fuzzing** on the side. No time estimates — order is what matters.
A block is done when it has a checkbox ticked **and** something runnable or written.

**For the step-by-step order that ties every learning block to a language and an Arc
deliverable, read [STEPS.md](STEPS.md) first — this file is the detail behind it.**

---

## Track 0 — systems knowledge: the map under the languages

**Read first — the concepts:** OSTEP (processes, virtual memory, concurrency, file systems),
CS:APP (bits, machine code, memory hierarchy), DDIA (storage, transactions, queues),
networking basics, profiling.

**Practice (optional, alongside — not the priority):**
[OSER — Open Systems Engineering Roadmap](https://oser.cc/) + [Beej's Guide to C](https://beej.us/guide/bgc/html/split/).
Use OSER Foundation stage 1 (Unix CLI utilities → byte buffers → LRU) or a small
own-malloc/buffer exercise under AddressSanitizer only when a concept needs to be touched
with your hands. The kernel, device-driver and Raft specializations are a multi-year
curriculum — not now.

- [ ] OSER Foundation stage 1 (optional practice): Unix command-line utilities in C
- [ ] OSER Foundation stage 2 (optional): byte buffers and text parsing → LRU cache in C
- [ ] OSER Development toolchain: `cc`, `-Wall -Wextra`, GDB, Make, AddressSanitizer

**Why:** the languages are the vehicle; this is the judgement — knowing what a system should
be made of, where state lives, what happens when it fails, and why. That is the part that is
yours when working with AI: the model writes code, you own the structure.

- [ ] **CS:APP** — [Computer Systems: A Programmer's Perspective](https://csapp.cs.cmu.edu/):
      bits/integers/floats, machine-level code, memory hierarchy, linking, exceptions,
      virtual memory, I/O
- [ ] **OSTEP** — [Operating Systems: Three Easy Pieces](https://ostep.org/) (free online):
      processes, threads, scheduling, virtual memory, file systems, concurrency, locks
- [ ] **DDIA** — [Designing Data-Intensive Applications](https://dataintensive.net/):
      storage engines, indexes, replication, partitioning, transactions, queues,
      batch/stream
- [ ] **Networking basics** — [Beej's Guide to Network Programming](https://beej.us/guide/bgnet/),
      [High Performance Browser Networking](https://hpbn.co/): TCP/IP, TLS, HTTP/1-2-3,
      DNS, proxies, load balancers
- [ ] **Performance** — [Brendan Gregg](https://www.brendangregg.com/): profiling, how to
      read a flamegraph, cache effects, I/O vs CPU

**Map to my own experience** (write one paragraph each — what I did, what the theory says,
what I would do differently):
- [ ] GIL / thread blocking → process isolation and lifecycle
- [ ] Job state machine → conditional updates, idempotency, timeouts
- [ ] Transactional rebuild → transaction boundaries and verification
- [ ] Presigned URL delivery → object storage, why not stream through the API
- [ ] Converter pipeline → isolation per stage, golden files, subprocesses

**Done when:** I can look at an architecture diagram or a diff and say where the state is,
where it fails, what it costs, and what I would cut.

---

## Track 1 — C: the memory model and how a computer works

**Goal:** understand the machine — pointers, stack vs heap, arrays and strings, structs,
manual allocation, undefined behaviour, compiling and linking. A little C, with practice —
not C mastery.

**Read**
- [ ] K&R (*The C Programming Language*), chapters 1–5, or Beej's Guide to C up to pointers
- [ ] Optional companion: CS:APP chapters 1–3 (bits, integers, floating point, machine code)

**Exercises (small, in one repo)**
- [ ] Own `strlen`, `strcpy`, `strcmp` — then compare with the libc versions in behaviour
- [ ] Dynamic array (grow/shrink) using `malloc`/`realloc`/`free`
- [ ] Tiny hash map or linked list, freed with no leaks
- [ ] Compile with `gcc`/`clang` + a `Makefile`; run one program under
      **AddressSanitizer / Valgrind** and deliberately trigger a use-after-free and a buffer
      overflow — see what the machine actually lets you break
- [ ] Read the generated assembly (`gcc -S` / `objdump`) of one small function once

**Project block — pick one for fun (games hobby)**
- [ ] **CHIP-8 emulator** in C (SDL2 or raylib): memory array, opcode loop, display buffer,
      keypad. Best size — a whole computer in a few hundred lines
- [ ] or a rayCaster / Snake / Sokoban in **raylib** (C), just to see a game loop from below
- [ ] or **mesh/OBJ/STL parser CLI** in C (vertices, faces, bounding box, volume) — ties back
      to AEC geometry and byte-level parsing

**Done when**
- [ ] Repo pushed with README + Makefile (`c-playground`, `chip8-c` or similar)
- [ ] Blog post drafted: *"What writing a little C taught me about memory (stack, heap, pointers, UB)"*
- [ ] I can explain: stack vs heap, what a pointer is, why a buffer overflow is possible,
      what a segfault is, why `free` twice is bad

---

## Track 2 — Rust: rewrite the part of Arc that makes sense

**Verdict (asked 2026-12-24): yes to Rust on Arc — but scope it to the geometry kernel.
Not a rewrite of the whole project.**

Why not everything: Arc's React/three.js UI, FastAPI routes and schema are already fine
and rewriting them in Rust costs weeks and buys nothing. The part where Rust pays off is
the **compute kernel** — the pure functions that turn geometry into numbers. It can be
benchmarked against the Python, tested with the existing golden tests, and exposed back to
Python with PyO3 (or compiled to WASM for the browser later).

### Block 1 — Rust fundamentals, on the side
- [ ] Rust Book ch. 1–10 (ownership, borrowing, lifetimes, structs, enums, traits, tests)
- [ ] `rustlings` exercises; `cargo fmt`, `cargo clippy`
- [ ] Re-do the small exercises from Track 1 in Rust and feel the compiler stop you

### Block 2 — `arc-geom`: port Arc's geometry kernel
Target: `Arc/backend/arc/geometry.py` — pure functions, no framework dependencies:

- [ ] Create crate `arc-geom` (library + tests), workspace separate from the app
- [ ] Port, function by function, with tests copied from `Arc/backend/tests/`:
  - [ ] `wall_length`
  - [ ] `polygon_area`
  - [ ] `shared_edge`
  - [ ] `offset_polygon` + `_line_intersection`
  - [ ] `trim_corners`
  - [ ] `facts` (the one that composes them)
- [ ] Golden tests: same inputs → same outputs as the Python, to tolerance
- [ ] Benchmark: Rust vs Python (`criterion` and `pytest-benchmark`) on a generated project
      of 100 / 1000 / 10 000 walls; write the numbers down

### Block 3 — plug it into Arc
- [ ] Python bindings with **PyO3 + maturin**; `import arc_geom`
- [ ] Keep the same function signatures; backend switches to the Rust module
- [ ] `pytest` suite passes unchanged; measure the API latency before/after
- [ ] One paragraph in the Arc README on the boundary (what is Python, what is Rust, why)

### Block 4 — optional, only if Block 3 lands
- [ ] Compile the same crate to **WASM** (`wasm-bindgen`) and use it from the frontend for
      `frontend/src/geometry.ts`'s `wallSolids` (the repeated-geometry hot path)
- [ ] Post: *"Same answers, measured speed: rewriting Arc's geometry kernel in Rust"*

**Done when**
- [ ] `arc-geom` repo/crate exists with tests + benchmark numbers
- [ ] Arc uses it in production path (backend) and tests still pass
- [ ] Blog post written with the benchmark table
- [ ] I can explain: ownership vs garbage collection, borrow checker, `Result`/`Option`,
      why Rust can call into Python with no runtime

---

## Track 3 — security, on the side: read widely first, then fuzz

Not a target role — a second lens on the same code.

- [ ] **Read holistically:** *Security Engineering* (Ross Anderson, free chapters online) —
      threat modelling, access control, crypto, privacy; skip the parts that do not stick
- [ ] OWASP Top 10 / PortSwigger Web Security Academy — the web basics (injection, auth,
      session, SSRF) so the words in job ads mean something
- [ ] **Threat-model one of my own apps** (Arc): assets, trust boundaries, untrusted inputs,
      what a malicious IFC file could do
- [ ] **Memory safety:** why buffer overflows and use-after-free exist in C and are stopped
      by Rust — connects Track 1 and Track 2
- [ ] **Fuzz an IFC parser** (`cargo-fuzz` on a Rust parser, or AFL++/libFuzzer on an
      open-source IFC/STEP library); record crashes and write them up
- [ ] Optional: one CTF / picoCTF set to see if the interest is real

**Done when:** a short written threat model for Arc and a fuzzing write-up exist.

---

## Where learning lands — Arc as the lab

**Rule (2026-12-24): the default destination for a finished learning block is Arc**, because a
lesson that changes real code counts; a tutorial repo does not. But with two guards:

1. **Not everything is Arc.** OSER's Unix tools, a CHIP-8 emulator, an allocator — those are
   fundamentals for a separate `c-lab` repo. Forcing them into Arc makes Arc a school project.
2. **Arc stays shippable.** Learning goes into a branch or a side crate; it is merged only
   when tests pass and it is faster/cleaner/safer than before. Arc's public demo is a job
   asset — never broke for a lesson.

| What I learn (OSER / Track) | Where it lands in Arc |
|---|---|
| argv, stdin/stdout/exit codes, small C tools (Track 1) | an `arc` command-line tool — `arc stats`, `arc validate`, `arc clip` on a project file |
| Byte buffers, text parsing, limits (Track 1) | fast parsing of project JSON / IFC text inside the geometry kernel; input limits on untrusted files |
| Pointers, struct layout, manual allocation (Track 1) | reading and reviewing the Rust layout of `arc-geom`; why copies cost |
| LRU cache, data structures (OSER stage 1–2) | caching computed solids / facts instead of recomputing per request |
| OS: processes, threads, IPC, queues (Track 0, OSTEP) | Arc backend job execution: parallel plan builds, worker timeouts, backpressure |
| Interpreter / VM (OSER Languages) | the parametric command layer — rules as data, commands executed by an engine |
| Memory safety + hostile input (Track 3) | threat model of Arc's IFC import; fuzz the parser; reject malformed files cleanly |
| Rust ownership, errors, traits (Track 2) | `arc-geom` kernel, PyO3 binding, WASM for the browser |
| Benchmarking + profiling (Track 0) | benchmark table for the geometry kernel and the Arc README |

**Done when:** each learning block has a line in the Arc changelog, a test, a benchmark or a
post — "learned X → changed Y in Arc → measured Z".

---

## Certificates — policy (2026-12-26)

| Certificate | Verdict | Why |
|---|---|---|
| Coding certificates (free or paid — Coursera, edX, LinkedIn Learning, bootcamps) | **Skip** | With two years of production work and a public portfolio they add ~nothing; free ones add less than nothing on a CV |
| Cloud certificate — AWS SAA / Azure AZ-104 (only one) | **Maybe, later** | Some big enterprises/consultancies filter on it; do it only for a specific ad |
| Bimcorner "Become BIM Coordinator" course | **Read the free lessons, don't buy for the certificate** | Great domain vocabulary (Norwegian BIM coordination habits, MMI, ISO 19650); the certificate is a commercial course, not an industry standard |
| buildingSMART Professional Certification — Foundation (openBIM) | **The one worth paying for** | The only recognised industry certification in the domain; free entry-level intro at education.buildingsmart.org; do it around Step 1–2 (IFC + rules) |

**Rule:** a certificate is worth it only if (a) a job ad names it, or (b) it is the industry
standard (buildingSMART), or (c) it changes what I can build. Otherwise the learning is free —
just don't buy the paper.

**Bimcorner:** the 11 email lessons are a good free domain read — read them, no purchase.
Possible output: a post on "what a BIM coordinator actually does in Norway" (from their
case studies + own Melhus experience).

**BIM coordinator / BIM management — parked (2026-12-26).** Not a target role. Maciej keeps
it as a fallback only if the developer search doesn't land. No courses, no certificates, no
applications in that direction. Revisit only on his say-so.

---

## Blog posts that fall out of these tracks (also in IDEAS.md)

| Post | From | Status |
|---|---|---|
| What writing a little C taught me about memory | Track 1 | idea |
| From Python to Rust: rewriting Arc's geometry kernel (with benchmarks) | Track 2 | idea |
| Why I did not rewrite my whole app in Rust | Track 2 | idea |

---

## Rules

- C is the short track: learn the memory model, build one project, write the post, move on.
- Rust is not a new identity — it lives inside Arc and the Arc writeup.
- Portfolio proof beats tutorial progress: every block ends in a repo, a test or a post.
- No client data, no former-employer material in anything published.
