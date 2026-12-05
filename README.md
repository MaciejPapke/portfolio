# Portfolio site

Vite + React 19 + TypeScript. Content is MDX. Two languages, `/en` and `/no`.

Planning docs live in `docs/` — `PLAN.md`, `IDEAS.md`, `arc-editor-chat-post.md`,
`github-profile-README.md`.

## Run

```powershell
cd C:\Users\macpa\Documents\_Private\_PrivateRepos\portfolio-website
npm install
npm run dev
```

Then open http://localhost:5173 — you land on `/en`.

## Structure

```
src/
  main.tsx            entry, imports the three stylesheets
  App.tsx             routes: /, then /:lang/{,writing,writing/:slug,projects,about,*}
  components/
    SiteLayout.tsx      validates :lang, provides it, renders header/footer
    Header.tsx          brand, nav, language switch
    LangSwitch.tsx      rewrites the first path segment, no reload
    Footer.tsx          location, links
  lib/
    i18n.tsx          Lang type, both dictionaries, LangProvider, useLang()
    posts.ts          MDX discovery, metadata, lazy body loading
    seo.tsx           title, description, canonical, hreflang per route
  routes/             one file per page
  styles/
    tokens.css        colour, type scale, spacing — change design here
    base.css          layout and components
    prose.css         MDX/body typography
  content/
    en/*.mdx  no/*.mdx
cloudflare.config.ts  Worker name, compatibility date, SPA fallback
public/             static files copied as-is (favicon lives inline in index.html)
```

## Adding a post

1. Create `src/content/en/my-slug.mdx`:

```mdx
---
title: A wall is not a wall
date: 2026-12-01
summary: One line that makes someone want to read it.
tags: [ifc]
---

Body starts here.
```

2. Create `src/content/no/my-slug.mdx` with the same slug. Same slug means the
   language switch keeps the reader on the same post.
3. `draft: true` in frontmatter hides it from every list.

No registry to edit — the glob picks it up.

## Language rules

- The URL is the source of truth: `/en/...` and `/no/...`. Both are shareable.
- The dictionary is typed: `no` is declared as `typeof en`, so a missing Norwegian
  key is a compile error, not a blank space in production.
- Copy lives in `lib/i18n.tsx`. Post bodies live in `content/`. Do not mix them.
- Switching language is client-side, so scroll position survives. It is a `<Link>`,
  not a reload.

## Design rules

- One accent colour (`--accent`), serif titles, mono metadata. Nothing else.
- No hero images, no skill bars, no cards with shadows.
- Diagrams are hand-drawn SVG, saved next to the post, not screenshots of software.
- If a page needs a scroll animation to be interesting, the page has no idea in it.

## Deploy

Live at **https://portfolio.maciejpapke.workers.dev** — a Cloudflare Worker named `portfolio`,
built and uploaded by [`cf`](https://developers.cloudflare.com/cf/) on every run:

```powershell
npm run deploy      # = cf deploy
```

- `@cloudflare/vite-plugin` builds the client and emits the Worker build output; there is no
  separate `dist` upload step and no Wrangler configuration file.
- `cloudflare.config.ts` sets `assets.notFoundHandling = "single-page-application"`, which is
  what makes `/en/writing/<slug>` survive a hard refresh.
- First run on a new machine: `cf auth login` (Node 22.18+, browser OAuth).
- A custom domain goes in the same file as `worker.domains = ["maciejpapke.no"]` once one
  exists; until then the `workers.dev` URL is the canonical one.

`public/` files are copied verbatim, so anything that must not be processed by Vite belongs
there. Do not add a `_redirects` file: Workers assets reject rewrites to `/index.html` and the
SPA fallback already covers those routes.
