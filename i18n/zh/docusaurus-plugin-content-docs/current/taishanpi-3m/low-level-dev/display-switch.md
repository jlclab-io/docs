---
title: 开关显示输出
sidebar_label: 显示输出开关
description: 在 LCKFB Linux SDK 中修改设备树，开启或关闭 TaishanPi 3M 的 HDMI、DP 和 MIPI DSI 显示输出。
---

# 开关显示输出

**适用于：** LCKFB 厂商 SDK（Debian 12、Ubuntu 24、Buildroot）。不适用于 Armbian（修改的是厂商 SDK 内核）。来源：[LCKFB wiki：Debian12开关屏幕显示](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/debian12/display-switch.html)、[LCKFB wiki：Ubuntu24开关屏幕显示](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/ubuntu24/display-switch.html)、[LCKFB wiki：Buildroot开关屏幕显示](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/buildroot/display-switch.html)

本文介绍如何通过修改 SDK 中的文件，开启或关闭 JLCLab TaishanPi 3M 的显示输出。Debian 12、Ubuntu 24 和 Buildroot 的步骤相同，只有编译内核的页面不同。

## Video Port 通路 {#video-ports}

RK3576 有三个 Video Port 通路：`vp0`、`vp1`、`vp2`，可以任意配置。每个 Video Port 都可以接 `HDMI`、`eDP`、`DP`、`DSI-2` 中的任意一种。默认镜像中：

| 通路 | 默认接口 |
|---|---|
| vp0 | HDMI |
| vp1 | DP |
| vp2 | MIPI |

三个通路的资源相互独立，互不影响，所以可以通过修改设备树关闭某一个显示接口。三个通路的能力也不同：

| 通路 | 最高分辨率 |
|---|---|
| vp0 | 4K@120Hz |
| vp1 | 2560x1600@60Hz |
| vp2 | 1920x1080@60Hz |

## 设备树说明 {#device-tree}

TaishanPi 3M 的主设备树文件是：

- `kernel-6.1/arch/arm64/boot/dts/rockchip/tspi-3m-rk3576.dts`

该文件包含了很多 `.dtsi` 文件，每个 `.dtsi` 是一个接口预先定义好的硬件配置，便于单独开关每个功能。

## HDMI {#hdmi}

打开 `kernel-6.1/arch/arm64/boot/dts/rockchip/tspi-3m-rk3576.dts`，找到：

```c
#include "tspi-3m-rk3576-hdmi.dtsi"
```

注释掉即可关闭 HDMI 显示：

```c
// #include "tspi-3m-rk3576-hdmi.dtsi"
```

需要重新启用时取消注释即可。测试见 [HDMI](../getting-started/interfaces/hdmi.md)。

## DP {#dp}

打开 `kernel-6.1/arch/arm64/boot/dts/rockchip/tspi-3m-rk3576.dts`，找到：

```c
#include "tspi-3m-rk3576-dp.dtsi"
```

将其注释掉：

```c
// #include "tspi-3m-rk3576-dp.dtsi"
```

需要重新启用 DP 时取消注释即可。测试见 [DisplayPort](../getting-started/interfaces/displayport.md)。

## MIPI DSI {#mipi-dsi}

`kernel-6.1/arch/arm64/boot/dts/rockchip/tspi-3m-rk3576.dts` 中预置了两款 MIPI 屏幕的配置（见[配件](../accessories.md)）：

- `tspi-3m-rk3576-dsi-c41409463.dtsi` 适配立创商城编号 `C41409463` 的 MIPI 触摸屏。
- `tspi-3m-rk3576-dsi-c42388916.dtsi` 适配立创商城编号 `C42388916` 的 MIPI 触摸屏。

找到这两行：

```c
// #include "tspi-3m-rk3576-dsi-c41409463.dtsi"
```

```c
// #include "tspi-3m-rk3576-dsi-c42388916.dtsi"
```

取消其中一行的注释即可启用对应的屏幕，例如启用 `C41409463`：

```c
#include "tspi-3m-rk3576-dsi-c41409463.dtsi"
```

需要关闭 MIPI 显示时重新注释掉即可。测试见 [MIPI DSI](../getting-started/interfaces/mipi-dsi.md)。

## 编译内核与烧录 {#build-and-flash-the-kernel}

修改设备树后需要重新编译内核，并单独烧录内核镜像：

- Debian 12：[编译内核](./debian12-sdk.md#build-the-kernel)
- Ubuntu 24：[编译内核](./ubuntu24-sdk.md#build-the-kernel)
- Buildroot：[编译内核](./buildroot-sdk.md#build-the-kernel)

## 测试验证 {#test}

- HDMI：[HDMI](../getting-started/interfaces/hdmi.md)
- DP：[DisplayPort](../getting-started/interfaces/displayport.md)
- MIPI：[MIPI DSI](../getting-started/interfaces/mipi-dsi.md)
