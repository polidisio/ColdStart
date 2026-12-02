---
# GENERADO por scripts/sync-vault.mjs desde notes/projects/apps/daily-quotes.md. No editar: se sobrescribe.
title: "Daily Quotes"
slug: "daily-quotes"
summary: "Web con una cita del día dentro de una ventana estilo WordPad de Windows 95/98. La cita cambia cada día según la fecha y se guarda en Notion."
status: "activo"
platform: "Web"
websiteUrl: "https://daily-quotes.saraiba.eu/"
privacyUrl: "https://saraiba.eu/privacy"
order: 12
---

## Características

- Diseño retro Windows 95/98 / WordPad
- Cita diaria según la fecha (sin azar)
- Español o inglés según tu navegador
- Guarda la cita del día en Notion
- HTML, CSS y JavaScript simples

## Manual

### Primeros pasos

Daily Quotes es una página web con una **cita del día** dentro de una ventana que imita el WordPad de Windows 95/98. No hay cuentas, registro ni instalación: abres la web y lees la cita.

#### Requisitos

- Cualquier navegador moderno con JavaScript activado. La página no es una app: no hay nada que instalar.
- Conexión a internet para cargarla.

#### Abrir la web

Entra en [daily-quotes.saraiba.eu](https://daily-quotes.saraiba.eu/). Tras medio segundo verás la cita, el autor y la fecha. No tienes que pulsar nada.

#### Qué ves en pantalla

| Zona | Contenido |
|---|---|
| Barra de título | `citas.txt - WordPad`, con los botones de ventana (`_`, `□`, `×`). |
| Papel | La cita en cursiva sobre fondo amarillo, el autor (`— Autor`) y la línea *Cita del …* con la fecha de hoy. |
| Barra de estado | Estado de guardado, `Ln 1, Col 1`, `100%`, `CP1252` y la fecha de hoy. |
| Iconos del escritorio | Cuatro iconos a la izquierda (Mi PC, Papelera, Mis documentos, Internet). |

#### Idioma

La página elige el idioma sola según el idioma de tu navegador: si empieza por `es` verás la cita y los textos en español; en cualquier otro caso, en inglés. No hay botón para cambiarlo: cambia el idioma de tu navegador.

#### Qué no hace nada

Es solo decoración retro. Los menús (*Archivo*, *Editar*, *Ver*, *Insertar*, *Formato*, *Ayuda*), los botones de la barra de herramientas, los botones de ventana y los iconos del escritorio no responden al clic. Para saber cómo se elige la cita, consulta [Cómo funciona](#cómo-funciona).

### Cómo funciona

#### Cómo se elige la cita

La cita depende solo de la fecha de tu dispositivo. La página calcula el **día del año** (1 de enero = 1) y toma el resto de dividirlo entre el número de citas de la lista. No hay azar: el mismo día siempre sale la misma cita.

Ahora mismo la lista tiene **3 citas** por idioma, así que se repiten en ciclo de 3 días:

| Cita (ES) | Autor |
|---|---|
| El conocimiento es poder. | Francis Bacon |
| Yo soy aquello que soy | Popeye |
| Que la fuerza te acompañe | Yoda |

En inglés son las mismas tres: *Knowledge is power.*, *I am what I am* y *May the Force be with you*.

##### Cosas a tener en cuenta

- Se usa la fecha **local** de tu dispositivo, así que el cambio de cita ocurre a tu medianoche.
- Al cambiar de año el ciclo se reinicia: el 1 de enero cuenta como día 1.
- Como el día del año se reinicia cada año y 365 no es múltiplo de 3, la cita de una misma fecha cambia de un año a otro.

#### Qué pasa al cargar la página

1. Aparece *Cargando cita del día...* (o *Loading quote of the day...*).
2. A los 0,5 s se muestra la cita, el autor y la fecha.
3. La página intenta además **guardar la cita del día en una base de datos de Notion** (ver más abajo). El resultado aparece en la barra de estado.

#### Guardado en Notion

Una vez al día, la primera vez que abres la página en un navegador, esta envía la cita del día (en español e inglés) y la fecha a su propio servidor (`/api/save-quote`), que la guarda en Notion. No se envía nada tuyo: solo la cita y la fecha.

Para no repetirlo, el navegador recuerda el último día guardado en `localStorage` con la clave `quoteSavedDate`. Es el único dato que la página guarda en tu navegador.

| Mensaje en la barra de estado | Significado |
|---|---|
| Guardando en Notion... | Enviando la cita. |
| Guardado en Notion ✓ | Guardada correctamente. |
| Guardado en Notion ✓ (hoy) | Ya se había guardado hoy desde este navegador. |
| Error al guardar ❌ | Falló el guardado. Además aparece un aviso rojo con el detalle. |

Un fallo de guardado no impide ver la cita.

#### Privacidad

La página no usa cuentas ni cookies propias. Consulta la [política de privacidad](https://saraiba.eu/privacy).

### Añadir citas

Daily Quotes no tiene panel de administración ni formulario: las citas están escritas **dentro del código** de la página. Para añadir o cambiar citas hay que editar el código fuente y volver a publicar el sitio.

#### Dónde están las citas

Todo está en el archivo `notion.js`, que carga `index.html`. Las citas aparecen en **dos sitios** y hay que mantenerlos a la vez:

| Lugar | Para qué se usa |
|---|---|
| `fallbackQuotes` | Lo que **ves en pantalla** (una lista por idioma). |
| `getBothQuotes()` (`esQuotes` y `enQuotes`) | Lo que se **guarda en Notion**. |

Cada cita es un objeto con dos campos:

```js
{ text: "El conocimiento es poder.", author: "Francis Bacon" }
```

#### Pasos

1. Añade la cita nueva al final de la lista en español y de la lista en inglés de `fallbackQuotes`.
2. Haz lo mismo en `esQuotes` y `enQuotes` dentro de `getBothQuotes()`.
3. Mantén **el mismo orden y el mismo número de citas** en español e inglés: el día elige la posición con un resto, y las dos listas deben corresponderse.
4. Publica los cambios. El sitio se despliega en Vercel.

El ciclo se alarga solo: con 10 citas, la cita cambia cada día durante 10 días y vuelve a empezar.

#### Limitaciones

- Si olvidas actualizar una de las dos copias (pantalla o Notion), lo mostrado y lo guardado no coincidirán.
- Añadir citas cambia cuál toca cada día, incluidas las fechas ya pasadas.
- No hay forma de fijar una cita para una fecha concreta.

### FAQ

#### ¿Por qué veo siempre una de solo tres citas?

La lista tiene hoy solo 3 citas, y se repiten en ciclo. Para ampliarla, consulta [Añadir citas](#añadir-citas).

#### ¿Puedo pedir otra cita o la de ayer?

No. No hay botón de "nueva cita", ni de copiar, compartir o ver el historial. La cita depende solo de la fecha de tu dispositivo.

#### ¿Por qué no funcionan los menús y botones?

Son decoración de la estética WordPad. Ninguno responde al clic.

#### ¿Cómo cambio el idioma?

No hay selector. La página usa el idioma de tu navegador: español si empieza por `es`, inglés en el resto de casos.

#### Veo un panel negro abajo a la izquierda con "Modo depuración"

Es un panel de depuración que está activado en la web publicada. Muestra la fecha, si la cita ya se guardó hoy y dos botones: *Reset save* (borra la marca de guardado y recarga, por lo que se reenvía la cita a Notion) y *Clear console*. Puedes ignorarlo. **Revisar:** parece algo que no debería verse en producción.

#### Me sale un aviso rojo "Error al guardar en Notion"

Falló el guardado de la cita en Notion (red o servidor). La cita se muestra igual. Pulsa *Reintentar* para recargar, o *Copiar error* si necesitas pasar el detalle al autor. Mientras no se guarde, se volverá a intentar en la siguiente carga.

#### La cita no cambia a medianoche

Se usa la hora de tu dispositivo. Comprueba que su fecha y zona horaria son correctas y recarga la página.

#### ¿Funciona sin conexión?

No: necesitas conexión para cargar la página. Una vez cargada, la cita se muestra aunque el guardado en Notion falle.

#### ¿Qué datos guarda?

Solo la marca `quoteSavedDate` en `localStorage` de tu navegador. Consulta la [política de privacidad](https://saraiba.eu/privacy).
