---
# GENERADO por scripts/sync-vault.mjs desde notes/projects/apps/exiftool-cli.md. No editar: se sobrescribe.
title: "exiftool-cli"
slug: "exiftool-cli"
summary: "Herramienta de línea de comandos para ver, exportar (JSON o CSV) y eliminar metadatos EXIF de fotos JPEG y TIFF. Los PNG se aceptan para eliminar, pero no se leen. Todo en local."
status: "activo"
platform: "CLI"
repoUrl: "https://github.com/polidisio/exiftool-cli"
privacyUrl: "https://saraiba.eu/privacy"
order: 14
---

## Características

- Menú interactivo (exiftool-cli interactive)
- Ver metadatos EXIF en tabla (cámara, fecha, GPS, exposición)
- Exportar a JSON o CSV
- Crear copias sin EXIF, con opción de conservar el GPS
- Procesamiento por lotes de carpetas
- Subcarpetas con --recursive

## Manual

### Primeros pasos

exiftool-cli es una herramienta de línea de comandos para **ver, exportar y eliminar los metadatos EXIF** de tus fotos (cámara, fecha, GPS, exposición). Todo se hace en local, sobre archivos de tu disco.

#### Requisitos

- macOS o Linux (son las plataformas declaradas en el proyecto).
- Python 3.9 o posterior.
- Las dependencias de Python (Pillow, piexif, click y colorama) se instalan solas. **No necesitas** el programa `exiftool` de Perl: esta herramienta no lo usa.
- Formatos admitidos: JPEG (`.jpg`, `.jpeg`), PNG (`.png`) y TIFF (`.tif`, `.tiff`). Las extensiones se comprueban sin distinguir mayúsculas.

#### Instalación

##### Con Homebrew (macOS)

```bash
brew install polidisio/tap/exiftool-cli
```

##### Con pip

```bash
pip install exiftool-cli
```

##### Desde el código fuente

```bash
git clone https://github.com/polidisio/exiftool-cli.git
cd exiftool-cli
pip install -e .
```

Comprueba que funciona:

```bash
exiftool-cli --version
exiftool-cli --help
```

#### Tu primer uso

Ver los metadatos de una foto:

```bash
exiftool-cli extract foto.jpg
```

Guardarlos en un archivo:

```bash
exiftool-cli export foto.jpg -o foto.json
```

Crear una copia sin metadatos (el original no se toca):

```bash
exiftool-cli remove foto.jpg -o foto_limpia.jpg
```

#### Comandos disponibles

| Comando | Para qué sirve |
|---|---|
| `extract` | Muestra los metadatos de una foto en una tabla. |
| `export` | Guarda los metadatos de una foto en JSON o CSV. |
| `remove` | Crea una copia de la foto sin metadatos EXIF. |
| `batch` | Aplica lo anterior a una carpeta entera. |
| `interactive` | Abre un menú interactivo. |

