---
title: DisplayPort display
sidebar_label: DisplayPort
description: Connect a DisplayPort monitor to the USB-C OTG port of the TaishanPi 3M under the LCKFB vendor images.
---

# DisplayPort display

**Applies to:** LCKFB vendor images (Debian 12, Ubuntu 24, Buildroot, Android 14). On Armbian, see the [Armbian test results](../../armbian/index.md#what-works). Source: [LCKFB wiki: Android 14 DP display](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/android14-usage/dp-display.html), [LCKFB wiki: Ubuntu 24 DP display](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/ubuntu24-usage/dp-display.html), [LCKFB wiki: Debian 12 DP display](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/debian12-usage/dp-display.html), [LCKFB wiki: Buildroot DP display](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/buildroot-usage/dp-display.html)

The DisplayPort output of the JLCLab TaishanPi 3M is the USB-C OTG port (`OTG+DP`) on the side of the board.

![TaishanPi 3M top view with the USB-C OTG and DisplayPort port marked](/img/taishanpi-3m/interfaces/dp-location.webp)

:::note
ADB and DisplayPort share this port: use one or the other. See [ADB](./adb.md).
:::

## What you need {#what-you-need}

- A monitor with a DisplayPort input.
- A USB-C to DisplayPort cable. LCKFB tested with a UGREEN cable, "DP1.4双向【8K/60Hz-合金编织款】-1.5米" (DP 1.4, bidirectional, 8K at 60 Hz, braided, 1.5 m). LCKFB names it only as the cable it used, not as a recommendation.

## Choose an image {#choose-an-image}

Download an image from the cloud drive (see [Downloads](../../downloads.md)), in the folder of the system under `系统镜像/` (system images). The wiki uses these images:

| System | Folder | Image |
|---|---|---|
| Android 14 | `系统镜像/Android14/` | `android14_hdmi_dp_ap6256_msata_update.img` |
| Ubuntu 24 | `系统镜像/Ubuntu24/` | `TaishanPi-3M-RK3576_Ubuntu24-Xubuntu_AP6256-mSATA.img` |
| Debian 12 | `系统镜像/Debian12/` | `TaishanPi-3M-RK3576_Debian12-Xfce_AP6256-mSATA.img` |
| Buildroot | `系统镜像/Buildroot/` | `TaishanPi-3M-RK3576_Buildroot_AP6256-mSATA.img` |

The Android 14, Debian 12 and Buildroot images listed here have HDMI (up to 4K) and DisplayPort output, AP6256 Wi-Fi and Bluetooth, and mSATA SSD support.

Flash the image as described in [Full image](../install-system.md#full-image).

## Connect the monitor {#connect-the-monitor}

Connect the cable from the USB-C OTG port to the monitor and power on the board. After boot, the system's screen appears on the monitor.

## Debian 12 and Ubuntu 24 {#debian-12-and-ubuntu-24}

After the first flash the board reboots once on its own; wait for it.

:::tip User name and password
User name: `lckfb`

Password: `lckfb`
:::
