/**
 * Worker de Cold Start.
 *
 * Sirve los assets estáticos de Astro (binding ASSETS) y atiende la API de
 * likes en /api/likes. Sin cuentas: cada navegador se identifica con una
 * huella (SHA-256 calculado en el cliente) y la tabla `likes` de D1 guarda
 * una fila por (artículo, huella), así un mismo navegador no puede contar
 * dos veces. Pulsar de nuevo quita el like (toggle).
 *
 * Si el binding D1 `DB` aún no está configurado en wrangler.jsonc, la API
 * responde 503 y el botón se oculta: el sitio funciona igual.
 * Ver docs/likes.md para crear la base de datos.
 */

interface D1Result<T = unknown> {
  results?: T[];
  meta?: { changes?: number };
}

interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = unknown>(): Promise<T | null>;
  run(): Promise<D1Result>;
}

interface D1Database {
  prepare(query: string): D1PreparedStatement;
  batch(statements: D1PreparedStatement[]): Promise<D1Result[]>;
}

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  DB?: D1Database;
  /** Secreto opcional para salar las huellas antes de guardarlas. */
  LIKE_SALT?: string;
}

const SLUG_RE = /^[a-z0-9][a-z0-9-]{0,120}$/;
const FINGERPRINT_RE = /^[a-f0-9]{64}$/;

let schemaReady: Promise<void> | null = null;

function ensureSchema(db: D1Database): Promise<void> {
  if (!schemaReady) {
    schemaReady = db
      .batch([
        db.prepare(
          `CREATE TABLE IF NOT EXISTS likes (
             slug TEXT NOT NULL,
             fingerprint_hash TEXT NOT NULL,
             created_at TEXT NOT NULL DEFAULT (datetime('now')),
             PRIMARY KEY (slug, fingerprint_hash)
           )`,
        ),
        db.prepare(
          'CREATE INDEX IF NOT EXISTS idx_likes_slug ON likes (slug)',
        ),
      ])
      .then(() => undefined)
      .catch((error) => {
        schemaReady = null;
        throw error;
      });
  }
  return schemaReady;
}

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  });
}

async function hashFingerprint(
  fingerprint: string,
  salt: string | undefined,
): Promise<string> {
  const data = new TextEncoder().encode(`${salt ?? 'coldstart'}:${fingerprint}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(digest)]
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}

async function readState(
  db: D1Database,
  slug: string,
  fingerprintHash: string,
): Promise<{ slug: string; count: number; liked: boolean }> {
  const row = await db
    .prepare(
      `SELECT
         (SELECT COUNT(*) FROM likes WHERE slug = ?1) AS count,
         EXISTS(SELECT 1 FROM likes WHERE slug = ?1 AND fingerprint_hash = ?2) AS liked`,
    )
    .bind(slug, fingerprintHash)
    .first<{ count: number; liked: number }>();
  return { slug, count: row?.count ?? 0, liked: row?.liked === 1 };
}

/** Rechaza peticiones cross-origin evidentes (la API es solo para el propio sitio). */
function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return true;
  try {
    return new URL(origin).host === new URL(request.url).host;
  } catch {
    return false;
  }
}

async function handleLikes(request: Request, env: Env): Promise<Response> {
  if (!env.DB) {
    return json({ error: 'likes_not_configured' }, 503);
  }
  if (!isSameOrigin(request)) {
    return json({ error: 'forbidden_origin' }, 403);
  }

  let slug: string | null;
  let fingerprint: string | null;

  if (request.method === 'GET') {
    slug = new URL(request.url).searchParams.get('slug');
    fingerprint = request.headers.get('x-fingerprint');
  } else if (request.method === 'POST') {
    let body: { slug?: unknown; fingerprint?: unknown };
    try {
      body = (await request.json()) as typeof body;
    } catch {
      return json({ error: 'invalid_json' }, 400);
    }
    slug = typeof body.slug === 'string' ? body.slug : null;
    fingerprint =
      typeof body.fingerprint === 'string' ? body.fingerprint : null;
  } else {
    return json({ error: 'method_not_allowed' }, 405);
  }

  if (!slug || !SLUG_RE.test(slug)) {
    return json({ error: 'invalid_slug' }, 400);
  }
  if (!fingerprint || !FINGERPRINT_RE.test(fingerprint)) {
    return json({ error: 'invalid_fingerprint' }, 400);
  }

  const db = env.DB;
  await ensureSchema(db);
  const fingerprintHash = await hashFingerprint(fingerprint, env.LIKE_SALT);

  if (request.method === 'POST') {
    // Toggle atómico: si ya existía, se borra; si no, se inserta.
    const deleted = await db
      .prepare('DELETE FROM likes WHERE slug = ?1 AND fingerprint_hash = ?2')
      .bind(slug, fingerprintHash)
      .run();
    if (!deleted.meta?.changes) {
      await db
        .prepare(
          'INSERT OR IGNORE INTO likes (slug, fingerprint_hash) VALUES (?1, ?2)',
        )
        .bind(slug, fingerprintHash)
        .run();
    }
  }

  return json(await readState(db, slug, fingerprintHash));
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === '/api/likes') {
      try {
        return await handleLikes(request, env);
      } catch {
        return json({ error: 'internal' }, 500);
      }
    }
    if (pathname.startsWith('/api/')) {
      return json({ error: 'not_found' }, 404);
    }
    return env.ASSETS.fetch(request);
  },
};
