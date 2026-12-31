# Code Review Report: ColdStart
Generated: 2027-01-01T00:05:29.547307

I've read the relevant source files. Here is the review.

---

# Code Review — ColdStart

**Scope:** `scripts/`, `src/`, `astro.config.mjs` (+ `worker/index.ts`, which `src/components/LikeButton.astro` depends on directly). Generated content under `src/content/**` excluded.

## 1. CRITICAL

**None found.** The build pipeline, content schemas and worker are coherent and the sync script has genuinely careful validation (vault escape checks, slug/dup checks, "no se ha modificado nada" ordering). No remote-code-execution, injection or credential-handling defects surfaced.

---

## 2. HIGH

### H1 — Language filter in `/articulos` is broken in English mode (CSS cascade)
- **File:** `src/styles/global.css:150-160` + `src/pages/articulos/index.astro:169`
- The language rules (`[data-post-lang=…]{display:none|block}`) are written **outside any `@layer`**, so in Tailwind v4 they land *unlayered* — unlayered normal declarations beat every `@layer` (including `@layer utilities`), regardless of specificity. `.hidden{display:none}` (used by the JS filter) lives inside `@layer utilities`.
  Verified in the built CSS (`dist/_astro/BaseLayout.*.css`): `.hidden` at offset 10858 (inside `@layer utilities{`…ends 39821), the `data-post-lang` rules at 48760 (unlayered).
- Consequence: with `html[data-lang=en]`, the rule `html[data-lang=en] [data-post-lang=en][data-has-alternate=true]{display:block}` wins over the `.hidden` class the filter JS applies. **An English article that doesn't match the selected project/tag stays visible**, and the "Mostrando N artículos" counter disagrees with what is on screen. In Spanish mode this is invisible, which is why it survived.
- **Fix (pick one):**
  - Wrap the language rules in the same layer as the utility, e.g. `@layer utilities { … }` **after** Tailwind's, or
  - Give the JS filter stronger footing: `item.style.display = show ? '' : 'none'`, or add `.post-item.hidden{display:none!important}`.

