---
# GENERADO por scripts/sync-vault.mjs desde notes/projects/apps/noduscli.md. No editar: se sobrescribe.
title: "NodusCli"
slug: "noduscli"
summary: "Cliente SSH para iPhone y iPad con terminal real (xterm-256color), pestañas, búsqueda en el historial y claves en el llavero de Apple. Sin cuentas ni analíticas."
status: "en desarrollo"
platform: "iOS / iPadOS"
privacyUrl: "https://saraiba.eu/privacy/noduscli"
icon: "/images/projects/noduscli/icon.png"
order: 9
---

## Características

- Terminal interactiva real (xterm-256color): vim, htop, tmux y apps ncurses funcionan como en el escritorio
- Barra de teclas extra con Esc, Ctrl, Tab, flechas y F1-F12
- Varias pestañas: mantén varios servidores abiertos a la vez
- Búsqueda en el historial (scrollback) de la terminal
- Servidores guardados: conecta con un toque
- Acceso con contraseña o clave privada (ed25519 OpenSSH o ECDSA PEM, sin passphrase)
- Verificación de la clave del servidor como PuTTY: confianza en el primer uso y aviso si cambia
- Contraseñas y claves solo en el llavero de Apple; sin cuentas, publicidad ni analíticas

## Manual

### Primeros pasos

NodusCli es un cliente SSH para iPhone y iPad. Abre una sesión de shell real en tu servidor (terminal `xterm-256color`), así que vim, htop, tmux y otras apps de terminal funcionan como en un ordenador. No hay cuentas ni registro: abres la app y empiezas.

#### Requisitos

