---
title: UEFI firmware and Windows on the TaishanPi 3M
sidebar_label: UEFI firmware, Windows
description: "The edk2-rk3576 UEFI firmware for the JLCLab TaishanPi 3M: what it is, how to install it, starting Armbian from it, and Windows on Arm."
---

import {FirmwareBoardNotes, FirmwareBoardStatus, FirmwareFeatures, FirmwareSettings, LatestRelease, ReleaseAssets, WindowsStatus} from '@site/src/components/Generated';

# UEFI firmware on the TaishanPi 3M

**Applies to:** the edk2-rk3576 UEFI firmware, with Armbian and Windows on Arm started from it

[edk2-rk3576](https://github.com/gahingwoo/edk2-rk3576) is a community
UEFI firmware (EDK2 / TianoCore) for RK3576 boards, the JLCLab TaishanPi 3M
among them. With it the board boots operating systems the way a PC does:
Linux through GRUB or the kernel's EFI stub, and Windows 11 on Arm.

```
BootROM -> U-Boot SPL -> TF-A BL31 -> EDK2 (BL33) -> OS
```

You do not need it to run Armbian. Armbian's own images boot with Armbian's
U-Boot ([Getting started](../getting-started/quick-start.md)). The firmware is for people
who want a UEFI boot, a boot menu with several systems, or Windows.

Go to: [install the firmware](#install-the-firmware) ·
[install Windows](#windows-on-arm) ·
[Armbian with the firmware kept](#armbian-with-the-uefi-firmware-kept)

## Releases

Images for this board in the latest release:

<ReleaseAssets repo="edk2-rk3576" prefix="TaishanPi3M" />

The `emmc` image goes on the eMMC with a partition table and is needed for
Windows. The `sdcard` image goes on a microSD card, with the `spl` file on
the eMMC (sector 64). The `.sfdisk` file is the eMMC partition table alone,
and the `.png` shows where the MaskROM pads are. The firmware reports
itself as `rk3576-TaishanPi3M-<version>`.

The pre-release tagged
[`ci`](https://github.com/gahingwoo/edk2-rk3576/releases/tag/ci) is the
newest build of `main`, not run on a board as a whole.

## What the firmware supports on this board

What the latest image for the TaishanPi 3M contains, and the default of
each optional feature:

<FirmwareFeatures />

What works on the TaishanPi 3M in the firmware, under Windows and under
Linux, from the project's board page:

<FirmwareBoardStatus />

Board notes from the same page:

<FirmwareBoardNotes />

## Setup options

Every option in the firmware's setup menus, with its default, for the
latest release. Open a menu to see its options.

<FirmwareSettings />

## Install the firmware

:::warning
Writing the whole image replaces the partition table and everything on
the eMMC, including the vendor's preinstalled system and any Armbian install.
:::

First put the board in [MaskROM mode](../getting-started/maskrom.md):
power off, short the two `MSK` pads directly under the `RK3576` silkscreen,
connect the USB-C port marked OTG+DP to the computer and power on.

Use a Linux or macOS computer, which need no driver. A Windows PC cannot write
the firmware on its own yet. With Maskrom Studio 0.4.1 or later, Windows (x64)
can write two complete systems that include the firmware: Windows 11, and
[Armbian with the firmware kept](#armbian-with-the-uefi-firmware-kept). They
need Rockchip's own driver, installed with DriverAssistant
([steps](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/install.md#windows)).
If the board's driver was replaced with WinUSB, by Zadig for example,
[remove that first](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/install.md#remove-a-winusb-driver).

Then write the firmware with one of these tools.

### In the browser: flash.gahingwoo.com

[flash.gahingwoo.com](https://flash.gahingwoo.com/) writes the firmware
over WebUSB, in Chrome or Edge, with nothing to install
([source](https://github.com/gahingwoo/edk2-webflash)).

1. **Board:** JLCLab (LCKFB) TaishanPi 3M.
2. **What to write:** "UEFI firmware, whole image" for a new board, or
   "UEFI firmware, keep the partitions" to update a board that already
   runs the firmware. The image comes from the latest release by default.
3. **Review:** click **Connect and write** and pick the Rockchip device.
   After the loader is sent the board comes back as a new USB device:
   click **Choose the board** and pick it again. The image is written and
   the board resets.

### Desktop app: Maskrom Studio

[Maskrom Studio](https://github.com/gahingwoo/maskrom-studio) runs on
Windows, macOS and Linux
([install](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/install.md)).
Latest release: <LatestRelease repo="maskrom-studio" />. It offers the same two firmware writes, plus "Upgrade, keeping Windows",
which saves the UEFI settings first and puts them back. What has run on a
board: [test record](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/dev/testing.md#tested).
[Using the app](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/use.md#uefi-firmware).

### Updates

"Keep the partitions" writes only sectors 64 to 43647 and leaves the saved
UEFI settings after them alone, so Windows, Linux and your settings stay.
Do not write the whole `p1` partition by hand: that resets every UEFI
setting and boot option. Command-line steps with `rkdeveloptool` and `dd`:
[flashing](https://github.com/gahingwoo/edk2-rk3576/blob/main/docs/flash.md).

## Enter MaskROM from the firmware

On a board that runs the firmware, press **F4** during the boot countdown
to restart into MaskROM. Later writes then need no pad shorting.

Other keys during the countdown: **Esc** or **F2** opens setup (two-finger
touch on the DSI screen), **F9** resets all UEFI settings.

## Boot Armbian from the firmware

### Armbian (U-Boot), once

The boot manager has an entry **Armbian (U-Boot)**. Choosing it restarts
the board into Armbian's own U-Boot, which starts Armbian with its own
kernel and device tree. The UEFI firmware does not run on that boot, and
the next reboot is the firmware again.

1. Power on and press Esc or F2 during the countdown.
2. Open **Boot Manager** and choose **Armbian (U-Boot)**. The screen says
   "Request written. Restarting" and the board restarts into Armbian.

Requirements, from the
[user guide](https://github.com/gahingwoo/edk2-rk3576/blob/main/docs/armbian-boot.md):

- Firmware 0.5.0 or later, on the eMMC.
- An Armbian image for the TaishanPi 3M that uses Armbian's mainline
  U-Boot (vendor or edge). Images with Rockchip's vendor U-Boot are not
  supported.
- Armbian on a microSD card, a partition of the eMMC, or a USB disk on a
  USB-A port. The user guide says which of these have been tried on a
  board.
- The entry is listed only when the firmware finds an Armbian U-Boot at
  boot; a card inserted after power-on is seen at the next boot.

:::danger Keep the firmware safe
In an Armbian started this way, do not run `armbian-install` or the boot
loader update in `armbian-config`. They can write Armbian's U-Boot over the
firmware on the eMMC, and getting the firmware back then needs MaskROM.
:::

### Default system and the boot list

With two or more systems, firmware 0.6.0 and later lists them for a few
seconds at boot. Firmware 0.6.1 adds **Boot Settings**, the first entry of
the setup front page:

- **Boot Style:** Quick start (the list) or Normal boot (no list).
- **Default System:** the system that starts when nothing is pressed.
  Armbian (U-Boot) can be the default while the entry is listed.
- **OS Selection Timeout:** 1 to 30 seconds.

Press F10 to save. Details:
[choosing the system at boot](https://github.com/gahingwoo/edk2-rk3576/blob/main/docs/choose-system.md).

### Through GRUB

Armbian edge has also been run through GRUB on this firmware, installed
by hand into an eMMC partition; Armbian's images do not set this up. The
firmware's device tree is used and Armbian's overlays do not apply. The
project's
[Linux notes](https://github.com/gahingwoo/edk2-rk3576/blob/main/docs/linux.md)
list the limits of this path; the GPU is disabled in the firmware's device
tree.

## Armbian with the UEFI firmware kept

[Maskrom Studio](https://github.com/gahingwoo/maskrom-studio) 0.2.4 and
later can write Armbian to the eMMC and keep the firmware: under **How
Armbian starts** choose **Keep the UEFI firmware**.

- The firmware stays at the start of the eMMC. Armbian's root partition
  fills the rest; its U-Boot goes into the firmware's slot at 32 MiB.
  Windows and any other partition are removed.
- Armbian is set as the default system, so it starts after the firmware's
  countdown. Esc during the countdown still opens setup, the boot menu and
  F4 for MaskROM.
- Before writing, the app checks that the firmware can start Armbian this
  way, and writes nothing if it cannot.

Details: [Maskrom Studio, Armbian alone, the UEFI firmware kept](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/use.md#armbian-alone-the-uefi-firmware-kept)
and its [changelog](https://github.com/gahingwoo/maskrom-studio/blob/main/CHANGELOG.md).

## Windows and Armbian on one eMMC

In Maskrom Studio's Advanced mode, the Windows install can also put
Armbian on the eMMC: tick **Also install Armbian on the eMMC**, choose an
Armbian image and Armbian's share (24 GB by default; Windows gets the rest,
at least 32 GB). The firmware and its settings stay, and Armbian starts
through **Armbian (U-Boot)**. The install asks which system starts by
default.

Do not also keep a microSD card with the same Armbian image in the board:
both have the same file system UUID. Details:
[Windows and Armbian on one eMMC](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/use.md#windows-and-armbian-on-one-emmc).

## Windows on Arm

From a Windows (x64), Linux or macOS computer, without a USB stick:

1. Get a Windows 11 **23H2** image for **ARM64**
   ([where](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/windows-image.md)).
   You need your own licence.
2. Take microSD cards and USB sticks out of the board. Connect a screen and a
   USB keyboard.
3. Install [Maskrom Studio](https://github.com/gahingwoo/maskrom-studio/releases)
   0.4.1 or later. On a Windows PC, install Rockchip's driver first
   ([how](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/install.md#windows)).
4. Choose the TaishanPi 3M, **Install Windows**, and your image. The
   recommended choices are fine. The app writes the UEFI firmware too.
5. Put the board in [MaskROM mode](../getting-started/maskrom.md). The app's
   status line turns green.
6. Confirm that everything on the eMMC is erased, and start.
7. When the app says so, let the board work alone. It restarts by itself and
   installs Windows, which takes 20 to 40 minutes. Do not switch it off.

You are done when the Windows desktop shows, with "Test Mode" in the corner.
If not: [Troubleshooting, Windows](../../troubleshooting.md#windows). What
has run on a board, and from which computer:
[test record](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/dev/testing.md#tested).

Good to know:

- **Windows 11 23H2 is the newest version that runs.** 24H2 and later
  need ARMv8.1 atomics, which the RK3576's ARMv8.0 cores do not have.
- **The drivers are test-signed**, so Windows runs in Test Mode and shows
  "Test Mode" on the desktop.
- **Any eMMC size from 28 GB** installs with edk2-rk3576 0.6.2,
  woa-rockchip 0.6.3 and Maskrom Studio 0.2.6 or later; older releases refuse
  some sizes.
- Drivers and the installer: [woa-rockchip](https://github.com/gahingwoo/woa-rockchip),
  latest release <LatestRelease repo="woa-rockchip" />.
- GPU and display driver: [wddm-mali](https://github.com/gahingwoo/wddm-mali).
- NPU driver: [woa-rockchip-npu](https://github.com/gahingwoo/woa-rockchip-npu).
- The same with a USB stick instead of the app:
  [woa-rockchip install guide](https://github.com/gahingwoo/woa-rockchip/blob/main/docs/INSTALL.md).

### What works under Windows

The TaishanPi 3M column of the woa-rockchip status table:

<WindowsStatus />

## Recovery

MaskROM is in the SoC's ROM, so a board can always be written again. If
the board starts but the settings are wrong, use **Reset All Settings** on
the setup front page or F9 during the countdown.

Problems with the firmware go to the
[edk2-rk3576 issue tracker](https://github.com/gahingwoo/edk2-rk3576/issues).
