---
title: MIPI DSI screens on the TaishanPi 4M
sidebar_label: MIPI DSI screens
description: The two MIPI DSI screen connectors of the JLCLab TaishanPi 4M and the vendor images for them.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# MIPI DSI screens

**Applies to:** vendor Android 14, Buildroot, Debian 12 and Ubuntu 24 images; for Armbian see its [test results](../../armbian/index.md#tested-on-hardware) · **Source:** [LCKFB wiki: Android 14 MIPI display](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/mipi.html), [LCKFB wiki: Buildroot MIPI display](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/mipi-display.html), [LCKFB wiki: Debian 12 MIPI display](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/mipi-display.html), [LCKFB wiki: Ubuntu 24 MIPI display](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/mipi-display.html)

<InterfaceLocator board="4m" side="front" n={[6, 10]} label="MIPI DSI" />

The JLCLab TaishanPi 4M has two MIPI DSI connectors, one on each side
(DSI0 and DSI1), each with a touch connector next to it (TP0 and TP1).

![TaishanPi 4M top side with DSI0, TP0, DSI1 and TP1 marked](/img/taishanpi-4m/mipi-dsi.webp)

## Images

LCKFB builds separate images for two screens, with both connectors set for
the same screen:

| Screen | LCSC part | Image name contains |
|---|---|---|
| 10.1 inch MIPI touch screen | [C41409463](https://www.lcsc.com/product-detail/C41409463.html) | `双10寸MIPI` (dual 10 inch MIPI) |
| 3.1 inch MIPI touch screen | [C42388916](https://www.lcsc.com/product-detail/C42388916.html) | `双3寸MIPI` (dual 3 inch MIPI) |

The cables that come with the 3.1 inch screen are too short for this
board; bring your own MIPI and touch cables.

## Connect

Connect the screen cable to a DSI connector and the touch cable to the
touch connector next to it, flash the matching image
([Install a system](../install-system.md)) and power the board.

A MIPI screen limits the resolution of the HDMI and DP outputs too: they
show black borders.

To change screens or switch the DSI outputs in your own build, see
[Display configuration](../../low-level-dev/display-config.md#mipi-dsi).
