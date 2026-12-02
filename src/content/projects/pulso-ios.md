---
title: "Pulso"
slug: "pulso-ios"
summary: "Aplicación nativa para iOS y macOS enfocada en seguimiento de hábitos técnicos y métricas personales con almacenamiento local-first y sincronización privada vía CloudKit."
status: "activo"
platform: "iOS / macOS"
repoUrl: "https://github.com/saraiba/pulso"
appStoreUrl: "https://apps.apple.com/app/pulso-example"
cover: "/images/projects/pulso-ios.svg"
order: 1
---

Pulso nace como una herramienta minimalista para registrar sesiones de enfoque, hábitos diarios y tiempos de compilación sin depender de servidores externos.

### Objetivos técnicos

- **Latencia cero:** Todas las lecturas y escrituras ocurren en SQLite local mediante SwiftData.
- **Privacidad por defecto:** Sin analíticas de terceros ni cuentas obligatorias; sincronización opcional entre dispositivos Apple mediante CloudKit privado.
- **Widgets nativos:** Extensiones con WidgetKit y AppIntents para registrar entradas directamente desde la pantalla de inicio o el escritorio de macOS.
