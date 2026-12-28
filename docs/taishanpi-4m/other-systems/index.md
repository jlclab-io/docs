---
title: Vendor images for the TaishanPi 4M
sidebar_label: Vendor images
description: The Android 14, Buildroot, Debian and Ubuntu images LCKFB publishes for the JLCLab TaishanPi 4M, and how they differ.
---

# Vendor images

**Applies to:** vendor Android 14, Buildroot, Debian 12 and Ubuntu 24 images; for Armbian see [its page](../armbian/index.md) · **Source:** [LCKFB wiki: download center](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/download-center.html)

LCKFB publishes four systems for the JLCLab TaishanPi 4M, as complete
images in the system images folder of the
[download center](../downloads.md), one subfolder per system:

| System | Built from |
|---|---|
| Android 14 | [Android 14 SDK](../low-level-dev/android-sdk.md) |
| Buildroot | [Linux SDK](../low-level-dev/linux-sdk.md) |
| Debian 12 | [Linux SDK](../low-level-dev/linux-sdk.md) |
| Ubuntu 24 | [Linux SDK](../low-level-dev/linux-sdk.md) |

The SDKs build Android 14 with kernel 6.1.99, and Buildroot and Debian 12 with
kernel 6.1.141.

The Ubuntu 24 folder has a GNOME desktop image and a server folder. The
Buildroot folder also holds `boot.img` files on their own, for flashing as
partition images.

Flash them as described in [Install a system](../getting-started/install-system.md).

Windows instead: [Windows 11 on RK3588 (TaishanPi 4M)](./windows.md).

## Image variants

Every image drives both HDMI outputs (`双HDMI`, dual HDMI). The rest of
the name lists the hardware the image is set up for:

| Name contains | For |
|---|---|
| `DP` | DisplayPort on the OTG port ([DisplayPort](../getting-started/interfaces/displayport.md)) |
| `eDP` | an eDP panel ([eDP](../getting-started/interfaces/edp.md)) |
| `双10寸MIPI` | two 10.1 inch MIPI screens ([MIPI DSI](../getting-started/interfaces/mipi-dsi.md)) |
| `双3寸MIPI` | two 3.1 inch MIPI screens |
| `EC20` | mini PCIe slot in PCIe mode: EC20 4G module ([4G](../getting-started/interfaces/4g.md)) |
| `mSATA` | mini PCIe slot in mSATA mode ([mSATA](../getting-started/interfaces/msata.md)) |
| `CAN` or `双CAN` | CAN instead of the audio output control ([CAN and audio](../low-level-dev/device-tree-options.md#can-and-audio)) |

M.2 E-key Wi-Fi cards work with every image
([Wi-Fi](../getting-started/interfaces/wifi-bluetooth.md)).

## Logging in

- Android: use [ADB](../getting-started/interfaces/adb.md) rather than the
  serial console.
- Buildroot: the [serial console](../getting-started/interfaces/serial-console.md),
  SSH or ADB.
- Debian and Ubuntu: desktop user `lckfb`, password `lckfb`. Also
  reachable over the serial console, SSH and ADB.
