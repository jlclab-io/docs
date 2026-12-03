---
title: MIPI DSI 屏幕
sidebar_label: MIPI DSI 屏幕
description: 在 LCKFB 厂商镜像下为 TaishanPi 3M 连接并启用两款支持的 MIPI DSI 触摸屏。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# MIPI DSI 屏幕

**适用于：** LCKFB Debian 12、Ubuntu 24、Buildroot、Android 14 镜像；Armbian 见其[实测结果](../../armbian/index.md#what-works) · **来源：**[LCKFB wiki：Android14 系统 MIPI 屏幕显示](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/android14-usage/mipi-display.html)、[LCKFB wiki：Ubuntu24 系统 MIPI 屏幕显示](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/ubuntu24-usage/mipi-display.html)、[LCKFB wiki：Debian12 系统 MIPI 屏幕显示](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/debian12-usage/mipi-display.html)、[LCKFB wiki：Buildroot 系统 MIPI 屏幕显示](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/buildroot-usage/mipi-display.html)

<InterfaceLocator board="3m" side="rear" n={[20, 22]} label="MIPI DSI 和触摸屏接口" />

JLCLab TaishanPi 3M 的 LCKFB 厂商镜像支持立创商城的两款 MIPI 触摸屏：

- `C41409463`：[10.1 寸 MIPI DSI 触摸屏](../../accessories.md#101-inch-mipi-dsi-touch-screen-800-x-1280)
- `C42388916`：[3.1 寸 MIPI 屏幕扩展板](../../accessories.md#31-inch-mipi-screen-board-480-x-800)

不同系统选择屏幕的方式不同：Android 14 每款屏幕对应一个镜像；Debian 12、Ubuntu 24 和 Buildroot 的每个镜像都支持两款屏幕，用设备树插件选择屏幕。

## 连接屏幕和触摸排线 {#connect-the-screen-and-touch-panel}

<img className="board-photo" style={{maxWidth: '320px', margin: '0 0 1rem'}} src={require('@site/static/img/accessories/screen-10-1in-c41409463.webp').default} alt="10.1 英寸 MIPI DSI 触摸屏 C41409463" />

两个接口都在开发板背面：将屏幕排线接到 MIPI 接口（`MIPI-DSI`），将触摸屏排线接到触摸接口（`TP`）。

## Android 14 {#android-14}

在网盘（见[下载](../../downloads.md)）的 `系统镜像/Android14/` 目录中下载与屏幕对应的镜像：

| 屏幕 | 镜像 |
|---|---|
| `C41409463` | `android14_hdmi_dp_dsiC41409463_ap6256_msata_update.img` |
| `C42388916` | `android14_hdmi_dp_dsiC42388916_ap6256_msata_update.img` |

这两个镜像支持 HDMI（最高 4K）、DP 和 MIPI 三屏显示输出，集成 AP6256 Wi-Fi 和蓝牙，并支持 mSATA 固态硬盘扩展。

:::note
MIPI 屏幕参数限制了分辨率，HDMI 和 DP 的分辨率会被限制在 MIPI 屏幕的分辨率范围内，HDMI 和 DP 显示器上的画面会有黑边。
:::

按[成品镜像烧录](../install-system.md#full-image)烧录镜像，连接屏幕后给开发板上电。系统启动后，MIPI 屏幕上出现系统画面。

## Debian 12、Ubuntu 24 和 Buildroot {#debian-12-ubuntu-24-and-buildroot}

每个镜像都通过设备树插件支持两款屏幕。在网盘（见[下载](../../downloads.md)）的 `系统镜像/` 目录下对应系统的文件夹（`系统镜像/Debian12/`、`系统镜像/Ubuntu24/` 或 `系统镜像/Buildroot/`）中任选一个镜像下载。

1. 按上文连接屏幕和触摸排线。
2. 按[成品镜像烧录](../install-system.md#full-image)烧录镜像。
3. 用 `ovtree` 工具启用与屏幕对应的插件（`C41409463` 或 `C42388916`），方法见 [ovtree 设备树插件管理工具](../../low-level-dev/ovtree.md)。
