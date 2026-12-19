---
title: Other systems
sidebar_label: Other systems
description: The LCKFB vendor images for the TaishanPi 1M and their usage guides, and the community UEFI firmware.
---

# Other systems {#other-systems}

**Applies to:** vendor Buildroot, Ubuntu, Debian and Android images · **Source:** [LCKFB wiki: System user guide](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/), [LCKFB wiki: Download center](https://wiki.lckfb.com/zh-hans/tspi-rk3566/download-center.html), [LCKFB wiki: Image flashing tutorial](https://wiki.lckfb.com/zh-hans/tspi-rk3566/img-download/img-download.html)

LCKFB publishes four system images for the JLCLab TaishanPi 1M. They are in the LCKFB cloud drive under `第06章.【立创·泰山派】系统镜像`, one folder each (see [Downloads](../downloads.md)):

| Folder | System |
|---|---|
| `【镜像】Buildroot` | Buildroot |
| `【镜像】Ubuntu` | Ubuntu |
| `【镜像】Debian` | Debian |
| `【镜像】Android` | Android 11 |

The Android image does not boot from a microSD card; it needs the on-board eMMC. To write an image, see [Install a system](../getting-started/install-system.md).

The LCKFB wiki has board usage guides for two of these images:

- [Buildroot](./buildroot/index.md): flashing, connecting, memory, frequencies, temperatures and storage.
- [Android](./android/index.md): the same for Android 11, plus updating display panel parameters from a USB drive or microSD card.

How to use each interface (displays, audio, camera, Wi-Fi, 40-pin header and more) on these images is under [Interfaces](../getting-started/interfaces/power.md).

A community [UEFI firmware](./uefi.md) can also be installed on the eMMC; it starts Windows 11 on Arm.

Related tools:

- [ADB](../app-development/adb.md)
- [Scrcpy screen mirroring](../app-development/scrcpy.md) (Android only)
- [USB network sharing (RNDIS)](../app-development/usb-rndis-network.md) (Ubuntu)
