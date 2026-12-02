---
# GENERADO por scripts/sync-vault.mjs desde notes/projects/apps/mybartrack.md. No editar: se sobrescribe.
title: "MyBarTrack"
slug: "mybartrack"
summary: "Contador de bebidas con control de gasto: apunta lo que tomas con un toque, consulta el historial y vigila tu presupuesto. Con widget y Apple Watch."
status: "activo"
platform: "iOS / watchOS"
appStoreUrl: "https://apps.apple.com/app/id6759322912"
privacyUrl: "https://saraiba.eu/privacy/mybartrack"
icon: "/images/projects/mybartrack/icon.png"
order: 3
---

## Características

- Registro rápido de bebidas con un toque
- Gasto acumulado y presupuesto semanal o mensual
- Historial con gráficas de 7, 30 o 90 días
- Bebidas personalizables (nombre, emoji, precio, categoría)
- Widget de pantalla de inicio y app para Apple Watch
- Exportación a CSV e importación de bebidas
- Datos solo en tu dispositivo; analítica anónima opcional

## Capturas

![MyBarTrack - captura 1](/images/projects/mybartrack/shot-1.png)
![MyBarTrack - captura 2](/images/projects/mybartrack/shot-2.png)
![MyBarTrack - captura 3](/images/projects/mybartrack/shot-3.png)
![MyBarTrack - captura 4](/images/projects/mybartrack/shot-4.png)

## Manual

### Primeros pasos

MyBarTrack es un contador de bebidas con control de gasto. Con un toque apuntas lo que tomas, ves cuánto llevas gastado y, si quieres, lo comparas con un presupuesto semanal o mensual. Funciona en iPhone y iPad, con widget en la pantalla de inicio y app para Apple Watch.

> **Nota sobre el nombre:** la app se llamó DrinkTrack durante su desarrollo. En tu dispositivo, en la App Store y en el Watch se llama **MyBarTrack**. «DrinkTrack» solo aparece como nombre del widget en la galería de widgets.

#### Qué hace y qué no

**Hace:** cuenta consumiciones, calcula el gasto, muestra historial y gráficas, controla un presupuesto, exporta e importa datos.

**No hace:** no mide mililitros, grados de alcohol ni unidades de alcohol, no calcula alcoholemia, no tiene objetivos de hidratación, no envía recordatorios y no se conecta con Salud. La única clasificación es la categoría de cada bebida: *Alcohol* o *Sin alcohol*.

#### Requisitos

- iPhone o iPad con iOS 16.0 o posterior (en iPhone, solo vertical).
- Apple Watch con watchOS 10.0 o posterior, si quieres usar la app del reloj.
- Español e inglés, según el idioma del sistema.
- La moneda es la de tu dispositivo (si no se puede determinar, se usa €). No se cambia dentro de la app.

#### Primer arranque

No hay tutorial. Al abrir la app por primera vez aparece una hoja, **Ayuda a mejorar MyBarTrack**, que te pide compartir recuentos de uso anónimos (sin nombres de bebidas, precios ni datos personales).

- **Compartir uso anónimo** activa la analítica.
- **Ahora no** la deja desactivada.

No se puede cerrar sin elegir. Lo cambias cuando quieras en **Ajustes → Analíticas**.

La app incluye seis bebidas de ejemplo:

| Bebida | Precio inicial | Categoría |
|---|---|---|
| 🍺 Cerveza | 3,50 | Alcohol |
| 🥤 Refresco | 2,00 | Sin alcohol |
| 💧 Agua | 1,50 | Sin alcohol |
| 🍷 Vino | 4,00 | Alcohol |
| 🍸 Copa | 6,00 | Alcohol |
| ☕ Café | 1,80 | Sin alcohol |

#### La pantalla principal

No hay barra de pestañas: todo gira alrededor de una pantalla con ventanas emergentes.

