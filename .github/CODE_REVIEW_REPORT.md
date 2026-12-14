# Code Review Report: ColdStart
Generated: 2026-12-15T00:12:14.028040

Build passes cleanly (24 pages). Here's the review.

---

# Code Review — ColdStart

**Scope:** `scripts/`, `src/`, `astro.config.mjs` (16 source files read). Build verified with `npm run build`; the timezone finding was confirmed empirically.

---

_CRITICAL findings withheld from this public PR pending verification against the source code._

## 2. HIGH (should fix)

### 2.1 Notes without matching frontmatter are silently dropped
**`scripts/sync-vault.mjs:58-59`**

```js
const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
if (!m) continue;   // ← silent
```

Any note with a BOM, a leading blank line, `--- ` with trailing whitespace, or a closed frontmatter block that isn't terminated is skipped **with no error and no warning**. The note then vanishes from the site (or from `public/images`) with a green-looking run. Since the whole pipeline is "vault → blog", this is silent content loss.

**Fix:** `errors.push(`${file}: frontmatter ausente o mal formado`)` instead of `continue`. Also treat `fm.blog.publish !== true` with a `publish: "true"` (string) as a warning, since YAML string vs. boolean silently changes publish behaviour.

### 2.2 `decodeURI` / `decodeURIComponent` throw `URIError` and crash the run *after* content was deleted
**`scripts/sync-vault.mjs:111` and `:138`**

`decodeURI('a%zz.png')` throws `URIError: URI malformed` (verified). The same applies to `decodeURIComponent(h)` at line 138.

The cleanup phase at **lines 154-161** deletes `src/content/<kind>/<slug>.md` and `public/images/<kind>/<slug>/` for every slug in `previous ∪ current` **before** any file is regenerated. A crash in `transformBody`/`publishAsset` therefore leaves the repo with content deleted and only partially rewritten, with no rollback.

**Fix:** (a) wrap the `decodeURI`/`decodeURIComponent` calls in `try/catch` and treat a malformed escape as a warning; (b) restructure the script to render everything into memory first and only then delete + write, or write to a temp directory and swap.

### 2.3 Published dates shift by one day depending on the build machine's timezone
**`src/lib/content.ts:32-38`**

```js
new Intl.DateTimeFormat('es-ES', { year: 'numeric', month: 'short', day: 'numeric' }).format(date);
```

`pubDate: 2026-12-11` is coerced by `z.coerce.date()` to `new Date('2026-12-11')` = **UTC midnight**, then formatted in the *local* timezone with no `timeZone` option. Any build run west of UTC renders the previous day.

Verified with `TZ=America/New_York npx astro build`:
```
<time datetime="2026-12-11T00:00:00.000Z">10 dic 2026</time>   ← wrong
```
vs. the default TZ: `11 dic 2026`. A CI runner in a US region would silently misdate every article, the sitemap and the RSS feed.

**Fix:** `new Intl.DateTimeFormat('es-ES', { …, timeZone: 'UTC' }).format(date)`.

### 2.4 The English article is served as `lang="es"`
**`src/content.config.ts:23-35`, `src/layouts/BaseLayout.astro:29`**

`src/content/posts/presentacion-umbral-en.md` is an English post, but the `posts` schema has no language field and `BaseLayout` hardcodes `<html lang={SITE.lang}>` (`lang="es"`). Confirmed in the build output for both the ES and EN versions:

```
dist/articulos/presentacion-umbral-en/index.html: <html lang="es"
```

Screen readers read English prose with Spanish pronunciation rules, and search engines can't pair the two translations.

**Fix:** add `lang: z.enum(['es','en']).default('es')` to the posts schema, thread it through `BaseLayout` as a prop (`lang?: string`, defaulting to `SITE.lang`), and add `<link rel="alternate" hreflang="…">` pairs between the ES/EN versions.

---

## 3. MEDIUM (consider fixing)

### 3.1 Table of contents is rendered twice in the DOM
**`src/pages/articulos/[slug].astro:97-99` + `145-149`**, **`src/pages/proyectos/[slug].astro:121-128` + `135-139`**

