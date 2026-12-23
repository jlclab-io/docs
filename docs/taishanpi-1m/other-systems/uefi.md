---
title: UEFI firmware and Windows on the TaishanPi 1M
sidebar_label: UEFI firmware, Windows
description: "A community UEFI firmware for the JLCLab TaishanPi 1M: what it does, how to install it, and Windows 11 on Arm."
---

import {ReleaseAssets} from '@site/src/components/Generated';

# UEFI firmware on the TaishanPi 1M

**Applies to:** the community UEFI firmware from gahingwoo/quartz64_uefi (branch `tspi1m-v2`), with Windows 11 on Arm started from it

A community UEFI firmware (EDK2 / TianoCore) for the JLCLab TaishanPi 1M is
built from the `tspi1m-v2` branch of
[gahingwoo/quartz64_uefi](https://github.com/gahingwoo/quartz64_uefi/tree/tspi1m-v2).
With it the board boots operating systems the way a PC does. You do not
need it to run Armbian or the vendor images.

Project board page:
[TaishanPi 1M](https://github.com/gahingwoo/quartz64_uefi/blob/tspi1m-v2/docs/taishanpi-1m.md).

Go to: [install the firmware](#install-the-firmware) ·
[install Windows](#windows-11-on-arm) · [start Armbian from it](#linux)

## Releases

<ReleaseAssets repo="quartz64_uefi" prefix="TAISHANPI-1M" />

The release notes of each version list what was tested on the board and
the known limits:
[releases](https://github.com/gahingwoo/quartz64_uefi/releases).

## In the firmware

- The 3.1in DSI screen: picture, backlight and touch, with an on-screen
  keyboard.
- Simplified Chinese user interface.
- A Boot Manager entry that restarts the board into MaskROM, so later
  writes need no pad shorting.
- "Armbian (U-Boot)": starts Armbian with Armbian's own U-Boot (from
  v2.3-tspi1m.3). See [Linux](#linux).
- Thermal shutdown.

## Install the firmware

:::warning
Writing the image to the eMMC replaces everything on it, including the
LCKFB system and any Armbian install.
:::

You need a Linux or macOS computer for now.

1. Install [Maskrom Studio](https://github.com/gahingwoo/maskrom-studio/releases),
   or open [EDK2 Webflash](https://flash.gahingwoo.com/) in Chrome or Edge.
2. Choose the TaishanPi 1M, then **UEFI firmware, whole image**. The file is
   downloaded for you.
3. Put the board in [MaskROM mode](../getting-started/maskrom.md#maskrom-mode).
4. Start the write and wait until the tool says it is done.
5. Unplug the board, connect screen, keyboard and power supply. The board now
   shows the firmware's own screen. Without a system on the eMMC it goes no
   further.

You can also write `TAISHANPI-1M_EFI.img.gz` to a microSD card from sector 0.
With a boot loader on the eMMC, the board starts the eMMC first.

## Windows 11 on Arm

You need a Linux or macOS computer, a heatsink for the board, a USB 2.0 hub,
and a Windows 11 23H2 ISO for **ARM64** with your own licence, with only one
edition in it and at most about 4.7 GB
([where to get one](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/windows-image.md)).

1. [Install the firmware](#install-the-firmware) and fit the heatsink.
2. Connect the keyboard through the hub. Windows only sees high-speed devices
   on the board's USB-A port, not a keyboard plugged in directly.
3. In the firmware setup set **CPU Clock** to **Custom, 1416 MHz** and save.
   Windows cannot lower the clock on this board; without this step it gets
   too hot and restarts again and again.
4. In the **Boot Manager** choose **Reset to MaskROM** and connect the board
   to the computer.
5. In Maskrom Studio choose the TaishanPi 1M, **Install Windows**, and your
   image. Leave the box for the USB driver `usbehci_nointerlocked` ticked:
   23H2 needs it for the USB-A port.
6. Confirm that the eMMC is erased, and start. The firmware and its settings
   stay.
7. When the app says so, let the board work alone. It restarts by itself and
   installs Windows, which takes 20 to 40 minutes. Do not switch it off.

You are done when the Windows desktop shows. "Test Mode" in its corner is
normal.

With driver package 0.8.1 the first setup can stop at a white page:
[what to do](../../troubleshooting.md#windows).

What has run on which board:
[test record](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/dev/testing.md#tested).
With a USB stick instead of the app, and the known limits:
[Windows on the TaishanPi 1M](https://github.com/gahingwoo/woa-rockchip/blob/main/docs/boards/tspi1m-windows.md).

| | Under Windows |
|---|---|
| 3.1 inch screen and HDMI | Two displays at once; HDMI needs firmware v2.3-tspi1m.4 or later |
| Wi-Fi and Bluetooth | 2.4 GHz Wi-Fi; fit the antenna first |
| NPU | No Windows driver |
| Driver version | Use [woa-rockchip](https://github.com/gahingwoo/woa-rockchip/releases/latest) 0.8.1 or later: it fixes security problems in the GPU driver of 0.7.0 and 0.8.0 |

Something is wrong? [Troubleshooting, Windows](../../troubleshooting.md#windows).

## Linux

Choose **Armbian (U-Boot)** in the Boot Manager to start Armbian once with
Armbian's own U-Boot, or set **Platform Configuration > Default boot** to
it. Armbian's device tree and the overlays in `armbianEnv.txt` then apply.
Tested with Armbian edge on the eMMC next to the firmware: the expansion
board's Ethernet and the 3.1in screen work. How the firmware finds
Armbian's U-Boot:
[ARMBIAN-ONCE.md](https://github.com/gahingwoo/quartz64_uefi/blob/tspi1m-v2/docs/ARMBIAN-ONCE.md).

:::warning
Do not let Armbian write its own boot loader (`armbian-install`, or
`FORCE_UBOOT_UPDATE=yes`): it overwrites the firmware.
:::