- **Arriba a la izquierda:** botón de compartir, que exporta tu lista de bebidas (ver [Datos y copias](#datos-y-copias)).
- **Arriba a la derecha:** el engranaje (**Ajustes**) y el botón de texto **Historial**.
- **Tarjeta de resumen:** **Total Hoy** (número de bebidas) y **Coste**, y debajo la barra de presupuesto si has configurado uno. Ojo: «Total Hoy» suma todo lo registrado, no solo hoy. Ver [Registrar bebidas](#registrar-bebidas).
- **Lista de bebidas:** una tarjeta por bebida, ordenadas de más a menos consumidas.
- **Botón naranja inferior:** **Añadir Consumición**.

### Registrar bebidas

#### Registro rápido

Cada bebida tiene su tarjeta con el emoji, el nombre, la categoría y el coste acumulado de esa bebida.

- **+ (verde):** suma una consumición, al precio base de la bebida y con la fecha y hora de ahora.
- **− (rojo):** quita una unidad de la última entrada de esa bebida. Si esa entrada era de una sola unidad, se elimina. Está desactivado si el contador es 0.
- **Flecha de reinicio:** borra **todas** las entradas de esa bebida, no solo las de hoy, y **sin pedir confirmación**.

> **Total Hoy es acumulado.** El contador y el coste de la parte superior suman todo lo registrado desde el último reinicio. Solo bajan si pulsas la flecha de reinicio, borras entradas o usas el borrado automático de [Ajustes](#datos-y-copias). El widget y el Watch muestran las mismas cifras acumuladas.

#### Añadir con el formulario

Pulsa **Añadir Consumición** (botón naranja inferior).

| Sección | Campo |
|---|---|
| **Bebida** | **Tipo**: el emoji y nombre de la bebida. |
| **Detalles** | **Cantidad** (entero, por defecto 1), **Precio unitario** (decimal; admite coma; por defecto, el precio de la bebida) y el **Total** calculado. |
| **Fecha y hora** | Un selector de fecha. |
| **Notas** | Texto opcional. |

**Guardar** solo se activa con cantidad y precio mayores que 0.

Dos detalles que conviene saber:

- La entrada se guarda siempre con la **fecha y hora del momento de guardar**: el selector de fecha no permite anotar consumos pasados.
- Al guardar, el precio que escribiste pasa a ser el **nuevo precio base** de esa bebida.

Las notas no se muestran después dentro de la app (en el historial solo aparece el icono 📝), pero sí se incluyen en la exportación a CSV.

#### Gestionar tus bebidas

En el formulario de añadir, el botón **Gestionar** (centro de la barra superior) abre **Mis Productos**.

- **+** crea una bebida nueva (**Nuevo Producto**). Toca una fila para editarla (**Editar Producto**).
- Campos: **Nombre**, **Emoji** (toca el emoji para elegir otro; por defecto 📦), **Precio** y **Categoría** (*Alcohol* o *Sin alcohol*; por defecto, Alcohol). Para guardar hace falta un nombre y un precio mayor que 0.
- **Eliminar:** desliza una fila a la izquierda. Las bebidas de ejemplo piden confirmación (**¿Eliminar bebida por defecto?**); las tuyas no. Al eliminar una bebida se borra también todo su historial.

No hay botón para restaurar las bebidas de ejemplo: solo se vuelven a crear si la lista queda completamente vacía y reinicias la app.

#### Corregir un error

No se pueden editar entradas ya guardadas. Para corregir, quita unidades con **−** o borra la entrada deslizándola en el [historial](#historial-y-gráficas) (sin confirmación) y vuelve a añadirla.

### Presupuesto

El presupuesto es el único objetivo de la app, y es de **dinero**, no de cantidad de bebidas.

#### Configurarlo

En **Ajustes → Presupuesto**:

- **Cantidad del presupuesto**: el importe. Con 0 el presupuesto está desactivado.
- **Período**: **Semanal** o **Mensual** (por defecto, mensual).

El período empieza al comienzo de la semana (según el primer día de la semana de tu región) o del mes natural.

#### Cómo se ve

Con un presupuesto activo, la pantalla principal muestra bajo el resumen una barra con «gasto / presupuesto» y el porcentaje.

| Gasto | Color de la barra |
|---|---|
| Menos del 80 % | Verde |
| Del 80 % al 99 % | Naranja |
| 100 % o más | Rojo |

La barra se llena hasta un máximo del 150 %. El widget y el Apple Watch muestran la misma barra, y el reloj vibra cuando se supera el 100 %.

> A diferencia del contador principal, el presupuesto **sí** respeta el período: solo cuenta el gasto desde el inicio de la semana o del mes actual.

### Historial y gráficas

Abre el historial con **Historial**, arriba a la derecha de la pantalla principal.

#### De arriba abajo

1. **Rango**: **7 días**, **30 días** o **90 días** (por defecto, 7). Controla las gráficas.
2. **Gráficas** (ver abajo).
3. **Fecha**: un botón con la fecha que abre un calendario para elegir el día de la lista.
4. **Filtros rápidos**: **Hoy**, **Ayer** y **Últimos 7 días**.
5. **Búsqueda** (*Buscar bebidas…*): filtra por el nombre de la bebida.
6. **Chips de bebida**: **Todas** y una por bebida; púlsalas para filtrar.
7. **Lista**: cada fila muestra emoji, nombre, hora, 📝 si tiene notas, «x2» si la cantidad es mayor que 1 y el precio total. Desliza a la izquierda para eliminar (sin confirmación).

Si no hay entradas para la fecha elegida verás *No hay consumiciones*.

#### Gráficas

- **Total Bebidas** y **Total Gasto** del rango.
- Solo con el rango de 7 días: **Promedio** (por día) y **Más bebida** (la más consumida, con su emoji y recuento).
- **Consumo Diario**: barras por día; naranja si ese día incluye alguna bebida con alcohol, azul si no.
- **Por Tipo de Bebida**: barras por bebida.
- **Gasto Diario**: barras de gasto por día.

El rango son los últimos N días naturales, contando hoy. Sin datos verás *Sin datos para mostrar*.

> El filtro **Últimos 7 días** de la lista sigue el rango elegido arriba, así que con 30 o 90 días mostrará ese rango.

### Widget y Apple Watch

#### Widget de pantalla de inicio

Añade el widget **DrinkTrack** desde la galería de widgets (en la galería conserva este nombre). Hay tamaño pequeño y mediano.

- **Pequeño:** **Total Hoy** (contador acumulado) y coste.
- **Mediano:** lo anterior más la barra de presupuesto y su porcentaje.

No se configura ni es interactivo. La app lo actualiza cada vez que cambias algo.

#### App para Apple Watch

El iPhone es la fuente de la verdad: el reloj muestra y envía datos, pero necesita que hayas abierto la app en el iPhone al menos una vez (si no, verás *Abre MyBarTrack en tu iPhone para sincronizar*).

- Arriba: contador, coste y barra de presupuesto.
- Hasta 8 bebidas, ordenadas por uso, solo con emoji.
- **Tocar** una bebida suma 1. **Deslizar a la izquierda** resta 1 de esa bebida. Un botón inferior deshace la última suma hecha desde el reloj.
- Vibra al superar el 100 % del presupuesto.
- Las entradas del reloj usan el precio base de la bebida y la hora actual.

La sincronización usa la conexión con el iPhone y funciona sin red: los cambios hechos en el reloj se envían cuando se reconecta.

#### Complicación del reloj

Se llama **MyBarTrack** y tiene tres formatos: circular (contador y anillo de presupuesto), rectangular (contador, coste y barra) y en línea (por ejemplo «3 🍺»).

### Datos y copias

Tus datos se guardan **solo en tu dispositivo** (más el reflejo en el Apple Watch). No hay sincronización con iCloud ni copia automática propia: dependes de la copia de seguridad normal de iOS.

#### Ajustes de datos

En **Ajustes**:

- **Guardar consumiciones**: **Indefinidamente** (por defecto), **7 días**, **30 días**, **90 días** o **365 días**. Las entradas más antiguas se eliminan solas al abrir la app. Las bebidas no se borran.
- **Importar Bebidas** y **Exportar a CSV** (ver abajo).
- **Borrar Todo el Historial** (en la **Zona de Peligro**): elimina todas las consumiciones tras confirmar (**¿Borrar Todos los Datos?**) y no se puede deshacer. Conserva tus bebidas y ajustes.
- **Analíticas**: interruptor **Compartir uso anónimo**, desactivado por defecto.
- **Acerca de**: la **Versión** de la app.

#### Exportar a CSV (historial completo)

**Ajustes → Exportar a CSV** abre la hoja de compartir con **todas** las entradas. Columnas: `Date`, `Drink`, `Emoji`, `Quantity`, `Unit Price`, `Total`, `Notes`. Incluye las notas.

#### Exportar tus bebidas (JSON)

El botón de compartir de la pantalla principal exporta un JSON con la **lista de bebidas**: nombre, emoji, precio base, categoría, orden y la cantidad acumulada de cada una. No incluye el historial ni las fechas.

#### Importar bebidas

**Ajustes → Importar Bebidas**, o abre un archivo `.json` exportado (por AirDrop o Archivos). Eliges:

- **Combinar:** actualiza las bebidas que ya existen (por identificador) y añade, para cada una, una consumición con la cantidad del archivo al precio base y a la hora actual.
- **Reemplazar:** **borra todas tus consumiciones y bebidas** y crea las del archivo con sus cantidades. Se saltan las entradas sin nombre o con precio negativo.

> Importar dos veces el mismo archivo con **Combinar** duplica los contadores. Y la app no muestra errores de importación: si el archivo no vale, simplemente no pasa nada.

### Preguntas frecuentes

#### ¿Mide mi hidratación o mi alcohol?

No. MyBarTrack cuenta consumiciones y gasto. No registra volúmenes, grados ni unidades de alcohol, y no calcula alcoholemia.

#### «Total Hoy» no vuelve a cero

Es un acumulado, no un total diario. Para ponerlo a cero, reinicia cada bebida con su flecha, borra entradas del historial o usa **Ajustes → Borrar Todo el Historial**. Para que se limpie solo, configura **Guardar consumiciones** con un plazo.

#### No puedo anotar una bebida de ayer

La app guarda siempre la fecha y hora del momento en que registras. El selector de fecha del formulario no cambia ese dato.

#### He pulsado la flecha de reinicio sin querer

Borra todas las entradas de esa bebida sin confirmación y no se puede deshacer. Si tienes una exportación CSV reciente puedes consultar los datos, pero no hay forma de reimportar el historial.

#### Borré una bebida y desapareció su historial

Es lo esperado: al eliminar una bebida se elimina también todo su historial.

#### No puedo editar una entrada

Corrígela quitando unidades con **−** o eliminándola en el historial, y vuelve a añadirla.

#### El Watch no muestra nada

Abre la app en el iPhone una vez. El reloj recibe los datos desde allí.

#### ¿Se sincroniza con iCloud o Salud?

No. Los datos son locales. Tampoco hay recordatorios ni notificaciones.

#### Veo textos en español con el móvil en inglés

Algunos textos están solo en español: el aviso al abrir un archivo `.json`, el título del selector de fecha del historial, el marcador «Nombre» al crear una bebida y la descripción del widget. El contador de la cabecera también dice «drink/drinks» en inglés. Es un detalle conocido de la app.

#### ¿Qué datos se envían?

Nada sale del dispositivo salvo, **solo si lo aceptas**, recuentos de uso anónimos (sin nombres de bebidas, precios ni notas). Detalles en la [política de privacidad](https://saraiba.eu/privacy/mybartrack).
