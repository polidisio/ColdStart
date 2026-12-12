# Code Review Report: ColdStart
Generated: 2026-12-13T00:15:55.283385

I reviewed all 20 source files in `scripts/`, `src/`, and `astro.config.mjs`, and verified my findings by running a real build (`npm run build` → 24 pages, no errors) and inspecting the generated CSS.

# Code Review — ColdStart

The code is generally clean: consistent Astro idioms, no secrets, `rel="noopener noreferrer"` on all external links, XML escaping in the RSS route, and a content-collection schema that validates everything. The issues below are concentrated in `scripts/sync-vault.mjs` (a local-only tool, but with real data-loss and traversal risks) and a handful of front-end correctness bugs.

---

_CRITICAL findings withheld from this public PR pending verification against the source code._

## 2. HIGH — should fix

**H1. `decodeURI` / `decodeURIComponent` throw on malformed input → crash mid-sync**
`scripts/sync-vault.mjs:111` (`decodeURI(ref)`) and `:138` (`decodeURIComponent(h)`).
A single malformed `%` sequence in a markdown link aborts the whole script — and because deletion happens at `:154-161` *before* regeneration, the run can die with content already deleted from disk.
*Fix:* wrap in try/catch and fall back to the raw ref.

**H2. Notes with malformed frontmatter are skipped silently**
`scripts/sync-vault.mjs:58-67`. If the frontmatter block is missing/unterminated, `m` is null → `continue` with no diagnostic. If YAML parses to a scalar (not a map), `fm.blog` is undefined → also skipped silently. A note that used to publish then stops appearing with zero explanation.
*Fix:* emit a warning/error for every `.md` file in the directory that was skipped, not just for YAML parse errors.

**H3. The committed sync manifest is stale → removed vault notes are never cleaned up**
`scripts/.vault-sync-manifest.json` lists 15 projects and 1 post, but the repo contains 16 projects and 3 posts (`umbral`, `presentacion-umbral`, `presentacion-umbral-en` are missing). The cleanup step at `:157` only removes slugs present in the manifest, so a post deleted from the vault stays published forever. The manifest must be committed in lockstep with the generated content, or the cleanup must instead diff the generated directory against the current slug list.

**H4. `src/content/projects/umbral.md` and the two Umbral posts are hand-written, not generated**
None of them carry the `# GENERADO por scripts/sync-vault.mjs` header that the script writes (`:164-165`), and `umbral.md`'s `cover` points at `/images/posts/presentacion-umbral/menu.svg` (the posts image dir) rather than `/images/projects/umbral/`. This contradicts CLAUDE.md ("ficheros generados: no se editan a mano") and means a `sync:vault` run will silently overwrite them with vault content of possibly different richness.
*Fix:* regenerate these from the vault, or explicitly exclude them from the generator and document that.

**H5. English article served with `lang="es"` and no `hreflang`**
`src/layouts/BaseLayout.astro:29` hardcodes `lang={SITE.lang}`; `src/content/posts/presentacion-umbral-en.md` is fully English. The EN post is also mixed into the Spanish article list, RSS feed and sitemap. Screen readers and search engines get the wrong language signal.
*Fix:* add a `lang` field to the posts schema, set `html lang` from it, emit `<link rel="alternate" hreflang="en">`, and add a language switcher.

---

## 3. MEDIUM — consider fixing

**M1. Active filter button keeps the inactive border colour in dark mode**
`src/pages/articulos/index.astro:131-137`. `setButtonState` removes only `activeClasses`/`inactiveClasses`, but the buttons' base class list also contains `border-zinc-200` and `dark:border-zinc-700` (`:36`, `:45`, `:62`, `:71`). In the built CSS the order is `.dark\:border-zinc-100` (active) **before** `.dark\:border-zinc-700` (inactive leftover) — equal specificity, so the inactive colour wins. Verified in `dist/_astro/BaseLayout.*.css`.
*Fix:* include `border-zinc-200` / `dark:border-zinc-700` in `inactiveClasses` and `border-zinc-950` / `dark:border-zinc-100` in `activeClasses`, or use a dedicated `data-active` attribute with a single CSS rule.

**M2. Tag filtering breaks on tags containing a comma**
`src/pages/articulos/index.astro:101` joins tags with `,` into `data-tags`; `:145` splits on `,`. A tag like `"cli, unix"` becomes two bogus tags and can never be matched. *Fix:* use a separator that cannot appear in a tag (e.g. `|`) or emit `data-tag="..."` per tag.

**M3. Asset basename collisions silently overwrite files**
`scripts/sync-vault.mjs:119` flattens the source path with `path.basename(abs)`. Two images with the same name in different subfolders of the vault map to the same destination; the second overwrites the first and the site shows the wrong image. *Fix:* preserve a relative subpath under the note's asset dir.

