---
title: Ethernet
sidebar_label: Ethernet
description: Connect the TaishanPi 3M to a wired network under the LCKFB vendor images.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# Ethernet

**Applies to:** vendor Debian 12, Ubuntu 24, Buildroot and Android 14 images; for Armbian see its [test results](../../armbian/index.md#what-works) · **Source:** [LCKFB wiki: Android 14 Ethernet](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/android14-usage/ethernet-internet.html), [LCKFB wiki: Ubuntu 24 Ethernet](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/ubuntu24-usage/ethernet-internet.html), [LCKFB wiki: Debian 12 Ethernet](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/debian12-usage/ethernet-internet.html), [LCKFB wiki: Buildroot Ethernet](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/buildroot-usage/ethernet-internet.html)

<InterfaceLocator board="3m" side="front" n={2} label="Ethernet" />

The JLCLab TaishanPi 3M has one RJ45 Ethernet port. The vendor images get an IP address automatically.

## Choose an image {#choose-an-image}

Almost every vendor image supports Ethernet, so any image works. Download it from the cloud drive (see [Downloads](../../downloads.md)), in the folder of the system under `系统镜像/` (system images). The wiki uses these images:

| System | Folder | Image |
|---|---|---|
| Android 14 | `系统镜像/Android14/` | `android14_hdmi_dp_ap6256_msata_update.img` |
| Ubuntu 24 | `系统镜像/Ubuntu24/` | `TaishanPi-3M-RK3576_Ubuntu24-Xubuntu_AP6256-mSATA.img` |
| Debian 12 | `系统镜像/Debian12/` | `TaishanPi-3M-RK3576_Debian12-Xfce_AP6256-mSATA.img` |
| Buildroot | `系统镜像/Buildroot/` | `TaishanPi-3M-RK3576_Buildroot_AP6256-mSATA.img` |

Flash the image as described in [Full image](../install-system.md#full-image).

## Connect the cable {#connect-the-cable}

Connect a LAN port of the router to the Ethernet port of the TaishanPi 3M. After a short wait the system gets an IP address and is online.

## Android 14 {#android-14}

Android connects on its own. Test the connection by pinging an internet host, for example over [ADB](./adb.md).

## Ubuntu 24 and Debian 12 {#ubuntu-24-and-debian-12}

Check the address on the Ethernet interface:

```bash
ifconfig
```

Ping an internet host:

```bash
sudo ping www.baidu.com
```

## Buildroot {#buildroot}

Buildroot logs in as root, so no `sudo` is needed:

```bash
ifconfig
ping www.baidu.com
```
