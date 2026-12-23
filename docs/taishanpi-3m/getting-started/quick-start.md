---
title: Getting started with the TaishanPi 3M
sidebar_label: Getting started
description: Boot Armbian on the JLCLab TaishanPi 3M, from a microSD card through the UEFI firmware or from the eMMC.
---

import {ArmbianBoardId, BranchKernel} from '@site/src/components/Generated';

# Getting started with the TaishanPi 3M

**Applies to:** Armbian; for the vendor images see [Install a vendor image](./install-system.md)

This page takes a new JLCLab TaishanPi 3M to a running Armbian system.
Words you do not know: [Words used on these pages](../../glossary.md).

| Your computer | Take |
|---|---|
| Windows PC (x64) | [Armbian on the eMMC](#armbian-on-the-emmc), with **Keep the UEFI firmware** |
| Linux or macOS | the same, or [Armbian on a microSD card](#armbian-on-a-microsd-card) |

You want Windows on the board? [Install Windows](../other-systems/windows.md).

## What you need

- The board and its antenna. Both are in the box.
- A 5 V USB-C power supply. LCKFB sells a 5 V / 3 A adapter for this board
  ([accessories](../accessories.md#power-and-cooling)). Use the USB-C port
  marked PWR.
- A USB-C cable that carries data, from the port marked OTG+DP to a
  computer, for writing the eMMC, and metal tweezers: a new board needs them
  once, for [MaskROM mode](./maskrom.md).
- A screen and its cable (HDMI, or an official MIPI DSI screen) and a USB
  keyboard.
- For the first way: a microSD card and a card reader.
- Optional: a USB-serial adapter for the
  [serial console](../hardware/index.md#serial-console) (1500000 baud, 8N1).

## First power-on {#first-power-on}

The board comes with Android 14 on its eMMC. Start it once before you write
anything: you then know that the board, the supply and the screen work.

1. Press the antenna onto the connector marked `ANT`
   ([where](./interfaces/wifi-bluetooth.md#fit-the-antenna)).
2. Connect the screen to HDMI.
3. Connect the power supply to the USB-C port marked **PWR**. There is no
   power button. The power LED lights and Android starts.

No LED, or the board restarts again and again:
[Power supply](./power-supply.md#signs-of-a-power-problem). An LED but no
picture: [No picture](../../troubleshooting.md#no-picture).

## How the board boots

The TaishanPi 3M starts from its eMMC, the storage chip on the board, then from
USB. It never starts from the microSD card. A card starts only through a boot loader on the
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

## Get the image

Maskrom Studio downloads the image itself: with it, only choose the kernel.
For the microSD way, download it here.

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
device tree. What has run on this path:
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
3. **Put the card in before powering on.** The slot is on the bottom, the
   upper one of the two; the lower is for a SIM. The firmware looks for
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
   On Windows (x64), version 0.4.1 or later is needed, with Rockchip's own
   driver: run Rockchip's DriverAssistant once ([steps](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/install.md#windows)); a WinUSB driver from Zadig has to be [removed first](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/install.md#remove-a-winusb-driver). On Linux, the `.deb` and `.rpm` packages add the udev rule.
2. Put the board in [MaskROM mode](./maskrom.md)
   with the OTG+DP port connected to the computer.
3. In the app, choose the TaishanPi 3M and the Armbian task, then pick how
   Armbian starts:
   - **Armbian's own U-Boot replaces the firmware**: a plain Armbian
     install. Everything on the eMMC is replaced. Needs Linux or macOS.
   - **Keep the UEFI firmware**: Armbian on the eMMC behind the
     [UEFI firmware](../other-systems/uefi.md#armbian-with-the-uefi-firmware-kept).

4. Confirm that the eMMC is erased, and start. When the app says it is done,
   unplug the board, connect screen, keyboard and the PWR port. Armbian
   starts; with the firmware kept, after the firmware's countdown.

Full steps: [Maskrom Studio, using the app](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/use.md#back-to-linux-or-the-factory-system).

## First boot

On the first start a wizard asks for a Wi-Fi network, a user name and a
password. You are done when the desktop or a login prompt shows; if not, see
[Troubleshooting](../../troubleshooting.md#does-not-start). With an official DSI screen attached, it also enables the
screen's overlay and reboots once
([screen detection](../armbian/index.md#screen-detection)). The setup wizard,
SSH and networking are described in
[First boot and login](../../system-usage/first-boot.md).

## Use the hardware {#use-the-hardware}

| | Under Armbian |
|---|---|
| Wi-Fi | Choose the network in the setup wizard or in the desktop's settings; from a terminal: [Networking](../../system-usage/networking.md) |
| Bluetooth | In the desktop's settings, or `bluetoothctl` |
| DSI screens | Connect with the power off. Armbian finds the screen: [screen detection](../armbian/index.md#screen-detection) |
| NPU | [Using the NPU](../app-development/npu.md) |
| Windows instead | [Install Windows](../other-systems/windows.md) |

## Next

- [Armbian on the TaishanPi 3M](../armbian/index.md): what works, screens, the
  4G module.
- [System usage](/system-usage): armbian-config, networking, SSH,
  updates and kernels. With the UEFI firmware kept, skip its
  `armbian-install` steps.
- [Accessories](../accessories.md).
- [FAQ](../faq.md).
