---
# GENERADO por scripts/sync-vault.mjs desde notes/projects/blog/resucitar-ps-vita-en.md. No editar: se sobrescribe.
title: "Bringing a PS Vita back in 2026: from dead to Ensō in a day"
description: "My PS Vita had been sitting unused for years and would not even turn on. This is how I revived it and unlocked it for good with HENlo, VitaDeploy and Ensō, with a dead memory card along the way and the errors I wish someone had explained."
pubDate: 2026-12-29
project: "ps-vita"
lang: "en"
tags: ["ps-vita", "homebrew", "henlo", "enso", "adrenaline", "retro"]
draft: false
cover: "/images/posts/resucitar-ps-vita/portada.jpg"
---

I am very fond of my PS Vita, and I used it a lot in its day. It is a PCH-1104, the first model, the one with the OLED screen, and it had been sitting at home for years. On 29 December I took it out with a simple idea: unlock it and find it a job.

This is not a clean guide. It is what happened that day, in order, failures included, because the failures were the hardest part to find explained. My console is set to Spanish, so that is what you will see in the photos.

There is also a video, under three minutes long, in Spanish:

<iframe src="https://www.youtube-nocookie.com/embed/r_5XXwmSn2s" title="Video (in Spanish): bringing a PS Vita back in 2026" loading="lazy" style="display:block;width:100%;aspect-ratio:16/9;border:0;border-radius:12px" allow="encrypted-media; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

## Before you start

Three warnings, and then we go:

- **It carries risk.** Installing Ensō modifies the console's boot process. If it is interrupted halfway, you may lose the console.
- **Follow a maintained guide.** The reference is [vita.hacks.guide](https://vita.hacks.guide). This article does not replace it: it covers what to do when something does not go as the guide says.
- **Copies of your own games.** There are no links to commercial games here.

## 1. It will not turn on

I plugged it into the Mac's USB port and got nothing: the PS button blinked amber and the screen stayed black. Two hours later, the same.

I moved it to a 65 W power bank, pressed the power button and the empty battery symbol appeared. It was the first sign of life. A quarter of an hour later, the console booted.

I cannot tell whether the Mac's port or the hub was to blame, so I will stick to the practical part: **if your Vita has been unused for years and blinks amber, try another power source before giving it up for dead.**

![Photo: PS Vita system information screen showing firmware 3.55](/images/posts/resucitar-ps-vita/firmware-355.jpg)

## 2. From 3.55 up to 3.74, in order to go down

It was on firmware 3.55. That sounds like good news, because older firmware is usually easier to unlock, but HENlo, the method that runs from the console's own browser, works from 3.65 to 3.74. So I had to update officially to 3.74 and then downgrade to 3.65, which is where Ensō gets installed.

The plan looked like this:

1. Update to 3.74 from the settings.
2. Open HENlo in the browser and unlock the console. This unlock is temporary.
3. Install VitaDeploy.
4. With VitaDeploy, downgrade to 3.65 and install Ensō, which is permanent.

![Photo: HENlo page in the PS Vita browser](/images/posts/resucitar-ps-vita/henlo.jpg)

## 3. Error 0x80010005

HENlo worked first time. VitaDeploy did not: it downloaded, started extracting and stopped with `0x80010005`.

![Photo: error 0x80010005 while installing VitaDeploy](/images/posts/resucitar-ps-vita/error-vitadeploy.jpg)

My first suspect was the network. I was wrong. That code is an input/output error, and the installer's source code shows where it writes: to `ux0:`, that is, **to the memory card**. HENkaku goes to the internal memory instead, which is why that part did install.

When I tried to format the card, the console rebooted with another error, `C4-10278-8`. Same thing in safe mode. The 64 GB Sony card, which the settings screen listed with its 28 GB free as if nothing were wrong, was dead.

I was saved by an 8 GB Sony card that turned up at home. The same slot formatted it without trouble and the installation went through first time.

![Photo: second attempt at installing VitaDeploy, now with the 8 GB card](/images/posts/resucitar-ps-vita/tarjeta-8gb.jpg)

**If VitaDeploy gives you `0x80010005`, try formatting the card before fighting with the Wi-Fi.** If it refuses, you have your answer.

## 4. Downgrading to 3.65 and installing Ensō

With a healthy card, the rest went smoothly. VitaDeploy has it all in one option, *Install a different OS > Quick 3.65 install*, which downloads the firmware, takes the console from 3.74 to 3.65 and installs Ensō in the same process.

![Photo: Quick 3.65 install option in VitaDeploy](/images/posts/resucitar-ps-vita/quick-365.jpg)

This is the delicate moment: console plugged in, battery charged, hands off.

![Photo: firmware 3.65 installation in progress](/images/posts/resucitar-ps-vita/instalando-365.jpg)

Afterwards I installed three things from VitaDeploy's own *App downloader*:

- **VitaShell**, a file manager with FTP and USB.
- **VitaDB Downloader**, a homebrew catalogue.
- **iTLS**, which adds TLS 1.2 so the console can talk to current servers.

In the menu, iTLS shows up as "iTLS-Enso", and it made me hesitate: it does not install Ensō. They are different things.

### How to tell that Ensō is in place

Restart the console and do not open HENlo. If *HENkaku Settings* still appears in Settings, the unlock has survived the reboot and Ensō is working.

![Photo: HENkaku settings still available after restarting the console](/images/posts/resucitar-ps-vita/enso-confirmado.jpg)

From then on there is one rule: **do not accept any official update.**

## 5. A PSP inside the Vita

The first thing I installed was [Adrenaline](https://github.com/isage/Adrenaline), which boots a PSP system inside the Vita and also handles PS1 games.

And another stumble. Adrenaline downloads the PSP's 6.61 firmware the first time, but on launch it said it could not find `661.PBP`. The download had not been saved, and it never warned me.

![Photo: Adrenaline cannot find the 661.PBP file](/images/posts/resucitar-ps-vita/adrenaline-error.jpg)

I tried copying it over FTP and it was cut off, with the Vita's Wi-Fi losing up to 90% of its packets. I have a mesh network at home, and the console had jumped from one node to another. I have not confirmed that was the cause, but on the previous node everything had gone fine.

I solved it the boring way: download the firmware on the Mac, check its MD5 checksum and copy it over USB with VitaShell to `ux0:data/PSPEMUCFW/661.PBP`. At 14:38 I had a PSP menu on the Vita's OLED screen.

![Photo: PSP menu running on the PS Vita with Adrenaline](/images/posts/resucitar-ps-vita/menu-psp.jpg)

## Error summary

| Symptom | What it was in my case | What I did |
|---|---|---|
| Blinking amber, will not turn on | Drained battery; the Mac's USB was not enough | Charge with a power bank |
| `0x80010005` installing VitaDeploy | Faulty memory card | Swap the card |
| `C4-10278-8` when formatting | The same card | Give it up for dead |
| Adrenaline cannot find `661.PBP` | The download was not saved | Copy it over USB |
| FTP transfers cut off | Unstable Wi-Fi | Switch to USB |

## So, what do I use it for?

From not turning on to having Ensō took less than five hours, and the first two went on waiting for it to charge. Storage is still pending: I have ordered an SD2Vita adapter to replace the 8 GB with a microSD card.

But unlocking it was only the excuse. What I wanted was for it to be useful again, and that goes in the next two chapters: an app of my own to move the blinds at home from the console, and my PC games on the Vita's screen.

*Also available in Spanish: [Resucitar una PS Vita en 2026: de no encender a Ensō en un día](/articulos/resucitar-ps-vita/)*
