---
# GENERADO por scripts/sync-vault.mjs desde notes/projects/apps/filesizer.md. No editar: se sobrescribe.
title: "FileSizer"
slug: "filesizer"
summary: "App nativa macOS para encontrar los archivos más grandes de una carpeta o volumen. Escaneo en segundo plano con filtros de tamaño y extensión, historial de ajustes y exportación a CSV o JSON. Interfaz solo en inglés."
status: "en desarrollo"
platform: "macOS"
repoUrl: "https://github.com/polidisio/filesizer"
privacyUrl: "https://saraiba.eu/privacy"
icon: "/images/projects/filesizer/icon.png"
order: 10
---

## Características

- Interfaz SwiftUI con tres columnas: configuración, resultados y detalle
- Escaneo en segundo plano con tamaño mínimo, extensiones y límite de resultados
- Búsqueda instantánea y ordenación por nombre, tamaño o fecha
- Mover a la Papelera, revelar en Finder y vista previa QuickLook
- Historial de ajustes de escaneo para repetir búsquedas
- Exportación a CSV o JSON
- Exclusión automática de carpetas de caché y desarrollo
- Sin red ni analíticas

## Capturas

![FileSizer - captura 1](/images/projects/filesizer/shot-1.png)
![FileSizer - captura 2](/images/projects/filesizer/shot-2.png)
![FileSizer - captura 3](/images/projects/filesizer/shot-3.png)
![FileSizer - captura 4](/images/projects/filesizer/shot-4.png)

## Manual

### Primeros pasos

FileSizer es una app para Mac que recorre una carpeta o un volumen y te enseña los archivos más grandes, para que decidas qué borrar y recuperes espacio. No necesita cuenta, no usa internet y no envía datos a ningún sitio.

#### Requisitos

- Un Mac con macOS 13 (Ventura) o posterior.
- La app funciona dentro del *sandbox* de macOS: solo puede leer y modificar las carpetas que tú eliges.
- La interfaz está solo en inglés (no hay traducción al español). Esta guía usa los textos exactos que verás en pantalla.

> No hay pantalla de ajustes: el menú **FileSizer → Settings** abre una ventana vacía. Todas las opciones están en la barra lateral **Configuration**.

#### Tu primer escaneo

