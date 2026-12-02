---
# GENERADO por scripts/sync-vault.mjs desde notes/projects/apps/apple-music-cli.md. No editar: se sobrescribe.
title: "Apple Music CLI"
slug: "apple-music-cli"
summary: "OpenClaw skill para controlar Apple Music en macOS usando AppleScript."
status: "activo"
platform: "macOS / CLI"
repoUrl: "https://github.com/polidisio/apple-music-cli"
privacyUrl: "https://saraiba.eu/privacy"
order: 13
---

## Características

- Reproducir, pausar y alternar (play/pause/toggle)
- Siguiente y anterior
- Información de la pista actual (título, artista, álbum, duración)
- Volumen del sistema (subir, bajar, fijar 0-100)
- Reproducir playlists de usuario por nombre
- Búsqueda y reproducción por texto (experimental)

## Manual

### Primeros pasos

#### Qué es

Apple Music CLI es un skill de OpenClaw: un script de shell (`apple-music.sh`) que controla la app **Música** de tu Mac mediante AppleScript. Con comandos como `apple-music play` o `apple-music next` manejas la reproducción sin abrir la ventana de la app.

#### Requisitos

- macOS (el skill se declara solo para `darwin`).
- La app Música (Apple Music) instalada.
- OpenClaw, para instalar el skill.

No hay que instalar nada más: el script usa `osascript`, que ya viene con macOS.

#### Instalación

```bash
openclaw skills add https://github.com/polidisio/apple-music-cli
```

