---
# GENERADO por scripts/sync-vault.mjs desde notes/projects/blog/home-assistant-y-homelab.md. No editar: se sobrescribe.
title: "Home Assistant y homelab: cómo lo montamos y qué automatizamos"
description: "Cómo he montado la domótica y el homelab de casa: red y DNS, Home Assistant en Docker, Z-Wave en una Raspberry, Frigate, Grafana, las automatizaciones que uso de verdad y cómo lo protejo con copias de seguridad."
pubDate: 2026-12-02
project: "homelab"
tags: ["home-assistant", "homelab", "domotica", "docker", "automatizaciones", "backups"]
draft: false
---

Este capítulo cuenta cómo he ido montando la domótica de casa y la infraestructura que la sostiene. No es un tutorial limpio de principio a fin: es lo que pasó de verdad, con los atajos, los tropiezos y lo que todavía tengo a medias. Los fragmentos de código son esquemas simplificados, sin direcciones IP ni claves, y algunos identificadores de entidades están cambiados para que se entienda la idea sin enseñar mi casa.

## Visión general

Todo cuelga de un router MikroTik y de dos servidores con Docker, más una Raspberry Pi que se dedica en exclusiva al radio Z-Wave. Home Assistant vive en un servidor Ubuntu, junto a los puentes de las cámaras Eufy y una instancia de AdGuard Home. Lo que pide más disco o más CPU, o sea Frigate, Mosquitto, Prometheus, Grafana, n8n, Nginx Proxy Manager, WUD y la segunda instancia de AdGuard Home, se va al otro servidor, con Pop!_OS. Una segunda Raspberry hace de Pi-hole, y en el armario también hay dos NAS, un Synology y un QNAP. De paneles hay dos: una tablet Android de pared y un iPad Air 2 que no sabía en qué más emplear.

![Diagrama de la arquitectura del homelab: router, servidores, Raspberry Pi y NAS](/images/posts/home-assistant-y-homelab/arquitectura.svg)

## 1. Red y DNS: la base

Antes de tocar nada de domótica, reorganicé la red. Cambié el router del operador por un MikroTik hAP ax3, y de paso monté WireGuard para entrar desde fuera, copias automáticas de la configuración que me llegan por correo y Netwatch para que el propio router vigile los equipos importantes.

El DNS lo planteé por capas. Los clientes solo conocen el MikroTik como servidor DNS, y es él quien reparte las consultas entre tres filtros: dos AdGuard Home, uno en cada servidor, y un Pi-hole. Así no dependo de un único resolvedor, y si uno cae el resto de la casa ni se entera. Delante de los servicios web internos puse Nginx Proxy Manager para entrar por nombres como `grafana.saraiba.local` en vez de acordarme de puertos.

De esta fase me quedaron dos lecciones que luego se repitieron más veces de las que me gustaría. La primera: hay que reservar una IP fija en el router para cada dispositivo domótico. El aspirador cambió de IP y desapareció de la red hasta que lo fijé. La segunda: el filtrado DNS puede romper cosas de Apple. Los HomePod mostraban un aviso en el icono de Wi-Fi de la app Casa aunque funcionaban perfectamente, y con AdGuard Home desactivado el aviso se iba. Lo arreglé revisando qué estaba filtrando.

## 2. Instalar Home Assistant

Elegí Home Assistant Container, es decir, Docker en el servidor Ubuntu, con red `host`. Lo hice así porque HomeKit, Matter y Apple TV necesitan el descubrimiento por mDNS, y con la red aislada de Docker no lo ven:

```yaml
services:
  homeassistant:
    image: ghcr.io/home-assistant/home-assistant:stable
    container_name: homeassistant
    network_mode: host
    restart: unless-stopped
    volumes:
      - /opt/homeassistant/config:/config
      - /etc/localtime:/etc/localtime:ro
```

El precio de usar Container en lugar de HA OS es que no hay tienda de complementos. Instalé HACS a mano, copiándolo en `custom_components/hacs/`, y desde ahí fui añadiendo lo que me hacía falta: IKEA Dirigera, Frigate y el plano 3D NeonPlan. Los comandos que más he acabado tecleando son siempre los mismos:

```bash
docker ps --format '{{.Names}} {{.Status}}'   # estado de los contenedores
docker logs homeassistant --tail 50          # últimos logs
docker restart homeassistant                 # reiniciar HA
```

## 3. Z-Wave con zwave-js-ui en una Raspberry Pi

