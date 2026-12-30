# Code Review Report: ColdStart
Generated: 2026-12-31T00:20:27.659563

I reviewed the source in `scripts/`, `src/`, and `astro.config.mjs` (plus `src/config`, `src/styles`, `package.json` for context). `worker/index.ts` is outside the requested scope, so I did not review it.

# Code Review — ColdStart

**Scope:** `scripts/sync-vault.mjs`, `src/**` (13 pages/components + `lib/content.ts`, `content.config.ts`, `styles/global.css`), `astro.config.mjs`.

---

## 1. CRITICAL issues
**None.** No critical bugs or security vulnerabilities found.

---

## 2. HIGH issues

### H1 — CSS cascade breaks the article filter in English mode
**Files:** `src/styles/global.css:152-160` and `src/pages/articulos/index.astro:169`

Tailwind v4 emits `.hidden{display:none}` **inside `@layer utilities`** (verified in the built CSS: `.hidden` at offset 10858, inside the `@layer utilities` block that ends at 39821). The language rules in `global.css` are **unlayered** (offset 48760, after the layer block closed). Per the CSS cascade, unlayered author styles beat *any* layered style regardless of specificity.

So this rule:
```css
html[data-lang='en'] [data-post-lang='en'][data-has-alternate='true'] { display: block; }
```
overrides the `hidden` class that the filter script toggles at `articulos/index.astro:169` (`item.classList.toggle('hidden', !show)`).

**Failure scenario:** reader switches to EN, then filters by project or tag → the ES variant is hidden by CSS, but the EN variant (which the filter marked `hidden`) stays visible because `display:block` wins. The visible count (`filter-count`) and the "no results" state then contradict what is on screen.

**Fix:** put the language rules in a layer that utilities override, e.g.
```css
@layer components {
  [data-post-lang='en'][data-has-alternate='true'] { display: none; }
  html[data-lang='en'] [data-post-lang='en'][data-has-alternate='true'] { display: block; }
  html[data-lang='en'] [data-post-lang='es'][data-has-alternate='true'] { display: none; }
}
```
(or, more robustly, drive visibility with the `hidden` attribute plus `[hidden]{display:none!important}` in `global.css` instead of a Tailwind class).

---

## 3. MEDIUM issues

### M1 — Canonical / hreflang / sitemap / RSS URLs disagree on trailing slash
**Files:** `src/layouts/BaseLayout.astro:29,44`, `src/pages/articulos/[slug].astro:29-32`, `src/pages/sitemap.xml.ts:16`, `src/pages/rss.xml.ts:19`

Astro's default build format is `directory`, so pages live at `/articulos/<id>/`. But:
- canonical (from `Astro.url.pathname`) → `https://…/articulos/resucitar-ps-vita/` (trailing slash)
- `hreflang` alternates → `https://…/articulos/resucitar-ps-vita` (no slash)
- sitemap `<loc>` → `https://…/proyectos/streamaura` (no slash)
- RSS `<link>` → no slash

Consequence: hreflang targets disagree with canonical (SEO), and every sitemap/RSS URL 301-redirects to the slash version.

**Fix:** pick one form and apply it everywhere — e.g. build `href` as `new URL(`/articulos/${p.id}/`, SITE.url)` in the alternates, and append `/` in `sitemap.xml.ts:16` and `rss.xml.ts:19`. Alternatively set `build: { format: 'file' }` / `trailingSlash: 'never'` in `astro.config.mjs` so the no-slash form is canonical.

### M2 — Navbar language toggle reloads the page it is already on
**File:** `src/components/Navbar.astro:145-150`

```js
new URL(alternate.href).pathname !== window.location.pathname
```
`alternate.href` has no trailing slash while `location.pathname` has one → the comparison is always true, so clicking "ES" on the ES article (or "EN" on the EN article) triggers a full navigation to the same URL. Fixing M1's slash consistency fixes this too; otherwise compare with both forms normalized (`replace(/\/$/, '')`).

### M3 — Site URL is defined twice
**Files:** `astro.config.mjs:8` (`site: 'https://coldstart.saraiba.eu'`) and `src/config/site.ts:6` (`url: 'https://coldstart.saraiba.eu'`)

Two sources of truth for the canonical origin; changing one silently breaks canonicals/OG URLs. **Fix:** import `SITE` from `src/config/site.ts` in `astro.config.mjs` (`site: SITE.url`).

### M4 — Tag counts disagree between the home page and `/etiquetas`
**Files:** `src/pages/index.astro:20` vs `src/pages/etiquetas/index.astro:9-14`

Home counts `g.primary.data.tags` (ES variant only); `/etiquetas` counts the union of tags across all variants of a group. The two numbers can differ. **Fix:** use the same union in `index.astro` (e.g. `new Set(g.variants.flatMap(p => p.data.tags))`).

### M5 — `slug` is duplicated between the project schema and the collection entry id
**Files:** `src/content.config.ts:11` (`slug: z.string()`), `src/pages/proyectos/[slug].astro:17`, `src/pages/articulos/index.astro:98`, `src/lib/content.ts` references `post.data.project.id`

Project URLs are built from `project.data.slug`, but post→project links resolve through `post.data.project.id` (the file name). Today they coincide only because `sync-vault.mjs` writes the file as `<slug>.md`; any hand-added project file breaks the link. **Fix:** use the entry `id` everywhere (drop the `slug` field from the schema and from `sync-vault.mjs`), or validate in `sync-vault.mjs` that `slug === filename`.

