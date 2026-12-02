---
# GENERADO por scripts/sync-vault.mjs desde notes/projects/apps/synctrackers.md. No editar: se sobrescribe.
title: "SyncTrackers"
slug: "synctrackers"
summary: "App local-first que extrae datos de entrenamiento de Apple Health y los sincroniza entre tus dispositivos."
status: "activo"
platform: "iOS"
repoUrl: "https://github.com/polidisio/syncsalud"
appStoreUrl: "https://apps.apple.com/app/id6777147716"
privacyUrl: "https://saraiba.eu/privacy/synctracers"
icon: "/images/projects/synctrackers/icon.png"
order: 4
---

## Características

- Lee workouts de Apple Health / HealthKit
- Guarda en SQLite local (SwiftData)
- Sincronización privada entre dispositivos
- Exportación a JSON con un tap
- Sincronización automática al abrir, con botón y en background

## Manual

### Primeros pasos

Synctrackers lee tus entrenamientos de Apple Health, los guarda en tu dispositivo, los sincroniza con tu iCloud privado y los exporta en JSON. No tiene cuentas ni servidor propio.

> **Nombre:** en tu dispositivo la app se llama **Synctrackers**. «SyncSalud» es el nombre interno del proyecto y aparece en el código y en el repositorio.

#### Requisitos

- iPhone o iPad con iOS 17.0 o posterior, o un Mac con macOS 14.0 o posterior.
- Apple Health con entrenamientos (de tu Apple Watch o de apps como Strava o Garmin que escriban en Salud).
- Sesión de iCloud iniciada, con el **mismo Apple ID en todos tus dispositivos**, si quieres sincronizar entre ellos.
- Español e inglés, según el idioma del sistema.

#### Primer arranque

Al abrir la app verás cinco páginas que puedes deslizar:

1. **Bienvenido a Synctrackers**: botón *Comenzar*.
2. **Acceso a Apple Health**: la app solo lee tus entrenamientos y nunca modifica tus datos. El botón *Conceder Permiso* abre la hoja de permisos de iOS.
3. **Sincronización con iCloud**: tus entrenamientos se guardan en iCloud y se sincronizan entre dispositivos. Botón *Entendido*.
4. **Ayuda a mejorar Synctrackers**: opcional. Puedes compartir uso anónimo (cuántas veces sincronizas, qué pantallas usas y los errores). Nunca se envían datos de salud, entrenamientos ni ubicación. Elige *Compartir uso anónimo* o *Ahora no*. Lo cambias luego en Ajustes.
5. **Listo para empezar**: *Ir al Dashboard*.

Al terminar, la app hace su primera sincronización: lee **el último año** de entrenamientos.

#### Las tres secciones

| Pestaña | Para qué sirve |
|---|---|
| **Dashboard** | Estado de Apple Health, resumen de hoy y de la semana, racha y últimos entrenamientos. |
| **Entrenamientos** | La lista completa, con búsqueda por tipo. |
| **Ajustes** | Permisos, sincronización, exportación, Vault, analíticas. |

En Mac son las mismas tres secciones, en una barra lateral.

#### Qué no hace

No muestra detalle de un entrenamiento (las filas no se abren), no permite editar ni borrar entrenamientos, no tiene widgets, app de Apple Watch, notificaciones ni importación de datos. No escribe nada en Apple Health.

### Permisos de Apple Health

#### Qué lee la app

- **Entrenamientos** de cualquier tipo.
- **Frecuencia cardíaca**, para calcular la media de cada entrenamiento.

Nunca escribe en Apple Health. Las calorías y la distancia salen del propio entrenamiento, sin permisos adicionales.

#### Cuándo se pide

La hoja de permisos de iOS aparece en la segunda página de la presentación. Después, la app vuelve a pedir autorización al arrancar y en cada sincronización; si ya la concediste, no verás nada.

También puedes pulsar **Conectar** en **Ajustes → Permisos** mientras el estado sea *No conectado*.

#### Estados

| Estado | Significado |
|---|---|
| **Conectado** | La app ha pedido acceso. |
| **No conectado** | Aún no se ha pedido. |
| **Sin acceso** | Acceso denegado, con botón *Abrir Ajustes*. |
| **No disponible** | Este dispositivo no tiene Apple Health (iPad sin Salud, la mayoría de Macs, simulador). |
| **Error** | Falló la solicitud; Ajustes muestra el mensaje del sistema. |

