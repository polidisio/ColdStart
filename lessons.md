# Lessons Learned

## Astro 7 Content Collections (`src/content.config.ts`)
- **Contexto:** En Astro 6+, la ruta heredada `src/content/config.ts` fue eliminada (`LegacyContentConfigError`).
- **Solución:** Definir las colecciones en `src/content.config.ts` usando `glob` de `astro/loaders` y `z` de `astro/zod`.
