# Lessons Learned

## Astro 7 Content Collections (`src/content.config.ts`)
- **Contexto:** En Astro 6+, la ruta heredada `src/content/config.ts` fue eliminada (`LegacyContentConfigError`).
- **Solución:** Definir las colecciones en `src/content.config.ts` usando `glob` de `astro/loaders` y `z` de `astro/zod`.

## Enlaces internos con paréntesis en Markdown
- **Contexto:** Un enlace a un encabezado como "Mi biblioteca (NAS)" (`](#Mi%20biblioteca%20(NAS))`) rompe el parseo del enlace.
- **Solución:** Codificar `(` y `)` como `%28`/`%29` en la URL y proteger bloques de código antes de transformar enlaces o imágenes.