**M4. `localStorage` access in the theme bootstrap is unguarded**
`src/layouts/BaseLayout.astro:67`. In Safari private mode / storage-restricted contexts `localStorage.getItem` throws, which aborts the inline script (the class is never applied → light theme always). *Fix:* wrap in `try/catch`.

**M5. YAML injection through the note filename**
`scripts/sync-vault.mjs:164-165` interpolates `note.file` into a frontmatter comment line. A filename containing a newline breaks out of the comment and injects arbitrary YAML keys into the generated frontmatter (which the schema would then have to accept). *Fix:* strip control characters from `note.file` before interpolation.

**M6. `slugify` does not match github-slugger despite the comment**
`scripts/sync-vault.mjs:46-48`. Astro's heading IDs come from github-slugger, which *deduplicates* repeated headings (`#titulo`, `#titulo-1`). `slugify` has no dedup counter, so `](#Title)` links rewritten at `:138` can point to a non-existent anchor whenever a heading appears twice. *Fix:* use `github-slugger` directly (it is already a transitive dependency of Astro).

**M7. Unterminated code fences are transformed as prose**
`scripts/sync-vault.mjs:128` requires the closing fence to match; an unclosed fence means the whole block is treated as text and its links/images get rewritten. *Fix:* fall back to protecting from the fence to end-of-body.

**M8. Site URL is duplicated in two places**
`src/config/site.ts:6` and `astro.config.mjs:6` both hardcode `https://coldstart.saraiba.eu`. Any change requires two edits and a silent mismatch breaks canonical URLs, RSS and the sitemap. *Fix:* have `site.ts` read `import { site } from 'astro:config'` (or vice versa).

**M9. No type-checking step**
`package.json` has no `check` script and `astro build` does not type-check `tsconfig.json` (which extends `astro/tsconfigs/strict`). `astro check` would catch prop typing errors in the `.astro` components. *Fix:* add `"check": "astro check"` and wire it into CI.

---

## 4. MINOR — nice to have

- **Reading time overestimates** — `src/lib/content.ts:43-47` counts words in the raw Markdown (including image URLs, YAML-free but still markup): `home-assistant-y-homelab.md` (4 252 words) reports 21 min instead of ~15. Consider stripping code blocks/markup first.
- **Missing `<lastmod>` / `<lastBuildDate>`** in `src/pages/sitemap.xml.ts:19-24` and `src/pages/rss.xml.ts:32-44`; `content:encoded` is also absent from the RSS items.
- **Images are unoptimised and lack dimensions** — raw `<img>` in `src/pages/articulos/[slug].astro:91` and `src/pages/proyectos/[slug].astro:111` have no `width`/`height` (CLS) and are not processed by `astro:assets` (no WebP/AVIF, no responsive `srcset`). Everything lives in `public/`.
- **`<script is:inline>` prevents bundling** — `Navbar.astro:108`, `BaseLayout.astro:65`, `articulos/index.astro:118`, `articulos/[slug].astro:153`. Each is re-emitted verbatim on every page and never minified. Astro's default (non-`is:inline`) `<script>` in a component is bundled and deduplicated.
- **Copy-code button only on articles** — the same `<pre>` blocks on project pages (`src/pages/proyectos/[slug].astro:130`) get no copy button; the logic is also duplicated inline rather than extracted to `src/scripts/`.
- **Clipboard failure has no fallback** — `articulos/[slug].astro:172-174` shows "Error" with no `document.execCommand` fallback; the button also stays inside an `overflow-x-auto` `<pre>`, so it scrolls out of view on wide code blocks.
- **`getPublishedPosts()` called per project page** — `src/pages/proyectos/[slug].astro:27` re-fetches and re-filters all posts for each of the 16 project pages at build time (O(n²) over projects × posts). Cheap today, but a shared memoised helper in `src/lib/content.ts` would scale better.
- **Fixed image height in prose** — `src/styles/global.css:139` forces `h-[26rem]` on images inside a paragraph; on small screens this crops or overflows.
- **Copy button lacks a `title`/tooltip** and the visible label isn't announced; `aria-label` alone is fine but a `title` would help mouse users.
- **`data:` URIs pass through `publishAsset`** — `scripts/sync-vault.mjs:110` allows `data:image/...` inline, which would bloat the generated Markdown with base64. Consider rejecting them.

---

**Summary:** the front-end is in good shape (2 medium UI bugs, M1/M2). The generator script is where the real risk lives — C1 (path traversal), C2 (silent content wipe), H1 (crash after deletion) and H3/H4 (stale manifest, mixed hand-written/generated content) should be addressed before the next `sync:vault` run.