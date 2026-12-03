---
title: Debug serial console
sidebar_label: Debug serial
description: Wire a USB-to-TTL adapter to the debug UART of the TaishanPi 3M and open the serial console with MobaXterm.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# Debug serial console

**Applies to:** any system · **Source:** [LCKFB wiki: Android 14 serial debugging](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/android14-usage/serial-debug.html), [LCKFB wiki: Ubuntu 24 serial debugging](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/ubuntu24-usage/serial-debug.html), [LCKFB wiki: Debian 12 serial debugging](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/debian12-usage/serial-debug.html), [LCKFB wiki: Buildroot serial debugging](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/buildroot-usage/serial-debug.html)

<InterfaceLocator board="3m" side="front" n={15} label="Debug UART" />

The JLCLab TaishanPi 3M has a three-pin debug UART header on the side of the board (number 15 on [Hardware](../../hardware/index.md#front-and-rear-views)). The pins are marked `G`, `R` and `T`. The console runs at 1500000 baud; see also [Serial console](../../hardware/index.md#serial-console).

## Wire the adapter {#wire-the-adapter}

Connect a USB-to-TTL adapter to the header:

| Adapter | Board |
|---|---|
| `GND` | `G` |
| `TXD` | `R` |
| `RXD` | `T` |

![Wiring of a USB-to-TTL adapter to the G, R and T pins of the TaishanPi 3M debug UART header](/img/taishanpi-3m/interfaces/debug-uart-wiring.webp)

LCKFB uses its own CH343P adapter: [LCKFB CH343P USB to TTL](https://lckfb.com/project/detail/lckfb-ch343p-usb-to-ttl-type-a?param=baseInfo&collection=e74002cdece14910b270b39aa06807e9).

## Open the console with MobaXterm {#open-the-console-with-mobaxterm}

1. Download the `Home Edition` installer from the [MobaXterm website](https://mobaxterm.mobatek.net/download-home-edition.html) and install it.
2. Open MobaXterm, click `Session` at the top left and choose the `Serial` tab.
3. Select the COM port of the adapter (for example `COM29`).
4. Type `1500000` into the baud rate field. The drop-down list does not contain 1500000, so type the value instead of picking it from the list.
5. Open `Advanced Serial settings` and set 8 data bits, 1 stop bit, no parity and no flow control.
6. Click `OK` to open the port.

## Android 14 {#android-14}

On Android the serial port is only a live log output, for reading the system log when ADB is not available. Its output is large and hard to filter. For debugging and logs, use [ADB](./adb.md).

## Debian 12 and Ubuntu 24 {#debian-12-and-ubuntu-24}

Open the port and log in. After the first flash the board reboots once on its own; wait for it.

:::tip User name and password
User name: `lckfb`

Password: `lckfb`
:::

## Buildroot {#buildroot}

Open the port. The console gives a root shell:

```text
root@rk3576-buildroot:/# ls
bin               etc      linuxrc     oem   root  sys     userdata
busybox.fragment  info     lost+found  opt   run   system  usr
data              lib      media       proc  sbin  tmp     var
dev               lib64    mnt         rockchip-test  sdcard  udisk  vendor
root@rk3576-buildroot:/# pwd
/
```

