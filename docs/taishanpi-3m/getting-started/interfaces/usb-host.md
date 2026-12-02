---
title: USB host ports
sidebar_label: USB host
description: Use the USB-A host ports of the TaishanPi 3M for mice, keyboards and USB drives under the LCKFB vendor images.
---

# USB host ports

**Applies to:** LCKFB vendor images (Debian 12, Ubuntu 24, Buildroot, Android 14). On Armbian, see the [Armbian test results](../../armbian/index.md#what-works). Source: [LCKFB wiki: Android 14 USB host](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/android14-usage/usb-host.html), [LCKFB wiki: Ubuntu 24 USB host](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/ubuntu24-usage/usb-host.html), [LCKFB wiki: Debian 12 USB host](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/debian12-usage/usb-host.html), [LCKFB wiki: Buildroot USB host](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/buildroot-usage/usb-host.html)

The JLCLab TaishanPi 3M has four USB-A host ports: three USB 2.0 and one USB 3.0 (the blue one). They take mice, keyboards, USB drives and other peripherals.

![TaishanPi 3M top view with the four USB-A ports marked](/img/taishanpi-3m/interfaces/ifb-usb-ports.webp)

## Choose an image {#choose-an-image}

Almost every vendor image supports the USB host ports, so any image works. Download it from the cloud drive (see [Downloads](../../downloads.md)), in the folder of the system under `系统镜像/` (system images). The wiki uses these images:

| System | Folder | Image |
|---|---|---|
| Android 14 | `系统镜像/Android14/` | `android14_hdmi_dp_ap6256_msata_update.img` |
| Ubuntu 24 | `系统镜像/Ubuntu24/` | `TaishanPi-3M-RK3576_Ubuntu24-Xubuntu_AP6256-mSATA.img` |
| Debian 12 | `系统镜像/Debian12/` | `TaishanPi-3M-RK3576_Debian12-Xfce_AP6256-mSATA.img` |
| Buildroot | `系统镜像/Buildroot/` | `TaishanPi-3M-RK3576_Buildroot_AP6256-mSATA.img` |

Flash the image as described in [Full image](../install-system.md#full-image).

## Android 14, Ubuntu 24 and Debian 12 {#android-14-ubuntu-24-and-debian-12}

Plug the device in. The system detects it on its own: a mouse works at once, and a USB drive appears as storage.

## Buildroot {#buildroot}

Plug in a USB drive and check that the system mounted it:

```bash
df -h
```

The drive is mounted on `/mnt/udisk`:

![df output on Buildroot with a USB drive mounted on /mnt/udisk](/img/taishanpi-3m/interfaces/ifb-usb-buildroot-df.webp)

List its files:

```bash
ls /mnt/udisk
```
