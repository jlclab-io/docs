---
title: ADB
sidebar_label: ADB
description: Install ADB on a Windows PC and open a shell on the TaishanPi 3M over the USB-C OTG port under the LCKFB vendor images.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# ADB

**Applies to:** vendor Debian 12, Ubuntu 24, Buildroot and Android 14 images, not tested on Armbian · **Source:** [LCKFB wiki: Android 14 ADB](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/android14-usage/adb-usage.html), [LCKFB wiki: Ubuntu 24 ADB](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/ubuntu24-usage/adb-usage.html), [LCKFB wiki: Debian 12 ADB](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/debian12-usage/adb-usage.html), [LCKFB wiki: Buildroot ADB](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/buildroot-usage/adb-usage.html)

<InterfaceLocator board="3m" side="front" n={13} label="USB-C OTG+DP" />

ADB (Android Debug Bridge) is Google's command-line tool for talking to and debugging Android devices, part of the Android SDK. It lists and manages connected devices, installs and removes apps, copies files, runs shell commands, takes screenshots and screen recordings, forwards ports and reboots the device.

The JLCLab TaishanPi 3M vendor images run an ADB service on all four systems:

- **Android 14:** ADB is the recommended way to debug and read logs. The serial port output is large and hard to filter (see [Debug serial console](./debug-serial.md)).
- **Debian 12, Ubuntu 24, Buildroot:** these are mainly managed over the serial console and SSH, but the integrated ADB service works as well.

:::note
ADB and DisplayPort share the USB-C OTG port: use one or the other. See [DisplayPort](./displayport.md).
:::

## Install ADB on Windows {#install-adb-on-windows}

Get the ADB tools in one of two ways:

- Official: download the platform tools from the [Android developer site](https://developer.android.com/studio/releases/platform-tools) and extract them where you want to keep them.
- Cloud drive: download `开发工具/ADB工具/platform-tools-latest-windows.zip` (development tools, ADB tools) from the cloud drive (see [Downloads](../../downloads.md)) and extract it, for example to `E:\adb\platform-tools`.

Add the `platform-tools` directory to the `Path` environment variable:

1. Right-click `This PC` and choose `Properties`.
2. Click `Advanced system settings`.
3. Click `Environment Variables`.
4. Under `System variables`, select `Path` and click `Edit`.
5. Click `New` and add the `platform-tools` directory.
6. Click `OK` in each window to save.

## Test the installation {#test-the-installation}

Press `Win + R`, type `cmd` and press Enter to open a command window. Check that ADB runs:

```bash
adb version
```

## Open an ADB shell {#open-an-adb-shell}

Connect the USB-C OTG port of the board to the PC with a data cable. When the system on the board has fully started, the ADB device shows up in the Windows Device Manager. Open a shell on the board:

```bash
adb shell
```

## Android 14: mirror the screen with scrcpy {#android-14-mirror-the-screen-with-scrcpy}

Scrcpy is a free open source tool that mirrors the Android screen over ADB. Get it in one of two ways:

- Official: download it from [GitHub](https://github.com/Genymobile/scrcpy).
- Cloud drive: download scrcpy for Windows from the `开发工具/ADB投屏工具/` folder (development tools, ADB screen mirroring tool) of the cloud drive (see [Downloads](../../downloads.md)).

Extract the archive and double-click `scrcpy.exe`. A command window opens and runs; when it finishes, the board's screen appears in a window on the PC.
