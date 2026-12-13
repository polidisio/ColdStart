# Code Review Report: ColdStart
Generated: 2026-12-14T00:13:34.874427

I reviewed 18 source files (`scripts/sync-vault.mjs`, all of `src/` — 6 components, 1 layout, 8 pages/routes, `src/lib/content.ts`, `src/config/site.ts`, `src/content.config.ts`, `astro.config.mjs`) and ran a production build to verify behaviour.

---

_CRITICAL findings withheld from this public PR pending verification against the source code._

# HIGH

### 2. `scripts/sync-vault.mjs:108-121` — path traversal publishes arbitrary host files to the web
`publishAsset` does `path.join(note.dir, clean)` with `clean` taken verbatim from the markdown image reference. `path.join` normalises `../`, so `![[../../../etc/passwd]]` resolves outside the vault. The file is then copied into `public/images/posts/<slug>/` — which is deployed to Cloudflare. Any file readable by the sync process (SSH keys, `.env`, `~/.aws/credentials`) becomes publicly downloadable.

**Fix:** resolve and verify containment before copying:
```js
const abs = path.resolve(note.dir, clean);
if (!abs.startsWith(path.resolve(note.dir) + path.sep)) {
  throw new Error(`asset fuera de la carpeta de la nota: ${ref}`);
}
```

### 3. `scripts/sync-vault.mjs:111, 138` — `decodeURI`/`decodeURIComponent` throw `URIError` on malformed `%` sequences → crash *after* content has already been deleted
The script deletes previous content (lines 154-161) **before** writing the new content. A malformed image reference (`captura%zz.png`) or anchor (`](#tit%2)`) aborts the run mid-way, leaving the repo with the old content deleted and the new content half-written. The vault is recoverable, but the checked-out repo is broken until the user notices.

**Fix:** (a) wrap decoding in a helper that falls back to the raw value, and (b) restructure the script to write into a temp directory and swap it in at the end, so a failure never leaves the output half-deleted.

### 4. `src/lib/content.ts:24-26, 11-16` — `sort()` mutates the array returned by `getCollection()`
`getCollection()` returns the cached collection array; `projects.sort(...)`/`posts.sort(...)` reorders that shared array in place. Any other consumer that relies on the natural order (or on `getCollection('posts')` returning entries in file order) silently gets a mutated array.

**Fix:** `return [...projects].sort(...)` (same for posts).

---

# MEDIUM

### 5. `src/lib/content.ts:32-38` — `formatDate` renders the wrong day in negative-offset timezones
`new Date('2026-12-11')` is UTC midnight. Formatting it with `Intl.DateTimeFormat('es-ES', …)` without `timeZone` uses the *build machine's* timezone. Verified locally:
```
TZ=America/Mexico_City → "10 dic 2026"   ← wrong
TZ=Europe/Madrid        → "11 dic 2026"
TZ=UTC (Cloudflare)     → "11 dic 2026"
```
Production (Cloudflare builds in UTC) is correct, but every local build in the Americas shows the article one day early. **Fix:** add `timeZone: 'UTC'` to the formatter options.

### 6. `src/layouts/BaseLayout.astro:29` — `<html lang="es">` is hard-coded, but an English article exists
`src/content/posts/presentacion-umbral-en.md` is served with `lang="es"`, which breaks screen-reader pronunciation and hurts SEO for that page. There is also no `hreflang` alternate between the ES/EN versions of the same article, so search engines cannot pair them.

**Fix:** add an optional `lang` field to the posts schema (`z.enum(['es','en']).default('es')`), thread it through `BaseLayout` as a prop, and emit `<link rel="alternate" hreflang="es|en">` on both articles.

### 7. `src/layouts/BaseLayout.astro:25` — `og:image` points at SVG assets
`cover`/`icon` in the content are `.svg` files (`/images/posts/presentacion-umbral/menu.svg`). Facebook, Twitter/X and LinkedIn do not render SVG previews — the link will show with no image at all.

**Fix:** export a raster cover (PNG/JPG, 1200×630) for social use, or generate one in the sync script alongside the SVG.

### 8. `src/content.config.ts` + `src/content/posts/*` — hand-written files live in generated directories and will be silently overwritten
`src/content/projects/umbral.md`, `src/content/posts/presentacion-umbral.md` and `presentacion-umbral-en.md` have no `GENERADO` header, so they were authored by hand. But `umbral` **is** a published project in the vault (the posts reference it and validation requires it), so the next `npm run sync:vault` will overwrite `umbral.md` without warning. This contradicts `CLAUDE.md` ("no se editan a mano").

**Fix:** decide on one source of truth. Either move these three files into the vault, or add an explicit "pinned" list to `scripts/.vault-sync-manifest.json` that the sync respects and never overwrites.

