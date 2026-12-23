---
title: Boot the TaishanPi 4M from microSD
sidebar_label: Boot from microSD
description: Write a vendor image to a microSD card with SDDiskTool and boot the JLCLab TaishanPi 4M from it.
---

# Boot from microSD

**Applies to:** vendor Android 14, Buildroot, Debian 12 and Ubuntu 24 images; for Armbian see [its page](../armbian/index.md#install) · **Source:** [LCKFB wiki: TF card boot](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/img-download/tf-card-launch.html)

A microSD card with a system on it lets you try images without writing the
eMMC of the JLCLab TaishanPi 4M each time.

## Boot order

The RK3588 tries the eMMC before the microSD card. If the eMMC holds a
valid boot image, the board boots from it and never looks at the card.
To boot from the card, erase the eMMC first: put the board in
[Loader mode](./maskrom.md) and use **Erase All** in RKDevTool
([Install a system](./install-system.md)).

## Write the card

1. Get Rockchip's SDDiskTool, which is not specific to the board, from
   the development tools folder of the
   [TaishanPi 3M download center](../../taishanpi-3m/downloads.md), and
   unpack it.
2. Connect the microSD card to the PC with a card reader.
3. Run `SD_Firmware_Tool.exe`. It detects the card.
4. Select the card, tick **SD Boot**, click **Firmware** and choose the
   image. It must be a complete image (`update.img` style), not a
   partition image.
5. Start the write and wait until it finishes.

## Boot

Put the card in the microSD slot on the bottom of the board, make sure the
eMMC has been erased, and power the board.
