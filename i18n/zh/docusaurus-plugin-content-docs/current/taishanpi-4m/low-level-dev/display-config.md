---
title: TaishanPi 4M 的显示配置
sidebar_label: 显示配置
description: 在 LCKFB SDK 的设备树里开关 JLCLab TaishanPi 4M 的 HDMI、DP、MIPI DSI 和 eDP 输出，分配显示通道。
---

# 显示配置 {#display-configuration}

**适用于：** LCKFB Android 14 和 Linux SDK。**来源：** LCKFB wiki 屏幕配置页面：
[Android 14](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/android14/display-switch.html)、[Buildroot](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/buildroot/display-switch.html)、[Debian](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/debian/display-switch.html)。

JLCLab TaishanPi 4M 的各个显示输出在 SDK 的设备树里开关。改完后重新编译内核（[Android](./android-sdk.md#build-only-the-kernel)、[Linux](./linux-sdk.md#build-only-the-kernel)），烧录 `boot.img`。

## 显示通道 {#display-paths}

RK3588 有四个 Video Port（显示通道）：`vp0` 到 `vp3`。每条通道都可以接 HDMI、eDP、DP 或 MIPI DSI 中的任意一种，但同一时间只能给一个输出用。某个输出需要的通道被占用时，这个输出就没有画面。LCKFB 镜像的默认分配：

| 通道 | 默认接口 |
|---|---|
| vp0 | HDMI TX0 |
| vp1 | HDMI TX1 |
| vp2 | DP |

`vp0` 最高支持 7680 x 4320 @60Hz，且需要占用 `vp1`。`vp3` 最高支持 2048 x 1080 @60Hz。

| 输出 | 可用的通道 |
|---|---|
| HDMI TX0、HDMI TX1 | vp0、vp1、vp2 |
| DP | vp0、vp1、vp2 |
| MIPI DSI0、DSI1 | vp2、vp3 |
| eDP | 只有 vp2 |

## 设备树文件 {#device-tree-files}

主设备树是 `kernel-6.1\arch\arm64\boot\dts\rockchip\tspi-4m.dts`。它为每个接口 include 一个单独的 `.dtsi` 文件，所以在 `tspi-4m.dts` 里注释掉或恢复对应的 `#include` 就能开关输出。

## HDMI {#hdmi}

```c
#include "tspi-4m-hdmi-tx0.dtsi"
#include "tspi-4m-hdmi-tx1.dtsi"
```

注释掉这两行就关闭 HDMI。每个输出用哪条通道在 `tspi-4m-hdmi-tx0.dtsi` 和 `tspi-4m-hdmi-tx1.dtsi` 里设置。

### HDMI 8K 输出 {#8k-over-hdmi}

8K 需要 `vp0` 和 `vp1` 两条通道一起给一个输出用。LCKFB 的 SDK 里默认 HDMI TX0 输出 8K@60fps，HDMI TX1 输出 8K@30fps。在 HDMI 的 `.dtsi` 文件里把普通的 define 换成 8K 的：

```c
// #define TSPI_HDMI_TX0
#define TSPI_HDMI_TX0_8K
```

## DP {#dp}

```c
#include "tspi-4m-DP0.dtsi"
```

注释掉这一行就关闭 DP。DP 口和 ADB 复用，同时只能用一个功能。

### DP 8K 输出 {#8k-over-dp}

DP 输出 8K 同样需要 `vp0` 和 `vp1`，最高 8K@30fps。在 DP 的 `.dtsi` 文件里：

```c
// #define TSPI_DP_TX0
#define TSPI_DP_TX0_8K
```

## MIPI DSI {#mipi-dsi}

`tspi-4m.dts` 里两个 DSI 输出默认是注释掉的，恢复这两行即可打开：

```c
#include "tspi-4m-mipi-dsi0.dtsi"
#include "tspi-4m-mipi-dsi1.dtsi"
```

默认参数对应 10.1 寸屏（[C41409463](https://www.lcsc.com/product-detail/C41409463.html)）。换 3.1 寸屏（[C42388916](https://www.lcsc.com/product-detail/C42388916.html)）时，在 `tspi-4m-mipi-dsi0.dtsi` 和 `tspi-4m-mipi-dsi1.dtsi` 里修改 define：

```c
//#define TSPI_MIPI_TX0_10P1_800X1280
#define TSPI_MIPI_TX0_3P1_480X800
```

3.1 寸屏附带的排线长度不够，需要自备。

## eDP {#edp}

`tspi-4m.dts` 里 eDP 默认是注释掉的，恢复这一行即可打开：

```c
#include "tspi-4m-EDP1.dtsi"
```

eDP 由 DP1 转出，只能用 `vp2`。LCKFB 调试用的 eDP 屏是在淘宝买的，和 TaishanPi 1M 同款（[eDP](../getting-started/interfaces/edp.md)）。
