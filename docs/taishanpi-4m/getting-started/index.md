---
title: Getting started with the TaishanPi 4M
sidebar_label: Quick start
description: Flash a vendor image to the eMMC of the JLCLab TaishanPi 4M and boot it.
---

# Getting started with the TaishanPi 4M

**Applies to:** vendor Android 14, Buildroot, Debian 12 and Ubuntu 24 images; Armbian has no configuration for this board · **Source:** [LCKFB wiki: finished image flashing](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/img-download/finished-image.html)

This page takes a JLCLab TaishanPi 4M to a running LCKFB system on its
eMMC.

## What you need

- The board.
- A 12 V power supply with a 5.5 x 2.5 mm DC plug, at least 3 A.
- A USB-C data cable for the port marked OTG.
- A Windows PC. The vendor's flashing tools are Windows programs.
- A screen with HDMI input.
- Optional: a USB-serial adapter for the
  [serial console](./interfaces/serial-console.md) (1500000 baud).

## Steps

1. Download an image from the system images folder of the
   [download center](../downloads.md), one subfolder per system.
2. Install the Rockchip USB driver and flash the image with RKDevTool:
   [Install a system](./install-system.md).
3. Connect the screen to one of the HDMI outputs
   ([HDMI output](./interfaces/hdmi-out.md)) and power the board.

To run a system from a microSD card instead, see
[Boot from microSD](./boot-from-microsd.md).

## Next

- [Interfaces](./interfaces/hdmi-out.md): how each interface is used on
  the vendor images.
- [vendor images](../other-systems/index.md): which images exist and how
  they differ.
- [Hardware](../hardware/index.md).
- [FAQ](../faq.md).
