---
# GENERADO por scripts/sync-vault.mjs desde notes/projects/apps/llmbox.md. No editar: se sobrescribe.
title: "LLMBox"
slug: "llmbox"
summary: "Cliente de chat para tu servidor Ollama. Elige modelo, conversa y guarda el historial de tus conversaciones en el Mac. Solo habla con la URL que configures."
status: "en desarrollo"
platform: "macOS"
repoUrl: "https://github.com/polidisio/LocalAIChat"
privacyUrl: "https://saraiba.eu/privacy"
icon: "/images/projects/llmbox/icon.png"
order: 11
---

## Características

- Conecta con tu servidor Ollama (red local o este Mac)
- Selector de modelos leídos del servidor
- Historial de conversaciones guardado en tu Mac
- Renombrar, eliminar y exportar chats a JSON
- Icono en la barra de menús con chats recientes
- Sin cuentas ni analítica

## Capturas

![LLMBox - captura 1](/images/projects/llmbox/shot-1.png)
![LLMBox - captura 2](/images/projects/llmbox/shot-2.png)
![LLMBox - captura 3](/images/projects/llmbox/shot-3.png)

## Manual

### Primeros pasos

LLMBox es un cliente de chat para tu Mac que habla con un servidor de IA que ya tienes, como **Ollama**. La app no incluye ningún modelo ni ejecuta la IA: solo envía tus mensajes a tu servidor y muestra la respuesta. No hay cuentas ni registro.

#### Requisitos