- iPhone o iPad con iOS/iPadOS 17.0 o posterior.
- Un servidor con SSH accesible desde tu dispositivo.
- Para servidores de tu casa u oficina, el permiso de **Red local** (ver [Solución de problemas](#solución-de-problemas-y-faq)).

> La interfaz de NodusCli está solo en inglés: no hay traducción al español. En este manual los nombres de botones y pantallas van tal como aparecen en la app (por ejemplo **Servers**, **Import private key…**).

#### Primer arranque

No hay pantalla de bienvenida, ni petición de analíticas, ni inicio de sesión. Verás directamente la pantalla principal con dos secciones:

| Sección | Contenido |
|---|---|
| **Servers** | Tus servidores guardados. Vacía al principio: *Tap + to add a server*. |
| **SSH key** | Tu clave privada, si has importado una. |

Arriba a la izquierda hay un engranaje (ajustes) y arriba a la derecha un **+** (añadir servidor).

#### Tu primera conexión

1. Pulsa **+**.
2. Rellena **Name**, **Host**, **Port**, **User** y, si no usas clave, **Password**. Pulsa **Save**.
3. Toca el servidor en la lista.
4. La primera vez aparece **Unknown host** con la huella SHA256 de la clave del servidor. Si es la correcta, pulsa **Trust and connect**.
5. Se abre la terminal a pantalla completa.

Más detalle en [Servidores](#servidores), [Claves SSH](#claves-ssh) y [Seguridad de la conexión](#seguridad-de-la-conexión).

#### Qué no hace (todavía)

- No hay SFTP ni transferencia de archivos.
- No admite claves RSA ni claves protegidas con contraseña (passphrase).
- No sincroniza ni exporta tus servidores: todo queda en el dispositivo. Ver [Datos y privacidad](#datos-y-privacidad).

### Servidores

Los servidores guardados aparecen en la sección **Servers** de la pantalla principal. Tocar uno abre la conexión.

#### Añadir un servidor

Pulsa **+** (arriba a la derecha). El formulario **New server** tiene estos campos:

| Campo | Notas |
|---|---|
| **Name** | Etiqueta libre. Si lo dejas vacío se usa el host como nombre. |
| **Host** | Nombre DNS o dirección IP. |
| **Port** | Por defecto 22. |
| **User** | Usuario en el servidor. |
| **Password (optional with key)** | Opcional si usas una [clave privada](#claves-ssh). |

**Save** solo se activa cuando **Host** y **User** no están vacíos. **Cancel** descarta el formulario.

#### Editar y borrar

Desliza una fila hacia la izquierda:

- **Edit** (azul) abre el formulario **Edit server**.
- **Delete** (rojo) elimina el servidor y su contraseña guardada.

> **Delete** borra al instante, sin pedir confirmación ni poder deshacerlo. Si quieres conservar la contraseña, anótala antes.

Para quitar solo la contraseña de un servidor, edítalo y vacía el campo **Password**: al guardar se borra del llavero.

#### Conectar

Toca el servidor. La app espera un instante a que la pantalla esté lista y abre la terminal con una sesión nueva.

- Si la conexión falla, el error se escribe dentro de la propia terminal (empieza por `connection failed:`) y la pestaña sigue abierta; ciérrala con la **×**.
- Si el servidor cierra la sesión (por ejemplo con `exit`), la pestaña se cierra sola. Al cerrarse la última, vuelves a la lista de servidores.

> Tocar un servidor en la lista **sustituye** las pestañas abiertas por una sola sesión nueva. Para tener varios servidores abiertos a la vez, usa el **+** dentro de la terminal (ver [La terminal](#la-terminal)).

#### Cómo se autentica

La app prueba primero la clave privada (si importaste una y el servidor admite clave pública) y después la contraseña (si guardaste una y el servidor admite contraseña). Cada método se intenta una vez. La clave es la misma para todos los servidores. Ver [Claves SSH](#claves-ssh).

### Claves SSH

Además de la contraseña, puedes entrar con una clave privada. NodusCli guarda **una sola clave** y la usa con todos tus servidores.

#### Formatos admitidos

| Formato | ¿Admitido? |
|---|---|
| OpenSSH ed25519 (`BEGIN OPENSSH PRIVATE KEY`), sin passphrase | Sí |
| ECDSA P-256, P-384 o P-521 en PEM, sin passphrase | Sí |
| ECDSA en formato OpenSSH (`BEGIN OPENSSH PRIVATE KEY`) | No |
| RSA | No |
| Cualquier clave protegida con passphrase | No |
| PuTTY `.ppk` | No |

> Las claves ECDSA que genera `ssh-keygen` por defecto usan el formato OpenSSH, que la app rechaza (*Key type … not supported. Use ed25519.*). Para ECDSA hace falta una clave en PEM. Lo más sencillo es generar una ed25519: `ssh-keygen -t ed25519`.

#### Importar una clave

1. En la pantalla principal, sección **SSH key**, pulsa **Import private key…**.
2. Elige el archivo de la clave privada en el selector de archivos de iOS (puede estar en Archivos, iCloud Drive, etc.).
3. La app valida la clave **antes** de guardarla. Si es válida, la sección pasa a mostrar **Key stored in Keychain**.

Si algo falla verás el aviso **Cannot import key** con el motivo y la clave no se guarda:

| Mensaje | Qué hacer |
|---|---|
| *RSA keys are not supported. Use ed25519 or ECDSA.* | Genera una clave ed25519. |
| *.ppk not supported. Export with puttygen…* | En PuTTYgen: Conversions > Export OpenSSH key (new format). |
| *Passphrase-protected keys are not supported yet…* | Quita la passphrase: `ssh-keygen -p -N "" -f <clave>`. |
| *Key type … not supported. Use ed25519.* | Es una clave OpenSSH que no es ed25519. Usa ed25519 o exporta la ECDSA en PEM. |
| *Unrecognized private key format.* | El archivo no es una clave privada compatible. |
| *Corrupt key.* | El archivo está dañado o incompleto. |

> Quitar la passphrase deja la clave sin protección en el archivo original. Hazlo solo en una copia y bórrala después de importarla.

#### Usar la clave en el servidor

Copia la clave **pública** (`.pub`) al `~/.ssh/authorized_keys` del servidor. En el formulario del servidor puedes dejar **Password** vacío. Si el servidor no admite clave pública y no hay contraseña guardada, el intento falla (ver [Solución de problemas](#solución-de-problemas-y-faq)).

#### Quitar la clave

En **SSH key**, pulsa **Remove key**. Se borra del llavero al momento, sin confirmación. Para cambiarla, quítala e importa otra: no se puede importar una segunda mientras haya una guardada.

#### Dónde se guarda

Solo en el llavero de Apple, accesible únicamente con el dispositivo desbloqueado y sin salir de este dispositivo. Nunca en preferencias ni en iCloud. Ver [Datos y privacidad](#datos-y-privacidad).

### Seguridad de la conexión

NodusCli verifica la identidad del servidor como PuTTY: **confianza en el primer uso** (trust on first use). La primera vez tú confirmas la huella; después la app avisa si cambia.

#### Primera conexión: Unknown host

Al conectar por primera vez a un `host:puerto` verás el aviso **Unknown host** con el texto *First connection to host:puerto* y la huella en formato `SHA256:…`.

| Botón | Efecto |
|---|---|
| **Trust and connect** | Guarda la huella y continúa. |
| **Cancel** | No guarda nada y cancela la conexión. |

Compara la huella con la del servidor (por ejemplo con `ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub` en el servidor) si quieres estar seguro.

#### La clave cambió: HOST KEY CHANGED

Si la huella ya no coincide con la guardada, aparece **HOST KEY CHANGED** y el mensaje *The key of host:puerto differs from the one saved. Someone may be intercepting the connection.*

| Botón | Efecto |
|---|---|
| **Connect anyway** | Sustituye la huella guardada por la nueva y conecta. |
| **Cancel** | Cancela la conexión. |

> Un cambio legítimo ocurre al reinstalar el servidor o regenerar sus claves. Si no esperabas el cambio, pulsa **Cancel**: podría ser una interceptación.

#### Detalles

- La huella se asocia a `host:puerto`: el mismo servidor con otro puerto cuenta como host distinto.
- Si guardas dos servidores con el mismo host y puerto, comparten la huella.
- No hay ninguna pantalla para ver o borrar las huellas guardadas. Se conservan mientras la app esté instalada.
- La ventana de confirmación admite una pregunta a la vez. Si dos pestañas piden confirmación a la vez, la primera puede quedar sin respuesta; abre las pestañas de una en una.

### La terminal

Al conectar, la terminal ocupa toda la pantalla. Es un emulador `xterm-256color` real (SwiftTerm) con un shell interactivo: vim, htop, tmux y apps ncurses funcionan, con colores de 256 tonos. La salida de error y la normal se mezclan en pantalla, como en PuTTY.

#### Barra superior

| Elemento | Qué hace |
|---|---|
| Pestañas (`usuario@host`) | Tócalas para cambiar de sesión. La activa va en negrita. |
| **×** de cada pestaña | Cierra esa sesión. |
| Lupa | Muestra u oculta la barra de búsqueda. |
| **+** | Abre otra sesión (ver abajo). |

Si hay muchas pestañas, la barra se desplaza en horizontal.

#### Varias pestañas

Pulsa **+** y elige un servidor en la hoja **New tab** (**Cancel** la cierra). Cada pestaña es una conexión SSH independiente y todas siguen vivas mientras cambias entre ellas. Puedes abrir varias pestañas al mismo servidor.

Al cerrar la última pestaña vuelves a la lista de servidores. No hay botón para volver sin cerrarlas: cierra las pestañas con **×**.

#### Buscar en el historial

1. Pulsa la lupa.
2. Escribe en **Search scrollback** y pulsa Intro (busca el siguiente resultado).
3. Usa las flechas arriba y abajo para ir al resultado anterior o siguiente.
4. Pulsa la lupa otra vez para cerrar la barra y quitar el resaltado.

Mientras buscas, el teclado es del campo de búsqueda; el terminal recupera el foco al cerrar la barra. La búsqueda actúa sobre la pestaña visible.

#### Teclas especiales

Encima del teclado de iOS aparece la barra de teclas del emulador, con las teclas que faltan en un teclado táctil: Esc, Ctrl, Tab, flechas y teclas de función (F1–F12). Úsala, por ejemplo, para Ctrl+C o para salir de vim con Esc.

#### Teclado, pantalla y enlaces

- El área del terminal se reduce cuando sale el teclado y el servidor recibe el nuevo tamaño, así que las apps de pantalla completa se redibujan bien. Al girar el dispositivo también se ajusta el tamaño. Se admiten vertical y horizontal (en iPad, también boca abajo).
- Si la app del servidor emite un enlace, al tocarlo se abre en el navegador.
- Si el servidor copia texto al portapapeles (secuencia OSC 52), se copia al portapapeles de iOS.
- Puedes usar un teclado físico.

> No hay ajustes dentro de la terminal. El tamaño de letra y los colores se cambian desde la pantalla principal (ver [Ajustes](#ajustes)).

#### Qué no hay

- No hay reconexión automática ni mensaje al perder la conexión: si el servidor o la red cortan la sesión, la pestaña simplemente se cierra.
- No hay copiar/pegar propio ni menús: se usa el comportamiento estándar de iOS y de SwiftTerm.
- No hay SFTP ni reenvío de puertos.

### Ajustes

Pulsa el engranaje de la esquina superior izquierda de la pantalla principal para abrir **Settings**. Cierra con **Done**.

#### Opciones

| Opción | Valores |
|---|---|
| **Font size** | De 8 a 28 puntos, con un stepper (por defecto 14). |
| **Colors** | **Classic** (negro con texto gris claro), **Green** (negro con texto verde), **Solarized** (azul oscuro con texto gris azulado) y **Light** (blanco con texto negro). |

Debajo de las opciones hay una vista previa (`user@host:~$ ls -la`) que refleja la fuente y los colores elegidos.

> Estos ajustes se aplican a todas las sesiones y se recuerdan entre usos. Solo se pueden cambiar desde la pantalla principal, no dentro de la terminal.

#### Lo que no hay

No hay ajustes de idioma (la interfaz está solo en inglés), de analíticas ni de sincronización: la app no recopila nada. Ver [Datos y privacidad](#datos-y-privacidad).

### Datos y privacidad

NodusCli no tiene cuentas, publicidad ni analíticas, y no habla con ningún servidor propio. Lo único que sale del dispositivo es la conexión SSH que tú abres, hacia el servidor que tú eliges. La política completa está en [Privacidad](https://saraiba.eu/privacy/noduscli).

#### Dónde se guarda cada cosa

| Dato | Dónde |
|---|---|
| Lista de servidores (nombre, host, puerto, usuario) | Preferencias de la app, en el dispositivo. |
| Contraseñas de los servidores | Llavero de Apple, una por servidor. |
| Clave privada SSH | Llavero de Apple. |
| Huellas de claves de servidor | Preferencias de la app. |
| Tamaño de letra y colores | Preferencias de la app. |

Las contraseñas y la clave se guardan con acceso solo cuando el dispositivo está desbloqueado y sin salir de este dispositivo. El contenido de tus sesiones no se guarda: el historial de la terminal solo vive mientras la pestaña está abierta.

#### Copia de seguridad, sincronización y exportación

> NodusCli no tiene sincronización con iCloud, ni exportar/importar la lista de servidores, ni copia de seguridad propia. Si cambias de iPhone tendrás que volver a añadir los servidores y reimportar la clave.

Como las contraseñas y la clave se guardan "solo en este dispositivo", tampoco viajan en una restauración a otro dispositivo. Los nombres de servidor sí pueden volver con una copia de seguridad de iOS, pero sin sus contraseñas.

Al desinstalar la app se pierden los servidores, las huellas y los ajustes.

#### Permisos

- **Red local**: iOS la pide la primera vez que te conectas a una dirección de tu red (por ejemplo `192.168.x.x`). El texto que ves es *NodusCli needs local network access to connect to SSH servers on your network.* Si la rechazas, actívala en Ajustes de iOS > NodusCli > Red local.
- La app no pide acceso a fotos, contactos, ubicación ni cámara. Para importar una clave usa el selector de archivos de iOS, que solo da acceso al archivo que eliges.

#### Cifrado

La app usa cifrado (SSH) solo para la conexión con tu servidor y está declarada sin cifrado no exento en su configuración de exportación.

### Solución de problemas y FAQ

#### Veo "connection failed" en la terminal

Los fallos de conexión se escriben dentro de la terminal, que sigue abierta. Cierra la pestaña con **×** y corrige el problema. Causas habituales:

| Mensaje | Qué hacer |
|---|---|
| `authFailed` con *server offers: password=… publicKey=…; tried key=… password=…; password empty=…* | La autenticación falló. Lee el detalle: qué métodos admite el servidor, cuáles probó la app y si la contraseña estaba vacía. Revisa usuario, contraseña o que la clave pública esté en `authorized_keys`. |
| `password empty=true` | No hay contraseña guardada para ese servidor y no se usó clave. Edita el servidor y añade la contraseña, o importa una clave. |
| `No route to host` (con un aviso sobre Red local) | Es casi siempre el permiso de **Red local**. Actívalo en Ajustes de iOS > NodusCli > Red local. |
| Conexión rechazada o *timeout* | Revisa host, puerto y que el servidor SSH esté en marcha y accesible desde tu red. |
| `connectionClosed` | El servidor cerró la conexión durante el acceso. |
| `rejected` | Pulsaste **Cancel** en el aviso de clave del servidor. |

Los mensajes son técnicos y están en inglés: son el texto del error de red tal cual.

#### Me pide la clave del servidor cada vez

La huella se guarda por `host:puerto` al pulsar **Trust and connect**. Si vuelve a preguntar es porque cambió (**HOST KEY CHANGED**) o porque usas otra dirección/puerto para el mismo servidor (por ejemplo IP en vez de nombre).

#### No consigo importar mi clave

Mira la tabla de [Claves SSH](#claves-ssh). Los casos más frecuentes: clave RSA, clave con passphrase o clave ECDSA en formato OpenSSH. Una clave ed25519 sin passphrase siempre funciona.

#### El archivo de clave no se ve en el selector

El selector acepta cualquier tipo de archivo. Asegúrate de que el archivo está en Archivos o en iCloud Drive y de que está descargado.

#### Tengo que cambiar de clave

Pulsa **Remove key** y importa la nueva. La clave es única para todos los servidores.

#### Quiero usar una clave distinta por servidor

No es posible: hay una sola clave global. La contraseña, en cambio, es por servidor.

#### Se me cerró la pestaña sola

La sesión terminó: escribiste `exit`, el servidor te desconectó o se cortó la red. No hay aviso ni reconexión; abre el servidor de nuevo.

#### ¿Funciona con Mosh o SFTP?

No. NodusCli es un cliente SSH con shell interactivo.

#### ¿Puedo pasar mis servidores a otro iPhone?

No hay exportación ni sincronización. Tendrás que añadirlos de nuevo y reimportar la clave. Ver [Datos y privacidad](#datos-y-privacidad).

#### ¿Qué datos se envían?

Ninguno a nosotros: no hay analíticas. Solo se abre la conexión SSH a tu servidor. Detalles en la [política de privacidad](https://saraiba.eu/privacy/noduscli).