El radio Z-Wave está en una Raspberry Pi aparte, con la placa conectada por GPIO (puerto serie `/dev/ttyAMA0`, región Europa). No lo puse en Docker: instalé Node en el directorio de usuario y zwave-js-ui con npm.

```bash
export PATH=$HOME/opt/node/bin:$PATH
npm install -g zwave-js-ui
zwave-js-ui    # panel web en el 8091 y WebSocket para Home Assistant en el 3000
```

Hace falta una regla udev que dé permisos al puerto serie y configurar las claves de red Z-Wave (S2 y S0) en los ajustes del panel. Después, en Home Assistant se añade la integración Z-Wave JS apuntando al WebSocket de la Raspberry (`ws://<ip-de-la-raspberry>:3000`). Para incluir un módulo Fibaro basta con pulsar tres veces el botón del propio módulo.

Por Z-Wave tengo cuatro persianas con módulos Fibaro Roller Shutter (cocina, salón y dos en el dormitorio) y un Fibaro Wall Plug que mide lo que consume el termo. Home Assistant las ve como luz o interruptor, no como persiana, así que las paso a Apple Home con el puente HomeKit de HA y las manejo desde ahí.

### Caso de estudio: la persiana que no frena

La persiana del salón seguía bajando un rato después de pulsar parar. Fui descartando software paso a paso: recalibración limpia, el parámetro 18 (detección de operación del motor), un reset de fábrica con reinclusión como dispositivo nuevo, y parar por turnos zwave-js-ui, Home Assistant y HomeKit para ver si alguno era el culpable. Nada. El fallo era intermitente, peor tras un rato de reposo y cuanto más abajo estaba la persiana, y el botón de pared, que no genera ningún comando Z-Wave, fallaba exactamente igual. Todo apunta al freno mecánico del motor.

Por el camino aprendí dos cosas útiles. Un módulo que ha estado emparejado a otra red necesita un reset de fábrica de verdad antes de incluirlo en la tuya. Y el panel de zwave-js-ui no envía un valor de configuración si es igual al que tiene en caché, aunque el del dispositivo sea otro; el truco es poner primero un valor distinto y luego el que quieres.

## 4. Integraciones por familias

Cada familia de dispositivos tuvo su propia batalla.

Con **IKEA** (luces, sensores y mandos de estores) uso `dirigera_platform` desde HACS. Funciona bien salvo que el listener de eventos en tiempo real se cae de vez en cuando; recargar la integración lo arregla. Las **cámaras Eufy** dieron guerra al principio, con captcha, bloqueo de login y un contenedor que se me había olvidado, y ahora funcionan con `eufy_security` más los contenedores `eufy-security-ws` y `go2rtc`. El **Ring Intercom** entra con la integración oficial y me da el botón de abrir la puerta del portal, el evento de timbre y la batería. Los **HomePod y el Apple TV** van por la integración de Apple TV, y los HomePod me sirven también para avisos hablados, con TTS en español de España.

Para la temperatura tengo termómetros Matter (Eve) y Bluetooth (Govee). El Eve lo comparto entre Apple Home y HA con Matter multi-admin y un matter-server propio; hay también un Qingping que de momento sigue solo en Apple Home, pendiente de añadir. El **Roborock S5** va por `Xiaomi Miio`, en local y sin nube, porque la integración oficial de Roborock no detecta este modelo. A la red la veo con TP-Link Deco y MikroTik, y al MikroTik lo consulto con un usuario de solo lectura (CPU, RAM, disco y actualizaciones). Y todo lo que quiero tener también en Apple Home, como las persianas o el script de abrir la puerta, sale por el puente HomeKit de HA.

Tres detalles que me habría gustado saber antes:

- **Matter multi-admin.** Con el Eve, borrarlo de Apple Home me hizo perder el código de emparejamiento, que acabé recuperando de la tarjeta del accesorio. Guarda el código antes de tocar nada.
- **Bluetooth.** El dongle USB del servidor no alcanzaba bien a los termómetros Govee y las lecturas eran intermitentes. Lo resolví con proxies Bluetooth hechos con ESP32 y ESPHome repartidos por la casa.
- **Aspirador por habitaciones.** El robot no devuelve los nombres de las habitaciones. Los números de segmento los saqué probando uno a uno y mirando a cuál iba. Con ellos tengo un script por habitación y uno combinado, y si rehago el mapa en la app tendré que repetir la prueba.

## 5. Cámaras locales con Frigate

