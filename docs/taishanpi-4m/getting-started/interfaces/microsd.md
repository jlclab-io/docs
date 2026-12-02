---
title: microSD card on the TaishanPi 4M
sidebar_label: microSD card
description: Use a microSD card as storage on the JLCLab TaishanPi 4M with the LCKFB images.
---

# microSD card

**Applies to:** LCKFB vendor images (Android 14, Buildroot, Debian 12,
Ubuntu). No public test result on Armbian.
**Source:** LCKFB wiki, TF card pages for [Android 14](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/tf.html), [Buildroot](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/tf.html), [Debian](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/tf.html), [Ubuntu](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/tf.html).

The microSD slot is on the bottom of the JLCLab TaishanPi 4M. All LCKFB
images support it. To boot a system from the card instead, see
[Boot from microSD](../boot-from-microsd.md).

![microSD card in the slot on the bottom of the TaishanPi 4M](/img/taishanpi-4m/microsd.webp)

The card is mounted at boot:

| System | Mount point in LCKFB's example |
|---|---|
| Buildroot | `/mnt/sdcard/` |
| Debian | `/media/mmcblk1p1-1` |
| Ubuntu | `/media/lckfb/` followed by the volume ID |

On Android the card shows up in the storage settings.
