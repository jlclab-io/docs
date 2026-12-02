---
title: Getting started with the TaishanPi 3M
sidebar_label: Getting started
description: Write Armbian to a microSD card, boot the JLCLab TaishanPi 3M and log in.
---

# Getting started with the TaishanPi 3M

This page takes a new JLCLab TaishanPi 3M to a running Armbian system.

## What you need

- The board and its antenna.
- A USB-C power supply, 5 V. LCKFB sells a 5 V / 3 A adapter for this
  board ([accessories](./accessories.md#power-and-cooling)). Use the USB-C
  port marked PWR, not the one marked OTG+DP.
- A microSD card and a card reader.
- A screen: HDMI, or one of the official MIPI DSI screens.
- A USB keyboard, or an Ethernet cable to log in over SSH.
- Optional: a 3.3 V USB-serial adapter for the
  [serial console](./hardware.md#serial-console) (1500000 baud, 8N1).

## Before you start

:::warning The eMMC boots first
The board comes with a system on its eMMC, and the RK3576 tries the eMMC
before the microSD card. LCKFB's wiki says the board boots from the card
only when the eMMC holds no valid boot image, and erases the eMMC first
(RKDevTool, loader mode, Advanced, Erase All).

The [edk2-rk3576](https://github.com/gahingwoo/edk2-rk3576/blob/main/docs/boards/tspi3m.md)
board notes report that their TaishanPi 3M never booted from a microSD card
alone. If your card does not boot after erasing the eMMC, write Armbian to
the eMMC instead ([below](#option-write-armbian-to-the-emmc-over-usb)).
:::

Erasing the eMMC deletes the preinstalled system. LCKFB's images can be
downloaded again from their
[download center](https://wiki.lckfb.com/en/tspi-3-rk3576/download-center.html).

## Get the image

Download Armbian for the board from
[armbian.com/lckfb-taishanpi-3m](https://www.armbian.com/lckfb-taishanpi-3m/).
Armbian still uses the board ID `lckfb-taishanpi-3m`.

There are two kernel branches ([details](./armbian.md)):

- **vendor**: Rockchip's 6.1 kernel. The MIPI camera works only here.
- **edge**: a mainline kernel (7.3 when Armbian added the board).
  DisplayPort reaches 2560 x 1440 at 60 Hz with the DSI screen in use.

## Write the image to a microSD card

1. Install [balenaEtcher](https://etcher.balena.io/), or use any other
   image writer.
2. Choose the downloaded image file.
3. Choose the microSD card and write.

## First boot

1. Put the card in the microSD slot on the bottom of the board. The slot
   holds a SIM card as well; the microSD card goes in the top position.
2. Connect the screen, keyboard and Ethernet, then the power supply. The
   board starts as soon as it has power.
3. On the first start Armbian asks for a root password, a user account and
   the time zone.

If an official MIPI DSI screen is connected, Armbian detects it on the
first boot, enables its overlay and reboots once. This is expected. See
[screen detection](./armbian.md#screen-detection).

## Option: write Armbian to the eMMC over USB

[Maskrom Studio](https://github.com/gahingwoo/maskrom-studio) is a
desktop app (Windows, macOS, Linux) that writes an Armbian image to the
TaishanPi 3M's eMMC over USB in MaskROM mode, without a microSD card. It
checks the image against Armbian's SHA-256 sum and signature.

:::caution
Maskrom Studio's own status table lists "Armbian onto the eMMC, an SD
card or a USB drive" as **CI only**: it has run in CI against a simulated
board, not on a real one.
:::

1. Install Maskrom Studio from its
   [releases page](https://github.com/gahingwoo/maskrom-studio/releases)
   ([install notes](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/install.md)).
   On Windows, install the WinUSB driver for USB ID `2207:350e` once with
   [Zadig](https://zadig.akeo.ie/). On Linux, the `.deb` and `.rpm`
   packages add the udev rule for you.
2. Put the board in [MaskROM mode](./hardware.md#boot-modes-and-recovery)
   with the OTG+DP port connected to the computer.
3. In the app, choose the TaishanPi 3M and the Armbian task, then pick
   how Armbian starts:
   - **Armbian's own U-Boot replaces the firmware**: a plain Armbian
     install. Everything on the eMMC is replaced.
   - **Keep the UEFI firmware**: Armbian next to the
     [UEFI firmware](./uefi.md#armbian-with-the-uefi-firmware-kept).

Full steps: [Maskrom Studio, using the app](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/use.md#back-to-linux-or-the-factory-system).

## Next

- [Armbian on the TaishanPi 3M](./armbian.md): what works, screens, the
  4G module.
- [Accessories](./accessories.md).
- [FAQ](./faq.md).
