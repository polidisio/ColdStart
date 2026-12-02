---
# GENERADO por scripts/sync-vault.mjs desde notes/projects/apps/mymousebattery.md. No editar: se sobrescribe.
title: "MyMouseBattery"
slug: "mymousebattery"
summary: "App de barra de menú para vigilar la batería de tu Magic Mouse, Magic Keyboard y Magic Trackpad en macOS."
status: "activo"
platform: "macOS"
appStoreUrl: "https://apps.apple.com/app/id6759709827"
privacyUrl: "https://saraiba.eu/privacy"
icon: "/images/projects/mymousebattery/icon.png"
order: 7
---

## Características

- Monitoreo de la batería del Magic Mouse, Magic Keyboard y Magic Trackpad (se actualiza cada 1-5 minutos)
- Historial de batería de los últimos 7 días por dispositivo
- Menú bar con indicador visual del nivel de batería
- Notificaciones cuando la batería baja del umbral configurado
- Configuración editable del umbral de notificación (5-50%)
- Diseño minimalista y eficiente

## Capturas

![MyMouseBattery - captura 1](/images/projects/mymousebattery/shot-1.png)
![MyMouseBattery - captura 2](/images/projects/mymousebattery/shot-2.png)
![MyMouseBattery - captura 3](/images/projects/mymousebattery/shot-3.png)

## Manual

### Primeros pasos

MyMouseBattery es una app de la barra de menú de macOS que te muestra el nivel de batería de tus dispositivos Apple inalámbricos: Magic Mouse, Magic Keyboard y Magic Trackpad. No tiene ventana principal ni icono en el Dock: vive solo en la barra de menú.

#### Requisitos

| Requisito | Detalle |
|---|---|
| Sistema | macOS 14 (Sonoma) o superior |
| Dispositivos | Magic Mouse, Magic Keyboard o Magic Trackpad conectados a tu Mac |
| Idiomas | Español e inglés (según el idioma de tu Mac) |
| Distribución | Mac App Store |

#### Instalar y abrir

