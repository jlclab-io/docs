---
title: Serial console on the TaishanPi 4M
sidebar_label: Serial console
description: Connect to the debug UART of the JLCLab TaishanPi 4M at 1500000 baud.
---

# Serial console

**Applies to:** LCKFB vendor images (Buildroot, Debian 12, Ubuntu). No
public test result on Armbian.
**Source:** LCKFB wiki, debug log pages for [Buildroot](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/serial-debug.html), [Debian](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/serial-debug.html), [Ubuntu](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/serial-debug.html).

The debug UART of the JLCLab TaishanPi 4M is a three-pin header on the side
of the board. Connect a USB to TTL serial adapter to it. LCKFB sells its
own CH343P adapter
([LCKFB project page](https://lckfb.com/project/detail/lckfb-ch343p-usb-to-ttl-type-a?param=baseInfo&collection=e74002cdece14910b270b39aa06807e9)).

TODO(source needed): pin order of the three-pin header. The wiki shows it
only in a photo.

## Settings

| Setting | Value |
|---|---|
| Baud rate | 1500000 |

## MobaXterm

LCKFB uses [MobaXterm](https://mobaxterm.mobatek.net/download-home-edition.html)
Home Edition on Windows:

1. **Session** > **Serial**.
2. Choose the COM port of the adapter.
3. Type `1500000` into the speed field. It is not in the drop-down list.
4. Open the session.
