---
title: "Umbral: un RPG táctico de expediciones en Puerto Bruma"
description: "Presentación de Umbral, el juego que estoy desarrollando en Godot 4.7: un RPG táctico por turnos y roguelite narrativo de expediciones en una ciudad portuaria en cuarentena, con combate posicional 4 contra 4."
pubDate: 2026-12-11
project: "umbral"
tags: ["umbral", "godot", "gamedev", "rpg-tactico", "roguelite", "indiedev"]
draft: false
cover: "/images/posts/presentacion-umbral/menu.svg"
---

Estoy desarrollando un juego. Se llama **Umbral** (título provisional) y es un RPG táctico por turnos con elementos de roguelite narrativo, centrado en expediciones. Lo estoy haciendo en Godot 4.7, con GDScript, y el destino es macOS, Windows y Linux a través de Steam.

![Menú principal de Umbral: el faro de Puerto Bruma entre la niebla](/images/posts/presentacion-umbral/menu.svg)

## Puerto Bruma

El escenario es Puerto Bruma, una ciudad portuaria en cuarentena. Es un Lovecraft contemporáneo: no hay cultos con túnicas en templos lejanos, hay un puerto, niebla, una señal que no debería estar ahí y gente normal intentando contener algo que no entiende del todo.

Tú diriges el puesto de contención. Reclutas agentes, los equipas, decides quién entra en cada expedición y quién se queda recuperándose, y asumes las consecuencias cuando alguien no vuelve igual que salió.

![El puesto de contención, el hub de Umbral, con sus instalaciones](/images/posts/presentacion-umbral/hub.svg)

## El bucle: hub, expedición, combate, extracción

El referente principal es *Darkest Dungeon 1*, y se nota en la estructura:

1. **Hub.** En el puesto de contención gestionas el escuadrón: reclutas, mejoras, enfermería y el tablero de evidencias que va dando forma a la trama.
2. **Expedición.** Eliges un equipo de cuatro agentes y entras en una zona de la ciudad, sala a sala. Cada sala puede ser un combate, un suceso o un hallazgo.
3. **Combate.** Posicional, 4 contra 4 y por turnos. Dónde está cada agente importa tanto como qué habilidad usa: hay habilidades que solo funcionan desde ciertas posiciones y enemigos que te desplazan para romper tu formación.
4. **Extracción.** Salir a tiempo también es una decisión. Volver con lo encontrado y el equipo entero vale más que apurar una sala más y perder a alguien.

La rotación del escuadrón es parte del diseño: los agentes se lesionan, acumulan carga y necesitan descanso, así que no hay un equipo fijo que lo haga todo. Hay cuatro clases con habilidades diferenciadas, y combinarlas bien es la mitad del juego.

![Combate posicional 4 contra 4 en Umbral](/images/posts/presentacion-umbral/combate.svg)

## Estado del desarrollo

Los hitos 1 a 4 están implementados: el bucle completo del MVP ya se puede jugar de principio a fin, del hub a la extracción y vuelta.

Ahora estoy en el hito 5, arte y sonido. Ya están integrados el arte de evidencias, mapa, salas, sucesos y reclutas, el sistema de sonido, el postproceso (grading, viñeta y glow selectivo) y el juice de combate que hace que los impactos se sientan. Quedan por delante los efectos de la Señal, la lluvia y el puerto, la música y las animaciones.

No hay fecha de lanzamiento ni precio: prefiero no prometer nada hasta que el juego esté donde quiero. Lo que sí habrá es más artículos aquí contando cómo avanza, qué decisiones tomo y qué tropiezos me encuentro por el camino.

[Read in English](/articulos/presentacion-umbral-en/)
