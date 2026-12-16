# Likes en artículos

Botón «Me gusta» con contador al final de cada artículo, sin cuentas ni
cookies. Cada navegador se identifica con una huella (SHA-256 de señales
estables: user agent, idioma, plataforma, pantalla, zona horaria) y la tabla
`likes` de D1 guarda una fila por (artículo, huella salada), así el mismo
navegador no cuenta dos veces. Pulsar de nuevo quita el like. Las versiones
ES/EN de un artículo comparten contador (clave común del par).

Piezas:

| Pieza | Dónde |
|---|---|
| Botón y huella | `src/components/LikeButton.astro` |
| API `GET/POST /api/likes` | `worker/index.ts` |
| Esquema D1 | `migrations/0001_likes.sql` (el Worker también lo crea si falta) |

## Qué hay que crear en Cloudflare (una sola vez)

El código se puede fusionar y desplegar sin esto: sin binding D1 la API
responde 503 y el botón se oculta, el sitio no se ve afectado. Para activar
los likes:

1. Crear la base de datos D1:

   ```sh
   npx wrangler d1 create coldstart-likes
   ```

2. Descomentar el bloque `d1_databases` de `wrangler.jsonc` y poner el
   `database_id` que devuelve el comando anterior.

3. Aplicar la migración (opcional, el Worker crea la tabla si no existe):

   ```sh
   npx wrangler d1 migrations apply coldstart-likes --remote
   ```

4. Opcional, secreto para salar las huellas guardadas:

   ```sh
   npx wrangler secret put LIKE_SALT
   ```

   Sin secreto se usa un valor por defecto; si se cambia después, las
   huellas ya guardadas dejan de coincidir (los likes existentes se quedan
   contando, pero ese navegador podría volver a dar like).

5. Desplegar como siempre (merge a `main` o `npx wrangler deploy`).

## Variables

| Nombre | Tipo | Obligatoria | Para qué |
|---|---|---|---|
| `DB` | binding D1 (`coldstart-likes`) | Sí, para activar | Contador y unicidad por huella |
| `ASSETS` | binding de assets | Ya configurado | Servir el sitio estático desde el Worker |
| `LIKE_SALT` | secreto | No | Salar la huella antes de guardarla |

## Límites conocidos

- La huella no es una identidad: cambiar de navegador, de dispositivo o
  actualizar el user agent permite dar otro like, y dos navegadores idénticos
  pueden colisionar. Es un freno razonable contra duplicados, no un voto
  verificado.
- La API solo acepta peticiones del propio origen y slugs/huellas con
  formato válido; no hay rate limiting adicional.
