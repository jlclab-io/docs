---
title: Armbian on the TaishanPi 4M
sidebar_label: Armbian
description: Install Armbian on the JLCLab TaishanPi 4M, what was tested on the board, and how its screens are found.
---

import {ArmbianAvailability, ArmbianImages, ArmbianMaintainer, BranchKernel, CompareWithOthers, DeviceTreeStatus} from '@site/src/components/Generated';

# Armbian on the TaishanPi 4M

**Applies to:** Armbian; for the LCKFB images see [Install a system](../getting-started/install-system.md)

<ArmbianMaintainer slug="lckfb-taishanpi-4m" line />

<ArmbianAvailability soc="rk3588" name="TaishanPi 4M" />

## Download {#download}

You have a Linux or macOS computer? Then there is nothing to download by hand:
[Maskrom Studio](#maskrom-studio) gets the image itself.

Otherwise choose the desktop you like:

<ArmbianImages slug="lckfb-taishanpi-4m" />

New to Linux? Take the GNOME desktop.

### Kernel {#kernel}

`vendor` is Rockchip's kernel, <BranchKernel slug="lckfb-taishanpi-4m" branch="vendor" />. `edge` is
mainline Linux with Armbian's patches, <BranchKernel slug="lckfb-taishanpi-4m" branch="edge" />;
[what mainline itself has](#device-tree-status). You can change to the other one without a new image:

- At the first start, with a network connection, in the
  [setup wizard](../../system-usage/first-boot.md#desktop-and-kernel).
- Later with `sudo armbian-config`: **System**, **Kernel**
  ([Kernels and overlays](../../system-usage/kernels.md)).

What runs with which kernel: [Tested on hardware](#tested-on-hardware).

## Install {#install}

| Your computer | Way |
|---|---|
| Linux or macOS | [Maskrom Studio](#maskrom-studio), straight onto the eMMC |
| Windows | [With a microSD card](#microsd) |

### With Maskrom Studio {#maskrom-studio}

This erases the eMMC: the system on it, and the UEFI firmware if it is there.
The vendor's system can be [written again](../../troubleshooting.md#factory-system).

1. Take microSD cards and USB sticks out of the board. Connect the screen, a
   keyboard and a network cable.
2. Install [Maskrom Studio](https://github.com/gahingwoo/maskrom-studio/releases)
   0.5.1 or later
   ([how](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/install.md)).
3. In the app choose the TaishanPi 4M, then **Install Linux (Armbian)**, then a
   desktop (GNOME or KDE Plasma) or **Without a desktop**.
4. Put the board in [MaskROM mode](../getting-started/maskrom.md#maskrom-mode).
   The app's status line turns green.
5. Tick the box, click **Start**, then **Erase and write**. The app downloads
   the image, checks it and writes it. Leave the cable in until the app says it
   is done.
6. The board restarts into Armbian. A wizard asks for a user name and a password
   ([First boot and login](../../system-usage/first-boot.md)). You are done
   when the desktop or a login prompt shows.

It does not start? Write it once more; MaskROM mode always works.
What has run on which board:
[test record](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/dev/testing.md#tested).

### With a microSD card {#microsd}

The board starts its eMMC first and only then the microSD card, so the eMMC
has to be empty. Emptying it needs a Windows PC.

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
5. The same wizard as above asks for a user name and a password.
6. To run without the card, copy the system to the eMMC:

   ```bash
   sudo armbian-install
   ```

   ([Installing to eMMC](../../system-usage/install-to-internal-storage.md)).
   Then power off and take the card out.

The start from a card follows the boot order LCKFB describes. If the screen
stays dark, the [serial console](../getting-started/interfaces/serial-console.md)
shows where it stops.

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

## Device tree status in Armbian's kernels {#device-tree-status}

The device tree tells the kernel which hardware is on the board. This is a
static analysis of the one Armbian ships: whether a feature's nodes are
enabled and have an in-tree driver. It is not a hardware test.

<DeviceTreeStatus slug="lckfb-taishanpi-4m" />

Overlays are not part of the analysis: a [DSI screen](#screens) is turned on
by its overlay, so MIPI DSI can show as disabled here.

<CompareWithOthers slug="lckfb-taishanpi-4m" />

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
