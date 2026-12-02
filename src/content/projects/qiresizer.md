---
# GENERADO por scripts/sync-vault.mjs desde notes/projects/apps/qiresizer.md. No editar: se sobrescribe.
title: "QIResizer"
slug: "qiresizer"
summary: "Redimensiona imágenes por lotes en macOS con presets de ancho y conversión a JPEG, PNG o HEIC. Interfaz solo en inglés."
status: "activo"
platform: "macOS"
repoUrl: "https://github.com/polidisio/QIResizer"
appStoreUrl: "https://apps.apple.com/app/id6771308089"
privacyUrl: "https://saraiba.eu/privacy"
icon: "/images/projects/qiresizer/icon.png"
order: 8
---

## Características

- Arrastra y suelta o Browse Files, varias imágenes a la vez
- 11 presets de ancho (480p a 4K, smartphone, tablet, escritorio) y ancho personalizado
- Bloqueo de proporción (Lock Aspect Ratio)
- Salida JPEG, PNG o HEIC
- Calidad ajustable (10-100%) para JPEG/HEIC
- Nombre personalizado y carpeta de destino a elegir
- Cancelar el lote y estadísticas de ahorro
- Tema Sistema, Claro u Oscuro

## Capturas

![QIResizer - captura 1](/images/projects/qiresizer/shot-1.png)
![QIResizer - captura 2](/images/projects/qiresizer/shot-2.png)
![QIResizer - captura 3](/images/projects/qiresizer/shot-3.png)
![QIResizer - captura 4](/images/projects/qiresizer/shot-4.png)
![QIResizer - captura 5](/images/projects/qiresizer/shot-5.png)

## Manual

### Primeros pasos

QIResizer es una utilidad para macOS que redimensiona imágenes en lote y las convierte a JPEG, PNG o HEIC. Arrastras las imágenes, eliges un tamaño y un formato, y guardas el resultado en la carpeta que prefieras. Todo se procesa en tu Mac: la app no tiene cuentas ni necesita conexión.

#### Requisitos

- Mac con macOS 14.0 (Sonoma) o posterior.
- La interfaz está **solo en inglés**: las etiquetas que verás son siempre las inglesas (*Browse Files*, *Resize Now*, *Lock Aspect Ratio*…). Esta guía las cita tal cual.
- La app funciona dentro del sandbox de macOS y solo accede a los archivos que arrastras o eliges y a la carpeta de destino que seleccionas.

#### Tu primera redimensión

1. Abre QIResizer. La ventana tiene un tamaño mínimo de 600 × 650.
2. Añade imágenes: arrástralas al área **Drop your images here** o pulsa **Browse Files**.
3. En **Dimensions**, elige un valor en **Size** (por defecto **1080p**).
4. En **Output Settings**, elige el **Format** (por defecto **JPEG**) y, si procede, la **Quality** (por defecto 85%).
5. Pulsa **Resize Now**.
6. Elige la carpeta de destino en el panel que se abre (título *Choose a folder to save resized images*, botón **Select Folder**).
7. Espera a que termine la barra de progreso. Abajo verás el ahorro de espacio.

> Las imágenes originales nunca se modifican: el resultado siempre se guarda como archivo nuevo.

#### Recorrido por la ventana

| Zona | Qué contiene |
|---|---|
| Cabecera | El nombre **QIResizer** y un botón redondo para cambiar el tema. |
| Área de drop | Arrastrar imágenes, **Browse Files**, y una vez añadidas, **Add** y **Clear**. |
| **Dimensions** | El selector **Size**, el ancho personalizado y **Lock Aspect Ratio**. |
| **Output Settings** | **Format**, **Custom Name** y el deslizador **Quality**. |
| Pie | Progreso y **Cancel** mientras procesa; si no, estadísticas y **Resize Now**. |

#### Siguientes pasos

