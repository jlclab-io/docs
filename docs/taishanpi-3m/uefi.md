---
title: UEFI firmware on the TaishanPi 3M
sidebar_label: UEFI firmware
description: "The edk2-rk3576 UEFI firmware for the JLCLab TaishanPi 3M: what it is, how to install it, starting Armbian from it, and Windows on Arm."
---

import {ReleaseAssets, FirmwareFeatures, FirmwareSettings, LatestRelease} from '@site/src/components/Generated';

# UEFI firmware on the TaishanPi 3M

[edk2-rk3576](https://github.com/gahingwoo/edk2-rk3576) is a community
UEFI firmware (EDK2 / TianoCore) for RK3576 boards, the JLCLab TaishanPi 3M
among them. With it the board boots operating systems the way a PC does:
Linux through GRUB or the kernel's EFI stub, and Windows 11 on Arm. It is
not made or supported by JLCLab.

```
BootROM -> U-Boot SPL -> TF-A BL31 -> EDK2 (BL33) -> OS
```

You do not need it to run Armbian. Armbian's own images boot with Armbian's
U-Boot ([Getting started](./getting-started.md)). The firmware is for people
who want a UEFI boot, a boot menu with several systems, or Windows.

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

Board notes from the project's [TaishanPi 3M page](https://github.com/gahingwoo/edk2-rk3576/blob/main/docs/boards/tspi3m.md):

- USB-C: the firmware turns on 5 V only for a device attached at power-on.
- Clock: the RTC loses its time at every power-off and reset. With a
  network cable, the firmware sets the clock from NTP at every boot.
- Fan: full speed from power-on.
- Serial console: 1500000 baud, 8N1.

## Setup options

Every option in the firmware's setup menus, with its default, for the
latest release. Open a menu to see its options.

<FirmwareSettings />

## Install the firmware

:::warning
Writing the whole image replaces the partition table and everything on
the eMMC, including LCKFB's preinstalled system and any Armbian install.
:::

First put the board in [MaskROM mode](./hardware.md#boot-modes-and-recovery):
power off, short the two `MSK` pads directly under the `RK3576` silkscreen,
connect the USB-C port marked OTG+DP to the computer and power on. On
Windows, first install the WinUSB driver for USB ID `2207:350e` with
[Zadig](https://zadig.akeo.ie/). Linux and macOS need no driver.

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
which saves the UEFI settings first and puts them back. Its status table
lists the firmware writes as CI only (not yet run on a board).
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
- Armbian on a microSD card (tested on one board), a partition of the
  eMMC, or a USB disk on a USB-A port (both not tested yet).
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

:::caution
Maskrom Studio's status table lists Armbian installs as CI only: not yet
run on a board.
:::

Details: [Maskrom Studio, Armbian alone, the UEFI firmware kept](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/use.md#armbian-alone-the-uefi-firmware-kept)
and its [changelog](https://github.com/gahingwoo/maskrom-studio/blob/main/CHANGELOG.md).

## Windows and Armbian on one eMMC

In Maskrom Studio's Advanced mode, the Windows install can also put
Armbian on the eMMC: tick **Also install Armbian on the eMMC**, choose an
Armbian image and Armbian's share (24 GB by default; Windows gets the rest,
at least 32 GB). The firmware and its settings stay, and Armbian starts
through **Armbian (U-Boot)**. The install asks which system starts by
default.

:::caution
Maskrom Studio marks "Armbian next to Windows" as not tested on a board
yet, and lists "Windows and Armbian on one eMMC" as off by default.
:::

Do not also keep a microSD card with the same Armbian image in the board:
both have the same file system UUID. Details:
[Windows and Armbian on one eMMC](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/use.md#windows-and-armbian-on-one-emmc).

## Windows on Arm

The main operating system on this site is Armbian. In short, for Windows:

- **Windows 11 23H2 is the newest version that runs.** 24H2 and later
  need ARMv8.1 atomics, which the RK3576's ARMv8.0 cores do not have.
- **The drivers are test-signed**, so Windows runs in Test Mode and shows
  "Test Mode" on the desktop.
- **Any eMMC size from 28 GB** installs with edk2-rk3576 0.6.2,
  woa-rk3576 0.6.3 and Maskrom Studio 0.2.6 or later; older releases refuse
  some sizes. What has been tested on a board is in the
  [woa-rk3576 status table](https://github.com/gahingwoo/woa-rk3576#status).
- Drivers and the installer: [woa-rk3576](https://github.com/gahingwoo/woa-rk3576),
  latest release <LatestRelease repo="woa-rk3576" />.
  Which hardware works on the TaishanPi 3M is in the status table of its
  [README](https://github.com/gahingwoo/woa-rk3576#status).
- GPU and display driver: [wddm-mali-g52](https://github.com/gahingwoo/wddm-mali-g52).
- NPU driver: [woa-rk3576-npu](https://github.com/gahingwoo/woa-rk3576-npu).
- Maskrom Studio can install Windows from a PC without a USB stick. You
  bring the Windows image and the licence.

## Recovery

MaskROM is in the SoC's ROM, so a board can always be written again. If
the board starts but the settings are wrong, use **Reset All Settings** on
the setup front page or F9 during the countdown.

Problems with the firmware go to the
[edk2-rk3576 issue tracker](https://github.com/gahingwoo/edk2-rk3576/issues).
