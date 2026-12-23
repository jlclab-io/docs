---
title: Getting started with the TaishanPi 1M
sidebar_label: Getting started
description: What to buy with the JLCLab TaishanPi 1M, the first power-on, and Armbian on a microSD card or on the eMMC.
---

import {ArmbianBoardId, ArmbianKernels} from '@site/src/components/Generated';

# Getting started with the TaishanPi 1M

**Applies to:** Armbian; for the LCKFB images see [Install a system](./install-system.md)

This page takes a new JLCLab TaishanPi 1M to a running Armbian system.
Words you do not know: [Words used on these pages](../../glossary.md).

## Which variant do you have? {#which-variant}

Look at the model name of your order. It ends with GB of RAM, then GB of
eMMC: `RK3566-2G-16G` has 2 GB of RAM and 16 GB of eMMC.

| Your board | Put Armbian on | Computer |
|---|---|---|
| no eMMC ("1+0") | [a microSD card](#write-the-image-to-a-microsd-card) | any |
| with eMMC ("2+16" and others) | [the eMMC](#armbian-on-the-emmc) | Linux or macOS |
| `0G-0G` | nothing: it has no RAM and no eMMC, and does not start as it is | |

A board with a system on its eMMC starts that and ignores the card.

## What you need

- The board. LCKFB publishes no list of what is in the box:
  TODO(source needed).
- A 5 V, 3 A USB-C power supply ([power input](./interfaces/power.md)).
- A screen with HDMI input, and a cable or adapter from **micro** HDMI.
- A USB keyboard. For a mouse as well, a USB hub: the board has one USB-A
  port.
- An antenna for Wi-Fi and Bluetooth. Without it the board finds no network,
  and it has no Ethernet port of its own.
- Without eMMC: a microSD card and a card reader.
- With eMMC: a USB-C cable that carries data, and tweezers.
- Optional: a USB-serial adapter for the
  [serial console](./interfaces/debug-uart.md) (1500000 baud, 8N1).

Part numbers: [Where to buy](../where-to-buy.md).

## First power-on {#first-power-on}

With eMMC, start the board once before you write anything. You then know
that the board, the supply and the screen work.

1. Take the board out of its box. The box is metal: never power the board
   inside it.
2. Press the antenna onto its connector, number 2 on the
   [board photo](../hardware/index.md#front-and-rear-views).
3. Connect the screen to micro HDMI, gently. The port is easy to tear off.
4. Connect the power supply to the USB-C port. The power LED lights.

With a vendor system on the eMMC, the LED next to the USB port then blinks in
changing colours and the screen shows the LCKFB logo. No LED at all: try
another supply and cable. An LED but no picture: the vendor's Buildroot
images have HDMI only in the one named `hdmi`
([HDMI](./interfaces/hdmi.md)), so go on and install a system.

Without eMMC the screen stays dark until a card with a system is in.

## Get the image

1. Open [armbian.com/lckfb-taishanpi](https://www.armbian.com/lckfb-taishanpi/).
2. Choose a desktop image (GNOME or KDE Plasma), or "minimal" for a system
   with text only.
3. Choose the kernel (<ArmbianKernels slug="lckfb-taishanpi" />).
   [Which kernel does what](../armbian/index.md#test-status). When in doubt,
   take the one the page recommends.

The file name contains <ArmbianBoardId soc="rk3566" /> and ends with `.img.xz`.

## Write the image to a microSD card {#write-the-image-to-a-microsd-card}

For a board without eMMC.

1. Install [balenaEtcher](https://etcher.balena.io/), or use any other
   image writer.
2. Choose the downloaded file. It need not be unpacked.
3. Choose the microSD card and write. Everything on the card is erased.
4. When Etcher says it is done, take the card out. If Windows offers to
   format it, say no.
5. With the power off, put the card in the slot on the back of the board,
   contacts towards the board, until it clicks ([photo](./interfaces/microsd.md)).

Go on with [First boot](#first-boot).

## Armbian on the eMMC {#armbian-on-the-emmc}

For a board with eMMC, from a Linux or macOS computer. There is no way from a
Windows PC yet ([which computer](../../boards.md#which-computer)). Everything
on the eMMC is erased; the vendor's system can be
[written again](../../troubleshooting.md#factory-system).

1. Install [Maskrom Studio](https://github.com/gahingwoo/maskrom-studio/releases)
   ([how](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/install.md)).
2. Choose the TaishanPi 1M, then **Install Linux (Armbian)**, then the image. The app downloads
   and checks it.
3. Put the board in [MaskROM mode](./maskrom.md#maskrom-mode). The app's
   status line turns green.
4. Confirm that the eMMC is erased, and start.
5. When the app says it is done, unplug the board. Connect the screen and
   keyboard, then the power supply.

In December 2026 this job was not tested on a TaishanPi 1M yet. Look at the
[test record](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/dev/testing.md#tested)
first. If it fails, MaskROM mode still works and you can write a
[vendor image](./install-system.md).

## First boot

1. Connect the screen and keyboard, then the power supply.
2. Wait. The first start can take two minutes or longer, and the board may restart
   once by itself when a DSI screen is connected.
3. A setup wizard asks for a Wi-Fi network, a user name and a password
   ([First boot and login](../../system-usage/first-boot.md)).

You are done when the desktop or a login prompt shows. If not:
[Troubleshooting](../../troubleshooting.md#does-not-start).

## Use the hardware {#use-the-hardware}

| | Under Armbian |
|---|---|
| Wi-Fi | Fit the antenna. Choose the network in the setup wizard or in the desktop's settings; from a terminal: [Networking](../../system-usage/networking.md). 2.4 GHz only |
| Bluetooth | In the desktop's settings, or `bluetoothctl` |
| 3.1 inch screen | [Kernel and connection](../armbian/index.md#screens) |
| 10.1 inch screen | No Armbian overlay for this board. Use the [vendor's Android image](./interfaces/mipi-dsi.md#android) |
| NPU | [Using the NPU](../app-development/npu.md) |
| Windows instead | [UEFI firmware and Windows](../other-systems/uefi.md) |

## Next

- [Armbian on the TaishanPi 1M](../armbian/index.md).
- [System usage](/system-usage): armbian-config, networking, SSH,
  updates and kernels.
- [Hardware](../hardware/index.md): the 40-pin header.
- [FAQ](../faq.md).

## Learning path from the LCKFB wiki

The vendor's own quick start
([wiki](https://wiki.lckfb.com/zh-hans/tspi-rk3566/quick-start/)) is a
project: the [Linux phone project](../app-development/projects/linux-phone/index.md),
which builds a small phone around the board. It works on the vendor SDK and
covers a build host, the SDK build, common Linux commands, the device tree,
eDP and MIPI screens, a touch driver, and the phone itself.
