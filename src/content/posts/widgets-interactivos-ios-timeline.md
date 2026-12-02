---
title: "Widgets interactivos en iOS y macOS sin duplicar lógica"
description: "Uso de AppIntents, App Groups y TimelineProvider para registrar hábitos directamente desde el escritorio sin abrir la app."
pubDate: 2026-11-03
project: "pulso-ios"
tags: ["swift", "ios", "macos", "widgetkit"]
draft: false
---

Desde iOS 17 y macOS Sonoma, los widgets dejaron de ser meros escaparates de solo lectura. Con `AppIntents`, un botón dentro de un widget puede ejecutar una mutación real sobre la base de datos compartida y refrescar la interfaz al instante.

## Compartir el almacén entre procesos

Tanto la app principal como la extensión del widget se ejecutan en procesos separados. Para que ambos lean y escriban en el mismo archivo SQLite, configuramos un *App Group* compartido (`group.eu.saraiba.pulso`) en el `ModelConfiguration`:

```swift
import SwiftData

enum SharedContainer {
    static let appGroupID = "group.eu.saraiba.pulso"

    static func makeModelContainer() throws -> ModelContainer {
        let schema = Schema([Habit.self, HabitEntry.self])
        let config = ModelConfiguration(
            schema: schema,
            groupContainer: .identifier(appGroupID)
        )
        return try ModelContainer(for: schema, configurations: [config])
    }
}
```

## Conectar botones del widget con AppIntent

Al pulsar un botón en el widget, el sistema invoca `perform()` dentro de la extensión. En lugar de reimplementar la lógica de negocio, el `AppIntent` delega en el mismo `HabitStore` compartido:

```swift
import AppIntents
import WidgetKit

struct QuickLogIntent: AppIntent {
    static var title: LocalizedStringResource = "Registrar sesión rápida"

    @Parameter(title: "Identificador del hábito")
    var habitSlug: String

    func perform() async throws -> some IntentResult {
        let container = try SharedContainer.makeModelContainer()
        let store = HabitStore(modelContainer: container)
        try await store.logQuickSession(slug: habitSlug)
        WidgetCenter.shared.reloadTimelines(ofKind: "PulsoSummaryWidget")
        return .result()
    }
}
```

### Detalles importantes en producción

- **Presupuesto de refrescos:** `WidgetCenter.shared.reloadTimelines` invocado desde un `AppIntent` del usuario no consume la cuota diaria de refrescos en segundo plano.
- **Tamaño de memoria:** las extensiones de WidgetKit tienen un límite estricto (~30 MB en iOS). Evita cargar imágenes sin redimensionar o historiales completos en la consulta del `TimelineProvider`.

Puedes consultar más detalles en la [guía de WidgetKit de Apple](https://developer.apple.com/documentation/widgetkit) y seguir el resto de notas en [Cold Start](/articulos).
