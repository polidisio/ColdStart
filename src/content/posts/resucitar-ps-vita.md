---
# GENERADO por scripts/sync-vault.mjs desde notes/projects/blog/resucitar-ps-vita.md. No editar: se sobrescribe.
title: "Resucitar una PS Vita en 2026: de no encender a Ensō en un día"
description: "Mi PS Vita llevaba años parada y ni encendía. Así la reviví y la liberé de forma permanente con HENlo, VitaDeploy y Ensō, con una tarjeta de memoria muerta por el camino y los errores que me habría gustado encontrar explicados."
pubDate: 2026-12-29
project: "ps-vita"
tags: ["ps-vita", "homebrew", "henlo", "enso", "adrenaline", "retro"]
draft: false
cover: "/images/posts/resucitar-ps-vita/portada.jpg"
---

Le tengo mucho cariño a mi PS Vita y la usé mucho en su época. Es una PCH-1104, la primera, la de la pantalla OLED, y llevaba años parada en casa. El 29 de diciembre la saqué con una idea sencilla: liberarla y buscarle un trabajo.

No es una guía limpia. Es lo que pasó ese día, en orden, con los fallos incluidos, porque los fallos son lo que más me costó encontrar explicado.

También lo cuento en vídeo, en menos de tres minutos:

<iframe src="https://www.youtube-nocookie.com/embed/r_5XXwmSn2s" title="Vídeo: Resucitar una PS Vita en 2026" loading="lazy" style="display:block;width:100%;aspect-ratio:16/9;border:0;border-radius:12px" allow="encrypted-media; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

## Antes de empezar

Tres avisos, y sigo:

