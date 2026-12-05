import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "portfolio",
    compatibilityDate: "2026-12-05",
    assets: {
      // Client-side routes (/en/writing/<slug>) must survive a hard refresh:
      // any path that is not a static asset falls back to index.html.
      notFoundHandling: "single-page-application",
    },
  },
});