Las dos cámaras Eufy, la de la entrada y la del desván, graban en local con Frigate, que corre en el servidor Pop!_OS junto a Mosquitto (MQTT con usuario, sin acceso anónimo). Como detector uso OpenVINO sobre CPU con un modelo ligero, unos 14 ms por imagen a 5 fps por cámara, de sobra para dos cámaras sin tocar la GPU. Graba solo con movimiento y detecta personas, gatos y perros. Las cámaras solo ofrecen un flujo, así que Frigate usa su go2rtc interno y cada cámara recibe una única conexión.

El problema fue que la cámara de la entrada ve la tablet de pared encendida y el LED del telefonillo, y generaba "movimiento" casi continuo. Lo solucioné con máscaras de movimiento sobre esas zonas y un filtro de personas. Ojo si usas Frigate 0.17 o posterior: las máscaras son diccionarios, no listas, y una lista da un error de validación:

```yaml
cameras:
  entrada:
    motion:
      mask:
        tablet:
          friendly_name: Tablet de pared
          enabled: true
          coordinates: 0.680,0.715,0.742,0.715,0.742,0.806,0.680,0.806
```

Además dejé de apoyar las automatizaciones en el sensor de movimiento de Eufy y pasé a la ocupación por persona de Frigate, que no se dispara con la tablet.

El punto débil sigue siendo el RTSP de las cámaras, que se ha caído alguna vez. Se recupera apagando y encendiendo el interruptor de RTSP de cada cámara desde Home Assistant. La idea pendiente es automatizarlo para que ocurra solo cuando los fotogramas por segundo caigan a cero.

## 6. Histórico y alertas con Prometheus y Grafana

Home Assistant guarda poco histórico, así que lo exporto a Prometheus y lo pinto en Grafana. Monté una segunda instancia de Prometheus solo para Home Assistant, con retención de cinco años, porque el Prometheus principal, con 15 días, ya ocupaba unos 780 MB y el disco estaba al 84 %. La integración `prometheus` filtra por dominios para no exportarlo todo:

```yaml
prometheus:
  filter:
    include_domains:
      - sensor
      - binary_sensor
      - light
      - cover
      - switch
      - update
      - media_player
```

Salen unas 230 entidades, muestreadas cada 60 segundos. En Grafana tengo paneles de Salud (entidades no disponibles, baterías, reinicios), de Casa (luces encendidas por estancia, persianas, termo), de Cámaras (detecciones por día y hora), uno del clima del salón y otro del MikroTik. Las alertas usan el alerting interno de Grafana con Telegram como canal, y los avisos del router (reinicio, recursos altos, versión nueva de RouterOS, Deco sin Internet) me llegan al iPhone desde Home Assistant. Una limitación que conviene tener presente: al muestrear cada minuto se pueden perder eventos más cortos, así que las detecciones de cámara son orientativas.

## 7. Las automatizaciones principales

Esto es lo que hace la casa por sí sola. Un aviso honesto: cuando escribí el registro, solo la luz de la escalera estaba probada con un evento real. El resto, timbre, entrada de madrugada y desván, estaba esperando su primera prueba en condiciones de verdad.

Casi todas siguen el mismo camino, de la cámara a la luz, y por eso conviene entenderlo una vez:

![Diagrama del camino de un evento: cámara, Frigate, MQTT, Home Assistant y acciones](/images/posts/home-assistant-y-homelab/flujo-evento.svg)

Por la mañana, entre las 07:45 y las 09:00, el primer movimiento de la cámara de la entrada abre las persianas y los estores de cocina y salón, una sola vez al día. Por la noche, el sensor IKEA de la escalera enciende la luz al 70 % durante dos minutos cuando ya ha anochecido.

El timbre del portal es la que más piezas tiene. Me llega una notificación al iPhone con un botón para abrir la puerta, que pide autenticación; el HomePod del salón dice en voz alta que alguien llama a la puerta de la calle, solo entre las 09:00 y las 22:00; y si es de noche se encienden seis luces de la entrada durante cinco minutos. Cada vez que se desbloquea la puerta de la calle queda anotado en el Registro y me avisa. Y el Ring Intercom me avisa al bajar del 20 % de batería, y con un aviso urgente por debajo del 10 %.

Entre las 00:00 y las 07:00, si Frigate detecta una persona en la entrada, se encienden dos luces durante tres minutos. Es la que mejor resume el truco de usar la ocupación por persona de Frigate en vez del movimiento de Eufy (los identificadores de las luces están simplificados):

