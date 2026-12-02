---
# GENERADO por scripts/sync-vault.mjs desde notes/projects/apps/trackhobbies.md. No editar: se sobrescribe.
title: "TrackHobbies"
slug: "trackhobbies"
summary: "Tu diario personal de ocio: apunta los libros que lees, las series que ves y los juegos que juegas, y sigue tu progreso. Sin cuentas."
status: "activo"
platform: "iOS"
repoUrl: "https://github.com/polidisio/TrackHobbies"
appStoreUrl: "https://apps.apple.com/app/id6818146133"
privacyUrl: "https://saraiba.eu/privacy/trackhobbies"
icon: "/images/projects/trackhobbies/icon.png"
order: 2
---

## Características

- Libros, series y videojuegos en tres pestañas
- Estados: pendiente, sin empezar, en progreso, completado y archivado
- Búsqueda con portadas y descripciones automáticas, o alta manual
- Progreso por páginas, temporadas/episodios u horas jugadas
- Nota de 0 a 5 con cuartos de estrella y reseña personal
- Estadísticas de tu colección
- Sincronización con iCloud entre iPhone y iPad
- Importa de Goodreads (CSV), exporta a CSV y copia de seguridad JSON

## Capturas

![TrackHobbies - captura 1](/images/projects/trackhobbies/shot-1.png)
![TrackHobbies - captura 2](/images/projects/trackhobbies/shot-2.png)
![TrackHobbies - captura 3](/images/projects/trackhobbies/shot-3.png)
![TrackHobbies - captura 4](/images/projects/trackhobbies/shot-4.png)
![TrackHobbies - captura 5](/images/projects/trackhobbies/shot-5.png)

## Manual

### Primeros pasos

TrackHobbies es tu diario personal de ocio: apuntas los **libros** que lees, las **series** que ves y los **juegos** que juegas, y sigues tu progreso en cada uno. No hay cuentas ni registro: abres la app y empiezas.

#### Requisitos

- iPhone o iPad con iOS/iPadOS 17.0 o posterior.
- La app está en español e inglés y usa el idioma de tu dispositivo.
- Para sincronizar entre dispositivos necesitas haber iniciado sesión en iCloud. Sin iCloud la app funciona igual, pero tus datos se quedan en ese dispositivo.
- La búsqueda de títulos necesita conexión. Añadir a mano funciona siempre, también sin red.

#### Primer arranque

Al abrir la app por primera vez verás una hoja titulada **Ayuda a mejorar TrackHobbies**. Te pide compartir datos de uso anónimos (qué funciones usas). Nunca se envían tus títulos, notas, reseñas ni puntuaciones.

- **Compartir uso anónimo** activa la analítica.
- **Ahora no** la deja desactivada.

No puedes cerrar la hoja sin elegir una opción. Puedes cambiar la decisión cuando quieras en la pestaña **Stats** (interruptor *Compartir uso anónimo*).

#### Recorrido por la app

La barra inferior tiene cuatro pestañas:

| Pestaña | Para qué sirve |
|---|---|
| **Libros** | Tu biblioteca de libros. Es la pestaña con la que arranca la app. |
| **Series** | Las series que ves. |
| **Juegos** | Los videojuegos que juegas. |
| **Stats** | Estadísticas, estado de iCloud, copia de seguridad y créditos. |

Libros, series y juegos funcionan igual: una lista agrupada por estado, un botón **+** para añadir, búsqueda y filtros arriba. No hay una pantalla de ajustes: todo lo demás está en **Stats**.

#### Estados

Cada título tiene un estado que indica en qué punto está:

| Estado | Significado |
|---|---|
| **Pendiente** | Quieres hacerlo algún día (lista de deseos). |
| **Sin empezar** | Lo tienes, pero aún no has empezado. |
| **En progreso** | Lo estás leyendo, viendo o jugando. |
| **Completado** | Terminado. Aquí puedes puntuar y reseñar. |
| **Archivado** | Terminado y apartado de la vista principal. Cuenta como completado en las estadísticas. |

