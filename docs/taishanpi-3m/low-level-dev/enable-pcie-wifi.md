---
title: Enable a PCIe Wi-Fi module
sidebar_label: Enable PCIe Wi-Fi
description: Enable the RTL8852BE PCIe Wi-Fi module on the TaishanPi 3M by editing the device tree and the system configuration in the LCKFB Linux SDK.
---

# Enable a PCIe Wi-Fi module

**Applies to:** LCKFB vendor SDK (Debian 12, Ubuntu 24, Buildroot). Not applicable to Armbian (this changes the vendor SDK build). Source: [LCKFB wiki: Debian 12 enable PCIe-WiFi module](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/debian12/pcie-wifi-enable.html), [LCKFB wiki: Ubuntu 24 enable PCIe-WiFi module](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/ubuntu24/pcie-wifi-enable.html), [LCKFB wiki: Buildroot enable PCIe-WiFi module](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/buildroot/pcie-wifi-enable.html)

How to enable a PCIe Wi-Fi module on the JLCLab TaishanPi 3M by changing files in the SDK, with the `RTL8852BE` module as the example. The steps are the same for Debian 12, Ubuntu 24 and Buildroot except for the configuration file name.

## Device tree {#device-tree}

The main device tree of the TaishanPi 3M is:

- `kernel-6.1/arch/arm64/boot/dts/rockchip/tspi-3m-rk3576.dts`

It includes many `.dtsi` files, each holding the predefined hardware configuration of one interface, so that each function can be switched separately.

## Change the device tree {#change-the-device-tree}

Open `kernel-6.1/arch/arm64/boot/dts/rockchip/tspi-3m-rk3576.dts` and find:

```c
// #include "tspi-3m-rk3576-pcie.dtsi"
```

Remove the comment to enable the hardware settings for the PCIe Wi-Fi module:

```c
#include "tspi-3m-rk3576-pcie.dtsi"
```

:::warning
With `tspi-3m-rk3576-pcie.dtsi` enabled, make sure that:

- `tspi-3m-rk3576-sata.dtsi` is commented out.
- `tspi-3m-rk3576-ec20-4g.dtsi` is commented out.

:::

## Add the driver {#add-the-driver}

After the device tree, add the driver to the system configuration. Open the configuration file of the system:

| System | Configuration file |
|---|---|
| Debian 12 | `device/rockchip/.chips/rk3576/tspi_3m_rk3576_debian_*_defconfig` |
| Ubuntu 24 | `device/rockchip/.chips/rk3576/tspi_3m_rk3576_ubuntu_noble_*_defconfig` |
| Buildroot | `device/rockchip/.chips/rk3576/tspi_3m_rk3576_buildroot_defconfig` |

Find this part:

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

Comment out the `RK_WIFIBT_MODULES="ALL_AP"` driver (on Buildroot the wiki names it the `AP6256` module driver) and remove the comments from `RK_WIFIBT_MODULES="RTL8852BE"` and `RK_WIFIBT_CHIP="RTL8852BE"`:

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

## Build and flash the image {#build-and-flash-the-image}

Rebuild the whole SDK into a new image and flash it to the board; the PCIe Wi-Fi module then works.

- Build the image: [Debian 12](./debian12-sdk.md#build-the-image), [Ubuntu 24](./ubuntu24-sdk.md#build-the-image), [Buildroot](./buildroot-sdk.md#build-the-image)
- Flash the image: [Full image](../getting-started/install-system.md#full-image)
- Use the module: [PCIe Wi-Fi](../getting-started/interfaces/pcie-wifi.md)

## Add another PCIe Wi-Fi module {#add-another-pcie-wifi-module}

For another PCIe Wi-Fi module, find its driver source, usually under `external/rkwifibt/drivers`. If the driver is there, add the module to the configuration file the same way as `RTL8852BE`.

:::tip
The supported values of `RK_WIFIBT_MODULES` and `RK_WIFIBT_CHIP` are listed in the script `device/rockchip/common/scripts/post-wifibt.sh`.
:::