- Un Mac con macOS 14.0 o posterior. Es la plataforma principal; existe también una versión de iPhone/iPad (iOS 17.0 o posterior) con muchas limitaciones, descrita en [LLMBox en iPhone y iPad](#llmbox-en-iphone-y-ipad).
- Un servidor **Ollama** accesible desde tu Mac, con al menos un modelo descargado.
- La interfaz está **solo en inglés**; no cambia con el idioma del sistema.

> LLMBox solo entiende la API propia de Ollama. No funciona con servidores que ofrecen únicamente la API compatible con OpenAI. Los detalles están en [Conectar con tu servidor](#conectar-con-tu-servidor).

#### Primer arranque

1. Abre LLMBox. Se abre una ventana de 1024 × 800 (mínimo 900 × 700) y aparece un icono de cerebro en la barra de menús.
2. La app intenta conectarse a la dirección guardada. La primera vez usa `http://192.168.1.172:11434`, una dirección de ejemplo que casi seguro no es la tuya, así que verás **Offline** en rojo.
3. Pulsa el engranaje de la esquina superior derecha para abrir **Settings**, escribe la URL de tu servidor en **AI Server URL** (por ejemplo `http://localhost:11434` si Ollama corre en el mismo Mac) y pulsa **Reconnect**.
4. Si la conexión funciona, el indicador pasa a **Online**, aparece el número de modelos y se selecciona automáticamente el primero de la lista. Pulsa **Done**.
5. Escribe en el campo **Ask anything...** y pulsa Enter.

#### Recorrido por la ventana

| Zona | Qué hay |
|---|---|
| Barra lateral azul, **Chats** | Lista de tus conversaciones y el botón **+** para crear una nueva. |
| Cabecera | Título **LocalAI**, estado **Online** / **Offline**, tiempo de la última respuesta (por ejemplo `27.9s`) y el engranaje de **Settings**. |
| Centro | Los mensajes. Sin ninguna conversación seleccionada ves **Start a conversation**. |
| Parte inferior | Campo **Ask anything...** y botón de enviar (avión de papel). |

Tus mensajes salen a la derecha en azul; las respuestas, a la izquierda en gris, con la hora debajo.

#### Qué no incluye (todavía)

Para evitar sorpresas, esto es lo que LLMBox **no** hace hoy:

- Un solo servidor: no hay lista de servidores ni perfiles.
- Sin autenticación (claves, tokens, cabeceras).
- Sin ajustes de modelo (temperatura, prompt de sistema, etc.).
- La respuesta no aparece palabra a palabra: llega entera al terminar.
- El modelo **no recuerda** lo hablado antes en la conversación.

Cada punto está explicado en [Conversar](#conversar) y en [Conectar con tu servidor](#conectar-con-tu-servidor). Qué sale de tu equipo: [Preguntas frecuentes](#preguntas-frecuentes).

### Conectar con tu servidor

Todo lo relativo al servidor y al modelo se configura en **Settings** (el engranaje de la cabecera). LLMBox guarda en tu Mac la dirección y el modelo elegido y los recuerda en el siguiente arranque.

#### Servidores compatibles

LLMBox usa la API nativa de **Ollama**: pide la lista de modelos a `/api/tags` y envía los mensajes a `/api/generate`.

| Servidor | ¿Funciona? |
|---|---|
| Ollama | Sí. |
| Servidores con API compatible con OpenAI (`/v1/...`) que no imitan la API de Ollama | No. |
| Otros servidores que sí imitan `/api/tags` y `/api/generate` | Debería, pero no está probado. |

> Aunque la ficha de la app menciona Gemma o Qwen, esos son **modelos** que puedes ejecutar dentro de Ollama, no servidores distintos.

No hay campo para claves ni tokens, así que no puedes usar un servidor que exija autenticación.

#### Poner la dirección del servidor

1. Abre **Settings** con el engranaje.
2. En **AI Server URL** escribe la dirección completa, con `http://` o `https://` y el puerto. Debajo se lee "Enter the URL of your AI server".
3. Pulsa **Reconnect**.
4. Pulsa **Done**.

Ejemplos:

| Dónde corre Ollama | URL |
|---|---|
| En el mismo Mac | `http://localhost:11434` |
| En otro equipo de tu red | `http://192.168.1.50:11434` (usa la IP de ese equipo) |

- Escribe la URL **sin barra final** y sin ruta (`/api/...`): la app añade ella el resto.
- Sin `http://` delante, la app no puede usar la dirección.
- Se admite `http` (sin cifrar), porque los servidores locales rara vez tienen certificado. Con `https` hace falta un certificado válido.

> La dirección solo se guarda al pulsar **Reconnect**. Si cierras con **Done** sin haberlo pulsado, el cambio se descarta. Reconnect guarda la URL aunque la conexión falle.

##### El servidor en otro equipo

Por defecto Ollama solo escucha en el propio equipo. Para usarlo desde otro Mac tienes que configurar Ollama (no LLMBox) para que acepte conexiones de la red, por ejemplo con la variable de entorno `OLLAMA_HOST=0.0.0.0`, y permitir el puerto 11434 en el cortafuegos. Consulta la documentación de Ollama.

#### Estado de la conexión

La cabecera muestra un punto y un texto:

| Indicador | Significa |
|---|---|
| Verde, **Online** | La última comprobación (`/api/tags`) tuvo éxito. |
| Rojo, **Offline** | Esa comprobación falló: dirección errónea, servidor apagado o sin red. |

El estado se comprueba **solo** al abrir la app, al abrir la ventana y al pulsar **Reconnect**. No se actualiza mientras chateas: si el servidor se cae después, seguirá en **Online**.

#### Elegir modelo

Al conectar, la app lee los modelos instalados en el servidor.

- En **Settings** aparece, bajo **Model**, el contador (por ejemplo "2 models") y un menú desplegable con los nombres, como `gemma4:e2b`.
- Si la app no tenía modelo guardado, elige el primero de la lista.
- Tu elección se recuerda entre arranques y se usa para todas las conversaciones. No se puede fijar un modelo distinto por conversación; para cambiar, vuelve a **Settings**.
- Si no hay modelos, verás "No models found" y un botón de flecha circular para reintentar. Descarga un modelo en Ollama (por ejemplo `ollama pull <modelo>`) y reintenta.

> LLMBox no comprueba que el modelo guardado siga existiendo. Si lo borras del servidor, los envíos fallarán sin mensaje; elige otro modelo en **Settings**.

### Conversar

#### Enviar un mensaje

1. Selecciona una conversación en la barra lateral o crea una con el botón **+** de **Chats**. Si no hay ninguna seleccionada y envías un mensaje, la app crea una sola.
2. Escribe en el campo **Ask anything...**.
3. Pulsa Enter o el botón de enviar (avión de papel). El botón está desactivado si el campo está vacío o si ya esperas una respuesta.

Tu mensaje aparece al instante a la derecha. Mientras el modelo trabaja ves tres puntos animados; cuando termina, la respuesta aparece a la izquierda y, en la cabecera, cuánto tardó (por ejemplo `27.9s`).

> Sin un modelo elegido, el envío no hace nada. Elige uno en **Settings** (ver [Conectar con tu servidor](#conectar-con-tu-servidor)).

#### Cómo llegan las respuestas

- **No hay streaming real.** La app espera a que el servidor termine la respuesta completa y entonces la muestra de golpe. Con modelos grandes o equipos lentos puede pasar mucho rato (el ejemplo de la captura tardó casi 28 segundos) viendo solo los puntos.
- **Tiempo máximo:** si el servidor no responde en 5 minutos, la petición se corta.
- **No hay botón para parar** una respuesta en macOS.
- Las respuestas se muestran como **texto plano**: no se interpretan Markdown ni bloques de código.

#### Memoria de la conversación

> Importante: cada mensaje se envía al modelo **solo**, sin los anteriores. El modelo no recuerda lo que dijiste antes en la misma conversación, aunque el historial se vea en pantalla.

Por eso conviene escribir cada pregunta de forma autocontenida (por ejemplo, "Resume este texto: ..." con el texto incluido) en lugar de "y qué pasa con el segundo punto?".

#### Sin prompts de sistema ni parámetros

No existe ningún campo para el prompt de sistema, la temperatura u otros parámetros: el modelo responde con su configuración por defecto en Ollama.

#### Qué ves cuando algo falla

La app **no muestra mensajes de error**. Si el servidor no responde o devuelve un error, el indicador de puntos desaparece, tu mensaje queda en pantalla y no llega respuesta. Mira [Preguntas frecuentes](#preguntas-frecuentes) para las causas habituales.

#### Acciones sobre los mensajes

En macOS no hay botones para copiar, editar, borrar ni regenerar un mensaje. Para quitar contenido, elimina la conversación entera (ver [Conversaciones y exportación](#conversaciones-y-exportación)).

### Conversaciones y exportación

#### Dónde se guardan

Las conversaciones se guardan solas, en cuanto envías o recibes un mensaje, en una base de datos SQLite local:

`~/Library/Application Support/LLMBox/localai.sqlite3`

No se sincronizan con iCloud ni con ningún otro servicio. La dirección del servidor y el modelo elegido se guardan aparte, en las preferencias de la app.

Al abrir LLMBox se selecciona automáticamente la conversación más reciente.

#### La barra lateral Chats

- **+** crea una conversación nueva y vacía, y la selecciona.
- Las conversaciones se ordenan de más a menos reciente.
- Clic en una para abrirla.
- La que está abierta se marca con una barra blanca a la izquierda.

##### Títulos

Una conversación nueva se llama "New Chat", pero en la lista se ve como los primeros 50 caracteres de tu primer mensaje (con "..." si es más largo). Para fijar un título propio, renómbrala.

##### Renombrar y eliminar

Haz clic derecho sobre una conversación para ver el menú:

| Opción | Qué hace |
|---|---|
| **Rename** | Abre la hoja **Rename Chat** con el campo **Chat name** y los botones **Cancel** y **Save**. |
| **Delete** | Elimina la conversación y todos sus mensajes. |

> **Delete** no pide confirmación y no se puede deshacer. Si no tienes una copia exportada, los mensajes se pierden.

#### Exportar

En **Settings**, el botón **Export Chats** guarda **todas** las conversaciones en un solo archivo.

1. Pulsa **Export Chats**.
2. En el cuadro de guardado, el nombre propuesto es `llmbox_export`. Elige carpeta y pulsa guardar.
3. Verás "Chats exported successfully!" durante dos segundos.

El archivo es JSON legible con, por cada conversación: id, título, fechas de creación y última modificación, y la lista de mensajes (id, rol `user`/`assistant`, texto y fecha). Las fechas son números (segundos desde el 1 de enero de 2001), no fechas escritas.

- No se puede exportar una sola conversación.
- No hay función de importar ni de restaurar.
- Si falla el guardado no aparece ningún aviso.

#### Icono de la barra de menús

El icono de cerebro de la barra de menús abre un panel con:

| Elemento | Qué hace |
|---|---|
| **Recent Chats** | Hasta 5 conversaciones recientes; clic abre la ventana en esa conversación. Sin ninguna, ves "No recent chats". |
| **New Chat** | Crea una conversación nueva y muestra la ventana. A su lado se muestra ⌘N. |
| **Show Window** | Muestra la ventana principal. |
| **Quit** | Cierra la app. |

Cerrar la ventana no cierra la app: sigue activa en la barra de menús. Para volver a verla, usa **Show Window** o haz clic en su icono del Dock.

> La lista **Recent Chats** se carga al abrir la app y no se actualiza sola: las conversaciones nuevas no aparecen hasta reiniciar. Tampoco se ha comprobado que ⌘N funcione como atajo de teclado; usa el botón **New Chat**.

### LLMBox en iPhone y iPad

El proyecto incluye una versión para iPhone y iPad (iOS/iPadOS 17.0 o posterior). Es una versión **mucho más limitada** que la de Mac y, tal como está, tiene un fallo grave: no se puede cambiar la dirección del servidor.

> En iPhone y iPad la dirección del servidor es siempre la que viene por defecto (`http://192.168.1.172:11434`) y la pantalla **Settings** no permite editarla. Solo es utilizable si tu servidor Ollama está justo en esa IP. Si no, no podrás conectar.

#### Pestañas

| Pestaña | Contenido |
|---|---|
| **Chat** | Lista de conversaciones; al tocar una se abre el chat con el botón **Chats** para volver. |
| **Models** | Lista de modelos del servidor; toca uno para elegirlo (marca de verificación). |
| **Settings** | **AI Server** (campo desactivado con un botón **Edit** que no hace nada), **Model** (elección de modelo) y **Status** (**Connected** / **Disconnected**). |

#### Qué sí funciona

- Escribir en **Type a message...** y enviar con la flecha hacia arriba o con Enter.
- Elegir modelo en **Models** o **Settings**.
- Borrar una conversación deslizando hacia la izquierda y pulsando **Delete** (sin confirmación).
- Mientras esperas aparece **Stop**.
- Las conversaciones se guardan en el propio dispositivo.

#### Limitaciones frente a Mac

- No se puede editar la URL del servidor ni hay **Reconnect**: la conexión se comprueba solo al abrir la app.
- Sin renombrar conversaciones: en la lista todas aparecen como "New Chat".
- Sin exportación.
- Sin icono de barra de menús (no existe en iOS).
- La respuesta completa aparece también en un recuadro bajo el campo de texto y no se limpia al terminar; se reemplaza al enviar el mensaje siguiente.
- El botón **Stop** oculta el indicador, pero la petición puede seguir en curso y la respuesta añadirse más tarde.
- No hay texto de permiso de "red local" en la app. Si iOS bloquea el acceso a tu red, revisa **Ajustes → Privacidad y seguridad → Red local**.

Todo lo demás (no hay memoria de la conversación, sin streaming real, sin mensajes de error) funciona igual que en Mac: ver [Conversar](#conversar).

### Preguntas frecuentes

#### Veo "Offline" en rojo

La app no pudo leer `/api/tags` en la dirección guardada. Revisa por orden:

1. ¿Es correcta la URL en **Settings → AI Server URL**, con `http://` y el puerto? Recuerda que la dirección inicial (`http://192.168.1.172:11434`) es de ejemplo.
2. ¿Está Ollama en marcha? Abre la URL en un navegador: debería responder "Ollama is running".
3. Si Ollama está en otro equipo, ¿acepta conexiones de la red y el cortafuegos deja pasar el puerto 11434? Ver [Conectar con tu servidor](#conectar-con-tu-servidor).
4. Pulsa **Reconnect**.
5. Si macOS pide permiso de acceso a la red local, acéptalo.

#### Escribo y no recibo respuesta

La app no muestra errores, así que mira las causas más comunes:

| Causa | Qué hacer |
|---|---|
| No hay modelo elegido | **Settings → Model**. Sin modelo, el mensaje ni se envía. |
| El modelo ya no existe en el servidor | Elige otro en **Settings**. |
| El servidor se apagó o cambió de red | Comprueba Ollama y pulsa **Reconnect**. |
| El modelo es lento o está cargándose | Espera: puede tardar minutos. Pasados 5 minutos la petición se corta. |

#### Las respuestas no aparecen palabra a palabra

Es así: la respuesta se muestra entera al terminar. Ver [Conversar](#conversar).

#### El modelo no recuerda lo que acabo de decir

Es una limitación actual: cada mensaje se envía solo, sin el historial. Escribe preguntas autocontenidas.

#### "No models found"

Conectó con el servidor pero no tiene modelos, o la conexión falló. Pulsa la flecha circular. Si sigue igual, descarga un modelo en Ollama.

#### Cambié la URL pero no se aplica

Hay que pulsar **Reconnect** antes de **Done**. Con **Done** a secas el cambio se descarta.

#### ¿Puedo tener varios servidores?

No: hay una sola dirección. Para cambiar de servidor, cambia la URL y pulsa **Reconnect**.

#### ¿Puedo usar LM Studio, llama.cpp u otro servidor?

Solo si imita la API de Ollama (`/api/tags` y `/api/generate`). La API compatible con OpenAI (`/v1/...`) no está soportada.

#### ¿Puedo usar un servidor con clave?

No. LLMBox no envía claves ni cabeceras de autenticación.

#### Borré una conversación sin querer

No se puede recuperar: no hay confirmación ni papelera. Exporta con **Export Chats** de vez en cuando.

#### ¿Puedo recuperar o importar un export?

No hay importación. El archivo JSON sirve como copia legible.

#### ¿Qué datos salen de mi equipo?

LLMBox solo se comunica con **la URL de tu servidor**: la lista de modelos y tus mensajes. El código no incluye analítica, cuentas ni otros servicios. Conversaciones y ajustes se quedan en tu equipo. Si tu servidor está en tu red local, tus datos no salen de ella; si pones un servidor remoto, los mensajes viajan hasta él (y por `http` van sin cifrar).

La app escribe en el registro del sistema el texto de las respuestas (mensajes de depuración). Es información local, pero tenlo en cuenta con contenido sensible. Política general de la web: [privacidad](https://saraiba.eu/privacy).

#### ¿En qué idiomas está?

Solo en inglés.
