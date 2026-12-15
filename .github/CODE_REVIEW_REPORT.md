# Code Review Report: ColdStart
Generated: 2026-12-16T00:13:48.204060

He revisado 20 ficheros fuente (`scripts/`, `src/`, `astro.config.mjs`), ejecutado el build (24 páginas, sin errores) e inspeccionado el HTML generado en `dist/` para verificar el comportamiento real.

---

# Revisión de código — ColdStart

**Veredicto general:** el código está bien estructurado y el build es limpio. No hay vulnerabilidades de seguridad explotables ni bugs que rompan el sitio en producción. Los problemas se concentran en el script de sincronización con el vault (`scripts/sync-vault.mjs`), que es la pieza con lógica másComplexa y menos cubierta por pruebas.

---

## 1. CRITICAL (must fix)

**Ninguno.** No hay inyección de contenido, ni secretos en el código, ni fugas de datos, ni fallos que rompan el build o el sitio generado.

---

## 2. HIGH (should fix)

### H1. `scripts/sync-vault.mjs:246-253` — La limpieza borra ficheros de `src/content` sin comprobar que sean generados
El bucle de limpieza elimina `src/content/<kind>/<slug>.md` y `public/images/<kind>/<slug>/` para **todo** slug del manifest (anterior ∪ actual), sin verificar la marca `GENERADO por scripts/sync-vault.mjs`. El script sí protege contra sobrescribir ficheros escritos a mano (línea 185), pero esa protección **no existe en la ruta de limpieza**: la protección es asimétrica.

Escenario real: un fichero generado que el autor edita a mano (quitando el header) y cuyo slug sigue en el manifest → la siguiente sincronización lo borra silenciosamente. Lo mismo con `public/images/<slug>/`: se borra el directorio completo, incluidas imágenes añadidas a mano.

**Fix:** en el bucle de limpieza, comprobar la marca antes de borrar:
```js
const target = path.join(OUT[kind].md, `${slug}.md`);
if (fs.existsSync(target) && !fs.readFileSync(target, 'utf8').includes('GENERADO por scripts/sync-vault.mjs')) {
  warnings.push(`${path.relative(ROOT, target)} no es generado por el script: no se borra`);
  continue;
}
fs.rmSync(target, { force: true });
```

### H2. `scripts/sync-vault.mjs:34, 180-190, 246-253` — El manifest ya está desincronizado y es la única fuente de verdad
El manifest (`scripts/.vault-sync-manifest.json`, versionado en git) lista 15 proyectos y 1 artículo, pero `src/content/` contiene **16 proyectos y 3 artículos**. `umbral.md`, `presentacion-umbral.md` y `presentacion-umbral-en.md` **no tienen cabecera `GENERADO`** (están escritos a mano) y el vault no los publica.

Consecuencias:
- Nunca se limpian ni se actualizan: quedan huérfanos permanentes, en contra de lo que documenta `CLAUDE.md`.
- Si el vault publica alguno de esos slugs, el guard de la línea 185 empuja un error → `process.exit(1)` en la línea 232 → **la sincronización entera se aborta** y no se actualiza ningún otro contenido.

**Fix:** eliminar el manifest y determinar el carácter "generado" escaneando `src/content/**/*.md` en busca de la marca `GENERADO por scripts/sync-vault.mjs` (esto arregla también H1 y hace el script idempotente). Además, reconciliar el repositorio con `CLAUDE.md`: o los ficheros de `umbral` se generan desde el vault, o la documentación debe matizar que el directorio contiene también ficheros a mano.

### H3. `scripts/sync-vault.mjs:147-152` — La protección de bloques de código falla con vallas de más de 3 caracteres
El regex `/^(```|~~~)[\s\S]*?^\1[ \t]*$/gm` captura sólo 3 caracteres de la valla, así que un bloque ```` ```` ```` no cierra correctamente. Verificado en Node: con una valla de 4 backticks, el matcher consume la apertura y el ```` ``` ```` interno, y **el contenido restante del bloque se transforma** (los `![[img.png]]` se convierten en imágenes, las vallas se rompen).

