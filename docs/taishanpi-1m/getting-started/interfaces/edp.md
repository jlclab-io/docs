---
title: eDP on the TaishanPi 1M
sidebar_label: eDP
description: Connect an eDP panel to the JLCLab TaishanPi 1M and use it on the vendor Buildroot and Android images.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# eDP {#edp}

**Applies to:** vendor Buildroot and Android images; for Armbian see its [test results](../../armbian/index.md#test-status) · **Source:** [LCKFB wiki: Buildroot system user manual](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html), [LCKFB wiki: Android system user manual](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html)

<InterfaceLocator board="1m" side="front" n={1} label="eDP" />

The eDP connector is at the top of the JLCLab TaishanPi 1M: a 30-pin, 0.5 mm pitch, bottom-contact FPC connector. The 30-pin layout is common in the industry, so other eDP panels with the same pinout can be used after tuning the panel parameters. See the [open-source hardware project](../../hardware/open-source-hardware.md) for the pin definition.

:::warning
Pins 26 to 29 are the backlight supply and connect to VCC12V_DCIN, so an eDP panel needs the 12 V [external power supply](./power.md#external-power). The LCKFB eDP panel accepts 7 V to 21 V backlight voltage, and the board's 5 V converter accepts 5 V to 18 V, so LCKFB uses 12 V. For another panel, follow its maker's supply requirements, or the panel can be damaged.
:::

To connect the LCKFB panel (check the pin order for other panels): open the FPC latch, insert the cable with the gold contacts facing down (the connector is bottom-contact) until it stops, then close the latch.

![eDP FPC cable inserted in the TaishanPi 1M eDP connector](/img/taishanpi-1m/other-systems/buildroot-2.webp)

Set the backlight with a value from 0 to 255 by writing to `/sys/class/backlight/backlight/brightness`.

## Buildroot: 11.6 inch 1366x768 panel {#buildroot-116-inch-1366x768-panel}

LCKFB bought this panel and brought it up; it gives no after-sales support for it.

1. Write the 11.6 inch image: `第06章.【立创·泰山派】系统镜像` -> `【镜像】Buildroot` -> `edp1366X768_20230912_update.img` ([Downloads](../../downloads.md)).
2. Connect the panel and power the board from the 12 V external supply. The panel lights up.
3. Check the eDP state:

   ```
   root@RK356X:/# cat /sys/kernel/debug/dri/0/summary
   Video Port0: ACTIVE
       Connector: eDP-1
           bus_format[100a]: RGB888_1X24
           overlay_mode[0] output_mode[f] color_space[0]
       Display mode: 1366x768p61
           clk[72300] real_clk[72300] type[48] flag[a]
           H: 1366 1516 1521 1526
           V: 768 771 772 781
       Smart0-win0: ACTIVE
           win_id: 0
           format: XR24 little-endian (0x34325258) SDR[0] color_space[0] glb_alpha[0xff]
           rotate: xmirror: 0 ymirror: 0 rotate_90: 0 rotate_270: 0
           csc: y2r[0] r2y[0] csc mode[0]
           zpos: 0
           src: pos[0, 0] rect[1366 x 768]
           dst: pos[0, 0] rect[1366 x 768]
           buf[0]: addr: 0x0000000000811000 pitch: 5504 offset:
   ```

4. Set the backlight:

   ```
   root@RK356X:/# echo "16" > /sys/class/backlight/backlight/brightness
   ```

## Android: 15.6 inch 1920x1080 panel {#android-156-inch-1920x1080-panel}

LCKFB bought this panel and brought it up; it gives no after-sales support for it.

1. Write the 15.6 inch image: `第06章.【立创·泰山派】系统镜像` -> `【镜像】Android` -> `hdmi_edp1920X1080_20230912_update.img`.
2. Connect the panel and power the board from the 12 V external supply. The panel lights up.
3. Check the eDP state:

   ```
   rk3566_tspi:/ # cat /d/dri/0/summary
   Video Port1: ACTIVE
       Connector: eDP-1
           bus_format[100a]: RGB888_1X24
           overlay_mode[0] output_mode[f] color_space[0]
       Display mode: 1920x1080p66
           clk[150000] real_clk[150000] type[48] flag[a]
           H: 1920 2070 2075 2080
           V: 1080 1083 1084 1093
       Cluster0-win0: ACTIVE
           win_id: 4
           format: XB24 little-endian (0x34324258)[AFBC] SDR[0] color_space[0] glb_alpha[0xff]
           rotate: xmirror: 0 ymirror: 0 rotate_90: 0 rotate_270: 0
           csc: y2r[0] r2y[0] csc mode[0]
           zpos: 0
           src: pos[58, 313] rect[1164 x 654]
           dst: pos[0, 0] rect[1920 x 1080]
           buf[0]: addr: 0x0000000001001000 pitch: 5120 offset: 0
       Cluster0-win1: ACTIVE
           win_id: 5
           format: AB24 little-endian (0x34324241)[AFBC] SDR[0] color_space[0] glb_alpha[0xff]
           rotate: xmirror: 0 ymirror: 0 rotate_90: 0 rotate_270: 0
           csc: y2r[0] r2y[0] csc mode[0]
           zpos: 1
           src: pos[0, 0] rect[1920 x 1080]
           dst: pos[0, 0] rect[1920 x 1080]
           buf[0]: addr: 0x00000000007e9000 pitch: 7680 offset: 0
   ```

4. Set the backlight, or use the brightness control in Android as on a phone:

   ```
   rk3566_tspi:/ # echo "16" > /sys/class/backlight/backlight/brightness
   ```

To use another eDP panel on Android without rebuilding the SDK, see [Update panel parameters](../../other-systems/android/index.md#update-panel-parameters).
