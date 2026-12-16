-- Likes sin cuentas: una fila por (artículo, huella de navegador).
-- fingerprint_hash es el SHA-256 salado de la huella, nunca la huella en claro.
CREATE TABLE IF NOT EXISTS likes (
  slug TEXT NOT NULL,
  fingerprint_hash TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (slug, fingerprint_hash)
);

CREATE INDEX IF NOT EXISTS idx_likes_slug ON likes (slug);
