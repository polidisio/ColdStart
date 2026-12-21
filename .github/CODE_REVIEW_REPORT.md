# Code Review Report: ColdStart
Generated: 2026-12-20T00:43:47.355441

I reviewed the source code (17 files: `scripts/sync-vault.mjs`, `src/**`, `astro.config.mjs`; plus `worker/index.ts` for the API contract that `LikeButton` depends on). Build passes (`astro build` → 32 pages, no errors), so everything below is logic/state, not compile-level breakage.

# 1. CRITICAL issues (must fix)

**None that break the deployed site today.** The generator aborts cleanly on bad input and the Astro build is green. The critical-adjacent item is #2.1 (sync is blocked) — it stops content updates, not the running site.

# 2. HIGH issues (should fix)

### 2.1 `scripts/sync-vault.mjs` — `npm run sync:vault` will abort: manifest is stale vs. content dir
`scripts/sync-vault.mjs:184-188` + `scripts/.vault-sync-manifest.json`

The "don't overwrite hand-written files" guard is: known = previous manifest, OR file contains the `GENERADO por scripts/sync-vault.mjs` marker. The committed manifest lists **15 projects / 1 post**, but `src/content/` now holds **18 projects / 9 posts**, and 11 of those files lack the generated marker:

- `src/content/projects/reflexiones.md`, `screenshots.md`, `umbral.md`
- all 8 `src/content/posts/*.md` except `home-assistant-y-homelab.md`

So for e.g. slug `umbral`: not in manifest → file exists → no marker → `errors.push(...)` → `process.exit(1)` at line 112-115. The whole sync is dead until the manifest is regenerated or those files get the marker.

**Fix:** make the marker the single source of truth rather than the manifest — e.g. treat "file contains marker" as *sufficient* (drop the manifest check from `queueWrite`), and rewrite the manifest at the end from the actual set of generated files (scan `src/content/*` for the marker). Add a `npm run sync:vault -- --dry-run` that reports conflicts without exiting.

### 2.2 `scripts/sync-vault.mjs` — generator never writes `translationOf`, so ES/EN pairing silently breaks on regeneration
`scripts/sync-vault.mjs:214-229` vs `src/content.config.ts:36` and `src/lib/content.ts:42-46`

`translationOf` is in the schema and is what pairs translations today (4 EN posts carry it), but the generator's post front-matter writer emits only `title/description/pubDate/updatedDate/project/lang/tags/draft/cover`. Regenerating from the vault drops `translationOf`; grouping then falls back to the `-en` suffix heuristic in `translationKey()`. That heuristic only works by coincidence of naming convention — an EN note whose slug doesn't literally end in `-en` silently becomes its own group (no EN/ES pairing, duplicated cards in listings, `articulos` count wrong).

**Fix:** emit `translationOf` from the vault (e.g. `blog.translationOf`) and, as a fallback, derive it in `translationKey()` by matching `post.id` against the set of ES post ids rather than by suffix.

### 2.3 `scripts/sync-vault.mjs` — `publishAsset()` copies *any* vault file into `public/`
`scripts/sync-vault.mjs:121-143`

The only constraint is "inside the vault". A markdown link to `![[../private/api-keys.md]]` or `![[vault-notes/passwords.txt]]` will be copied to `public/images/...` and published. The path-traversal check (`rel.startsWith('..')`) is correct against the vault root, but it doesn't restrict *what* may be published.

**Fix:** whitelist extensions (`.png .jpg .jpeg .webp .gif .svg .avif`) and reject anything else with an error instead of a warning.

### 2.4 `worker/index.ts` — likes can be inflated at will: fingerprint is client-supplied, no rate limit
`worker/index.ts:116-172`, `src/components/LikeButton.astro:43-59`

The "one like per browser" guarantee rests on a SHA-256 the **client** computes and sends verbatim. Anyone can POST `{"slug":"x","fingerprint":"<64 random hex>"}` repeatedly; each random value is a new row (`INSERT OR IGNORE` only dedupes identical fingerprints). `isSameOrigin()` returns `true` when the `Origin` header is absent, so non-browser clients are unblocked. There is no per-IP or per-slug rate limit, and `DELETE`+`INSERT` are two separate statements (not atomic).

