---
title: Installing a system on the TaishanPi 1M
sidebar_label: Install a system
description: Write an LCKFB vendor image to the eMMC of the JLCLab TaishanPi 1M over USB-C, or to a microSD card, from Windows, macOS or Linux.
---

# Installing a system

**Applies to:** LCKFB vendor images (Buildroot, Ubuntu, Debian, Android); for Armbian see [Getting started](./quick-start.md) · **Source:** [LCKFB wiki: image flashing guide](https://wiki.lckfb.com/zh-hans/tspi-rk3566/img-download/img-download.html)

The JLCLab TaishanPi 1M boots from its eMMC or from a microSD card. Variants
with eMMC (for example 2 GB RAM + 16 GB eMMC) are usually written over USB;
variants without eMMC (1 GB RAM + 0 GB) boot from a microSD card.
The community UEFI firmware is written differently, see
[UEFI firmware](../other-systems/uefi.md#install-the-firmware).

## What you need

- A Windows 10 PC. LCKFB wrote the Windows steps on Windows 10 and did not
  test other versions. From Linux or macOS, Maskrom Studio writes an image to
  the eMMC: [**Write an update.img**](../../troubleshooting.md#factory-system).
  The vendor's tools for macOS and Linux are listed at the end.
- A USB-C cable that carries data, not a charge-only cable.
- From the [download center](../downloads.md), folder
  `第07章.【立创·泰山派】开发工具`: the Rockchip USB driver (DriverAssitant),
  the flashing tool RKDevTool and, for microSD cards, SDDiskTool, each
  a zip archive.
- An image, from folder `第06章.【立创·泰山派】系统镜像` of the download
  center.

The vendor's advice for the Rockchip tools: use Windows 10, keep Chinese and
special characters out of the install path, and use a good microSD card
and card reader; poor ones caused blue screens and tool crashes in their
tests.

## eMMC over USB

### Install the driver

1. Unpack the DriverAssitant archive.
2. Run `DriverInstall.exe`, with administrator rights if Windows asks.
3. If a driver was installed before, uninstall the old one first, then
   install. A dialog confirms the installation.

Without the driver, the flashing tool does not see the board.

### Install the flashing tool

Unpack the RKDevTool archive and run the `RKDevTool_Release` executable
in it. It needs no installation.

### Write the image

1. Connect the board to the PC with the USB-C cable.
2. Put the board into [Loader mode](./maskrom.md#loader-mode): hold REC,
   press and release RST, release REC once the tool reports a Loader
   device. A board whose boot loader is broken needs
   [MaskROM mode](./maskrom.md#maskrom-mode) instead.
3. In the tool's firmware upgrade tab, click the firmware button and
   choose the image (`update.img`).
4. Click upgrade. The log on the right shows the progress; writing takes
   a while. Do not unplug the board before the log says it is done.
5. Connect a screen and power the board from its adapter. The LED next to the
   USB port blinks and the system starts. If not, see
   [Troubleshooting](../../troubleshooting.md#does-not-start).

## microSD card {#microsd-card}

Install SDDiskTool: unpack the archive and run `SD_Firmware_Tool.exe`
as administrator.

### Boot from a microSD card

For variants without eMMC. The Android image does not support booting
from microSD.

1. In `SD_Firmware_Tool.exe`, choose the card, select the SD boot option
   and choose the image.
2. Start. The image is large, so this takes a while; a dialog reports
   success.
3. The PC then shows many new drives, one per partition on the card.

:::warning
When writing a second card, wait until all of these drives have appeared
before opening the tool again. LCKFB reports that the PC very easily
crashes with a blue screen otherwise. Save your work first.
:::

### Update the eMMC from a microSD card

Works on variants with eMMC. LCKFB recommends writing over USB instead.

1. In `SD_Firmware_Tool.exe`, select the firmware upgrade option and
   choose the image.
2. Create the card. A dialog reports success; the card then holds the
   update files. If it does not, check the options and repeat.
3. Eject the card safely, insert it into the board and reset the board.
   The board copies the image to the eMMC, which takes a while.

The vendor's FAQ suggests this card as a fix when a board stopped accepting
images over USB after a self-built image was written.

## macOS

Tool: the macOS `upgrade_tool` archive, in the same download center folder.

1. Unpack it anywhere.
2. Open `upgrade_tool` once with Control held, so that macOS does not block
   the unsigned binary.
3. In Terminal:

   ```bash
   cd <unpacked upgrade_tool folder>
   chmod +x upgrade_tool
   ```

4. Run the tool with the `uf` command and the path of your image; dragging
   the image file into the Terminal window fills in the path.

The board must be in Loader or MaskROM mode.

## Linux

Tool: the Linux upgrade tool archive (`Linux_Upgrade_Tool`), in the same download center folder.
The wiki gives no further steps for it.
