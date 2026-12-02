---
# GENERADO por scripts/sync-vault.mjs desde notes/projects/apps/thinkdeck-study.md. No editar: se sobrescribe.
title: "ThinkDeck Study"
slug: "thinkdeck-study"
summary: "App iOS para estudiar flashcards con sistema de repetición espaciada, diseño glassmorphism y soporte multilingüe."
status: "activo"
platform: "iOS / iPadOS"
repoUrl: "https://github.com/polidisio/flashcard-study"
appStoreUrl: "https://apps.apple.com/app/id6760126151"
privacyUrl: "https://saraiba.eu/privacy"
icon: "/images/projects/thinkdeck-study/icon.png"
order: 5
---

## Características

- Sistema de Repetición Espaciada (SRS) para optimizar el aprendizaje
- Crear, editar y organizar mazos de tarjetas
- Diseño Glassmorphism con colores personalizables
- Importar mazos desde archivos CSV y Excel
- Estadísticas de progreso (nivel, precisión, correctas/incorrectas)
- Modos de estudio: Todas las tarjetas y Para hoy (pendientes primero)
- Multilingüe: inglés, español, francés y alemán
- Compatible con iPhone y iPad

## Manual

### Primeros pasos

ThinkDeck Study es una app para estudiar con **tarjetas (flashcards)** organizadas en **mazos**. Cada tarjeta tiene un frente (pregunta) y un reverso (respuesta); tú la das la vuelta, decides si acertaste y la app programa cuándo volver a verla con un sistema de repetición espaciada. No hay cuentas ni registro: abres la app y estudias.

