# Code Review Report: ColdStart
Generated: 2026-12-12T00:30:06.151170

Reviewed: `scripts/sync-vault.mjs`, `astro.config.mjs`, `src/content.config.ts`, `src/config/site.ts`, `src/lib/content.ts`, all 9 pages, 6 components, 1 layout, `src/styles/global.css`. (Build not runnable — `node_modules` absent, `astro: command not found` — so findings are from static reading plus the checked-in generated content.)

---

# CRITICAL

**None found.** No auth, no user input at runtime, no secrets, no `dangerouslySetInnerHTML`, and all interpolated values in Astro templates are auto-escaped. The site is static and the content is repo-controlled.

---

# HIGH

### H1. Path traversal in the vault asset publisher → arbitrary files copied into the public site
`scripts/sync-vault.mjs:110-120`
```js
const clean = decodeURI(ref).replace(/^\.\//, '');
const abs = path.join(note.dir, clean);
```
`ref` comes straight from markdown image syntax. `path.join` normalizes `..`, so `![[../../../../etc/passwd]]` or `![](../../secrets/keys.md)` escapes the vault directory; the file is then copied to `public/images/posts/<slug>/<basename>` and **published to the web**. The destination uses `path.basename` (so no write traversal), but the *read* side is unrestricted.

**Fix:** resolve and then assert containment:
```js
const abs = path.resolve(note.dir, clean);
if (!abs.startsWith(path.resolve(note.dir) + path.sep)) {
  warn(`asset fuera de la carpeta de la nota: ${ref}`);
  return null;
}
```
Also reject refs containing `..` outright.

### H2. Unescaped crash paths in the sync script (`URIError` aborts the whole run)
`scripts/sync-vault.mjs:111` (`decodeURI`) and `scripts/sync-vault.mjs:138` (`decodeURIComponent(h)`).
A malformed percent sequence (`![a](100%off.png)` or a link `](#100%)`) throws `URIError`, which is uncaught → the script dies *after* it has already deleted generated files (the cleanup loop at `scripts/sync-vault.mjs:154-161` runs before the write phase), leaving the working tree with the content removed and no manifest update.

**Fix:** wrap both in `try/catch` and fall back to the raw string; move the destructive cleanup to *after* successful generation (write to a temp dir, then swap).

### H3. Raw HTML / `javascript:` URLs in Markdown are not sanitized
Content is rendered with Astro's default Markdown pipeline, which passes raw HTML through and does not strip dangerous URL schemes. The sync script removes Obsidian `%%comments%%` but performs no sanitization, so a note containing `<script>` or `](javascript:…)` is executed/served as-is.

Today the only writer is your own vault, so this is not an active vulnerability — but it becomes one the moment the vault is shared, imported from a third party, or a PR from outside can modify `src/content/posts/*.md`.

**Fix (pick one):** keep raw HTML but sanitize at build time (e.g. `rehype-sanitize` in `astro.config.mjs`), or in `transformBody` strip `<script>`/`<iframe>`/event-handler attributes and `javascript:` URLs from generated Markdown. At minimum, document the trust boundary in `claude.md`.

---

# MEDIUM

### M1. Anchor rewriting does not match Astro's heading IDs (github-slugger)
`scripts/sync-vault.mjs:47-48` (custom `slugify`) vs. Astro, which derives heading ids with **github-slugger**. Differences that break in-page links:
- github-slugger appends `-1`, `-2` … for **duplicate headings**; `slugify` does not → the 2nd "## Notas" heading gets a link target that doesn't exist.
- The character classes diverge (github-slugger strips a specific punctuation set and keeps `.`/`&` handling differently), so some headings resolve to different ids.

**Fix:** don't re-implement it. Let Astro own ids and rewrite `[[#titulo|texto]]` links to `#` + the *same* slug function Astro uses (`github-slugger` is already a transitive dep of Astro — import it in the sync script), and handle duplicates.

### M2. Images with spaces or parentheses in the filename are silently broken
`scripts/sync-vault.mjs:139` — `(!\[[^\]]*\]\()([^)\s]+)(\))` cannot match `![x](mi imagen.png)` or `![x](a(1).png)`. The ref is left untouched, the file is never published, and the page ships a broken image (no warning is emitted either).

**Fix:** support quoted refs (`"..."`) and `%20`-encoded ones; warn on unmatched image syntax.

### M3. Date formatting is off-by-one for negative-UTC-offset visitors
`src/lib/content.ts:32-38` + `src/content.config.ts:28` — `pubDate:2026-12-11` is coerced to **UTC midnight** and then formatted in the *build machine's* local timezone. On a UTC−X machine (or in the browser, if ever formatted client-side) the article shows the previous day. `<time datetime={pubDate.toISOString()}>` (`src/pages/articulos/[slug].astro:45`, `src/components/PostCard.astro:20`) also emits a UTC-midnight value for a date that is semantically local.

**Fix:** format with `timeZone: 'UTC'` and emit `datetime="2026-12-11"` (date-only) instead of the ISO instant.

### M4. Duplicated site URL in two places
`src/config/site.ts:6` (`url: 'https://coldstart.saraiba.eu'`) and `astro.config.mjs` (`site:`). They must agree for canonical/OG/sitemap to be correct, and nothing enforces it.

