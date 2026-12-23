---
title: Armbian on the TaishanPi 4M
sidebar_label: Armbian
description: Install Armbian on the JLCLab TaishanPi 4M, what was tested on the board, and how its screens are found.
---

import {ArmbianAvailability, ArmbianImages} from '@site/src/components/Generated';

# Armbian on the TaishanPi 4M

**Applies to:** Armbian; for the LCKFB images see [Install a system](../getting-started/install-system.md)

<ArmbianAvailability soc="rk3588" name="TaishanPi 4M" downloads="https://github.com/armbian/community/releases" />

## Download {#download}

Armbian's page for this board is
[armbian.com/lckfb-taishanpi-4m](https://www.armbian.com/lckfb-taishanpi-4m/). Look there
first. As long as it says "not found" or lists no image, take one from here.
These are pre-releases that Armbian builds automatically for the community:

<ArmbianImages slug="lckfb-taishanpi-4m" />

`vendor` is Rockchip's kernel. New to Linux? Take the GNOME desktop.

Want to come back to the official page later? Bookmark it. Once it has an image
for the board, use that one for your next installation.

## Install {#install}

The board starts its eMMC first and only then the microSD card, so the eMMC
has to be empty.

1. [Download](#download) an image. The file name ends with `.img.xz`.
2. Write the file to a microSD card with
   [balenaEtcher](https://etcher.balena.io/). It need not be unpacked. If
   Windows then offers to format the card, say no.
3. Empty the eMMC: [Loader mode](../getting-started/maskrom.md),
   then **Erase All** in RKDevTool
   ([steps](../getting-started/boot-from-microsd.md#boot-order)). This removes
   the system on it; the vendor's can be
   [written again](../../troubleshooting.md#factory-system).
4. Power off, put the card in the slot on the bottom of the board, connect
   screen, keyboard and a network cable, and power on.
5. A wizard asks for a user name and a password
   ([First boot and login](../../system-usage/first-boot.md)). You are done
   when the desktop or a login prompt shows.
6. To run without the card, copy the system to the eMMC:

   ```bash
   sudo armbian-install
   ```

   ([Installing to eMMC](../../system-usage/install-to-internal-storage.md)).
   Then power off and take the card out.

The public test had Armbian on the eMMC; the start from a card follows the
boot order LCKFB describes. If the screen stays dark, the
[serial console](../getting-started/interfaces/serial-console.md) shows where
it stops.

## Tested on hardware {#tested-on-hardware}

Results of one board when Armbian added it in December 2026
([first test](https://github.com/armbian/build/pull/11762),
[board files and edge](https://github.com/armbian/build/pull/11796)):

The kernels are explained in [Words used on these pages](../../glossary.md).

| | vendor | edge |
|---|---|---|
| Ethernet | yes | no result |
| NVMe SSD | yes | no result |
| Wi-Fi card in the M.2 E-key slot, Bluetooth | yes | no result |
| DisplayPort on USB-C, 2560 x 1440 | yes | yes, without a DSI screen connected |
| 10.1 inch screen with touch | yes, on DSI1 | no result |
| Microphone, headphones, speaker | yes | no result |
| IMX415 camera on CSI0 | yes | no result |
| EC20: data and calls | yes | no result |
| NPU | no result | yes ([charsiu](../app-development/npu.md)) |

## Screens {#screens}

1. Power off. Never plug the ribbon with the power on.
2. Connect the 10.1 inch screen and its touch cable to DSI0 or DSI1
   ([where](../getting-started/interfaces/mipi-dsi.md)).
3. Power on. Armbian finds the screen, turns its overlay on and restarts once.
   The picture shows after that restart.

Only one DSI screen runs at a time; with two connected, DSI0 is used.

The 3.1 inch screen is not found by itself. On the vendor kernel choose it by
hand: set `SCREEN_AUTODETECT=no` in `/etc/default/lckfb-tspi-4m-screen`, add
`dsi0-c42388916` or `dsi1-c42388916` to the line `overlays=` in
`/boot/armbianEnv.txt` and restart. Edge has no overlay for it.
