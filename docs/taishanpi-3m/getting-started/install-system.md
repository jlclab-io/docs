---
title: Install an LCKFB vendor image
sidebar_label: Install a vendor image
description: Write an LCKFB vendor image (Android 14, Ubuntu 24, Debian 12, Buildroot) to the eMMC of the TaishanPi 3M with RKDevTool, as a full image or as partition images.
---

# Install an LCKFB vendor image

**Applies to:** vendor Android 14, Ubuntu 24, Debian 12 and Buildroot images; for Armbian see [Quick start](./quick-start.md) · **Source:** [LCKFB wiki: flashing a full image](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/img-download/finished-image.html), [LCKFB wiki: flashing partition images](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/img-download/distributed-image.html)

The vendor's images for the JLCLab TaishanPi 3M are written to the eMMC from a
Windows computer with Rockchip's RKDevTool, over the USB-C port marked
OTG+DP. The images and tools are in the vendor's cloud drive
([Downloads](../downloads.md)). The systems are described on
[LCKFB vendor images](../other-systems/vendor-images.md).

On Linux or macOS use Maskrom Studio instead, for a complete image:
[**Write an update.img**](../../troubleshooting.md#factory-system).

To write Armbian or the UEFI firmware instead, use
[Quick start](./quick-start.md).

## Prepare the computer {#prepare-the-computer}

1. Download the Rockchip USB driver (DriverAssitant) from the development
   tools folder of the vendor's cloud drive ([Downloads](../downloads.md)),
   unpack it and run `DriverInstall.exe`.
2. From the same folder, download RKDevTool and unpack it. It contains
   `RKDevTool.exe`, the tool itself, and a PDF manual for it (in Chinese).

RKDevTool has three tabs:

- **Download Image**: writes partition images.
- **Upgrade Firmware**: writes a full image.
- **Advanced Function**: erasing the storage, unpacking `.img` files and
  other functions described in the manual.

## Enter loader mode {#enter-loader-mode}

Power the board and connect its OTG+DP port to the computer, then:

1. Press and hold `REC`.
2. Press `RST` (RESET) once.
3. Wait two seconds, then release `REC`.

The board is now in loader mode, and RKDevTool can write images and use its
advanced functions. If `REC` is held too long the board enters MaskROM mode
instead; images can usually be written from MaskROM mode as well
([MaskROM and loader mode](./maskrom.md)).

## Full image {#full-image}

A full image is one `.img` file, such as `update.img`, that holds the whole
system. It is large, but writing it is one step. There are two sources:

- The ready-to-use images in the system images folder of the vendor's cloud
  drive ([Downloads](../downloads.md)).
- The `update.img` produced by building the vendor SDK
  ([Low-level development](../low-level-dev/buildroot-sdk.md)).

To write it:

1. Enter [loader mode](#enter-loader-mode).
2. Recommended: on **Advanced Function**, click **Erase All** and wait for
   it to finish. This is not required, but LCKFB recommends it so that the
   new image is written cleanly.
3. On **Upgrade Firmware**, click **Firmware** and select the `.img` file.
4. Click **Upgrade** and wait until the write is complete.
5. Connect the screen and the power supply (PWR). The system starts; Debian
   and Ubuntu restart once by themselves first.
   [User names and passwords](../other-systems/vendor-images.md#users-and-passwords).

:::warning
Erasing the eMMC also removes any boot loader on it, such as the
[UEFI firmware](../other-systems/uefi.md). Write an image right after
erasing; a board with an empty eMMC boots only into MaskROM mode.
:::

## Partition images {#partition-images}

A full system can also be split into one image per partition, such as
`u-boot.img`, `boot.img`, `recovery.img`, `dtbo.img` or `vbmeta.img`, and
each is written to its own partition. This is useful during development:
after changing only the kernel or U-Boot, only that partition needs to be
written. The partitions differ between systems; the steps are the same.

1. Load the partition table. Either:
   - download the `*.cfg` file for the system from the partition files
     folder of the cloud drive:
     `TaishanPi-3M-RK3576_Linux.cfg` for Ubuntu, Debian and Buildroot,
     `TaishanPi-3M-RK3576_Android.cfg` for Android; or
   - use the file the SDK build produces: `rockdev/config.cfg` for
     Ubuntu, Debian and Buildroot, `rockdev/Image-tspi_3m/config.cfg` for
     Android.

   On **Download Image**, import the `config.cfg` file; the partition
   table appears. RKDevTool may show
   the chip as RK3566 here; LCKFB notes this is a display bug of the tool.
2. Tick only the partitions to write, for example `boot` for the kernel.
3. For each ticked partition, select its image file.
4. Enter [loader mode](#enter-loader-mode) and start the write. When it
   has finished, the selected partitions are written.

## Booting from a microSD card {#microsd-card}

The TaishanPi 3M's BootROM boots from the eMMC, then USB, and never from
the microSD card ([how the board boots](./quick-start.md#how-the-board-boots)).
Do not erase the eMMC to make a card boot: with the eMMC empty the board
does not boot at all and has to be written again from
[MaskROM mode](./maskrom.md). A system on a card is started through a boot
loader on the eMMC, such as the [UEFI firmware](../other-systems/uefi.md).

The card slot is on the bottom of the board, in a combined holder with the
SIM slot: microSD upper, SIM lower.