El aviso de "bloque sin cerrar" (línea 148) tampoco lo detecta: cuenta aperturas con `/^(```|~~~)/gm`, así que una valla de 4 cuenta 2 → par → sin aviso.

**Fix:** capturar el marcador completo y la longitud:
```js
const FENCE = /^(?<f>`{3,}|~{3,})[^\n]*$/gm;
const out = body.replace(/^(?<f>`{3,}|~{3,})[^\n]*\n[\s\S]*?^\k<f>[ \t]*$/gm, protect);
```
y contar con el mismo token para el chequeo de paridad.

---

## 3. MEDIUM (consider fixing)

### M1. `src/pages/articulos/[slug].astro:30-36` + `src/layouts/BaseLayout.astro:31` — Sin `hreflang` entre las versiones ES/EN
Existe `presentacion-umbral` y `presentacion-umbral-en`, y `post.data.lang` se aplica al `<html lang>`, pero no hay `link rel="alternate" hreflang="es"/"en"`, ni `og:locale`, ni forma de relacionar una traducción con su original (el esquema `posts` en `src/content.config.ts:23-36` no tiene ningún campo tipo `translationOf`). Los buscadores no pueden saber que son traducciones del mismo artículo.

**Fix:** añadir `translationOf: reference('posts').optional()` al esquema, propagarlo en `sync-vault.mjs` y emitir los `<link rel="alternate">` + `og:locale:alternate` en `BaseLayout.astro`.

### M2. `scripts/sync-vault.mjs:158-163` — Los embeds de nota (`![[Otra nota]]`) se convierten en imágenes rotas
`![[Nota]]` → `![Nota](Nota)` → `publishAsset` no encuentra el fichero → warning → se conserva el markdown original → **icono de imagen rota** en el artículo. Es un patrón habitual de Obsidian.

**Fix:** antes de tratar el destino como asset, comprobar si resuelve a un `.md` del vault; en ese caso convertir a enlace (`[Nota](ruta)`) o a callout, no a imagen.

### M3. `scripts/sync-vault.mjs:47-48, 164, 167` — `slugify` no replica `github-slugger`
Astro usa `github-slugger` para los ids de encabezado, que añade sufijo `-1`, `-2`… a los encabezados duplicados. El `slugify` local no lo hace → los enlaces internos (`](#encabezado)`) al **segundo** encabezado con el mismo texto quedan rotos.

**Fix:** usar el paquete `github-slugger` en el script (misma dependencia que usa Astro) o replicar el contador de duplicados.

### M4. `scripts/sync-vault.mjs:154-157` — La eliminación del párrafo duplicado sólo funciona en una línea
`out.replace(/^\s*([^\n]+)\r?\n/, ...)` compara **solo la primera línea** del cuerpo con el `summary`. Si el resumen del vault está partido en varias líneas, no coincide → el resumen aparece duplicado (cabecera + primer párrafo).

**Fix:** capturar el párrafo completo (hasta línea en blanco) y compararlo normalizado (colapsando espacios).

### M5. `src/pages/articulos/index.astro:149` — `JSON.parse` sin protección puede abortar todo el filtrado
`JSON.parse(item.getAttribute('data-tags') || '[]')` lanza si el atributo está malformado; la excepción sale de `applyFilters()` y aborta el filtrado completo (ni el contador ni el estado vacío se actualizan). Las etiquetas vienen del vault (dato externo).

**Fix:** envolver en `try/catch` con fallback `[]`.

### M6. `src/layouts/BaseLayout.astro:67-75` — El script anti-flash del tema puede lanzar
`localStorage.getItem('theme')` lanza en algunos contextos de privacidad (iframes sandboxizados, almacenamiento bloqueado) → el script inline lanza → no se aplica la clase `dark` → destello de tema claro; y el toggle (línea 117) lanzaría también al guardar.

**Fix:** envolver el acceso a `localStorage` en `try/catch`.

### M7. `src/pages/sitemap.xml.ts:15-24` — El sitemap no incluye `lastmod` ni alternates de idioma
Cada URL se emite sin `<lastmod>`, desaprovechando el campo `updatedDate` que ya existe en el esquema. Tampoco hay `xhtml:lang` para las versiones EN.

### M8. `src/pages/rss.xml.ts:39` — `<language>es</language>` en el canal con artículos en inglés
El feed mezcla artículos ES y EN sin marcarlos por item (falta `dc:language`). Consumen los lectores suscriptores al item en inglés con el idioma del canal.

---

## 4. MINOR (nice to have)

- **`src/pages/sitemap.xml.ts:24`** — el XML no termina en salto de línea; algunos validadores lo marcan.
- **`public/robots.txt`** — no existe; no se indica al crawler que use `/sitemap.xml`.
- **`scripts/sync-vault.mjs:142`** — `encodeURI` no escapa `#`, `?` ni `&`; un nombre de fichero con esos caracteres produce una URL rota. Usar `encodeURIComponent(path.basename(abs))`.
- **`scripts/sync-vault.mjs:168`** — el regex `(!\[[^\]]*\]\()([^)\s]+)(\))` no cubre rutas con paréntesis (`imagen (1).png`) ni imágenes en estilo referencia.
- **`scripts/sync-vault.mjs:150, 172`** — el centinela `\u0000` y `saved[Number(i)]` no están protegidos (un NUL legítimo en el contenido corrompe la salida; índice fuera de rango → `undefined` inyectado).
- **`scripts/sync-vault.mjs:131`** — `publishAsset` no resuelve symlinks: un symlink dentro del vault que apunte fuera superaría la comprobación de la línea 127 y publicaría el fichero externo. Bajo riesgo (vault propio), pero conviene usar `fs.realpathSync` antes de comparar.
- **`src/pages/articulos/[slug].astro:154-181`** — el botón "Copiar" no usa `aria-live`, y tras un fallo queda en "Error" para siempre (sin temporizador de reset). Al ser `is:inline`, se duplicaría si el componente se usara dos veces en la misma página.
- **`src/lib/content.ts:44-48`** — `getReadingTime` cuenta palabras del Markdown crudo (URLs, etiquetas, sintaxis), inflando el tiempo de lectura.
- **`src/pages/proyectos/[slug].astro:27-31`** — se cargan **todos** los artículos publicados y luego se filtran en JS por proyecto. Con la caché de colecciones de Astro es barato, pero `getCollection('posts', ({data}) => !data.draft && data.project.id === project.id)` es más directo.
- **`src/components/Navbar.astro:130`** — el menú móvil no se cierra al redimensionar a escritorio ni al hacer clic fuera.
- **`src/pages/articulos/index.astro:135-141`** — `setButtonState` alterna clases Tailwind en runtime; al compilarse Tailwind, `bg-transparent`/`hover:bg-zinc-100` etc. deben existir en el CSS final (verificado: sí, por estar en el HTML literal) — pero conviene documentarlo, ya que un purgado de Tailwind lo rompería en silencio.

---

## Nota sobre la coherencia repo/vault

El hallazgo H2 no es teórico: el repositorio ya viola su propia regla. `CLAUDE.md` afirma que `src/content/projects/*.md` y `src/content/posts/*.md` son ficheros generados, pero tres de ellos (`umbral.md`, `presentacion-umbral.md`, `presentacion-umbral-en.md`) están escritos a mano y el manifest no los registra. Mientras tanto, las imágenes de esos artículos (`public/images/posts/presentacion-umbral/`) sí están en el sitio. Recomiendo decidir el modelo (todo generado, o mixto documentado) y alinear script, manifest y documentación.