> Escribir `exiftool-cli` sin argumentos **no** abre el menú interactivo: según el código, muestra la ayuda. Para abrir el menú usa `exiftool-cli interactive`. Lo explica la página [Modo interactivo](#modo-interactivo).

#### Siguientes pasos

- [Modo interactivo](#modo-interactivo)
- [Referencia de comandos](#referencia-de-comandos)
- [Formatos de exportación](#formatos-de-exportación)
- [Procesar carpetas](#procesar-carpetas)
- [Preguntas frecuentes](#preguntas-frecuentes)

### Modo interactivo

El modo interactivo es un menú de texto para quien prefiere no recordar flags. Se abre con:

```bash
exiftool-cli interactive
```

> Con el comando `exiftool-cli` a secas verás la ayuda, no el menú. Alternativa equivalente: `python -m exiftool_cli` (sin argumentos abre el menú).

Para salir antes de tiempo, pulsa `Ctrl+C`.

#### El menú

```
Main Menu
────────────────────────────────────────
  Selected: None

  [1] Select photos (file explorer)
  [2] Show EXIF preview
  [3] Export EXIF
  [4] Remove EXIF
  [0] Exit
```

Escribe el número y pulsa Intro. `Selected` indica cuántas fotos tienes elegidas. Si escribes una opción que no existe, el menú se vuelve a mostrar sin mensaje.

| Opción | Qué hace |
|---|---|
| `1` Select photos | Elige una o varias fotos. **Se añaden** a las ya elegidas (no se reemplazan; no hay opción para vaciar la selección salvo salir y volver a entrar). |
| `2` Show EXIF preview | Muestra la tabla de metadatos de cada foto seleccionada. |
| `3` Export EXIF | Exporta cada foto seleccionada a JSON o CSV. |
| `4` Remove EXIF | Crea copias sin metadatos de las fotos seleccionadas. |
| `0` Exit | Sale. |

#### Elegir fotos

Cómo se eligen depende del sistema:

1. Si Python tiene `tkinter`, se abre un selector de archivos gráfico (varias fotos a la vez).
2. Si no, y estás en macOS, se abre el selector nativo mediante AppleScript (`osascript`).
3. En otros casos (por ejemplo Linux sin `tkinter`) se te pide **una ruta de archivo** escrita a mano, de una en una.

Las fotos con formato no admitido se saltan con un aviso.

#### Exportar (opción 3)

1. Elige el formato: `json` o `csv` (por defecto `json`).
2. Responde `y` si quieres elegir la carpeta de salida con el explorador (solo macOS) o escríbela a mano; si pulsas Intro se usa la carpeta actual (`./`).
3. Se crea un archivo por foto, con el nombre de la foto y la extensión `.json` o `.csv`.

> Si dos fotos seleccionadas tienen el mismo nombre (de carpetas distintas), la segunda **sobrescribe** el archivo de la primera, sin aviso. Tampoco se avisa si el archivo ya existía.

#### Eliminar metadatos (opción 4)

1. Te pregunta `Keep GPS data?` (por defecto no).
2. Eliges la carpeta de salida igual que al exportar.
3. Te pide confirmación final: `Remove EXIF from N files?` (por defecto no).
4. Cada copia se llama `<nombre>_clean<extensión>` y se muestra el cambio de tamaño.

Los originales no se modifican, porque siempre se añade `_clean` al nombre. Ver [Referencia de comandos](#referencia-de-comandos) para el detalle de lo que se conserva.

### Referencia de comandos

Forma general: `exiftool-cli <comando> [opciones]`. Opciones globales: `--version` y `--help` (también `exiftool-cli <comando> --help`).

#### extract

Muestra los metadatos de una foto en una tabla.

```bash
exiftool-cli extract foto.jpg
```

Salida de ejemplo (los valores decimales salen con seis decimales si son menores que 100, y con dos si no):

```
──────────────────────────────────────────────────
  foto.jpg
──────────────────────────────────────────────────

Camera
────────────────────
  Camera Make        Canon
  Camera Model       EOS R5

Date/Time
────────────────────
  Date/Time          2024:03:15 10:30:00
  Date Taken         2024:03:15 10:30:00

GPS
────────────────────
  Latitude           40.500000
  Longitude          -74.000000
  Altitude           100.00

Exposure
────────────────────
  Exposure           1/250
  F-Number           2.800000
  ISO                400
  Focal Length       50.000000
```

Los campos aparecen agrupados en **Camera**, **Date/Time**, **GPS**, **Exposure** e **Image**; los que la foto no tiene se omiten. Si no hay ninguno: `No EXIF metadata found`. Qué campos se leen exactamente está en [Formatos de exportación](#formatos-de-exportación).

> Solo se leen metadatos de JPEG y TIFF. En un PNG el comando funciona pero siempre dice `No EXIF metadata found`.

#### export

Guarda los metadatos de **una** foto en un archivo. El formato se deduce de la extensión de `-o`.

```bash
exiftool-cli export foto.jpg -o foto.json
exiftool-cli export foto.jpg -o foto.csv
```

| Opción | Descripción |
|---|---|
| `-o`, `--output` | Ruta del archivo de salida (obligatoria). Debe acabar en `.json` o `.csv`. |

Si la extensión es otra, falla con `Unsupported output format '.txt'. Use .json or .csv`. Si el archivo existe, se **sobrescribe** sin preguntar. La carpeta de destino debe existir (este comando no la crea).

#### remove

Crea una copia de la foto sin metadatos EXIF.

```bash
exiftool-cli remove foto.jpg -o foto_limpia.jpg
exiftool-cli remove foto.jpg --keep-gps -o foto_limpia.jpg
```

| Opción | Descripción |
|---|---|
| `-o`, `--output` | Ruta de la copia (obligatoria). Se crean las carpetas que falten. |
| `--keep-gps` | Conserva solo los datos GPS y elimina el resto del EXIF. |

Al terminar muestra `Removed EXIF from foto.jpg → foto_limpia.jpg` y la variación de tamaño. Con `--keep-gps` añade `GPS data preserved`.

> **No hay "modificar en el sitio" por diseño.** Siempre escribes una copia con `-o`. Pero la herramienta no comprueba que `-o` sea distinto de la foto original ni pregunta antes de sobrescribir: si pasas la misma ruta, el comportamiento no está garantizado. Usa siempre un nombre distinto.

##### Qué ocurre con la imagen

La foto se **vuelve a codificar**, no se copia byte a byte:

- JPEG: se guarda de nuevo con calidad 95. Es casi igual a la vista, pero no es idéntica ni conserva el tamaño exacto (puede crecer o encoger).
- TIFF y PNG: se guardan de nuevo con Pillow.
- Es probable que otros bloques de metadatos que no son EXIF (por ejemplo perfil de color ICC, XMP o IPTC) no se copien, porque la herramienta solo vuelve a escribir un bloque EXIF vacío o con GPS. No está verificado en todos los casos.
- En PNG, la herramienta escribe igualmente un bloque EXIF vacío.

#### batch

Procesa todas las fotos de una carpeta. Se explica en [Procesar carpetas](#procesar-carpetas).

#### interactive

Abre el menú interactivo. Ver [Modo interactivo](#modo-interactivo).

#### Errores y códigos de salida

| Situación | Resultado |
|---|---|
| Todo correcto | Código `0`. |
| Archivo inexistente (`extract`, `export`, `remove`) | Código `2`, mensaje de la propia herramienta de línea de comandos (click). |
| Formato no admitido, archivo ilegible, salida inválida | Mensaje con `✗` en rojo y código `1`. |
| Uso incorrecto (falta `-o`, opción desconocida) | Código `2` (error de uso de click). |

Mensajes habituales: `Unsupported format '.gif'. Use: ...`, `Cannot read EXIF from foto.jpg: ...`, `Cannot save out.jpg: ...`.

### Formatos de exportación

`export` (y `batch --export`) generan JSON o CSV con los mismos 18 campos que muestra `extract`. Esta página describe esos campos y la forma de cada archivo.

#### Campos que se leen

| Campo (JSON/CSV) | En la tabla | Notas |
|---|---|---|
| `camera_make` | Camera Make | Fabricante de la cámara. |
| `camera_model` | Camera Model | |
| `software` | Software | |
| `lens_make` | Lens Make | |
| `lens_model` | Lens Model | |
| `date_time` | Date/Time | Texto tal cual, p. ej. `2024:03:15 10:30:00`. |
| `date_time_original` | Date Taken | Fecha de captura. |
| `gps_latitude` | Latitude | Grados decimales; negativo al sur. |
| `gps_longitude` | Longitude | Grados decimales; negativo al oeste. |
| `gps_altitude` | Altitude | Número (metros según el EXIF). |
| `exposure_time` | Exposure | Texto, p. ej. `1/250`. |
| `f_number` | F-Number | |
| `iso` | ISO | Entero. |
| `focal_length` | Focal Length | |
| `image_width` | Width | Ancho declarado en el EXIF. |
| `image_height` | Height | Alto declarado en el EXIF. |
| `orientation` | Orientation | Número EXIF (1 a 8). |
| `color_space` | Color Space | Solo `sRGB` o `Uncalibrated`. |

Solo se exportan estos campos. No es un volcado completo de todas las etiquetas EXIF: el resto (flash, balance de blancos, número de serie, etc.) no aparece.

#### JSON

Un objeto por foto, con sangría de 2 espacios y caracteres Unicode sin escapar. Los campos sin valor **se omiten**.

```json
{
  "filename": "foto.jpg",
  "camera_make": "Canon",
  "camera_model": "EOS R5",
  "date_time_original": "2024:03:15 10:30:00",
  "gps_latitude": 40.5,
  "gps_longitude": -74.0,
  "exposure_time": "1/250",
  "f_number": 2.8,
  "iso": 400,
  "focal_length": 50.0
}
```

`filename` es solo el nombre, sin ruta. En `batch --export json` el archivo es una **lista** de estos objetos.

#### CSV

Cabecera fija con 19 columnas, en este orden:

```
filename,camera_make,camera_model,software,date_time,date_time_original,gps_latitude,gps_longitude,gps_altitude,exposure_time,f_number,iso,focal_length,image_width,image_height,orientation,color_space,lens_make,lens_model
```

Una fila por foto. Los campos sin valor quedan **vacíos**. Con `export` el archivo tiene la cabecera y una sola fila; con `batch --export csv` tiene una fila por cada foto. Codificación UTF-8.

> Si una foto no tiene EXIF (o es PNG), el JSON contiene solo `filename` y la fila CSV solo tiene el nombre.

#### Privacidad de lo exportado

Los archivos exportados pueden incluir **coordenadas GPS exactas** y fecha de captura. Revísalos antes de compartirlos.

### Procesar carpetas

`batch` aplica una o varias operaciones a todas las fotos admitidas (`.jpg`, `.jpeg`, `.png`, `.tif`, `.tiff`) de una carpeta.

```bash
exiftool-cli batch --folder ./fotos --extract
```

#### Opciones

| Opción | Descripción |
|---|---|
| `-f`, `--folder` | Carpeta con las fotos (obligatoria). |
| `-o`, `--output` | Carpeta de salida. Por defecto, la propia carpeta de entrada. Se crea si no existe. |
| `--extract` | Muestra la tabla de metadatos de cada foto. |
| `--export json\|csv` | Genera un único archivo con los metadatos de todas las fotos. |
| `--remove` | Crea una copia sin metadatos de cada foto. |
| `--keep-gps` | Con `--remove`, conserva los datos GPS. Sin `--remove` no hace nada. |
| `-r`, `--recursive` | Incluye subcarpetas. |

Debes indicar al menos una de `--extract`, `--export` o `--remove` (si no: `Specify at least one operation: --remove, --extract, or --export`, código 1). Puedes combinarlas en una sola ejecución.

#### Ejemplos

```bash
# Ver los metadatos de todas las fotos
exiftool-cli batch -f ./fotos --extract

# Exportar todo a un CSV
exiftool-cli batch -f ./fotos --export csv -o ./informes

# Limpiar con subcarpetas, copias en otra carpeta, conservando el GPS
exiftool-cli batch -f ./fotos -r --remove --keep-gps -o ./limpias
```

#### Dónde se guardan los resultados

- `--remove`: cada copia se llama `<nombre>_clean<extensión>`. Sin `-o`, queda **junto al original**.
- `--export`: un único archivo `exif_export.json` o `exif_export.csv`, en la carpeta de `-o` o, si no la das, en la carpeta de entrada.

> Cuidado al repetir una ejecución sin `-o`: las copias `_clean` ya están en la carpeta y se tratan como fotos nuevas, así que se generan `foto_clean_clean.jpg` y el `--export` las incluye. Usa `-o` hacia otra carpeta.

> Con `-o` y `--recursive`, las copias de todas las subcarpetas van a **una sola carpeta plana**. Si dos fotos tienen el mismo nombre en subcarpetas distintas, la última sobrescribe a la anterior sin aviso. Lo mismo para `--export`: solo guarda el nombre de archivo, sin la subcarpeta.

#### Progreso y resultado

Se muestra `Processing N files...`, una barra de progreso y al final:

```
Completed: 12 success, 1 skipped, 0 failed
```

- **skipped**: la foto no se pudo leer como EXIF (`Skipped nombre: ...`).
- **failed**: error inesperado en esa foto.

Un fallo en una foto no detiene el resto. El código de salida es `0` aunque haya fotos saltadas o fallidas; mira el resumen final. Si la carpeta no tiene fotos admitidas, avisa (`No supported images found in ...`) y sale con `0`.

> Con `--extract` las tablas se imprimen mezcladas con la barra de progreso, por lo que la salida es poco limpia. Para un informe ordenado, usa `--export`.

### Preguntas frecuentes

#### Escribo `exiftool-cli` y sale la ayuda, no el menú

Es lo que hace el código actual. Para abrir el menú usa `exiftool-cli interactive`. Ver [Modo interactivo](#modo-interactivo).

#### ¿Necesito instalar `exiftool` (Perl)?

No. Usa las bibliotecas de Python Pillow y piexif. El nombre es parecido, pero son proyectos distintos.

#### ¿Modifica mis fotos originales?

No: `remove` y `batch --remove` escriben **copias**. Pero no se comprueba que el destino sea distinto del origen ni se pide confirmación al sobrescribir (salvo en el menú interactivo, que pide confirmar antes de eliminar). Usa siempre un nombre o carpeta distintos. Ver [Referencia de comandos](#referencia-de-comandos).

#### ¿Se pierde calidad al eliminar el EXIF?

Los JPEG se vuelven a guardar con calidad 95, así que no son idénticos bit a bit, aunque a simple vista se ven igual. Es probable que también se pierdan otros bloques como el perfil de color o XMP.

#### `extract` no muestra nada en mi PNG

Los PNG no se leen: solo se extraen metadatos de JPEG y TIFF. Verás `No EXIF metadata found`.

#### Faltan campos que sí tiene mi foto

Solo se leen 18 campos concretos. Ver [Formatos de exportación](#formatos-de-exportación). Tampoco se leen metadatos XMP ni IPTC.

#### `Unsupported format '.heic'`

Solo se admiten `.jpg`, `.jpeg`, `.png`, `.tif` y `.tiff`. Otros formatos (HEIC, RAW, GIF...) se rechazan.

#### `Unsupported output format` al exportar

La ruta de `-o` debe acabar en `.json` o `.csv`.

#### En batch dice `0 success` o no procesa nada

Comprueba la ruta de `--folder`, que haya fotos con extensión admitida y que, si están en subcarpetas, hayas añadido `--recursive`.

#### ¿Funciona en Windows?

No está declarado: el proyecto indica macOS y Linux. El selector nativo de archivos con AppleScript es solo de macOS.

#### ¿Se envían mis fotos o datos a algún sitio?

No. El código no hace ninguna conexión de red: todo se procesa en tu equipo. No hay cuentas ni telemetría. Más información general en la [política de privacidad](https://saraiba.eu/privacy).

#### Licencia

MIT. Versión actual: 1.0.0. Código en [github.com/polidisio/exiftool-cli](https://github.com/polidisio/exiftool-cli).
