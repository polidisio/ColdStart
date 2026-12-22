# WebBlog (repo: polidisio/ColdStart)

Blog técnico estático construido con **Astro**, **TypeScript** y **Tailwind CSS**, preparado para despliegue continuo en **Cloudflare Workers Static Assets** (100 % estático, `output: 'static'`).

## Stack y Configuración

- **Framework:** Astro `^7.4.14` (`output: 'static'`)
- **Estilos:** Tailwind CSS `^4.3.5` mediante `@tailwindcss/vite`
- **Despliegue:** Cloudflare Workers Static Assets (`wrangler` `^4.170.0` como `devDependency`)
- **Configuración de Cloudflare:** `wrangler.jsonc` en la raíz apuntando a `./dist` con `not_found_handling: "404-page"` y `compatibility_date: "2026-12-02"`.

## Comandos

- `npm run dev` — Inicia el servidor de desarrollo de Astro (en segundo plano: `npx astro dev --background`, y `astro dev status`, `logs` o `stop`).
- `npm run build` — Compila el sitio estático en `dist/`.
- `npm run preview` — Previsualiza el build con Astro.
- `npm run preview:cf` — Compila con Astro y levanta la previsualización local con Wrangler (`astro build && wrangler dev`).

## Contenido desde Obsidian

Los proyectos (`src/content/projects/*.md`), los artículos (`src/content/posts/*.md`) y sus imágenes (`public/images/`) son **ficheros generados**: no se editan a mano. La fuente es el vault Saraiba, carpeta `notes/projects/apps/` (cada nota con `blog.publish: true`; guía en su `README.md`).

- `npm run sync:vault` regenera todo desde el vault (en local; el build de Cloudflare no necesita el vault).
- Después: `npm run build`, commit y push.
- Los artículos (`src/content/posts/`) también se generan: se escriben en el vault, carpeta `notes/projects/blog/` (guía en su `README.md`), y deben pertenecer a un proyecto publicado (`blog.project: "<slug>"`).