> Si la app no puede abrir tu base de datos, verás el aviso **No se pudieron cargar tus datos**. La app trabaja en modo temporal: lo que añadas no se guarda. Tus datos anteriores siguen en el dispositivo; cierra y vuelve a abrir la app, y actualízala si el problema continúa.

### Añadir títulos

Hay dos formas de añadir un título: buscarlo (la app rellena portada y datos) o escribirlo a mano.

#### Buscar y añadir

1. En la pestaña de libros, series o juegos pulsa **+** (arriba a la derecha). Se abre la hoja **Añadir Libro / Serie / Juego**.
2. Escribe en **Buscar por título…**. La búsqueda se lanza sola unos instantes después de dejar de escribir. Mientras busca verás *Buscando…*.
3. En cada resultado tienes dos botones:
   - **Marcador naranja**: lo añade como **Pendiente**.
   - **Más verde**: lo añade como **Sin empezar**.
4. La hoja se cierra al añadir.

Si no hay coincidencias verás *No se encontraron resultados*. Hace falta escribir al menos 2 caracteres.

##### Qué datos se guardan

| Tipo | Datos que trae la búsqueda | Fuente |
|---|---|---|
| Libros | Título, autor, portada, resumen y total de páginas | Google Books (hasta 20 resultados) |
| Series | Título, portada y resumen. Temporadas y episodios totales llegan un momento después, si el servicio responde | TVmaze |
| Juegos | Título y portada | IGDB (hasta 20 resultados) |

#### Elegir otra edición de un libro

Si un libro se añadió sin total de páginas, en su ficha aparece el botón **Buscar páginas**.

1. Pulsa **Buscar páginas**. Se abre **Elegir edición**.
2. Cada fila muestra el título y «Autor · N págs.». Solo salen ediciones con número de páginas.
3. Al elegir una, la app rellena **solo lo que esté vacío**: total de páginas, portada, resumen e identificador. Nunca sobrescribe lo que ya tenías. El total de páginas se rechaza si es menor que tu página actual.

Si no hay ediciones con páginas verás *No se encontraron ediciones con páginas*.

#### Añadir a mano

En la hoja de añadir pulsa **Manual** (arriba a la derecha); el botón pasa a ser **Añadir**.

- **Información**: **Título** (obligatorio, el botón *Añadir* está desactivado mientras esté vacío) y **Autor (opcional)**, solo en libros.
- **Más datos (opcional)**, un grupo plegado:
  - **Estado**: Sin empezar, Pendiente, En progreso o Completado.
  - Libros: **Total de páginas**. Series: **Temporadas** y **Episodios**. Juegos: **Horas jugadas** (admite decimales y coma).
  - **Subir portada** (desde tu fototeca), **Cambiar portada** o el icono de papelera para quitarla.

Al añadir a mano con estado *En progreso* se pone la fecha de inicio de hoy; con *Completado*, la fecha de fin de hoy. Las fotos de portada se reducen a 480 px y se guardan en JPEG.

> **Ojo:** no se puede editar el título ni el autor después de añadir un elemento. Si te equivocas, elimínalo y vuelve a crearlo.

### Seguir el progreso

Toca un título de la lista para abrir su ficha. De arriba abajo verás la portada, el título y el autor, la tarjeta **Progreso** (con el menú de estado), el seguimiento (solo si está *En progreso*), **Fechas**, **Valoración**, **Resumen** y **Tiempo dedicado**.

#### Cambiar el estado

En la tarjeta **Progreso** abre el menú de estado y elige uno de los cinco. La app ajusta las fechas por ti:

| Cambio | Efecto en las fechas |
|---|---|
| A **En progreso** | Pone la fecha de inicio de hoy, si no tenía. |
| A **Completado** | Pone la fecha de fin de hoy. |
| De **Completado** a **En progreso** | Borra la fecha de fin. |
| A **Pendiente** o **Sin empezar** | Borra **ambas** fechas. |

