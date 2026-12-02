---
title: LCKFB images for the TaishanPi 4M
sidebar_label: Other systems
description: The Android 14, Buildroot, Debian and Ubuntu images LCKFB publishes for the JLCLab TaishanPi 4M, and how they differ.
---

# LCKFB images

**Applies to:** LCKFB vendor images. **Source:** LCKFB wiki,
[download center](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/download-center.html)
and the system usage pages of the
[TaishanPi 4M section](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/).

LCKFB publishes four systems for the JLCLab TaishanPi 4M, as complete
images in the `系统镜像/` folder of the [download center](../downloads.md),
one subfolder per system:

| System | Kernel (SDK) | Built from |
|---|---|---|
| Android 14 | 6.1.99 | [Android 14 SDK](../low-level-dev/android-sdk.md) |
| Buildroot | 6.1.141 | [Linux SDK](../low-level-dev/linux-sdk.md) |
| Debian 12 | 6.1.141 | [Linux SDK](../low-level-dev/linux-sdk.md) |
| Ubuntu | 6.1.141 | Linux SDK; the wiki has no Ubuntu build pages yet |

Flash them as described in [Install a system](../getting-started/install-system.md).

## Image variants

Most interfaces work with any image. Some need a specific image, named by
the hardware it is set up for:

| Name contains | For |
|---|---|
| `双10寸MIPI` | two 10.1 inch MIPI screens ([MIPI DSI](../getting-started/interfaces/mipi-dsi.md)) |
| `双3寸MIPI` | two 3.1 inch MIPI screens |
| `ec20` | EC20 4G module in the mini PCIe slot ([4G](../getting-started/interfaces/4g.md)) |
| `mSATA` or `msata` | mSATA SSD in the mini PCIe slot ([mSATA](../getting-started/interfaces/msata.md)) |

A mini PCIe Wi-Fi card also needs a specific image; M.2 E-key Wi-Fi cards
work with every image ([Wi-Fi](../getting-started/interfaces/wifi-bluetooth.md)).

## Logging in

- Android: use [ADB](../getting-started/interfaces/adb.md) rather than the
  serial console.
- Buildroot: the [serial console](../getting-started/interfaces/serial-console.md),
  SSH or ADB.
- Debian and Ubuntu: desktop user `lckfb`, password `lckfb`. Also
  reachable over the serial console, SSH and ADB.
