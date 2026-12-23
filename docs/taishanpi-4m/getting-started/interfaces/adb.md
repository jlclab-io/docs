---
title: ADB on the TaishanPi 4M
sidebar_label: ADB
description: Connect to the JLCLab TaishanPi 4M over ADB from a Windows PC, and mirror the Android screen with scrcpy.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# ADB

**Applies to:** vendor Android 14, Buildroot, Debian 12 and Ubuntu 24 images; for Armbian see its [test results](../../armbian/index.md#tested-on-hardware) · **Source:** [LCKFB wiki: Android 14 ADB](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/adb.html), [LCKFB wiki: Buildroot ADB](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/adb.html), [LCKFB wiki: Debian 12 ADB](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/adb.html), [LCKFB wiki: Ubuntu 24 ADB](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/adb.html)

<InterfaceLocator board="4m" side="front" n={20} label="OTG" />

ADB (Android Debug Bridge) is Google's command-line tool for talking to an
Android device: shell access, file transfer, app install, logs, port
forwarding, screenshots and reboots. On Android, LCKFB recommends ADB over
the serial console for debugging and logs. The Buildroot, Debian and Ubuntu
images run an ADB service too, next to the serial console and SSH.

ADB uses the USB-C port marked OTG, which also carries DisplayPort. ADB and
DP cannot be used at the same time.

## Install ADB on Windows

1. Get the platform tools, either from
   [developer.android.com](https://developer.android.com/studio/releases/platform-tools)
   or from the `ADB工具` (ADB tools) folder in the development tools
   folder of the [download center](../../downloads.md).
2. Unpack it, for example to `C:\adb-tools`.
3. Add the `platform-tools` folder to the `Path` environment variable:
   **This PC** > **Properties** > **Advanced system settings** >
   **Environment Variables**, select `Path`, **Edit**, **New**.
4. Open a new command prompt (Win+R, `cmd`) and check:

   ```bat
   adb version
   ```

## Connect

Connect the OTG port to the PC with a data cable and wait until the system
has booted; the device shows up in Device Manager. Then:

```bat
adb shell
```

## Mirror the Android screen

[scrcpy](https://github.com/Genymobile/scrcpy) mirrors the Android screen
over ADB. Get it from GitHub or from the `ADB投屏工具` (screen mirroring) folder in
the development tools folder of the [download center](../../downloads.md),
unpack it and run `scrcpy.exe`.