Si sacas un título de *Completado* hacia cualquier estado que no sea *Archivado* y tenía nota, la app te avisa: **¿Sacar de «Completado»?** Se borrará tu nota. Pasar de *Completado* a *Archivado* conserva la nota.

#### Libros

La sección **Seguimiento de lectura** tiene un selector **Modo**:

- **Por páginas**: escribe la **Página actual**. Pulsa **Total páginas** para cambiar el total (solo si tu edición tiene otro número). El total debe estar entre 1 y 10.000 y no puede ser menor que la página actual. Si escribes una página mayor que el total, se limita al total. Una barra muestra *Pág. x / y (z%)*.
- **Por porcentaje**: un deslizador de 0 a 100.

Al **cambiar de modo** la app pide confirmación (**¿Cambiar el modo de seguimiento?**) porque borra los datos del otro modo: pasar a páginas borra el porcentaje; pasar a porcentaje borra la página actual y el total.

**Completado automático:** al llegar a la última página (o a 100 % en modo porcentaje) el libro pasa a *Completado* y se pone la fecha de fin de hoy. También aparece el botón **Marcar como completado**. Solo se activa cuando cambias la página o el deslizador, no al editar el total.

#### Series

La sección **Seguimiento** tiene dos contadores: **Temporada** (T2 de 5) y **Capítulo** (E3 de 20). El mínimo es 1; el máximo es el total guardado o, si no hay total, 99 temporadas y 999 episodios. En la lista, una serie en progreso muestra su avance T/E.

Las series **no se completan solas**: cambia el estado a mano.

#### Juegos

La sección **Seguimiento** tiene el campo **Horas jugadas** (admite decimales). Los juegos tampoco se completan solos. Cuando el juego no está *En progreso*, las horas también se ven en **Tiempo dedicado**, como número entero.

#### Fechas

La tarjeta **Fechas** muestra **Inicio** y **Fin** y, debajo, los días entre ambas (*N días*). Solo aparece una fecha si ya existe: no hay forma de añadir una fecha a mano en un título que no la tiene. Los libros importados de Goodreads solo traen fecha de fin, así que no muestran duración.

#### Archivar y eliminar

- **Archivar:** en la sección *Completados*, desliza una fila **hacia la derecha** y pulsa **Archivar**. Solo está disponible para completados. Para desarchivar, cambia el estado en la ficha. La sección *Archivados* está plegada por defecto.
- **Eliminar:** desliza una fila **hacia la izquierda** y pulsa **Eliminar**. Aparece **¿Eliminar «título»?**: se pierden el progreso, la nota y el comentario y no se puede deshacer. La eliminación también se sincroniza con tus otros dispositivos. No hay botón de eliminar dentro de la ficha.

### Puntuar y reseñar

La tarjeta **Valoración** aparece en la ficha cuando el título está **Completado** o **Archivado**.

#### Poner una nota

Toca las estrellas. Hay 5 y la nota salta al **cuarto de estrella** más cercano según dónde toques dentro de la estrella (por ejemplo 4,25 o 4,75). El mínimo es 0,25 y el máximo 5. No hay deslizador ni contador: es un toque directo sobre las estrellas. Con VoiceOver puedes ajustarla en pasos de 0,25.

> **Importante:** una nota no se puede quitar con un toque. La única forma de perderla es sacar el título de *Completado* a otro estado distinto de *Archivado*; la app te pide confirmación antes (**Cambiar y borrar nota**).

#### Escribir una reseña

Debajo de las estrellas está el campo **Comentario** (*Escribe un comentario…*), de 3 a 6 líneas. Las filas de la lista con reseña muestran un icono para que sepas cuáles la tienen.

#### Dónde se ve la nota