El código está en [github.com/polidisio/apple-music-cli](https://github.com/polidisio/apple-music-cli) (licencia MIT) y contiene tres archivos: `README.md`, `SKILL.md` y `apple-music.sh`.

#### Primer uso

```bash
apple-music help
apple-music status
apple-music play
```

- `help` muestra la lista de comandos.
- `status` muestra la canción actual.
- `play` reanuda la reproducción.

La primera vez que se controla la app, macOS puede pedirte permiso de automatización. Mira [Permisos y problemas](#permisos-y-problemas).

#### Qué hace falta saber antes de empezar

- Todos los mensajes del script salen en español, con emojis.
- El script **siempre** imprime un mensaje de éxito (por ejemplo "Reproduciendo"), aunque el comando no haya funcionado. Mira [Permisos y problemas](#permisos-y-problemas).
- Todo es local: no hay cuenta, red ni claves. Mira [Privacidad](https://saraiba.eu/privacy).

#### Siguientes pasos

- [Referencia de comandos](#comandos)
- [Permisos y problemas](#permisos-y-problemas)
- [Preguntas frecuentes](#faq)

### Comandos

#### Sintaxis general

```bash
apple-music <comando> [argumentos]
```

Cualquier comando desconocido, o ninguno, muestra "Usa 'apple-music help' para ver comandos".

#### Reproducción

| Comando | Qué hace | Mensaje |
|---|---|---|
| `apple-music play` | Reanuda la reproducción. | ▶️ Reproduciendo |
| `apple-music pause` | Pausa. | ⏸️ Pausado |
| `apple-music toggle` | Pausa si está sonando; si no, reproduce. | ⏸️ Pausado / ▶️ Reproduciendo |
| `apple-music next` | Pasa a la siguiente canción y muestra la información de la nueva. | Info de la pista |
| `apple-music prev` o `previous` | Vuelve a la canción anterior y muestra su información. | Info de la pista |

`next` y `prev` esperan 1 segundo antes de leer la pista, para que la app cambie.

No existe un comando `stop`.

#### Información de la pista

| Comando | Qué devuelve |
|---|---|
| `apple-music status` | Cuatro líneas: título (🎵), artista (👤), álbum (💿) y duración (⏱️) en `min:seg`. |
| `apple-music current` | Solo el título. |
| `apple-music artist` | Solo el artista. |

Si no hay canción, `status` muestra "No hay canción reproduciéndose" y `current` y `artist` no muestran nada.

#### Volumen

| Comando | Qué hace |
|---|---|
| `apple-music volume up` | Sube 10 puntos (máximo 100). |
| `apple-music volume down` | Baja 10 puntos (mínimo 0). |
| `apple-music volume 50` | Fija el volumen en un valor (0-100). |
| `apple-music volume` | Muestra el volumen actual. |

Importante: el script cambia el **volumen de salida del sistema** (`set volume output volume`), no un volumen propio de la app Música.

#### Buscar y reproducir

```bash
apple-music play "Dark soundtrack"
```

Busca el texto y reproduce el primer resultado. Escribe el texto entre comillas. Esta función es poco fiable: mira [Permisos y problemas](#permisos-y-problemas).

La sintaxis `play "canción" artist "artista"` aparece en `SKILL.md`, pero el script **no la implementa**: solo lee el primer argumento y ignora el resto.

#### Playlists

```bash
apple-music playlist "Mi Playlist"
```

Reproduce una playlist de usuario por su nombre exacto. Sin nombre, muestra "Usage: apple-music playlist <nombre>".

#### Ayuda

```bash
apple-music help
```

También valen `--help` y `-h`.

### Permisos y problemas

#### Permiso de automatización

El script controla la app Música con AppleScript. La primera vez, macOS puede preguntar si permites que tu terminal (u OpenClaw) controle "Música". Acepta.

Si lo rechazaste, actívalo en **Ajustes del Sistema → Privacidad y seguridad → Automatización**, y marca "Música" bajo la app desde la que ejecutas el comando.

#### El script no avisa de los errores

Esto es importante: el script descarta los errores de `osascript` y siempre imprime su mensaje de éxito. Si ves "Reproduciendo" pero no suena nada, el comando probablemente falló. Comprueba el resultado con `apple-music status`.

Los comandos tienen un límite de 3 segundos; pasado ese tiempo se cortan sin mensaje.

#### Comprobar que `timeout` existe

El script llama al comando `timeout`, que **no viene con macOS** (es de GNU coreutils). Comprueba si lo tienes:

```bash
which timeout
```

Si no aparece nada, los comandos no se ejecutan y no verás ningún error. Con Homebrew puedes instalarlo:

```bash
brew install coreutils
```

Esto crea `gtimeout`; para que exista `timeout` hay que añadir al PATH la carpeta `gnubin` de coreutils. Es un posible fallo del skill, pendiente de confirmar en tu Mac.

#### Problemas conocidos

| Síntoma | Causa |
|---|---|
| `play "texto"` dice "Reproduciendo" y no suena nada | La búsqueda por AppleScript no es fiable; usa `apple-music playlist` o ábrela en la app. |
| `play "canción" artist "artista"` ignora el artista | No está implementado en el script. |
| `status` muestra la duración rara o falla | La duración se calcula con aritmética entera y la app puede devolver decimales. |
| `volume` cambia el volumen de todo el Mac | Usa el volumen del sistema. |
| `playlist` no encuentra la lista | Debe coincidir exactamente con el nombre; solo vale para playlists de usuario. |
| Comillas en el texto rompen el comando | El texto se inserta sin escapar en el AppleScript; evita las comillas dobles. |
| `volume 250` | No se valida el rango. Usa valores de 0 a 100. |

### FAQ

#### ¿Funciona en Windows o Linux?

No. Es solo para macOS: usa AppleScript y la app Música.

#### ¿Necesito una suscripción a Apple Music?

`SKILL.md` indica que funciona con suscripción. Para canciones locales no se ha documentado nada. No está verificado.

#### ¿Se envían mis datos a algún sitio?

No por parte del script: solo ejecuta `osascript` en tu Mac y no hace peticiones de red ni usa claves. Más información en [Privacidad](https://saraiba.eu/privacy).

#### ¿Cómo paro la música del todo?

No hay `stop`. Usa `apple-music pause`.

#### ¿Cómo cambio el idioma de los mensajes?

No se puede: los textos están escritos en español en el script.

#### ¿Dice "Reproduciendo" pero no suena?

Mira [Permisos y problemas](#permisos-y-problemas): el script no muestra los errores.

#### ¿Dónde veo todos los comandos?

En la [referencia de comandos](#comandos) o con `apple-music help`.

#### ¿Cómo informo de un fallo?

Abre una incidencia en [GitHub](https://github.com/polidisio/apple-music-cli).
