---
# GENERADO por scripts/sync-vault.mjs desde notes/projects/apps/streamaura.md. No editar: se sobrescribe.
title: "StreamAura"
slug: "streamaura"
summary: "Reproductor para tus propias fuentes: listas IPTV (M3U/M3U8), cuentas Xtream y la biblioteca de tu NAS o servidor de medios. Para iPhone, iPad y Apple TV. Sin cuentas ni analíticas."
status: "activo"
platform: "iOS / iPadOS / tvOS"
appStoreUrl: "https://apps.apple.com/app/id6829662895"
privacyUrl: "https://saraiba.eu/privacy/streamaura"
icon: "/images/projects/streamaura/icon.png"
order: 1
---

## Características

- Listas M3U y M3U8 por dirección web o archivo (en Apple TV, solo por dirección), y cuentas Xtream Codes
- Canales por grupos, búsqueda y favoritos
- Películas y series de Xtream con categorías, temporadas y continuar viendo
- Biblioteca propia por DLNA, SMB, NFS o WebDAV, o con tu servidor Jellyfin o Plex
- Series agrupadas por temporada a partir de los nombres de archivos y carpetas
- Carátulas generadas automáticamente, sin depender de servicios externos
- Selección de audio y subtítulos con el motor VLC, con soporte para MKV y muchos formatos
- Contraseñas en el llavero de Apple; sin cuentas, publicidad ni analíticas

## Capturas

![StreamAura - captura 1](/images/projects/streamaura/shot-1.jpg)
![StreamAura - captura 2](/images/projects/streamaura/shot-2.jpg)
![StreamAura - captura 3](/images/projects/streamaura/shot-3.jpg)
![StreamAura - captura 4](/images/projects/streamaura/shot-4.jpg)

## Manual

### Primeros pasos

StreamAura es un reproductor para iPhone, iPad y Apple TV que reúne en un solo sitio tus listas IPTV (M3U/M3U8), tus cuentas Xtream Codes y la biblioteca de vídeo de tu NAS o servidor de medios. No hay cuentas ni registro: abres la app, añades tus fuentes y reproduces.

> StreamAura **no incluye, aloja ni recomienda canales, listas o contenido**. Tú aportas tus propias fuentes y eres responsable de tener derecho a reproducirlas. La app lo recuerda en **Ajustes > Acerca de > Avisos legales**.

#### Requisitos

- iPhone o iPad con iOS/iPadOS 17.0 o posterior, o Apple TV con tvOS 17.0 o posterior.
- La app está en español e inglés y usa el idioma del dispositivo.
- La app se muestra siempre en tema oscuro, aunque el dispositivo esté en modo claro.
- Necesitas conexión para descargar listas, cuentas Xtream y reproducir. No hay descarga de contenido para ver sin red.
- Para leer un NAS de tu red local, la app te pedirá permiso de **red local** la primera vez. Si lo rechazas, no podrá encontrar ni leer tu servidor; puedes activarlo después en los ajustes del sistema.

#### Primer arranque

