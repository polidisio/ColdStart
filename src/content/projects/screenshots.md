---
title: "ScreenShots"
slug: "screenshots"
summary: "App de barra de menús para macOS que ordena tus capturas: las renombra con IA en el propio Mac y las mueve a la carpeta que toca según tus reglas."
status: "en desarrollo"
platform: "macOS"
privacyUrl: "https://saraiba.eu/privacy"
icon: "/images/projects/screenshots/icon.svg"
order: 17
---

App de barra de menús para macOS que ordena tus capturas: las renombra con IA en el propio Mac y las mueve a la carpeta que toca según tus reglas.

> Estado: en revisión en la Mac App Store. Cuando esté aprobada, esta ficha enlazará a su página de descarga.

## Características

- Sigues capturando como siempre, con ⇧⌘4, ⇧⌘5 y ⇧⌘6. No hay que aprender atajos nuevos.
- Cada captura se renombra con un nombre descriptivo generado con IA **en el propio Mac**, a partir del texto que contiene.
- Reglas para decidir la carpeta de destino de cada captura, con un destino por defecto para las que no encajen en ninguna.
- Organización opcional por meses dentro de la carpeta de destino.
- Nunca borra capturas: solo las mueve. Si algo falla, el archivo se queda donde estaba.
- Si ya existe un archivo con el mismo nombre, añade un sufijo (`-2`, `-3`…): jamás sobrescribe.
- Sin red, sin cuentas y sin analítica: el OCR y la IA se ejecutan en local.
- Puede abrirse sola al iniciar sesión.

## Manual

### Primeros pasos

ScreenShots vive en la barra de menús de macOS. No tiene ventana principal ni icono en el Dock: desde su icono accedes a los ajustes, donde defines las carpetas de destino y las reglas.

#### Requisitos

| Requisito | Detalle |
|---|---|
| Sistema | macOS 26 o superior |
| Distribución | Mac App Store (en revisión) |

#### Cómo funciona

1. Haces una captura con los atajos de siempre: ⇧⌘4, ⇧⌘5 o ⇧⌘6.
2. ScreenShots la recoge en su carpeta de entrada.
3. Lee el texto de la imagen (OCR) y genera un nombre descriptivo con el modelo de IA local de macOS.
4. Aplica tus reglas para decidir la carpeta de destino; si ninguna encaja, va al destino por defecto.
5. Mueve la captura ya renombrada a su carpeta, con subcarpeta por mes si así lo configuras.

El resultado: el Escritorio deja de acumular archivos llamados `Captura de pantalla 2026-12-18 a las 17.15.22.png` y cada captura acaba en su sitio, con un nombre que dice qué es.

### Reglas y destinos

En los ajustes defines tus carpetas de destino y las reglas que deciden qué captura va a cada una. Lo que no encaje en ninguna regla va al destino por defecto, así que ninguna captura se queda sin clasificar.

### Nombres generados con IA

El nombre se genera en el Mac, sin enviar la imagen a ningún servidor: primero se extrae el texto de la captura con OCR y después el modelo local de macOS propone un nombre corto y descriptivo. Los nombres resultantes usan solo caracteres ASCII y guiones, para que sean seguros en cualquier sistema de archivos y fáciles de buscar.

### Datos y privacidad

ScreenShots no usa conexión a internet, no tiene cuentas y no incluye analítica. Tus capturas no salen de tu Mac: el OCR y la IA son locales, y lo único que guarda la app son tus ajustes. Consulta la [política de privacidad](https://saraiba.eu/privacy).

### Seguridad de tus archivos

- La app **nunca borra** capturas. Solo las mueve de carpeta.
- Ante cualquier error, el archivo queda en la carpeta de entrada, sin tocar.
- Los nombres duplicados reciben un sufijo numérico; nunca se sobrescribe un archivo existente.
- Al activarse, la app cambia la carpeta donde macOS guarda las capturas; guarda el valor original y puede restaurarlo cuando la desactivas.
