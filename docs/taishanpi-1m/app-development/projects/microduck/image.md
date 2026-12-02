---
title: Flash the MicroDuck system image
sidebar_label: Flash the system image
description: Download the prepared MicroDuck image, flash it to the TaishanPi 1M eMMC, and what the image contains.
---

# Flash the MicroDuck system image

Applies to: the LCKFB MicroDuck robot image (Debian 12), flashed from a Windows 10 PC. From the LCKFB wiki: [System flashing](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/microduck/image.html).

The prepared image already contains everything the robot needs. After flashing it to the JLCLab TaishanPi 1M, the robot software runs without installing anything else.

## Download

LCKFB shares the image on Baidu Netdisk: folder 【机器鸭】系统镜像, [https://pan.baidu.com/s/1vpBbBQn93knG15nFFVlGrw](https://pan.baidu.com/s/1vpBbBQn93knG15nFFVlGrw), extraction code `LCKF`. Use the newest version in the folder.

## What you need

| Item | Version or requirement | Purpose |
|---|---|---|
| PC | Windows 10 | Runs the flashing tools |
| USB Type-C cable | Must carry data | Connects the PC and the TaishanPi 1M; a charge-only cable does not work |
| Driver installer | DriverAssitant_v5.11 | Installs the Rockchip USB driver |
| Rockchip flashing tool | RKDevTool_Release_v2.93 | Flashes the image to the eMMC |
| TF card tool | SDDiskTool_v1.69 | Writes the image to a TF card |
| MicroDuck image | See [Download](#download) | The image to flash |

Other operating systems may work but are not fully tested; the steps below assume a Windows 10 PC.

## Flash to the eMMC

The TaishanPi 1M must have its on-board eMMC. Flashing works in Loader mode or in MaskROM mode; the general procedure, with both modes, is on [Install a system](../../../getting-started/install-system.md).

1. Install the driver. It is in the [download center](../../../downloads.md) under `下载中心`->`百度网盘`->`第07章.【立创·泰山派】开发工具`->`DriverAssitant_v5.1.1.zip压缩包`; the version may be newer, use the latest. Unzip it, run `DriverInstall.exe` (allow administrator rights if asked). If a driver was installed before, uninstall the old one first, then install. A message confirms a successful install.
2. Install the flashing tool. It is in the same download center folder as `RKDevTool_Release_v2.92.zip压缩包`. Unzip it and run `RKDevTool_Release_v2.92.exe`. The Rockchip tools behave differently on different PCs; use Windows 10, and avoid Chinese characters and special characters in the install path.
3. Connect the TaishanPi 1M to the PC with the Type-C data cable.
4. Enter Loader mode with the buttons on the board: hold **REC**, press and release **RST**, and release **REC** once the tool shows "发现一个 LOADER 设备" (found a LOADER device).
5. In the tool, check that the device is in LOADER or MASKROM mode, load the firmware, select the image, and click upgrade. Flashing takes a while; watch the log until it finishes.

:::note
The wiki names different tool versions in its table (DriverAssitant_v5.11, RKDevTool_Release_v2.93) and in its steps (DriverAssitant_v5.1.1, RKDevTool_Release_v2.92). Use the newest version in the download center.
:::

### Check the result

After a successful flash, the RGB LED on the board keeps changing color.

## About the image

| Item | Value |
|---|---|
| Board | TaishanPi 1M, Rockchip RK3566 |
| Operating system | Debian 12 (Bookworm) |
| Point release | `/etc/debian_version`: 12.15 |
| Linux kernel | 6.1.141, a project kernel with UART3 half-duplex control support |
| Architecture | ARM64 / aarch64 |
| Host name | `taishanpi` |
| Service manager | systemd 252.39 |
| Python | 3.11.2 |
| C library | glibc 2.36 |
| Policy inference runtime | ONNX Runtime 1.28.0 |
| Wi-Fi management | NetworkManager 1.42.4, configured with nmcli |
| Bluetooth | BlueZ 5.66, for the PS5 gamepad |
| SSH server | OpenSSH 9.2p1 |
| Audio | ALSA, alsa-utils 1.2.8 |

## Software and hardware interfaces

| Item | Implementation |
|---|---|
| Robot controller | `robotd`, written in Rust, 50 Hz control loop |
| Gamepad control | `padd`, reads the Linux input device |
| Servos | HD1910, over `/dev/ttyS3` |
| IMU | LSM6DSV16X, read over `/dev/i2c-2`, configured address `0x6B` |
| Sound effects | `sounds` with ALSA |
| First-time setup page | HTTP port 80, Wi-Fi and Bluetooth gamepad setup |
| Robot control page | HTTP port 9527 |
| Calibration bench | HTTP port 8766 |
| System management page | HTTP port 8080 |
| USB network | Preset address `192.168.7.1`; after Wi-Fi setup, also reachable at the wireless IP |

For building a custom image, the LCKFB wiki refers to a later advanced chapter, which is not among the pages listed in this guide.
