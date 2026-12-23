---
title: TaishanPi 1M eDP
sidebar_label: eDP
description: 给 JLCLab TaishanPi 1M 接 eDP 屏，并在原厂 Buildroot 和 Android 镜像上使用。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# eDP {#edp}

**适用于：** 原厂 Buildroot 和 Android 镜像；Armbian 见[实测结果](../../armbian/index.md#test-status) · **来源：** [LCKFB wiki：Buildroot系统使用文档](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html)，[LCKFB wiki：Android系统使用文档](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html)

<InterfaceLocator board="1m" side="front" n={1} label="eDP" />

eDP 接口在 JLCLab TaishanPi 1M 顶部：30 针、0.5 mm 间距、下接 FPC 座。这种 30 针定义在行业里比较通用，调好屏参后可以接其他同定义的 eDP 屏。引脚定义见[开源硬件工程](../../hardware/open-source-hardware.md)。

:::warning
26 到 29 脚是背光电源，接到 VCC12V_DCIN，所以点 eDP 屏需要 12 V [外接电源](./power.md#external-power)。原厂 eDP 屏背光支持 7 V 到 21 V，板上转 5 V 电路支持 5 V 到 18 V，所以 LCKFB 用 12 V。使用其他屏幕时按屏幕原厂供电要求调整，否则可能烧屏。
:::

接原厂屏幕（其他屏幕自行确认线序）：翻开 FPC 盖，排线金手指朝下（下接座），插到底，再扣下 FPC 盖。

![eDP 排线插入 TaishanPi 1M 的 eDP 座](/img/taishanpi-1m/other-systems/buildroot-2.webp)

背光通过向 `/sys/class/backlight/backlight/brightness` 写入 0 到 255 的值设置。

## Buildroot：11.6 寸 1366x768 屏 {#buildroot-116-inch-1366x768-panel}

此屏幕是 LCKFB 买来调通的，LCKFB 不提供售后。

1. 烧录 11.6 寸屏幕固件：`第06章.【立创·泰山派】系统镜像` -> `【镜像】Buildroot` -> `edp1366X768_20230912_update.img`（[资料下载](../../downloads.md)）。
2. 接上屏幕，用 12 V 外接电源供电，屏幕即可点亮。
3. 查看 eDP 状态：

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

4. 设置背光：

   ```
   root@RK356X:/# echo "16" > /sys/class/backlight/backlight/brightness
   ```

## Android：15.6 寸 1920x1080 屏 {#android-156-inch-1920x1080-panel}

此屏幕是 LCKFB 买来调通的，LCKFB 不提供售后。

1. 烧录 15.6 寸屏幕固件：`第06章.【立创·泰山派】系统镜像` -> `【镜像】Android` -> `hdmi_edp1920X1080_20230912_update.img`。
2. 接上屏幕，用 12 V 外接电源供电，屏幕即可点亮。
3. 查看 eDP 状态：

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

4. 设置背光，也可以像手机一样在 Android 中调节亮度：

   ```
   rk3566_tspi:/ # echo "16" > /sys/class/backlight/backlight/brightness
   ```

在 Android 上不重新编译 SDK 而使用其他 eDP 屏，见[更新屏参](../../other-systems/android/index.md#update-panel-parameters)。
