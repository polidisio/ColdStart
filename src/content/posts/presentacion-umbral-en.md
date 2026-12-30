---
title: "Umbral: Mist Port, a tactical horror RPG made with AI"
description: "Umbral: Mist Port is a turn-based tactical RPG and narrative roguelite, built in Godot 4.7 with the help of AI. What it is, what the machine did, what I do and where it stands."
pubDate: 2026-12-11
updatedDate: 2026-12-30
project: "umbral"
tags: ["umbral", "godot", "gamedev", "rpg-tactico", "roguelite", "indiedev", "ia"]
draft: false
lang: "en"
translationOf: "presentacion-umbral"
cover: "/images/posts/presentacion-umbral/menu.jpg"
---

I am developing a game. It is called **Umbral: Mist Port** (*Umbral: Puerto Bruma* in Spanish) and it is a turn-based tactical horror RPG with narrative roguelite elements, centred on expeditions. It is built in Godot 4.7, with GDScript, and with a lot of artificial intelligence. Further down I explain exactly where.

I had wanted to make a game for a long time. Umbral was born in the week of 8 December 2026.

*I published this article on 11 December and updated it on the 30th, because almost everything it said about the state of the game was out of date. The screenshots show the Spanish version.*

## Mist Port

The setting is Mist Port, a port city under quarantine. It is contemporary Lovecraft: no robed cults in distant temples, but a harbour, fog, a signal that should not be there, and ordinary people trying to contain something they do not fully understand.

You run the containment post. You recruit agents, equip them, decide who goes on each expedition and who stays behind to recover, and live with the consequences when someone does not come back the way they left.

![Screenshot: the containment post, with its facilities and the agent roster](/images/posts/presentacion-umbral/hub.jpg)

## The loop: base, expedition, combat, extraction

The main reference is *Darkest Dungeon*, and it shows in the structure:

1. **Base.** You manage the squad: recruits, upgrades, the infirmary, and the evidence board that gradually shapes the story.
2. **Expedition.** You pick a team of four agents and enter an area of the city, room by room. Each room can hold a fight, an event or a discovery, and every step uses up Charge.
3. **Combat.** Positional, 4v4, turn-based. Where each agent stands matters as much as which skill they use. Enemies announce their move at the start of the round, so you can spoil it.
4. **Extraction.** Leaving in time is also a decision. Coming back with what you found and the whole team alive is worth more than pushing one room further and losing someone.

![Screenshot: the map of an incursion into the port, with two routes to the objective](/images/posts/presentacion-umbral/mapa.jpg)

Squad rotation is part of the design: agents get injured and need beds, and beds are scarce. There are four classes with four skills each, and combining them well is half the game.

![Screenshot: positional combat at Pier 4](/images/posts/presentacion-umbral/combate.jpg)

Every so often, the scene also breaks for a moment and lets you see what is on the other side. The less Charge you have left, the more you see.

![Screenshot: the pulse of the Signal transforms the scene during a fight](/images/posts/presentacion-umbral/senal.jpg)

## Grey first

The first version, from 8 December, did not have a single drawing: just boxes, names and numbers. That was on purpose. If the combat is no fun in grey, a pretty monster will not fix it.

![Screenshot: the first prototype, with nothing but grey boxes and text](/images/posts/presentacion-umbral/prototipo.jpg)

## What the AI did and what I do

I would rather tell the whole story:

- **Code:** almost all of it was written by Claude. As of 28 December, 235 of the 324 changes in the repository carry its signature.
- **Illustrations:** made with Nano Banana and Muse, always following the same style guide. Everything in ink, at night and in fog; cyan is the Signal, red is danger.
- **Music:** generated with Stable Audio.
- **Sound:** my own synthesis, mixed with libraries that allow this use: Toolbox SFX and Hollow Hours, by Arcade UI Forge, and Sonniss GameAudioGDC.

My part is deciding: what stays, what goes, and when something is not right. And it often was not. A soldier who grew into a giant when he knelt. A text scene that closed before you could read it. A support skill that sounded like a boxing bell. A map full of rectangles that did not convince me, until every room became its own building.

I found all of that by playing. Can you make a game with artificial intelligence? Yes. Does it make itself? Not even close.

## Where it stands

As of 30 December 2026:

- It is playable from start to finish, with four sectors.
- It is available in Spanish and English.
- It runs on iPad, iPhone and Mac, and I am testing it myself through TestFlight.
- There is still plenty to polish: balancing the difficulty, going over texts and sounds, and having other people play it.

The plan has changed since the first version of this article: it will come to the App Store first, for iPad, iPhone and Mac. Steam, with Windows and Linux, will follow later.

There is no release date and no price. I would rather not promise anything until the game is where I want it.

[Leer en español](/articulos/presentacion-umbral/)
