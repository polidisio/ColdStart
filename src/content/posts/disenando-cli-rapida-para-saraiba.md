---
title: "Diseñando saraiba-cli para validar despliegues estáticos en Cloudflare"
description: "Cómo automatizar comprobaciones de latencia, cabeceras de caché y configuración de Wrangler antes de publicar en producción."
pubDate: 2026-11-24
project: "saraiba-cli"
tags: ["cli", "cloudflare", "typescript", "devops"]
draft: false
cover: "/images/projects/saraiba-cli.svg"
---

Publicar un sitio estático en **Cloudflare Workers Static Assets** es rápido, pero cuando gestionas varios subdominios bajo `saraiba.eu` conviene tener una lista de verificación automatizada antes de cada despliegue.

## Qué valida saraiba-cli antes de subir a producción

En lugar de depender de comprobaciones manuales en el navegador, `saraiba-cli` ejecuta tres pasos deterministas sobre la carpeta `dist/` y el archivo `wrangler.jsonc`:

1. **Integridad del build estático:** verifica que existan `index.html`, `404.html`, `rss.xml` y `sitemap-index.xml` (o `sitemap.xml`), y alerta si algún archivo supera el límite de tamaño recomendado.
2. **Validación de `wrangler.jsonc`:** comprueba que `assets.directory` apunte a `./dist`, que `not_found_handling` esté en `"404-page"` y que no haya secretos filtrados.
3. **Sonda HTTP post-despliegue:** tras publicar, consulta los *endpoints* críticos y revisa el estado de caché en el borde (`CF-Cache-Status`) y la compresión Brotli.

## Ejemplo de comprobación de cabeceras en TypeScript

El módulo de diagnóstico usa `fetch` nativo sin dependencias pesadas para inspeccionar la respuesta del borde de Cloudflare:

```typescript
export interface EdgeProbeResult {
  url: string;
  status: number;
  cacheStatus: string;
  contentEncoding: string;
  durationMs: number;
}

export async function probeEdgeUrl(url: string): Promise<EdgeProbeResult> {
  const start = performance.now();
  const response = await fetch(url, { method: 'HEAD' });
  const durationMs = Math.round(performance.now() - start);

  return {
    url,
    status: response.status,
    cacheStatus: response.headers.get('cf-cache-status') ?? 'MISS',
    contentEncoding: response.headers.get('content-encoding') ?? 'none',
    durationMs,
  };
}
```

## Ejecución en CI con salida JSON

Para integrarlo en GitHub Actions sin parsear texto con colores ANSI, el comando soporta `--json`:

```bash
saraiba check --dir ./dist --url https://coldstart.saraiba.eu --json
```

De este modo, cualquier error en la configuración de rutas estáticas o en la página `404` detiene el flujo antes de afectar al tráfico real en `saraiba.eu`.
