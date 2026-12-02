---
# GENERADO por scripts/sync-vault.mjs desde notes/projects/apps/markdown-notes.md. No editar: se sobrescribe.
title: "Markdown Notes"
slug: "markdown-notes"
summary: "Bloc de notas Markdown con editor con resaltado de sintaxis, vista dividida con previsualización, carpetas, etiquetas y sincronización con iCloud. Exporta a PDF, HTML, Markdown y texto."
status: "activo"
platform: "iOS"
appStoreUrl: "https://apps.apple.com/app/id6760455955"
privacyUrl: "https://saraiba.eu/privacy"
icon: "/images/projects/markdown-notes/icon.png"
order: 6
---

## Características

- Editor Markdown con syntax highlighting
- Vista dividida con previsualización
- Carpetas, etiquetas y búsqueda
- Exportación a PDF, HTML, Markdown y texto
- Importar archivos .md y .txt
- Tema claro/oscuro y 8 colores de acento
- Sincronización con iCloud
- iPhone y iPad

## Manual

### Primeros pasos

Markdown Notes es un bloc de notas para iOS donde escribes en Markdown y ves el resultado formateado. No hay cuentas ni registro: abres la app y empiezas a escribir.

#### Requisitos

- iPhone o iPad con iOS/iPadOS 17.0 o posterior.
- La app está en español e inglés. Usa el español si tu dispositivo está en español y el inglés en cualquier otro caso.
- iCloud es opcional. Sin iCloud la app funciona igual y tus notas se quedan en el dispositivo. Más detalles en [Datos y sincronización](#datos-y-sincronización).

> Algunos textos de la interfaz (por ejemplo el encabezado **Notas**, el buscador, **Eliminar** o **Cancelar**) aparecen siempre en español, aunque el dispositivo esté en inglés. Es una limitación de la versión actual.

#### Primer arranque

No hay pantalla de bienvenida, ni notas de ejemplo, ni petición de permisos. Verás la lista vacía y, a la derecha (o al entrar en una nota en iPhone), el mensaje **Selecciona una nota**.

1. Pulsa el botón **Nueva nota** (icono de lápiz sobre un cuadrado) en la barra superior de la lista.
2. Se crea una nota llamada *Nueva nota* con el contenido `# Nueva nota` y se abre en el editor.
3. Cambia el título en el campo **Título** y escribe el texto debajo.

No hay botón de guardar: la nota se guarda sola cada vez que escribes.

#### Recorrido por la app

La app tiene dos zonas. En iPhone se muestran una tras otra (entras en una nota y vuelves con la flecha atrás); en iPad se ven a la vez.

| Zona | Qué contiene |
|---|---|
| **Lista** (barra lateral) | **Todas las notas**, **Carpetas**, la lista de notas, el buscador y el menú de importar/exportar. |
| **Editor** | Título, modos de edición, etiquetas, barra de formato, texto y contador. |

Para ver cómo se usa cada parte:

- Escribir y previsualizar: [El editor](#el-editor).
- Qué sintaxis entiende: [Sintaxis Markdown](#sintaxis-markdown).
- Ordenar y encontrar notas: [Carpetas, etiquetas y búsqueda](#carpetas-etiquetas-y-búsqueda).
- Sacar o meter notas: [Importar y exportar](#importar-y-exportar).
- Tema y color: [Ajustes](#ajustes).

#### Qué no incluye

Para que no la busques: la app **no** tiene modo enfoque, plantillas, papelera, notas ancladas ni atajos de teclado. Tampoco hay ninguna pantalla de compra o suscripción dentro de la app.

#### Privacidad

La app no tiene analítica ni publicidad y no envía tus notas a ningún servidor propio. La única copia fuera del dispositivo es la de tu iCloud, si lo tienes activado. Consulta la [política de privacidad](https://saraiba.eu/privacy).

### El editor

Toca una nota de la lista para abrirla. Arriba tienes el título, el selector de modo y dos botones; debajo, las etiquetas, la barra de formato y el texto.

#### Cabecera

| Elemento | Qué hace |
|---|---|
| Campo **Título** | Nombre de la nota. Es independiente de los encabezados `#` del texto. |
| Selector **Editar / Texto editable / Dividir** | Cambia el modo de edición (ver abajo). |
| Botón ⋯ | Abre un menú con **Etiquetas** y **Exportar**. |
| Botón de engranaje | Abre los [Ajustes](#ajustes). |

#### Modos de edición

| Modo | Qué ves |
|---|---|
| **Editar** | Solo el texto en Markdown, con colores. Incluye barra de formato y contador. |
| **Texto editable** | Solo la vista formateada, y **puedes escribir directamente en ella**. |
| **Dividir** | Texto Markdown a la izquierda y vista formateada a la derecha. Incluye la barra de formato. |

##### Editar

El texto se muestra en tipografía monoespaciada y con resaltado de sintaxis: encabezados en azul, negrita en naranja, cursiva en morado, código en verde, enlaces en turquesa, listas y citas en gris. El resaltado es solo visual y no cambia tu texto.

Al pie se muestra el número de **palabras**, de **caracteres** y la fecha de la última modificación. Las palabras se cuentan separando por espacios, así que los saltos de línea sin espacio pueden hacer que el total salga más bajo de lo real.

##### Texto editable

Muestra la nota ya formateada y la deja editable. Cuando dejas de escribir (medio segundo), la app convierte lo que ves de vuelta a Markdown y lo guarda.

> Esa conversión es aproximada. Las listas numeradas pasan a listas con guiones, y las tablas, el tachado u otros elementos pueden perder su formato o quedar como texto plano. Si tu nota usa sintaxis avanzada, edita en el modo **Editar** o **Dividir** y usa **Texto editable** solo para retoques de texto. Al pegar, siempre se pega como texto sin formato.

##### Dividir

Es el modo más cómodo para escribir y comprobar el resultado. La vista de la derecha también es editable, con la misma conversión aproximada de arriba. En un iPhone en vertical cada mitad queda muy estrecha; girar el dispositivo ayuda.

#### Barra de formato

Aparece en los modos **Editar** y **Dividir**. Desliza hacia los lados para verla entera.

| Botón | Inserta |
|---|---|
| **B** | `**texto**` alrededor de la selección. |
| *I* | `*texto*` alrededor de la selección. |
| **H** | `# ` al inicio de la línea actual. |
| Lista | Una nueva línea con `- `. |
| `< >` | Código en línea con acentos graves. |
| Llaves `{}` | Un bloque de código con tres acentos graves. |
| Enlace | `[selección](url)`. |
| Foto | `![selección](url)`. |
| Cita | Una nueva línea con `> `. |
| `?` | Abre **Ayuda Markdown**, una chuleta de sintaxis. |

Si tienes texto seleccionado, los botones lo envuelven; si no, insertan la marca vacía en la posición del cursor. Después sustituye `url` por la dirección real.

> El botón **H** no alterna entre niveles: siempre añade `# `. Pulsarlo varias veces repite el prefijo. Para `##` o `###` escribe los símbolos a mano.

#### Vista previa rápida desde la lista

En cada fila de la lista hay un icono de ojo. Abre la nota formateada en una hoja con el botón **Cerrar**. Sirve para leer sin entrar en el editor. Los cambios que hagas ahí no se guardan.

#### Guardado

La nota se guarda en cada cambio de título o de texto, y se actualiza su fecha de modificación. Por eso la lista siempre muestra primero la nota que has tocado más recientemente.

> Los enlaces de la vista previa se abren dentro de la propia vista, sin botón para volver. Si tocas uno por error, cierra y reabre la nota.

### Sintaxis Markdown

Esta página es una chuleta de lo que puedes escribir. La app genera la vista previa y las exportaciones HTML/PDF con un motor Markdown básico (Ink), así que no todo el Markdown "extendido" de otras apps funciona. Dentro de la app tienes la misma chuleta resumida: botón `?` de la barra de formato, **Ayuda Markdown**.

#### Texto y encabezados

| Escribes | Resultado |
|---|---|
| `# Título` | Título grande (nivel 1). |
| `## Título` | Título mediano (nivel 2). |
| `### Título` | Título pequeño (nivel 3). |
| `**texto**` | **Negrita**. |
| `*texto*` | *Cursiva*. |
| `[texto](url)` | Enlace. |
| `![alt](url)` | Imagen (por dirección web). |
| `> cita` | Cita. |
| `---` | Línea horizontal. |

Los niveles 4 a 6 (`####` a `######`) también se reconocen en el texto, pero el resaltado de colores y la vista previa están pensados para los tres primeros.

#### Listas

| Escribes | Resultado |
|---|---|
| `- elemento` | Lista sin orden (también vale `*` o `+`). |
| `1. elemento` | Lista ordenada. |

#### Código

| Escribes | Resultado |
|---|---|
| `` `código` `` | Código en línea. |
| Tres acentos graves, el código y otros tres | Bloque de código. |

El bloque de código se muestra en tipografía monoespaciada con fondo gris. **No hay coloreado por lenguaje** en la vista previa ni en las exportaciones.

#### Tablas

Puedes usar tablas con barras verticales. La vista previa las dibuja con bordes.

```
| Columna A | Columna B |
|---|---|
| 1 | 2 |
```

#### Lo que no se formatea

> **Ayuda Markdown** muestra `~~tachado~~` y `- [ ] tarea` como ejemplos, pero el motor de la app no los convierte en formato propio: en la vista previa pueden aparecer tal cual, como texto con los símbolos. Compruébalo con tu propia nota antes de depender de ello.

- No hay ecuaciones, diagramas ni notas al pie.
- Las imágenes se cargan desde una dirección web (`https://...`). No puedes insertar fotos de tu carrete dentro de la nota.
- Si pegas HTML, se conserva en la vista previa.

#### Consejos

- Deja una línea en blanco entre párrafos, y antes y después de listas, tablas y bloques de código.
- Los colores del editor te avisan: si un `**negrita**` no sale naranja, probablemente falta cerrar el par de asteriscos.
- Pega siempre texto sin formato; la app descarta el formato enriquecido al pegar en **Texto editable**.

### Carpetas, etiquetas y búsqueda

#### La lista de notas

La barra lateral tiene tres bloques:

1. **Todas las notas**, con el número total de notas.
2. **Carpetas**, con el número de notas de cada una y el botón **Nueva carpeta**.
3. La lista de notas (encabezado **Notas**), ordenada por última modificación, la más reciente arriba.

Cada nota muestra su título (o **Sin título** si está vacío), la carpeta en una etiqueta de color y los primeros 30 caracteres del texto.

#### Carpetas

Las carpetas agrupan notas. Son de un solo nivel: no se pueden anidar, y una nota solo puede estar en una carpeta.

| Acción | Cómo |
|---|---|
| Crear | **Nueva carpeta** → escribe el **Nombre de la carpeta** → **Crear**. |
| Ver sus notas | Toca la carpeta. Toca **Todas las notas** para quitar el filtro. |
| Renombrar | Mantén pulsada la carpeta → **Renombrar** → **Guardar**. |
| Eliminar | Mantén pulsada la carpeta → **Eliminar**, y confirma. |
| Mover una nota | Mantén pulsada la nota → **Mover a carpeta** → elige carpeta o **Sin carpeta**. |

Si creas una nota o importas un archivo mientras tienes una carpeta seleccionada, la nota entra en esa carpeta.

Las carpetas se ordenan alfabéticamente. No se admiten nombres vacíos.

> Al eliminar una carpeta **no se borran sus notas**: pasan a **Sin carpeta**, como dice el aviso de confirmación. Siguen apareciendo en **Todas las notas**.

#### Eliminar notas

Desliza una nota hacia la izquierda, o mantenla pulsada y elige **Eliminar**.

> No hay papelera ni confirmación: la nota se borra al instante. Si usas iCloud, el borrado también se propaga a tus otros dispositivos. Antes de borrar algo importante, [expórtalo](#importar-y-exportar).

#### Etiquetas

Las etiquetas son palabras que añades a una nota. Aparecen como cápsulas bajo la cabecera del editor.

1. Abre la nota y pulsa ⋯ → **Etiquetas**.
2. En **Añadir etiqueta**, escribe en **Nueva etiqueta** y pulsa el botón más.
3. O toca una de las **Sugerencias**: trabajo, personal, ideas, proyecto, notas, importante. Las que ya tiene la nota no se repiten.
4. Pulsa **Hecho**.

Para quitar una etiqueta, toca la x de su cápsula en el editor, o la papelera en la hoja **Etiquetas**.

Las etiquetas se guardan siempre en minúsculas. Puedes escribir las tuyas, no solo las sugeridas.

> Hoy las etiquetas solo sirven para clasificar visualmente cada nota. **No hay filtro por etiqueta** y el buscador **no las busca**. Si quieres poder encontrar una nota por una palabra, escríbela también en el título o el texto.

#### Buscar

Escribe en el campo de búsqueda de la barra lateral (**Buscar notas**). Se buscan notas cuyo **título o texto** contengan lo escrito, sin distinguir mayúsculas de minúsculas.

- Si tienes una carpeta seleccionada, se busca **solo dentro de esa carpeta**. Toca **Todas las notas** para buscar en todo.
- Se filtra mientras escribes. Para volver a la lista completa, borra el texto.
- Es una búsqueda de texto literal: no tolera erratas ni busca por significado.

### Importar y exportar

#### Importar una nota

1. En la barra lateral, pulsa ⋯ → **Importar nota**.
2. Elige un archivo en el selector de archivos.
3. La nota se crea y se abre en el editor. Si tenías una carpeta seleccionada, entra en ella.

Solo se puede importar **un archivo cada vez**, y solo de tipo `.md`, `.markdown` o `.txt`. El título se decide así:

| Archivo | Título | Texto |
|---|---|---|
| `.md` / `.markdown` | Si la primera línea empieza por `# `, ese texto es el título y se quita del cuerpo. Si no, el título es *Sin título*. | El resto del archivo. |
| `.txt` | La primera línea no vacía. | Las líneas siguientes. |

> Si el archivo no se puede leer como texto UTF-8 o tiene otra extensión, **no ocurre nada y no se muestra ningún error**. Si importar desde Archivos o iCloud Drive no hace nada, copia primero el archivo a **En mi iPhone** e inténtalo de nuevo.

#### Exportar una nota

1. Abre la nota y pulsa ⋯ → **Exportar**.
2. En **Formato de exportación**, elige un formato (por defecto **PDF**).
3. Pulsa **Exportar**. Se abre la hoja de compartir de iOS para guardarlo en Archivos, enviarlo por AirDrop, correo, etc.

El archivo se llama como la nota, con los espacios cambiados por guiones bajos.

| Formato | Qué genera | Estado |
|---|---|---|
| **PDF** | Página con el título y la nota formateada. | Funciona. Ver aviso abajo. |
| **HTML** | Página web autocontenida con estilos básicos. | Funciona. |
| **DOCX** | Un archivo `.docx`. | **No funciona de verdad**: ver aviso abajo. |
| **Markdown** | Archivo `.md` con el título como `# Título` seguido del texto. | Funciona. |
| **Texto** | Archivo `.txt` con el título subrayado con `=` y la nota sin formato. | Funciona. |
| **Markdown + HTML** | Un `.zip` con el `.md` y el `.html`. | Poco fiable: ver aviso abajo. |
| **Markdown + Texto** | Un `.zip` con el `.md` y el `.txt`. | Poco fiable: ver aviso abajo. |

> **DOCX:** la versión actual no convierte tu nota. Genera un archivo mínimo con el texto fijo "Convertido desde Markdown" que Word y otras apps no abren como documento válido. No lo uses; exporta a **PDF** o **HTML**.

> **ZIP:** los formatos **Markdown + HTML** y **Markdown + Texto** generan un `.zip` construido a mano que puede salir dañado y no abrirse. Si no se abre, exporta cada formato por separado.

> **PDF:** el PDF puede incluir una primera página en blanco, y el texto se pinta con el estilo básico de la app (sin color de código). Revisa el resultado antes de enviarlo.

El HTML exportado declara el idioma como español (`lang="es"`) sea cual sea el idioma de tu nota.

#### Exportar todas las notas

En ⋯ → **Exportar todas** hay una hoja con el selector de formato y el botón **Exportar todas las notas**.

> **No funciona todavía.** El botón recorre las notas y cierra la hoja, pero **no genera ni comparte ningún archivo**, y el formato elegido se ignora. Para hacer una copia de seguridad, usa por ahora la exportación nota a nota o confía en [iCloud](#datos-y-sincronización).

#### Consejo de copia de seguridad

No hay una función de copia de seguridad dentro de la app. Tus notas viven en la base de datos de la app y, si lo tienes, en tu iCloud. Para guardar una nota importante fuera de la app, exporta a **Markdown**: es el formato más fiable y se puede volver a importar con **Importar nota**.

### Datos y sincronización

#### Dónde se guardan tus notas

Tus notas y carpetas se guardan en una base de datos local en el dispositivo (Core Data). Cada nota guarda título, texto, etiquetas, carpeta y fechas de creación y modificación. La app no necesita conexión para nada.

Tu elección de tema y de color de acento se guarda aparte, solo en ese dispositivo.

#### Sincronización con iCloud

La app guarda sus datos con un contenedor de iCloud (CloudKit) de tu cuenta, de modo que tus notas se copian y llegan a tus otros dispositivos.

> **No hay un interruptor de iCloud dentro de la app.** La sincronización no se activa ni se desactiva desde Markdown Notes: depende de que el dispositivo tenga una cuenta de iCloud iniciada. Si prefieres no usar iCloud con esta app, hazlo en los ajustes de iOS (tu nombre → **iCloud**), donde puedes desactivarla para la app. La app no avisa cuando la sincronización falla ni muestra su estado.

Qué se sincroniza y qué no:

| Se sincroniza | No se sincroniza |
|---|---|
| Notas (título, texto, etiquetas, fecha). | Tema (Sistema/Claro/Oscuro). |
| Carpetas y a qué carpeta pertenece cada nota. | Color de acento. |
| Borrados. | |

Para sincronizar entre dispositivos:

1. Inicia sesión con la **misma cuenta de iCloud** en los dos dispositivos.
2. Comprueba en los ajustes de iOS que iCloud está activado para Markdown Notes.
3. Espera un poco: los cambios no son instantáneos y necesitan conexión. Sin red, los cambios esperan y se envían al volver.

Si editas la misma nota en dos dispositivos a la vez, se conserva el cambio más reciente de cada campo, sin aviso ni ventana de conflicto.

#### Privacidad

La app no incluye analítica ni publicidad. Tus notas no se envían a servidores del desarrollador; con iCloud, viajan a tu cuenta de Apple. Consulta la [política de privacidad](https://saraiba.eu/privacy).

#### Cambiar de dispositivo

Con iCloud en ambos dispositivos, tus notas aparecen solas. Sin iCloud, no hay copia de seguridad ni restauración integradas: exporta tus notas a **Markdown** una a una ([Importar y exportar](#importar-y-exportar)) y vuelve a importarlas en el otro dispositivo.

> Si desinstalas la app sin iCloud, pierdes las notas. Con iCloud, vuelven al reinstalar e iniciar sesión.

### Ajustes

Abre los **Ajustes** con el botón de engranaje de la cabecera del editor. Necesitas tener una nota abierta para llegar a él. Se cierran con **Hecho**.

#### Tema

En **Tema** elige cómo se ve la app:

| Opción | Efecto |
|---|---|
| **Sistema** | Sigue el modo claro u oscuro de tu iPhone o iPad. |
| **Claro** | Siempre claro. |
| **Oscuro** | Siempre oscuro. |

La opción activa lleva una marca. El cambio es inmediato.

#### Color de acento

En **Color de acento** hay ocho círculos: azul, púrpura, rosa, naranja, verde, rojo, cian y amarillo. Toca uno para usarlo. Es el color de botones, iconos activos y de las etiquetas de carpeta. Por defecto es azul.

#### Tema de código

La sección **Tema de código** muestra *GitHub* con el texto "Los bloques de código se resaltarán con este tema". Hoy es solo informativo: **no hay selector** y los bloques de código usan un estilo gris fijo en la vista previa, claro u oscuro según el modo del dispositivo.

#### Versión

Muestra el número de versión. Puede no coincidir con el de la App Store.

#### Idioma

No hay ajuste de idioma: la app usa español si el dispositivo está en español y, si no, inglés. Cámbialo en los ajustes de iOS.

#### Lo que no se puede ajustar

Tamaño de letra, tipografía, orden de la lista, inicio automático en un modo concreto o activar/desactivar iCloud: no hay opciones para ello en la app. Para iCloud, ver [Datos y sincronización](#datos-y-sincronización).

### Preguntas frecuentes

#### No encuentro los ajustes

Están en el engranaje de la cabecera del editor, así que abre antes una nota. Ver [Ajustes](#ajustes).

#### Exporté a DOCX y no se abre

Es una limitación actual: la exportación DOCX no genera un documento válido. Usa **PDF**, **HTML** o **Markdown**. Ver [Importar y exportar](#importar-y-exportar).

#### "Exportar todas las notas" no hace nada

Es cierto: ahora mismo cierra la hoja sin generar archivo. Exporta nota a nota.

#### El ZIP de Markdown + HTML/Texto no se abre

Esos ZIP se generan de forma básica y pueden salir dañados. Exporta **Markdown** y **HTML** (o **Texto**) por separado.

#### Importé un archivo y no apareció la nota

Solo se aceptan archivos `.md`, `.markdown` y `.txt`, de uno en uno y en UTF-8. Cualquier otro caso falla sin mensaje. Prueba a copiar el archivo a **En mi iPhone** y volver a importarlo.

#### Borré una nota sin querer

No hay papelera ni deshacer. Si usas iCloud, el borrado ya se habrá propagado. Cuando una nota importante lo requiera, haz antes una exportación a **Markdown**.

#### No puedo buscar por etiqueta

El buscador solo mira título y texto, y no hay filtro por etiquetas. Ver [Carpetas, etiquetas y búsqueda](#carpetas-etiquetas-y-búsqueda).

#### La búsqueda no encuentra una nota que sé que existe

Si tienes una carpeta seleccionada, la búsqueda solo mira dentro de ella. Toca **Todas las notas** y repite.

#### Escribí en "Texto editable" y mi tabla o lista cambió

La vista formateada se convierte de nuevo a Markdown de forma aproximada. Edita en **Editar** o **Dividir** cuando uses tablas, listas numeradas o sintaxis avanzada. Ver [El editor](#el-editor).

#### Las casillas `- [ ]` o el `~~tachado~~` no se ven con formato

El motor de Markdown de la app no los convierte en formato propio. Ver [Sintaxis Markdown](#sintaxis-markdown).

#### No se sincroniza con mi otro dispositivo

Comprueba que ambos usan la misma cuenta de iCloud, que iCloud está activado para Markdown Notes en los ajustes de iOS y que hay conexión. La app no muestra el estado de sincronización. Ver [Datos y sincronización](#datos-y-sincronización).

#### Mi tema u color de acento no se copió al otro dispositivo

Es normal: esos ajustes se guardan en cada dispositivo.

#### Veo algunos textos en español aunque mi iPhone está en inglés

Hay textos fijos en español (por ejemplo **Notas**, **Buscar notas**, **Eliminar**, **Cancelar**, **Cerrar**). Es una limitación de la versión actual.

#### ¿Tiene modo enfoque, plantillas o atajos de teclado?

No. Tampoco hay papelera, notas ancladas ni búsqueda por etiquetas.

#### ¿Funciona en iPad y en Mac?

Funciona en iPhone y iPad (iOS/iPadOS 17.0 o posterior). La app está preparada para ejecutarse en Mac con chip Apple como app de iPad, pero no es una app nativa de Mac.

#### ¿Qué datos recoge la app?

La app no tiene analítica ni publicidad. Tus notas solo salen del dispositivo hacia tu iCloud, si lo tienes. Ver la [política de privacidad](https://saraiba.eu/privacy).
