---
title: UEFI firmware on the TaishanPi 1M
sidebar_label: UEFI firmware
description: "A community UEFI firmware for the JLCLab TaishanPi 1M: what it does, how to install it, and Windows 11 on Arm."
---

import {ReleaseAssets} from '@site/src/components/Generated';

# UEFI firmware on the TaishanPi 1M

**Applies to:** the community UEFI firmware from gahingwoo/quartz64_uefi (branch `tspi1m-v2`), with Windows 11 on Arm started from it

A community UEFI firmware (EDK2 / TianoCore) for the JLCLab TaishanPi 1M is
built from the `tspi1m-v2` branch of
[gahingwoo/quartz64_uefi](https://github.com/gahingwoo/quartz64_uefi/tree/tspi1m-v2).
With it the board boots operating systems the way a PC does. You do not
need it to run Armbian or the vendor images.

Project board page:
[TaishanPi 1M](https://github.com/gahingwoo/quartz64_uefi/blob/tspi1m-v2/docs/taishanpi-1m.md).

## Releases

<ReleaseAssets repo="quartz64_uefi" prefix="TAISHANPI-1M" />

The release notes of each version list what was tested on the board and
the known limits:
[releases](https://github.com/gahingwoo/quartz64_uefi/releases).

## In the firmware

- The 3.1in DSI screen: picture, backlight and touch, with an on-screen
  keyboard.
- Simplified Chinese user interface.
- A Boot Manager entry that restarts the board into MaskROM, so later
  writes need no pad shorting.
- "Armbian (U-Boot)": starts Armbian with Armbian's own U-Boot (from
  v2.3-tspi1m.3). See [Linux](#linux).
- Thermal shutdown.

## Install the firmware

:::warning
Writing the image to the eMMC replaces everything on it, including the
LCKFB system and any Armbian install.
:::

Write `TAISHANPI-1M_EFI.img.gz` with one of these:

- To the eMMC, in the browser:
  [EDK2 Webflash](https://flash.gahingwoo.com/), in Chrome or Edge.
- To the eMMC, with the desktop app
  [Maskrom Studio](https://github.com/gahingwoo/maskrom-studio).
- To a microSD card, from sector 0.

The first two need a Linux or macOS computer for now.

With the firmware on the eMMC, the board boots the eMMC first.

## Windows 11 on Arm

Windows 11 23H2 (build 22631) has been installed to the eMMC from the
[woa-rockchip](https://github.com/gahingwoo/woa-rockchip) deploy stick.
Steps:
[Windows on the TaishanPi 1M](https://github.com/gahingwoo/woa-rockchip/blob/main/docs/boards/tspi1m-windows.md).

Before installing:

- In the firmware setup, set **CPU Clock** to 1416 MHz, and fit a heatsink.
  Windows has no CPU frequency scaling on this board.
- Only high-speed USB devices work on the onboard USB-A port. Connect
  keyboards and mice through a USB 2.0 hub.

The driver package of the
[latest woa-rockchip release](https://github.com/gahingwoo/woa-rockchip/releases/latest)
has the 1M drivers, the GPU driver included: the 3.1in screen and HDMI work
as two displays (HDMI needs firmware v2.3-tspi1m.4 or later). Use 0.8.1 or
later: it fixes security problems in the GPU driver of 0.7.0 and 0.8.0.

## Linux

Choose **Armbian (U-Boot)** in the Boot Manager to start Armbian once with
Armbian's own U-Boot, or set **Platform Configuration > Default boot** to
it. Armbian's device tree and the overlays in `armbianEnv.txt` then apply.
Tested with Armbian edge on the eMMC next to the firmware: the expansion
board's Ethernet and the 3.1in screen work. How the firmware finds
Armbian's U-Boot:
[ARMBIAN-ONCE.md](https://github.com/gahingwoo/quartz64_uefi/blob/tspi1m-v2/docs/ARMBIAN-ONCE.md).

:::warning
Do not let Armbian write its own boot loader (`armbian-install`, or
`FORCE_UBOOT_UPDATE=yes`): it overwrites the firmware.
:::