1. Instala **MyMouseBattery** desde la Mac App Store.
2. Ábrela. No aparece ninguna ventana: busca su icono en la barra de menú.
3. La primera vez, macOS te pide permiso para enviar notificaciones. Acéptalo si quieres recibir avisos de batería baja (mira [Ajustes y notificaciones](#ajustes-y-notificaciones)).
4. Haz clic en el icono para ver la batería de cada dispositivo conectado.

> La app no te pide permiso de Bluetooth ni te guía por una pantalla de bienvenida. Lee el estado de la batería directamente del sistema; solo ve los dispositivos que macOS ya tiene conectados.

#### Qué hace la app

- Muestra en la barra de menú el nivel más bajo de tus dispositivos, con un icono de batería y el porcentaje.
- Lista cada dispositivo con su batería en el panel desplegable. Mira [La barra de menú y el panel](#la-barra-de-menú-y-el-panel).
- Te avisa con una notificación cuando la batería baja del umbral que elijas.
- Guarda un historial de batería de los últimos 7 días. Mira [Historial de batería](#historial-de-batería).
- Puede abrirse sola al iniciar sesión.

#### Datos y privacidad

La app no usa conexión a internet, no tiene cuentas y no incluye analítica. Lo único que guarda, en tu Mac, son tus ajustes y el historial de batería. Consulta la [política de privacidad](https://saraiba.eu/privacy).

#### Si algo no funciona

Mira [Preguntas frecuentes](#preguntas-frecuentes).

### La barra de menú y el panel

#### El icono de la barra de menú

El icono muestra **un solo dispositivo: el que tiene menos batería**. Si tienes ratón y teclado, verás el más bajo de los dos. A la derecha del icono aparece el porcentaje.

| Nivel más bajo | Icono | Color |
|---|---|---|
| Más de 75 % | Batería llena | Normal |
| 51 – 75 % | Batería 3/4 | Normal |
| 26 – 50 % | Batería 1/2 | Normal (amarillo por debajo de 30 %) |
| 11 – 25 % | Batería 1/4 | Normal (amarillo por debajo de 30 %) |
| 10 % o menos | Batería vacía | Rojo (menos de 15 %) |

Los colores dependen del nivel: **amarillo** por debajo del 30 % y **rojo** por debajo del 15 %. Estos límites son fijos y no tienen relación con el umbral de notificación.

Si la app no detecta ningún dispositivo, el icono pasa a un círculo gris con un signo de interrogación y no muestra porcentaje.

#### El panel

Haz clic en el icono para abrir el panel. Se cierra al hacer clic fuera de él. Cada dispositivo ocupa una fila con:

- Un icono de tipo (ratón, teclado o trackpad).
- El nombre del dispositivo, tal como lo registra macOS (por ejemplo, el nombre que le diste en Bluetooth).
- Una barra de batería y el porcentaje. La barra y el icono son verdes, amarillos (menos de 30 %) o rojos (menos de 15 %).
- Un botón con un icono de gráfica (**Ver historial de batería**). Mira [Historial de batería](#historial-de-batería).

Debajo de los dispositivos verás el texto «Battery Status» y dos botones:

| Botón | Qué hace | Atajo |
|---|---|---|
| **Configuración...** | Abre los ajustes | ⌘, |
| **Salir** | Cierra la app | ⌘Q |

> Los atajos solo funcionan mientras el panel está abierto. El texto «Battery Status» aparece siempre en inglés, también con el Mac en español.

#### Qué dispositivos detecta

La app lee el nivel de batería de los dispositivos que macOS tiene conectados y que informan de él. Reconoce el tipo por el nombre del dispositivo:

| Si el nombre contiene | Se muestra como |
|---|---|
| «mouse» | Ratón |
| «keyboard» | Teclado |
| «trackpad» | Trackpad |
| Otra cosa | Dispositivo desconocido (icono de interrogación) |

Un dispositivo apagado, desconectado o fuera de alcance **desaparece de la lista**: la app no recuerda su último nivel.

#### Cuándo se actualiza

| Situación | Frecuencia |
|---|---|
| Al abrir el panel | Se actualiza al instante |
| Panel abierto | Cada 60 segundos |
| Panel cerrado | Cada 5 minutos |

No hay botón de actualizar ni forma de cambiar estos intervalos.

> Si cierras el panel haciendo clic fuera, la app puede seguir comprobando cada 60 segundos hasta que lo abras y lo cierres de nuevo con el icono.

### Ajustes y notificaciones

Abre los ajustes desde el panel con **Configuración...** (⌘,). Se muestran en una hoja con el título **Configuración**; ciérrala con la **X** de arriba o con **Cerrar**. Al final aparece la versión de la app (**Versión 1.2**, por ejemplo).

#### Ajustes disponibles

| Ajuste | Valores | Por defecto |
|---|---|---|
| **Iniciar al arrancar el sistema** | Activado / desactivado | Desactivado |
| **Notificación de batería baja** (umbral) | 5 % a 50 %, de 5 en 5 | 20 % |
| **Reiniciar notificaciones** | Botón | — |

Los ajustes se guardan en tu Mac y se conservan al cerrar la app.

#### Iniciar al arrancar el sistema

Con esta opción activada, la app se abre sola cuando inicias sesión («La aplicación se abrirá automáticamente al iniciar sesión»). También puedes gestionarlo en Ajustes del Sistema → General → Ítems de inicio.

> Si macOS rechaza el cambio, la app no muestra ningún error: el interruptor puede no reflejar lo que ocurre de verdad. Compruébalo en Ajustes del Sistema.

#### Notificación de batería baja

El control deslizante fija el porcentaje a partir del cual te avisa. El texto de debajo lo confirma: «Se notificará cuando la batería baje del 20 %».

##### Cómo funciona el aviso

- Cada vez que la app actualiza la batería, compara cada dispositivo con el umbral.
- Si el nivel es **igual o inferior** al umbral, recibes una notificación **«Batería Baja»** con el texto «*Nombre del dispositivo*: *N* % de batería restante», con el sonido predeterminado.
- Solo recibes **un aviso por dispositivo** mientras esté por debajo. El aviso se vuelve a activar cuando el nivel supera el umbral en más de 2 puntos (por ejemplo, con umbral 20 %, al llegar a 23 % o más tras cargar).
- Cada dispositivo se avisa por separado.

##### Reiniciar notificaciones

**Reiniciar notificaciones** («Fuerza el reinicio de las notificaciones para todos los dispositivos») borra el recuerdo de qué dispositivos ya avisaron. Si alguno sigue por debajo del umbral, volverás a recibir el aviso en la siguiente actualización. Es útil para probarlo.

> La app no recuerda los avisos al cerrarse. Si la reinicias con la batería ya baja, recibirás el aviso otra vez.

##### Permiso de notificaciones

La app pide permiso al abrirse por primera vez. Si no lo tienes concedido, en los ajustes verás un aviso amarillo («Activa las notificaciones en Preferencias del Sistema para recibir alertas de batería baja») y el control deslizante queda desactivado. Para activarlas, ve a Ajustes del Sistema → Notificaciones → MyMouseBattery y permite las notificaciones.

> Cualquier estado distinto de «permitido» (por ejemplo, avisos silenciosos provisionales) se trata como desactivado.

#### Cerrar la app

Usa **Salir** (⌘Q) en el panel. No hay otra forma de cerrarla desde la propia app.

### Historial de batería

La app registra el nivel de batería de cada dispositivo y te lo muestra en una gráfica. Sirve, por ejemplo, para ver cuánto dura una carga o detectar una batería degradada.

#### Ver el historial

1. Abre el panel de la barra de menú.
2. Pulsa el icono de gráfica a la derecha del dispositivo (al pasar el ratón: **Ver historial de batería**).
3. Se abre una hoja con el nombre del dispositivo y una gráfica de línea con puntos. El eje vertical va de 0 a 100 %.
4. Cierra la hoja con **Cerrar** o con Esc.

Si el dispositivo aún no tiene lecturas verás «Aún no hay datos de historial. Vuelve más tarde.».

#### Qué se guarda

| Aspecto | Detalle |
|---|---|
| Qué | Una lectura (fecha y porcentaje) cada vez que la app actualiza la batería |
| Cuánto tiempo | 7 días; las lecturas más antiguas se borran solas |
| Dónde | En tu Mac, en las preferencias de la app. No se envía a ningún sitio |
| Por dispositivo | Cada dispositivo tiene su propio historial |

#### Limitaciones

- No hay forma de borrar el historial desde la app, ni de exportarlo.
- La gráfica no tiene etiquetas ni zoom: muestra todas las lecturas de los últimos 7 días.
- El historial se identifica por el nombre del dispositivo. Si lo renombras en Bluetooth, empieza uno nuevo.
- Solo se anotan lecturas mientras la app está abierta y el dispositivo conectado.

### Preguntas frecuentes

#### No veo mi ratón o teclado

Comprueba que el dispositivo esté encendido y conectado a tu Mac (en Ajustes del Sistema → Bluetooth). Si no aparece ninguno, el panel muestra uno de estos mensajes:

| Mensaje | Qué hacer |
|---|---|
| No se encontraron dispositivos con batería. Asegúrate de que tu Magic Mouse/Keyboard esté conectado. | Enciende y conecta el dispositivo; espera a la siguiente actualización (hasta 5 minutos) o cierra y abre el panel. |
| No se pudo acceder a los dispositivos Bluetooth. Verifica que el Bluetooth esté activado. | Activa el Bluetooth del Mac y vuelve a abrir el panel. |

Si el icono es un círculo gris con interrogación, la app no ha encontrado ningún dispositivo.

#### ¿Funciona con teclados o ratones que no son de Apple?

No está pensada para ellos. Solo muestra dispositivos que macOS expone con nivel de batería de esta forma, algo que hacen los dispositivos Apple. No lo hemos verificado con otras marcas.

#### El porcentaje del icono no es el de mi ratón

El icono muestra siempre el dispositivo con **menos** batería. Abre el panel para ver cada uno.

#### No recibo notificaciones

1. Abre **Configuración...**: si ves el aviso amarillo, activa las notificaciones para MyMouseBattery en Ajustes del Sistema → Notificaciones.
2. Recuerda que recibes un solo aviso por dispositivo hasta que se carga por encima del umbral más 2 puntos. Usa **Reiniciar notificaciones** para probarlo.
3. Comprueba que tu umbral sea mayor que el nivel actual.

Más detalle en [Ajustes y notificaciones](#ajustes-y-notificaciones).

#### La app no se abre al iniciar sesión

Activa **Iniciar al arrancar el sistema** en **Configuración...** y verifica que MyMouseBattery esté permitida en Ajustes del Sistema → General → Ítems de inicio.

#### ¿Cómo cierro la app?

Haz clic en el icono y pulsa **Salir** (⌘Q).

#### ¿Cada cuánto se actualiza?

Cada 60 segundos con el panel abierto y cada 5 minutos con el panel cerrado. Al abrir el panel se actualiza al instante. Más en [La barra de menú y el panel](#la-barra-de-menú-y-el-panel).

#### ¿Puedo ver el historial de más de 7 días?

No. Solo se guardan los últimos 7 días. Mira [Historial de batería](#historial-de-batería).

#### ¿Qué datos usa la app?

Ninguno sale de tu Mac. No hay conexión a internet, cuentas ni analítica. Se guardan en local tus ajustes y el historial. Consulta la [política de privacidad](https://saraiba.eu/privacy).

#### ¿Es de pago?

No hay compras dentro de la app. Consulta el precio en su ficha de la Mac App Store.