- **Tiene riesgo.** Instalar Ensō modifica el arranque de la consola. Si se corta a medias, puedes quedarte sin ella.
- **Sigue una guía mantenida.** La referencia es [vita.hacks.guide](https://vita.hacks.guide). Este artículo no la sustituye: cuenta qué hacer cuando algo no sale como dice.
- **Copias de tus propios juegos.** Aquí no hay enlaces a juegos comerciales.

## 1. No enciende

La conecté al USB del Mac y nada: el botón PS parpadeaba en ámbar y la pantalla seguía negra. A las dos horas, igual.

La pasé a una powerbank de 65 W, pulsé el botón de encendido y apareció el símbolo de batería vacía. Era la primera señal de vida. Un cuarto de hora después, la consola arrancó.

No sé decir si el culpable fue el puerto del Mac o el hub, así que me quedo con lo práctico: **si tu Vita lleva años parada y parpadea en ámbar, prueba con otra fuente de alimentación antes de darla por muerta.**

![Foto: Información del sistema de la PS Vita con el firmware 3.55](/images/posts/resucitar-ps-vita/firmware-355.jpg)

## 2. De 3.55 a 3.74, para poder bajar

Tenía el firmware 3.55. Suena a buena noticia, porque lo antiguo suele ser más fácil de liberar, pero HENlo, el método que se lanza desde el propio navegador de la consola, funciona de la 3.65 a la 3.74. Así que tocaba actualizar por la vía oficial a la 3.74 para después bajar a la 3.65, que es donde se instala Ensō.

El plan quedó así:

1. Actualizar a la 3.74 desde los ajustes.
2. Abrir HENlo en el navegador y desbloquear la consola. Este desbloqueo es temporal.
3. Instalar VitaDeploy.
4. Con VitaDeploy, bajar a la 3.65 e instalar Ensō, que ya es permanente.

![Foto: Página de HENlo en el navegador de la PS Vita](/images/posts/resucitar-ps-vita/henlo.jpg)

## 3. El error 0x80010005

HENlo funcionó a la primera. VitaDeploy, no: descargaba, empezaba a extraer y se paraba con un `0x80010005`.

![Foto: Error 0x80010005 al instalar VitaDeploy](/images/posts/resucitar-ps-vita/error-vitadeploy.jpg)

Mi primera sospecha fue la red. Estaba equivocada. Ese código es un error de entrada y salida, y mirando el código fuente del instalador se ve dónde escribe: en `ux0:`, es decir, **en la tarjeta de memoria**. HENkaku, en cambio, va a la memoria interna, y por eso esa parte sí se instalaba.

Al intentar formatear la tarjeta, la consola se reinició con otro error, `C4-10278-8`. En modo seguro, lo mismo. La tarjeta Sony de 64 GB, que la consola mostraba en los ajustes con sus 28 GB libres como si nada, estaba muerta.

Me salvó una tarjeta Sony de 8 GB que apareció por casa. La misma ranura la formateó sin problemas y la instalación pasó a la primera.

![Foto: Segundo intento de instalar VitaDeploy, ya con la tarjeta de 8 GB](/images/posts/resucitar-ps-vita/tarjeta-8gb.jpg)

**Si VitaDeploy te da `0x80010005`, prueba a formatear la tarjeta antes de pelearte con la Wi-Fi.** Si no se deja, ya tienes la respuesta.

## 4. Bajar a 3.65 e instalar Ensō

Con una tarjeta sana, el resto fue rodado. En VitaDeploy está todo en una opción, *Install a different OS > Quick 3.65 install*, que descarga el firmware, baja la consola de 3.74 a 3.65 e instala Ensō en el mismo proceso.

![Foto: Opción Quick 3.65 install en VitaDeploy](/images/posts/resucitar-ps-vita/quick-365.jpg)

Es el momento delicado: la consola enchufada, con batería, y las manos quietas.

![Foto: Instalación del firmware 3.65 en curso](/images/posts/resucitar-ps-vita/instalando-365.jpg)

Después instalé tres cosas desde el *App downloader* del propio VitaDeploy:

- **VitaShell**, un gestor de archivos con FTP y USB.
- **VitaDB Downloader**, un catálogo de homebrew.
- **iTLS**, que añade TLS 1.2 para que la consola pueda hablar con servidores actuales.

En el menú, iTLS aparece como "iTLS-Enso", y me hizo dudar: no instala Ensō. Son cosas distintas.

### Cómo saber que Ensō está puesto

Reinicia la consola y no abras HENlo. Si en Ajustes sigue apareciendo *Ajustes de HENkaku*, el desbloqueo ha sobrevivido al reinicio y Ensō está funcionando.

![Foto: Ajustes de HENkaku disponibles tras reiniciar la consola](/images/posts/resucitar-ps-vita/enso-confirmado.jpg)

Desde ese momento hay una regla: **no aceptes ninguna actualización oficial.**

## 5. Una PSP dentro de la Vita

Lo primero que instalé fue [Adrenaline](https://github.com/isage/Adrenaline), que arranca el sistema de una PSP dentro de la Vita y sirve también para los juegos de PS1.

Y otro tropiezo. Adrenaline descarga el firmware 6.61 de la PSP la primera vez, pero al arrancar decía que no encontraba `661.PBP`. La descarga no se había guardado, y no avisó.

![Foto: Adrenaline no encuentra el archivo 661.PBP](/images/posts/resucitar-ps-vita/adrenaline-error.jpg)

Intenté copiarlo por FTP y se cortó, con la Wi-Fi de la Vita perdiendo hasta el 90 % de los paquetes. En casa tengo una red mallada, y la consola había saltado de un nodo a otro. No tengo confirmado que fuera eso, pero en el nodo anterior todo había ido bien.

Lo resolví por el camino aburrido: descargar el firmware en el Mac, comprobar su suma MD5 y copiarlo por USB con VitaShell a `ux0:data/PSPEMUCFW/661.PBP`. A las 14:38 tenía el menú de una PSP, en español, en la pantalla OLED de la Vita.

![Foto: Menú de PSP funcionando en la PS Vita con Adrenaline](/images/posts/resucitar-ps-vita/menu-psp.jpg)

## Resumen de errores

| Síntoma | Qué era en mi caso | Qué hice |
|---|---|---|
| Ámbar parpadeante, no enciende | Batería agotada; el USB del Mac no bastó | Cargar con una powerbank |
| `0x80010005` al instalar VitaDeploy | Tarjeta de memoria averiada | Cambiar de tarjeta |
| `C4-10278-8` al formatear | La misma tarjeta | Darla por muerta |
| Adrenaline no encuentra `661.PBP` | La descarga no se guardó | Copiarlo por USB |
| Transferencias FTP cortadas | Wi-Fi inestable | Pasar al USB |

## Y ahora, ¿para qué la uso?

De no encender a tener Ensō pasaron menos de cinco horas, y las dos primeras se fueron esperando a que cargara. Queda pendiente el almacenamiento: he pedido un adaptador SD2Vita para cambiar los 8 GB por una microSD.

Pero liberarla era solo la excusa. Lo que quería era que volviera a servir para algo, y eso va en los dos próximos capítulos: una aplicación propia para mover las persianas de casa desde la consola, y los juegos del PC en la pantalla de la Vita.

*Also available in English: [Bringing a PS Vita back in 2026: from dead to Ensō in a day](/articulos/resucitar-ps-vita-en/)*
