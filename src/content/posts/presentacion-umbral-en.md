---
title: "Umbral: a tactical expedition RPG in Puerto Bruma"
description: "Introducing Umbral, the game I am developing in Godot 4.7: a turn-based tactical RPG and narrative roguelite about expeditions in a quarantined port city, with 4v4 positional combat."
pubDate: 2026-12-11
project: "umbral"
tags: ["umbral", "godot", "gamedev", "rpg-tactico", "roguelite", "indiedev"]
draft: false
lang: "en"
translationOf: "presentacion-umbral"
cover: "/images/posts/presentacion-umbral/menu.svg"
---

I am developing a game. It is called **Umbral** (working title) and it is a turn-based tactical RPG with narrative roguelite elements, centred on expeditions. I am building it in Godot 4.7, with GDScript, for macOS, Windows and Linux through Steam.

![Umbral main menu: the Puerto Bruma lighthouse in the fog](/images/posts/presentacion-umbral/menu.svg)

## Puerto Bruma

The setting is Puerto Bruma, a port city under quarantine. It is contemporary Lovecraft: no robed cults in distant temples, but a harbour, fog, a signal that should not be there, and ordinary people trying to contain something they do not fully understand.

You run the containment post. You recruit agents, equip them, decide who goes on each expedition and who stays behind to recover, and live with the consequences when someone does not come back the way they left.

![The containment post, Umbral's hub, with its facilities](/images/posts/presentacion-umbral/hub.svg)

## The loop: hub, expedition, combat, extraction

The main reference is *Darkest Dungeon 1*, and it shows in the structure:

1. **Hub.** At the containment post you manage the squad: recruits, upgrades, the infirmary, and the evidence board that gradually shapes the story.
2. **Expedition.** You pick a team of four agents and enter an area of the city, room by room. Each room can hold a fight, an event, or a discovery.
3. **Combat.** Positional, 4v4, turn-based. Where each agent stands matters as much as which skill they use: some skills only work from certain positions, and enemies push you around to break your formation.
4. **Extraction.** Leaving in time is also a decision. Coming back with what you found and the whole team alive is worth more than pushing one room further and losing someone.

Squad rotation is part of the design: agents get injured, accumulate strain and need rest, so there is no single fixed team that does everything. There are four classes with distinct skills, and combining them well is half the game.

![4v4 positional combat in Umbral](/images/posts/presentacion-umbral/combate.svg)

## Development status

Milestones 1 to 4 are implemented: the full MVP loop is playable from start to finish, from the hub to extraction and back.

I am now on milestone 5, art and sound. The evidence, map, room, event and recruit art is integrated, along with the sound system, post-processing (grading, vignette and selective glow) and the combat juice that makes hits land. Still ahead: sound effects for the Signal, the rain and the harbour, music, and animations.

There is no release date and no price: I would rather not promise anything until the game is where I want it. What there will be is more articles here about how it progresses, the decisions I make, and the setbacks along the way.

[Leer en español](/articulos/presentacion-umbral/)
