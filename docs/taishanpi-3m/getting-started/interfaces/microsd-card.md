---
title: microSD card as storage
sidebar_label: microSD card
description: Use a microSD (TF) card as extra storage on the TaishanPi 3M under the LCKFB vendor images.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# microSD card as storage

**Applies to:** vendor Debian 12, Ubuntu 24, Buildroot and Android 14 images; for Armbian see its [test results](../../armbian/index.md#what-works) · **Source:** [LCKFB wiki: Android 14 TF card](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/android14-usage/tf-card.html), [LCKFB wiki: Ubuntu 24 TF card](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/ubuntu24-usage/tf-card.html), [LCKFB wiki: Debian 12 TF card](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/debian12-usage/tf-card.html), [LCKFB wiki: Buildroot TF card](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/buildroot-usage/tf-card.html)

<InterfaceLocator board="3m" side="rear" n={21} label="microSD and SIM holder" />

This page covers a microSD card (the wiki calls it a TF card) as extra storage while the system runs from the eMMC of the JLCLab TaishanPi 3M. For starting a system from a card, see [microSD card](../install-system.md#microsd-card) in Installing a system.

## Choose an image {#choose-an-image}

Almost every vendor image supports the microSD card, so any image works. Download it from the cloud drive (see [Downloads](../../downloads.md)), in the folder of the system under `系统镜像/` (system images). The wiki uses these images:

| System | Folder | Image |
|---|---|---|
| Android 14 | `系统镜像/Android14/` | `android14_hdmi_dp_ap6256_msata_update.img` |
| Ubuntu 24 | `系统镜像/Ubuntu24/` | `TaishanPi-3M-RK3576_Ubuntu24-Xubuntu_AP6256-mSATA.img` |
| Debian 12 | `系统镜像/Debian12/` | `TaishanPi-3M-RK3576_Debian12-Xfce_AP6256-mSATA.img` |
| Buildroot | `系统镜像/Buildroot/` | `TaishanPi-3M-RK3576_Buildroot_AP6256-mSATA.img` |

Flash the image as described in [Full image](../install-system.md#full-image).

## Insert the card {#insert-the-card}

![microSD card going into the upper slot of the card holder on the bottom side](/img/taishanpi-3m/interfaces/microsd-insert.webp)

The card holder is on the underside of the board and holds both cards: the microSD card goes in the upper position, the SIM card in the lower one.

## Android 14 and Debian 12 {#android-14-and-debian-12}

After the system starts, the card is detected and ready to use.

## Ubuntu 24 {#ubuntu-24}

The password of the user `lckfb` is `lckfb`. There are two ways to use the card.

**From the desktop:** an SD card icon appears on the desktop. Double-click it and enter the password `lckfb` to mount it. The default mount point is `/media/lckfb/<device name>`; the file manager also reaches it there.

**From a terminal:** find the card by its size:

```bash
lsblk
```

Create a mount point and mount the card, using the device name `lsblk` shows for it in place of `<card-device>`:

```bash
sudo mkdir -p /media/lckfb/TFCard
sudo mount /dev/<card-device> /media/lckfb/TFCard
```

## Buildroot {#buildroot}

The card is mounted on `/mnt/sdcard` after the system starts:

```text
root@rk3576-buildroot:/# df -h
Filesystem      Size  Used Avail Use% Mounted on
/dev/root        57G  782M   53G   2% /
...
/dev/mmcblk1p1  3.8G  864K  3.8G   1% /mnt/sdcard
```

List its files:

```bash
ls /mnt/sdcard/
```
