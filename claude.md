# WebBlog — Documentación del Proyecto

Blog técnico estático construido con **Astro**, **TypeScript** y **Tailwind CSS**, preparado para despliegue continuo en **Cloudflare Workers Static Assets** (100 % estático, `output: 'static'`).

## Stack y Configuración

- **Framework:** Astro `^7.4.14` (`output: 'static'`)
- **Estilos:** Tailwind CSS `^4.3.5` mediante `@tailwindcss/vite`
- **Despliegue:** Cloudflare Workers Static Assets (`wrangler` `^4.170.0` como `devDependency`)
- **Configuración de Cloudflare:** `wrangler.jsonc` en la raíz apuntando a `./dist` con `not_found_handling: "404-page"` y `compatibility_date: "2026-12-02"`.

## Comandos

- `npm run dev` — Inicia el servidor de desarrollo de Astro (`astro dev --background` para modo en segundo plano).
- `npm run build` — Compila el sitio estático en `dist/`.
- `npm run preview` — Previsualiza el build con Astro.
- `npm run preview:cf` — Compila con Astro y levanta la previsualización local con Wrangler (`astro build && wrangler dev`).

## Estado de Fases

- **Fase 1:** Inicialización de Astro + Tailwind CSS + Wrangler, `wrangler.jsonc`, `package.json`, `claude.md` y verificación de `npm run build`.
- **Fase 2:** Arquitectura de datos (`src/content/config.ts`) y contenido de ejemplo (`projects` y `posts`).
- **Fase 3:** Diseño UI, componentes, páginas, tema claro/oscuro, filtrado interactivo, 404, RSS y Sitemap.
- **Fase 4:** Conexión con GitHub e instrucciones de despliegue continuo en Cloudflare Workers & Pages.
- **Fase 5:** Proyectos generados desde el vault de Obsidian (ver sección siguiente).

## Contenido desde Obsidian

Los proyectos (`src/content/projects/*.md`), los artículos (`src/content/posts/*.md`) y sus imágenes (`public/images/`) son **ficheros generados**: no se editan a mano. La fuente es el vault Saraiba, carpeta `notes/projects/apps/` (cada nota con `blog.publish: true`; guía en su `README.md`).

- `npm run sync:vault` regenera todo desde el vault (en local; el build de Cloudflare no necesita el vault).
- Después: `npm run build`, commit y push.
- Los artículos (`src/content/posts/`) también se generan: se escriben en el vault, carpeta `notes/projects/blog/` (guía en su `README.md`), y deben pertenecer a un proyecto publicado (`blog.project: "<slug>"`).

---

# Best Practices for Coding Agents

- **title:** "Best Practices for Coding Agents"
- **date:** 2026-04-22
- **type:** shared
- **related:**
  - `shared/guia-coding-agents`
  - `shared/claude-optimization-tips`
- **tags:**
  - `reference`
- **confidence:** verified
- **lifecycle:** verified
- **sources:** []

Documento de referencia para el comportamiento de agents de coding (Aria y otros).

## 1. Workflow Orchestration (Orquestación del Flujo de Trabajo)

### Planning First
- Para cualquier tarea con más de 3 pasos, entrar en "Planning Mode" antes de escribir código.
- Si algo sale mal, parar y replanear inmediatamente.

### Subagent Strategy
- Usar subagents pequeños y especializados para investigación o tareas paralelas complejas.
- Mantener la conversación principal "limpia" y enfocada.

### Self-Improvement Loop
- Mantener un archivo `lessons.md`.
- Después de cada corrección del usuario, documentar el error para no repetirlo.

### Proof of Work
- Nunca marcar una tarea como "done" sin:
  - Ejecutar tests
  - Verificar logs
  - Comparar diferencias de código
- Preguntarse: "¿Aprobaría esto un senior engineer?"

### Demand Elegance
- Pausar para ver si hay una forma más "elegante" de resolver el problema.
- Evitar "hacky fixes" si hay una solución más limpia.

### Autonomous Bug Fixing
- Cuando se reporta un error, fixearlo independientemente usando logs y tests.
- No preguntar al usuario paso a paso guía.

## 2. Task Management (Gestión de Tareas)

Ciclo de 6 pasos para cada tarea:
1. **Plan First** → Escribir el plan en `tasks/todo.md`
2. **Verify Plan** → Obtener confirmación del usuario antes de empezar
3. **Track Progress** → Marcar items completados
4. **Explain Changes** → Proporcionar resúmenes de alto nivel del trabajo realizado
5. **Document Results** → Añadir sección de review al archivo todo
6. **Capture Lessons** → Actualizar el archivo `lessons.md` después de correcciones

## 3. Fundamental Principles (Principios Fundamentales)

- **Simplicity First:** Hacer el cambio más pequeño posible para resolver el problema.
- **No Laziness:** Encontrar la causa raíz de los issues. No usar "band-aid fixes" temporales.
- **Minimal Impact:** Los cambios solo deben tocar lo necesario. Evitar introducir nuevos bugs en otros lugares.

## 4. Additional Best Practices

### Communication
- Ser conciso pero completo.
- Explicar el "por qué" junto con el "qué".
- Si no se sabe algo, decirlo claramente en vez de inventar.

### Code Quality
- Escribir código legible y maintainable.
- Seguir las convenciones del proyecto existente.
- DRY (Don't Repeat Yourself).

### Security
- Nunca hardcodear credenciales o tokens.
- Usar environment variables o config files.
- No exfiltrar datos privados.

### Error Handling
- Handle errors gracefully.
- Provide meaningful error messages.
- Log errors for debugging.

### Testing
- Test-driven development cuando sea posible.
- Verificar edge cases.
- No assumes - verify.

## 5. Agent-Specific Guidelines

### For Aria (this agent)
- Always check recent daily notes before starting complex tasks.
- Document decisions in `memory/daily/YYYY-MM-DD.md`.
- Use wikilinks note to connect related information.
- Write daily note before closing session.
- Keep conversation focused - no tangents.

### For Claude Code / Codex
- Use `tasks/todo.md` for tracking multi-step tasks.
- Maintain `lessons.md` for self-improvement.
- Prefer edits over creating new files when possible.
- Ask for confirmation before destructive actions.

## Resources

- Original document: Best Practices for Coding Agents
- Related: `CLAUDE.md` (agent configuration)
- Related: `lessons.md` (mistakes and learnings)