```yaml
alias: Luces de la entrada por movimiento de madrugada
triggers:
  - trigger: state
    entity_id: binary_sensor.entrada_person_occupancy
    to: "on"
conditions:
  - condition: time
    after: "00:00:00"
    before: "07:00:00"
actions:
  - action: light.turn_on
    target:
      entity_id: [light.entrada_2, light.entrada_4]
  - delay: "00:03:00"
  - action: light.turn_off
    target:
      entity_id: [light.entrada_2, light.entrada_4]
```

En el desván, de noche y con movimiento en su cámara, se encienden tres luces en azul y se apagan a los cinco minutos sin movimiento, con un límite de seguridad de cuatro horas por si algo se atasca. Y los avisos del router, ya los mencioné, reinicio, recursos altos, versiones nuevas y caída de Internet en la malla, llegan siempre al iPhone.

### El termo, según el precio de la luz

Esta es de las que más me ha gustado montar. Conecté el termo de agua (1.500 W) a un Fibaro Wall Plug, que mide la potencia real, y activé la integración `pvpc_hourly_pricing`, que da el precio de cada hora de la tarifa PVPC. Para poder apagarlo desde Home Assistant tuve que desactivar el parámetro "Always On" del enchufe. Con los datos de los primeros días, unos 2,6 kWh al día y el 60 % del consumo entre las 17:00 y las 23:00, calculé un ahorro de entre 11 y 16 euros al mes.

La lógica son tres piezas. Un interruptor `input_boolean` de modo ahorro (apagado, el termo queda siempre encendido), un sensor que elige las horas más baratas y un binario que dice si ahora se puede calentar. Entre semana se eligen las 3 horas más baratas de 0 a 7 h y las 3 más baratas de 11 a 17 h; en fin de semana, las 4 más baratas de 0 a 9 h y las 2 más baratas de 11 a 17 h. La automatización solo traduce ese binario a encendido o apagado, y lo hace también cuando arranca Home Assistant:

```yaml
alias: Termo - calentar solo en horas baratas
triggers:
  - trigger: state
    entity_id: binary_sensor.termo_calentamiento_permitido
  - trigger: homeassistant
    event: start
actions:
  - action: >-
      switch.turn_{{ 'on' if is_state('binary_sensor.termo_calentamiento_permitido', 'on') else 'off' }}
    target:
      entity_id: switch.enchufe_fibaro
```

Lo que falta es medir el ahorro real tras una o dos semanas y ajustar el número de horas si me quedo sin agua caliente.

### Calefactores con enchufe y termómetro

Para calentar solo cuando hace falta uso calefactores sin domótica propia, enchufados a enchufes inteligentes y gobernados por un termómetro de la misma estancia. En el despacho la automatización funciona de lunes a viernes y busca llegar a 18,5 °C ya a las 8:00, porque se trabaja de 8 a 17 h. En el dormitorio estoy montando la lógica para calentar en las horas baratas de la tarifa y dejar solo lo mínimo en la punta de la tarde.

## 8. Paneles: tablet y iPad

Una tablet Android vieja, una Teclast T30 de 10,1 pulgadas, en horizontal y siempre enchufada, hace de panel de pared. Tiene un dashboard propio con vistas de Inicio, Luces, Persianas y Cámaras, y un botón de abrir la puerta de la calle que pide confirmación antes de actuar. El iPad Air 2 es un segundo panel en modo kiosco, con el plano de la casa en 3D (NeonPlan, por HACS) y las gráficas del tiempo.

El plano, con estancias, puertas, ventanas, luces, persianas y sensores, vive en un JSON de edificio que lee NeonPlan. Partí de un boceto en draw.io y lo probé en un dashboard aparte antes de llevarlo a los paneles.

## 9. Reutilizar lo viejo en un marco moderno

Si miro el montaje de conjunto, lo que más me gusta es que casi nada es nuevo. Hay mucho hardware que estaba aparcado o que nunca fue "inteligente", y Home Assistant, Docker y un puñado de integraciones modernas lo han puesto a trabajar como si lo fuera.

