---
title: Getting started with the TaishanPi 3M
sidebar_label: Getting started
description: Boot Armbian on the JLCLab TaishanPi 3M, from a microSD card through the UEFI firmware or from the eMMC.
---

import {ArmbianBoardId, BranchKernel} from '@site/src/components/Generated';

# Getting started with the TaishanPi 3M

**Applies to:** Armbian; for the vendor images see [Install a vendor image](./install-system.md)

This page takes a new JLCLab TaishanPi 3M to a running Armbian system.

## How the board boots

The TaishanPi 3M's BootROM boots from the eMMC, then USB. It never boots
from the microSD card. A card starts only through a boot loader on the
eMMC that loads it from the card
([Maskrom Studio design notes](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/dev/design.md#armbian-or-the-firmware-onto-an-sd-card-or-usb-drive)).

:::danger Do not erase the eMMC boot loader
Erasing the eMMC does not make the board fall through to the microSD card.
With no boot loader on the eMMC the board does not boot at all, and only
[MaskROM mode](./maskrom.md) brings it back.
:::

There are two ways to run Armbian:

- [Armbian on a microSD card](#armbian-on-a-microsd-card), started by the
  community UEFI firmware on the eMMC. The eMMC keeps the firmware.
- [Armbian on the eMMC](#armbian-on-the-emmc), written over USB with
  Maskrom Studio.

Both replace the vendor's preinstalled system on the eMMC. The vendor's images can be
downloaded again from their
[download center](https://wiki.lckfb.com/en/tspi-3-rk3576/download-center.html).

## What you need

- The board and its antenna.
- A 5 V USB-C power supply. LCKFB sells a 5 V / 3 A adapter for this board
  ([accessories](../accessories.md#power-and-cooling)). Use the USB-C port
  marked PWR.
- A USB-C cable from the port marked OTG+DP to a computer, for writing the
  eMMC.
- A screen (HDMI, or an official MIPI DSI screen) and a USB keyboard.
- For the first way: a microSD card and a card reader.
- Optional: a USB-serial adapter for the
  [serial console](../hardware/index.md#serial-console) (1500000 baud, 8N1).

## Get the image

Download Armbian for the board from
[armbian.com/lckfb-taishanpi-3m](https://www.armbian.com/lckfb-taishanpi-3m/).
Armbian still uses the board ID <ArmbianBoardId soc="rk3576" />. There are two kernel
branches ([details](../armbian/index.md)):

- **vendor**: Rockchip's kernel, <BranchKernel slug="lckfb-taishanpi-3m" branch="vendor" />. The MIPI camera works only here.
- **edge**: a mainline kernel, <BranchKernel slug="lckfb-taishanpi-3m" branch="edge" />. DisplayPort reaches 2560 x 1440 at 60 Hz
  with the DSI screen in use.

## Armbian on a microSD card

The [edk2-rk3576](https://github.com/gahingwoo/edk2-rk3576) UEFI firmware
on the eMMC starts Armbian from the card through its boot menu entry
**Armbian (U-Boot)**. Armbian then runs with its own U-Boot, kernel and
device tree. Test status of this path:
[the firmware's Armbian guide](https://github.com/gahingwoo/edk2-rk3576/blob/main/docs/armbian-boot.md).

1. **Write the firmware to the eMMC.** Put the board in
   [MaskROM mode](./maskrom.md), open
   [flash.gahingwoo.com](https://flash.gahingwoo.com/) in Chrome or Edge,
   and write "UEFI firmware, whole image" for the TaishanPi 3M. This needs a
   Linux or macOS computer; from a Windows PC, install
   [Armbian on the eMMC](#armbian-on-the-emmc) instead. Details and other tools:
   [UEFI firmware](../other-systems/uefi.md#install-the-firmware).
2. **Write Armbian to the card** with
   [balenaEtcher](https://etcher.balena.io/) or any other image writer.
3. **Put the card in before powering on.** The firmware looks for
   Armbian's U-Boot once per boot.
4. **Start Armbian.** During the boot countdown press Esc or F2 (two
   fingers on the touch screen), open **Boot Manager** and choose
   **Armbian (U-Boot)**. The board restarts into Armbian.

This starts Armbian once; the next boot is the firmware again. To start
Armbian at every boot, open **Boot Settings** in the firmware setup and set
**Default System** to Armbian (U-Boot)
([choosing the system at boot](https://github.com/gahingwoo/edk2-rk3576/blob/main/docs/choose-system.md)).

:::warning Keep the firmware safe
In this Armbian, do not run `armbian-install` or the boot loader update in
`armbian-config`. They can write Armbian's U-Boot over the firmware on the
eMMC.
:::

With an official DSI screen attached, Armbian enables the screen's overlay
on the first boot and restarts. That restart lands in the firmware: choose
Armbian (U-Boot) again.

## Armbian on the eMMC

[Maskrom Studio](https://github.com/gahingwoo/maskrom-studio) is a
desktop app (Windows, macOS, Linux) that writes an Armbian image to the
eMMC over USB in MaskROM mode. It checks the image against Armbian's
SHA-256 sum and signature.

What has run on a board: [Maskrom Studio's test record](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/dev/testing.md#tested).

1. Install Maskrom Studio from its
   [releases page](https://github.com/gahingwoo/maskrom-studio/releases)
   ([install notes](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/install.md)).
   On Windows (x64), version 0.4.0 or later is needed, with Rockchip's own
   driver: run Rockchip's DriverAssistant once ([steps](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/install.md#windows)); a WinUSB driver from Zadig has to be [removed first](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/install.md#remove-a-winusb-driver). On Linux, the `.deb` and `.rpm` packages add the udev rule.
2. Put the board in [MaskROM mode](./maskrom.md)
   with the OTG+DP port connected to the computer.
3. In the app, choose the TaishanPi 3M and the Armbian task, then pick how
   Armbian starts:
   - **Armbian's own U-Boot replaces the firmware**: a plain Armbian
     install. Everything on the eMMC is replaced. Needs Linux or macOS.
   - **Keep the UEFI firmware**: Armbian on the eMMC behind the
     [UEFI firmware](../other-systems/uefi.md#armbian-with-the-uefi-firmware-kept).

Full steps: [Maskrom Studio, using the app](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/use.md#back-to-linux-or-the-factory-system).

## First boot

On the first start Armbian asks for a root password, a user account and
the time zone. With an official DSI screen attached, it also enables the
screen's overlay and reboots once
([screen detection](../armbian/index.md#screen-detection)). The setup wizard,
SSH and networking are described in
[First boot and login](../../system-usage/first-boot.md).

## Next

- [Armbian on the TaishanPi 3M](../armbian/index.md): what works, screens, the
  4G module.
- [System usage](/system-usage): armbian-config, networking, SSH,
  updates and kernels. With the UEFI firmware kept, skip its
  `armbian-install` steps.
- [Accessories](../accessories.md).
- [FAQ](../faq.md).
