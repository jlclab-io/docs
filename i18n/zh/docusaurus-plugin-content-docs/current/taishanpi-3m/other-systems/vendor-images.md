---
title: LCKFB 厂商镜像
sidebar_label: LCKFB 厂商镜像
description: LCKFB 为 TaishanPi 3M 发布的四个厂商系统（Android 14、Ubuntu 24、Debian 12、Buildroot）：镜像、登录信息和各接口使用指南。
---

# LCKFB 厂商镜像

**适用于：** LCKFB Android 14、Ubuntu 24、Debian 12、Buildroot 镜像 · **来源：**[LCKFB wiki：系统使用](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/)、[LCKFB wiki：Android14 使用](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/android14-usage/)、[LCKFB wiki：Ubuntu24 使用](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/ubuntu24-usage/)、[LCKFB wiki：Debian12 使用](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/debian12-usage/)、[LCKFB wiki：Buildroot 使用](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/buildroot-usage/)

LCKFB 为 JLCLab TaishanPi 3M 发布了四个系统。开发板出厂预装 **Android 14**。其他系统需要烧录对应镜像（见[安装系统](../getting-started/install-system.md#full-image)）。上电前请先阅读[供电](../getting-started/power-supply.md)。

## 四个系统 {#the-four-systems}

| 系统 | 简介 | LCKFB 推荐场景 |
|---|---|---|
| Android 14 | 出厂系统，安卓应用生态 | 图形界面、多媒体、人机交互、触屏 |
| Ubuntu 24（24.04） | Ubuntu LTS 版本，带桌面 | 开发和日常桌面使用、新手入门 |
| Debian 12 | 稳定的 Linux 发行版，软件生态丰富 | 新手入门、服务器和长期运行 |
| Buildroot | 精简的嵌入式 Linux，启动快 | 资源受限、对成本敏感的嵌入式产品 |

## 镜像 {#images}

镜像在网盘中（见[下载](../downloads.md)），`系统镜像/` 目录下每个系统一个文件夹。各接口指南使用以下镜像，并按文件名中的关键字选择（`ap6256` 板载 Wi-Fi 和蓝牙，`msata` mSATA 固态硬盘，`ec20` EC20 4G 模块，`RTL8852BE` PCIe Wi-Fi 网卡）：

| 系统 | 目录 | 指南中使用的镜像 |
|---|---|---|
| Android 14 | `系统镜像/Android14/` | `android14_hdmi_dp_ap6256_msata_update.img`、`android14_hdmi_dp_ap6256_ec20_update.img` |
| Ubuntu 24 | `系统镜像/Ubuntu24/` | `TaishanPi-3M-RK3576_Ubuntu24-Xubuntu_AP6256-mSATA.img`、`TaishanPi-3M-RK3576_Ubuntu24-Xubuntu_AP6256-EC20.img`、`TaishanPi-3M-RK3576_Ubuntu24-Xubuntu_RTL8852BE.img` |
| Debian 12 | `系统镜像/Debian12/` | `TaishanPi-3M-RK3576_Debian12-Xfce_AP6256-mSATA.img`、`TaishanPi-3M-RK3576_Debian12-Xfce_AP6256-EC20.img`、`TaishanPi-3M-RK3576_Debian12-Xfce_RTL8852BE.img` |
| Buildroot | `系统镜像/Buildroot/` | `TaishanPi-3M-RK3576_Buildroot_AP6256-mSATA.img`、`TaishanPi-3M-RK3576_Buildroot_AP6256-EC20.img`、`TaishanPi-3M-RK3576_Buildroot_RTL8852BE.img` |

## 用户和密码 {#users-and-passwords}

wiki 指南中给出的信息：

- Ubuntu 24：用户 `lckfb`，密码 `lckfb`。
- Debian 12：用户 `linaro`，密码 `linaro`；或用户 `lckfb`，密码 `lckfb`。
- Buildroot：shell 以 `root` 身份运行。

## 接口使用指南 {#interface-guides}

先完成[调试串口](../getting-started/interfaces/debug-serial.md)和 [ADB](../getting-started/interfaces/adb.md) 连接。每篇指南覆盖 wiki 涉及的系统，步骤不同的地方按系统分节：

| 接口 | Android 14 | Ubuntu 24 | Debian 12 | Buildroot |
|---|---|---|---|---|
| [HDMI](../getting-started/interfaces/hdmi.md) | 有 | 有 | 有 | 有 |
| [DisplayPort](../getting-started/interfaces/displayport.md) | 有 | 有 | 有 | 有 |
| [MIPI DSI 屏幕](../getting-started/interfaces/mipi-dsi.md) | 有 | 有 | 有 | 有 |
| [MIPI 摄像头](../getting-started/interfaces/mipi-csi-camera.md) | 有 | 有 | 有 | 有 |
| [音频](../getting-started/interfaces/audio.md) | 有 | 有 | 有 | 有 |
| [以太网](../getting-started/interfaces/ethernet.md) | 有 | 有 | 有 | 有 |
| [Wi-Fi 和蓝牙（AP6256）](../getting-started/interfaces/wifi-bluetooth.md) | 有 | 有 | 有 | 有 |
| [4G（EC20）](../getting-started/interfaces/4g-ec20.md) | 有 | 有 | 有 | 有 |
| [PCIe Wi-Fi](../getting-started/interfaces/pcie-wifi.md) | 无指南 | 有 | 有 | 有 |
| [USB HOST](../getting-started/interfaces/usb-host.md) | 有 | 有 | 有 | 有 |
| [mSATA 固态硬盘](../getting-started/interfaces/msata.md) | 有 | 有 | 有 | 有 |
| [TF 卡](../getting-started/interfaces/microsd-card.md) | 有 | 有 | 有 | 有 |

这里的“有”表示 wiki 有该系统的指南，不代表测试结果。