1. Abre FileSizer. Verás la lista vacía con el mensaje *Configure your search and click Scan*.
2. En la barra lateral, bajo **Source**, pulsa la carpeta actual (o el botón **Select Directory** de la barra de herramientas) y elige la carpeta o el volumen que quieres revisar.
3. Ajusta el tamaño mínimo y los demás filtros (ver [Escanear y filtros](#escanear-y-filtros)).
4. Pulsa **Scan** (o **⌘S**).
5. Cuando termine, la lista muestra los archivos ordenados de mayor a menor tamaño.

> Pulsa siempre **Select Directory** antes de la primera vez. La carpeta inicial es tu carpeta personal, pero por el *sandbox* la app no tiene permiso para leerla hasta que la elijas tú en el selector. Si no eliges nada, el escaneo puede terminar sin resultados y sin avisar.

#### Un recorrido por la ventana

La ventana tiene tres columnas:

| Columna | Qué contiene |
|---|---|
| **Configuration** (izquierda) | Origen, filtros, extensiones, límite de resultados y botón **History**. |
| Lista (centro) | La tabla de archivos con las columnas **Name**, **Size** y **Modified**. El título muestra la carpeta (con `~` para tu carpeta personal) y debajo el estado: *Ready to scan*, *Scanning...*, *N files found* o *N of M files*. |
| Detalle (derecha) | Datos del archivo seleccionado y acciones. Sin selección verás *No Selection*. |

En la barra de herramientas: **Select Directory**, **Scan**, **Export** y el cuadro de búsqueda *Search files...*.

#### Atajos de teclado

| Atajo | Acción |
|---|---|
| ⌘S | **Scan** |
| ⌘N | **New Scan** (menú Ver) |
| ⌘. | **Cancel Scan** (solo durante un escaneo) |
| ⌘E | **Export** |
| ⌘F | Enfocar el cuadro de búsqueda |
| Espacio | Vista previa (QuickLook) del archivo seleccionado |
| ⌘⌫ | **Move to Trash** del archivo seleccionado |
| Esc | Cierra la vista previa |

#### Privacidad y permisos

- FileSizer no tiene código de red ni analíticas: nada sale de tu Mac.
- Solo accede a la carpeta que eliges en el selector y a los archivos de dentro. No pide *Acceso total al disco*.
- Al abrir la app por primera vez macOS te pide permiso para enviar notificaciones. Se usan para avisar al terminar un escaneo, al fallar o al mover archivos a la Papelera. Puedes denegarlo sin perder funciones.
- El historial se guarda en local, en la carpeta de datos de la app (ver [Historial](#historial)).

Más datos de privacidad de todas las apps en la [política de privacidad](https://saraiba.eu/privacy).

#### Siguientes pasos

- [Escanear y filtros](#escanear-y-filtros)
- [Resultados y acciones sobre archivos](#resultados-y-acciones)
- [Historial](#historial)
- [Exportar a CSV o JSON](#exportar-a-csv-o-json)
- [Preguntas frecuentes](#preguntas-frecuentes)

### Escanear y filtros

Todas las opciones de escaneo están en la barra lateral **Configuration**. Los cambios se aplican la próxima vez que pulses **Scan**.

#### Opciones de la barra lateral

| Sección | Opción | Valor por defecto | Detalle |
|---|---|---|---|
| **Source** | Carpeta | Tu carpeta personal | Abre el selector de carpetas. Puedes elegir un volumen entero. |
| **Filters** | **Min Size** | 100 MB | Deslizador de 1 a 1000 MB, de 1 en 1. Solo se listan archivos de ese tamaño o más. |
| **Filters** | **Exclude system dirs** | Activado | Salta carpetas de caché y desarrollo (ver abajo). |
| **Extensions** | **Add...** | Vacío | Lista de extensiones a incluir. Vacío = todos los tipos. |
| **Options** | **Result Limit** | 50 | Deslizador de 0 a 500, de 10 en 10. En 0 muestra *None* (sin límite). |

> Los megabytes son decimales: 1 MB = 1.000.000 bytes, igual que el Finder. **Min Size** 100 MB equivale a 100.000.000 bytes.

#### Filtrar por extensión

Escribe una extensión en **Add...** y pulsa Intro (o el botón **+**). Da igual si la escribes con punto, con mayúsculas o con espacios: `.MP4` se guarda como `mp4`. Cada extensión aparece como una etiqueta (por ejemplo `.mp4`); pulsa la **x** de la etiqueta para quitarla. No se repiten extensiones.

Si añades alguna, solo se listan archivos con esas extensiones. Los archivos sin extensión no entran cuando hay filtro.

#### Qué excluye "Exclude system dirs"

Con la opción activada, se ignora todo lo que esté dentro de carpetas con estos nombres:

`.git`, `node_modules`, `__pycache__`, `Caches`, `.cache`, `.npm`, `.pip`, `.cargo`, `vendor`, `.cocoapods`, `.swiftpm`, `Pods`, `.build`, `DerivedData`

y los archivos llamados `.DS_Store`, `.Spotlight-V100`, `.Trashes`, `.fseventsd`, `.TemporaryItems` y `.DocumentRevisions-V100`.

> El nombre se compara con **cada tramo de la ruta completa**, incluidas las carpetas que están por encima de la que elegiste. Si escaneas una carpeta que está dentro de otra llamada `vendor` o `Caches`, no saldrá ningún resultado. Desactiva **Exclude system dirs** en ese caso.

No puedes añadir tus propias carpetas a excluir desde la interfaz.

#### Qué cuenta como archivo

- Solo archivos normales. Las carpetas y los alias/enlaces simbólicos no aparecen.
- Los archivos y carpetas ocultos (los que empiezan por punto) se saltan siempre, aunque desactives **Exclude system dirs**.
- Los paquetes (`.app`, bibliotecas de Fotos, etc.) cuentan como una unidad y no se entra en ellos: sus archivos internos no aparecen.
- El tamaño es el tamaño lógico del archivo, el mismo que muestra el Finder en "Tamaño", no el espacio realmente ocupado en disco.

#### Durante el escaneo

El escaneo corre en segundo plano y la ventana sigue respondiendo. Al empezar, la lista se vacía. Abajo aparece una barra de progreso con el texto **Scanning: <archivo>**.

> La barra solo se actualiza cada 100 archivos que cumplan tus filtros. Si hay menos de 100 coincidencias no verás la barra, solo el estado *Scanning...* bajo el título.

Para cancelar usa **⌘.** o el menú **Cancel Scan**. No hay botón de cancelar en la ventana.

> Al cancelar se descartan los resultados parciales: la lista queda vacía y no se guarda nada en el historial. Es normal que macOS muestre la notificación *Scan Error* con el texto *Scan was cancelled*.

#### Orden y límite

El escaneo recoge todos los archivos que cumplen los filtros, los ordena por tamaño (mayor primero) y se queda con los primeros **Result Limit**. Por eso con límite 50 ves los 50 mayores, no 50 al azar. Después puedes reordenar la lista (ver [Resultados](#resultados-y-acciones)), pero solo entre esos archivos.

#### Errores

- Si la carpeta ya no existe, el escaneo falla con *Directory not found: <ruta>*.
- Si no hay acceso, falla con *Access denied: <ruta>*.

> Estos errores solo se anuncian con una notificación del sistema. La ventana no muestra ningún aviso: si denegaste las notificaciones, el escaneo parecerá no hacer nada.

### Resultados y acciones

Al terminar un escaneo, la columna central muestra una tabla con los archivos encontrados y la columna derecha el detalle del que selecciones.

#### La lista de resultados

| Columna | Contenido |
|---|---|
| **Name** | Icono, nombre del archivo y debajo su ruta completa. |
| **Size** | Tamaño (por ejemplo `1,2 GB`) y una barrita que indica su tamaño relativo respecto al mayor de la lista. |
| **Modified** | Fecha y hora de última modificación. |

Pulsa el encabezado de una columna para ordenar por ella; púlsalo otra vez para invertir el orden. Al terminar el escaneo la lista está ordenada por **Size**, de mayor a menor.

#### Buscar dentro de los resultados

El cuadro *Search files...* de la barra de herramientas (⌘F) filtra al instante por nombre **o** ruta, sin distinguir mayúsculas. El estado bajo el título pasa a *N of M files*. Si nada coincide ves *No files match your filter*.

> La búsqueda solo filtra lo ya escaneado; no vuelve a recorrer el disco. Además, la exportación incluye únicamente lo que ves con el filtro aplicado (ver [Exportar](#exportar-a-csv-o-json)).

#### Panel de detalle

Al seleccionar un archivo, el panel derecho muestra:

- Icono, nombre y extensión en mayúsculas.
- **Metadata**: **Size**, **Modified** y **Path**.
- **Finder Comment**: el comentario del Finder del archivo.
- Botones **Reveal in Finder**, **QuickLook** y **Move to Trash**.

#### Acciones sobre un archivo

Puedes usarlas con clic derecho sobre la fila (menú contextual) o desde el panel de detalle.

| Acción | Qué hace |
|---|---|
| **Reveal in Finder** | Abre el Finder con el archivo seleccionado. |
| **QuickLook** | Abre la vista previa de macOS. También con la barra espaciadora; Esc la cierra. |
| **Move to Trash** | Mueve el archivo a la Papelera (⌘⌫). |

##### Mover a la Papelera

Primero aparece la pregunta **Move to Trash?** con el nombre del archivo; confirma con **Move to Trash** o cancela con **Cancel**. El archivo no se borra definitivamente: puedes recuperarlo desde la Papelera del Finder hasta que la vacíes. Al confirmar, desaparece de la lista y macOS puede mostrar la notificación *Files Removed*.

> Solo se mueve un archivo cada vez; no hay selección múltiple.
>
> Si macOS no deja mover el archivo (permisos, volumen de solo lectura, etc.), la app no muestra ningún error: la fila sigue en la lista. Comprueba en el Finder.
>
> El espacio no se libera hasta que vacíes la Papelera.

##### Comentario del Finder

En **Finder Comment** verás *No comment* hasta que pulses **Edit**: entonces se carga el comentario actual del archivo en un cuadro de texto. Escribe y pulsa **Save**. Si guardas el cuadro vacío, se elimina el comentario.

> Esta función es la menos fiable de la app. Guarda el texto directamente en los metadatos del archivo con una herramienta del sistema (`xattr`) y puede no funcionar dentro del *sandbox*; la app no avisa si falla. Comprueba el resultado en el Finder (Obtener información). Al cambiar de archivo pulsa **Edit** de nuevo para cargar su comentario.

#### Más sobre el resultado

- [Historial](#historial) para repetir un escaneo.
- [Exportar a CSV o JSON](#exportar-a-csv-o-json).

### Historial

FileSizer recuerda los ajustes de tus escaneos para que puedas repetirlos con un clic.

#### Qué se guarda

Cada vez que un escaneo termina con **al menos un archivo**, se añade una entrada al historial. Se guardan **los ajustes** del escaneo (carpeta, tamaño mínimo, extensiones, límite, **Exclude system dirs** y el texto de búsqueda), **no la lista de archivos**. Los escaneos cancelados, con error o sin resultados no se guardan.

Los datos están en una base de datos local (`history.sqlite3`, en la carpeta de datos de la app dentro del *sandbox*). No se sincronizan con iCloud ni con otros Macs.

#### Abrir el historial

Pulsa **History** al final de la barra lateral. Se abre la hoja **Scan History**, con los escaneos más recientes primero. Cada fila muestra la carpeta, la fecha y tres datos: archivos, tamaño total y tamaño mínimo (por ejemplo *50 MB+*).

> Las entradas guardadas muestran siempre *0 files* y *Zero KB* como total, porque el historial no conserva la lista de archivos. Úsalas para reconocer el escaneo por carpeta, fecha y tamaño mínimo (*N MB+*).

Si no hay nada, verás *No scan history*.

#### Repetir un escaneo

Pulsa una fila, o clic derecho → **Use This Profile**. La hoja se cierra y los ajustes se cargan en la barra lateral.

> Cargar un perfil **no lanza el escaneo**: pulsa **Scan** (⌘S) para ejecutarlo. Si tu texto de búsqueda actual es distinto, también se sustituye por el de la entrada.

#### Borrar

- Clic derecho sobre una fila → **Delete** (borra solo esa).
- **Clear All** (arriba a la derecha) vacía todo el historial.

> **Clear All** no pide confirmación y no se puede deshacer. No toca ningún archivo de tu disco, solo el historial.

### Exportar a CSV o JSON

Puedes guardar la lista de resultados en un archivo para abrirla en Numbers/Excel (CSV) o procesarla con scripts (JSON).

#### Cómo exportar

1. Haz un escaneo (el botón **Export** está desactivado si la lista está vacía).
2. Pulsa **Export** en la barra de herramientas (o **⌘E**). Se abre la hoja **Export Results**.
3. Elige **Export as CSV** o **Export as JSON**.
4. Si sale bien, aparece el mensaje *CSV exported successfully!* (o *JSON exported successfully!*) y el nombre del archivo junto a *Saved to:*. El Finder se abre con el archivo seleccionado.
5. Pulsa **Close**.

#### Dónde se guarda

En tu carpeta **Descargas**, con el nombre `bigfiles_export_<número>.csv` o `.json`, donde el número es la hora en segundos Unix (así nunca se sobrescribe un export anterior). No hay diálogo para elegir otro nombre o carpeta.

> Se exporta lo que ves en ese momento: si tienes texto en el cuadro de búsqueda, solo salen los archivos filtrados. Con el filtro vacío salen todos los resultados del escaneo, en el orden actual de la tabla.

> Si la exportación falla, la app no muestra ningún error: simplemente no aparece el mensaje de éxito. Dado que FileSizer solo tiene permiso sobre las carpetas que eliges, es posible que la escritura en Descargas esté bloqueada en algunas instalaciones. Ver [Preguntas frecuentes](#preguntas-frecuentes).

#### Formato CSV

Una cabecera y una fila por archivo, con codificación UTF-8:

| Columna | Contenido |
|---|---|
| `Name` | Nombre del archivo, entre comillas. |
| `Path` | Ruta completa, entre comillas. |
| `Size` | Tamaño en bytes (número). |
| `Modified` | Fecha y hora en formato corto del sistema, entre comillas. |
| `Extension` | Extensión en minúsculas, sin punto, entre comillas. |

> Las comillas dentro de un nombre no se escapan. Un archivo con `"` en el nombre puede desordenar las columnas.

#### Formato JSON

Una lista (con sangrado legible) de objetos, uno por archivo:

| Campo | Contenido |
|---|---|
| `id` | Identificador interno (cambia en cada escaneo). |
| `path` | Ruta completa. |
| `name` | Nombre del archivo. |
| `size` | Tamaño en bytes. |
| `modifiedDate` | Fecha de modificación como número: segundos desde el 1 de enero de 2001 (UTC). |
| `extension_` | Extensión en minúsculas, sin punto. |

El campo `finderComment` no aparece, porque el escaneo no lee comentarios.

### Preguntas frecuentes

#### El escaneo termina y no sale ningún archivo

Prueba por orden:

- Elige la carpeta con **Select Directory**: sin ese permiso, el *sandbox* impide leerla.
- Baja **Min Size** (el valor por defecto es 100 MB) o quita extensiones.
- Si escaneas dentro de una carpeta llamada `Caches`, `vendor`, `.git`, etc., desactiva **Exclude system dirs** (ver [Escanear y filtros](#escanear-y-filtros)).
- Recuerda que los archivos ocultos y el interior de paquetes (`.app`, bibliotecas) no se listan.

#### ¿Puedo escanear todo el disco?

Sí: elige el volumen con el selector. Los volúmenes grandes tardan más. FileSizer no pide *Acceso total al disco*, así que las zonas protegidas por macOS (por ejemplo partes de `~/Library`) pueden quedar fuera sin avisar.

#### ¿Puedo mover o borrar varios archivos a la vez?

No. **Move to Trash** actúa sobre un archivo cada vez y siempre pide confirmación. Los archivos van a la Papelera, no se borran definitivamente.

#### He movido un archivo a la Papelera y sigue en la lista

La app no muestra errores al mover. Comprueba en el Finder si el archivo realmente se movió (permisos, disco de solo lectura).

#### No encuentro el archivo exportado

Se guarda en **Descargas** como `bigfiles_export_<número>.csv/json` y el Finder debería abrirse con él seleccionado. Si no aparece el mensaje de éxito, la exportación falló sin aviso. Prueba a escanear de nuevo y exportar otra vez; si persiste, es una limitación conocida de esta versión.

#### El historial dice "0 files" en todo

Es así en la versión actual: el historial guarda los ajustes del escaneo, no la lista de archivos. Mira [Historial](#historial).

#### No veo avisos de error ni de escaneo terminado

FileSizer los envía como notificaciones del sistema. Actívalas en Ajustes del Sistema → Notificaciones → FileSizer.

#### ¿Se puede cambiar el idioma?

No. La interfaz está en inglés.

#### ¿Se puede ordenar por otra cosa que no sea el tamaño al escanear?

El escaneo siempre recoge los archivos más grandes. Después puedes ordenar la tabla por **Name**, **Size** o **Modified**, pero solo entre los archivos encontrados (limitados por **Result Limit**).

#### ¿Qué diferencia hay con "bigfiles"?

`bigfiles` es una herramienta de terminal en Python del mismo autor. FileSizer es la app nativa de Mac con interfaz gráfica y es independiente de ella.

#### ¿Se envían mis datos a algún sitio?

No. Ver [Primeros pasos](#primeros-pasos) y la [política de privacidad](https://saraiba.eu/privacy).
