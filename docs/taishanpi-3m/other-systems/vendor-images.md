---
title: LCKFB vendor images
sidebar_label: LCKFB vendor images
description: The four vendor systems LCKFB publishes for the TaishanPi 3M (Android 14, Ubuntu 24, Debian 12, Buildroot), their images, logins and interface guides.
---

# LCKFB vendor images

**Applies to:** vendor Android 14, Ubuntu 24, Debian 12 and Buildroot images · **Source:** [LCKFB wiki: System usage](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/), [LCKFB wiki: Android 14 usage](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/android14-usage/), [LCKFB wiki: Ubuntu 24 usage](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/ubuntu24-usage/), [LCKFB wiki: Debian 12 usage](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/debian12-usage/), [LCKFB wiki: Buildroot usage](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/buildroot-usage/)

LCKFB publishes four systems for the JLCLab TaishanPi 3M. The board ships with **Android 14** installed. The other systems are installed by flashing their image (see [Installing a system](../getting-started/install-system.md#full-image)). Before powering up, read [Power supply](../getting-started/power-supply.md).

## The four systems {#the-four-systems}

| System | What it is | LCKFB suggests it for |
|---|---|---|
| Android 14 | Factory system, Android app ecosystem | graphical interfaces, multimedia, human-machine interfaces, touch |
| Ubuntu 24 (24.04) | Ubuntu LTS release with a desktop | development and daily desktop use, beginners |
| Debian 12 | Stable Linux distribution with a large software ecosystem | beginners, servers and long-running use |
| Buildroot | Minimal embedded Linux, fast boot | resource-limited, cost-sensitive embedded products |

## Images {#images}

The images are on the cloud drive (see [Downloads](../downloads.md)), one folder per system under `系统镜像/` (system images). The interface guides use these images and pick one by a word in its name (`ap6256` onboard Wi-Fi and Bluetooth, `msata` an mSATA SSD, `ec20` the EC20 4G module, `RTL8852BE` a PCIe Wi-Fi card):

| System | Folder | Images used in the guides |
|---|---|---|
| Android 14 | `系统镜像/Android14/` | `android14_hdmi_dp_ap6256_msata_update.img`, `android14_hdmi_dp_ap6256_ec20_update.img` |
| Ubuntu 24 | `系统镜像/Ubuntu24/` | `TaishanPi-3M-RK3576_Ubuntu24-Xubuntu_AP6256-mSATA.img`, `TaishanPi-3M-RK3576_Ubuntu24-Xubuntu_AP6256-EC20.img`, `TaishanPi-3M-RK3576_Ubuntu24-Xubuntu_RTL8852BE.img` |
| Debian 12 | `系统镜像/Debian12/` | `TaishanPi-3M-RK3576_Debian12-Xfce_AP6256-mSATA.img`, `TaishanPi-3M-RK3576_Debian12-Xfce_AP6256-EC20.img`, `TaishanPi-3M-RK3576_Debian12-Xfce_RTL8852BE.img` |
| Buildroot | `系统镜像/Buildroot/` | `TaishanPi-3M-RK3576_Buildroot_AP6256-mSATA.img`, `TaishanPi-3M-RK3576_Buildroot_AP6256-EC20.img`, `TaishanPi-3M-RK3576_Buildroot_RTL8852BE.img` |

## Users and passwords {#users-and-passwords}

As given in the wiki's guides:

- Ubuntu 24: user `lckfb`, password `lckfb`.
- Debian 12: user `linaro`, password `linaro`, or user `lckfb`, password `lckfb`.
- Buildroot: the shell runs as `root`.

## Interface guides {#interface-guides}

Start with the [debug serial console](../getting-started/interfaces/debug-serial.md) and [ADB](../getting-started/interfaces/adb.md). Each guide covers the systems the wiki covers, with a section per system where the steps differ:

| Interface | Android 14 | Ubuntu 24 | Debian 12 | Buildroot |
|---|---|---|---|---|
| [HDMI](../getting-started/interfaces/hdmi.md) | yes | yes | yes | yes |
| [DisplayPort](../getting-started/interfaces/displayport.md) | yes | yes | yes | yes |
| [MIPI DSI screen](../getting-started/interfaces/mipi-dsi.md) | yes | yes | yes | yes |
| [MIPI camera](../getting-started/interfaces/mipi-csi-camera.md) | yes | yes | yes | yes |
| [Audio](../getting-started/interfaces/audio.md) | yes | yes | yes | yes |
| [Ethernet](../getting-started/interfaces/ethernet.md) | yes | yes | yes | yes |
| [Wi-Fi and Bluetooth (AP6256)](../getting-started/interfaces/wifi-bluetooth.md) | yes | yes | yes | yes |
| [4G (EC20)](../getting-started/interfaces/4g-ec20.md) | yes | yes | yes | yes |
| [PCIe Wi-Fi](../getting-started/interfaces/pcie-wifi.md) | no guide | yes | yes | yes |
| [USB host](../getting-started/interfaces/usb-host.md) | yes | yes | yes | yes |
| [mSATA SSD](../getting-started/interfaces/msata.md) | yes | yes | yes | yes |
| [microSD card](../getting-started/interfaces/microsd-card.md) | yes | yes | yes | yes |

"yes" here means the wiki has a guide for that system, not a test result.
