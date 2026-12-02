---
title: 屏幕选型与调试
sidebar_label: 屏幕
description: 屏幕时序参数基础、TaishanPi 1M 的显示接口，以及在设备树中开关 HDMI 输出。
---

# 屏幕选型与调试 {#screen-selection-and-bring-up}

适用于：LCKFB Linux SDK（内核设备树）。来源：LCKFB wiki [屏幕选型与调试](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging.html)。

JLCLab TaishanPi 1M 有三种显示接口：HDMI、eDP 和 MIPI DSI。本部分是 Linux 小手机项目的屏幕章节，讲解屏幕时序参数，以及如何点亮各类屏幕。显示驱动在 SDK 中已经写好，点屏就是在设备树中填入屏幕参数（MIPI 屏还要填初始化序列）。

wiki 内容分为四页：

- 本页：时序基础、接口能力、HDMI。
- [eDP 屏](./edp.md)：选屏、排线、eDP 设备树与屏参。
- [MIPI DSI 屏](./mipi.md)：选屏、背光电流、DSI 设备树与初始化序列格式。
- [MIPI 实例：10.1 寸 800x1280 屏](./mipi-panel-example.md)：带完整初始化序列的实例。

视频教程（Bilibili）：

- [第四课：HDMI、eDP 屏幕驱动](https://www.bilibili.com/video/BV15K421x7sL/)
- [第五课：MIPI 屏幕驱动](https://www.bilibili.com/video/BV1bH4y15753/)

## 术语 {#terms}

### 像素和分辨率 {#pixels-and-resolution}

像素是图像显示的最小单元，有自己的位置和颜色。分辨率是水平和垂直方向的像素数量，例如 1920x1080。8x8 的 LED 点阵就是最简单的例子：每个点是一个像素，分辨率是 8x8。

### 逐行扫描 {#progressive-scanning}

屏幕不是一次显示整幅画面，而是从第一行开始逐个点亮像素（数量等于水平分辨率），点完一行后跳到下一行行首，重复垂直分辨率那么多行。由于视觉暂留，看起来像一次显示了整幅画面。

### 屏幕参数 {#timing-parameters}

驱动已经写好，不同屏幕需要改的是这些参数：

- 有效显示区域：即分辨率，例如 1366x768。
- `VSYNC`（垂直同步信号）：跳变时开始显示新的一帧。
- `Vertical Total`（垂直总宽度）：有效高度加下面所有垂直参数之和。
- `vsync-len`（VSYNC 宽）：同步脉冲宽度，由屏幕芯片手册决定。
- `vfront-porch`（VFP，垂直前肩）：一帧显示完成后到 VSYNC 信号的时间。
- `vback-porch`（VBP，垂直后肩）：VSYNC 信号后到图像数据的时间。
- `HSYNC`（水平同步信号）：跳变时开始扫描下一行。
- `Horizontal Total`（水平总宽度）：有效宽度加下面所有水平参数之和。
- `hsync-len`（HSYNC 宽）：行同步脉冲宽度。
- `hfront-porch`（HFP，水平前肩）：一行显示完成后到 HSYNC 信号的时间。
- `hback-porch`（HBP，水平后肩）：HSYNC 信号后到下一行数据的时间。
- `hsync-active` 和 `vsync-active`：HSYNC、VSYNC 是高电平有效还是低电平有效。

VSYNC 和 HSYNC 控制屏幕何时换行、何时完成一帧。各个肩期存在是因为屏幕收到同步信号后需要反应时间。每种屏幕的控制芯片不同，参数自然不同，所以需要调试。

参数不对时，最严重是只亮背光没有图像，轻一点是撕裂、闪屏。

刷新率计算：

```
刷新率 = 时钟 / ((总宽度Horizontal Total) * (总高度Vertical Total))

刷新率 = 时钟 / ((有效宽度+HSYNC宽+HBP+HFP) * (有效高度+VSYNC宽+VBP+VFP))

刷新率 = 72300000 / ((1366+32+160+48) * (768+6+32+3))
```

## TaishanPi 1M 的显示接口 {#display-interfaces-of-the-taishanpi-1m}

板子支持 HDMI（最高 4K）、MIPI（最高 1080p）和 eDP（最高 2K；有群友在板子的 2 lane 上实测 2K 45 Hz），支持双屏同显。

参数来自 RK3566 数据手册 `Rockchip_RK3566_Datasheet_V1.2-20220601.pdf`，在[下载中心](../../../../downloads.md)的百度网盘中：`第04章.【立创·泰山派】参考资料` -> `【瑞芯微】官方资料` -> `Linux` -> `RK356X` -> `Datasheet` -> `Rockchip_RK3566_Datasheet_V1.2-20220601.pdf`。

- RK3566 有两个输出通道 `Video output 0` 和 `Video output 1`，各自的最大分辨率见数据手册。
- 三个接口中可以有两个同时显示，但它们同源，双屏同显时两块屏的方向要一致。
- RK3566 只有一个 VOP，分出 VP0、VP1 两个 PORT，可以把 VP 理解为一个 VOP。只有 VP0 支持 4K 和 HDR 等，所以 HDMI 默认绑定 VP0。

## HDMI {#hdmi}

HDMI 支持热插拔，基本不需要调屏参，即插即用。

- 支持的模式（来自数据手册）：1920x1080 120 Hz，4096x2304 60 Hz。
- 板子使用 Micro HDMI 接口。标准 HDMI 线需要 Micro HDMI 转 HDMI 转接头，或者换一根 Micro HDMI 线。

![TaishanPi 1M 正面，标出 Micro HDMI 接口](/img/taishanpi-1m/projects/linux-phone/screen-bring-up-1.webp)

![Micro HDMI 转 HDMI 转接头](/img/taishanpi-1m/projects/linux-phone/screen-bring-up-2.webp)

### 关闭或打开 HDMI {#turn-hdmi-off-or-on}

在用户设备树 `tspi-rk3566-user-v10-linux.dts` 中注释或恢复 `tspi-rk3566-hdmi-v10.dtsi` 的 include。

关闭 HDMI 显示：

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

打开 HDMI 显示：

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
