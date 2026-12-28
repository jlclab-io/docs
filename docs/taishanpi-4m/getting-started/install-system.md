---
title: Install a system on the TaishanPi 4M
sidebar_label: Install a system
description: Flash a vendor image or single partition images to the eMMC of the JLCLab TaishanPi 4M with RKDevTool.
---

# Install a system

**Applies to:** vendor Android 14, Buildroot, Debian 12 and Ubuntu 24 images; for Armbian see [its page](../armbian/index.md) · **Source:** [LCKFB wiki: finished image flashing](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/img-download/finished-image.html), [LCKFB wiki: partition image flashing](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/img-download/distributed-image.html)

The vendor's images for the JLCLab TaishanPi 4M come in two forms:

- **Complete image** (`update.img`): one file with the whole system.
  Large, but one step to flash.
- **Partition images** (`u-boot.img`, `boot.img`, `recovery.img`,
  `dtbo.img`, `vbmeta.img` and others): one file per partition. Useful
  to update only one part, for example the kernel, while developing.

Both are flashed from Windows with RKDevTool over the USB-C port marked OTG.
On Linux or macOS use Maskrom Studio instead, for a complete image:
[**Write an update.img**](../../troubleshooting.md#factory-system).

## Install the Rockchip driver

Rockchip's USB driver installer, DriverAssistant, is not specific to the
board. LCKFB publishes it in the development tools folder of the
[TaishanPi 3M download center](../../taishanpi-3m/downloads.md). Unpack it
and run `DriverInstall.exe`.

## Get RKDevTool

Download the RKDevTool archive from the development tools folder of the
[download center](../downloads.md) and unpack it. It contains
`RKDevTool.exe` and a PDF manual for the tool.

RKDevTool has three tabs:

| Tab | Use |
|---|---|
| Download Image | flash partition images |
| Upgrade Firmware | flash a complete image |
| Advanced Function | erase the storage, unpack `.img` files and other functions (see the PDF manual) |

## Flash a complete image

1. Get an image: a ready-made one from the download center, or the
   `update.img` built from the SDK
   ([Android SDK](../low-level-dev/android-sdk.md),
   [Linux SDK](../low-level-dev/linux-sdk.md)).
2. Put the board in [Loader mode](./maskrom.md).
3. Recommended: in **Advanced Function**, click **Erase All** and wait
   until it succeeds. This is not required, but avoids problems with old
   data on the eMMC.
4. In **Upgrade Firmware**, click **Firmware** and choose the `.img` file.
5. Click **Upgrade** and wait until the download finishes.
6. Connect a screen to an HDMI output. The system starts. If not, see
   [Troubleshooting](../../troubleshooting.md#does-not-start).
   [User names and passwords](../other-systems/index.md#logging-in).

## Flash partition images

The example below writes only the kernel; other partitions work the same
way. The partition layout differs between Android and the Linux systems.

1. Load the partition layout: in **Download Image**, right-click the list
   and import the `.cfg` file of your SDK build: `rockdev/config.cfg` for
   the Linux systems, `rockdev/Image-tspi_4m/config.cfg` for Android.

   The tool may show RK3566 in the list. LCKFB notes that this is a bug in
   the display and does not matter.
2. Tick the partitions to write and choose an image file for each.
3. Put the board in [Loader mode](./maskrom.md) and click **Run**.

## See also

- [Boot from microSD](./boot-from-microsd.md).
- [Downloads](../downloads.md).
