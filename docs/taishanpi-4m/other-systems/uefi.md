---
title: UEFI firmware and Windows on the TaishanPi 4M
sidebar_label: UEFI firmware, Windows
description: Install the community UEFI firmware and Windows 11 on Arm on the JLCLab TaishanPi 4M, what is still missing, and the way back.
---

# UEFI firmware and Windows on the TaishanPi 4M

**Applies to:** the community UEFI firmware from [gahingwoo/edk2-rk3588](https://github.com/gahingwoo/edk2-rk3588), with Windows 11 on Arm started from it

:::note Work in progress
Windows on the JLCLab TaishanPi 4M, and above all its GPU and NPU drivers, is
work in progress. For daily use take a [vendor image](./index.md) or
[Armbian](../armbian/index.md).
:::

The UEFI firmware gives the board a setup screen and a boot menu like a PC.
Windows needs it; Armbian and the vendor images do not. Versions, files and
what was tested: [releases](https://github.com/gahingwoo/edk2-rk3588/releases)
(also pre-releases).

## What you need

- A Linux or macOS computer ([why](../../boards.md#which-computer)).
- The 12 V supply, an HDMI monitor and a USB keyboard. Plug the keyboard into
  the **lower blue** USB port: under Windows 11 23H2 the others do not take
  it.
- A USB-C data cable for the port marked OTG.
- For Windows: a Windows 11 23H2 ISO for **ARM64** with your own licence
  ([where to get one](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/windows-image.md)).
- Nothing else in the board: take out microSD cards, USB sticks and an NVMe
  SSD. With the current drivers Windows freezes at the start when an NVMe SSD
  is fitted ([details](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/troubleshooting.md#nvme)).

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

1. Put the board in [MaskROM mode](../getting-started/maskrom.md#maskrom-mode)
   again.
2. In Maskrom Studio choose the TaishanPi 4M, **Install Windows**, and your
   image. The recommended choices are fine.
3. Confirm that the eMMC is erased, and start. The firmware stays.
4. When the app says so, let the board work alone. It restarts by itself and
   installs Windows, which takes 20 to 40 minutes. Do not switch it off.

You are done when the Windows desktop shows. "Test Mode" in its corner is
normal. If not: [Troubleshooting, Windows](../../troubleshooting.md#windows).

With driver package 0.8.1 the first setup can stop at a white page:
[what to do](../../troubleshooting.md#windows).

What has run on which board:
[test record](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/dev/testing.md#tested).
If something fails, MaskROM mode still works:
[back to a vendor image](#back-to-a-vendor-image).

## What works under Windows

Ethernet, HDMI, sound, a RTL8852BE Wi-Fi card in the M.2 E-key slot and the
10.1 inch touch screen have run. The full list, with what is still missing in
the released driver package:
[status table](https://github.com/gahingwoo/woa-rockchip/blob/main/docs/boards/tspi4m-windows.md#status).

## Start Armbian from the firmware

With Armbian installed next to it, the **Boot Manager** has an entry
**Armbian (U-Boot)**. It starts Armbian once; the next start is the firmware
again. In that Armbian do not run `armbian-install`: it can write over the
firmware.

## Back to a vendor image

[Back to the factory system](../../troubleshooting.md#factory-system), in
MaskROM mode, from a Windows PC.
