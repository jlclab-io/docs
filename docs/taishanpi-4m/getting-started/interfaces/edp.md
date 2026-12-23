---
title: eDP on the TaishanPi 4M
sidebar_label: eDP
description: The eDP screen connector of the JLCLab TaishanPi 4M on the vendor images.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# eDP

**Applies to:** vendor Android 14 and Buildroot images; for Armbian see its [test results](../../armbian/index.md#tested-on-hardware) · **Source:** [LCKFB wiki: Android 14 eDP display](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/edp.html), [LCKFB wiki: Buildroot eDP display](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/edp.html)

<InterfaceLocator board="4m" side="rear" n={23} label="eDP" />

The eDP screen and touch connector is on the bottom of the JLCLab
TaishanPi 4M, next to the microSD slot.

![TaishanPi 4M bottom side with the eDP connector marked](/img/taishanpi-4m/edp.webp)

- The eDP port is not a native eDP output. It is converted from DP1, so
  it can only be driven by display path VP2.
- Use a short ribbon cable, at most about 10 cm.
- The eDP panel limits the resolution of the HDMI and DP outputs too:
  they show black borders.
- LCKFB tested an 11.6 inch 1366 x 768 eDP panel with a 30-pin connector,
  the same one that works on the TaishanPi 1M. LCKFB bought it on
  Taobao only to bring it up and gives no support for it.

eDP is switched on in the device tree:
[Display configuration](../../low-level-dev/display-config.md#edp).
