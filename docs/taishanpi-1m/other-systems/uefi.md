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
need it to run Armbian or the LCKFB images.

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

What works under Windows, and what does not yet (there is no GPU driver),
is listed in the firmware's
[release notes](https://github.com/gahingwoo/quartz64_uefi/releases).

## Linux

Linux started through this firmware has no picture on the 3.1in screen
until the panel is supported in mainline Linux.