- En la lista, cada fila con nota muestra una estrella y el número con un decimal.
- En **Stats** se usa para la valoración media, los mejor valorados y el reparto de valoraciones. Ver [Estadísticas](#estadísticas).
- Puedes filtrar por nota mínima. Ver [Buscar y filtrar](#buscar-y-filtrar).

### Buscar y filtrar

#### La lista

Cada pestaña agrupa los títulos en secciones plegables por estado, en este orden: **Pendientes**, **Sin empezar**, **En progreso**, **Completados** y **Archivados**. Solo salen las secciones que tienen elementos y *Archivados* empieza plegada. Dentro de cada sección el orden es fijo: primero lo actualizado más recientemente. No hay opciones de ordenación.

Cada fila resume el avance: un libro en progreso muestra *Pág. a/b* con una barra (o su porcentaje), una serie muestra un extracto del resumen y un juego muestra *Nh jugadas*. La fecha aparece como *Desde X* o *X - Y*.

#### Buscar

La barra de búsqueda está en la barra de navegación (tira de la lista hacia abajo si no la ves). Busca por **título** y también por **autor**, en las tres pestañas.

#### Filtros

El botón **Filtros** (icono de líneas con círculo) abre un panel de opciones. El icono se rellena cuando hay un filtro activo. Los filtros se combinan entre sí (todos deben cumplirse):

| Filtro | Opciones |
|---|---|
| **Estado** | Selección múltiple: **Todos** y los cinco estados. |
| **Rating** | **Todos**, 2+, 3+, 4+ o 4.5+. Es una nota mínima; los títulos sin nota cuentan como 0 y quedan fuera. |
| **Fecha** | **Todos**, **Esta semana**, **Este mes**, **Este año** o **Hace 1+ año**. Compara la fecha de inicio o, si no hay, la de última actualización. |

Con una búsqueda o un filtro activos, la lista pasa a ser plana (sin secciones), muestra *N resultados* y el botón **Limpiar filtros**. Si no hay coincidencias verás *Sin resultados*.

#### Barra de herramientas

- **Libros:** importar CSV (de Goodreads o de TrackHobbies), **Filtros**, exportar CSV y **+**. Arriba a la izquierda, un contador con el total de libros.
- **Series y Juegos:** importar CSV, exportar CSV, **Filtros** y **+**.

Una pestaña vacía muestra *No hay libros / series / juegos* y la pista *Toca + para añadir tu primer libro*.

### Estadísticas

La pestaña **Stats** (título de pantalla **Estadísticas**) resume tu colección. Las tarjetas aparecen en este orden:

#### Resumen general

El total de elementos de tu colección y una tarjeta para libros, series y juegos.

#### Por estado

Cuántos títulos hay en cada uno de los cinco estados, y el porcentaje de **Completados** sobre el total (suma *Completado* y *Archivado*).

#### Libros

- **Leídos**: completados más archivados.
- **Páginas leídas**: total de páginas de los libros completados o archivados (o la página actual si no tienen total), más la página actual de los que están en progreso.
- **Valoración media** (solo si hay notas) y **Mejor valorado**.

#### Series

**Completadas**, **Temporadas vistas** y **Episodios vistos** (totales de las series completadas), valoración media y mejor valorada.

#### Juegos

**Completados**, **Horas jugadas** (suma de **todos** los juegos, sea cual sea su estado, en horas enteras), valoración media y mejor valorado.

#### Actividad

- **Completados este mes** y **Completados este año**.
- **Tiempo medio**: días entre inicio y fin, donde existen ambas fechas.
- **Últimos 30 días**: cuántos has completado.

Estas cifras cuentan por **fecha de fin**, sumando los tres tipos.

#### Valoraciones

La **media global** y un reparto en cuatro tramos: 1-2, 2-3, 3-4 y 4-5. Las notas inferiores a 1 (de 0,25 a 0,75) no entran en ningún tramo.

#### Más cosas en esta pestaña

Debajo de las tarjetas hay: el interruptor **Compartir uso anónimo**, el estado de iCloud, la **Copia de seguridad** y los **Créditos**. Los tres últimos se explican en [Datos, iCloud y copias](#datos-icloud-y-copias).

### Datos, iCloud y copias

Tus listas, notas y reseñas son tuyas: se guardan en tu dispositivo y en tu iCloud privado. No hay servidores de TrackHobbies con tu contenido.

#### Sincronización con iCloud

- Usa tu base de datos privada de iCloud (CloudKit). Necesitas haber iniciado sesión en iCloud.
- No hay interruptor para desactivarla.
- Sin conexión, los cambios se guardan en el dispositivo y iCloud los sincroniza cuando vuelve la red (comportamiento normal de CloudKit).
- Si eliminas un título, la eliminación también se sincroniza con tus otros dispositivos.
- Los conflictos los resuelve iCloud, no la app.

##### Estado de iCloud

En **Stats**, bajo el interruptor de analítica, verás la primera línea con uno de estos estados:

| Estado | Significado |
|---|---|
| **iCloud activo** | Todo en orden. |
| **Sin cuenta de iCloud** | No has iniciado sesión: la app funciona en local, sin sincronizar. |
| **iCloud restringido** | Restricciones del dispositivo impiden usarlo. |
| **iCloud no disponible ahora** | Problema temporal. |
| **No se pudo comprobar iCloud** | No se pudo consultar el estado. |

La segunda línea indica la **Última sincronización** con la hora y una palabra entre paréntesis: *import* (datos recibidos de otro dispositivo), *export* (datos enviados) o *setup*. Si todavía no ha ocurrido ninguna verás *Sin sincronizaciones todavía*. Si hay un fallo verás **Error de iCloud: código** en rojo, con un texto técnico que puedes seleccionar y copiar.

#### Exportar a CSV

Pulsa el icono de compartir en la barra de cada pestaña. Exporta **todos** los elementos de ese tipo (no solo los filtrados) con la hoja de compartir de iOS. El archivo se llama `trackhobbies_book.csv`, `trackhobbies_series.csv` o `trackhobbies_game.csv`. El botón está desactivado si la lista está vacía.

Columnas, en este orden: `type`, `title`, `author_or_creator`, `external_id`, `rating`, `status`, `pages`, `current_page`, `season`, `episode`, `total_seasons`, `total_episodes`, `hours`, `start_date`, `end_date`, `review`, `image_url`, `summary`. Los campos van entre comillas; un campo vacío significa «sin valor». El estado se escribe con su código (`wishlist`, `not_started`, `in_progress`, `completed`, `archived`) y las fechas como `AAAA-MM-DD`. El porcentaje de lectura no se exporta a CSV.

#### Importar un CSV de TrackHobbies

Pulsa el icono de importar de la pestaña y elige el archivo. En **Series** y **Juegos** solo se admiten CSV exportados desde TrackHobbies; si no, verás *El archivo no es un CSV exportado desde TrackHobbies*. Un CSV de TrackHobbies puede contener cualquier tipo y se añade a toda la biblioteca, desde la pestaña que lo abras. La fecha de última actualización de los importados se pone en el momento de importar.

#### Importar desde Goodreads

Solo en la pestaña **Libros**.

1. Exporta tu biblioteca desde Goodreads (el CSV de *My Books*).
2. En **Libros** pulsa el icono **Importar CSV de Goodreads** y elige el archivo.
3. En la hoja **Importar desde Goodreads** verás *Importar N libros* y la opción **Buscar portadas y descripciones** (activada por defecto), que consulta cada libro por título y autor en Google Books.
4. Pulsa **Importar**. Una barra muestra el progreso.

**Qué se importa:**

| Goodreads | TrackHobbies |
|---|---|
| Título (sin el sufijo de serie, p. ej. «(Serie, #1)») | Título |
| Autor | Autor |
| ISBN13, o ISBN | Identificador |
| My Rating (0 = sin nota) | Nota |
| Number of Pages | Total de páginas |
| Date Read | Fecha de fin |
| My Review | Comentario |

Las estanterías se convierten en estados: `read` → **Completado**, `currently-reading` → **En progreso**, `to-read` → **Pendiente**, cualquier otra → **Sin empezar**. No se importa la fecha de inicio ni la página actual, ni siquiera de los libros que estás leyendo.

**Duplicados:** compara el título normalizado y el autor con tu biblioteca y dentro del propio archivo. Volver a importar el mismo archivo no añade nada. Al terminar verás *Añadidos: N. Omitidos (ya existían): M.*

**Portadas y descripciones:** con la opción activada se hace una búsqueda por libro, una tras otra, así que bibliotecas grandes tardan. Pone la portada del mejor resultado y rellena resumen, páginas y autor solo si estaban vacíos. Exige título parecido y apellido del autor; si nada encaja, lo salta. Si el servicio limita las peticiones, deja de enriquecer pero importa el resto. Sin la opción no habrá portadas ni resúmenes.

#### Copia de seguridad (JSON)

En **Stats → Copia de seguridad**:

- **Exportar copia (JSON)** abre la hoja de compartir. El archivo se llama `trackhobbies_backup_AAAA-MM-DD.json` e incluye **todos** los campos y tipos, también las portadas subidas y el porcentaje de lectura. Está desactivado si la biblioteca está vacía.
- **Restaurar copia** abre el selector de archivos. **Solo añade lo que falta: no borra ni sobrescribe nada.** Al terminar verás *Añadidos: N. Omitidos (ya existían): M.*

Un elemento se considera ya existente si coincide su identificador o la combinación de tipo, título e identificador externo. Por eso restaurar no sirve para deshacer ediciones.

Si la copia es de una versión más nueva de la app, verás *La copia es de una versión más nueva de TrackHobbies. Actualiza la app.* Si el archivo no es una copia, *El archivo no es una copia de seguridad de TrackHobbies.*

#### Créditos

Los datos de libros, series y juegos proceden de Google Books, TVmaze e IGDB. La pantalla **Créditos** enlaza a cada fuente.

### Preguntas frecuentes

#### No puedo buscar títulos

La búsqueda necesita conexión. Si falla verás una pantalla con el botón **Reintentar** y uno de estos mensajes:

| Mensaje | Qué hacer |
|---|---|
| Sin conexión o conexión muy lenta | Revisa tu red e inténtalo de nuevo. |
| Demasiadas búsquedas seguidas | Espera un momento y reintenta. |
| El servicio no responde ahora mismo | Inténtalo más tarde. |
| Respuesta inesperada del servicio | Reintenta; si persiste, avisa por correo. |
| El servicio rechazó la petición / La búsqueda no está configurada en esta compilación | Actualiza la app. |

Mientras tanto, puedes añadir a mano: funciona sin red.

#### Me equivoqué de título o autor

No se pueden editar después. Elimina el elemento (desliza a la izquierda → **Eliminar**) y vuelve a crearlo.

#### No puedo quitar una nota

La nota se borra al sacar el título de *Completado* a otro estado que no sea *Archivado*. La app te pide confirmación.

#### No veo la nota ni las estrellas

La tarjeta **Valoración** solo aparece con estado **Completado** o **Archivado**.

#### Un libro no tiene número de páginas

Abre su ficha y pulsa **Buscar páginas** para elegir una edición, o pulsa **Total páginas** si ya está en progreso y quieres escribirlo.

#### No sincroniza con mi otro dispositivo

Mira el estado en **Stats**. Si dice *Sin cuenta de iCloud*, inicia sesión en iCloud en los ajustes del dispositivo. Los dos dispositivos deben usar la misma cuenta de iCloud. Sin conexión, los cambios esperan y se sincronizan al volver la red.

#### Las series no muestran temporadas ni episodios totales

Esos totales llegan tras añadir la serie y no siempre existen, sobre todo en series en emisión. Puedes seguir usando los contadores de temporada y capítulo sin total.

#### ¿Puedo mover mis datos a otro iPhone?

Sí: con iCloud se sincronizan solos. Si prefieres hacerlo a mano, usa **Exportar copia (JSON)** en **Stats** y **Restaurar copia** en el otro dispositivo.

#### ¿Qué datos se envían?

Nada sale de tu dispositivo salvo las búsquedas (el texto a TVmaze, Google Books e IGDB) y, **solo si lo aceptas**, contadores de uso anónimos. Los detalles están en la [política de privacidad](https://saraiba.eu/privacy/trackhobbies).