**Fix:** add per-IP/per-fingerprint rate limiting at the Worker (e.g. Cloudflare rate limiting rule or a D1 counter), do the toggle as a single atomic statement, and/or sign the fingerprint with a server-held secret so it can't be minted arbitrarily.

### 2.5 `scripts/sync-vault.mjs` — internal anchors can break: custom `slugify()` ≠ github-slugger
`scripts/sync-vault.mjs:47-48, 164, 167`

The comment claims "Misma regla que github-slugger", but Astro's heading ids come from github-slugger, which lowercases, strips punctuation, and **de-duplicates repeated headings with a `-1` suffix**. This implementation keeps `\p{Pc}`/`-`, doesn't de-duplicate, and drops characters github-slugger keeps. Every `[[#Section|Text]]` and `](#Section)` link in a vault note can therefore point at a non-existent id.

**Fix:** replicate github-slugger exactly (including the `-1`, `-2` suffix counter for repeated headings), or drop the rewrite and let the note use the id Astro actually generates.

# 3. MEDIUM issues (consider fixing)

### 3.1 `src/pages/rss.xml.ts:17-29` — the feed lists ES and EN versions as separate items
`getPublishedPosts()` returns every translation, so subscribers get each article twice (once per language), with no language marker in the item. `groupPostsByTranslation()` already exists for exactly this.

**Fix:** emit one `<item>` per group (or add `<language>`/`<dc:language>` and an alternate link so readers can pick).

### 3.2 `src/lib/content.ts` / `src/components/PostCard.astro:14`, `src/pages/articulos/index.astro:98`, `src/pages/articulos/[slug].astro:44` — project links mix `id` and `slug`
The project route is keyed by `project.data.slug` (`src/pages/proyectos/[slug].astro:17`), but the fallbacks use `post.data.project.id` (the collection **id** = file name). If a project's `slug` ever differs from its file name, `/proyectos/<id>` 404s.

**Fix:** always resolve the project entry first (`getEntry(post.data.project)`) and use `project.data.slug`; drop the `?? post.data.project.id` fallbacks.

### 3.3 `src/pages/articulos/index.astro:82` vs `:93-116` — count and grid disagree
The header shows `postGroups.length` (9) while the grid renders one item **per variant** (18), with CSS hiding one per pair. After JS runs the count is recomputed correctly; without JS (or before hydration) the page claims "9 artículos" above 18 cards.

**Fix:** render only the active variant server-side, or count `items` consistently.

### 3.4 `src/pages/articulos/index.astro:153-171` — two competing visibility mechanisms
Filtering toggles Tailwind's `.hidden` on the `.post-item` wrapper (layered `utilities`), while `src/styles/global.css:196-204` sets `display:none/block` on the **inner** article via *unlayered* CSS rules, which win over layered rules regardless of specificity. The two sources of truth can disagree (e.g. `.hidden` applied to the wrapper, `display:block` forced on the child). It currently works because the wrapper is the hidden element, but it's fragile.

**Fix:** pick one mechanism — e.g. always toggle a `data-hidden` attribute and style it in the same unlayered block, or drop the CSS language rules and let the JS handle language too.

### 3.5 `src/layouts/BaseLayout.astro:29-30` + `src/pages/proyectos/[slug].astro:42` — `og:image` uses the 96px app icon
`image={icon ?? cover}` puts a square app icon in `og:image`/`twitter:image`, which renders as a tiny thumbnail in link previews.

**Fix:** prefer `cover` for the social image and keep `icon` for the page body.

### 3.6 `src/components/LikeButton.astro:43-59` — the client sends a *stable, unsalted* fingerprint
The server stores `salt:fingerprint` hashed, but the unsalted SHA-256 of (UA, language, platform, cores, screen, TZ) reaches the server in the request, making it a linkable identifier across sessions. `worker/index.ts:82` falls back to a hardcoded salt (`'coldstart'`) when `LIKE_SALT` is unset, which makes the stored hashes dictionary-attackable.

