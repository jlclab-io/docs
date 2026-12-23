---
title: TaishanPi 1M MIPI DSI
sidebar_label: MIPI DSI
description: 给 JLCLab TaishanPi 1M 接 MIPI DSI 屏，并在原厂 Buildroot 和 Android 镜像上使用。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# MIPI DSI {#mipi-dsi}

**适用于：** 原厂 Buildroot 和 Android 镜像；Armbian 见[实测结果](../../armbian/index.md#test-status) · **来源：** [LCKFB wiki：Buildroot系统使用文档](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html)，[LCKFB wiki：Android系统使用文档](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html)

<InterfaceLocator board="1m" side="rear" n={[18, 19]} label="MIPI DSI 和触摸" />

MIPI DSI 接口在 JLCLab TaishanPi 1M 背面：31 针、0.3 mm 间距、下接 FPC 座。这种 31 针定义在行业里比较通用。引脚定义见[开源硬件工程](../../hardware/open-source-hardware.md)。

接原厂屏幕：翻开 FPC 盖，排线金手指朝下，插到底，再扣下 FPC 盖。

![MIPI DSI 排线插入 TaishanPi 1M 的 DSI 座](/img/taishanpi-1m/other-systems/buildroot-3.webp)

测试的屏幕是[立创 10.1 寸 31Pin MIPI 显示触摸屏全贴合总成](https://item.szlcsc.com/43215251.html)，800x1280。背光通过向 `/sys/class/backlight/backlight/brightness` 写入 0 到 255 的值设置。

## Buildroot {#buildroot}

查看 DSI 状态：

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

设置背光：

```
root@RK356X:/ # echo "16" > /sys/class/backlight/backlight/brightness
```

## Android {#android}

1. 烧录屏幕固件：`第06章.【立创·泰山派】系统镜像\【镜像】Android\立创10.1寸31PIN MIPI屏幕总成镜像\LCKFB-TSPI-10.1inch-MIPI-TP_20241024.img`（[资料下载](../../downloads.md)）。
2. 接上屏幕后供电。供电不足时可能进不了系统，屏幕反复亮起。
3. 查看 DSI 状态：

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

4. 设置背光：

   ```
   rk3566_tspi:/ # echo "16" > /sys/class/backlight/backlight/brightness
   ```

在 Android 上不重新编译 SDK 而使用其他 MIPI 屏，见[更新屏参](../../other-systems/android/index.md#update-panel-parameters)。