### M6 — Markdown image URLs containing spaces, parentheses or query strings are silently dropped
**File:** `scripts/sync-vault.mjs:168-171`

```js
out.replace(/(!\[[^\]]*\]\()([^)\s]+)(\))/g, ...)
```
`[^)\s]+` stops at the first space or `)`, so `![a](my image.png)` or `![a](image(2).png)` is never handed to `publishAsset`; the original relative path stays in the output and the published page shows a broken image (no warning is emitted either). **Fix:** use `([^)]+)` with `.trim()`, or parse the URL properly and warn on unparseable references.

### M7 — Obsidian heading anchors may not match Astro's generated heading ids
**File:** `scripts/sync-vault.mjs:47-48, 164`

`slugify()` is an approximation of `github-slugger` (the algorithm Astro uses for heading ids): it does not reproduce the `-1`, `-2` suffixes that `github-slugger` appends to duplicate headings, so `[[#Notas]]` links pointing to the second "Notas" heading land on the first. **Fix:** keep the slug generation in the vault or expose the exact heading slugs; at minimum, de-duplicate in `slugify()` the same way `github-slugger` does.

### M8 — `publishAsset` allows `data:` URIs and arbitrary schemes
**File:** `scripts/sync-vault.mjs:123`

`/^(https?:|\/|data:)/i` passes any `data:` URI through untouched, so a `data:` payload ends up in the published HTML. Low impact for `<img>` (scripts in `data:image/svg+xml` do not execute in an `img` context), but it is an unnecessary allowance. **Fix:** restrict to `https?:`, `/` and vault-relative paths, and drop `data:`.

### M9 — `translationOf` is declared but never generated
**Files:** `src/content.config.ts:36`, `src/lib/content.ts:43`, `scripts/sync-vault.mjs:211-230`

ES/EN pairing relies entirely on the `-en` filename suffix heuristic (`post.id.endsWith('-en')`), so `translationOf` is dead code for generated content, and any legitimate post whose slug ends in `-en` would be mis-paired. **Fix:** have `sync-vault.mjs` emit `translationOf: "<id>"` for translated notes and prefer it in `translationKey()` (falling back to the suffix rule).

---

## 4. MINOR suggestions

- **`src/pages/articulos/index.astro:158`** — `JSON.parse(item.getAttribute('data-tags') || '[]')` is unguarded; one malformed attribute aborts the whole filter script and leaves the page unfiltered. Wrap in `try/catch` and default to `[]`.
- **`src/pages/articulos/index.astro:130`** — the project filter reads `?proyecto=`, but nothing in the codebase ever generates that parameter (only `?etiqueta=` is used by `PostCard`/`etiquetas`). Either emit it or drop it for consistency.
- **`src/pages/articulos/index.astro:82`** — the server-rendered count uses `postGroups.length` (groups), while the client counts visible DOM items. Use the same unit in both.
- **`src/pages/sitemap.xml.ts`** — no `<lastmod>`; and the `/404` route is (correctly) absent, but consider adding `lastmod` from `pubDate`/`updatedDate`.
- **`src/pages/rss.xml.ts`** — no `<lastBuildDate>` and no `<content:encoded>`; readers get only the description.
- **`src/lib/content.ts:62-64`** — `group.es`/`group.en` are overwritten silently if two posts share a `translationKey`; a warning or an explicit conflict check would surface duplicate ES/EN variants.
- **`src/lib/content.ts:94-98`** — `getReadingTime` counts words of raw Markdown (including code blocks and markup), so the estimate is biased high; stripping code fences would be closer.
- **`src/components/LikeButton.astro:43-59`** — the fingerprint (UA + platform + screen size + hardware concurrency + timezone) is a stable cross-site identifier sent to your own worker; worth documenting the privacy rationale in `docs/likes.md` and considering a coarser signal set.
- **`src/layouts/BaseLayout.astro:70`** — `updatedDate` is rendered on the page but never emitted as `article:modified_time` in the meta tags.
- **`scripts/sync-vault.mjs:61`** — `fs.readFileSync`/`fs.statSync` inside `readNotes`/`publishAsset` are not wrapped; a permission error or a file deleted mid-run crashes the script with a stack trace instead of a readable message.
- **`scripts/sync-vault.mjs:157`** — the "first paragraph equals the summary" removal only strips the first *line* (`\s*([^\n]+)`), so a multi-line duplicate paragraph is left in the body.
- **`scripts/sync-vault.mjs:181`** — the manifest is read twice (once as `prevManifest`, once as `previous` at line 238) with two different fallback shapes (`prev.slugs`); unify to a single read and one schema.
- **`src/pages/proyectos/[slug].astro:33`** — `projectGroups` sorts by `primary` date, but `variants` (ES+EN) are rendered adjacently; with the current counter CSS this is fine, but a translation with a different `pubDate` than its original would sort by the ES date while showing the EN one.
- **`src/pages/proyectos/[slug].astro:26`** — `project.body` is checked for emptiness *after* `render(project)` has already been awaited; the render work is done regardless.

---

### Summary
The codebase is clean and well organized: consistent naming, typed props on every component, a single `src/lib/content.ts` for collection queries, sane content-schema validation, and a generator that refuses to overwrite hand-written files. The one issue worth acting on promptly is **H1** (the unlayered CSS overriding Tailwind's `hidden` utility breaks filtering in English), followed by **M1** (URL/slash inconsistency across canonical, hreflang, sitemap and RSS) and **M2**, which is a direct consequence of it. The rest are consistency and robustness polish.