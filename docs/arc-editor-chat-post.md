# Post: "Your AI editor can't tell you when it's wrong"

Pointer to the source of truth:
[`../../Arc/docs/editor-chat/README.md`](../../Arc/docs/editor-chat/README.md)

That document is the spec. This one is the *story* — what a reader sees.

---

## The hook (first screen, ~40 words)

> Every AI editor demo shows a chat box and a house. None of them show what happens when
> you say "delete the wall" and it deletes a structural one.
>
> I built the same intent four ways — hand-written rules, a System One model that can't
> produce a type error, a local 2B model, and a frontier model — and measured which one
> you can trust with a delete.

## The thesis (one sentence, say it twice)

**A chat model will tell you what it thinks. It won't tell you when it's guessing. Without
that second thing you can't automate anything — you can only suggest it.**

That's the whole article. Everything else is evidence.

## Structure (60-second read, then depth on demand)

1. **The constraint.** Language is unbounded, an editor is a finite set of commands.
2. **One bus.** Chat emits the same typed commands the buttons emit. One diagram.
3. **Four tiers, one table.** µs / 100ms / 1s / 5s. Cost, latency, where each wins,
   and — the new column — *does it know when it's wrong*.
4. **The escalation policy.** Thresholds per command class. Destructive needs 0.95.
   This is the only slide anyone will quote.
5. **The reliability curve.** Confidence 0.5→1.0 on x, accuracy on y, three lines.
   The one chart that decides the argument.
6. **What I'd ship.** Cascade: rules for the bulk, Jev for the tail, frontier to *talk*.
7. **Live demo.** Type into it. It shows which tier answered, with what confidence.

## The visual (the piece's whole impact)

Same sentence travelling down four lanes, each showing latency and confidence; the lanes
that defer go grey, the one that acts lights up. Reuse as page header and social image.
One watch, and the reader has the article.

Second visual: the reliability curve. Hand-drawn SVG, three lines, one axis annotation.

## Rules for this post

- Under 1,200 words. Tables instead of paragraphs wherever possible.
- No "in this article we will". Start with the wall.
- Every claim has a number or is marked as a hunch.
- Show one failure per tier. Readers trust the author who shows the miss.
- Cite TypeSafe's claim, then test it yourself — don't launder their benchmark as yours.

## Attribution

Jev / System One models: TypeSafe AI,
https://typesafe.ai/blog/introducing-system-one-models-and-jev — link it, quote the
numbers as *theirs*, and label your own measurements as yours. Being scrupulous about
that is itself a hiring signal.

---

## Distribution (the part that decides whether anyone reads it)

The site is the archive, not the channel. In order of actual reach for this niche:

1. **LinkedIn, native long-form post** — the same hook, 300 words, link in first comment.
   AEC-tech hiring happens on LinkedIn more than on any job board.
2. **The communities** — Speckle forum, That Open Company, IfcOpenShell Discourse,
   r/Revit, r/BIM. Post the *result and the numbers*, not "check out my blog".
3. **Hacker News** — only if the Jev angle makes it a general engineering argument,
   which it does. Expect one shot; post Tuesday–Thursday morning US time.
4. **dev.to / Medium cross-post** with a canonical link back to your domain.

## What this post does and does not do

- It **does** convert an interview into an offer, and it **does** create inbound from
  people who already work in the niche.
- It **does not** get you past a recruiter who never reads anything. Nothing you can
  write does that; only the resume keywords and a referral do.
- Therefore: publish it because it costs a weekend and compounds, not because it
  replaces applying.

## Site rules (short, per your brief)

- One idea per screen. Nothing below the fold that isn't a link.
- Typography and one signature interaction carry the design — no template grids, no hero
  images, no skill bars.
- Every post opens with a hook a non-specialist understands, then earns the depth.
- Diagrams are hand-drawn SVG. That's the thing you have that other dev blogs don't.
- Reading time stated honestly: "60 seconds, then 3 minutes if you want the numbers."

## Sibling posts

- "A wall is not a wall: what an IFC file actually contains"
- "Nothing exists until the commit survives"
- "Most performance work is deleting work you throw away"

All three derive from `../../ifc-revit-learnings.md` — already scrubbed, safe to publish.
