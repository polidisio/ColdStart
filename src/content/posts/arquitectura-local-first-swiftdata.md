---
title: "Arquitectura local-first en iOS con SwiftData y CloudKit"
description: "Cómo estructurar modelos, migraciones ligeras y sincronización privada sin bloquear el hilo principal en Pulso."
pubDate: 2026-10-14
updatedDate: 2026-10-20
project: "pulso-ios"
tags: ["swift", "ios", "swiftdata", "arquitectura"]
draft: false
cover: "/images/projects/pulso-ios.svg"
---

Cuando empecé a diseñar **Pulso**, tenía una restricción clara: abrir la app y registrar un evento debía tomar menos de 200 ms, incluso sin conexión a internet. Eso descartaba cualquier arquitectura centrada en peticiones REST síncronas.

## Por qué local-first

Una aplicación *local-first* trata la base de datos del dispositivo como la fuente de verdad primaria y relega la red a un mecanismo de sincronización en segundo plano.

Entre las ventajas principales que encontré al aplicarlo en iOS y macOS:

- **Respuesta instantánea:** las vistas de SwiftUI leen directamente del almacén local sin estados de carga intermedios.
- **Resiliencia offline:** el usuario puede viajar, trabajar en modo avión o tener mala cobertura sin perder datos.
- **Coste de servidor nulo:** al apoyarse en el contenedor privado de CloudKit, no hace falta mantener bases de datos ni autenticación propia.

## Modelado con SwiftData y @ModelActor

Uno de los errores más habituales con SwiftData es ejecutar inserciones masivas o agregaciones complejas directamente en el `mainContext`. Para evitar caídas de *framerate*, encapsulé la lógica de escritura en un `@ModelActor`:

```swift
import Foundation
import SwiftData

@ModelActor
actor HabitStore {
    func logEntry(habitID: PersistentIdentifier, durationSeconds: Int) throws {
        guard let habit = modelContext.model(for: habitID) as? Habit else {
            return
        }

        let entry = HabitEntry(timestamp: .now, durationSeconds: durationSeconds, habit: habit)
        modelContext.insert(entry)
        try modelContext.save()
    }
}
```

### Reglas para compatibilidad con CloudKit

Para que la sincronización automática con iCloud funcione sin rechazos silenciosos, todos los modelos deben cumplir tres reglas:

1. No usar restricciones `@Attribute(.unique)`.
2. Todas las propiedades no opcionales deben tener un valor por defecto.
3. Todas las relaciones (`@Relationship`) deben ser opcionales.

## Próximos pasos

En el siguiente artículo detallaré cómo compartir este mismo contenedor SQLite con los widgets de pantalla de inicio mediante *App Groups* y cómo invalidar las líneas temporales de WidgetKit sin duplicar lógica. Puedes revisar la evolución del proyecto en [la ficha de Pulso](/proyectos/pulso-ios) o consultar la [documentación oficial de SwiftData](https://developer.apple.com/documentation/swiftdata).