- **Una tablet Android vieja** (la Teclast T30) es hoy el panel de pared, y **un iPad Air 2** que ya no daba para casi nada es el segundo panel, con el plano 3D de la casa.
- **Una Raspberry Pi 2**, un modelo con casi diez años y menos de 1 GB de RAM, mueve la red Z-Wave sin despeinarse con zwave-js-ui y Node 20.
- **Los calefactores y el termo de siempre** no tienen nada de domótica. Un enchufe inteligente y un termómetro los convierten en aparatos que se encienden solo cuando toca y al precio justo.
- **Las persianas** son las de toda la vida; lo que las hace inteligentes es el módulo Fibaro que va detrás del interruptor.
- **El Roborock S5**, un aspirador de hace años que la integración oficial ni reconoce, funciona en local y sin nube gracias a `Xiaomi Miio`.
- **Las cámaras Eufy**, pensadas para su nube, graban en mi servidor con Frigate, y un par de ESP32 baratos amplían el alcance Bluetooth de toda la casa.

El patrón se repite: lo viejo aporta el hierro y la capa moderna (contenedores, MQTT, Matter, ESPHome, detección con IA en CPU) aporta la inteligencia. Sale más barato, evita tirar cosas que funcionan y, de paso, te obliga a entender cómo habla cada pieza.

![Diagrama de cómo el hardware viejo gana una función nueva con una capa moderna](/images/posts/home-assistant-y-homelab/viejo-y-moderno.svg)

## 10. Backups del sistema

Es la parte menos vistosa de todo esto, y la que más se agradece el día que algo falla. Lo que he ido montando sigue una idea sencilla: cada servicio importante tiene su propia copia, programada de madrugada para que no se pisen entre sí, y todas las importantes acaban en el Synology. Esto es, simplificado, lo que corre cada noche y adónde va:

![Diagrama de las copias de seguridad: qué se copia, a qué hora y que casi todo termina en el Synology](/images/posts/home-assistant-y-homelab/backups.svg)

### Home Assistant

Home Assistant hace su copia automática, y además tengo una automatización que los domingos a las 04:00 comprueba que esa copia se ha hecho y me avisa al iPhone si no. Prefiero que me lo diga la casa a descubrirlo el día que necesito restaurar.

### Vaultwarden, lo más delicado

Aquí están mis contraseñas, así que es la copia que más cuido. Un cron diario a las 04:00 lanza un script que no copia el fichero de la base de datos tal cual, porque está en uso, sino que pide a SQLite una copia consistente con `sqlite3 .backup`. Luego empaqueta la base, la configuración, los adjuntos y los envíos (sin la caché de iconos) y lo replica al Synology con `rsync`, usando una clave SSH que solo sirve para eso.

Dejé también anotado el procedimiento para comprobar que una copia sirve, que es levantar un Vaultwarden desechable apuntando a los datos extraídos, sin tocar el de verdad:

```bash
mkdir -p /tmp/vw_restore
tar -xzf <fichero_de_copia> -C /tmp/vw_restore
docker run --rm -p 8099:80 -v /tmp/vw_restore:/data vaultwarden/server:latest
```

### OpenGym

La copia de OpenGym sale a las 04:30, justo después de la de Vaultwarden. El script empaqueta la carpeta de datos desde dentro de un contenedor, porque pertenece a root, y antes de replicar comprueba que el `.tar.gz` se puede leer entero, no vaya a ser que copie un fichero a medias. Guarda 14 días en local y deja una réplica en el Synology. Restaurar es parar el stack, extraer el archivo sobre la carpeta de datos y volver a levantar con `docker compose up -d`.

### El servidor Pop!_OS entero, con restic

Para el servidor Pop!_OS no quería ir contenedor a contenedor, así que lo cubro con restic. Cada día a las 02:00 copia `/home`, `/etc`, `/var` y `/boot` a un repositorio en el NAS, dejando fuera cachés, papeleras, miniaturas, `/var/log` y los pseudo-sistemas de archivos. Restic deduplica: el primer backup ocupó 3,35 GB de unos 6,5 GB de datos, y conserva 6 snapshots diarios, podando solo los antiguos. Los comandos que uso para mirarlo:

```bash
sudo restic -p /root/.restic_pass -r /mnt/software/restic snapshots
sudo restic -p /root/.restic_pass -r /mnt/software/restic check
# restaurar a una carpeta temporal y copiar solo lo necesario
sudo restic -p /root/.restic_pass -r /mnt/software/restic restore latest --target /tmp/restore --path /home
```

### Valheim

El servidor de Valheim se cuida solo: la propia imagen hace una copia de los mundos cada 6 horas y guarda 7 días, con dos variables (`BACKUPS_CRON` y `BACKUPS_MAX_AGE`). Es lo único de esta lista que se queda en la misma máquina.

### La configuración también es código

