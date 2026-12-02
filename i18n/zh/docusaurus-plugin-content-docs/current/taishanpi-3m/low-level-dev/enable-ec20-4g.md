---
title: 启用 EC20 4G 模块
sidebar_label: 启用 EC20 4G
description: 在 LCKFB Linux SDK 中修改设备树并重新编译内核，启用 TaishanPi 3M 的 EC20 4G 模块。
---

# 启用 EC20 4G 模块

**适用于：** LCKFB 厂商 SDK（Debian 12、Ubuntu 24、Buildroot）。不适用于 Armbian（修改的是厂商 SDK 内核）。来源：[LCKFB wiki：Debian12启用EC20-4G模块](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/debian12/ec20-4g-enable.html)、[LCKFB wiki：Ubuntu24启用EC20-4G模块](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/ubuntu24/ec20-4g-enable.html)、[LCKFB wiki：Buildroot启用EC20-4G模块](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/buildroot/ec20-4g-enable.html)

本文介绍如何修改 SDK 中的设备树，启用 JLCLab TaishanPi 3M 的 `EC20-4G` 模块。Debian 12、Ubuntu 24 和 Buildroot 的步骤相同。

## 设备树说明 {#device-tree}

TaishanPi 3M 的主设备树文件是：

- `kernel-6.1/arch/arm64/boot/dts/rockchip/tspi-3m-rk3576.dts`

该文件包含了很多 `.dtsi` 文件，每个 `.dtsi` 是一个接口预先定义好的硬件配置，便于单独开关每个功能。

## 修改设备树 {#change-the-device-tree}

打开 `kernel-6.1/arch/arm64/boot/dts/rockchip/tspi-3m-rk3576.dts`，找到：

```c
// #include "tspi-3m-rk3576-ec20-4g.dtsi"
```

取消注释即可启用 `EC20-4G` 模块：

```c
#include "tspi-3m-rk3576-ec20-4g.dtsi"
```

:::warning
启用 `tspi-3m-rk3576-ec20-4g.dtsi` 后，要确保：

- `tspi-3m-rk3576-pcie.dtsi` 已被注释掉。
- `tspi-3m-rk3576-sata.dtsi` 已被注释掉。

:::

## 编译内核与烧录 {#build-and-flash-the-kernel}

`EC20-4G` 模块需要的其他文件已经集成在 SDK 中，只需重新编译内核并单独烧录内核镜像：

- Debian 12：[编译内核](./debian12-sdk.md#build-the-kernel)
- Ubuntu 24：[编译内核](./ubuntu24-sdk.md#build-the-kernel)
- Buildroot：[编译内核](./buildroot-sdk.md#build-the-kernel)

## 测试验证 {#test}

见 [4G（EC20）](../getting-started/interfaces/4g-ec20.md)。