- [Añadir imágenes y tamaños](#añadir-imágenes-y-tamaños)
- [Formatos, calidad y nombres de archivo](#formatos-calidad-y-nombres)
- [Lotes, cancelación y estadísticas](#lotes-y-estadísticas)
- [Tema y ajustes](#tema-y-ajustes)
- [Preguntas frecuentes](#faq)

### Añadir imágenes y tamaños

#### Añadir imágenes

Hay dos formas, y puedes combinarlas:

- **Arrastrar y soltar**: suelta uno o varios archivos sobre el área de drop. Mientras arrastras, el recuadro se resalta.
- **Browse Files**: abre un selector de archivos que permite elegir varios a la vez (solo archivos, no carpetas).

El área dice *Supports PNG, JPG, and HEIC*, pero en la práctica acepta cualquier archivo que macOS reconozca como imagen. Lo que no sea una imagen se ignora sin avisar al arrastrarlo, y las carpetas arrastradas no se abren.

Cuando ya hay imágenes, el área muestra el contador (por ejemplo *4 images selected*) y dos acciones:

| Acción | Qué hace |
|---|---|
| **Add** | Abre el selector para añadir más imágenes. |
| **Clear** | Vacía la lista entera. No hay forma de quitar solo una. |

Si añades el mismo archivo dos veces, solo cuenta una. No hay vista previa ni lista de nombres: solo ves cuántas imágenes hay.

#### Elegir el tamaño

En **Dimensions**, el selector **Size** ofrece estos valores. QIResizer usa siempre el **ancho** como medida principal.

| Opción | Ancho (px) | Alto (px) |
|---|---|---|
| **480p** | 640 | 480 |
| **720p** | 1280 | 720 |
| **1080p** (por defecto) | 1920 | 1080 |
| **Smartphone Classic** | 1242 | 2208 |
| **Smartphone Plus** | 1242 | 2688 |
| **Smartphone Pro** | 1290 | 2796 |
| **Tablet Pro** | 2048 | 2732 |
| **Desktop Standard** | 2560 | 1600 |
| **Desktop Pro** | 2880 | 1800 |
| **4K** | 3840 | 2160 |
| **Custom** | tú lo escribes | según el caso |

##### Ancho personalizado

Al elegir **Custom** aparece un campo **Width** (en px). Debe ser un número entre 1 y 10000; si no, verás *Enter 1-10000* y no se redimensiona nada.

> La comprobación del ancho se hace **después** de elegir la carpeta de destino. Si el ancho no es válido, el aviso aparece al volver a la ventana y tendrás que pulsar **Resize Now** otra vez.

##### Lock Aspect Ratio

Con **Lock Aspect Ratio** activada (por defecto):

- El ancho será el de la opción elegida y el alto se calcula para mantener la proporción de cada imagen. El alto de la tabla **no se usa**.
- Así, 1080p significa "1920 px de ancho", no "1920 × 1080".

Con la casilla desactivada:

- **Con un preset**: la imagen se ajusta exactamente al ancho × alto de la tabla. Si la proporción no coincide, la imagen se deforma (se estira o se aplasta).
- **Con Custom**: el ancho es el que escribas y el alto se queda **igual que el original**, así que la imagen se deforma salvo que ya tenga ese ancho.

> QIResizer no recorta ni añade bandas: solo escala. Tampoco evita ampliar: si eliges un tamaño mayor que el original, la imagen se amplía y pierde nitidez.

Siguiente: [Formatos, calidad y nombres de archivo](#formatos-calidad-y-nombres).

### Formatos, calidad y nombres

#### Formato de salida

En **Output Settings**, el selector **Format** ofrece tres formatos. Por defecto es **JPEG**.

| Formato | Extensión | Calidad | Cuándo usarlo |
|---|---|---|---|
| **JPEG** | `.jpg` | Ajustable | Fotos; ficheros pequeños. |
| **PNG** | `.png` | Sin pérdida (sin deslizador) | Capturas, gráficos, texto. |
| **HEIC** | `.heic` | Ajustable | Ficheros aún más pequeños, en el ecosistema Apple. |

Puedes convertir de un formato a otro: por ejemplo, de HEIC a JPEG para compartir con quien no abre HEIC.

##### Calidad

El deslizador **Quality** solo aparece con JPEG y HEIC. Va del **10% al 100%** y por defecto está en **85%**. Menos calidad significa un archivo más pequeño y más artefactos visibles.

> El ajuste de calidad no se recuerda: al cerrar la app vuelve a 85%, y el formato a JPEG.

##### Metadatos

Las imágenes se vuelven a dibujar y a codificar, así que el resultado **no conserva** los metadatos del original (como EXIF: cámara, fecha o ubicación GPS). Esto puede ser útil para compartir sin datos de ubicación, pero no lo consideres una garantía de privacidad sin comprobarlo.

#### Nombres de los archivos

El nombre depende del campo **Custom Name** (opcional):

| Custom Name | Ejemplo de resultado |
|---|---|
| Vacío | `vacaciones_resized.jpg` (nombre original + `_resized`) |
| `viaje` | `viaje_1.jpg`, `viaje_2.jpg`, `viaje_3.jpg`… |

Con **Custom Name**, el número sigue el orden de la lista de imágenes. La extensión la marca el formato elegido.

#### Carpeta de destino

La carpeta se elige cada vez que pulsas **Resize Now**, en un panel con el botón **Select Folder** (puedes crear una carpeta nueva desde ahí). La app no recuerda la última carpeta usada.

> Si en la carpeta de destino ya existe un archivo con el mismo nombre, **se sobrescribe sin preguntar**. Esto ocurre fácilmente al reutilizar un **Custom Name** o al procesar dos imágenes con el mismo nombre desde carpetas distintas (sin nombre personalizado, ambas dan el mismo `_resized`).

Siguiente: [Lotes, cancelación y estadísticas](#lotes-y-estadísticas).

### Lotes y estadísticas

#### Procesar un lote

Todas las imágenes de la lista se procesan una detrás de otra con los mismos ajustes (tamaño, formato, calidad y nombre). Durante el proceso, el pie de la ventana muestra:

- **Resizing images...** con el porcentaje.
- Una barra de progreso.
- El botón **Cancel**.

Los controles de la ventana siguen visibles, pero **Resize Now** desaparece hasta que termina.

##### Cancelar

**Cancel** detiene el lote antes de la siguiente imagen. Las que ya se habían guardado se quedan en la carpeta; la que está en curso termina.

> Si cancelas después de haber procesado al menos una imagen, la app trata el lote como terminado: vacía la lista, incluidas las imágenes que no se llegaron a procesar. Tendrás que volver a añadirlas.

#### Al terminar

- Si todo salió bien, la lista de imágenes se vacía para que puedas empezar otro lote.
- Abajo se muestran las **estadísticas** (ver más abajo).

##### Errores

Si alguna imagen falla, aparece un aviso rojo, por ejemplo *Error processing foto.jpg: Could not load image*. Se muestra solo el **primer** error y desaparece a los 5 segundos. Las imágenes que sí se procesaron quedan guardadas, y la lista **no** se vacía, así que si vuelves a pulsar **Resize Now** se reprocesarán todas.

Los mensajes de error aparecen en inglés. Los más probables:

| Mensaje | Significado |
|---|---|
| *Could not load image* | El archivo no se pudo abrir como imagen (dañado o formato no compatible). |
| *Failed to create bitmap representation* / *Failed to generate image data* | No se pudo codificar el resultado. |
| Mensaje del sistema (por ejemplo, sin permiso o disco lleno) | Falló la escritura en la carpeta de destino. |

#### Estadísticas de ahorro

Tras procesar, el pie muestra:

- **Saved N% in total size**: el porcentaje de ahorro sobre el total del lote.
- Debajo, el tamaño total antes y después (por ejemplo `12,4 MB → 3,1 MB`).

Los números cuentan el lote entero, no cada imagen por separado, y siguen visibles hasta que lances otro lote.

> Si el resultado pesa más que el original (por ejemplo, al ampliar una imagen o al convertir a PNG), el porcentaje sale negativo. Y si alguna imagen falló, cuenta como 0 bytes y el ahorro mostrado sale más alto de lo real.

Siguiente: [Tema y ajustes](#tema-y-ajustes).

### Tema y ajustes

QIResizer no tiene ventana de ajustes ni menú de preferencias. Lo único que se recuerda entre sesiones es el tema.

#### Tema

El botón redondo de la esquina superior derecha (ayuda: *Change Theme*) cambia de tema cada vez que lo pulsas, en este orden:

| Icono | Tema |
|---|---|
| Monitor | Sistema (sigue la apariencia de macOS) |
| Sol | Claro |
| Luna | Oscuro |

La elección se guarda y se mantiene al volver a abrir la app. El valor por defecto es Sistema.

#### Lo que no se recuerda

Estos ajustes vuelven a su valor inicial cada vez que abres la app:

| Ajuste | Valor inicial |
|---|---|
| **Size** | 1080p |
| **Lock Aspect Ratio** | Activada |
| **Format** | JPEG |
| **Quality** | 85% |
| **Custom Name** | Vacío |
| Carpeta de destino | Se pregunta cada vez |

#### Idioma, versión y precio

- **Idioma**: la interfaz es solo en inglés; no existe versión en español.
- **Ventana**: tamaño mínimo 600 × 650.
- **macOS**: 14.0 o posterior.
- **Precio**: según la documentación del proyecto, es gratuita y sin compras dentro de la app.

#### Privacidad y permisos

QIResizer no contiene analítica ni código de red: procesa todo en local y no envía tus imágenes a ningún sitio. Usa el sandbox de macOS con un único permiso, acceso de lectura y escritura a los archivos y carpetas que tú seleccionas. Consulta la [política de privacidad](https://saraiba.eu/privacy).

### FAQ

#### Mis fotos salen deformadas

Tienes desactivada **Lock Aspect Ratio**. Con la casilla desactivada, los presets fuerzan un ancho × alto fijo y **Custom** conserva el alto original. Actívala para que el alto se calcule solo. Ver [Añadir imágenes y tamaños](#añadir-imágenes-y-tamaños).

#### Elegí 1080p y la imagen no mide 1920 × 1080

Es lo esperado: con **Lock Aspect Ratio** activada, 1080p significa 1920 px de **ancho** y el alto sigue la proporción de tu imagen.

#### No pasa nada al pulsar Resize Now

El botón está desactivado (gris) hasta que haya al menos una imagen en la lista. Si usas **Custom**, comprueba que **Width** tenga un número entre 1 y 10000 (*Enter 1-10000*).

#### He pulsado Resize Now y no veo mis archivos

Se guardan en la carpeta que elegiste en el panel **Select Folder**, no junto al original. Busca archivos que terminen en `_resized` (o con tu **Custom Name** seguido de `_1`, `_2`…).

#### Se han sobrescrito archivos

La app no avisa si ya existe un archivo con ese nombre: lo reemplaza. Usa una carpeta de destino vacía o un **Custom Name** distinto cada vez.

#### Quiero quitar una sola imagen de la lista

No es posible. Usa **Clear** y vuelve a añadir las que quieras.

#### No puedo arrastrar una carpeta

Las carpetas no se abren al arrastrarlas. Abre la carpeta en Finder, selecciona las imágenes y arrástralas, o usa **Browse Files**.

#### ¿Se pierden los datos de ubicación de mis fotos?

Los archivos de salida no conservan los metadatos del original, incluida la ubicación. Aun así, comprueba un resultado antes de compartir si es importante.

#### Mi imagen PNG ha salido más grande

Es posible. PNG no tiene pérdida y no tiene ajuste de calidad; una foto en PNG pesa mucho más que en JPEG o HEIC. Para fotos elige JPEG o HEIC.

#### ¿La app está en español?

No. La interfaz y los mensajes de error están solo en inglés.

#### ¿Se envía algo a Internet?

No. Todo se procesa en tu Mac, sin analítica. Detalles en la [política de privacidad](https://saraiba.eu/privacy).
