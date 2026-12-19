---
title: HDMI display
sidebar_label: HDMI
description: Connect an HDMI monitor to the TaishanPi 3M under the LCKFB vendor images.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# HDMI display

**Applies to:** vendor Debian 12, Ubuntu 24, Buildroot and Android 14 images; for Armbian see its [test results](../../armbian/index.md#what-works) · **Source:** [LCKFB wiki: Android 14 HDMI display](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/android14-usage/hdmi-display.html), [LCKFB wiki: Ubuntu 24 HDMI display](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/ubuntu24-usage/hdmi-display.html), [LCKFB wiki: Debian 12 HDMI display](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/debian12-usage/hdmi-display.html), [LCKFB wiki: Buildroot HDMI display](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/buildroot-usage/hdmi-display.html)

<InterfaceLocator board="3m" side="front" n={14} label="HDMI" />

The HDMI port of the JLCLab TaishanPi 3M is on the side of the board.

## Choose an image {#choose-an-image}

All vendor images have HDMI output turned on by default; no configuration is needed. Download an image from the cloud drive (see [Downloads](../../downloads.md)), in the folder of the system under `系统镜像/` (system images). The wiki uses these images:

| System | Folder | Image |
|---|---|---|
| Android 14 | `系统镜像/Android14/` | `android14_hdmi_dp_ap6256_msata_update.img` |
| Ubuntu 24 | `系统镜像/Ubuntu24/` | `TaishanPi-3M-RK3576_Ubuntu24-Xubuntu_AP6256-mSATA.img` |
| Debian 12 | `系统镜像/Debian12/` | `TaishanPi-3M-RK3576_Debian12-Xfce_AP6256-mSATA.img` |
| Buildroot | `系统镜像/Buildroot/` | `TaishanPi-3M-RK3576_Buildroot_AP6256-mSATA.img` |

The Android 14, Debian 12 and Buildroot images listed here have HDMI (up to 4K) and DisplayPort output, AP6256 Wi-Fi and Bluetooth, and mSATA SSD support.

Flash the image as described in [Full image](../install-system.md#full-image).

## Connect the monitor {#connect-the-monitor}

Connect the monitor to the HDMI port and power on the board. After boot, the system's screen appears on the monitor.

## Debian 12 and Ubuntu 24 {#debian-12-and-ubuntu-24}

After the first flash the board reboots once on its own; wait for it.

:::tip User name and password
User name: `lckfb`

Password: `lckfb`
:::

For a DisplayPort monitor on the USB-C port, see [DisplayPort](./displayport.md). For a MIPI screen, see [MIPI DSI screens](./mipi-dsi.md).
