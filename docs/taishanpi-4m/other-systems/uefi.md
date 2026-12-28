---
title: UEFI firmware on the TaishanPi 4M
sidebar_label: UEFI firmware
description: Install the community UEFI firmware on the JLCLab TaishanPi 4M (RK3588), which Windows 11 needs, and the way back.
---

import {LatestRelease} from '@site/src/components/Generated';

# UEFI firmware on the TaishanPi 4M

**Applies to:** the community UEFI firmware from [gahingwoo/edk2-rk3588](https://github.com/gahingwoo/edk2-rk3588)

The UEFI firmware gives the JLCLab TaishanPi 4M a setup screen and a boot menu
like a PC. [Windows 11](./windows.md) needs it; [Armbian](../armbian/index.md)
and the [vendor images](./index.md) do not. Newest version, with its files and
notes: <LatestRelease repo="edk2-rk3588" />.

## What you need

- A Linux or macOS computer ([why](../../boards.md#which-computer)).
- The 12 V supply, an HDMI monitor and a USB keyboard.
- A USB-C data cable for the port marked OTG.
- Nothing else in the board: take out microSD cards, USB sticks and an NVMe
  SSD.

## Install the firmware

:::warning
This erases the eMMC, the vendor's system included.
:::

1. Install [Maskrom Studio](https://github.com/gahingwoo/maskrom-studio/releases)
   ([how](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/install.md)).
2. Choose the TaishanPi 4M, then **UEFI firmware, whole image**.
3. Put the board in [MaskROM mode](../getting-started/maskrom.md#maskrom-mode).
   The app's status line turns green.
4. Confirm, start, and wait until the app says it is done.
5. The board restarts by itself. The monitor shows the firmware's own screen. Without a system on
   the eMMC it goes no further.

## Install Windows

Step by step: [Windows 11 on RK3588 (TaishanPi 4M)](./windows.md#install).

## What works under Windows

The status table: [What works and what does not](./windows.md#what-works).

## Start Armbian from the firmware

With Armbian installed next to it, the **Boot Manager** has an entry
**Armbian (U-Boot)**. It starts Armbian once; the next start is the firmware
again. In that Armbian do not run `armbian-install`: it can write over the
firmware.

## Back to a vendor image

[Back to the factory system](../../troubleshooting.md#factory-system), in
MaskROM mode.
