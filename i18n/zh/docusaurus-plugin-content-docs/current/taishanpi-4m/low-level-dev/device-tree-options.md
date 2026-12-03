---
title: TaishanPi 4M 的设备树选项
sidebar_label: 设备树选项
description: 在 JLCLab TaishanPi 4M 的 LCKFB SDK 里选择 MINI PCIe 插槽跑 4G 还是 mSATA，以及音频控制还是 CAN。
---

# 设备树选项 {#device-tree-options}

**适用于：** LCKFB Android 14 和 Linux SDK，不适用于 Armbian · **来源：** [LCKFB wiki：Android 14 MINI-PCIe EC20 使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/android14/PCie.html)、[LCKFB wiki：Buildroot MINI-PCIe EC20 使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/buildroot/PCie.html)、[LCKFB wiki：Debian 12 MINI-PCIe EC20 使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/debian/PCie.html)、[LCKFB wiki：Buildroot MINI-PCIe mSATA 使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/buildroot/PCie-mSATA.html)、[LCKFB wiki：Debian 12 MINI-PCIe mSATA 使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/debian/PCie-mSATA.html)、[LCKFB wiki：Android 14 can 与音频](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/android14/can.html)、[LCKFB wiki：Buildroot can 与音频](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/buildroot/can.html)、[LCKFB wiki：Debian 12 can 与音频](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/debian/can.html)

JLCLab TaishanPi 4M 有些功能共用引脚，要在 `kernel-6.1\arch\arm64\boot\dts\rockchip\tspi-4m-usr.dtsi` 里选择，主设备树 `tspi-4m.dts` 会 include 这个文件。

## MINI PCIe：4G 或 mSATA {#mini-pcie-4g-or-msata}

MINI PCIe 插槽要么工作在 PCIe 模式（EC20 4G 模块或 MINI PCIe 接口的 RTL8852BE Wi-Fi 模组），要么工作在 mSATA 模式：

```c
#define mSATA_AND_PCIE 1
```

| 值 | 插槽模式 |
|---|---|
| `1` | PCIe：EC20 4G 模块、RTL8852BE Wi-Fi 模组 |
| `0` | mSATA |

LCKFB 的镜像默认是 PCIe，配 EC20 和 MINI PCIe 接口的 RTL8852BE。EC20 和 mSATA 需要的其他文件 SDK 里已经集成好了。改完后重新编译内核（[Android](./android-sdk.md#build-only-the-kernel)、[Linux](./linux-sdk.md#build-only-the-kernel)）并烧录 `boot.img`，然后参考 [4G 模块](../getting-started/interfaces/4g.md)或 [mSATA 固态硬盘](../getting-started/interfaces/msata.md)。

## CAN 与音频 {#can-and-audio}

这块板的 GPIO 不够用，所以音频输出控制脚和 CAN1_RX 复用：

```c
// 0: Enable audio output control
// 1: Enable CAN protocol
// Select one, audio control by default
#define Audio_AND_CAN_Control  0
```

改成 `1` 打开 CAN。软件切换后硬件也要切换：音频接口附近有一个跳线帽，位置分别是 AUTO（默认音频输出）和 MAN（由 GPIO 控制音频输出）。CAN 模式下跳线帽必须接在 AUTO。

这个改动需要重新编译整个 SDK 并烧录成品镜像（[Android](./android-sdk.md#build-the-image)、[Linux](./linux-sdk.md#build-an-image)）。
