---
title: MIPI DSI on the TaishanPi 1M
sidebar_label: MIPI DSI
description: Connect a MIPI DSI panel to the JLCLab TaishanPi 1M and use it on the vendor Buildroot and Android images.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# MIPI DSI {#mipi-dsi}

**Applies to:** vendor Buildroot and Android images; for Armbian see its [test results](../../armbian/index.md#test-status) · **Source:** [LCKFB wiki: Buildroot system user manual](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html), [LCKFB wiki: Android system user manual](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html)

<InterfaceLocator board="1m" side="rear" n={[18, 19]} label="MIPI DSI and touch" />

The MIPI DSI connector is on the back of the JLCLab TaishanPi 1M: a 31-pin, 0.3 mm pitch, bottom-contact FPC connector. The 31-pin layout is common in the industry. See the [open-source hardware project](../../hardware/open-source-hardware.md) for the pin definition.

To connect the LCKFB panel: open the FPC latch, insert the cable with the gold contacts facing down until it stops, then close the latch.

![MIPI DSI FPC cable inserted in the TaishanPi 1M DSI connector](/img/taishanpi-1m/other-systems/buildroot-3.webp)

The tested panel is the [LCKFB 10.1 inch 31-pin MIPI display and touch assembly](https://item.szlcsc.com/43215251.html), 800x1280. Set the backlight with a value from 0 to 255 by writing to `/sys/class/backlight/backlight/brightness`.

## Buildroot {#buildroot}

Check the DSI state:

```
root@RK356X:/# cat /sys/kernel/debug/dri/0/summary
Video Port1: ACTIVE
    Connector: DSI-1
        bus_format[100a]: RGB888_1X24
        overlay_mode[0] output_mode[0] color_space[0]
    Display mode: 800x1280p59
        clk[66000] real_clk[66000] type[48] flag[a]
        H: 800 818 830 848
        V: 1280 1304 1308 1320
    Cluster0-win0: ACTIVE
        win_id: 4
        format: AB24 little-endian (0x34324241)[AFBC] SDR[0] color_space[0] glb_alpha[0xff]
        rotate: xmirror: 0 ymirror: 0 rotate_90: 0 rotate_270: 0
        csc: y2r[0] r2y[0] csc mode[0]
        zpos: 0
        src: pos[0, 0] rect[800 x 1280]
        dst: pos[0, 0] rect[800 x 1280]
        buf[0]: addr: 0x00000000003e8000 pitch: 3200 offset: 0
```

Set the backlight:

```
root@RK356X:/ # echo "16" > /sys/class/backlight/backlight/brightness
```

## Android {#android}

1. Write the panel image: `第06章.【立创·泰山派】系统镜像\【镜像】Android\立创10.1寸31PIN MIPI屏幕总成镜像\LCKFB-TSPI-10.1inch-MIPI-TP_20241024.img` ([Downloads](../../downloads.md)).
2. Connect the panel and power the board. If the supply is too weak the board may not boot and the screen keeps lighting up in a loop.
3. Check the DSI state:

   ```
   rk3566_tspi:/ # cat /d/dri/0/summary
   Video Port1: ACTIVE
       Connector: DSI-1
           bus_format[100a]: RGB888_1X24
           overlay_mode[0] output_mode[0] color_space[0]
       Display mode: 800x1280p59
           clk[66000] real_clk[66000] type[48] flag[a]
           H: 800 818 830 848
           V: 1280 1304 1308 1320
       Cluster0-win0: ACTIVE
           win_id: 4
           format: AB24 little-endian (0x34324241)[AFBC] SDR[0] color_space[0] glb_alpha[0xff]
           rotate: xmirror: 0 ymirror: 0 rotate_90: 0 rotate_270: 0
           csc: y2r[0] r2y[0] csc mode[0]
           zpos: 0
           src: pos[0, 0] rect[800 x 1280]
           dst: pos[0, 0] rect[800 x 1280]
           buf[0]: addr: 0x00000000003e8000 pitch: 3200 offset: 0
   ```

4. Set the backlight:

   ```
   rk3566_tspi:/ # echo "16" > /sys/class/backlight/backlight/brightness
   ```

To use another MIPI panel on Android without rebuilding the SDK, see [Update panel parameters](../../other-systems/android/index.md#update-panel-parameters).