No hay tutorial, hoja de bienvenida ni petición de analítica: StreamAura no recoge datos de uso (ver [Datos y privacidad](#datos-y-privacidad)). Al abrirla por primera vez ves la pantalla **Fuentes** vacía, con el mensaje **Aún no hay fuentes**: *Añade una lista M3U, M3U8 o una cuenta Xtream Codes para empezar.*

Desde ahí tienes dos botones:

| Botón | Qué hace |
|---|---|
| **Añadir fuente** | Abre **Nueva fuente** para añadir una lista IPTV o una cuenta Xtream. Ver [Listas IPTV y cuentas Xtream](#listas-iptv-y-cuentas-xtream). |
| **Añadir servidor de medios (NAS)** | Abre **Servidor de medios** para conectar tu biblioteca. Ver [Mi biblioteca (NAS)](#mi-biblioteca-nas). |

#### Recorrido por la app

No hay barra de pestañas. Todo parte de **Fuentes**, la pantalla raíz:

- Arriba a la derecha: el icono de engranaje (**Ajustes**) y el botón **+** (**Añadir**), que abre un menú con **Añadir lista IPTV** y **Añadir servidor de medios (NAS)**.
- **Mi biblioteca**: aparece arriba solo cuando has añadido algún servidor de medios, con filas de películas y series.
- Debajo, una tarjeta por cada lista IPTV o cuenta Xtream. Tócala para abrirla.

Dentro de una fuente:

| Entrada | Para qué sirve |
|---|---|
| **Continuar viendo** | Películas y episodios que empezaste y no terminaste (solo si hay alguno). |
| **Películas** y **Series** | El catálogo, si la fuente lo tiene. |
| **Todos los canales** | Todos los canales de directo. |
| **Favoritos** | Tus canales favoritos. |
| Grupos | Un grupo por cada categoría de la lista, p. ej. *Noticias* o *Deportes*. |

#### Páginas de este manual

- [Listas IPTV y cuentas Xtream](#listas-iptv-y-cuentas-xtream): añadir, actualizar, desactivar y eliminar fuentes.
- [TV en directo](#tv-en-directo): grupos, búsqueda y favoritos.
- [Películas y series](#películas-y-series): catálogo, fichas, temporadas y continuar viendo.
- [Mi biblioteca (NAS)](#mi-biblioteca-nas): DLNA, SMB, NFS, WebDAV, Jellyfin y Plex.
- [Reproductor](#reproductor): controles, audio, subtítulos, motores y errores.
- [Ajustes](#ajustes): motor, búfer, almacenamiento y avisos legales.
- [Datos y privacidad](#datos-y-privacidad): qué se guarda y dónde.
- [Preguntas frecuentes](#preguntas-frecuentes): problemas habituales.

### Listas IPTV y cuentas Xtream

Una **fuente** es una lista IPTV (M3U/M3U8) o una cuenta Xtream Codes. Puedes tener varias a la vez; cada una aparece como una tarjeta en **Fuentes**.

#### Añadir una fuente

1. En **Fuentes**, pulsa **+** y elige **Añadir lista IPTV** (o **Añadir fuente** si la pantalla está vacía).
2. En **Nueva fuente**, elige el **Tipo** en el selector superior.
3. Rellena los datos y pulsa **Añadir fuente**.

El campo **Nombre (opcional)** sirve para poner tu propio nombre. Si lo dejas vacío, la app usa el servidor de la dirección, el nombre del archivo o el servidor de la cuenta.

| Tipo | Qué rellenas |
|---|---|
| **Lista por URL** | La dirección web de la lista (`https://servidor/lista.m3u`). Debe ser `http` o `https`. |
| **Archivo M3U** | Pulsa **Elegir archivo** y selecciona un `.m3u` o `.m3u8` desde Archivos o iCloud Drive. |
| **Xtream Codes** | **Servidor o enlace get.php**, **Usuario** y **Contraseña**. |

> En Apple TV no existe el tipo **Archivo M3U** (el sistema no ofrece selector de archivos): solo **Lista por URL** y **Xtream Codes**.

##### Cuentas Xtream

- Puedes escribir el servidor (con puerto si lo necesita) y tus credenciales, o pegar un enlace completo `get.php?username=…&password=…`: la app extrae servidor, usuario y contraseña y puedes dejar esos dos campos vacíos.
- Si escribes el servidor sin `http://` o `https://`, la app añade `http://`.
- Antes de guardar, la app comprueba la cuenta contra el servidor. Si algo falla, verás el motivo en rojo y la fuente no se añade (ver la tabla **Errores habituales** al final de esta página).
- Usuario y contraseña se guardan en el llavero de Apple, nunca en la base de datos de la app.

##### Cuando una lista M3U es en realidad una cuenta Xtream

Si añades una lista por URL y la app detecta en sus direcciones de stream un usuario, una clave y un servidor Xtream válidos, aparece el diálogo **Se ha detectado una cuenta Xtream**:

| Opción | Resultado |
|---|---|
| **Usar como cuenta Xtream** | Se guarda como cuenta Xtream: tendrás fichas con sinopsis y el formato de directo adecuado. |
| **Mantener como lista M3U** | Se guarda como lista normal. |
| **Cancelar** | No se añade nada. |

> Algunos proveedores publican en la API menos contenido que en la lista. Si como cuenta Xtream te faltan canales, películas o series, elimina la fuente y vuelve a añadirla con **Mantener como lista M3U**.

#### Qué pasa al importar

La importación se hace en segundo plano y no bloquea la app. Mientras dura, la tarjeta muestra una rueda y **Importando… N canales**. Al terminar muestra **N canales** (solo cuenta los canales de directo; películas y series se cuentan dentro de su sección).

- Las listas muy grandes (decenas de miles de entradas) se importan por lotes.
- Las entradas repetidas se descartan (mismo `tvg-id` y dirección, o misma dirección).
- Las líneas corruptas se ignoran sin parar la importación.
- En una lista M3U, las direcciones que contienen `/movie/` pasan a **Películas** y las que contienen `/series/` pasan a **Series**; el resto son canales de directo. Las series se agrupan por nombre si el título lleva `S01E02` o `1x02`; si no, cada título cuenta como una serie de temporada 1.
- En Xtream se importan canales, películas y series. Si el servidor falla solo con películas o series, el directo se importa igualmente y esas secciones no aparecen.
- La app no muestra guía de programación (EPG).

##### Estados de la tarjeta

| Indicador | Significado |
|---|---|
| Rueda | Importando. |
| Triángulo naranja y mensaje | La importación falló. El texto dice por qué; si no hay detalle verás **Error al importar**. |
| Icono de pausa | La fuente está marcada como desactivada. |

#### Gestionar una fuente

Mantén pulsada la tarjeta de una fuente (en Apple TV, mantén pulsado el botón central del mando) para abrir su menú:

| Acción | Qué hace |
|---|---|
| **Actualizar** | Vuelve a descargar y reimportar la fuente. |
| **Desactivar** / **Activar** | Alterna la marca de desactivada. |
| **Eliminar** | Pide confirmación con **¿Eliminar nombre?** y el aviso *Se borrarán sus canales y favoritos de este dispositivo.* |

> **No hay actualización automática.** Si tu proveedor cambia la lista, usa **Actualizar**. Al actualizar se conservan tus favoritos y tu progreso de visionado.

> **Desactivar solo pone el icono de pausa.** En esta versión la fuente desactivada sigue abriéndose y reproduciendo igual; no se oculta ni se salta al actualizar.

> **Los archivos M3U se copian dentro de la app.** **Actualizar** relee esa copia, no el archivo original. Si cambias el archivo, elimina la fuente y vuelve a añadirla.

> **No se puede editar una fuente.** Para cambiar el nombre, la dirección o las credenciales, elimínala y créala de nuevo. Al eliminarla se borran también su progreso de visionado, sus credenciales del llavero y la copia del archivo.

#### Errores habituales

| Mensaje | Qué hacer |
|---|---|
| Introduce una dirección http o https válida. | Revisa la dirección; debe empezar por `http://` o `https://`. |
| Introduce usuario y contraseña. | Rellena ambos campos o pega un enlace `get.php` completo. |
| Usuario o contraseña incorrectos. | Revisa las credenciales de la cuenta Xtream. |
| La cuenta caducó el … / La cuenta no está activa (estado: …). | La cuenta no está vigente en tu proveedor. |
| No se pudo conectar con el servidor: … | Revisa el servidor y tu conexión. |
| El servidor respondió con error N. | El servidor rechazó la petición; prueba más tarde o revisa la dirección. |
| La respuesta del servidor no tiene el formato esperado. | La dirección no es un servidor Xtream. |
| No se pudo descargar la lista: … | No se pudo bajar la lista por URL. |
| El archivo es una playlist de vídeo (HLS), no una lista de canales. | La dirección `.m3u8` es un stream, no una lista. |
| La lista no contiene canales válidos. | El archivo está vacío o no es una lista M3U. |
| No se encuentra el archivo de la lista. | La copia local del archivo ya no existe; añádela de nuevo. En Apple TV el almacenamiento local puede purgarse. |
| Faltan las credenciales de la cuenta. | Las credenciales ya no están en el llavero; elimina la fuente y añádela de nuevo. |

### TV en directo

Al tocar una fuente en **Fuentes** se abre una pantalla con el nombre de la fuente como título. Desde ahí llegas a tus canales.

#### Pantalla de la fuente

Cada fila muestra su nombre y, a la derecha, cuántos elementos contiene:

| Fila | Contenido |
|---|---|
| **Continuar viendo** | Solo aparece si hay películas o episodios sin terminar. Ver [Películas y series](#películas-y-series). |
| **Películas** | Solo si la fuente tiene películas. |
| **Series** | Solo si la fuente tiene series. |
| **Todos los canales** | Todos los canales de directo, en el orden de la lista. |
| **Favoritos** | Tus canales favoritos de esta fuente. |
| Grupos | Un grupo por categoría de la lista (`group-title`), en el orden en que aparecen. Los canales sin categoría van a **Sin grupo**. |

Si la fuente aún no tiene contenido verás **Sin contenido** con el texto *Actualiza la fuente para importar los canales.*

#### Lista de canales

Cada canal muestra su logo (o un icono de televisión si no tiene), su número si la lista lo trae, su nombre y su grupo. Un icono de estrella amarilla marca los favoritos. Toca un canal para reproducirlo.

Al reproducir desde una lista, puedes cambiar al canal anterior o siguiente sin volver atrás (ver [Reproductor](#reproductor)). La lista de zapping abarca los 250 canales anteriores y los 250 siguientes al que tocaste.

> Cada lista muestra como máximo **3000 canales**. Si hay más verás el aviso *Se muestran los primeros 3000 canales. Usa la búsqueda para acotar.* La búsqueda también está limitada a 3000 resultados.

#### Buscar canales

En la pantalla de la fuente, el campo **Buscar canales** filtra por nombre en **todos** los canales de esa fuente (no distingue mayúsculas ni acentos). Si no hay coincidencias verás **Sin resultados**. La búsqueda es por fuente: no busca en otras fuentes ni en tu biblioteca.

#### Favoritos

- **Añadir:** mantén pulsado un canal (en Apple TV, mantén pulsado el botón central del mando) y elige **Añadir a favoritos**.
- **Quitar:** mantén pulsado el canal, en cualquier lista, y elige **Quitar de favoritos**.
- **Ver:** abre **Favoritos** en la pantalla de la fuente. Si está vacío verás **Sin favoritos** y *Mantén pulsado un canal para añadirlo.*

Los favoritos son por fuente y se muestran en el orden de la lista, no en el orden en que los añadiste. Se guardan solo en tu dispositivo. Las películas y series favoritas son una lista aparte (**Favoritas**) dentro de **Películas** y **Series**.

### Películas y series

Las películas y series de una fuente aparecen en las filas **Películas** y **Series** de su pantalla. Solo las verás si la fuente tiene ese contenido: una cuenta Xtream con catálogo, o una lista M3U cuyas direcciones contienen `/movie/` o `/series/` (ver [Listas IPTV y cuentas Xtream](#listas-iptv-y-cuentas-xtream)).

Lo que tienes en tu NAS está en otro sitio: ver [Mi biblioteca (NAS)](#mi-biblioteca-nas).

#### Explorar el catálogo

Al abrir **Películas** o **Series** verás:

| Fila | Contenido |
|---|---|
| **Favoritas** | Tus películas o series marcadas con el corazón. |
| **Todas** | Todo el catálogo de ese tipo. |
| Categorías | Una por cada categoría de la fuente, con su recuento. Las que no tienen nombre van a **Sin categoría**. |

Cada categoría es una rejilla de pósters ordenada alfabéticamente. El campo **Buscar películas** (o **Buscar series**) busca por nombre en todo el catálogo de la fuente.

> Cada rejilla muestra como máximo **600 resultados**. Si hay más verás *Se muestran los primeros 600 resultados. Usa la búsqueda para acotar.*

#### Ficha de una película

Muestra el póster, el título, la puntuación y una línea con año, duración, género y categoría cuando se conocen. Debajo, la sinopsis, el **Director** y el **Reparto**.

- La sinopsis, el director, el reparto, la duración y el año solo los ofrecen las cuentas Xtream. En listas M3U la ficha es más básica.
- **Reproducir** empieza desde el principio. Si ya viste más de unos segundos y no la terminaste, el botón pasa a **Continuar desde m:ss** y aparece **Empezar de nuevo**.
- El corazón de la barra superior (**Añadir a favoritas** / **Quitar de favoritas**) la guarda en **Favoritas**.

#### Ficha de una serie

Muestra el póster, la puntuación, la categoría y la sinopsis, y debajo las temporadas y los episodios.

- Si hay más de una temporada, un selector horizontal (**Temporada 1**, **Temporada 2**…) cambia la lista.
- Cada episodio muestra su número, su título (si no tiene, **Episodio N**), su duración, una barra de progreso si lo empezaste y una marca de verificación si lo terminaste.
- En cuentas Xtream los episodios se descargan al abrir la serie. Si falla verás **No se pudieron cargar los episodios** con el motivo y el botón **Reintentar**. En listas M3U los episodios ya vienen en el catálogo local.
- Al reproducir un episodio, la cola es el resto de episodios de esa temporada: puedes saltar al anterior o siguiente desde el reproductor. Al terminar uno no empieza el siguiente solo.

#### Continuar viendo

La fila **Continuar viendo** de la pantalla de una fuente reúne las películas y episodios que empezaste y no terminaste, el más reciente primero.

- Toca uno para reanudarlo donde lo dejaste.
- Para sacarlo de la lista, mantén pulsado y elige **Quitar de la lista**.
- Si no hay nada pendiente verás **Nada pendiente** y *Lo que empieces a ver aparecerá aquí.*

##### Cómo se guarda el progreso

- Solo se guarda en películas y episodios; los canales en directo no tienen progreso.
- Se guarda cada pocos segundos mientras reproduces y al cerrar el reproductor.
- Si has visto el 95 % o más, se considera terminado: sale de **Continuar viendo** y la próxima vez empieza desde cero.
- Solo se reanuda si estabas más allá de los 5 segundos.
- Puedes borrar todo el progreso en **Ajustes** (ver [Ajustes](#ajustes)).

### Mi biblioteca (NAS)

**Mi biblioteca** es tu colección de películas y series guardada en un NAS o servidor de medios de tu red. StreamAura lee los vídeos, limpia sus nombres y los muestra en filas con póster, junto a tus listas IPTV.

#### Servidores compatibles

| Tipo | Qué necesitas | Usuario y contraseña |
|---|---|---|
| **DLNA / UPnP** | La dirección del Media Server del NAS. Si no indicas puerto se usa el 8200. | No |
| **SMB (CIFS)** | Servidor y, si hace falta, usuario y contraseña. | Sí (vacío para invitado) |
| **NFS** | Servidor. El NAS debe permitir la conexión desde tu dispositivo. | No |
| **WebDAV** | Dirección `http` o `https`, con puerto y ruta si hace falta. | Sí (vacío para invitado) |
| **Jellyfin** | Dirección de tu servidor. Si no indicas puerto se usa el 8096. | Sí |
| **Plex** | Dirección de tu servidor (puerto 32400 por defecto) y tu cuenta de plex.tv. | Sí |

> La primera vez, el sistema te pedirá permiso de **red local**. Sin él, StreamAura no puede encontrar tu NAS.

#### Añadir un servidor

1. En **Fuentes**, pulsa **+** y elige **Añadir servidor de medios (NAS)** (o desde el menú de **Mi biblioteca**, **Añadir servidor**).
2. En **Servidor de medios**, elige el **Tipo**.
3. Escribe el **Nombre (opcional)** y la dirección. Debajo, un texto de ayuda explica lo que necesita ese tipo.
4. En SMB, WebDAV, Jellyfin y Plex, rellena **Usuario** y **Contraseña**.
5. En SMB, NFS y WebDAV, pulsa **Elegir carpetas** (ver más abajo).
6. Pulsa **Añadir servidor**.

Antes de guardar, la app comprueba el acceso: en DLNA descubre el dispositivo, en Jellyfin y Plex inicia sesión y en SMB, NFS y WebDAV lista la primera carpeta. Si falla, verás el motivo en rojo y no se guarda nada.

##### Particularidades

- **Plex:** con verificación en dos pasos, añade el código al final de la contraseña. Si dejas el usuario vacío, la contraseña se trata como un *token*.
- **Jellyfin y Plex:** se importan todas tus películas y series. La app no guarda tu contraseña, solo la sesión (token) en el llavero. Si la sesión caduca verás *Usuario o contraseña incorrectos, o la sesión ha caducado. Vuelve a añadir el servidor.*
- **DLNA:** la app lee la carpeta de vídeo del servidor (la que se llama «Videos» en la raíz, o la primera que haya).

##### Elegir carpetas (SMB, NFS y WebDAV)

**Elegir carpetas** abre un explorador del servidor para marcar de cuáles quieres importar vídeos:

- Toca el nombre de una carpeta para entrar en ella; **Subir un nivel** vuelve atrás.
- Marca el círculo junto a una carpeta, o **Usar esta carpeta** para la actual. Las elegidas aparecen en **Seleccionadas (N)**.
- Arriba verás cuántos vídeos tiene la carpeta actual directamente, o *Elige la carpeta de películas o series, o entra en una subcarpeta.*
- Las carpetas ocultas (que empiezan por `.`, `@` o `#`) y `lost+found` no se muestran.

Cada carpeta elegida se añade como un servidor independiente, con el nombre «servidor · carpeta». Si no eliges ninguna se importa desde la raíz que escribiste.

#### Cómo se importa

- StreamAura recorre las carpetas y reconoce los vídeos `mkv`, `mp4`, `m4v`, `avi`, `mov`, `ts`, `m2ts`, `mts`, `wmv`, `flv`, `webm`, `mpg`, `mpeg` y `divx`.
- Límites por servidor: hasta **5000 vídeos**, y 400 carpetas en DLNA o 600 en SMB, NFS y WebDAV. Lo que exceda esos límites no se importa.
- Los nombres se limpian: `Pelicula.2019.1080p.BluRay.x264.mkv` pasa a **Pelicula** con año 2019.
- Reconoce episodios con `S01E02` o `1x02` en el nombre, y también carpetas del tipo `Serie/Temporada 2/05 - Título.mkv` (acepta Season, Temporada, Series, Saison, Staffel, Temp, T y S).
- En Jellyfin y Plex se usan los datos que ya tiene el servidor (título, año, temporada, episodio y póster).
- Los pósters que no da el servidor se generan en tu dispositivo a partir de un fotograma del vídeo, poco a poco y en segundo plano. No se usa ningún servicio externo.
- **No hay actualización automática.** Los cambios de tu NAS se ven al pulsar **Actualizar** o **Volver a leer**.

#### Usar Mi biblioteca

La sección aparece arriba de **Fuentes** en cuanto hay un servidor. Tiene hasta tres filas horizontales:

| Fila | Contenido |
|---|---|
| **Continuar viendo** | Hasta 20 vídeos de tu biblioteca sin terminar, el más reciente primero. |
| **Películas** | Las añadidas más recientemente primero. Toca una para reproducirla (no hay ficha de detalle). Muestra el año debajo. |
| **Series** | Por orden alfabético, una tarjeta por serie con *N temp. · M ep.*. Al tocarla ves las temporadas y episodios. |

En la ficha de una serie, el selector **Temporada N** cambia de temporada y cada episodio muestra su número y su título. Al reproducir, el resto de episodios de la temporada queda en cola.

Si el servidor aún no ha devuelto nada verás *Leyendo la biblioteca del servidor…*, *El servidor no devolvió vídeos.* o el último error.

##### Menú de Mi biblioteca

El icono de tres puntos junto a **Mi biblioteca** abre este menú:

| Acción | Qué hace |
|---|---|
| **Actualizar nombre** | Vuelve a leer ese servidor. |
| **Eliminar nombre** | Pide confirmación (*Se borrará su biblioteca de este dispositivo. Los archivos del servidor no se tocan.*). |
| **Estado de servidores** | Abre la hoja **Servidores**. |
| **Añadir servidor** | Abre **Servidor de medios**. |

##### Estado de servidores

La hoja **Servidores** lista cada servidor con su tipo y dirección, y debajo uno de estos estados: **Leyendo…**, **Sin leer todavía**, **N vídeos encontrados** o el último error. **Volver a leer** repite la lectura. Desliza hacia la izquierda sobre un servidor para **Eliminar** (en Apple TV, mantén pulsado el botón central). Ciérrala con **Cerrar**.

> Eliminar desde **Estado de servidores** **no pide confirmación**. Eliminar un servidor borra también el progreso de visionado de su biblioteca.

> No se puede editar un servidor. Para cambiar la dirección o las credenciales, elimínalo y añádelo de nuevo.

#### Errores habituales

| Mensaje | Qué hacer |
|---|---|
| El servidor tardó demasiado en responder. Revisa la dirección, el recurso compartido y las credenciales. | Comprueba que el NAS está encendido y en la misma red, y los datos escritos. |
| acceso denegado o ruta inexistente | En SMB o NFS, revisa el recurso compartido, la ruta y los permisos. |
| Usuario o contraseña incorrectos. | Revisa el usuario y la contraseña. |
| El servidor no ofrece WebDAV en esta dirección. / La ruta no existe en el servidor. | Revisa la dirección y la ruta de WebDAV. |
| El dispositivo no ofrece una biblioteca de medios (DLNA). | Activa el servidor de medios DLNA del NAS. |
| Este protocolo no está disponible en este dispositivo. | SMB y NFS dependen del motor VLC. Actualiza la app; si persiste, escribe al soporte. |

### Reproductor

El reproductor se abre a pantalla completa al tocar un canal, película o episodio. Los controles se ocultan solos a los 4 segundos; toca la pantalla para mostrarlos u ocultarlos.

#### Controles en iPhone y iPad

| Control | Qué hace |
|---|---|
| **X** (arriba a la izquierda) | Cierra el reproductor. |
| Título | Nombre del canal (con su número si lo tiene) y, debajo, el grupo; en películas y series, la categoría o el episodio. |
| Icono de burbuja con subtítulos | Menú **Audio y subtítulos** (ver más abajo). |
| **Imagen en imagen** | Reproduce en una ventana flotante. Solo con el motor AVPlayer. |
| Icono de AirPlay | Elige un destino AirPlay. |
| **Retroceder 10 segundos** / **Avanzar 10 segundos** | Solo en películas y episodios. |
| **Canal anterior** / **Canal siguiente** | En directo, cuando hay más de un canal en la lista. En películas y series se llaman **Episodio anterior** y **Episodio siguiente**. |
| **Pausar** / **Reproducir** | Pausa o reanuda. |
| Barra de progreso | Solo en películas y episodios: arrastra para saltar a otro punto; muestra el tiempo actual y el total. |

> El cambio de canal da la vuelta: tras el último canal de la lista vuelves al primero.

##### Gestos

- **Tocar** la pantalla: muestra u oculta los controles.
- **Deslizar hacia arriba** en directo: canal siguiente. **Deslizar hacia abajo**: canal anterior. En películas y episodios este gesto no hace nada.

#### Controles en Apple TV

Los controles en pantalla son solo informativos; se manejan con el mando:

| Mando | En directo | En película o episodio |
|---|---|---|
| **Izquierda** / **Derecha** | — | Retroceder / avanzar 10 segundos. |
| **Arriba** | Canal anterior. | Abre **Audio y subtítulos** (si hay pistas). |
| **Abajo** | Canal siguiente. | — |
| **Reproducir/Pausa** | Pausa o reanuda. | Pausa o reanuda. |
| **Menú** | Cierra el reproductor. | Cierra el reproductor. |

#### Audio y subtítulos

Si el contenido tiene varias pistas de audio o subtítulos (por ejemplo, un MKV), podrás elegirlas:

- En iPhone y iPad, con el menú **Audio y subtítulos**. Las secciones son **Audio** (solo si hay más de una pista) y **Subtítulos**, con la opción **Desactivados**. La pista activa lleva una marca.
- En Apple TV, deslizando hacia arriba en películas y episodios, que abre la hoja **Audio y subtítulos**.
- Si una pista no tiene nombre, aparece como **Pista N**.

> El menú de pistas solo aparece cuando el contenido tiene pistas disponibles, y solo funciona con el motor **VLC**. Con AVPlayer (HLS y MP4 por defecto) no se ofrece este menú. Si necesitas elegir pistas en un MP4, pon **Motor** en **VLC (más formatos)** en [Ajustes](#ajustes).

#### Motores de reproducción

StreamAura incluye dos motores y elige uno según el formato:

| Motor | Para qué | Limitaciones |
|---|---|---|
| **AVPlayer** | HLS (`m3u8`) y MP4. | Admite imagen en imagen y AirPlay. No reproduce TS crudo, MKV ni AVI. |
| **VLC** | TS crudo, MKV, AVI y otros formatos; SMB y NFS; direcciones sin extensión. | Sin imagen en imagen ni AirPlay de vídeo. |

En **Automático** (el valor por defecto) la app usa AVPlayer para HLS y MP4 y VLC para el resto, y cambia sola al otro motor si el primero falla. Las bibliotecas SMB y NFS, y las direcciones WebDAV con usuario, siempre usan VLC. Puedes forzar el motor en [Ajustes](#ajustes).

#### Carga, reintentos y errores

- Mientras carga ves una rueda y el nombre del contenido. Cada intento espera hasta 15 segundos.
- Si falla, la app reintenta hasta tres veces con pausas crecientes y prueba con el otro motor. Si el directo se corta a mitad, intenta reconectar hasta tres veces.
- Si sigue sin funcionar, ves un triángulo naranja, el nombre, el motivo y el botón **Reintentar**. En cuentas Xtream se añade: *Comprueba que la cuenta no esté reproduciendo en otro dispositivo: algunas permiten una sola conexión.*

| Mensaje | Significado |
|---|---|
| El canal tarda demasiado en responder. | El servidor no contestó a tiempo. |
| No se pudo reproducir este canal. / No se pudo reproducir el stream. | El stream no se pudo abrir. |
| Se interrumpió la reproducción. | La reproducción se cortó. |
| La dirección del canal no es válida. | La dirección guardada no es utilizable. |
| Faltan las credenciales de la cuenta. | Las credenciales de la cuenta Xtream ya no están en el llavero. |
| No se puede iniciar la reproducción. | No hay motor disponible; pulsa **Cerrar**. |

> En la ficha de una película, algunos formatos (MKV, AVI, TS…) muestran el aviso *Formato MKV: todavía no es compatible.* aunque VLC suele poder reproducirlos. Es un texto heredado: pulsa **Reproducir** igualmente.

### Ajustes

Abre **Ajustes** con el icono de engranaje de la pantalla **Fuentes**. Tiene tres secciones. Los cambios se aplican al momento y se guardan en el dispositivo; no hay botón de guardar.

#### Reproducción

| Ajuste | Opciones | Para qué sirve |
|---|---|---|
| **Motor** | **Automático** (por defecto), **AVPlayer (imagen en imagen, AirPlay)**, **VLC (más formatos)** | Elige el motor que se prueba primero. Con **Automático**, AVPlayer reproduce HLS y MP4 y VLC el resto. Si el motor elegido falla, la app prueba con el otro. Ver [Reproductor](#reproductor). |
| **Búfer de red de VLC** | 0,8 s, **1,5 s** (por defecto), 3,0 s, 5,0 s | Cuánto contenido precarga VLC. Un búfer mayor reduce los cortes en conexiones lentas, pero retrasa el inicio. Solo afecta al motor VLC. |

> Las bibliotecas SMB y NFS y las direcciones WebDAV con usuario se reproducen siempre con VLC, elijas el motor que elijas.

#### Almacenamiento

| Elemento | Qué hace |
|---|---|
| **Caché de imágenes** | Muestra cuánto ocupan en disco los logos y pósters descargados. |
| **Borrar caché de imágenes** | Vacía esa caché. Las imágenes se vuelven a descargar cuando hacen falta. |
| **Borrar progreso de visionado** | Pide confirmación (**¿Borrar el progreso de todo lo que has visto?**, botones **Borrar progreso** y **Cancelar**) y borra el progreso de **todas** las películas y episodios, de todas las fuentes y de tu biblioteca. Vacía **Continuar viendo**. |

La caché de imágenes se limita sola a unos 300 MB: al abrir la app se borran las imágenes más antiguas si se supera ese tamaño.
#### Acerca de

| Elemento | Qué muestra |
|---|---|
| **Versión** | Versión y compilación de la app, p. ej. `1.0 (2)`. |
| **Avisos legales** | Dos textos: **VLCKit** (la app usa VLCKit y libVLC de VideoLAN bajo licencia LGPL 2.1 o posterior, con enlaces a **Código fuente de VLCKit** y **Licencia LGPL 2.1**) y **Contenido** (StreamAura es un reproductor y no incluye ni proporciona canales, listas ni cuentas). |

#### Lo que no hay en Ajustes

No existen ajustes de idioma (se usa el del dispositivo), de tema (siempre oscuro), de control parental, de sincronización ni de analítica. Las fuentes y los servidores se gestionan desde **Fuentes**, no desde aquí.

### Datos y privacidad

StreamAura no tiene servidores propios, cuentas ni publicidad. Todo lo que configuras se guarda en tu dispositivo. La política completa está en la [página de privacidad](https://saraiba.eu/privacy/streamaura).

#### Qué se guarda y dónde

| Dato | Dónde |
|---|---|
| Fuentes, canales, películas, series y favoritos | Base de datos local de la app, en tu dispositivo. |
| Progreso de visionado | Base de datos local. |
| Contraseñas de cuentas Xtream, SMB, WebDAV y sesiones de Jellyfin y Plex | Llavero de Apple (Keychain), nunca en la base de datos ni en los registros. |
| Archivos M3U que añades | Una copia dentro de la app. |
| Logos, pósters y miniaturas | Caché en el dispositivo (ver [Ajustes](#ajustes)). |
| Motor y búfer elegidos | Preferencias de la app. |

La app guarda las direcciones de tus listas y servidores, pero las direcciones de reproducción de Xtream no llevan tu usuario y contraseña: se construyen al reproducir con las credenciales del llavero.

#### Analítica y cuentas

- No hay analítica: la app no te pide consentimiento porque no recoge datos de uso.
- No hay registro ni inicio de sesión en StreamAura. Los únicos inicios de sesión son los de tus propios servidores (Xtream, Jellyfin, Plex, SMB, WebDAV).
- La app solo se conecta a las direcciones que tú añades.

#### Sin sincronización ni copia

- **No hay sincronización con iCloud** ni entre dispositivos. Tus fuentes, favoritos y progreso son de cada dispositivo.
- **No hay exportar ni importar** copias de tus datos. En otro dispositivo tendrás que volver a añadir tus fuentes.
- Si la app no puede abrir su base de datos, verás en **Fuentes** el aviso naranja **No se pudo abrir la base de datos. Los datos no se guardarán.** La app trabaja en modo temporal: lo que añadas se perderá al cerrarla. Reinicia el dispositivo o actualiza la app.

#### Borrar tus datos

- **Una fuente:** mantén pulsada su tarjeta y elige **Eliminar**. Borra sus canales, favoritos, progreso, credenciales y la copia del archivo.
- **Un servidor de la biblioteca:** menú de **Mi biblioteca** > **Eliminar nombre**. Los archivos de tu NAS no se tocan.
- **Todo el progreso:** **Ajustes** > **Borrar progreso de visionado**.
- **Imágenes en caché:** **Ajustes** > **Borrar caché de imágenes**.
- **Todo:** desinstala la app.

> En Apple TV el almacenamiento local puede ser purgado por el sistema cuando falta espacio. Si pasa, vuelve a añadir tus fuentes.

### Preguntas frecuentes

#### ¿StreamAura incluye canales o listas?

No. Es un reproductor: tú añades tus propias fuentes (listas M3U/M3U8, cuentas Xtream Codes o tu NAS). La app no incluye, aloja ni recomienda contenido.

#### No veo ninguna fuente / la pantalla está vacía

Es lo normal en el primer arranque. Pulsa **Añadir fuente** o **+**. Ver [Primeros pasos](#primeros-pasos).

#### No puedo elegir un archivo M3U en Apple TV

En Apple TV solo están **Lista por URL** y **Xtream Codes**. Aloja la lista en una dirección web o añádela desde un iPhone o iPad.

#### Mi lista se queda en «Importando…» o muestra un triángulo naranja

Mira el texto bajo el nombre: indica el motivo (ver la tabla de errores en [Listas IPTV y cuentas Xtream](#listas-iptv-y-cuentas-xtream)). Con listas muy grandes la importación puede tardar; el contador **Importando… N canales** sube mientras trabaja. Para reintentar, mantén pulsada la tarjeta y elige **Actualizar**.

#### Mi proveedor cambió la lista y no veo los cambios

No hay actualización automática. Mantén pulsada la fuente y elige **Actualizar**. En una fuente de **Archivo M3U**, **Actualizar** relee la copia interna: elimínala y vuelve a añadir el archivo.

#### Faltan canales, películas o series en mi cuenta Xtream

Algunos proveedores publican en su API menos contenido que en la lista M3U. Elimina la fuente y vuelve a añadirla como **Lista por URL**; si la app te ofrece **Se ha detectado una cuenta Xtream**, elige **Mantener como lista M3U**.

#### No puedo editar una fuente o un servidor

Correcto: no se pueden editar. Elimínalo (mantén pulsado > **Eliminar**) y créalo de nuevo con los datos correctos.

#### ¿Para qué sirve Desactivar?

Solo pone un icono de pausa en la tarjeta. En esta versión no oculta la fuente ni cambia su comportamiento.

#### Solo veo 3000 canales o 600 películas

Las listas muestran como máximo 3000 canales y 600 películas o series a la vez. Usa la búsqueda para encontrar el resto.

#### Un canal no se reproduce

Mensajes y acciones en [Reproductor](#reproductor). Prueba **Reintentar**, y si tu cuenta permite una sola conexión, comprueba que no esté en uso en otro dispositivo. También puedes cambiar el **Motor** en [Ajustes](#ajustes).

#### No tengo imagen en imagen ni AirPlay

Solo funcionan con el motor AVPlayer (HLS y MP4). Con VLC (TS, MKV, AVI, SMB, NFS) no están disponibles. Puedes probar con **Motor** en **AVPlayer (imagen en imagen, AirPlay)**, aunque los formatos que AVPlayer no entiende pasarán igualmente a VLC.

#### No puedo cambiar de audio o subtítulos

El menú solo aparece cuando el contenido tiene pistas y solo con VLC. Para un MP4 reproducido con AVPlayer, pon **Motor** en **VLC (más formatos)**. En Apple TV desliza hacia arriba durante una película o episodio.

#### Mi NAS no se encuentra o falla la lectura

Comprueba que dispositivo y NAS están en la misma red, que has concedido el permiso de **red local** y que la dirección, el recurso compartido y las credenciales son correctos. En NFS, el NAS debe permitir la conexión desde tu dispositivo. Mira el estado en **Estado de servidores**. Más en [Mi biblioteca (NAS)](#mi-biblioteca-nas).

#### Mi biblioteca muestra nombres raros o no agrupa una serie

Los nombres se deducen del archivo y de las carpetas. Usa nombres como `Serie S01E02.mkv` o `Serie/Temporada 2/05 - Título.mkv`. Después pulsa **Actualizar**.

#### Jellyfin o Plex dicen que la sesión ha caducado

Elimina el servidor y añádelo otra vez con tu usuario y contraseña.

#### ¿Se sincronizan mis fuentes y favoritos entre mis dispositivos?

No. No hay sincronización ni copia de seguridad propia. Ver [Datos y privacidad](#datos-y-privacidad).

#### ¿Hay guía de programación (EPG)?

No. La app no muestra la programación de los canales.

#### ¿Recoge la app datos de uso?

No. Ver la [política de privacidad](https://saraiba.eu/privacy/streamaura).