Aparte de los datos, quería poder reconstruir las máquinas. Por eso la configuración de los servidores vive en un repositorio privado de Git, con playbooks de Ansible que simulo con `--check --diff` antes de aplicar. Las reglas son estrictas: nunca se sube una contraseña, una clave ni un `.env`, y el `.gitignore` bloquea las extensiones típicas. Se quedan fuera a propósito los secretos de Home Assistant y su carpeta `.storage`, la clave privada de WireGuard, la configuración de AdGuard con el hash de su contraseña y cualquier `.env`. Antes de cada commit pasé un escaneo de secretos. Para los proyectos de código, un cron en el Mac mini hace cada noche a las 22:00 un commit y un push automáticos de lo que haya cambiado en los repos de GitHub y me manda el resumen por Telegram.

Los routers los cubre otra vía: el MikroTik me envía por correo su copia de configuración, y el Z-Wave, que merece su propio apartado.

### El eslabón flojo: Z-Wave

Cuando revisé la Raspberry Z-Wave en noviembre me llevé un buen susto, porque las copias automáticas de zwave-js-ui estaban desactivadas (`storeBackup` y `nvmBackup` en falso). Todo vivía en una única microSD, la pieza que antes falla, y en el stick no había ninguna copia de su memoria interna. Eso es justo lo que permite pasar la red a un stick nuevo sin reincluir los dispositivos uno por uno. Sin esa copia, cambiar el stick significaría volver a emparejar cada módulo a mano.

Ese mismo día hice una copia manual de la carpeta de datos, unos 843 KB, que contiene las claves de red, así que no se puede dejar suelta: hay que cifrarla, guardar la contraseña en Vaultwarden y copiarla al NAS. Dejé escritos los dos planes de recuperación. Si se rompe la Pi o la SD, grabo un sistema limpio, reinstalo Node y zwave-js-ui con la misma versión, recupero la unidad de systemd y la regla udev del repositorio, y restauro la carpeta de datos. Si se rompe el stick, uno del mismo modelo y restaurar la copia de la memoria interna desde el panel.

### Lo que he aprendido de las copias

- **Una copia es un secreto más.** La de OpenGym lleva la clave de sesión y claves de proveedores, y la de Z-Wave las claves de la red. Las trato como sensibles, y las carpetas con copias provisionales, como la que hice al rotar credenciales, se borran pasados unos días porque guardan claves antiguas.
- **Todo va al Synology.** Las copias de Vaultwarden y OpenGym, el repositorio de restic y, una vez cifrada, la de Z-Wave terminan en el mismo NAS. Funciona mientras no le pase nada al propio Synology, así que reforzarlo es lo siguiente que habría que pensar.
- **Una copia que nunca has restaurado es una esperanza.** Por eso dejé documentado el procedimiento de Vaultwarden, y por eso me interesa que la auditoría de Home Assistant me avise en vez de fiarme de que "estará haciéndose".

## 11. Lo que salió mal

- **Eufy y el RTSP.** Captcha, bloqueo de login y flujos que dejan de responder tras reiniciar HA. Frigate depende de ese flujo, así que hay que vigilarlo.
- **Falsos movimientos.** La tablet de pared y el LED del telefonillo disparaban el sensor de la cámara. Solucionado con máscaras y detección de personas.
- **IKEA.** El listener de eventos se cae de vez en cuando y hay sensores que dejan de estar disponibles.
- **El disco.** Casi se llena con el Prometheus principal, de ahí la segunda instancia con retención larga.
- **Seguridad.** Cada sesión de depuración deja tokens y contraseñas usados, y hay que rotarlos después; lo tengo anotado como tarea pendiente. Las credenciales viven en el gestor de contraseñas, no en las notas.
- **Un problema aún abierto.** De forma aleatoria salta el diferencial general del cuadro y la casa pierde corriente, y los servidores se reinician. Todavía no he dado con la causa.

## 12. Siguientes pasos

- Cerrar el hueco de Z-Wave: activar las copias automáticas, hacer la copia de la memoria del stick y guardar ambas cifradas en el NAS.
- Un playbook de copias para los volúmenes críticos que aún no la tienen, como Grafana y n8n.
- Probar con eventos reales el timbre, la entrada de madrugada y el desván.
- Construir nodos con ESP32 y ESPHome, además de los proxies Bluetooth.
- Instalar el runtime de NVIDIA para Docker y valorar la GPU en Frigate.
- Integrar el ventilador Xiaomi, que `Xiaomi Miio` no reconoce.
- Medir el ahorro real del termo y de los calefactores.
