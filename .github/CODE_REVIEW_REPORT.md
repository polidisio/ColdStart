# Code Review Report: ColdStart
Generated: 2026-12-19T00:02:33.697925

I've read the full source set (20 files: `scripts/sync-vault.mjs`, `src/**` source, `astro.config.mjs`, plus `worker/index.ts` and `wrangler.jsonc` for context). Here is the review.

---

# Code Review — ColdStart

**Scope reviewed:** `scripts/sync-vault.mjs`, `src/**` (components, pages, layouts, lib, config, content schema), `astro.config.mjs`. `worker/index.ts` was read for context only (it is the target of the likes API and is out of the requested scope — two notes on it are included at the end).

Overall the codebase is in good shape: consistent Astro idioms, no `eval`/`innerHTML` of untrusted data, careful frontmatter validation in the sync script, and a well-validated worker. The findings below are mostly correctness/maintainability rather than exploitable vulnerabilities.

---

## 1. CRITICAL (must fix)

**None.** No remote code execution, no XSS sink fed by untrusted input, no credential leakage, no path traversal (the sync script's `path.relative(VAULT, abs)` check is correct and is re-verified before any write).

---

## 2. HIGH (should fix)

### H1 — CSS cascade layer breaks the article filter in English mode
**File:** `src/styles/global.css:150-160` + `src/pages/articulos/index.astro:156-171`

```css
[data-post-lang='en'][data-has-alternate='true'] { display: none; }
html[data-lang='en'] [data-post-lang='en'][data-has-alternate='true'] { display: block; }
```

These rules are **unlayered**, while Tailwind v4's `.hidden` utility lives in `@layer utilities`. Per the CSS cascade-layers spec, unlayered declarations win over *any* layered declaration regardless of specificity. The filter JS toggles `.hidden` on `.post-item` elements, but when the page language is `en`, the unlayered `display: block` rule overrides `.hidden{display:none}`.

Consequence: in English mode, **articles that have an ES translation can never be filtered out** by project or tag (the EN variant stays visible, and the wrapper grid cell stays in flow, leaving a hole). Also affects `proyectos/[slug].astro:164-172`, where the `<li>` carries the same attributes.

**Fix:** put the language-visibility rules inside `@layer utilities` (after the `@import "tailwindcss"`), or drop the CSS-driven hiding entirely and let the JS in `articulos/index.astro` (which already computes `matchesLang`) own visibility via a `hidden` class. A minimal patch is to scope the rules so they don't beat the utility:

```css
@layer utilities {
  [data-post-lang='en'][data-has-alternate='true'] { display: none; }
  html[data-lang='en'] [data-post-lang='en'][data-has-alternate='true'] { display: block; }
  html[data-lang='en'] [data-post-lang='es'][data-has-alternate='true'] { display: none; }
}
```

### H2 — `sync:vault` aborts on the currently committed content
**File:** `scripts/sync-vault.mjs:76-77, 182-190`

`queueWrite()` refuses to overwrite a file that lacks the `GENERADO por scripts/sync-vault.mjs` marker when the slug is not in the manifest. The committed tree contains 11 files without that marker:

```
src/content/posts/cuando-la-idea-empezo-a-bastar{,-en}.md
src/content/posts/cuando-la-maquina-aprendio-a-escucharnos{,-en}.md
src/content/posts/cuando-las-herramientas-empezaron-a-caducar{,-en}.md
src/content/posts/presentacion-umbral{,-en}.md
src/content/projects/{reflexiones,screenshots,umbral}.md
```

and `scripts/.vault-sync-manifest.json` lists only `posts: ["home-assistant-y-homelab"]`. The next `npm run sync:vault` against a vault that publishes those slugs will exit 1 with *"está escrito a mano y el vault publica el mismo slug"* — the documented workflow (`sync:vault` → `build` → commit) is currently blocked, and the posts carry a `translationOf` field the generator never emits, so the grouping would also be lost.

**Fix:** decide the source of truth for those files. Either (a) regenerate them from the vault and commit the marker version, or (b) treat them as hand-written and add an explicit allow-list in the script (e.g. `const HANDWRITTEN = new Set([...])`) instead of relying on the marker heuristic. Also emit `translationOf` in the generated post frontmatter (see M3).

---

## 3. MEDIUM (consider fixing)

### M1 — `getStaticPaths` is O(n²) on the post list
**File:** `src/pages/articulos/[slug].astro:14-36`

`posts.filter(...)` and `groups.find(...)` are re-executed inside the `posts.map(...)` callback, so the build does `2n²` comparisons. Fine at 10 posts, but it degrades linearly-squared as the vault grows.

**Fix:** precompute the per-language arrays and a `Map<id, group>` once before the `map`:
```ts
const byLang = new Map<string, PostEntry[]>();
const groupById = new Map(groups.flatMap(g => g.variants.map(p => [p.id, g])));
```

### M2 — Obsidian wiki-images resolve relative to the note, not the vault
**File:** `scripts/sync-vault.mjs:158-163, 121-143`

`![[Pasted image.png]]` is converted to `![alt](Pasted image.png)` and then resolved by `publishAsset()` as `path.resolve(note.dir, ref)`. Obsidian resolves wiki-links **by file name anywhere in the vault**, not relative to the note — so any attachment stored in a shared `attachments/` folder will not be found, the asset is skipped, and the raw (broken) relative link is left in the body. The same applies to `blog.cover` / `blog.icon` in `notes/projects/blog|apps` (usually `../../attachments/...`).

**Fix:** for wiki-style references, fall back to a vault-wide index built from `walk(VAULT)`: resolve by basename match (and by relative path match first) before giving up. At minimum, make the warning message say explicitly *"wiki-link no resuelto: busca <file> en el vault"*.

### M3 — `translationOf` is never generated
**File:** `scripts/sync-vault.mjs:211-230`

The post frontmatter written by the generator contains `title, description, pubDate, updatedDate, project, lang, tags, draft, cover` — but not `translationOf`, even though `src/content.config.ts:40` supports it. The ES/EN pairing therefore only survives by the `-en` filename convention (`src/lib/content.ts:44`).

**Fix:** emit `translationOf: q(blog.translationOf)` when present in the vault frontmatter, and validate it (must be an existing published post slug) in the same validation block as `blog.project`.

### M4 — Unvalidated `JSON.parse` in the filter script
**File:** `src/pages/articulos/index.astro:156-158`

`JSON.parse(item.getAttribute('data-tags') || '[]')` runs unguarded inside a `forEach`. Any malformed attribute throws and aborts the whole filter pass, leaving the page in a half-filtered state with no user-visible error.

**Fix:** parse once at setup time into a `Map<Element, string[]>` with a `try/catch` fallback to `[]`, instead of re-parsing JSON on every filter change.

### M5 — Blog-wide fingerprinting without disclosure
**File:** `src/components/LikeButton.astro:41-59`

The client computes a SHA-256 of stable browser signals (UA, language, platform, hardware concurrency, screen geometry, timezone) and the server stores a salted hash of it as a durable identifier tied to a slug. On an EU-hosted site (`.eu`) this is arguably personal-data processing under GDPR and it is done without any notice or consent mechanism (no cookie banner, no opt-out).

**Fix:** at minimum, document it in the privacy policy and in the footer/404 page; ideally gate the like button behind an explicit opt-in or use a per-session random token stored in `sessionStorage` (which is enough to stop double-counting within a session).

### M6 — `og:image` may be an SVG
**File:** `src/pages/proyectos/[slug].astro:42`

`image={icon ?? cover}` — icons in this project are `.svg` (e.g. `/images/projects/screenshots/icon.svg`). Social crawlers (Facebook, Twitter/X, Slack, Discord) do not render SVG previews, so project shares will render without an image.

**Fix:** prefer a raster cover for OG images (`cover ?? icon`), or generate a PNG variant of the icon during the sync.

### M7 — Server-trusted fingerprint, no rate limiting (context, `worker/index.ts`)
**Files:** `worker/index.ts:130-169`, `src/components/LikeButton.astro:98-113`

The POST body carries a client-computed fingerprint that the server trusts after format validation, and there is no rate limit or Turnstile on `/api/likes`. Anyone can script arbitrary 64-hex fingerprints and inflate any article's counter, and the count is stored unbounded in D1.

**Fix:** add a per-IP rate limit in the worker (or Cloudflare WAF rule) and a soft cap on rows per slug. *(Out of the requested scope — flagging because the in-scope `LikeButton.astro` is the client half of this contract.)*

---

## 4. MINOR (nice to have)

- **`src/pages/articulos/index.astro:82`** — the server-rendered count says *"Mostrando N artículos"* using `postGroups.length` (groups) while the grid renders `group.variants` (2 cards per group). The count only becomes correct after the JS runs. Render the per-language count server-side or label it *"N artículos (M traducciones)"*.
- **`src/pages/articulos/index.astro:103`** — `data-tags={JSON.stringify(post.data.tags)}` puts a JSON blob in an HTML attribute. It works (Astro escapes it), but `data-tags="a,b"` or a comma-separated list would be cheaper and easier to debug. Also note the tag filtering keys on the *raw* tag string, while `/etiquetas` counts tags per group — the two pages can disagree for ES/EN pairs with differing tag sets.
- **`src/pages/sitemap.xml.ts:16`** — `<loc>` values are not XML-escaped, and `project.data.slug` is only `z.string()` in the schema (unlike the sync script's `^[a-z0-9-]+$` check). Add an `escapeXml` helper like the one in `rss.xml.ts:5`. The sitemap also has no `<lastmod>`.
- **`src/pages/rss.xml.ts`** — both language variants are published as separate `<item>`s with no `<language>` per item and no `content:encoded`; readers see near-duplicate entries. Consider emitting `dc:language` or splitting into two feeds.
- **`src/lib/content.ts:42-46`** — `translationKey()` strips a trailing `-en` from any post id, so a legitimate ES post whose slug ends in `-en` (e.g. `revision-en`) would be mis-grouped. Prefer relying on `translationOf` and treating the `-en` suffix as a last-resort fallback only.
- **`scripts/sync-vault.mjs:47-48`** — `slugify()` claims to match `github-slugger` (used by Astro for heading ids) but differs (no duplicate-suffix handling, different punctuation policy). Mismatches will break in-page TOC anchors for headings with repeated or exotic characters.
- **`scripts/sync-vault.mjs:168`** — the markdown image regex `(!\[[^\]]*\]\()([^)\s]+)(\))` cannot parse URLs containing parentheses or a title (`![a](img.png "Title")`), and reference-style images `![a][ref]` are never published.
- **`scripts/sync-vault.mjs:246-253`** — the cleanup wipes `public/images/{projects,posts}/<slug>/` recursively, which will delete any hand-placed asset in a generated slug folder. Consider only removing files listed in the previous manifest.
- **`scripts/sync-vault.mjs:261`** — the manifest is written last; a crash between the writes and the manifest write leaves generated files untracked (next run then treats them as hand-written, see H2). Write the manifest atomically *before* the content files, or to a temp file + rename.
- **`src/content.config.ts:31`** — `z.coerce.date()` silently produces an `Invalid Date` for malformed input, which later throws inside `Intl.DateTimeFormat` (`src/lib/content.ts:83`) with an opaque error. Use `z.string().regex(/^\d{4}-\d{2}-\d{2}$/).transform(d => new Date(d + 'T00:00:00Z'))` to fail with a clear message.
- **`src/layouts/BaseLayout.astro:79-84`** — Google Fonts are render-blocking and add a third-party connection on every page. Consider `media="print" onload="this.media='all'"` or self-hosting (which also removes a GDPR third-party data transfer).
- **`src/components/LikeButton.astro:36`** — `aria-live="polite"` on a span that is empty until the fetch resolves; screen readers will announce the count with no context. Add a visually-hidden label like "Me gusta: N".
- **`src/components/Navbar.astro:145`** — `document.querySelector('link[rel="alternate"][hreflang="…"]')` is the only mechanism for switching language on an article. The links exist only on pages that pass `alternates`; adding `hreflang` to `<html>` and generating the alternate page pair in the layout would be more robust.

---

### Summary
Nothing critical. The two items worth fixing soon are **H1** (the CSS cascade-layer bug that silently disables the article filter in English mode — a real functional defect users would hit) and **H2** (the sync script currently aborts against the committed content, which blocks the documented `sync:vault → build → commit` workflow). Everything else is hardening, clarity, or build-time performance.