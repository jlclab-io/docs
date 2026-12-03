---
title: Low-level development
sidebar_label: Overview
description: The LCKFB vendor SDKs for the TaishanPi 1M, the build hosts they need and the firmware tools around them.
---

# Low-level development

**Applies to:** LCKFB vendor SDKs on an x86_64 Ubuntu build host; Armbian does not use them · **Source:** [LCKFB wiki: Firmware compilation manual](https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/)

LCKFB publishes source SDKs for the JLCLab TaishanPi 1M. Each SDK builds a complete firmware (loader, U-Boot, kernel, root file system) that is flashed with the Rockchip development tool (RKDevTool), as described in [Install a system](../getting-started/install-system.md). The SDKs are downloaded from the vendor's cloud drive, see [Downloads](../downloads.md). None of these pages apply to Armbian, which has its own build system.

## Build host

All SDKs are built on an x86_64 Ubuntu PC. The vendor SDKs expect Ubuntu 18.04 (kernel 4.19 Linux SDK, Android 11) or Ubuntu 22.04 (kernel 6.1 Linux SDK, Android 13, openKylin). Ways to set one up:

- [VirtualBox build host](./virtualbox-build-host.md): Ubuntu 18.04 in a VirtualBox virtual machine on Windows.
- [WSL2 build host](./wsl2-build-host.md): Ubuntu 20.04 under WSL2 on Windows 10 (not recommended by LCKFB).
- [Docker build host](./docker-build-host.md): an Ubuntu 18.04 container with every SDK dependency. This is the method LCKFB recommends.
- [Ubuntu 22.04 build host](./ubuntu-22-04-build-host.md): notes for building the older SDKs on Ubuntu 22.04 (community).
- [Android build with 8 GB of RAM](./android-build-8gb-ram.md): swap and Java heap settings for a low-memory host (community).

## Vendor SDKs

| SDK | Kernel | Page |
|---|---|---|
| Linux (Buildroot, Debian, Ubuntu root file system) | 4.19 | [Linux SDK](./linux-sdk.md) |
| Linux (Buildroot, Debian, Ubuntu 22.04) | 6.1 | [Linux SDK, kernel 6.1](./linux-sdk-kernel-6-1.md) |
| Android 11 | not stated on the wiki | [Android SDK](./android-sdk.md) |
| Android 13 | 5.10 | [Android 13 SDK](./android-13-sdk.md) |
| OpenHarmony 4.0 | 5.10 | [OpenHarmony SDK](./openharmony-sdk.md) |
| openKylin 2.0 | 5.10 | [openKylin SDK](./openkylin-sdk.md) |

## Firmware tools

- [Back up the system image](./backup-system-image.md): copy the running root file system off a board and turn it into a flashable image.
- [Update MiniLoaderAll.bin](./miniloader-update.md): replace the loader inside an older `update.img` so that boards with newer DDR chips can be flashed in MaskROM mode.
- [Driver development video tutorials](./driver-video-tutorials.md): a community video series on kernel modules, character devices, device tree and GPIO.
