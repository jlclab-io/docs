---
title: Scrcpy screen mirroring
sidebar_label: Scrcpy
description: Mirror and control the Android screen of the TaishanPi 1M from a Windows PC with scrcpy.
---

# Scrcpy screen mirroring {#scrcpy-screen-mirroring}

Applies to: the LCKFB vendor Android image, with a Windows 10 PC. Scrcpy needs Android; it does not work with the LCKFB Linux images. From the LCKFB wiki: [Scrcpy screen mirroring tool user manual](https://wiki.lckfb.com/zh-hans/tspi-rk3566/tool-use/scrcpy-tool-use.html).

[scrcpy](https://github.com/Genymobile/scrcpy) mirrors an Android device's video and audio to a computer over USB or TCP/IP and lets the computer's keyboard and mouse control it. It needs no root, runs on Linux, Windows and macOS, installs nothing on the device, and is free and open source. With it, the JLCLab TaishanPi 1M can be used without its own screen, touch panel, mouse or keyboard, over a single USB-C cable.

Features listed by the wiki:

- Lightweight: native app that shows only the device screen.
- 30 to 120 fps depending on the device; 1920x1080 or higher.
- About 35 to 70 ms latency; first frame after about 1 second.
- Audio forwarding (Android 11 and later), screen recording, mirroring with the device screen off, clipboard copy and paste in both directions, configurable quality, camera mirroring (Android 12 and later), V4L2 webcam output (Linux only), physical keyboard and mouse simulation (HID), OTG mode.

Requirements:

- Android API 21 (Android 5.0) or later; audio forwarding needs API 30 (Android 11) or later.
- USB debugging enabled on the device. Some devices also need "USB debugging (Security settings)" for keyboard and mouse control, followed by a reboot. OTG mode does not need USB debugging.

## Download {#download}

Releases for all platforms are on the [scrcpy releases page](https://github.com/Genymobile/scrcpy/releases). The LCKFB cloud drive ([Downloads](../downloads.md)) has the Windows 64-bit build: `第07章.【立创·泰山派】开发工具` -> `scrcpy-win64-v2.3.1.zip`. Unpack it; the folder contains `scrcpy.exe`, `adb.exe` and their libraries.

## Connect the board {#connect-the-board}

Connect the board to the PC by USB and let it boot into Android.

- The PC must supply enough power. Some USB ports cannot, and the board then fails to boot; add power through a PD trigger board if needed.
- USB debugging must be on. It is on by default in the LCKFB Android images; when it is on, the PC detects an ADB device (see [ADB](./adb.md)).
- Use a cable that carries data, not a charge-only cable.

## Start scrcpy {#start-scrcpy}

Double-click `scrcpy.exe` in the unpacked folder. Two windows open: a console and the mirrored Android screen.

Console output:

```
INFO: ADB device found:
INFO:     -->   (usb)      ea16b3d63aceed1a            device  rk3566_tspi
C:\Users\jlc\Desktop\scrcpy-win64-v2.3.1\scrcpy-server: 1 file pushed, 0 skipped. 66.0 MB/s (66007 bytes in 0.001s)
[server] INFO: Device: [rockchip] rockchip rk3566_tspi (Android 11)
INFO: Renderer: direct3d
INFO: Texture: 1080x1920
```

- `ADB device found`: the board was found over ADB. If the board has not booted, this step fails.
- `(usb) ea16b3d63aceed1a device rk3566_tspi`: connected by USB, serial number, and the board's name in Android.
- `scrcpy-server: 1 file pushed`: ADB copied the scrcpy server to the board (66007 bytes).
- `Device: [rockchip] rockchip rk3566_tspi (Android 11)`: device information from the server.
- `Renderer: direct3d`: the PC draws with Direct3D.
- `Texture: 1080x1920`: size of the mirrored screen.

## Shortcuts {#shortcuts}

| Action | Shortcut |
|---|---|
| Toggle full screen | Alt+f |
| Press the board's power button | Alt+p |
| Back | Alt+b |
| Home | Alt+h |
| Recent apps | Alt+s |
| Rotate the screen | Alt+Left or Alt+Right, Alt+R |
| Resize window to best fit | Alt+g |
| Volume | Alt+Up or Alt+Down |
| Turn off the board's screen and keep mirroring (press the board's leftmost power button to restore) | Alt+o |
| Copy the device clipboard to the computer | Ctrl+c |
| Paste the computer clipboard to the device | Ctrl+v |
