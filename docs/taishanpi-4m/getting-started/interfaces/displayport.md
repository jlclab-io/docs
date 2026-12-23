---
title: DisplayPort on the TaishanPi 4M
sidebar_label: DisplayPort
description: DisplayPort output over the USB-C OTG port of the JLCLab TaishanPi 4M on the vendor images.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# DisplayPort

**Applies to:** vendor Android 14, Buildroot, Debian 12 and Ubuntu 24 images; for Armbian see its [test results](../../armbian/index.md#tested-on-hardware) · **Source:** [LCKFB wiki: Android 14 DP display](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/dp.html), [LCKFB wiki: Buildroot DP display](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/dp.html), [LCKFB wiki: Debian 12 DP display](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/dp.html), [LCKFB wiki: Ubuntu 24 DP display](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/dp.html)

<InterfaceLocator board="4m" side="front" n={20} label="OTG+DP" />

DisplayPort comes out of the USB-C port marked OTG+DP on the side of the
JLCLab TaishanPi 4M. That port is also the one used for ADB and flashing.

:::caution DP or ADB
DP and ADB cannot be used at the same time.
:::

Connect a monitor with a DisplayPort input through a USB-C to DP cable.
LCKFB tested with a UGREEN DP 1.4 bidirectional cable (8K at 60 Hz,
1.5 m); this is the cable they used, not a recommendation.

Every vendor image enables DP. The display path and 8K options are in
[Display configuration](../../low-level-dev/display-config.md).
