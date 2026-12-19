---
title: Serial console on the TaishanPi 4M
sidebar_label: Serial console
description: Connect to the debug UART of the JLCLab TaishanPi 4M at 1500000 baud.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# Serial console

**Applies to:** any system · **Source:** [LCKFB wiki: Buildroot debug log](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/serial-debug.html), [LCKFB wiki: Debian 12 debug log](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/serial-debug.html), [LCKFB wiki: Ubuntu 24 debug log](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/serial-debug.html), [LCKFB wiki: product overview (board photo with silkscreen)](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/)

<InterfaceLocator board="4m" side="front" n={18} label="Debug UART" />

The debug UART of the JLCLab TaishanPi 4M is a three-pin connector on the
bottom edge of the top side, between the IR receiver and the LEDs. Connect
a 3-wire USB to TTL serial adapter to it. LCKFB sells its
own CH343P adapter
([LCKFB project page](https://lckfb.com/project/detail/lckfb-ch343p-usb-to-ttl-type-a?param=baseInfo&collection=e74002cdece14910b270b39aa06807e9)).

## Pin order

The silkscreen next to the connector, in the vendor's annotated board photo,
reads R, T, G from left to right, seen from the top side with the
Ethernet ports at the top:

| Pin (left to right) | Signal | Connect to the adapter |
|---|---|---|
| R | RX | TX |
| T | TX | RX |
| G | GND | GND |

![Debug UART connector with the R, T, G silkscreen](/img/taishanpi-4m/serial-connector.webp)

## Settings

| Setting | Value |
|---|---|
| Baud rate | 1500000 |

## MobaXterm

LCKFB uses [MobaXterm](https://mobaxterm.mobatek.net/download-home-edition.html)
Home Edition on Windows; the installer is also in the `mobaxterm` folder
of the [download center](../../downloads.md):

1. **Session** > **Serial**.
2. Choose the COM port of the adapter.
3. Type `1500000` into the speed field. It is not in the drop-down list.
4. Open the session.
