---
title: "saraiba-cli"
slug: "saraiba-cli"
summary: "Herramienta de línea de comandos para automatizar comprobaciones DNS, despliegues estáticos y diagnósticos de latencia en la infraestructura de saraiba.eu."
status: "en desarrollo"
platform: "CLI / macOS"
repoUrl: "https://github.com/saraiba/saraiba-cli"
cover: "/images/projects/saraiba-cli.svg"
order: 2
---

`saraiba-cli` centraliza tareas repetitivas de mantenimiento para los servicios desplegados bajo `saraiba.eu` y sus subdominios en Cloudflare.

### Capacidades principales

- **Diagnóstico de bordes:** Comprueba cabeceras de caché (`CF-Cache-Status`), tiempos TLS y propagación DNS desde terminal.
- **Validación previa al despliegue:** Verifica enlaces rotos, tamaño de artefactos y configuración de `wrangler.jsonc` antes de subir a producción.
- **Salida estructurada:** Compatible con texto legible para humanos y `--json` para integrarse en flujos de GitHub Actions.
