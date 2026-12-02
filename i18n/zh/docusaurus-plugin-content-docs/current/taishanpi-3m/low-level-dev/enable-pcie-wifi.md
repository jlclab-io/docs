---
title: 启用 PCIe Wi-Fi 模块
sidebar_label: 启用 PCIe Wi-Fi
description: 在 LCKFB Linux SDK 中修改设备树和系统配置文件，启用 TaishanPi 3M 的 RTL8852BE PCIe Wi-Fi 模块。
---

# 启用 PCIe Wi-Fi 模块

**适用于：** LCKFB 厂商 SDK（Debian 12、Ubuntu 24、Buildroot）。不适用于 Armbian（修改的是厂商 SDK 的编译配置）。来源：[LCKFB wiki：Debian12启用PCIe-WiFi模块](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/debian12/pcie-wifi-enable.html)、[LCKFB wiki：Ubuntu24启用PCIe-WiFi模块](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/ubuntu24/pcie-wifi-enable.html)、[LCKFB wiki：Buildroot启用PCIe-WiFi模块](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/buildroot/pcie-wifi-enable.html)

本文以 `RTL8852BE` 模块为例，介绍如何修改 SDK 中的文件，启用 JLCLab TaishanPi 3M 的 PCIe Wi-Fi 模块。Debian 12、Ubuntu 24 和 Buildroot 除配置文件名外步骤相同。

## 设备树说明 {#device-tree}

TaishanPi 3M 的主设备树文件是：

- `kernel-6.1/arch/arm64/boot/dts/rockchip/tspi-3m-rk3576.dts`

该文件包含了很多 `.dtsi` 文件，每个 `.dtsi` 是一个接口预先定义好的硬件配置，便于单独开关每个功能。

## 修改设备树 {#change-the-device-tree}

打开 `kernel-6.1/arch/arm64/boot/dts/rockchip/tspi-3m-rk3576.dts`，找到：

```c
// #include "tspi-3m-rk3576-pcie.dtsi"
```

取消注释即可启用 PCIe Wi-Fi 模块的硬件设置：

```c
#include "tspi-3m-rk3576-pcie.dtsi"
```

:::warning
启用 `tspi-3m-rk3576-pcie.dtsi` 后，要确保：

- `tspi-3m-rk3576-sata.dtsi` 已被注释掉。
- `tspi-3m-rk3576-ec20-4g.dtsi` 已被注释掉。

:::

## 添加驱动 {#add-the-driver}

修改设备树后，还需要在系统配置文件中添加对应的驱动。打开对应系统的配置文件：

| 系统 | 配置文件 |
|---|---|
| Debian 12 | `device/rockchip/.chips/rk3576/tspi_3m_rk3576_debian_*_defconfig` |
| Ubuntu 24 | `device/rockchip/.chips/rk3576/tspi_3m_rk3576_ubuntu_noble_*_defconfig` |
| Buildroot | `device/rockchip/.chips/rk3576/tspi_3m_rk3576_buildroot_defconfig` |

找到如下片段：

```text
############################################################
# Using SDIO Broadcom (AP6XXX) Modules
############################################################
RK_WIFIBT_MODULES="ALL_AP"

############################################################
# Using PCIe WiFi/Bluetooth (RTL8852BE) Modules
############################################################
# RK_WIFIBT_MODULES="RTL8852BE"
# RK_WIFIBT_CHIP="RTL8852BE"
```

注释掉 `RK_WIFIBT_MODULES="ALL_AP"` 这个驱动（Buildroot 页面称其为 `AP6256` 模块的驱动），并取消 `RK_WIFIBT_MODULES="RTL8852BE"` 和 `RK_WIFIBT_CHIP="RTL8852BE"` 的注释，修改后如下：

```text
############################################################
# Using SDIO Broadcom (AP6XXX) Modules
############################################################
# RK_WIFIBT_MODULES="ALL_AP"

############################################################
# Using PCIe WiFi/Bluetooth (RTL8852BE) Modules
############################################################
RK_WIFIBT_MODULES="RTL8852BE"
RK_WIFIBT_CHIP="RTL8852BE"
```

## 编译镜像与烧录 {#build-and-flash-the-image}

需要重新编译整个 SDK 生成镜像，烧录到开发板后即可使用 PCIe Wi-Fi 模块。

- 编译镜像：[Debian 12](./debian12-sdk.md#build-the-image)、[Ubuntu 24](./ubuntu24-sdk.md#build-the-image)、[Buildroot](./buildroot-sdk.md#build-the-image)
- 烧录镜像：[成品镜像烧录](../getting-started/install-system.md#full-image)
- 使用模块：[PCIe Wi-Fi](../getting-started/interfaces/pcie-wifi.md)

## 添加其他型号的 PCIe Wi-Fi 模块 {#add-another-pcie-wifi-module}

如果要添加其他型号的 PCIe Wi-Fi 模块，需要先找到该模块的驱动源码，一般在 `external/rkwifibt/drivers` 中。找到驱动源码后，参照 `RTL8852BE` 的方式添加到配置文件中即可。

:::tip
`RK_WIFIBT_MODULES` 和 `RK_WIFIBT_CHIP` 可用的取值，可以在 `device/rockchip/common/scripts/post-wifibt.sh` 脚本中找到支持列表。
:::