> **Importante:** iOS no permite a las apps saber si has denegado la lectura. Si denegaste el acceso, la app seguirá mostrando **Conectado** y el panel aparecerá vacío. Si no ves entrenamientos y esperas verlos, revisa el permiso.

#### Volver a conceder el acceso

En el iPhone: **Ajustes → Salud → Acceso a datos y dispositivos → Synctrackers** (o desde la app Salud: tu perfil → Apps → Synctrackers) y activa **Entrenamientos** y **Frecuencia cardíaca**.

#### Teléfono bloqueado

Apple Health no se puede leer con el teléfono bloqueado. Si una sincronización en segundo plano ocurre en ese momento, se marca como fallida y se reintenta la próxima vez, sin perder nada.

### Dashboard y entrenamientos

#### Dashboard

En iOS puedes **tirar hacia abajo** para sincronizar. Las tarjetas, de arriba abajo:

##### Estado de Apple Health

El estado de la conexión, el número total de entrenamientos guardados, un indicador *Sincronizando…* mientras trabaja y la hora de la última copia al Vault (con un aviso en rojo si falló la copia a iCloud Drive).

##### Resumen

| Tarjeta | Qué cuenta |
|---|---|
| **Hoy** | Entrenamientos que empezaron hoy. |
| **Esta semana** | Entrenamientos desde el inicio de la semana (según el primer día de la semana de tu región). |
| **Calorías** | Suma de kcal de los entrenamientos de la semana. Si uno no tiene calorías, cuenta 0. |
| **Tiempo** | Duración total de la semana, como «Xh Ym». |

##### Racha

- **Actual:** días consecutivos con al menos un entrenamiento, de cualquier tipo, contando hacia atrás desde hoy. Si hoy aún no has entrenado, cuenta desde ayer: la racha solo se rompe tras un día completo sin entrenar.
- **Máxima:** la racha más larga de todo tu historial, sin límite.

Si ya entrenaste hoy verás «¡Entrenaste hoy! 🔥»; si no, la fecha de tu último entrenamiento.

##### Últimos entrenamientos

Los 5 más recientes: tipo, fecha y hora, duración, kcal si hay y distancia si es mayor que 0 (en km o en metros).

##### Estados vacíos

- **No hay entrenamientos:** con Apple Health conectado pero sin datos. Incluye el botón **Sincronizar ahora**.
- **HealthKit no conectado:** ve a Ajustes para conectarlo.

#### Entrenamientos

La pestaña muestra **todos** los entrenamientos guardados, del más reciente al más antiguo. Cada fila tiene icono, tipo, fecha y hora, duración, kcal y distancia.

- **Búsqueda** (solo en iOS): por nombre de tipo, en el idioma actual (*Buscar por tipo*).
- **Botón de actualizar** en la barra: lanza una sincronización.
- Las filas son de solo lectura: no se pueden abrir, editar ni borrar.

#### Tipos de entrenamiento

La app lee todos los entrenamientos de Apple Health. 18 tipos tienen nombre propio y el resto se guardan como **Otro**:

Running, Ciclismo, Natación, Caminata, Trekking, Yoga, Entrenamiento de fuerza, Entrenamiento funcional, Baile (solo baile social), Elíptica, Remo, Escaladora, Pilates, Kickboxing, Surf, Tenis, Fútbol y Básquet.

Entrenamiento cruzado, HIIT, cardio mixto, baile cardio y barre, entre otros, aparecen como **Otro**.

### Sincronización con Apple Health

#### Cuándo sincroniza

- **Al abrir la app** (tras la presentación) y **al volver a primer plano**.
- **Tirando hacia abajo** en el Dashboard (iOS).
- Con el **botón de actualizar** de la pestaña Entrenamientos o el botón **Sincronizar ahora** del estado vacío.
- Desde **Ajustes → Sincronización**.
- **En segundo plano** (solo iOS): la app pide a iOS ejecutarse periódicamente. iOS decide cuándo, así que no está garantizado.

Las sincronizaciones automáticas se saltan si la última fue hace menos de 5 minutos. Las manuales (**Sincronizar ahora**) siempre se ejecutan. Solo puede haber una sincronización a la vez.

En Mac no hay sincronización en segundo plano.

#### Qué periodo lee

| Caso | Periodo |
|---|---|
| Primera sincronización | El último año. |
| Sincronizaciones automáticas posteriores | Desde 30 días antes de la última hasta ahora. Así se recogen entrenamientos que Strava, Garmin u otras apps escriben con retraso. |
| **Sincronizar ahora (todo)** | Todo el historial. |
| **Sincronizar rango seleccionado** | El rango que elijas (ver abajo). |

