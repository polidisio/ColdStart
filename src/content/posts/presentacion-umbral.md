---
title: "Umbral: Puerto Bruma, un RPG táctico de terror hecho con IA"
description: "Umbral: Puerto Bruma es un RPG táctico por turnos y roguelite narrativo, hecho en Godot 4.7 con ayuda de IA. Qué es, qué ha hecho la máquina, qué hago yo y en qué punto está."
pubDate: 2026-12-11
updatedDate: 2026-12-30
project: "umbral"
tags: ["umbral", "godot", "gamedev", "rpg-tactico", "roguelite", "indiedev", "ia"]
draft: false
cover: "/images/posts/presentacion-umbral/menu.jpg"
---

Estoy desarrollando un juego. Se llama **Umbral: Puerto Bruma** y es un RPG táctico de terror por turnos, con elementos de roguelite narrativo y centrado en expediciones. Está hecho en Godot 4.7, con GDScript, y con mucha inteligencia artificial. Más abajo cuento exactamente dónde.

La idea de hacer un juego la tenía desde hacía tiempo. Umbral nació la semana del 8 de diciembre de 2026.

*Publiqué este artículo el 11 de diciembre y lo he actualizado el 30, porque casi todo lo que decía sobre el estado del juego se había quedado viejo.*

## Puerto Bruma

El escenario es Puerto Bruma, una ciudad portuaria en cuarentena. Es un Lovecraft contemporáneo: no hay cultos con túnicas en templos lejanos, hay un puerto, niebla, una señal que no debería estar ahí y gente normal intentando contener algo que no entiende del todo.

Tú diriges el puesto de contención. Reclutas agentes, los equipas, decides quién entra en cada expedición y quién se queda recuperándose, y asumes las consecuencias cuando alguien no vuelve igual que salió.

![Captura: el puesto de contención, con sus instalaciones y la plantilla de agentes](/images/posts/presentacion-umbral/hub.jpg)

## El bucle: base, expedición, combate, extracción

El referente principal es *Darkest Dungeon*, y se nota en la estructura:

1. **Base.** Gestionas el escuadrón: reclutas, mejoras, enfermería y el tablero de evidencias que va dando forma a la trama.
2. **Expedición.** Eliges un equipo de cuatro agentes y entras en una zona de la ciudad, sala a sala. Cada sala puede ser un combate, un suceso o un hallazgo, y cada paso gasta Carga.
3. **Combate.** Posicional, 4 contra 4 y por turnos. Dónde está cada agente importa tanto como qué habilidad usa. Los enemigos anuncian su jugada al empezar la ronda, así que puedes estropeársela.
4. **Extracción.** Salir a tiempo también es una decisión. Volver con lo encontrado y el equipo entero vale más que apurar una sala más y perder a alguien.

![Captura: el mapa de una incursión en el puerto, con dos rutas hasta el objetivo](/images/posts/presentacion-umbral/mapa.jpg)

La rotación del escuadrón es parte del diseño: los agentes se lesionan y necesitan camas, y las camas son pocas. Hay cuatro clases, con cuatro habilidades cada una, y combinarlas bien es la mitad del juego.

![Captura: combate de posiciones en el Muelle 4](/images/posts/presentacion-umbral/combate.jpg)

De vez en cuando, además, el escenario se rompe un momento y deja ver lo que hay al otro lado. Cuanta menos Carga te queda, más se ve.

![Captura: el pulso de la Señal transforma el escenario durante un combate](/images/posts/presentacion-umbral/senal.jpg)

## Primero en gris

La primera versión, del 8 de diciembre, no tenía ni un dibujo: cajas, nombres y números. Fue a propósito. Si el combate no es divertido en gris, no lo va a arreglar un monstruo bonito.

![Captura: el primer prototipo, solo con cajas grises y texto](/images/posts/presentacion-umbral/prototipo.jpg)

## Qué ha hecho la IA y qué hago yo

Prefiero contarlo entero:

- **Código:** lo ha escrito casi todo Claude. A 28 de diciembre, 235 de los 324 cambios del repositorio llevan su firma.
- **Ilustraciones:** hechas con Nano Banana y Muse, siguiendo siempre la misma guía de estilo. Todo a tinta, de noche y con niebla; el cian es la Señal y el rojo, el peligro.
- **Música:** generada con Stable Audio.
- **Sonidos:** síntesis propia, mezclada con librerías que permiten este uso: Toolbox SFX y Hollow Hours, de Arcade UI Forge, y Sonniss GameAudioGDC.

Lo mío es decidir: qué se queda, qué se tira y cuándo algo no está bien. Y muchas veces no lo estaba. Un soldado que se hacía gigante al arrodillarse. Una escena de texto que se cerraba antes de que pudieras leerla. Una habilidad de apoyo que sonaba a campana de boxeo. Un mapa lleno de rectángulos que no me convencía, hasta que cada sala pasó a ser su propio edificio.

Todo eso lo encontré jugando. ¿Se puede hacer un juego con inteligencia artificial? Sí. ¿Se hace solo? Ni de lejos.

## En qué punto está

A 30 de diciembre de 2026:

- Se puede jugar de principio a fin, con cuatro sectores.
- Está en español y en inglés.
- Funciona en iPad, iPhone y Mac, y lo estoy probando yo con TestFlight.
- Quedan cosas por pulir: equilibrar la dificultad, repasar textos y sonidos, y que lo juegue gente de fuera.

El plan ha cambiado desde la primera versión de este artículo: primero saldrá en la App Store, para iPad, iPhone y Mac. Steam, con Windows y Linux, vendrá después.

No hay fecha de lanzamiento ni precio. Prefiero no prometer nada hasta que el juego esté donde quiero.

[Read in English](/articulos/presentacion-umbral-en/)