### H2 — The vault sync can publish arbitrary private files into `public/`
- **File:** `scripts/sync-vault.mjs:121-143` (guard at 126-130)
- `publishAsset()` only verifies that the resolved path stays **inside the vault** (`path.relative(VAULT, abs)` doesn't start with `..`). It does not require the asset to live in the note's own folder, nor restrict the extension. Any Obsidian embed in a note — `![[secrets.pdf]]`, `![[config.json]]`, `![[…/credentials.txt]]` — is copied to `public/images/<kind>/<slug>/` and becomes publicly served.
- The risk is highest for `blog.cover` / `blog.icon` (frontmatter values, lines 201-206 / 224-227) and for `![[…]]` embeds converted to image links (lines 158-163 → 168-171).
- **Fix:** restrict sources to a per-note allowlist — e.g. require `path.dirname(abs)` to be inside the note's directory (or a configured `VAULT_ASSETS_DIR`), and allow only image/video extensions (`.png .jpg .jpeg .webp .gif .svg .mp4 .webm`). Treat a violation as an `errors.push` (blocking the run), not a warning.

---

## 3. MEDIUM

### M1 — Like toggle is not atomic (race → wrong state)
- **File:** `worker/index.ts:155-169`
- `DELETE` then `INSERT OR IGNORE` are two separate statements. Two concurrent POSTs (double-click, two tabs) can interleave so that both observe `changes === 0` and both insert, or so that the final state contradicts the user's intent. The `INSERT OR IGNORE` also silently swallows the second writer's insert.
- **Fix:** use `db.batch([...])` (D1 batch is transactional) performing a single conditional toggle, or model the state with an explicit `liked` column and one `INSERT … ON CONFLICT DO UPDATE`/`DO NOTHING` statement whose `changes` result determines the outcome.

### M2 — No rate limiting on the public likes API
- **File:** `worker/index.ts:116-172`
- The fingerprint is client-supplied and unverified, so anyone can generate unlimited distinct 64-hex values and inflate any article's count, at one request per attempt. `GET` also accepts any `x-fingerprint`.
- **Fix:** at minimum, reject fingerprints that were never issued by the server (issue a signed nonce), and/or rate-limit per IP/Cloudflare rule. Consider a per-slug cap on distinct fingerprints.

### M3 — Worker swallows errors with no logging
- **File:** `worker/index.ts:178-183`
- `catch { return json({ error: 'internal' }, 500) }` discards the exception entirely, so D1 failures (schema creation, query errors) are invisible in the Cloudflare logs. This conflicts with the project's own "log errors for debugging" guidance.
- **Fix:** `catch (e) { console.error('likes error', e); return json({error:'internal'},500); }`.

### M4 — `getStaticPaths` is O(n²) in articles
- **File:** `src/pages/articulos/[slug].astro:17-21`
- For every post it re-filters the full post list (`posts.filter`) and re-scans the group list (`groups.find`). With N articles this is 2N² operations at build time.
- **Fix:** precompute a `Map<postId, {index, group}>` and a `Map<lang, PostEntry[]>` once before the `map`.

### M5 — A missing posts folder silently wipes generated articles
- **File:** `scripts/sync-vault.mjs:57-59, 86, 246-253`
- `readNotes()` returns `[]` when the directory doesn't exist (no warning), and the cleanup loop then deletes every previously generated post **and its image directory**. A typo in `VAULT_POSTS_DIR` (or a vault not yet synced) therefore deletes the whole `src/content/posts/` set with no error.
- **Fix:** fail fast — if `SRC_POSTS` does not exist, exit with an error (as is already done for `SRC_PROJECTS`, line 41-44) rather than treating it as "no posts". Consider also requiring an explicit `--prune` for deletions.

### M6 — `translationOf` is dead: the generator never emits it
- **File:** `src/content.config.ts:36` vs `scripts/sync-vault.mjs:214-229`
- The schema supports `post.data.translationOf`, and `src/lib/content.ts:42-46` prefers it, but the sync script writes no `translationOf` key — ES/EN pairing only works by the `-en` suffix convention. An English note whose vault slug doesn't literally end in `-en` will be published as two unrelated articles (no translation link, no `hreflang` alternate, and the likes counter splits because `translationKey()` differs).
- **Fix:** have the sync script emit `translationOf: "<es-slug>"` when the vault note declares its translation target, and make the vault key mandatory for `blog.lang: 'en'`.

### M7 — Hand-rolled slugifier diverges from Astro's `github-slugger`
- **File:** `scripts/sync-vault.mjs:46-48, 164, 167`
- The comment claims "Misma regla que github-slugger", but the implementation keeps `\p{Pc}` (underscore), doesn't strip emoji, and never appends the `-1`/`-2` suffix Astro adds for **duplicate headings**. Consequences: in-page links and the table of contents point at anchors that don't exist, and duplicated section headings collapse to the same slug.
- **Fix:** import `github-slugger` (it's already a transitive Astro dependency) and use it, or document that anchors are best-effort.

---

## 4. MINOR

- **`src/lib/content.ts:11, 24`** — `getAllProjects`/`getPublishedPosts` call `.sort()` on the array returned by `getCollection()`, mutating the possibly-shared collection cache. Use `return [...projects].sort(...)`.
- **`src/lib/content.ts:94-98`** — reading time counts raw Markdown (code blocks, link URLs, HTML tags included); posts with large code samples report inflated times. Strip code fences and tags first.
- **`src/pages/articulos/index.astro:82`** — the server-rendered "Mostrando N artículos" counts translation *groups*, while the DOM renders 2 cards per group (one hidden by CSS) and the JS counter counts visible cards. Align the initial count with the client behaviour, or render the count client-side only.
- **`src/pages/articulos/index.astro:141-142`** — unknown query params are silently coerced to "all". Fine, but consider logging/`console.info` for typos; more importantly, `?proyecto=` is read but no link in the site ever produces it, so the parameter is undocumented.
- **`src/layouts/BaseLayout.astro:87-104`** — `localStorage` is read inside inline `<head>` scripts without a `try/catch`; in privacy modes that throw on access, the theme script fails and you get a dark-mode flash. Wrap both in `try/catch`.
- **`src/layouts/BaseLayout.astro:34`** — `<html lang>` is static (`es` for all listing pages) even when the user switches to EN via the navbar (only `data-lang` changes). Update `document.documentElement.lang` in the `langchange` handler for correct a11y/SEO.
- **`src/components/Navbar.astro:145-149`** — the alternate lookup `link[rel="alternate"][hreflang="…"]` relies on document order; with `x-default` also present, this is fine today but brittle. Prefer `document.querySelector('link[rel="alternate"][hreflang="' + lang + '"]')` on a scoped set, or give the links explicit ids.
- **`src/pages/sitemap.xml.ts:15-17`** — `<loc>` values are not XML-escaped and there is no `<lastmod>`. Escaping is currently moot only because slugs are constrained; add `escapeXml` for consistency with `rss.xml.ts` and consider `<lastmod>` from `updatedDate`.
- **`src/pages/rss.xml.ts:32-44`** — the channel has no `<lastBuildDate>` and no `<language>` per item; adding `updatedDate` would let readers see edits.
- **`src/components/TableOfContents.astro:10`** — filters to `depth === 2 || 3`; the stylesheet styles `h4`–`h6` too, so those headings are unreachable from the TOC. Either include deeper levels or drop their styling.
- **`src/content.config.ts:8`** — `slug` duplicates the collection entry id (the file name). Either drop the field and use `entry.id`, or add a build-time check that they match, so a mismatch can't produce two routes for one project.
- **`src/pages/proyectos/[slug].astro:26`** — `project.body` is used to decide `hasBody`; with the Content Layer API `body` is not guaranteed on all entry types. Consider `entry.rendered?.html` or a defensive optional access.
- **`scripts/sync-vault.mjs:127`** — `rel.startsWith('..')` rejects legitimate sibling folders named e.g. `..assets`. Use `path.isAbsolute(rel) || rel.split(path.sep)[0] === '..'`.
- **`scripts/sync-vault.mjs:181` vs `239-244`** — the manifest is read twice with two different shapes (`prevManifest` vs `previous`). Read it once and normalise.
- **`scripts/sync-vault.mjs:57-83`** — `readNotes()` reads every file in the folder, including large PDFs/attachments that sit alongside the notes, and only skips non-`.md`. Filter to `.md` before `readFileSync` (already done) — but consider also skipping files listed in a `.gitignore`/`.obsidian` exclusion.
- **`scripts/sync-vault.mjs:167`** — `slugify(decodeURIComponent(h))` is applied to Markdown anchors, but Astro's headings come from the *rendered* Markdown, so hand-written `[x](#my-heading)` in the vault is rewritten even when it already matches. Verify against Astro's output before rewriting.
- **`worker/index.ts:106-114`** — `isSameOrigin` compares only `host` (ignoring scheme) and returns `true` when `Origin` is absent. Acceptable for now, but `Sec-Fetch-Site` is a stronger check, and the 405 response should carry an `Allow` header.
- **`worker/index.ts:43-66`** — `ensureSchema()` issues DDL on every cold start even though `migrations/0001_likes.sql` exists. Prefer applying the migration once and dropping the runtime DDL.

---

## Overall

The codebase is in good shape: clear separation between `src/lib/content.ts` and the pages, a content-schema-driven pipeline, careful validation in the sync script, and a worker that degrades gracefully when D1 isn't configured. The two findings worth fixing before the next deploy are **H1** (the ES/EN filter silently fails in English — a user-visible bug on the busiest page) and **H2** (the sync script can publish private vault files). **M5** and **M6** are cheap fixes that prevent a future content-loss and translation-splitting incident respectively.