### 9. `scripts/sync-vault.mjs:47-48` — `slugify` does **not** implement "la misma regla que github-slugger"
The comment is wrong and the anchor links it generates break for real headings:
| heading | Astro (github-slugger) | local `slugify` |
|---|---|---|
| `Qué es` (2nd occurrence) | `qué-es-1` | `qué-es` |
| `  spaced  ` | `--spaced--` | `spaced` |

So every `[[#Título|Texto]]` link to a repeated heading resolves to a non-existent anchor, and `](#...)` links (line 138) are re-slugified a second time, compounding the drift.

**Fix:** use `github-slugger` directly (it is already in `node_modules` as a transitive dependency of Astro) — but note it needs a per-document instance to track duplicates, so it must be shared between `transformBody` and the heading extraction.

### 10. `src/layouts/BaseLayout.astro:65-73` — `localStorage` access is not guarded
`localStorage.getItem('theme')` throws `SecurityError` when cookies/storage are blocked (Safari "Block all cookies", some Firefox privacy settings, embedded webviews). Because the script is `is:inline` in `<head>`, the exception kills the theme bootstrap and the page flashes the wrong theme with no recovery.

**Fix:** wrap in `try/catch` and fall back to `matchMedia` only.

### 11. `src/pages/sitemap.xml.ts:12-13` and `src/pages/rss.xml.ts:19` — URLs don't match the canonical URLs
Pages are built with trailing slashes (`/articulos/presentacion-umbral/`), and `BaseLayout` emits canonical URLs *with* the trailing slash. The sitemap and RSS emit URLs *without* it (`/articulos/presentacion-umbral`). These are technically different URLs.

**Fix:** append the trailing slash (or configure `build.format: 'file'` + `trailingSlash: 'never'` consistently) so sitemap, RSS and canonical all agree.

---

# MINOR

- **`src/pages/rss.xml.ts:20-27`** — items carry no `<dc:creator>`, `<category>` or `<lastBuildDate>`, and the channel has no `<lastBuildDate>`. Feed readers will show no author and no "updated" signal.
- **`src/pages/sitemap.xml.ts`** — no `<lastmod>` per URL. The data (`updatedDate`) is available in the posts collection; using it is a cheap SEO win.
- **`src/pages/articulos/index.astro:101`** — `data-tags={post.data.tags.join(',')}` and the split on line 145 break for any tag containing a comma. Use a JSON-encoded array instead.
- **`src/pages/articulos/index.astro:175`** — `history.replaceState` on load discards unrelated query parameters (e.g. `?utm_source=...`). Only rewrite the params you own.
- **`src/pages/articulos/[slug].astro:153-178`** — the "Copiar" button is appended *inside* `<pre>`, so the fallback `pre.innerText` path (when no `<code>` child exists) copies the button label too, and screen readers announce it as part of the code block. Append it as a sibling of `<pre>` inside a `relative` wrapper.
- **`src/styles/global.css:57-62`** — Google Fonts is loaded render-blocking from a third party. Consider `media="print" onload="this.media='all'"` or self-hosting the two families for a measurable LCP win and no third-party request.
- **`src/pages/articulos/[slug].astro:78`, `PostCard.astro:51`, `etiquetas/index.astro:33`** — tag links use `?etiqueta=`, while the project filter in `articulos/index.astro:121` reads `?proyecto=`. Two different conventions for the same kind of deep link; pick one (`?proyecto=`/`?etiqueta=` is fine, but the naming should be consistent across all entry points).
- **`src/pages/proyectos/[slug].astro:39`** — `image={icon ?? cover}` for Umbral resolves to `/images/posts/presentacion-umbral/menu.svg`, i.e. a *post's* image directory used as a *project's* social image. The sync script publishes project assets under `/images/projects/<slug>/` — this one crosses the boundary and will break if the post is ever re-synced.
- **Missing `robots.txt`** and no `<meta name="robots">` control; a static `public/robots.txt` pointing at the sitemap would be a one-liner.
- **`src/content.config.ts:30`** — `project: reference('projects')` resolves against the project's *id* (file name), while `sync-vault` validates `blog.project` against the project's *slug field*. They coincide today only because the sync writes `<slug>.md`. If a vault project ever has `blog.slug` ≠ its filename, the reference silently breaks — validate the slug against the generated filename explicitly.

---

**Summary:** the Astro site itself is in good shape — it builds cleanly, escaping is handled correctly (no `set:html` anywhere, XML is escaped in RSS), and there is no XSS surface. The risk is concentrated in `scripts/sync-vault.mjs`, which can delete published content on a misconfiguration (#1) and publish arbitrary host files through path traversal (#2). I'd fix #1–#4 before the next sync run; #5–#9 are the ones that will actually be noticed by users.