One copy is shown on mobile (`lg:hidden`), one on desktop (`hidden lg:block`), but both are always in the DOM. Verified: `grep -c 'Tabla de contenidos'` → **2**. Consequences: duplicate content for screen readers, two landmarks with the same `aria-label`, and the TOC links appear twice in the page for crawlers.

**Fix:** render once and reposition with CSS (e.g. a single `<aside>` moved with `order`/`grid`), or use `<details>` for the mobile variant only and skip the desktop one in the DOM via `aria-hidden` + `hidden` (Tailwind's `hidden` alone doesn't remove it from the a11y tree, so also set `inert`/`aria-hidden`).

### 3.2 Every internal URL incurs a trailing-slash redirect
**`astro.config.mjs` + `wrangler.jsonc` + `src/pages/rss.xml.ts:19` + `src/pages/sitemap.xml.ts:12-13`**

Astro's default `build.format: 'directory'` emits `/articulos/<slug>/index.html`, while all links, the sitemap and the RSS use `/articulos/<slug>`. Cloudflare Workers Static Assets defaults to `html_handling: "auto-trailing-slash"`, so every one of those URLs is 301-redirected. The canonical tag (generated by Astro) already has the trailing slash, so the pre-redirect URLs in the sitemap/RSS point at a redirecting URL.

**Fix:** set `build: { format: 'file' }` in `astro.config.mjs` (Cloudflare serves `<slug>.html` for `<slug>` under auto-trailing-slash), or set `trailingSlash: 'never'` and make the sitemap/RSS links match. Either way the sitemap and RSS URLs should match the canonical form exactly.

### 3.3 Obsidian image embeds lose their alt text
**`scripts/sync-vault.mjs:134`**

```js
out = out.replace(/!\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g, (_, r) => `![](${r.trim().replace(/ /g, '%20')})`);
```

The `|alt` part of `![[diagrama.png|Diagrama del sistema]]` is captured in a non-capturing group and discarded, so the image is emitted with an empty `alt`. Two consequences: broken accessibility, and the diagram rules in `src/styles/global.css:142-148` (`p:has(> img[alt^='Diagrama'])`) never match Obsidian-embedded diagrams, so they render at the wrong size.

**Fix:** capture the alias and emit `![alt](url)`; fall back to the filename when absent.

### 3.4 Assets are flattened to their basename — silent overwrites
**`scripts/sync-vault.mjs:119`**

`path.join(dir, path.basename(abs))` means `capturas/inicio.png` and `capturas/final/inicio.png` in the same note collide; the second copy wins and both Markdown references point at the same URL. No warning is emitted.

**Fix:** mirror the relative path under the slug directory (`path.join(dir, path.relative(note.dir, abs))`), or detect collisions and rename/warn.

### 3.5 Manifest parse errors are swallowed
**`scripts/sync-vault.mjs:150-152`**

```js
try { … } catch {}
```

A corrupted or partially written manifest means `previous` stays empty, and no stale generated file is ever removed — orphaned articles stay published forever with no diagnostic.

**Fix:** log a warning (or fail) when the manifest cannot be read.

### 3.6 The manifest is out of sync with `src/content/`
**`scripts/.vault-sync-manifest.json` vs `src/content/`**

The manifest tracks 15 projects + 1 post, but `src/content/` holds 16 projects and 3 posts. `umbral`, `presentacion-umbral` and `presentacion-umbral-en` are hand-written (no `GENERADO` header) even though `CLAUDE.md` declares everything in `src/content/` generated. Because they aren't in the manifest, they are never cleaned up — they silently drift from the vault and will be clobbered without warning the day the vault publishes a note with the same slug.

**Fix:** reconcile the manifest with the actual content (or add the vault-side notes), and treat untracked files in `src/content/` as an error during sync.

### 3.7 Comma-joined `data-tags` breaks tag filtering
**`src/pages/articulos/index.astro:101` and `:145`**

`data-tags={post.data.tags.join(',')}` then `.split(',')` — a tag containing a comma (e.g. `"C++, Rust"` is fine, but `"C, C++"`) splits into two bogus tags and the filter stops matching.

