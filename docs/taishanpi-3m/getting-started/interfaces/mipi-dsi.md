---
title: MIPI DSI screens
sidebar_label: MIPI DSI screen
description: Connect and enable the two supported MIPI DSI touch screens on the TaishanPi 3M under the LCKFB vendor images.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# MIPI DSI screens

**Applies to:** LCKFB Debian 12, Ubuntu 24, Buildroot and Android 14 images; for Armbian see its [test results](../../armbian/index.md#what-works) · **Source:** [LCKFB wiki: Android 14 MIPI screen display](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/android14-usage/mipi-display.html), [LCKFB wiki: Ubuntu 24 MIPI screen display](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/ubuntu24-usage/mipi-display.html), [LCKFB wiki: Debian 12 MIPI screen display](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/debian12-usage/mipi-display.html), [LCKFB wiki: Buildroot MIPI screen display](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/buildroot-usage/mipi-display.html)

<InterfaceLocator board="3m" side="rear" n={[20, 22]} label="MIPI DSI and touch panel" />

The LCKFB vendor images for the JLCLab TaishanPi 3M support two MIPI touch screens sold by LCSC:

- `C41409463`: [10.1 inch MIPI DSI touch screen](../../accessories.md#101-inch-mipi-dsi-touch-screen-800-x-1280)
- `C42388916`: [3.1 inch MIPI screen board](../../accessories.md#31-inch-mipi-screen-board-480-x-800)

How the screen is selected differs by system: Android 14 has one image per screen; Debian 12, Ubuntu 24 and Buildroot support both screens in every image and select the screen with a device tree overlay.

## Connect the screen and touch panel {#connect-the-screen-and-touch-panel}

<img className="board-photo" style={{maxWidth: '320px', margin: '0 0 1rem'}} src={require('@site/static/img/accessories/screen-10-1in-c41409463.webp').default} alt="10.1 inch MIPI DSI touch screen C41409463" />

Both connectors are on the bottom side of the board: connect the screen ribbon cable to the MIPI connector (`MIPI-DSI`) and the touch panel ribbon cable to the touch connector (`TP`).

## Android 14 {#android-14}

Download the image for your screen from the cloud drive (see [Downloads](../../downloads.md)), in the `系统镜像/Android14/` (system images, Android 14) folder:

| Screen | Image |
|---|---|
| `C41409463` | `android14_hdmi_dp_dsiC41409463_ap6256_msata_update.img` |
| `C42388916` | `android14_hdmi_dp_dsiC42388916_ap6256_msata_update.img` |

Both images have three display outputs (HDMI up to 4K, DisplayPort and MIPI), AP6256 Wi-Fi and Bluetooth, and mSATA SSD support.

:::note
The MIPI screen parameters limit the resolution, so HDMI and DisplayPort are limited to the resolution range of the MIPI screen. On HDMI and DisplayPort monitors the picture has black borders.
:::

Flash the image as described in [Full image](../install-system.md#full-image), connect the screen and power on the board. After boot, the system's screen appears on the MIPI screen.

## Debian 12, Ubuntu 24 and Buildroot {#debian-12-ubuntu-24-and-buildroot}

Every image supports both screens through device tree overlays. Download any image from the cloud drive (see [Downloads](../../downloads.md)), in the folder of the system under `系统镜像/` (system images): `系统镜像/Debian12/`, `系统镜像/Ubuntu24/` or `系统镜像/Buildroot/`.

1. Connect the screen and the touch panel as shown above.
2. Flash the image as described in [Full image](../install-system.md#full-image).
3. Enable the overlay for your screen (`C41409463` or `C42388916`) with the `ovtree` tool, as described in [ovtree device tree overlay manager](../../low-level-dev/ovtree.md).