##### Sincronizar un rango

En **Ajustes → Sincronización**, activa **Filtrar por rango de fechas** y elige **Desde** (por defecto, hace un mes) y **Hasta** (por defecto, hoy). El botón pasa a **Sincronizar rango seleccionado** y solo trae los entrenamientos entre esas fechas. *Hasta* no puede ser anterior a *Desde* ni posterior a hoy.

#### Sincronización en segundo plano (iOS)

En **Ajustes → Sincronización**:

- **Sincronización en background**: activada por defecto.
- **Intervalo**: de 1 a 24 horas, de hora en hora (por defecto, 6 h). Es el tiempo **mínimo** antes del siguiente intento, no una garantía.

#### Qué se guarda por entrenamiento

Tipo, inicio y fin, duración, calorías, distancia, frecuencia cardíaca **media**, y la app o dispositivo de origen (por ejemplo Apple Watch o Strava). No se guardan rutas GPS, frecuencia cardíaca segundo a segundo, sueño, pasos ni ningún dato de salud que no sea un entrenamiento.

#### Frecuencia cardíaca

Para no bloquear la app, en una primera sincronización con **20 o más** entrenamientos nuevos no se descarga la frecuencia cardíaca. Para completarla, pulsa **Descargar entrenamientos anteriores** en Ajustes → Sincronización.

> Pese al nombre, ese botón **no descarga entrenamientos**: solo añade la frecuencia cardíaca media a los que ya tienes. Procesa 200 por pulsación, de más recientes a más antiguos, con progreso y botón *Cancelar*. Con un historial largo, púlsalo varias veces.

#### Duplicados y cambios

- Cada entrenamiento se identifica por su identificador de Apple Health; si ya lo tienes, no se vuelve a guardar.
- Si lo editas en Salud (duración, fechas, calorías, distancia, tipo u origen), se actualiza aquí en la siguiente sincronización dentro del periodo leído.
- Si dos dispositivos suben el mismo entrenamiento, la app elimina los duplicados.
- **Borrar un entrenamiento en Salud no lo borra en Synctrackers.** No hay sincronización de borrados.

#### Qué verás en pantalla

