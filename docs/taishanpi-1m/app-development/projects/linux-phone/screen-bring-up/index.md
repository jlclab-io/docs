---
title: Screen selection and bring-up
sidebar_label: Screens
description: Display timing basics, the display interfaces of the TaishanPi 1M, and turning HDMI output on or off in the device tree.
---

# Screen selection and bring-up

Applies to: the LCKFB Linux SDK (kernel device tree). From the LCKFB wiki: [Screen selection and debugging](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging.html).

The JLCLab TaishanPi 1M has three display interfaces: HDMI, eDP and MIPI DSI. This part of the Linux phone project explains the panel timing parameters and how to bring up each kind of screen. The display drivers are already in the SDK; bringing up a panel means entering the panel's parameters (and, for MIPI, its init sequence) in the device tree.

The wiki material is split into four pages:

- This page: timing basics, interface limits, HDMI.
- [eDP panels](./edp.md): choosing a panel, cabling, the eDP device tree and timings.
- [MIPI DSI panels](./mipi.md): choosing a panel, backlight current, the DSI device tree and the init sequence format.
- [MIPI example: 10.1 inch 800x1280 panel](./mipi-panel-example.md): a worked example with the full init sequence.

Video lessons (Bilibili, Chinese):

- [Lesson 4: HDMI and eDP screen drivers](https://www.bilibili.com/video/BV15K421x7sL/)
- [Lesson 5: MIPI screen drivers](https://www.bilibili.com/video/BV1bH4y15753/)

## Terms

### Pixels and resolution

A pixel is the smallest unit of an image, with its own position and colour. Resolution is the number of pixels horizontally and vertically, for example 1920x1080. An 8x8 LED dot matrix is the simplest example: each dot is a pixel and the resolution is 8x8.

### Progressive scanning

A screen does not draw a frame at once. It lights pixels one by one along the first line (as many as the horizontal resolution), then jumps to the start of the next line, and repeats for as many lines as the vertical resolution. Persistence of vision makes this look like a single image.

### Timing parameters

The panel drivers are written already; what changes from panel to panel are these parameters:

- Active area: the visible resolution, for example 1366x768.
- `VSYNC` (vertical sync): a new frame starts when it toggles.
- `Vertical Total`: the sum of all the vertical parameters below plus the active height.
- `vsync-len` (VSYNC width): width of the sync pulse, set by the panel chip's datasheet.
- `vfront-porch` (VFP): time from the end of a frame to the VSYNC pulse.
- `vback-porch` (VBP): time from the VSYNC pulse to the first line of image data.
- `HSYNC` (horizontal sync): the next line starts when it toggles.
- `Horizontal Total`: the sum of all the horizontal parameters below plus the active width.
- `hsync-len` (HSYNC width): width of the line sync pulse.
- `hfront-porch` (HFP): time from the end of a line to the HSYNC pulse.
- `hback-porch` (HBP): time from the HSYNC pulse to the next line of data.
- `hsync-active` and `vsync-active`: whether HSYNC and VSYNC are active high or active low.

VSYNC and HSYNC tell the panel when to start a new line and a new frame. The porches exist because the panel needs time to react after each sync pulse. Every panel controller needs different values, which is why they have to be tuned.

With wrong values the worst case is a lit backlight with no image; milder cases are tearing or flicker.

Refresh rate:

```
刷新率 = 时钟 / ((总宽度Horizontal Total) * (总高度Vertical Total))

刷新率 = 时钟 / ((有效宽度+HSYNC宽+HBP+HFP) * (有效高度+VSYNC宽+VBP+VFP))

刷新率 = 72300000 / ((1366+32+160+48) * (768+6+32+3))
```

That is: refresh rate = pixel clock / (Horizontal Total x Vertical Total), where each total is the active size plus sync width plus back porch plus front porch.

## Display interfaces of the TaishanPi 1M

The board supports HDMI (up to 4K), MIPI (up to 1080p) and eDP (up to 2K; a community member measured 2K at 45 Hz over the board's 2 lanes). Two displays can run at the same time.

The limits come from the RK3566 datasheet, `Rockchip_RK3566_Datasheet_V1.2-20220601.pdf`. Get it from the [download center](../../../../downloads.md): in the Baidu drive, `第04章.【立创·泰山派】参考资料` -> `【瑞芯微】官方资料` -> `Linux` -> `RK356X` -> `Datasheet` -> `Rockchip_RK3566_Datasheet_V1.2-20220601.pdf`.

- The RK3566 has two video outputs, `Video output 0` and `Video output 1`, with different maximum resolutions (see the datasheet).
- Of the three connectors, two can display at the same time. Both come from the same source, so for dual display the two screens must have the same orientation.
- The RK3566 has one VOP split into two ports, VP0 and VP1; treat each VP as a VOP. Only VP0 supports 4K and HDR, so HDMI is bound to VP0 by default.

## HDMI

HDMI is hot-pluggable and needs no panel parameters: plug it in and it works.

- Supported modes (from the datasheet): 1920x1080 at 120 Hz, 4096x2304 at 60 Hz.
- The board uses a Micro HDMI connector. For a standard HDMI cable use a Micro HDMI to HDMI adapter, or use a Micro HDMI cable.

![Top of the TaishanPi 1M with the Micro HDMI connector highlighted](/img/taishanpi-1m/projects/linux-phone/screen-bring-up-1.webp)

![Micro HDMI to HDMI adapters](/img/taishanpi-1m/projects/linux-phone/screen-bring-up-2.webp)

### Turn HDMI off or on

HDMI is switched in the user device tree `tspi-rk3566-user-v10-linux.dts` by commenting out or restoring the include of `tspi-rk3566-hdmi-v10.dtsi`.

Turn HDMI off:

```
diff --git a/arch/arm64/boot/dts/rockchip/tspi-rk3566-user-v10-linux.dts b/arch/arm64/boot/dts/rockchip/tspi-rk3566-user-v10-linux.dts
index 02d183d4dc69..a94dab56a544 100755
--- a/arch/arm64/boot/dts/rockchip/tspi-rk3566-user-v10-linux.dts
+++ b/arch/arm64/boot/dts/rockchip/tspi-rk3566-user-v10-linux.dts
@@ -36,7 +36,7 @@
 // #include "tspi-rk3566-dsi-v10.dtsi"

 //【开/关】HDMI 显示屏幕配置，里面内容几乎可以不用动，如果不需要hdmi显示直接注释掉即可
-#include "tspi-rk3566-hdmi-v10.dtsi"
+// #include "tspi-rk3566-hdmi-v10.dtsi"

 //【开/关】摄像头 目前视频的是ov5695
 #include "tspi-rk3566-csi-v10.dtsi"
```

Turn HDMI on:

```
diff --git a/arch/arm64/boot/dts/rockchip/tspi-rk3566-user-v10-linux.dts b/arch/arm64/boot/dts/rockchip/tspi-rk3566-user-v10-linux.dts
index 02d183d4dc69..a94dab56a544 100755
--- a/arch/arm64/boot/dts/rockchip/tspi-rk3566-user-v10-linux.dts
+++ b/arch/arm64/boot/dts/rockchip/tspi-rk3566-user-v10-linux.dts
@@ -36,7 +36,7 @@
 // #include "tspi-rk3566-dsi-v10.dtsi"

 //【开/关】HDMI 显示屏幕配置，里面内容几乎可以不用动，如果不需要hdmi显示直接注释掉即可
-//#include "tspi-rk3566-hdmi-v10.dtsi"
+#include "tspi-rk3566-hdmi-v10.dtsi"

 //【开/关】摄像头 目前视频的是ov5659
 #include "tspi-rk3566-csi-v10.dtsi"
```

The Chinese comment says: HDMI display config, the contents hardly need changing; comment the line out if HDMI is not needed.