**Fix:** have `astro.config.mjs` read the URL from a single source (e.g. `src/config/site.ts`) or vice-versa.

### M5. Sitemap does not XML-escape its `<loc>` values
`src/pages/sitemap.xml.ts:15-17` injects `SITE.url + path` raw, where `path` contains `project.data.slug` / `post.id`. The RSS route escapes (`src/pages/rss.xml.ts:5-12`) but the sitemap does not. A slug containing `&` or `<` produces invalid XML.

**Fix:** reuse `escapeXml` (move it to `src/lib/` and import in both routes). Also note the sitemap lacks `<lastmod>` and tag pages, and `SITE.url` isn't URL-encoded.

### M6. `getPublishedPosts()` is called once per project page (N+1 collection queries)
`src/pages/proyectos/[slug].astro:27` — every one of the 16 project pages re-runs the full collection fetch + sort. With the current content this is cheap, but it scales linearly with content.

**Fix:** fetch once in a shared module-level promise (Astro evaluates the module once per build) or build a `Map<projectId, posts>` helper in `src/lib/content.ts`.

### M7. Project title/slug fallback logic duplicated in four places
`src/components/PostCard.astro:12-13`, `src/pages/articulos/[slug].astro:26-27`, `src/pages/articulos/index.astro:95-96`, plus the `projectMap` construction repeated in `src/pages/index.astro:11` and `src/pages/articulos/index.astro:10`.

**Fix:** add `getProjectMap()` / `resolveProject(post)` to `src/lib/content.ts` and use it everywhere.

---

# MINOR

- **N1** `src/pages/articulos/index.astro:101` — tags are joined/split on `,` (`data-tags`), so a tag containing a comma silently breaks filtering. Use a JSON array or a non-comma delimiter; also validate tags in the sync script.
- **N2** `src/pages/articulos/index.astro:41-50` — the project filter lists *all* projects, including those with zero articles, producing dead-end filters. Filter to projects that have ≥1 published post.
- **N3** `src/pages/articulos/[slug].astro:14-15` — `newerPost`/`olderPost` are chronologically correct, but the labels "← Artículo anterior" (older) and "Artículo siguiente →" (newer) read backwards for a newest-first list. Rename to "Más reciente"/"Más antiguo".
- **N4** `src/layouts/BaseLayout.astro:24` — the canonical URL on the 404 page resolves to `https://…/404`, a URL that doesn't exist. Omit `<link rel="canonical">` for 404.
- **N5** `src/layouts/BaseLayout.astro:25` — `new URL(image, SITE.url)` breaks for a root-relative asset only if it lacks the leading `/`; the same pattern is applied to `icon` in `src/pages/proyectos/[slug].astro:39`, where `icon` is a 96×96 asset used as `og:image` (too small for social previews). Use `cover` for OG.
- **N6** `src/layouts/BaseLayout.astro` — no `<link rel="sitemap">`, no `og:locale`, no `article:modified_time` for posts with `updatedDate`.
- **N7** `src/pages/rss.xml.ts` — no `<lastBuildDate>`, no `<content:encoded>`/full body, and `<atom:link>` is the only self-reference; fine for a summary feed.
- **N8** `src/lib/content.ts:43-47` — reading time is computed from raw Markdown, so code blocks and frontmatter-ish syntax inflate the count; and if a loader ever stops exposing `body`, every article silently shows "1 min" (the `undefined` fallback at line 44 hides the failure).
- **N9** `src/content.config.ts` — no `z.string().regex(/^[a-z0-9-]+$/)` on `projects.slug`; the sync script enforces it (`scripts/sync-vault.mjs:69`) but a hand-edited or hand-written file bypasses that and can produce broken routes.
- **N10** `scripts/sync-vault.mjs:36-38` — `URL_FIELDS` are validated with `new URL()`, which accepts `javascript:` and `data:` schemes; `src/content.config.ts:13-16` uses `z.string().url()` with the same weakness. Restrict to `https:` (and `mailto:` where relevant).
- **N11** `scripts/sync-vault.mjs:88` — `projects` notes are read from a flat directory (`fs.readdirSync`) while `content.config.ts` globs `**/*.md`; a nested note would be synced as a flat file and collide. Align the two.
- **N12** `scripts/sync-vault.mjs:99-102` — duplicate-slug detection is per-kind only; a project and a post may share a slug without warning. Probably intentional, but worth an explicit comment.
- **N13** `wrangler.jsonc:14-18` — `observability`/`traces` enabled for a purely static-assets worker produces noise and cost with no runtime to trace.
- **N14** `claude.md` is stale vs. the code: it references `src/content/config.ts` (the real path is `src/content.config.ts`), `astro dev --background` (package.json is plain `astro dev`), and says images live in `public/images/` without noting the per-slug subfolder convention.

---

## SummaryThe Astro side is clean and idiomatic — no injection, no dead code, sensible component boundaries. The weak spot is `scripts/sync-vault.mjs`, which does string-level Markdown surgery with no sanitization (H1–H3, M1, M2) and can leave the content directory half-deleted on a crash (H2). Fix H1 and H2 first, then either sanitize or explicitly trust the vault (H3), and the remaining items are polish.