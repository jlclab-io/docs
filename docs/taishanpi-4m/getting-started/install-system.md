---
title: Install a system on the TaishanPi 4M
sidebar_label: Install a system
description: Flash an LCKFB image or single partition images to the eMMC of the JLCLab TaishanPi 4M with RKDevTool.
---

# Install a system

**Applies to:** LCKFB vendor images (Android 14, Buildroot, Debian 12,
Ubuntu). **Source:** LCKFB wiki,
[finished image flashing](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/img-download/finished-image.html) and
[partition image flashing](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/img-download/distributed-image.html).

LCKFB's images for the JLCLab TaishanPi 4M come in two forms:

- **Complete image** (`update.img`): one file with the whole system.
  Large, but one step to flash.
- **Partition images** (`u-boot.img`, `boot.img`, `recovery.img`,
  `dtbo.img`, `vbmeta.img` and others): one file per partition. Useful
  to update only one part, for example the kernel, while developing.

Both are flashed from Windows with RKDevTool over the USB-C port marked OTG.

## Install the Rockchip driver

From the [download center](../downloads.md), folder `开发工具`
(development tools), download `DriverAssitant_v5.14.zip`. Unpack it and
run `DriverInstall.exe`.

## Get RKDevTool

From the same folder, download `RKDevTool_v3.32_for_window.zip` and unpack
it. It contains `RKDevTool.exe` and a PDF manual for the tool.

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

## Flash partition images

The example below writes only the kernel; other partitions work the same
way. The partition layout differs between Android and the Linux systems.

1. Load the partition layout: in **Download Image**, right-click the list
   and import a `.cfg` file. Two sources:
   - From the download center, folder `系统镜像/分区结构文件`:
     `TaishanPi-4M-RK3588_Linux.cfg` for Ubuntu, Debian and Buildroot,
     `TaishanPi-4M-RK3588_Android.cfg` for Android.
   - From your own SDK build: `rockdev/config.cfg` for the Linux systems,
     `rockdev/Image-tspi_4m/config.cfg` for Android.

   The tool may show RK3566 in the list. LCKFB notes that this is a bug in
   the display and does not matter.
2. Tick the partitions to write and choose an image file for each.
3. Put the board in [Loader mode](./maskrom.md) and click **Run**.

## See also

- [Boot from microSD](./boot-from-microsd.md).
- [Downloads](../downloads.md).
