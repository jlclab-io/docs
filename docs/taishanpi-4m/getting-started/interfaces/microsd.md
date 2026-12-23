---
title: microSD card on the TaishanPi 4M
sidebar_label: microSD card
description: Use a microSD card as storage on the JLCLab TaishanPi 4M with the vendor images.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# microSD card

**Applies to:** vendor Android 14, Buildroot, Debian 12 and Ubuntu 24 images; for Armbian see its [test results](../../armbian/index.md#tested-on-hardware) · **Source:** [LCKFB wiki: Android 14 TF card](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/tf.html), [LCKFB wiki: Buildroot TF card](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/tf.html), [LCKFB wiki: Debian 12 TF card](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/tf.html), [LCKFB wiki: Ubuntu 24 TF card](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/tf.html)

<InterfaceLocator board="4m" side="rear" n={22} label="microSD" />

The microSD slot is on the bottom of the JLCLab TaishanPi 4M. All LCKFB
images support it. To boot a system from the card instead, see
[Boot from microSD](../boot-from-microsd.md).

![microSD card in the slot on the bottom of the TaishanPi 4M](/img/taishanpi-4m/microsd.webp)

The card is mounted at boot:

| System | Mount point in the vendor's example |
|---|---|
| Buildroot | `/mnt/sdcard/` |
| Debian | `/media/mmcblk1p1-1` |
| Ubuntu | `/media/<user>/` followed by the volume ID |

On Android the card shows up in the storage settings.