> **Importante, estado actual de la app:** al iniciar, la app vuelve a cargar siempre sus cuatro mazos de ejemplo. Los mazos que crees o importes, las tarjetas que añadas o edites y tus estadísticas **no se conservan al cerrar y volver a abrir la app** (puedes usarlos mientras la app siga abierta). Los detalles están en [Datos y almacenamiento](#datos-y-almacenamiento).

#### Requisitos

- iPhone o iPad con iOS/iPadOS 17.0 o posterior.
- La app está en español, inglés, francés y alemán, y usa el idioma de tu dispositivo.
- No necesita conexión a internet ni permisos especiales (no pide acceso a fotos, micrófono, notificaciones ni ubicación).
- La app siempre se muestra en **modo claro**, aunque tu dispositivo esté en modo oscuro. En iPhone solo funciona en vertical; en iPad gira a cualquier orientación.

#### Primer arranque

No hay pantalla de bienvenida ni solicitud de permisos. Al abrir la app verás **Mis Mazos** con cuatro mazos de ejemplo de 10 tarjetas cada uno:

| Mazo | Color |
|---|---|
| Vocabulary | Rojo |
| History | Azul |
| Science | Verde |
| Languages | Morado |

Los nombres y el contenido de estos mazos están en inglés, en todos los idiomas de la app.

#### Recorrido por la app

La app tiene una sola pantalla principal, **Mis Mazos**, sin barra de pestañas:

| Elemento | Para qué sirve |
|---|---|
| Título **Mis Mazos** | Debajo muestra el total, por ejemplo «4 mazos • 40 tarjetas». |
| Campo **Buscar mazos** | Filtra la lista por nombre. |
| Botón de importar (flecha hacia abajo, arriba a la izquierda) | Crea un mazo desde un archivo CSV o Excel. Ver [Importar mazos](#importar-mazos). |
| Botón **+** (arriba a la derecha) | Crea un mazo nuevo. Ver [Mazos](#mazos). |
| Cada mazo de la lista | Al tocarlo se abre la pantalla de estudio de ese mazo. |

No hay pantalla de ajustes. Para estudiar, ve a [Estudiar](#estudiar).

#### Primera sesión de estudio en un minuto

1. Toca un mazo, por ejemplo *Vocabulary*.
2. Toca la tarjeta para darle la vuelta y ver la respuesta.
3. Toca **Correctas** si acertaste o **Incorrectas** si fallaste.
4. La app pasa a la siguiente tarjeta y programa cuándo volverás a verla.
5. Toca **Hecho** para salir.

### Mazos

Un mazo es una colección de tarjetas con un nombre y un color. Todos se gestionan desde **Mis Mazos**.

> Recuerda: ahora mismo los mazos que creas no sobreviven a cerrar la app. Ver [Datos y almacenamiento](#datos-y-almacenamiento).

#### Crear un mazo

1. En **Mis Mazos** toca el botón **+** (arriba a la derecha).
2. En **Nuevo Mazo**, escribe el nombre en **Nombre del Mazo** (*Ingresa el nombre del mazo*).
3. Elige un **Color** entre los 11 disponibles: rojo, naranja, amarillo, verde, menta, turquesa, azul, índigo, morado, rosa y marrón. El predeterminado es azul.
4. Toca **Guardar**. El botón está desactivado mientras el nombre esté vacío. **Cancelar** descarta el mazo.

El mazo nuevo aparece al final de la lista y empieza vacío. Para añadir tarjetas, mira [Tarjetas](#tarjetas).

#### Qué muestra cada mazo

Cada mazo de la lista tiene una barra de su color, el nombre y el número de tarjetas (por ejemplo «10 tarjetas»). El color se usa también en la pantalla de estudio.

#### Buscar mazos

Escribe en **Buscar mazos** para filtrar por nombre (sin distinguir mayúsculas). Solo se busca en el nombre del mazo, no en las tarjetas.

> **Problema conocido:** mientras hay un texto en el buscador, las acciones sobre un mazo (abrirlo, renombrarlo, eliminarlo) pueden aplicarse a otro mazo de la lista completa, porque la app usa la posición en la lista filtrada. Borra la búsqueda antes de abrir, renombrar o eliminar un mazo.

#### Renombrar o eliminar un mazo

Mantén pulsado un mazo para abrir su menú contextual:

| Opción | Efecto |
|---|---|
| **Renombrar** | Abre una hoja con **Nombre del Mazo**. **Guardar** aplica el cambio (desactivado si el nombre está vacío); **Cancelar** lo descarta. |
| **Eliminar** | Borra el mazo con todas sus tarjetas y estadísticas. |

> **Eliminar** no pide confirmación y no se puede deshacer. El color de un mazo no se puede cambiar después de crearlo.

### Tarjetas

Las tarjetas se gestionan desde la pantalla de estudio del mazo (toca un mazo para abrirla).

#### Añadir una tarjeta

1. Abre un mazo. Si está vacío verás **No Hay Tarjetas en el Mazo** y el botón **Añadir Primera Tarjeta**.
2. En un mazo con tarjetas, usa el botón **+** de la barra superior o el botón **Añadir Tarjeta** bajo la tarjeta.
3. Rellena **Frente (Pregunta)** (*Ingresa la pregunta*) y **Reverso (Respuesta)** (*Ingresa la respuesta*). Cada campo admite varias líneas.
4. Toca **Añadir**. Está desactivado hasta que ambos campos tengan texto. **Cancelar** descarta la tarjeta.

La tarjeta nueva se añade al final del mazo.

> Las tarjetas son **solo de texto**. El modelo de datos prevé imágenes y audio, pero la app no ofrece ninguna forma de añadirlos, ni al crear tarjetas ni al importar.

#### Editar una tarjeta

Hay dos formas:

- Mantén pulsada la tarjeta y elige **Editar Tarjeta**.
- Toca el botón **Editar** bajo la tarjeta.

En la hoja **Editar Tarjeta** cambia el frente y el reverso. Toca **Hecho** para guardar y cerrar. No hay botón de cancelar: los cambios se guardan al pulsar **Hecho**.

> **Problema conocido:** el botón **Editar** abre la tarjeta en esa posición del mazo completo. En el modo **Para Hoy**, donde las tarjetas se reordenan, puede abrir una tarjeta distinta de la que ves. Para estar seguro, usa el menú de mantener pulsado sobre la tarjeta.

#### Eliminar una tarjeta

- Mantén pulsada la tarjeta y elige **Eliminar Tarjeta**, o
- abre **Editar Tarjeta** y toca **Eliminar**.

> No se pide confirmación y no se puede deshacer.

#### Límites

- No hay editor de varias tarjetas ni reordenación manual.
- Para crear muchas tarjetas de una vez, usa [Importar mazos](#importar-mazos).
- No se puede mover una tarjeta de un mazo a otro.

### Estudiar

Toca un mazo en **Mis Mazos** para abrir su pantalla de estudio. Se abre como una hoja encima de la lista; se cierra con **Hecho**.

#### La pantalla de estudio

De arriba abajo:

- **Hecho** (arriba a la izquierda), y a la derecha el icono de gráfico (estadísticas del mazo) y **+** (añadir tarjeta).
- Un selector con dos modos de estudio (ver más abajo).
- El contador **Tarjeta X de Y**.
- La tarjeta, con el color del mazo.
- Debajo de la tarjeta, cinco insignias con los datos de esa tarjeta: **Nivel**, **Precisión**, **Estudiadas**, **Correctas** e **Incorrectas**.
- Los botones de valoración, las flechas de navegación y los botones **Añadir Tarjeta** y **Editar**.

#### Una sesión paso a paso

1. Lee el frente de la tarjeta e intenta recordar la respuesta.
2. Toca la tarjeta para darle la vuelta (*Toca la tarjeta para ver la respuesta*).
3. Valora tu respuesta con uno de los dos botones:

| Botón | Cuándo usarlo | Qué hace |
|---|---|---|
| **Incorrectas** (rojo, con una X) | No la sabías o fallaste. | Cuenta como fallo, baja el nivel de la tarjeta y la programa para volver a verla en 1 día. |
| **Correctas** (verde, con un check) | La sabías. | Cuenta como acierto, sube el nivel y alarga el intervalo hasta la próxima revisión. |

4. La app pasa a la siguiente tarjeta automáticamente.

En iPhone, los botones de valoración solo aparecen después de dar la vuelta a la tarjeta. En iPad están siempre visibles. La fórmula exacta está en [Repetición espaciada](#repetición-espaciada).

> Solo hay dos valoraciones. No existen botones como «Difícil» o «Fácil».

#### Modos de estudio

El selector de la parte superior tiene dos opciones. En la práctica sus etiquetas se muestran en inglés, **All Cards** y **Due Today** (en español, *Todas las Tarjetas* y *Para Hoy*).

| Modo | Qué muestra |
|---|---|
| **All Cards** | Todas las tarjetas del mazo, en el orden en que están en el mazo (no se barajan). |
| **Due Today** | Todas las tarjetas del mazo ordenadas por prioridad: primero las que tocan repasar (las nuevas y las vencidas, las más atrasadas antes) y después las que aún no tocan. |

> **Limitación:** **Due Today** no oculta las tarjetas que todavía no tocan; solo las pone al final. Que una tarjeta ya no toque hoy no la saca de la sesión. El orden también se recalcula después de cada valoración (la tarjeta que acabas de valorar pasa al final), por lo que al avanzar puedes saltarte alguna tarjeta. Si ocurre, usa las flechas para volver.

#### Navegar sin valorar

Las flechas izquierda y derecha bajo la tarjeta van a la tarjeta anterior o siguiente sin valorar. Se desactivan en la primera y la última tarjeta. Al valorar la última tarjeta, la sesión vuelve a la primera: no hay pantalla de fin de sesión. Para terminar, toca **Hecho**.

#### Atajos y gestos

- **Tocar** la tarjeta: darle la vuelta.
- **Mantener pulsada** la tarjeta: menú con **Editar Tarjeta** y **Eliminar Tarjeta**.
- Estadísticas del mazo: icono de gráfico. Ver [Estadísticas](#estadísticas).

### Repetición espaciada

ThinkDeck Study programa cada tarjeta con un algoritmo de la familia SM-2 (el de la mayoría de apps de flashcards). Esta página describe exactamente lo que hace la app.

#### Datos que guarda cada tarjeta

Para cada tarjeta que valoras, la app guarda tres valores:

| Dato | Valor inicial | Significado |
|---|---|---|
| Repeticiones | 0 | Aciertos seguidos desde el último fallo. |
| Factor de facilidad | 2,5 | Cuánto crece el intervalo en cada acierto. Nunca baja de 1,3. |
| Intervalo | 0 | Días hasta la próxima revisión. |

#### Qué pasa al valorar

Solo hay dos botones, y cada uno aplica una calidad interna fija:

| Botón | Intervalo nuevo | Repeticiones | Factor de facilidad |
|---|---|---|---|
| **Correctas** | Si llevaba 0 repeticiones: 1 día. Con 1: 6 días. Con 2 o más: intervalo anterior × factor de facilidad (se redondea hacia abajo). | +1 | No cambia. |
| **Incorrectas** | 1 día. | Vuelve a 0. | Baja 0,32 (con mínimo de 1,3). |

La próxima revisión se calcula como el momento actual más el intervalo en días.

##### Ejemplo

Una tarjeta nueva que aciertas siempre, con el factor 2,5:

| Acierto n.º | Intervalo |
|---|---|
| 1 | 1 día |
| 2 | 6 días |
| 3 | 15 días |
| 4 | 37 días |
| 5 | 92 días |

Si fallas, el intervalo vuelve a 1 día, las repeticiones a 0 y el factor baja a 2,18. Los aciertos siguientes crecen más despacio (1, 6, 13, 28...).

#### Cuándo «toca» una tarjeta

Una tarjeta toca si nunca la has valorado o si su fecha de próxima revisión ya pasó. El modo **Due Today** pone esas tarjetas primero. Ver [Estudiar](#estudiar).

#### Nivel, precisión y dominio

Aparte del calendario de repasos, cada tarjeta tiene un **Nivel** de 0 a 10 que solo sirve para las estadísticas:

- Empieza en 0.
- **Correctas** suma 1 (máximo 10).
- **Incorrectas** resta 1, pero nunca baja de 1 una vez estudiada.
- Una tarjeta cuenta como **Mastered/Dominada** cuando su nivel es 6 o más.
- La **Precisión** es aciertos entre veces estudiada, en porcentaje.

> El nivel no influye en el calendario de repasos: este depende solo de las repeticiones, el factor de facilidad y el intervalo.

#### Límites

- No hay límite diario de tarjetas nuevas ni de repasos.
- No hay recordatorios ni notificaciones: la app no te avisa de que toca estudiar.
- No se puede ajustar el factor inicial ni los intervalos.
- Las calidades «Difícil» y «Fácil» existen en el código pero no hay botones para usarlas.

### Estadísticas

Cada mazo tiene su propia pantalla de estadísticas. Ábrela desde la pantalla de estudio con el icono de gráfico de barras (arriba a la derecha). Se cierra con **Hecho**. El botón de flechas circulares actualiza los datos.

> Algunas etiquetas de esta pantalla se muestran siempre en inglés, aunque la app esté en otro idioma.

#### Resumen

Cuatro recuadros:

| Recuadro | Qué cuenta |
|---|---|
| **Total Cards** | Número de tarjetas del mazo. |
| **Mastered** | Tarjetas con nivel 6 o más. Ver [Repetición espaciada](#repetición-espaciada). |
| **Avg. Precision** | Media de la precisión de las tarjetas que ya has estudiado (las no estudiadas no cuentan). Verde desde 75 %, naranja de 50 a 75 %, rojo por debajo. |
| **Sessions** | Contador de actividad del mazo (ver aviso). |

> **Sessions** no son sesiones reales. Aumenta cada vez que valoras una tarjeta y también cada vez que tocas **Hecho** en la pantalla de estudio, aunque no hayas estudiado nada.

#### Study Streak (racha)

Muestra los días de racha con una llama y la fecha de **Last studied**. La racha sube en 1 cuando estudias entre uno y dos días después de la última vez (contados en tramos de 24 horas), y vuelve a 1 si pasan más de dos días. Estudiar varias veces el mismo día no la cambia.

#### Card Statistics

Lista de todas las tarjetas del mazo, de la más estudiada a la menos. Cada fila muestra el frente, el reverso y a la derecha el nivel (**Lv**), el porcentaje de precisión y las veces estudiada. Los colores del nivel: rojo de 0 a 3, naranja de 4 a 6, verde de 7 a 9 y turquesa oscuro con 10.

#### Estadísticas en la pantalla de estudio

Bajo cada tarjeta ves sus cinco datos: **Nivel**, **Precisión**, **Estudiadas**, **Correctas** e **Incorrectas**.

#### Restablecer estadísticas

El código incluye un aviso de **Restablecer Estadísticas** (*¿Estás seguro de que quieres restablecer todas las estadísticas de este mazo? Esta acción no se puede deshacer.*), pero la pantalla no tiene ningún botón que lo abra. Por ahora no puedes restablecer las estadísticas desde la app.

> Las estadísticas, como el resto de datos, ahora mismo no se conservan al cerrar la app. Ver [Datos y almacenamiento](#datos-y-almacenamiento).

### Importar mazos

Puedes crear un mazo a partir de un archivo **CSV** o **Excel (.xlsx)**. Siempre se crea un mazo nuevo; no se puede añadir tarjetas a un mazo existente.

#### Preparar el archivo

Cada fila es una tarjeta: la **primera columna** es el frente (pregunta) y la **segunda** el reverso (respuesta). Se ignoran las demás columnas.

| front | back |
|---|---|
| Hello | Hola |
| Thank you | Gracias |

- Si la primera fila contiene «front» o «question» (en CSV) o «front» en su primera celda (en Excel), se toma como cabecera y se omite.
- Las filas con el frente o el reverso vacío se omiten.

##### CSV

- Debe estar codificado en **UTF-8**.
- El separador se detecta por la primera línea: coma, punto y coma o tabulador.
- Puedes envolver los textos entre comillas dobles para incluir el separador dentro del texto.
- Cada tarjeta debe ocupar una sola línea: no se admiten saltos de línea dentro de una celda.
- Se quitan las comillas simples y dobles al principio y al final de cada texto.

##### Excel (.xlsx)

- Solo se lee la **primera hoja**.
- Funciona bien con celdas de texto simple. Evita formatos enriquecidos dentro de una celda y celdas vacías entre el frente y el reverso, porque pueden desplazar las columnas.

#### Importar

1. En **Mis Mazos** toca el botón de importar (flecha hacia abajo, arriba a la izquierda).
2. Escribe el **Nombre del Mazo**.
3. Elige el formato en el menú: **CSV** o **Excel**.
4. Toca **Seleccionar Archivo** y elige el archivo.
5. Revisa la vista previa: verás cuántas tarjetas están listas y las tres primeras.
6. Toca **Import**. El botón está desactivado sin nombre o sin tarjetas.

El mazo se crea en color azul, que no se puede cambiar después.

> Varias etiquetas de esta pantalla se muestran en inglés (por ejemplo **Import**, **Preview**, **No cards loaded**).

#### Errores frecuentes

| Mensaje | Qué hacer |
|---|---|
| No cards found | El archivo no tiene filas con dos columnas con texto. Revisa el formato. |
| No cards found. Ensure Excel has 'front' and 'back' columns. | Igual, para un archivo Excel. |
| Cannot find sheet in Excel file | El archivo no es un .xlsx válido o no tiene hoja 1. |
| Un error del sistema al leer el archivo | Comprueba que el archivo es UTF-8 (CSV) y que el formato elegido coincide con el archivo. |

#### Lo que no hay

- No hay exportación de mazos ni copia de seguridad.
- No se importan imágenes ni audio, ni mazos de otras apps (por ejemplo, Anki).

### Datos y almacenamiento

#### Dónde se guardan tus datos

ThinkDeck Study funciona sin cuenta ni conexión. La app guarda tres archivos en la carpeta de documentos de la app, dentro de tu dispositivo:

| Archivo | Contenido |
|---|---|
| `decks.json` | Mazos y tarjetas. |
| `progress.json` | Programación de repasos (repeticiones, factor de facilidad, intervalo, próxima fecha). |
| `stats.json` | Estadísticas de tarjetas y mazos. |

La app no usa iCloud, no tiene sincronización entre dispositivos, no tiene servidores propios y no envía datos a ningún sitio. Tampoco incluye analítica ni publicidad. Si usas copia de seguridad del dispositivo (iCloud o Finder), esos archivos van incluidos como el resto de datos de la app. Consulta la [política de privacidad](https://saraiba.eu/privacy).

#### Los datos no se conservan entre sesiones

> **Limitación importante:** al iniciar, la app recrea siempre los cuatro mazos de ejemplo (*Vocabulary*, *History*, *Science*, *Languages*) y sobrescribe `decks.json` con ellos. En la práctica, cada vez que cierras la app por completo y la vuelves a abrir:
>
> - Los mazos que hayas creado o importado desaparecen.
> - Las tarjetas que hayas añadido, editado o eliminado en los mazos de ejemplo vuelven a su estado original.
> - Las estadísticas y el calendario de repasos se pierden, porque están ligados a identificadores que cambian en cada arranque.

Mientras la app sigue abierta, todo funciona con normalidad y se guarda en los archivos. Si cambias de app y vuelves, normalmente sigue todo, pero si iOS cierra la app para liberar memoria, al volver verás los mazos de ejemplo.

Hasta que se corrija, usa la app para sesiones de estudio puntuales. Si importas un mazo, conserva siempre el archivo original para poder volver a importarlo.

#### Eliminar tus datos

- Un mazo: mantenlo pulsado y elige **Eliminar** (sin confirmación).
- Todo: desinstala la app. Esto borra sus archivos del dispositivo.

No hay exportación ni restauración de copias desde la app.

#### Idioma y aspecto

- El idioma sigue el de tu dispositivo (español, inglés, francés o alemán).
- La app siempre usa el tema claro.

### Preguntas frecuentes

#### Mis mazos o mi progreso han desaparecido

Es una limitación actual de la app: al abrirla se recargan siempre los cuatro mazos de ejemplo y se pierden los mazos propios y las estadísticas. Ver [Datos y almacenamiento](#datos-y-almacenamiento). Si tienes el archivo CSV o Excel original, puedes volver a [importarlo](#importar-mazos).

#### ¿Puedo añadir imágenes o audio a una tarjeta?

No. Las tarjetas son solo de texto; la app no tiene ningún botón para adjuntar imágenes ni audio.

#### ¿Hay botones «Difícil» y «Fácil»?

No. Solo existen **Correctas** e **Incorrectas**. Ver [Repetición espaciada](#repetición-espaciada).

#### «Due Today» me muestra todas las tarjetas

Es lo esperado hoy: ese modo reordena todo el mazo (primero las que tocan) pero no oculta las demás. Ver [Estudiar](#estudiar).

#### No puedo cambiar el color de un mazo ni mover tarjetas entre mazos

Correcto: el color se elige al crear el mazo y solo se puede cambiar el nombre. Para cambiar algo más, crea un mazo nuevo.

#### Eliminé un mazo o una tarjeta por error

No hay confirmación ni deshacer. Si el mazo viene de un archivo, vuelve a importarlo.

#### No puedo restablecer las estadísticas

La pantalla de estadísticas no tiene botón para ello en esta versión. Ver [Estadísticas](#estadísticas).

#### Al buscar un mazo se abre otro

Es un fallo conocido: con texto en el buscador, las acciones pueden afectar a otro mazo. Borra la búsqueda antes de abrir, renombrar o eliminar.

#### La importación falla o salen tarjetas descolocadas

Comprueba que el CSV está en UTF-8, que cada tarjeta ocupa una línea y que hay dos columnas (frente y reverso). En Excel, usa la primera hoja y celdas de texto simples. Ver [Importar mazos](#importar-mazos).

#### Algunas etiquetas salen en inglés

Parte de la interfaz (el selector de modo, las insignias de estadísticas y la pantalla de importación) se muestra en inglés aunque el dispositivo esté en otro idioma.

#### ¿Me avisa la app de cuándo estudiar?

No. No hay notificaciones ni recordatorios, y la app no pide ningún permiso.

#### ¿Funciona en modo oscuro o sin conexión?

Sin conexión sí, siempre. Modo oscuro no: la app usa siempre el tema claro.

#### ¿Se sincroniza con otro dispositivo o con iCloud?

No. Los datos viven solo en el dispositivo.

#### ¿Qué datos se envían?

Ninguno. La app no usa red, cuentas ni analítica. Consulta la [política de privacidad](https://saraiba.eu/privacy).