- Un indicador *Sincronizando…* en el Dashboard y un spinner en los botones.
- **Último sync** en Ajustes, con la hora relativa. Solo se actualiza cuando la sincronización añadió algo nuevo.
- La app **no muestra mensajes de error de sincronización**. Si no aparecen entrenamientos, revisa los [permisos](#permisos-de-apple-health).

### iCloud y varios dispositivos

#### Cómo funciona

Tus entrenamientos se guardan en una base de datos local y se reflejan en tu **base de datos privada de iCloud** (CloudKit). No hay servidores de Synctrackers: los datos van de tu dispositivo a tu iCloud.

Para sincronizar entre dispositivos necesitas:

- Sesión de iCloud iniciada y **el mismo Apple ID en todos**.
- Conexión a internet (sin red, los cambios esperan y se sincronizan al volver).

Apple Health en sí no se sincroniza por aquí: cada dispositivo lee su propio Apple Health y sube sus registros. Los duplicados se eliminan por identificador de entrenamiento. Los conflictos los resuelve iCloud.

> **Mac:** la mayoría de los Mac no tienen Apple Health. En un Mac, los entrenamientos llegan desde tu iPhone por iCloud.

#### Estado de iCloud

En **Ajustes → Sincronización**:

| Mensaje | Significado |
|---|---|
| iCloud: esperando primer sync | Aún no ha habido actividad. |
| iCloud: sincronizando… | Hay una sincronización en marcha. |
| iCloud: sincronizado hace… | La última sincronización terminó bien. |
| iCloud: error de sync | Falló la última; debajo verás el texto del sistema (icono naranja). |

> Si iCloud no está disponible en tu dispositivo (sin sesión o sin permisos), la app **sigue funcionando en local sin avisar** y la línea se queda en *esperando primer sync*.

#### Copia de los archivos del Vault en iCloud Drive

Aparte de CloudKit, los archivos JSON mensuales del Vault se copian a **iCloud Drive** (carpeta *Synctrackers*). Se explica en [Exportar y Vault](#exportar-y-vault).

### Exportar y Vault

Hay tres formas de sacar tus datos: la exportación puntual, el Vault (copias mensuales automáticas) y, solo en Mac, la API local.

#### Exportación puntual (solo iOS)

**Ajustes → Exportar y compartir JSON**. Abre la hoja **Filtrar exportación**:

- **Rango de fechas** (*Desde* / *Hasta*): filtra por la fecha de inicio. «Hasta» es el comienzo de ese día, así que los entrenamientos posteriores de ese mismo día quedan fuera.
- **Tipos de entrenamiento**: Running, Cycling, Walking, Swimming, Hiking, Yoga y Other. Con ninguno marcado se incluyen todos. Los nombres están en inglés en ambos idiomas, y otros tipos (fuerza, baile…) solo se exportan sin filtro de tipo o dentro de *Other*.
- **Solo resumen (sin detalles)**: exporta únicamente los totales, sin la lista.

Pulsa **Exportar** y elige dónde guardarlo con la hoja de compartir (Archivos, AirDrop, correo…). El archivo se llama `synctrackers_<número>.json` (o `synctrackers_resumen_<número>.json`). Si falla, no se muestra ningún error: simplemente no aparece la hoja.

En Mac este botón no hace nada; usa el Vault.

#### Vault: copias mensuales

El **Vault local** guarda un archivo JSON por mes y se actualiza solo después de cualquier sincronización que añada o cambie entrenamientos. Los meses se agrupan según la zona horaria del dispositivo.

- **Dónde:** en tu dispositivo, dentro de *Application Support/SyncSalud/Vault* (no entra en las copias de seguridad del dispositivo), y un espejo en **iCloud Drive → Synctrackers** mientras tengas sesión. Si el espejo falla, la app lo reintenta hasta 3 veces y muestra el error en naranja.
- **Estado:** *Local + iCloud Drive* o *Solo local (sin iCloud)*, **Última actualización** y un resumen (meses guardados, entrenamientos, tamaño, último mes).
- **Ver todos los meses** / **Ocultar meses**: despliega la lista.
- **Refrescar ahora**: regenera el Vault manualmente.
- **iOS:** toca un mes para compartir su archivo. Con **Editar** puedes marcar varios y pulsar **Compartir N**.
- **Mac:** **Abrir en Finder** muestra la carpeta del Vault.
- **Refrescar automáticamente en background**: desactivado por defecto; solo programa una tarea de iOS en segundo plano. El Vault se reescribe igualmente tras cada sincronización, aunque esté desactivado.

#### Formato JSON

Mismo formato en la exportación puntual y en el Vault:

```json
{
  "exportedAt": "2026-03-01T10:00:00Z",
  "source": "Synctrackers",
  "version": "1.0",
  "month": "2026-02",
  "summary": {
    "totalWorkouts": 12,
    "totalCalories": 5400,
    "totalDuration": 38000,
    "totalDistance": 61000,
    "dateRange": { "from": "…", "to": "…" }
  },
  "workouts": [
    {
      "id": "…",
      "type": "running",
      "startDate": "…",
      "endDate": "…",
      "duration": 2700,
      "source": "Apple Watch",
      "calories": 420,
      "distance": 7200,
      "distanceUnit": "meters",
      "avgHeartRate": 152
    }
  ]
}
```

- `duration` en segundos, `distance` en metros, `calories` en kcal, fechas en ISO 8601.
- `type` es el nombre técnico en inglés (`running`, `stair_climbing`…), no el nombre traducido.
- `month` solo aparece en los archivos del Vault; `workouts` se omite si exportas solo el resumen.
- `calories`, `distance` y `avgHeartRate` solo aparecen si existen.

#### Importar

La app **no tiene importación**. Para recuperar datos, vuelve a sincronizar desde Apple Health o deja que iCloud los restaure.

### Mac y API local

Synctrackers también existe como app nativa de Mac (macOS 14.0 o posterior).

#### Diferencias en Mac

- La mayoría de los Mac no tienen Apple Health, así que los entrenamientos llegan **desde tu iPhone por iCloud**. Mientras no haya datos, el Dashboard mostrará *HealthKit no conectado* y Ajustes avisará de que Apple Health no está disponible.
- No hay sincronización en segundo plano ni búsqueda por tipo en la lista.
- La exportación puntual no está disponible; usa el [Vault](#exportar-y-vault).
- Existe una API local para agentes.

#### API para agentes

Al arrancar, la app de Mac abre un servidor HTTP en el puerto **8080** (si se detiene, hay un botón **Iniciar API local** en Ajustes). Una tarjeta del Dashboard indica si está activa.

| Ruta | Devuelve |
|---|---|
| `/v1/health` | Estado del servicio. |
| `/v1/workouts` | Lista de entrenamientos. Filtros: `type`, `from`, `to`, `limit` (por defecto 50, máximo 1000). |
| `/v1/workouts/latest` | El más reciente. |
| `/v1/workouts/{uuid}` | Un entrenamiento. |
| `/v1/summary` | Resumen. |
| `/v1/export` | Todo el historial. |

> **Aviso de seguridad:** el servidor no tiene autenticación y escucha en todas las interfaces de red, no solo en tu propio equipo. Cualquier dispositivo de tu red local puede leer tus entrenamientos. No lo uses en redes que no controles. Es una limitación conocida del proyecto.

### Ajustes

Referencia de todo lo que hay en la pestaña **Ajustes**, en orden.

| Sección | Opción | Detalle |
|---|---|---|
| **Permisos** | Apple Health | Estado y botón *Conectar* o *Abrir Ajustes*. Muestra errores del sistema. |
| **Sincronización** | Sincronizar ahora (todo) | Sincroniza todo el historial. |
| | Sincronizar rango seleccionado | Aparece si activas el filtro de rango. |
| | Último sync | Hora relativa. |
| | Estado de iCloud | Ver [iCloud](#icloud-y-varios-dispositivos). |
| | Filtrar por rango de fechas | Desactivado. *Desde* y *Hasta*. |
| | Sincronización en background | Solo iOS. Activada. |
| | Intervalo | Solo iOS. 1-24 h, por defecto 6 h. |
| | Descargar entrenamientos anteriores | Añade la frecuencia cardíaca media. Ver [Sincronización](#sincronización-con-apple-health). |
| **Exportar** | Exportar y compartir JSON | Solo iOS. |
| **Vault local** | Estado, meses, Refrescar ahora… | Ver [Exportar y Vault](#exportar-y-vault). |
| **API para Agentes** | Iniciar API local | Solo Mac. |
| **Analíticas** | Compartir uso anónimo | Desactivado por defecto. |
| **Acerca de** | Versión, Modelo de datos | «SwiftData + CloudKit». |

**No hay:** selector de idioma (sigue el del sistema), unidades (siempre km/m y kcal), borrado de datos, tema, notificaciones ni enlace a la política de privacidad.

#### Analíticas

El interruptor **Compartir uso anónimo** está desactivado por defecto. Si lo activas, se envían recuentos de uso (cuántas veces sincronizas, qué pantallas abres, si una exportación tuvo éxito). Nunca se envían datos de salud, entrenamientos, rutas ni ubicación. Más detalle en la [política de privacidad](https://saraiba.eu/privacy/synctracers).

### Preguntas frecuentes

#### Dice «Conectado» pero no veo entrenamientos

Es el comportamiento esperado si denegaste el acceso: iOS no deja que la app lo detecte. Concede el permiso en **Ajustes → Salud → Acceso a datos y dispositivos → Synctrackers**. Ver [Permisos](#permisos-de-apple-health). Comprueba también que tienes entrenamientos en la app Salud.

#### Un entrenamiento de Strava o Garmin no aparece

Esas apps a veces escriben en Salud con retraso. La sincronización automática mira 30 días atrás, así que aparecerá. Si es más antiguo, usa **Sincronizar ahora (todo)**.

#### Mis entrenamientos antiguos no tienen frecuencia cardíaca

En una primera sincronización con muchos entrenamientos no se descarga. Usa **Descargar entrenamientos anteriores** (varias veces si tienes muchos).

#### Borré un entrenamiento en Salud y sigue en Synctrackers

Synctrackers no sincroniza borrados y no permite borrar entrenamientos.

#### Un tipo de entrenamiento sale como «Otro»

Solo 18 tipos tienen nombre propio. HIIT, entrenamiento cruzado y otros se agrupan en **Otro**.

#### No sincroniza con mi otro dispositivo

Mira **iCloud** en Ajustes. Ambos dispositivos deben tener sesión de iCloud con el mismo Apple ID. Si iCloud no está disponible, la app funciona en local sin avisar.

#### La sincronización en segundo plano no se ejecuta

iOS decide cuándo. El intervalo es solo un mínimo, y con el teléfono bloqueado Apple Health no se puede leer.

#### ¿Puedo importar un JSON?

No hay importación. Los datos se recuperan de Apple Health o de iCloud.

#### ¿Qué datos salen de mi dispositivo?

Los tuyos van a tu iCloud privado (si lo tienes) y, solo si activas el Vault, a tu iCloud Drive. Solo si aceptas, se envían recuentos de uso anónimos. En Mac, la API local expone tus entrenamientos a tu red (ver [Mac y API local](#mac-y-api-local)).