**Fix:** use a JSON array (`data-tags={JSON.stringify(post.data.tags)}`) and `JSON.parse` on the client.

### 3.8 URL filter parameters are not validated
**`src/pages/articulos/index.astro:120-122`**

`?etiqueta=typo` yields zero matches, shows the "no hay artículos" panel, and `applyFilters()` then rewrites the URL — the user sees a confusing empty state instead of "unknown tag". The same applies to `?proyecto=`.

**Fix:** validate the incoming parameter against the known tag/slug sets and fall back to `all` (with a small notice) when unknown.

### 3.9 The copy-to-clipboard button lives inside `<pre>`
**`src/pages/articulos/[slug].astro:155-178`**

`pre.appendChild(button)` puts the button inside the code block. The copy handler prefers `pre.querySelector('code')?.innerText` so Shiki output is safe today, but the fallback `pre.innerText` would include the button's own label ("Copiar" / "Copiado ✓"). Screen readers also announce the button as part of the code sample.

**Fix:** wrap the `pre` in a `relative` container and append the button to the wrapper.

### 3.10 Google Fonts is render-blocking on every page
**`src/layouts/BaseLayout.astro:57-62`**

A third-party `<link rel="stylesheet">` in `<head>` blocks first paint on every navigation and adds two extra DNS/TLS connections to `fonts.googleapis.com`.

**Fix:** self-host the two families with `@fontsource` (already a build-time dependency), or at minimum load the stylesheet non-blockingly (`media="print" onload="this.media='all'"`).

---

## 4. MINOR (nice to have)

| Where | Issue | Fix |
|---|---|---|
| `src/lib/content.ts:43-47` | `getReadingTime` counts raw Markdown (URLs, code, markup), inflating the estimate | Strip code fences/inline code before counting, or read from the rendered body |
| `src/pages/sitemap.xml.ts:15-17` | No `<lastmod>`, and URLs aren't XML-escaped | Add `lastmod` from `pubDate`/`updatedDate`; escape `<loc>` |
| `src/pages/rss.xml.ts:32-44` | Missing `<lastBuildDate>`, `<atom:link>` has no `type` on `<channel>`… (it does) — mainly no `lastBuildDate` and no full-content `<content:encoded>` | Add `lastBuildDate` |
| `src/layouts/BaseLayout.astro:41-54` | Missing `og:image:alt`, `og:locale`, `twitter:site`, `article:modified_time` | Add them; `publishedTime` already exists for `article:published_time` |
| `src/pages/articulos/[slug].astro:91`, `src/pages/proyectos/[slug].astro:111` | Cover `<img>` has no `width`/`height` → layout shift on load | Add intrinsic dimensions |
| `src/pages/articulos/index.astro:33-76` | Filter buttons have no `aria-pressed` in the initial HTML (only set by JS) | Render the attribute server-side |
| `src/pages/articulos/index.astro:36` vs `:131` | `border-zinc-200` in the base class list is never removed, so the active button carries both `border-zinc-200` and `border-zinc-950`; which wins depends on stylesheet order | Remove the base border class in `setButtonState` too |
| `scripts/sync-vault.mjs:128` | An unterminated code fence means the fence-protection regex never matches and the remainder of the document gets transformed | Detect an unmatched opening fence and warn |
| `scripts/sync-vault.mjs:181` | `Number.isInteger(blog.order)` is false for the YAML *string* `"3"`, silently resetting it to 0 | Coerce with `Number(blog.order)` and validate it's finite |
| `scripts/sync-vault.mjs:47-48` | The local `slugify` doesn't disambiguate duplicate headings the way `github-slugger` does (`#-1` suffixes) | Reuse `github-slugger` as a dependency instead of reimplementing it |

---

**Summary:** one critical issue (path traversal in the vault sync script's asset publisher), four high-severity ones (silent content loss, crash-after-delete, timezone-dependent dates, wrong `lang` on the English article), and ~10 medium items. The Astro front-end is otherwise clean and idiomatic — the concentration of problems is in `scripts/sync-vault.mjs`, which would benefit from input validation, an atomic write phase, and unit tests over fixture notes.