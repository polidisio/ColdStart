# WebBlog (repo: polidisio/ColdStart)

Blog técnico estático construido con **Astro**, **TypeScript** y **Tailwind CSS**, con despliegue continuo en **Cloudflare Workers Static Assets**. Las páginas son estáticas (`output: 'static'`); lo único dinámico es la API de likes (`/api/*`), un Worker con D1.

## Stack y Configuración

- **Framework:** Astro `^7.4.14` (`output: 'static'`)
- **Estilos:** Tailwind CSS `^4.3.5` mediante `@tailwindcss/vite`
- **Despliegue:** Cloudflare Workers Static Assets (`wrangler` `^4.170.0` como `devDependency`)
- **Configuración de Cloudflare:** `wrangler.jsonc` en la raíz apuntando a `./dist` con `not_found_handling: "404-page"` y `compatibility_date: "2026-12-02"`.
- **Likes:** `worker/index.ts`, `migrations/` y `src/components/LikeButton.astro`. Detalle en `docs/likes.md`.

## Comandos

- `npm run dev` — Inicia el servidor de desarrollo de Astro (en segundo plano: `npx astro dev --background`, y `astro dev status`, `logs` o `stop`).
- `npm run build` — Compila el sitio estático en `dist/`.
- `npm run preview` — Previsualiza el build con Astro.
- `npm run preview:cf` — Compila con Astro y levanta la previsualización local con Wrangler (`astro build && wrangler dev`).

## Contenido

Hay dos orígenes. Antes de editar un fichero de `src/content/`, mira si su frontmatter lleva la línea `# GENERADO por scripts/sync-vault.mjs`.

- **Generado desde Obsidian (con la marca):** no se edita a mano. La fuente es el vault Saraiba: proyectos en `notes/projects/apps/` y artículos en `notes/projects/blog/` (cada nota con `blog.publish: true`; guía en el `README.md` de cada carpeta). Todo artículo pertenece a un proyecto publicado (`blog.project: "<slug>"`).
- **Escrito en el repo (sin la marca):** se edita aquí. El script no lo sobrescribe: si el vault publica el mismo slug, se detiene sin cambiar nada.

`npm run sync:vault` regenera lo del vault y sus imágenes (en local; el build de Cloudflare no necesita el vault).

### Español e inglés

- El original va en español con el slug `<slug>`; la traducción, con `<slug>-en`, `lang: "en"` y `translationOf: "<slug>"`. En las notas del vault esos campos van dentro de `blog:`.
- Cada versión termina con un enlace a la otra.
- Las dos comparten imágenes: la traducción las enlaza por ruta absoluta (`/images/posts/<slug>/...`).

### Imágenes en los artículos

- Por defecto se ven como capturas de móvil, en fila y con altura fija.
- A ancho completo si el texto alternativo empieza por `Diagrama`, `Foto` o `Photo`.

## Publicar

1. Partir de `main` actualizada (`git fetch` y `git status`) y crear una rama.
2. Editar, `npm run sync:vault` si el contenido es del vault, y `npm run build`.
3. Commit, push y PR. Cloudflare compila una vista previa de la rama y publica al fusionar en `main`.

El repositorio es público: nada de contraseñas, tokens ni IP internas.