**Fix:** derive the fingerprint client-side from a random per-browser secret persisted in `localStorage` (not from stable signals), and make `LIKE_SALT` required rather than defaulted.

### 3.7 `src/content.config.ts:30` — `project: reference('projects')` resolves by **id**, not by the `slug` field
The generator validates `blog.project` against `projectSlugs` (the `slug` value) and writes `project: "<slug>"`, and it names the output file `<slug>.md`, so id == slug today. Any project whose file name ever differs from its `slug` breaks the reference at build time with a confusing error.

**Fix:** validate against ids (`projects.map(p => p.id)`) and/or use `z.string()` + an explicit lookup instead of `reference()`.

### 3.8 `src/pages/articulos/[slug].astro:15-36` — O(n²) work in `getStaticPaths`
For each post it re-filters `posts` (`sameLang`) and re-scans `groups`; with a bigger archive this grows quadratically per build.

**Fix:** compute `sameLang` and the group map once outside the `map` callback.

# 4. MINOR suggestions (nice to have)

- **`scripts/sync-vault.mjs:181` and `:240`** — the manifest is read twice with two different shapes (`prevManifest` vs `previous`); read once and normalise.
- **`scripts/sync-vault.mjs:157`** — the "first paragraph repeats the summary" removal compares only the first *line* against the summary; multi-line summaries never match, so the summary stays duplicated at the top of the article. Compare the first paragraph (up to a blank line) instead.
- **`scripts/sync-vault.mjs:142`** — `encodeURI()` leaves `#`, `?`, `&` unescaped, so a filename containing them produces a broken URL. Use `encodeURIComponent()` per path segment.
- **`scripts/sync-vault.mjs:126-130`** — the vault check is lexical; a symlink inside the vault pointing outside would be copied. Resolve with `fs.realpathSync` before the containment test.
- **`src/pages/sitemap.xml.ts:11-17`** — no `<lastmod>`, no entries for tag pages, and `SITE.url` is duplicated between `astro.config.mjs` and `src/config/site.ts` (two sources of truth for the domain). Import `Astro.site`/`SITE.url` from a single place.
- **`src/pages/rss.xml.ts:40`** — the feed lacks per-item `<atom:link>` and a `<lastBuildDate>`; add them for validator compliance.
- **`src/pages/index.astro:20` vs `src/pages/etiquetas/index.astro:8-14`** — the home page counts tags from `group.primary` only, the `/etiquetas` page from the union of variants; the two totals disagree when a translation adds a tag.
- **`src/layouts/BaseLayout.astro:79-84`** — Google Fonts is a render-blocking third-party request; consider `preload` + `font-display:swap` or self-hosting (also a privacy/GDPR consideration for an EU-hosted blog).
- **`src/layouts/BaseLayout.astro:87-93`** — `<html lang>` is `es` on list pages while `data-lang` may be `en`, so assistive tech gets a language that doesn't match the visible content. Keep them in sync.
- **`src/styles/global.css:196-204`** — the language-visibility rules are unlayered and therefore override any later Tailwind utility on the same element; wrap them in `@layer components` to restore predictable cascade order.
- **`wrangler.jsonc`** — no `_headers` file, so no CSP, `X-Content-Type-Options` or `Referrer-Policy`. A CSP with a per-request nonce for the inline scripts would be a good hardening step (the inline scripts in `BaseLayout`, `Navbar`, `LikeButton` will need nonces or hashes).
- **`src/pages/articulos/index.astro:158`** — `JSON.parse(item.getAttribute('data-tags'))` can throw on malformed markup; wrap in try/catch so one bad item doesn't kill all filtering.
- **`src/components/TableOfContents.astro:10`** — only h2/h3 are listed; h4-h6 exist in the stylesheet (`src/styles/global.css:126-138`) and would be missing from the outline.